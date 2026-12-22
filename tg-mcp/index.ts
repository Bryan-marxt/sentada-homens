// tg-mcp: o sistema do TG como conector MCP (Igor 22/12).
// "Criar um MCP do nosso sistema, pra ele conectar no Claude dele, pra ele operar as skills… sem poder mudar".
// "O mcp tem que fazer tudo que fazemos por aqui no sistema" (22/12): ferramentas diretas + o chat do time.
//
// Quem conecta é o DONO de um workspace (um amigo do Igor com sistema próprio). O token vai na URL do conector
// (…/functions/v1/tg-mcp?token=tgm_…) e só o sha256 fica em mcp_tokens. O token define o workspace; nenhuma
// ferramenta aceita user_id de fora, e toda leitura/escrita filtra por ele.
//
// O Claude dele só PEDE e ACOMPANHA. Quem executa é a máquina 24h, com as skills de sempre (o pedido vira linha em
// maquina_tarefas com o user_id dele; o render-maquina manda junto o token do Lab do workspace dele). As skills, o
// prompt da máquina e a configuração não passam por aqui: não há ferramenta que leia ou mude isso.
//
// Protocolo: MCP "streamable HTTP" sem sessão, só JSON (initialize, tools/list, tools/call, ping).
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

// deno-lint-ignore no-explicit-any
type Json = any;

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, content-type, mcp-session-id, mcp-protocol-version",
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
};
const resp = (b: unknown, status = 200) =>
  new Response(JSON.stringify(b), { status, headers: { ...cors, "Content-Type": "application/json" } });

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
  auth: { persistSession: false },
});

async function sha256(s: string) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return Array.from(new Uint8Array(b)).map((x) => x.toString(16).padStart(2, "0")).join("");
}

type Acesso = { id: string; user_id: string; nome: string; limite_dia: number; prioridade: number };

async function acessoDoPedido(req: Request): Promise<Acesso | null> {
  const u = new URL(req.url);
  const doCaminho = u.pathname.split("/").filter(Boolean).pop() ?? "";
  const token = u.searchParams.get("token") ||
    (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "") ||
    (doCaminho.startsWith("tgm_") ? doCaminho : "");
  if (!/^tgm_[0-9a-f]{48}$/.test(token)) return null;
  const { data } = await db.from("mcp_tokens").select("id, user_id, nome, limite_dia, prioridade")
    .eq("token_hash", await sha256(token)).is("revogado_em", null).maybeSingle();
  if (!data) return null;
  // Igor 22/12: só com o módulo "mcp" liberado (tirar o módulo desliga a conexão na hora)
  const { data: liberado } = await db.rpc("mcp_liberado", { p_owner: data.user_id });
  if (liberado !== true) return null;
  await db.from("mcp_tokens").update({ usado_em: new Date().toISOString() }).eq("id", data.id);
  return data as Acesso;
}

class Recusa extends Error {}
const txt = (v: unknown) => (v === undefined || v === null ? "" : String(v).trim());
const hojeSP = () => {
  const d = new Date(Date.now() - 3 * 3600_000);
  return { inicio: `${d.toISOString().slice(0, 10)}T03:00:00Z`, br: `${d.toISOString().slice(8, 10)}/${d.toISOString().slice(5, 7)}` };
};

const STATUS: Record<string, string> = {
  fila: "na fila da máquina",
  fazendo: "a máquina está trabalhando",
  conferir: "PRÉVIA PRONTA para você aprovar ou pedir ajuste",
  renderizar: "aprovado, renderizando o vídeo final",
  refazer: "ajuste pedido, a máquina está refazendo",
  editado: "VÍDEO FINAL PRONTO para você aprovar",
  aprovado: "aprovado e entregue",
  no_ar: "no ar",
  erro: "deu erro (veja a mensagem)",
};

// ── leitura ────────────────────────────────────────────────────────────────

async function produtos(a: Acesso) {
  const { data } = await db.from("lab_produtos").select("codigo, nome, pasta_drive, criado_em")
    .eq("user_id", a.user_id).is("removido_em", null).order("criado_em");
  return (data ?? []) as Json[];
}

async function produtoDo(a: Acesso, codigo: string) {
  const c = codigo.toUpperCase();
  const p = (await produtos(a)).find((x) => String(x.codigo).toUpperCase() === c);
  if (!p) throw new Recusa(`Produto ${c} não existe no seu sistema. Use listar_produtos ou criar_produto.`);
  return p;
}

async function limiteDoDia(a: Acesso) {
  const { count } = await db.from("maquina_tarefas").select("id", { count: "exact", head: true })
    .eq("user_id", a.user_id).eq("pedido->>origem", "mcp").gte("criado_em", hojeSP().inicio);
  const usados = count ?? 0;
  return { usados, limite: a.limite_dia, restam: Math.max(0, a.limite_dia - usados) };
}

function resumoEdicao(e: Json) {
  const previa = (e.previa ?? {}) as Json;
  return {
    chave: e.chave,
    anuncio: e.anuncio,
    produto: e.produto,
    status: e.status,
    situacao: STATUS[String(e.status)] ?? e.status,
    etapa: e.etapa,
    progresso: e.progresso,
    mensagem: e.mensagem || undefined,
    videos: previa.videos ?? undefined,
    imagens: previa.imagens ?? undefined,
    links: e.links && Object.keys(e.links).length ? e.links : undefined,
    ultima_decisao: e.decidido_por ? `${e.decidido_por} em ${e.decidido_em}` : undefined,
    atualizado_em: e.atualizado_em,
  };
}

async function edicao(a: Acesso, chaveOuAnuncio: string) {
  const v = txt(chaveOuAnuncio);
  if (!v) throw new Recusa("Informe a chave da edição (de listar_edicoes) ou o anúncio (ex.: ABC AD001).");
  let q = db.from("lab_edicoes").select("*").eq("user_id", a.user_id).is("removido_em", null);
  q = v.includes("|") ? q.eq("chave", v) : q.ilike("anuncio", v);
  const { data } = await q.order("atualizado_em", { ascending: false }).limit(1);
  const e = (data ?? [])[0];
  if (!e) throw new Recusa(`Não achei a edição "${v}" no seu sistema.`);
  return e as Json;
}

// ── as ferramentas ─────────────────────────────────────────────────────────

const FERRAMENTAS: { name: string; description: string; inputSchema: Json }[] = [
  {
    name: "meu_sistema",
    description: "Resumo do seu sistema: produtos, edições em andamento, o que espera sua aprovação, fila da máquina e quantos pedidos ainda cabem hoje.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "listar_produtos",
    description: "Lista os produtos do seu Creative Lab (código de 3 letras, nome, pasta de entrega no Drive).",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "criar_produto",
    description: "Cria um produto no seu Creative Lab. A pasta do Drive é onde a máquina entrega os vídeos: compartilhe a pasta como Editor com o e-mail que o Igor indicar e passe o id ou o link dela.",
    inputSchema: {
      type: "object",
      properties: {
        codigo: { type: "string", description: "3 letras, ex.: ABC" },
        nome: { type: "string" },
        pasta_drive: { type: "string", description: "id ou link da pasta de entrega no Google Drive" },
        cor: { type: "string", description: "cor em hex, opcional (ex.: #2e7d32)" },
      },
      required: ["codigo", "nome"],
    },
  },
  {
    name: "pedir_criativo",
    description:
      "Pede um anúncio em vídeo para a máquina editar com as skills do TG (plano de takes, edição, prévia). A máquina monta a PRÉVIA de todos os hooks e para: você aprova (aprovar) ou pede ajuste (pedir_ajuste). Depois de aprovar, ela renderiza o final e entrega no Drive do produto. Mande a copy LITERAL completa, com os rótulos de cada parte.",
    inputSchema: {
      type: "object",
      properties: {
        produto: { type: "string", description: "código do produto (3 letras)" },
        anuncio: { type: "string", description: "número do anúncio, ex.: AD001" },
        copy: { type: "string", description: "copy literal completa: H1:, H2:, H3:, BODY:, CTA: (o que estiver na copy)" },
        formato: { type: "string", description: "1 a 4 palavras: UGC da expert, talking head, b-roll com narração, novela 3D…" },
        referencia: { type: "string", description: "link do anúncio que este modela (Biblioteca de Anúncios, TikTok, Drive…)" },
        angulo: { type: "string" },
        avatar: { type: "string", description: "quem aparece/fala" },
        cenario: { type: "string" },
        instrucoes: { type: "string", description: "instruções gerais: duração, atenção, o que mostrar" },
        hooks: { type: "string", description: "hooks a produzir, padrão 'H1 H2 H3'" },
      },
      required: ["produto", "anuncio", "copy", "formato"],
    },
  },
  {
    name: "listar_edicoes",
    description: "Lista suas edições (um card por anúncio) com a situação de cada uma. Filtre por status: conferir (prévia para aprovar), editado (final para aprovar), fila, refazer, renderizar, aprovado.",
    inputSchema: { type: "object", properties: { status: { type: "string" }, produto: { type: "string" } } },
  },
  {
    name: "ver_edicao",
    description: "Detalhes de uma edição: situação, etapa, mensagem da máquina, links dos vídeos da prévia ou do final.",
    inputSchema: { type: "object", properties: { edicao: { type: "string", description: "chave (de listar_edicoes) ou anúncio, ex.: ABC AD001" } }, required: ["edicao"] },
  },
  {
    name: "aprovar",
    description: "Aprova a prévia (a máquina renderiza o final de todos os hooks e entrega no Drive) ou aprova o vídeo final (encerra a edição). Só vale para edição em 'conferir' ou 'editado'.",
    inputSchema: {
      type: "object",
      properties: { edicao: { type: "string" }, recado: { type: "string", description: "opcional: observação para a máquina" } },
      required: ["edicao"],
    },
  },
  {
    name: "pedir_ajuste",
    description: "Reprova a prévia/o final e diz o que mudar. A máquina refaz SÓ o que foi pedido, no mesmo roteiro, e devolve nova prévia. Seja específico (tempo, trecho, o que trocar).",
    inputSchema: {
      type: "object",
      properties: { edicao: { type: "string" }, ajustes: { type: "string", description: "um ajuste por linha, com o tempo se souber (ex.: 0:03 trocar o take da cozinha por um real)" } },
      required: ["edicao", "ajustes"],
    },
  },
  {
    name: "listar_takes",
    description: "Lista os takes (vídeos de banco) do seu produto e os minerados que esperam sua aprovação.",
    inputSchema: { type: "object", properties: { produto: { type: "string" } }, required: ["produto"] },
  },
  {
    name: "minerar_takes",
    description: "Pede para a máquina buscar takes (TikTok/Instagram etc.) ou baixar os links que você mandar. Eles entram em 'Minerados' como pendentes para você aprovar no Creative Lab.",
    inputSchema: {
      type: "object",
      properties: {
        produto: { type: "string" },
        o_que_buscar: { type: "string", description: "o que os takes precisam mostrar" },
        quantidade: { type: "number" },
        links: { type: "array", items: { type: "string" }, description: "links de vídeos para baixar (opcional)" },
      },
      required: ["produto", "o_que_buscar"],
    },
  },
  {
    name: "listar_tarefas",
    description: "O que a máquina tem do seu sistema: na fila, fazendo, pronto, erro (últimas 30).",
    inputSchema: { type: "object", properties: { estado: { type: "string", description: "aguardando, fazendo, pronto, erro, cancelado, pausado" } } },
  },
  {
    name: "falar_com_o_time",
    description:
      "Fala com o time do TG, como no chat do sistema. Serve para QUALQUER trabalho: escrever copy, dissecar oferta ou VSL, mapear funil, estudo de voz do público, gerar remessa, estudo de formato, minerar, produzir criativo, tirar dúvida sobre o sistema. O time responde e abre as tarefas na máquina 24h. A resposta chega em alguns minutos: leia com ler_conversa.",
    inputSchema: { type: "object", properties: { mensagem: { type: "string" } }, required: ["mensagem"] },
  },
  {
    name: "ler_conversa",
    description: "Lê as últimas mensagens da conversa com o time (suas e as respostas). Use depois de falar_com_o_time.",
    inputSchema: { type: "object", properties: { quantas: { type: "number", description: "padrão 12, máx. 40" } } },
  },
  {
    name: "escrever_copy",
    description:
      "Pede copy de anúncios para um produto (copy diária): o redator analisa o que performa, escreve candidatos modelados na SUA base (spy/dissecações do seu sistema e as referências que você mandar), o revisor aprova os melhores, a remessa sai no Doc do Drive e a máquina já monta as prévias dos criativos aprovados.",
    inputSchema: {
      type: "object",
      properties: {
        produto: { type: "string" },
        qtd: { type: "number", description: "quantos anúncios aprovados (1 a 10, padrão 3)" },
        instrucoes: { type: "string", description: "ângulos, referências (links), formato, o que evitar…" },
      },
      required: ["produto"],
    },
  },
  {
    name: "configurar_mineracao",
    description: "Define os nichos e termos que a máquina usa para minerar ofertas na Biblioteca de Anúncios para o SEU sistema. Não liga mineração automática: para minerar, use minerar_spy.",
    inputSchema: {
      type: "object",
      properties: {
        nichos: {
          type: "array",
          items: { type: "object", properties: { nome: { type: "string" }, termos: { type: "array", items: { type: "string" } } }, required: ["nome", "termos"] },
        },
        paises: { type: "array", items: { type: "string" }, description: "ex.: [\"BR\"], padrão BR" },
        min_ativos: { type: "number", description: "mínimo de anúncios ativos para guardar a oferta (padrão 15)" },
        por_dia: { type: "number", description: "quantas ofertas olhar por rodada (padrão 30, máx. 100)" },
      },
      required: ["nichos"],
    },
  },
  {
    name: "minerar_spy",
    description: "Pede uma rodada de mineração na Biblioteca de Anúncios com os nichos configurados (um nicho por rodada, em rodízio). As ofertas achadas entram na sua Spy (veja com listar_spy).",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "listar_spy",
    description: "Lista as ofertas mineradas no seu sistema (anunciante, página, anúncios ativos, nicho, categoria, situação).",
    inputSchema: { type: "object", properties: { nicho: { type: "string" }, limite: { type: "number" } } },
  },
  {
    name: "dissecar",
    description: "Pede a dissecação de uma oferta concorrente (anúncios, funil, mecanismo, oferta) para a sua base. Informe o link da Biblioteca de Anúncios/página ou o page_id.",
    inputSchema: {
      type: "object",
      properties: {
        link_ou_page_id: { type: "string" },
        anunciante: { type: "string" },
        nicho: { type: "string" },
        pais: { type: "string", description: "padrão BR" },
        observacoes: { type: "string" },
      },
      required: ["link_ou_page_id"],
    },
  },
  {
    name: "ver_tarefa",
    description: "Mostra o resultado completo de uma tarefa da máquina (copy escrita, dissecação, mineração…), pelo id de listar_tarefas.",
    inputSchema: { type: "object", properties: { id: { type: "string" } }, required: ["id"] },
  },
  {
    name: "cancelar_tarefa",
    description: "Cancela uma tarefa sua que ainda está na fila (aguardando).",
    inputSchema: { type: "object", properties: { id: { type: "string" } }, required: ["id"] },
  },
];

async function criarTarefa(a: Acesso, tipo: string, titulo: string, pedido: Json) {
  const lim = await limiteDoDia(a);
  if (lim.restam <= 0) throw new Recusa(`Limite de ${lim.limite} pedidos por dia atingido. Amanhã libera de novo (ou peça ao Igor para aumentar).`);
  const { data, error } = await db.from("maquina_tarefas").insert({
    user_id: a.user_id, tipo, titulo: titulo.slice(0, 200), prioridade: a.prioridade,
    pedido: { ...pedido, origem: "mcp", pedido_por: `${a.nome} pelo MCP` }, estado: "aguardando",
  }).select("id").single();
  if (error) throw new Error(error.message);
  return { id: data.id as string, restam_hoje: lim.restam - 1 };
}

async function executar(a: Acesso, nome: string, x: Json): Promise<unknown> {
  switch (nome) {
    case "meu_sistema": {
      const [ps, { data: eds }, { data: ts }, lim] = await Promise.all([
        produtos(a),
        db.from("lab_edicoes").select("*").eq("user_id", a.user_id).is("removido_em", null)
          .not("status", "in", "(aprovado,no_ar)").order("atualizado_em", { ascending: false }).limit(30),
        db.from("maquina_tarefas").select("estado").eq("user_id", a.user_id).in("estado", ["aguardando", "fazendo"]),
        limiteDoDia(a),
      ]);
      const abertas = ((eds ?? []) as Json[]).map(resumoEdicao);
      return {
        produtos: ps.map((p) => `${p.codigo} · ${p.nome}`),
        esperando_voce: abertas.filter((e) => e.status === "conferir" || e.status === "editado"),
        em_andamento: abertas.filter((e) => e.status !== "conferir" && e.status !== "editado"),
        fila_da_maquina: {
          aguardando: ((ts ?? []) as Json[]).filter((t) => t.estado === "aguardando").length,
          fazendo: ((ts ?? []) as Json[]).filter((t) => t.estado === "fazendo").length,
        },
        pedidos_hoje: lim,
      };
    }

    case "listar_produtos":
      return await produtos(a);

    case "criar_produto": {
      const codigo = txt(x.codigo).toUpperCase();
      const nome = txt(x.nome);
      if (!/^[A-Z]{3}$/.test(codigo)) throw new Recusa("O código tem que ter exatamente 3 letras (ex.: ABC).");
      if (!nome) throw new Recusa("Informe o nome do produto.");
      if ((await produtos(a)).some((p) => String(p.codigo).toUpperCase() === codigo)) throw new Recusa(`Você já tem o produto ${codigo}.`);
      const pasta = txt(x.pasta_drive).match(/[-\w]{25,}/)?.[0] ?? null;
      const cor = /^#[0-9a-f]{6}$/i.test(txt(x.cor)) ? txt(x.cor) : "#455a64";
      const abas = ["Briefing", "Produto", "Público", "Estruturas", "Hooks", "Formatos", "Spy", "MicroLeads", "Avatares", "Takes"]
        .map((n) => `${codigo} ${n}`);
      const { error } = await db.from("lab_produtos").insert({
        user_id: a.user_id, chave: `produto:${codigo}`, aba: "banco:produtos", codigo, nome, cor, pasta_drive: pasta, abas,
        campos: {
          "CÓDIGO": codigo, "NOME": nome, "COR": cor, "PASTA NO DRIVE (id)": pasta ?? "",
          "ABAS (uma por linha)": abas.join("\n"), "CRIADO EM": hojeSP().br + "/" + new Date().getUTCFullYear(),
        },
      });
      if (error) throw new Error(error.message);
      return { ok: true, produto: `${codigo} · ${nome}`, pasta_drive: pasta ?? "sem pasta: a entrega final precisa de uma pasta. Mande o link e eu atualizo (peça ao Igor)." };
    }

    case "pedir_criativo": {
      const p = await produtoDo(a, txt(x.produto));
      const num = txt(x.anuncio).toUpperCase().replace(/\s+/g, "");
      if (!/^AD\d{1,4}$/.test(num)) throw new Recusa("O anúncio tem que ser no formato AD001.");
      const copy = txt(x.copy);
      if (copy.length < 40) throw new Recusa("Mande a copy literal completa (hooks, body e CTA).");
      if (copy.length > 15000) throw new Recusa("Copy longa demais (máx. 15 mil caracteres).");
      const anuncio = `${p.codigo} ${num}`;
      const { data: aberta } = await db.from("lab_edicoes").select("chave, status").eq("user_id", a.user_id)
        .is("removido_em", null).ilike("anuncio", anuncio).not("status", "in", "(aprovado,no_ar)").limit(1);
      if (aberta?.length) throw new Recusa(`${anuncio} já tem edição aberta (${STATUS[aberta[0].status] ?? aberta[0].status}). Use ver_edicao / pedir_ajuste.`);
      const formato = txt(x.formato).slice(0, 60);
      const hooks = txt(x.hooks) || "H1 H2 H3";
      const { br } = hojeSP();
      const instr =
        `PRÉVIA (fase plano) de ${anuncio}, pedido pelo dono do workspace pelo MCP. ` +
        `Copy LITERAL em PEDIDO.copy_literal (não há Doc de remessa): todos os hooks pedidos (${hooks}), BODY e CTA, sem reescrever. ` +
        `Formato: ${formato}. Avatar: ${txt(x.avatar) || "-"}. Cenário: ${txt(x.cenario) || "-"}. Ângulo: ${txt(x.angulo) || "-"}. ` +
        `REFERÊNCIA: ${txt(x.referencia) || "-"}. Instruções gerais do cliente em PEDIDO.instrucoes_cliente. ` +
        `Coisa real é real; legenda fixa; app/produto só no CTA. Plano de takes antes (TG Edição), só com takes DESTE workspace ` +
        `(minerar o que faltar: vai para Minerados dele). Prévia completa de todos os hooks no editor do Creative Lab ` +
        `(projeto.py previa-maquina, fase plano, sem render final e sem Drive). Quem aprova é o dono do workspace: pare na prévia. ` +
        `Processo: references/processo-terminal.md da criativos-sda.`;
      const t = await criarTarefa(a, "produzir_criativo", `${anuncio} V1 ${br}: prévia (pedido pelo MCP)`, {
        fase: "plano", hooks, versao: `V1 ${br}`, anuncio, produto: p.codigo, formato,
        referencia: txt(x.referencia), angulo: txt(x.angulo), avatar: txt(x.avatar), cenario: txt(x.cenario),
        copy_literal: copy, instrucoes_cliente: txt(x.instrucoes).slice(0, 4000), pasta_drive: p.pasta_drive,
        auto_revisar: false, instrucoes: instr,
      });
      return { ok: true, anuncio, tarefa: t.id, pedidos_restantes_hoje: t.restam_hoje, proximo_passo: "A máquina vai montar a prévia. Acompanhe com ver_edicao ou meu_sistema; quando a situação for 'conferir', aprove ou peça ajuste." };
    }

    case "listar_edicoes": {
      let q = db.from("lab_edicoes").select("*").eq("user_id", a.user_id).is("removido_em", null);
      if (txt(x.status)) q = q.eq("status", txt(x.status));
      if (txt(x.produto)) q = q.ilike("anuncio", `${txt(x.produto).toUpperCase()} %`);
      const { data } = await q.order("atualizado_em", { ascending: false }).limit(40);
      return ((data ?? []) as Json[]).map(resumoEdicao);
    }

    case "ver_edicao":
      return resumoEdicao(await edicao(a, x.edicao));

    case "aprovar":
    case "pedir_ajuste": {
      const e = await edicao(a, x.edicao);
      if (!["conferir", "editado"].includes(String(e.status))) {
        throw new Recusa(`Não há nada para decidir agora: ${e.anuncio} está "${STATUS[e.status] ?? e.status}".`);
      }
      const ajuste = nome === "pedir_ajuste";
      const texto = txt(ajuste ? x.ajustes : x.recado).slice(0, 4000);
      if (ajuste && texto.length < 5) throw new Recusa("Diga o que mudar.");
      const { error } = await db.from("lab_edicoes").update({
        status: ajuste ? "refazer" : "renderizar",
        decidido_por: `${a.nome} (MCP)`, decidido_em: new Date().toISOString(),
        nota: texto || null, atualizado_em: new Date().toISOString(),
      }).eq("id", e.id).eq("user_id", a.user_id).eq("status", e.status);
      if (error) throw new Error(error.message);
      return {
        ok: true, anuncio: e.anuncio,
        o_que_acontece: ajuste ? "A máquina refaz só o que você pediu e devolve nova prévia."
          : e.status === "editado" ? "Edição encerrada como aprovada." : "A máquina renderiza o final de todos os hooks e entrega no Drive do produto.",
      };
    }

    case "listar_takes": {
      const p = await produtoDo(a, txt(x.produto));
      const [{ data: banco }, { data: min }] = await Promise.all([
        db.from("lab_takes").select("codigo, titulo, descricao, duracao, video_url").eq("user_id", a.user_id)
          .eq("produto", p.codigo).is("removido_em", null).order("ordem").limit(300),
        db.from("lab_takes_minerados").select("titulo, descricao, status, video_url, url_origem").eq("user_id", a.user_id)
          .eq("produto", p.codigo).is("removido_em", null).order("criado_em", { ascending: false }).limit(100),
      ]);
      return { banco: banco ?? [], minerados: min ?? [] };
    }

    case "minerar_takes": {
      const p = await produtoDo(a, txt(x.produto));
      const busca = txt(x.o_que_buscar).slice(0, 2000);
      if (!busca) throw new Recusa("Diga o que os takes precisam mostrar.");
      const links = (Array.isArray(x.links) ? x.links : []).map(txt).filter((l: string) => /^https?:\/\//.test(l)).slice(0, 50);
      const qtd = Math.min(40, Math.max(1, Number(x.quantidade) || 10));
      const t = await criarTarefa(a, "minerar_takes", `${p.codigo}: minerar takes (pedido pelo MCP)`, {
        produto: p.codigo, o_que_buscar: busca, quantidade: qtd, links,
        lote: `${new Date().toISOString().slice(0, 10)} · ${p.codigo} · MCP`,
        instrucoes: `Minere até ${qtd} takes para ${p.codigo} (TG Takes): ${busca}. ` +
          (links.length ? "Baixe também os links de PEDIDO.links. " : "") +
          "Todos entram em lab_takes_minerados DESTE workspace como pendentes (nunca direto no banco).",
      });
      return { ok: true, tarefa: t.id, pedidos_restantes_hoje: t.restam_hoje };
    }

    case "listar_tarefas": {
      let q = db.from("maquina_tarefas").select("id, tipo, titulo, estado, erro, resultado, criado_em, atualizado_em")
        .eq("user_id", a.user_id);
      if (txt(x.estado)) q = q.eq("estado", txt(x.estado));
      const { data } = await q.order("criado_em", { ascending: false }).limit(30);
      return ((data ?? []) as Json[]).map((t) => {
        const r = { ...((t.resultado ?? {}) as Json) };
        delete r._raiox;
        const rs = JSON.stringify(r);
        return { ...t, erro: t.erro ? String(t.erro).slice(0, 400) : undefined, resultado: rs.length > 2 ? rs.slice(0, 1500) : undefined };
      });
    }

    case "falar_com_o_time": {
      const msg = txt(x.mensagem);
      if (!msg) throw new Recusa("Escreva a mensagem.");
      const { data, error } = await db.rpc("mcp_chat_enviar", { p_user: a.user_id, p_texto: msg.slice(0, 8000) });
      if (error) throw new Error(error.message);
      const d = (data ?? {}) as Json;
      return {
        ok: true,
        imediato: !!d.imediato,
        proximo_passo: d.imediato ? "A resposta já está na conversa: use ler_conversa." : "O time recebeu. A resposta chega em alguns minutos: use ler_conversa.",
      };
    }

    case "ler_conversa": {
      const n = Math.min(40, Math.max(1, Number(x.quantas) || 12));
      const { data: conv } = await db.from("conversas").select("id").eq("user_id", a.user_id).eq("escopo", "geral")
        .order("created_at").limit(1);
      if (!conv?.length) return { mensagens: [], aviso: "Ainda não há conversa. Use falar_com_o_time." };
      const [{ data: msgs }, { data: ag }] = await Promise.all([
        db.from("conversa_mensagens").select("papel, autor_chave, texto, created_at").eq("conversa_id", conv[0].id)
          .order("created_at", { ascending: false }).limit(n),
        db.from("time_agentes").select("chave, nome"),
      ]);
      const nomes = new Map(((ag ?? []) as Json[]).map((g) => [String(g.chave), String(g.nome)]));
      const { data: pend } = await db.from("maquina_tarefas").select("id").eq("user_id", a.user_id).eq("tipo", "chat_time")
        .in("estado", ["aguardando", "fazendo"]).limit(1);
      return {
        time_ainda_respondendo: !!pend?.length,
        mensagens: ((msgs ?? []) as Json[]).reverse().map((m) => ({
          quem: m.papel === "user" ? "você" : nomes.get(String(m.autor_chave)) ?? "Time",
          texto: m.texto, em: m.created_at,
        })),
      };
    }

    case "escrever_copy": {
      const p = await produtoDo(a, txt(x.produto));
      const qtd = Math.min(10, Math.max(1, Number(x.qtd) || 3));
      const { data, error } = await db.rpc("time_abrir_tarefa", {
        p_user: a.user_id, p_conv: null,
        t: { atalho: "copy_diaria", produto: p.codigo, qtd, instrucoes: txt(x.instrucoes).slice(0, 4000) },
      });
      if (error) throw new Error(error.message);
      return { ok: true, tarefa: data, o_que_acontece: "Redator escreve, revisor aprova, remessa vai para o Doc no Drive do produto e as prévias dos aprovados entram na Edição. Acompanhe com listar_tarefas / meu_sistema." };
    }

    case "configurar_mineracao": {
      const nichos = (Array.isArray(x.nichos) ? x.nichos : []).slice(0, 20).map((n: Json) => ({
        nome: txt(n?.nome).slice(0, 60), ativo: true,
        termos: (Array.isArray(n?.termos) ? n.termos : []).map(txt).filter(Boolean).slice(0, 15),
      })).filter((n: Json) => n.nome && n.termos.length);
      if (!nichos.length) throw new Recusa("Mande pelo menos um nicho com termos de busca.");
      const paises = (Array.isArray(x.paises) && x.paises.length ? x.paises : ["BR"]).map((s: unknown) => txt(s).toUpperCase())
        .filter((s: string) => /^[A-Z]{2}$/.test(s)).slice(0, 10);
      const mineracao = {
        ligado: false, nichos, paises: paises.length ? paises : ["BR"], proximo: 0,
        min_ativos: Math.max(1, Number(x.min_ativos) || 15), por_dia: Math.min(100, Math.max(1, Number(x.por_dia) || 30)),
      };
      const { data: tem } = await db.from("ofertas_time_config").select("user_id").eq("user_id", a.user_id).maybeSingle();
      const { error } = tem
        ? await db.from("ofertas_time_config").update({ mineracao, atualizado_em: new Date().toISOString() }).eq("user_id", a.user_id)
        : await db.from("ofertas_time_config").insert({ user_id: a.user_id, ligado: false, mineracao });
      if (error) throw new Error(error.message);
      return { ok: true, nichos: nichos.map((n: Json) => n.nome), paises: mineracao.paises, proximo_passo: "Use minerar_spy para rodar." };
    }

    case "minerar_spy": {
      const { data: cfg } = await db.from("ofertas_time_config").select("mineracao").eq("user_id", a.user_id).maybeSingle();
      if (!((cfg?.mineracao as Json)?.nichos ?? []).length) throw new Recusa("Configure os nichos antes com configurar_mineracao.");
      const { data, error } = await db.rpc("time_abrir_tarefa", { p_user: a.user_id, p_conv: null, t: { atalho: "minerar_spy" } });
      if (error) throw new Error(error.message);
      return { ok: true, tarefa: data };
    }

    case "listar_spy": {
      let q = db.from("lab_spy_achados").select("anunciante, page_id, ativos, nicho, categoria, status, produto_oferta, link_destino, rodando_desde")
        .eq("user_id", a.user_id).is("removido_em", null);
      if (txt(x.nicho)) q = q.ilike("nicho", `%${txt(x.nicho)}%`);
      const { data } = await q.order("ativos", { ascending: false, nullsFirst: false }).limit(Math.min(200, Math.max(1, Number(x.limite) || 50)));
      return data ?? [];
    }

    case "dissecar": {
      const alvo = txt(x.link_ou_page_id);
      if (!alvo) throw new Recusa("Mande o link da Biblioteca de Anúncios/página ou o page_id.");
      const pageId = alvo.match(/(?:view_all_page_id=|page_id=|^)(\d{6,20})/)?.[1] ?? null;
      const { data, error } = await db.rpc("time_abrir_tarefa", {
        p_user: a.user_id, p_conv: null,
        t: {
          tipo: "dissecar_produto", titulo: `Dissecar ${txt(x.anunciante) || pageId || "oferta"} (pedido pelo MCP)`,
          instrucoes: `Dissecação pedida pelo dono do workspace pelo MCP. ${txt(x.observacoes)}`.slice(0, 3000),
          pedido: {
            page_id: pageId, biblioteca: /^https?:/.test(alvo) ? alvo : null, anunciante: txt(x.anunciante) || null,
            nicho: txt(x.nicho) || null, pais: (txt(x.pais) || "BR").toUpperCase().slice(0, 2), origem: "mcp",
          },
        },
      });
      if (error) throw new Error(error.message);
      if (!data) throw new Recusa("O sistema não aceitou o pedido de dissecação.");
      return { ok: true, tarefa: data };
    }

    case "ver_tarefa": {
      const id = txt(x.id);
      if (!/^[0-9a-f-]{36}$/i.test(id)) throw new Recusa("id inválido.");
      const { data: t } = await db.from("maquina_tarefas").select("id, tipo, titulo, estado, erro, resultado, criado_em, atualizado_em")
        .eq("id", id).eq("user_id", a.user_id).maybeSingle();
      if (!t) throw new Recusa("Tarefa não encontrada no seu sistema.");
      const r = { ...((t.resultado ?? {}) as Json) };
      delete r._raiox;
      const rs = JSON.stringify(r);
      return { ...t, resultado: rs.length > 60000 ? rs.slice(0, 60000) + "…(cortado)" : r };
    }

    case "cancelar_tarefa": {
      const id = txt(x.id);
      if (!/^[0-9a-f-]{36}$/i.test(id)) throw new Recusa("id inválido.");
      const { data } = await db.from("maquina_tarefas").update({ estado: "cancelado", erro: "Cancelado pelo dono (MCP)", atualizado_em: new Date().toISOString() })
        .eq("id", id).eq("user_id", a.user_id).eq("estado", "aguardando").select("id");
      if (!data?.length) throw new Recusa("Só dá para cancelar tarefa sua que ainda está aguardando.");
      return { ok: true };
    }
  }
  throw new Recusa(`Ferramenta desconhecida: ${nome}`);
}

// ── JSON-RPC ───────────────────────────────────────────────────────────────

async function responder(a: Acesso, m: Json): Promise<Json | null> {
  const id = m?.id;
  if (id === undefined || id === null) return null; // notificação
  const ok = (result: unknown) => ({ jsonrpc: "2.0", id, result });
  switch (m.method) {
    case "initialize":
      return ok({
        protocolVersion: m.params?.protocolVersion ?? "2025-06-18",
        capabilities: { tools: {} },
        serverInfo: { name: "tg-sistema", version: "1.1.0" },
        instructions:
          "Sistema do TG. Você opera o sistema do usuário; quem executa é a máquina 24h do TG com as skills do TG. " +
          "Ferramentas diretas: produtos, escrever_copy, pedir_criativo (edição com a copy dele), aprovar/pedir_ajuste, " +
          "minerar_takes, configurar_mineracao/minerar_spy/listar_spy, dissecar, ver_tarefa. Para QUALQUER outra coisa que o " +
          "sistema faz (funil, VSL, estudo de voz, remessa, estudo de formato, dúvidas), use falar_com_o_time e depois ler_conversa. " +
          "Fluxo do criativo: prévia → status 'conferir' → aprovar ou pedir_ajuste → final → 'editado' → aprovar. Comece por meu_sistema.",
      });
    case "ping":
      return ok({});
    case "tools/list":
      return ok({ tools: FERRAMENTAS });
    case "tools/call": {
      const nome = String(m.params?.name ?? "");
      try {
        const r = await executar(a, nome, m.params?.arguments ?? {});
        return ok({ content: [{ type: "text", text: JSON.stringify(r, null, 2) }] });
      } catch (e) {
        const msg = e instanceof Recusa ? e.message : `Erro: ${e instanceof Error ? e.message : String(e)}`;
        if (!(e instanceof Recusa)) console.error(`[tg-mcp] ${nome}: ${msg}`);
        return ok({ content: [{ type: "text", text: msg }], isError: true });
      }
    }
    case "resources/list":
      return ok({ resources: [] });
    case "prompts/list":
      return ok({ prompts: [] });
    default:
      return { jsonrpc: "2.0", id, error: { code: -32601, message: `método não suportado: ${m.method}` } };
  }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });
  if (req.method !== "POST") return new Response("Method Not Allowed", { status: 405, headers: { ...cors, Allow: "POST" } });
  const a = await acessoDoPedido(req);
  if (!a) return resp({ jsonrpc: "2.0", id: null, error: { code: -32001, message: "token inválido ou revogado" } }, 401);
  const corpo = await req.json().catch(() => null);
  if (!corpo) return resp({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "JSON inválido" } }, 400);
  if (Array.isArray(corpo)) {
    const rs = (await Promise.all(corpo.map((m) => responder(a, m)))).filter(Boolean);
    return rs.length ? resp(rs) : new Response(null, { status: 202, headers: cors });
  }
  const r = await responder(a, corpo);
  return r ? resp(r) : new Response(null, { status: 202, headers: cors });
});
