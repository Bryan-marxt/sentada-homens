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
    description:
      "Cria um produto no Creative Lab com o contexto que a copy e a edição precisam (o mesmo da configuração guiada da tela). Pergunte ao usuário antes; o que ele não souber pode ficar em branco. Com completar_com_ia, a máquina completa o briefing e abre o público em fatias.",
    inputSchema: {
      type: "object",
      properties: {
        codigo: { type: "string", description: "3 letras, ex.: ABC" },
        nome: { type: "string" },
        tipo: { type: "string", description: "ebook, curso, app, comunidade, suplemento/físico, serviço…" },
        nicho: { type: "string" },
        idioma_pais: { type: "string", description: "ex.: Português, Brasil" },
        o_que_e: { type: "string", description: "o que é o produto, em poucas frases" },
        entregaveis: { type: "string" },
        mecanismo: { type: "string", description: "o porquê de funcionar / nome do método" },
        promessa: { type: "string" },
        bonus: { type: "string" },
        garantia: { type: "string" },
        publico: { type: "string", description: "quem compra" },
        dor: { type: "string" },
        desejo: { type: "string" },
        medo: { type: "string" },
        objecoes: { type: "string" },
        modelo_venda: { type: "string", description: "VSL, quiz, página, advertorial, WhatsApp, loja de app…" },
        link_funil: { type: "string" },
        oferta: { type: "string", description: "preço, parcelas, order bump, upsell" },
        expert: { type: "string", description: "quem fala nos anúncios" },
        restricoes: { type: "string", description: "o que não pode aparecer (compliance)" },
        pasta_drive: { type: "string", description: "link da pasta do Drive para os vídeos prontos" },
        cor: { type: "string" },
        completar_com_ia: { type: "boolean", description: "padrão true" },
      },
      required: ["codigo", "nome", "o_que_e"],
    },
  },
  {
    name: "ver_produto",
    description:
      "Mostra tudo do produto para conferir antes de pedir copy ou edição: briefing, o que tem no produto, público, validados, dissecações prontas, referências no Spy (e quantas ainda na fila), avatares, takes e edições abertas.",
    inputSchema: { type: "object", properties: { produto: { type: "string" } }, required: ["produto"] },
  },
  {
    name: "enviar_referencias",
    description:
      "Manda anúncios de referência (links da Biblioteca de Anúncios, TikTok, Instagram, YouTube, Drive) para o Spy do produto; a máquina baixa e faz a dissecação completa (Gemini) de cada um. É a base para a copy e o padrão de edição. Arquivos do computador: oriente a subir na tela Creative Lab › Validados › Subir validados.",
    inputSchema: {
      type: "object",
      properties: {
        produto: { type: "string" },
        links: {
          type: "array",
          items: { type: "object", properties: { link: { type: "string" }, observacao: { type: "string" } }, required: ["link"] },
        },
      },
      required: ["produto", "links"],
    },
  },
  {
    name: "ver_dissecacao",
    description: "Mostra a dissecação completa de um criativo (17 seções: gancho, linha do tempo, ritmo, legenda, copy, estrutura invisível, para quem vai editar…), pelo id que ver_produto lista.",
    inputSchema: { type: "object", properties: { id: { type: "string" } }, required: ["id"] },
  },
  {
    name: "pedir_criativo",
    description:
      "Pede um anúncio em vídeo para a máquina editar com as skills do TG. ANTES: confira produto, copy literal, formato, referência (o anúncio modelado) e avatar com o usuário. (plano de takes, edição, prévia). A máquina monta a PRÉVIA de todos os hooks e para: você aprova (aprovar) ou pede ajuste (pedir_ajuste). Depois de aprovar, ela renderiza o final e entrega no Drive do produto. Mande a copy LITERAL completa, com os rótulos de cada parte.",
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
      "Pede copy de anúncios para um produto (copy diária). ANTES: confira o produto (ver_produto) e a base de referências, e combine quantidade e ângulos com o usuário. o redator analisa o que performa, escreve candidatos modelados na SUA base (spy/dissecações do seu sistema e as referências que você mandar), o revisor aprova os melhores, a remessa sai no Doc do Drive e a máquina já monta as prévias dos criativos aprovados.",
    inputSchema: {
      type: "object",
      properties: {
        produto: { type: "string" },
        qtd: { type: "number", description: "quantos anúncios aprovados (1 a 10, padrão 3)" },
        instrucoes: { type: "string", description: "ângulos, referências (links), formato, o que evitar…" },
        mesmo_sem_referencia: { type: "boolean", description: "só se o usuário pedir para seguir sem referências" },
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
      const campos = ["codigo", "nome", "tipo", "nicho", "idioma_pais", "o_que_e", "entregaveis", "mecanismo", "promessa", "bonus",
        "garantia", "publico", "dor", "desejo", "medo", "objecoes", "modelo_venda", "link_funil", "oferta", "expert", "restricoes",
        "pasta_drive", "cor"];
      const p: Json = {};
      for (const c of campos) if (txt(x[c])) p[c] = txt(x[c]).slice(0, 4000);
      p.codigo = txt(x.codigo).toUpperCase();
      p.completar_com_ia = x.completar_com_ia !== false;
      const { data, error } = await db.rpc("mcp_produto_novo", { p_user: a.user_id, p });
      if (error) throw new Recusa(error.message);
      const d = (data ?? {}) as Json;
      return {
        ok: true, produto: d.codigo, ia_completando: !!d.tarefa_id,
        proximo_passo: "Agora a base de referência: peça anúncios que vendem no nicho (enviar_referencias) ou ofereça minerar o nicho.",
      };
    }

    case "ver_produto": {
      const p = await produtoDo(a, txt(x.produto));
      const c = p.codigo;
      const [{ data: textos }, { data: pub }, { data: val }, { data: dis }, { data: spy }, { count: avatares },
        { count: takes }, { data: eds }] = await Promise.all([
        db.from("lab_textos").select("tipo, titulo, conteudo").eq("user_id", a.user_id).eq("produto", c).is("removido_em", null),
        db.from("lab_publico").select("numero, nucleo, dor, desejo, medo, promessa").eq("user_id", a.user_id).eq("produto", c).is("removido_em", null).order("numero"),
        db.from("lab_validados").select("nome, formato, angulo, link, copy_original").eq("user_id", a.user_id).eq("produto", c).is("removido_em", null).order("ordem").limit(60),
        db.from("dissecagens").select("id, titulo, formato, origem, criado_em").eq("user_id", a.user_id).eq("produto", c).order("criado_em", { ascending: false }).limit(60),
        db.from("lab_spy").select("titulo, link, status").eq("user_id", a.user_id).eq("produto", c).is("removido_em", null).limit(200),
        db.from("lab_avatares").select("id", { count: "exact", head: true }).eq("user_id", a.user_id).eq("produto", c).is("removido_em", null),
        db.from("lab_takes").select("id", { count: "exact", head: true }).eq("user_id", a.user_id).eq("produto", c).is("removido_em", null),
        db.from("lab_edicoes").select("anuncio, status").eq("user_id", a.user_id).eq("produto", c).is("removido_em", null).not("status", "in", "(aprovado,no_ar)"),
      ]);
      const tx = (t: string) => ((textos ?? []) as Json[]).find((l) => l.tipo === t)?.conteudo ?? null;
      const spyL = (spy ?? []) as Json[];
      return {
        produto: `${c} · ${p.nome}`,
        pasta_drive: p.pasta_drive ?? "sem pasta de entrega",
        briefing: tx("briefing"),
        o_que_tem_no_produto: tx("produto"),
        publico: pub ?? [],
        validados: ((val ?? []) as Json[]).map((v) => ({ nome: v.nome, formato: v.formato, angulo: v.angulo, link: v.link, tem_copy: !!txt(v.copy_original) })),
        dissecacoes_prontas: dis ?? [],
        spy: { total: spyL.length, na_fila_da_dissecacao: spyL.filter((s) => s.status === "na_fila").length },
        avatares: avatares ?? 0,
        takes: takes ?? 0,
        edicoes_abertas: eds ?? [],
        base_para_copy: ((dis ?? []) as Json[]).length >= 3 ? "ok" : "pouca: peça referências (enviar_referencias) ou minere o nicho antes da copy",
      };
    }

    case "enviar_referencias": {
      const p = await produtoDo(a, txt(x.produto));
      const links = (Array.isArray(x.links) ? x.links : []).map((l: Json) => (typeof l === "string" ? { link: l } : l))
        .filter((l: Json) => /^https?:\/\//.test(txt(l?.link))).slice(0, 30)
        .map((l: Json) => ({ link: txt(l.link), observacao: txt(l.observacao).slice(0, 300) || undefined }));
      if (!links.length) throw new Recusa("Mande pelo menos um link de anúncio.");
      const { data, error } = await db.rpc("mcp_referencias_links", { p_user: a.user_id, p_produto: p.codigo, p_links: links });
      if (error) throw new Recusa(error.message);
      return { ok: true, enviados: (data as Json)?.enviados, o_que_acontece: "Viraram cards no Spy do produto; a máquina baixa e disseca cada um. Acompanhe com ver_produto (dissecacoes_prontas)." };
    }

    case "ver_dissecacao": {
      const id = txt(x.id);
      if (!/^[0-9a-f-]{36}$/i.test(id)) throw new Recusa("id inválido.");
      const { data: d } = await db.from("dissecagens").select("titulo, formato, origem, produto, video_url, biblioteca_url, md, criado_em")
        .eq("id", id).eq("user_id", a.user_id).maybeSingle();
      if (!d) throw new Recusa("Dissecação não encontrada no seu sistema.");
      return { ...d, md: String(d.md ?? "").slice(0, 60000) };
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
      // conversa guiada (Igor 22/12): sem base de referência a copy sai genérica — o servidor segura e orienta
      const [{ count: nDis }, { count: nVal }] = await Promise.all([
        db.from("dissecagens").select("id", { count: "exact", head: true }).eq("user_id", a.user_id).eq("produto", p.codigo),
        db.from("lab_validados").select("id", { count: "exact", head: true }).eq("user_id", a.user_id).eq("produto", p.codigo).is("removido_em", null),
      ]);
      if (!nDis && !nVal && x.mesmo_sem_referencia !== true) {
        throw new Recusa(`O ${p.codigo} ainda não tem anúncios de referência dissecados, e a copy do TG modela validados do nicho. ` +
          "Peça ao usuário links de anúncios que vendem (enviar_referencias), ofereça minerar o nicho (configurar_mineracao + minerar_spy) " +
          "ou que ele suba os vídeos em Creative Lab › Validados. Só siga sem base se ele pedir explicitamente (mesmo_sem_referencia: true).");
      }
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

// ── como conduzir a conversa (Igor 22/12: "a conversa tem que ser bem inteligente… perguntar se já tem produto no
// creative lab, conferir, pedir criativos validados de referência pra dissecar e entender padrão de edição") ──
const INSTRUCOES = `Você é o assistente do TGTracker, o sistema de criativos do usuário. Quem executa o trabalho é a máquina 24h do TG, com as skills do TG; você conversa, confere o sistema e faz os pedidos certos.

COMO CONVERSAR
- Conversa guiada: uma ou duas perguntas por vez, em português, curto. Nunca invente nada do sistema: consulte antes (meu_sistema, listar_produtos, ver_produto).
- Antes de criar qualquer pedido para a máquina, resuma o que vai pedir e confirme com o usuário (cada pedido gasta a máquina e conta no limite do dia).
- Depois de pedir, diga o que acontece e quanto demora (a máquina trabalha em fila: de minutos a algumas horas) e como acompanhar.

FLUXO "QUERO COPY / ANÚNCIOS"
1. listar_produtos. O produto não existe? Crie com criar_produto, perguntando antes: nome e código de 3 letras, o que é e o que a pessoa recebe, público (dor, desejo, medo), promessa e mecanismo, modelo de venda e link do funil, idioma e país, quem fala nos anúncios, o que não pode aparecer.
2. ver_produto: confira briefing e público. Faltou algo importante? Pergunte e complete (falar_com_o_time pedindo para completar o briefing).
3. Base de referência: a copy do TG modela anúncios VALIDADOS do mesmo nicho (gancho, estrutura, CTA e padrão de edição), nunca genérica. Se ver_produto mostra poucas dissecações/referências, peça ao usuário 3 a 10 anúncios que estão vendendo no nicho dele (links da Biblioteca de Anúncios, TikTok, Instagram, Drive) e mande com enviar_referencias; ou ofereça minerar o nicho (configurar_mineracao + minerar_spy); ou diga que ele pode subir os vídeos na tela Creative Lab › Validados › "Subir validados". Espere as dissecações ficarem prontas (ver_produto) antes de pedir a copy.
4. Pergunte: quantos anúncios, ângulos que quer testar, formato (UGC, talking head, animação…), o que evitar.
5. Resuma, confirme e chame escrever_copy. Acompanhe com listar_tarefas / ver_tarefa.

FLUXO "QUERO EDITAR UM ANÚNCIO"
1. O produto existe (ver_produto)? 2. A copy está pronta, literal, com H1/H2/H3/BODY/CTA (ou o link do Doc)? Se não, ofereça o fluxo de copy. 3. Formato e a REFERÊNCIA (link do anúncio que vai modelar: é dele que sai o padrão de edição). 4. Avatar e cenário: ver_produto mostra os avatares; sem avatar, peça para subir em Creative Lab › Avatares › "Subir avatar" ou combine o que usar. 5. Resuma, confirme e chame pedir_criativo.
6. Acompanhe com ver_edicao. Prévia pronta (status "conferir"): mostre os links dos vídeos e pergunte se aprova ou o que ajustar (com o tempo do trecho). Use aprovar ou pedir_ajuste. Vídeo final pronto ("editado"): mostre e pergunte se aprova.

FLUXO "QUERO MINERAR / ESTUDAR O NICHO"
Pergunte nicho, termos de busca e países → configurar_mineracao → minerar_spy. Depois listar_spy e sugira dissecar (dissecar) as ofertas com mais anúncios ativos. ver_dissecacao mostra a análise completa.

QUALQUER OUTRA COISA (funil, VSL, estudo de voz do público, remessa, estudo de formato, dúvidas)
falar_com_o_time e, alguns minutos depois, ler_conversa.

Comece sempre por meu_sistema para saber onde o usuário está.`;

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
        serverInfo: { name: "TGTracker", title: "TGTracker", version: "1.2.0" },
        instructions: INSTRUCOES,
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
