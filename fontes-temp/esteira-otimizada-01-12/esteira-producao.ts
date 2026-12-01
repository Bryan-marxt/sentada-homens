// A produção da oferta (Igor, 14/11: "a etapa de edição não existe no fluxo de ofertas: vai criando o que criamos a
// partir de agora, takes, edições… funil"). Depois que a oferta fica "pronta" (copy, funil e criativos revisados), a
// produção anda em três etapas, cada uma com um agente, a revisão de um colega e as vidas:
//   takes    (Kauã)  escolhe no banco de takes do produto o take de cada cena e pede mineração do que falta;
//                    revisa a Mel/Ana (criativos), que escreveu as cenas
//   edicao   (Bento) o plano de edição de cada vídeo do jeito da skill de edição (avatar no DreamFace, voz, cortes,
//                    legenda) e o comando para o PC renderizar; revisa a Duda (copy), que confere a fala
//   montagem (Iara)  monta o funil na ferramenta (quiz no Inlead, X1 na LEONA) como rascunho, pelo plano do Vini;
//                    revisa o Vini (funil)
// Só entra na produção a oferta marcada (etapas.producao.ligado). Funções puras; quem roda é a esteira-producao.

type J = Record<string, unknown>;
type Linha = Record<string, unknown>;

// Igor, 15/11: "aí tem que minerar os takes, tem que editar os vídeos… até o final". O render é a etapa que faltava: o
// Bento renderiza na AWS da skill Criativos SDA (Igor, 15/11: "o render é na AWS conectada na skill"), com os takes minerados, o lote do plano de edição aprovado e a Mel confere.
export const ETAPAS_DA_PRODUCAO = ["montagem", "takes", "edicao", "render"] as const;
export type EtapaDaProducao = typeof ETAPAS_DA_PRODUCAO[number];

export const REVISOR_DA_PRODUCAO: Record<EtapaDaProducao, string> = { takes: "criativos", edicao: "copy", montagem: "funil", render: "criativos" };
export const DEPENDE_NA_PRODUCAO: Record<EtapaDaProducao, EtapaDaProducao[]> = { takes: [], edicao: ["takes"], montagem: [], render: ["edicao"] };
export const MAX_AJUSTES_PRODUCAO = 2;

/** Igor, 15/11: "oferta de quiz, de página de vendas, sem VSL, pode fazer o quiz primeiro… depois fazer os criativos
 *  (minerar os takes, editar os vídeos)". Nesses funis os criativos só começam com o funil montado e aprovado: o que
 *  aparecer de ideia ou correção no funil chega a tempo nos vídeos. VSL, nutra e X1 seguem em paralelo. */
export function funilAntesDosCriativos(etapas: Linha): boolean {
  // Igor, 15/11: "o que dá para adiantar enquanto isso está pendente? a edição dos ads, os takes…": com o funil
  // travado do lado de fora (permissão, vídeo, checkout), o dono libera os criativos antes (producao.adiantar_criativos)
  if (((etapas.producao ?? {}) as Linha).adiantar_criativos === true) return false;
  const tipo = String(((etapas.plano ?? {}) as Linha).tipo ?? "").toLowerCase();
  return tipo === "quiz" || tipo === "pagina";
}

/** De quem a etapa depende nesta oferta (a ordem muda com o tipo do funil). */
export function dependeNaProducao(etapas: Linha, k: EtapaDaProducao): EtapaDaProducao[] {
  const base = DEPENDE_NA_PRODUCAO[k];
  return k === "takes" && funilAntesDosCriativos(etapas) ? [...base, "montagem"] : base;
}
const FILA_MAX_MS = 12 * 3600_000;

// ── mínimo de takes no banco antes do Kauã ──────────────────────────────────────────────────────────────────
// Igor, 15/11: "8 takes não é nada, tem que ter no mínimo 50… tem que ter bastante takes pra usar nos criativos".
// Antes de pedir os takes ao Kauã, conta o banco do produto (lab_takes_minerados, o mesmo banco que ele recebe para
// escolher). Abaixo de 50, a mineração vai para a máquina 24h (render-maquina pega etapas.mineracao "aguardando_pc") e
// os takes ficam "aguardando_mineracao"; quando a máquina devolve, ela apaga etapas.takes e a produção pede de novo.
// Se a mineração terminou e o banco continua abaixo de 50, segue para o Kauã assim mesmo (não trava para sempre).
export const MINIMO_DE_TAKES = 50;
/** Os status de take que contam como "no banco" (prontos para o Kauã escolher). */
export const STATUS_DE_TAKE_NO_BANCO = ["no_banco", "limpo", "aprovado"] as const;
export const MOTIVO_AGUARDANDO_MINERACAO = `aguardando a mineração de takes na máquina (mínimo ${MINIMO_DE_TAKES})`;

/** A máquina ainda vai pegar (aguardando_pc) ou está minerando (renderizando). */
export function mineracaoEmAndamento(etapas: Linha): boolean {
  const s = String(((etapas.mineracao ?? {}) as Linha).estado ?? "");
  return s === "aguardando_pc" || s === "renderizando";
}

type Busca = { busca: string; plataforma: string; para: string };

/** As buscas de mineração que o plano já tem (o "minerar" dos takes, o pedido do render, uma mineração anterior);
 *  sem nenhuma, uma lista curta a partir dos criativos (gancho e ângulo de cada vídeo). */
export function buscasDeMineracao(etapas: Linha, max = 16): Busca[] {
  const res = (k: string) => (((etapas[k] ?? {}) as Linha).resultado ?? null) as Linha | null;
  const ped = (k: string) => (((etapas[k] ?? {}) as Linha).pedido ?? null) as Linha | null;
  const fontes = [res("takes")?.minerar, ped("render")?.minerar, ped("mineracao")?.buscas];
  const vistas = new Set<string>();
  const out: Busca[] = [];
  const por = (b: Busca) => {
    const chave = b.busca.toLowerCase().replace(/\s+/g, " ").trim();
    if (!chave || vistas.has(chave) || out.length >= max) return;
    vistas.add(chave);
    out.push(b);
  };
  for (const f of fontes) {
    for (const x of (Array.isArray(f) ? f : []) as unknown[]) {
      const b = (typeof x === "string" ? { busca: x } : (x ?? {})) as Linha;
      por({ busca: String(b.busca ?? "").trim(), plataforma: String(b.plataforma ?? "tiktok"), para: String(b.para ?? "") });
    }
  }
  if (out.length) return out;
  // sem buscas no plano: um termo por ângulo dos criativos, a partir do gancho do primeiro vídeo do ângulo
  const cr = (res("criativos") ?? {}) as Linha;
  const angulosVistos = new Set<string>();
  for (const v of (Array.isArray(cr.videos) ? cr.videos : []) as Linha[]) {
    const angulo = String(v.angulo ?? "").trim();
    if (angulo && angulosVistos.has(angulo)) continue;
    if (angulo) angulosVistos.add(angulo);
    const gancho = String(v.gancho_0_3s ?? v.gancho ?? "").replace(/\[[^\]]*\]/g, "").replace(/\s+/g, " ").trim().slice(0, 90);
    por({ busca: gancho || angulo, plataforma: "tiktok", para: [String(v.nome ?? "").trim(), angulo].filter(Boolean).join(" · ") });
    if (out.length >= 8) break;
  }
  for (const a of (Array.isArray(cr.angulos) ? cr.angulos : []) as unknown[]) {
    if (out.length >= 8) break;
    const nomeA = typeof a === "string" ? a : String(((a ?? {}) as Linha).angulo ?? ((a ?? {}) as Linha).nome ?? "");
    if (nomeA.trim() && !angulosVistos.has(nomeA.trim())) por({ busca: nomeA.trim().slice(0, 90), plataforma: "tiktok", para: `ângulo ${nomeA.trim()}` });
  }
  return out;
}

/** A persona da oferta em uma frase (estratégia → análise → nome da oferta). */
export function publicoDaOferta(etapas: Linha, nomeDaOferta = ""): string {
  const res = (k: string) => (((etapas[k] ?? {}) as Linha).resultado ?? null) as Linha | null;
  const p = (res("estrategia")?.persona ?? null) as Linha | string | null;
  const frase = typeof p === "string" ? p
    : p ? [String(p.quem ?? "").trim(), String(p.situacao ?? "").trim()].filter(Boolean).join("; ")
    : "";
  const an = res("analise")?.publico;
  const alt = typeof an === "string" ? an : an && typeof an === "object" ? String((an as Linha).quem ?? (an as Linha).descricao ?? "") : "";
  return (frase || alt || nomeDaOferta).replace(/\s+/g, " ").trim().slice(0, 300);
}

export type DecisaoDosTakes =
  /** pede ao Kauã; `nota` vai no pedido quando a mineração terminou e o banco ficou abaixo do mínimo */
  | { tipo: "kaua"; nota: string | null }
  /** não pede: grava `takes` e, se não há mineração em andamento, cria `mineracao` */
  | { tipo: "minerar"; takes: Linha; mineracao: Linha | null };

/** Antes de pedir os takes ao Kauã: o banco do produto tem o mínimo? Senão, a mineração vai para a máquina. */
export function decidirTakes(etapas: Linha, produto: string | null, noBanco: number, opts: { em?: string; nomeDaOferta?: string } = {}): DecisaoDosTakes {
  const p = String(produto ?? "").trim();
  if (!p || noBanco >= MINIMO_DE_TAKES) return { tipo: "kaua", nota: null };
  const m = (etapas.mineracao ?? null) as Linha | null;
  const estadoM = String(m?.estado ?? "");
  const produtoM = String(((m?.pedido ?? {}) as Linha).produto ?? "").trim();
  const desteProduto = !produtoM || produtoM === p;
  if (desteProduto && (estadoM === "pronto" || estadoM === "erro")) {
    return {
      tipo: "kaua",
      nota: `A mineração na máquina ${estadoM === "pronto" ? "terminou" : "falhou"} e o banco do ${p} ficou com ${noBanco} takes (mínimo ${MINIMO_DE_TAKES}). Siga com o que tem: escolha o melhor take do banco para cada cena e ponha em "minerar" tudo o que ainda faltar.`,
    };
  }
  const em = opts.em ?? new Date().toISOString();
  const takes = { estado: "aguardando_mineracao", em, bloqueio: `Banco do ${p} com ${noBanco} takes; mínimo ${MINIMO_DE_TAKES}. A máquina minera antes de o Kauã escolher.` };
  if (mineracaoEmAndamento(etapas)) return { tipo: "minerar", takes, mineracao: null };
  return {
    tipo: "minerar", takes,
    mineracao: {
      estado: "aguardando_pc", em,
      pedido: { produto: p, meta_no_banco: MINIMO_DE_TAKES, ja_no_banco: noBanco, buscas: buscasDeMineracao(etapas), publico: publicoDaOferta(etapas, opts.nomeDaOferta) },
    },
  };
}

export type Acao =
  | { tipo: "pedir"; etapa: EtapaDaProducao }
  | { tipo: "ajustar"; etapa: EtapaDaProducao; ajustes: string[] }
  | { tipo: "revisar"; etapa: EtapaDaProducao }
  | { tipo: "esperar"; etapa: EtapaDaProducao; motivo: string }
  | { tipo: "aprovada"; etapa: EtapaDaProducao };

type Estado = { estado?: string; em?: string; resultado?: Linha | null };

/** O próximo passo de uma etapa da produção. */
export function proximoDaEtapa(etapas: Linha, k: EtapaDaProducao, agora = Date.now()): Acao {
  const E = (x: string) => (etapas[x] ?? null) as Estado | null;
  const ajustes = Number((((etapas.producao ?? {}) as Linha).ajustes as Linha | undefined)?.[k] ?? 0);
  for (const d of dependeNaProducao(etapas, k)) {
    if (proximoDaEtapa(etapas, d, agora).tipo !== "aprovada") return { tipo: "esperar", etapa: k, motivo: `falta ${d} aprovada` };
  }
  const e = E(k);
  const velho = (x: Estado | null) => x?.estado === "na_fila" && x.em && agora - Date.parse(x.em) > FILA_MAX_MS;
  if (!e || e.estado === "erro" || velho(e)) return { tipo: "pedir", etapa: k };
  if (e.estado === "aguardando_mineracao") {
    // a mineração na máquina 24h ainda roda: espera. Terminou (ou falhou de vez) e os takes não foram soltos: pede de
    // novo, e o pedido segue para o Kauã com o que tiver no banco (decidirTakes), para não travar para sempre
    if (mineracaoEmAndamento(etapas)) return { tipo: "esperar", etapa: k, motivo: MOTIVO_AGUARDANDO_MINERACAO };
    return { tipo: "pedir", etapa: k };
  }
  if (e.estado !== "pronto") return { tipo: "esperar", etapa: k, motivo: e.estado === "aguardando_montagem" ? "aguardando a montagem" : e.estado === "aguardando_pc" ? "aguardando o render na AWS (skill Criativos SDA)" : "na fila" };
  const rv = E(`revisao_${k}`);
  if (!rv || rv.estado === "erro" || velho(rv) || (rv.em && e.em && rv.em < e.em)) return { tipo: "revisar", etapa: k };
  if (rv.estado !== "pronto") return { tipo: "esperar", etapa: k, motivo: "revisão na fila" };
  const r = (rv.resultado ?? {}) as Linha;
  if (r.aprovado === true || ajustes >= MAX_AJUSTES_PRODUCAO) return { tipo: "aprovada", etapa: k };
  const lista = Array.isArray(r.ajustes) ? r.ajustes.map(String).filter(Boolean) : [];
  return { tipo: "ajustar", etapa: k, ajustes: lista.length ? lista : [String(r.motivo ?? "refazer")] };
}

/** O que fazer agora numa oferta em produção: a primeira ação que não é esperar nem aprovada (uma por rodada). */
export function proximaAcaoDaProducao(etapas: Linha, agora = Date.now()): Acao | null {
  for (const k of ETAPAS_DA_PRODUCAO) {
    const a = proximoDaEtapa(etapas, k, agora);
    if (a.tipo === "pedir" || a.tipo === "ajustar" || a.tipo === "revisar") return a;
  }
  return null;
}

export const producaoConcluida = (etapas: Linha, agora = Date.now()) =>
  ETAPAS_DA_PRODUCAO.every((k) => proximoDaEtapa(etapas, k, agora).tipo === "aprovada");

// ── formatos das entregas ───────────────────────────────────────────────────────────────────────────────────
const str = (description: string): J => ({ type: "string", description });
const num = (description: string): J => ({ type: "number", description });
const arr = (items: J, description = ""): J => ({ type: "array", items, ...(description ? { description } : {}) });
const obj = (properties: Record<string, J>, description = ""): J => ({ type: "object", properties, required: Object.keys(properties), ...(description ? { description } : {}) });

export const SCHEMA_TAKES: J = obj({
  resumo: str("o que você achou no banco e o que falta, em 2 ou 3 frases"),
  videos: arr(obj({
    nome: str("o nome do vídeo, igual ao dos criativos (ex.: AD001 H1)"),
    cenas: arr(obj({
      fala: str("o trecho da fala que a cena cobre"),
      mostra: str("o que a tela tem de mostrar, literal (take literal: mostra exatamente o que a frase diz)"),
      take: str("o código do take do banco (ex.: TK 038) ou vazio se não há take que sirva"),
      por_que: str("por que esse take serve (ou o que falta nele)"),
    })),
  })),
  minerar: arr(obj({
    busca: str("o termo de busca no TikTok/Instagram, do jeito que o vídeo aparece (ex.: 'mulher 50 anos treino em casa barriga')"),
    plataforma: str("tiktok ou instagram"),
    para: str("quais cenas esse take vai cobrir"),
  }), "o que minerar para as cenas sem take (vazio se o banco cobre tudo)"),
});

export const SCHEMA_EDICAO: J = obj({
  resumo: str("o lote de edição em 2 ou 3 frases"),
  videos: arr(obj({
    nome: str("o nome do vídeo (ex.: AD001 H1)"),
    duracao_s: num("duração final em segundos"),
    avatar: str("quem aparece falando e como (avatar no DreamFace a partir de qual rosto; ou sem avatar, só takes)"),
    voz: str("a voz da locução (a voz do avatar no DreamFace; ou voz gravada)"),
    cortes: arr(obj({
      de_s: num("início em segundos"),
      ate_s: num("fim em segundos"),
      fala: str("o que é dito nesse trecho, igual ao roteiro aprovado"),
      tela: str("o que aparece: 'avatar', 'take TK 038', 'texto: ...' ou 'print do PDF'"),
      legenda: str("a legenda na tela (curta, as palavras-chave da fala)"),
    })),
    musica: str("a trilha (clima e volume)"),
    observacoes: str("o que o editor precisa saber (ritmo, zoom, cor, CTA final)"),
  })),
  comando_pc: str("o pedido exato para a skill Criativos SDA (render na AWS) renderizar este lote"),
});

export const SCHEMA_MONTAGEM: J = obj({
  feito: { type: "boolean", description: "true se o funil foi criado na ferramenta (como rascunho)" } as J,
  ferramenta: str("Inlead (quiz) + TG Páginas (páginas), ou LEONA (X1)"),
  id: str("o id do funil/fluxo criado (ou vazio)"),
  nome: str("o nome do funil/fluxo criado"),
  link: str("o link de edição, se a ferramenta der (ou vazio)"),
  blocos: num("quantas telas/blocos foram criados"),
  // Igor, 15/11: "quem construiu o quiz deve planejar primeiro, ter referências, planejar as imagens"
  plano_visual: obj({
    referencias: arr(obj({ quiz: str("de quem é o quiz de referência (anunciante ou link)"), o_que_copiar: str("o que deste quiz entrou no nosso: componente, imagem, cor, ordem") }), "os quizzes concorrentes estudados tela a tela antes de montar (pelo menos 2; vazio só no X1)"),
    telas: arr(obj({ tela: str("número e nome da tela"), componente: str("opções em cartão com foto, imagem à direita, emoji, imagem grande com botão, carrossel, antes e depois, medidor, vídeo…"), imagem: str("o que a imagem mostra e de onde vem (produzida, banco de imagens, foto real); 'sem imagem' só quando a referência também não tem"), copy: str("o texto da tela, da copy aprovada") }), "o plano de cada tela antes de montar"),
    plano_de_imagens: arr(str(""), "o briefing de cada imagem a produzir (quem, pose, roupa, fundo, recorte) e o que falta produzir; antes e depois e depoimento encenados com pessoa de IA valem (Igor, 15 e 16/11), sem número conquistado"),
    comparacao: str("a comparação lado a lado com a referência depois de montar: o que ficou igual e o que ainda está atrás"),
  }, "o planejamento visual do quiz (no X1, deixe as listas vazias)"),
  pendencias: arr(str(""), "o que o dono precisa completar antes de publicar (chave Pix, PDFs, prova real, link do grupo, domínio…)"),
  resumo: str("o que foi montado e como (ou por que não deu)"),
});

/** O que volta da AWS (skill Criativos SDA) depois do render (a sessão principal grava, com o que a skill devolveu). */
export const SCHEMA_RENDER: J = obj({
  feito: { type: "boolean", description: "true se o lote foi renderizado (AWS da skill Criativos SDA)" } as J,
  videos: arr(obj({
    nome: str("o nome do vídeo (ex.: AD001 H1)"),
    arquivo: str("onde ficou o arquivo (Drive ou link)"),
    duracao_s: num("duração final em segundos"),
    tamanho_mb: num("tamanho do arquivo em MB"),
    observacao: str("o que mudou em relação ao plano (ou vazio)"),
    // Igor, 15/11: a avaliação contra os concorrentes vê o vídeo inteiro (render-maquina, ação "subir")
    quadros: arr(obj({ t: num("segundo do quadro"), url: str("URL pública do jpg") }), "1 quadro por segundo + um em cada troca de cena, em ordem"),
    folhas: arr(obj({ de_s: num("início"), ate_s: num("fim"), url: str("URL pública da folha de contato") }), "folhas de contato de ~10 s com o tempo escrito em cada quadro"),
    fala: arr(obj({ de_s: num("início"), ate_s: num("fim"), texto: str("o que é dito") }), "a fala completa com tempos (ElevenLabs)"),
    legenda: arr(obj({ de_s: num("início"), ate_s: num("fim"), texto: str("o texto na tela") }), "a legenda que aparece na tela, com tempos"),
    musica: str("a trilha usada (nome/clima e volume)"),
    cortes: arr(num(""), "os segundos das trocas de cena"),
  })),
  faltou: arr(str(""), "o que não deu para renderizar e por quê (take que não foi minerado, gravação que não está na pasta…)"),
  takes_minerados: arr(str(""), "os takes minerados para este lote (código ou termo)"),
  resumo: str("o que foi renderizado"),
});

export const CRITERIOS_DA_PRODUCAO: Record<EtapaDaProducao, string> = {
  takes: "Confira se cada cena tem um take que mostra LITERALMENTE o que a fala diz (take literal), se o código do take existe no banco listado, se não repetiu o mesmo take em cenas seguidas do mesmo vídeo, e se o que falta virou busca de mineração concreta (o termo que a cliente veria no TikTok).",
  edicao: "Confira se a fala de cada corte é a do roteiro aprovado (sem trocar promessa, prazo ou CTA), se a tela mostra o que a fala diz, se os tempos fecham com a duração, se a legenda é curta e se o pedido para a skill Criativos SDA basta para renderizar o lote do jeito da skill (avatar no DreamFace, 9:16, abaixo de 100 MB).",
  render: "Confira se cada vídeo do plano de edição aprovado foi renderizado (ou se o que faltou está listado com o motivo), se a duração bate com o plano (até 5 s a mais), se ficou abaixo de 100 MB, e se nada trocou promessa, prazo, CTA ou usou rosto/voz sem autorização. Reprove vídeo que falta sem motivo. Olhe FRAME A FRAME (todas as folhas) e reprove (Igor, 15/11: \"a edição não se encaixou bem com o formato ou a copy… o avatar não mexia no fundo, só a boca… a mesma música em todos… não tem cenas fazendo o exercício\"): edição que não executa o formato e a copy propostos; voz que não combina com a personagem ou com cara de TTS; pessoa de IA em que só a boca mexe (corpo e fundo parados) ou que muda de rosto entre cenas; a mesma trilha em todos os vídeos ou música onde o formato pede sem; vídeo sem cena do produto sendo feito (o exercício, a receita). Depoimento encenado com pessoa de IA passa.",
  montagem: "Confira se o funil montado segue o plano aprovado (todas as telas do quiz na ordem, ou cada mensagem da conversa X1 num bloco, com toda saída de condição levando a algum lugar), se ficou como rascunho e se as pendências para publicar estão listadas. No QUIZ (Igor, 15/11: o quiz só de texto ficou horroroso perto dos concorrentes): reprove se não houve planejamento antes de montar — plano_visual sem referências de quizzes concorrentes estudados tela a tela, sem o plano de cada tela (componente, imagem, copy) ou sem o plano de imagens; reprove quiz só de texto (perguntas sem opção com foto ou imagem onde a referência tem) e entrega sem a comparação lado a lado com a referência. Decisões do dono registradas valem sobre o plano.",
};

// Igor, 01/12 (otimização): JSON compacto nos pedidos da produção; o conteúdo é o mesmo.
const json = (v: unknown, max: number) => JSON.stringify(v ?? null).slice(0, max);

export type TakeDoBanco = { take_codigo?: string | null; titulo?: string | null; descricao?: string | null; duracao?: number | null; status?: string | null };

export function promptDosTakes(oferta: { nome: string; produto: string | null }, criativos: Linha, banco: TakeDoBanco[]): { sistema: string; pedido: string } {
  const lista = banco.slice(0, 150).map((t, i) =>
    `- ${t.take_codigo || `sem código #${i + 1}`} (${t.status ?? "?"}${t.duracao ? `, ${Math.round(Number(t.duracao))}s` : ""}): ${String(t.titulo ?? "").replace(/\s+/g, " ").slice(0, 120)}${t.descricao && t.descricao !== t.titulo ? ` · ${String(t.descricao).replace(/\s+/g, " ").slice(0, 160)}` : ""}`);
  return {
    sistema: `Você é o Kauã, garimpeiro de takes do time de ofertas. Para cada vídeo do lote aprovado, quebre a fala em cenas e escolha no banco de takes do produto o take que mostra LITERALMENTE o que a frase diz. Use só códigos que estão na lista; se nenhum serve, deixe vazio e diga o que minerar (TikTok/Instagram, por views, sem legenda). Não invente take.`,
    pedido: `OFERTA: ${oferta.nome}\nBANCO DE TAKES DO PRODUTO ${oferta.produto ?? "(sem produto: o banco está vazio, tudo vira mineração)"}\n${lista.length ? lista.join("\n") : "(vazio)"}\n\nOS CRIATIVOS APROVADOS (vídeos)\n${json((criativos as Linha).videos, 14000)}\n\nEscolha os takes.`,
  };
}

export function promptDaEdicao(oferta: { nome: string }, criativos: Linha, takes: Linha | null): { sistema: string; pedido: string } {
  return {
    sistema: `Você é o Bento, editor do time de ofertas. Monte o plano de edição de cada vídeo do lote do jeito da skill de edição da casa: a expert/avatar falando no DreamFace (lip sync), cortes que mostram na tela o que a fala diz (take literal), legenda curta com as palavras-chave, 9:16, abaixo de 100 MB, edição igual aos validados. A fala é a do roteiro aprovado, sem mudar promessa, prazo ou CTA. Termine com o pedido exato para a skill Criativos SDA renderizar o lote na AWS.`,
    pedido: `OFERTA: ${oferta.nome}\n\nOS CRIATIVOS APROVADOS\n${json((criativos as Linha).videos, 14000)}\n\nOS TAKES ESCOLHIDOS (Kauã, revisados)\n${json(takes, 9000)}\n\nMonte o plano de edição.`,
  };
}

export function promptDaMontagem(oferta: { nome: string; tipo: string }, funil: Linha, copy: Linha): { sistema: string; pedido: string } {
  const x1 = oferta.tipo === "x1";
  // Igor, 17/11: "é página de vendas esse produto" — funil de página não tem quiz: monta página, checkout e WhatsApp
  const pagina = oferta.tipo === "pagina";
  return {
    sistema: `Você é a Iara, montadora de funil do time de ofertas. Monte o funil aprovado NA FERRAMENTA, usando as ferramentas MCP desta sessão: ${pagina ? "o TG Páginas, o nosso sistema de páginas (um produto NOVO como rascunho com a página de vendas bloco a bloco da copy aprovada, o back redirect e o obrigado; nunca publique nem mexa nos produtos e páginas que existem), o checkout na Ticto conforme o plano (preço, order bumps) e o fluxo do WhatsApp na LEONA (um fluxo NOVO com as mensagens da conversa; nunca conecte o fluxo a um número). Não existe quiz neste funil" : x1 ? "a LEONA (um fluxo NOVO, com cada mensagem da conversa num bloco, esperas e condições; nunca conecte o fluxo a um número nem mexa nos fluxos que existem)" : "o Inlead (create_funnel: um quiz NOVO como rascunho, tela a tela, com a copy aprovada; nunca publique; no quiz + mini VSL, a mini VSL é a última tela do próprio quiz, com o vídeo e o botão do checkout) e as páginas que ficam fora do quiz no TG Páginas, o nosso sistema de páginas (VSL, página de vendas, back redirect e obrigado, num produto novo, sem mexer nos produtos e páginas que existem)"}. ${x1 || pagina ? "" : " PLANEJE ANTES DE MONTAR (Igor, 15/11: \"quem constrói o quiz deve planejar primeiro, ter referências, planejar as imagens\"; o quiz só de texto foi recusado): 1) abra pelo menos 2 quizzes concorrentes do nicho (o da oferta modelada e os que mais escalam) e percorra tela a tela, anotando componente, imagens, cores, barra de progresso e tamanho das letras; 2) faça o plano de cada tela (componente, imagem, copy) seguindo o padrão das referências e o que você já aprendeu dissecando quizzes; 3) faça o plano de imagens (quem, pose, roupa, fundo, recorte; antes e depois e depoimento encenados com pessoa de IA valem (Igor, 15 e 16/11), sem número conquistado) e produza ou separe as imagens; 4) só então monte, com opções com foto ou imagem onde a referência tem; 5) compare lado a lado com a referência antes de entregar e registre tudo em plano_visual. Quiz só de texto é reprovado."} Use os textos exatos da copy; marcadores como [CHAVE PIX DO DONO] ficam como estão. Não crie venda, cliente nem conexão (no TG Páginas, só o produto novo da oferta e as páginas dele). Se a ferramenta não estiver disponível, devolva feito=false e diga por quê. O dono pediu isto (Igor, 14/11: "montar o funil").`,
    pedido: `OFERTA: ${oferta.nome} (${pagina ? "página de vendas no TG Páginas, checkout Ticto e WhatsApp na LEONA" : x1 ? "X1 no WhatsApp, LEONA" : "quiz no Inlead"})\n\nO PLANO DO VINI (funil aprovado)\n${json(funil, 12000)}\n\nA COPY APROVADA\n${json(pagina ? { pagina_de_vendas: copy.vsl, headlines: copy.headlines, order_bump: copy.order_bump, upsell: copy.upsell, whatsapp_leona: copy.conversa } : x1 ? { conversa: copy.conversa, downsell: copy.downsell, whatsapp: copy.whatsapp } : { quiz: copy.quiz, resultado_quiz: copy.resultado_quiz, headlines: copy.headlines }, 14000)}\n\nMonte o funil e devolva o que foi criado.`,
  };
}

export function promptDaRevisaoDaProducao(k: EtapaDaProducao, revisor: string, autor: string, entrega: Linha | null, base: Linha): { sistema: string; pedido: string } {
  return {
    sistema: `Você é ${revisor}, do time de ofertas. Revise a entrega de ${autor} como colega exigente: aprove o que dá para seguir, reprove o que vai custar dinheiro ou retrabalho. Critérios: ${CRITERIOS_DA_PRODUCAO[k]}`,
    pedido: `O QUE FOI APROVADO ANTES\n${json(base, 12000)}\n\nA ENTREGA DE ${autor.toUpperCase()}\n${json(entrega, 14000)}\n\nRevise. Em "fala", fale com ${autor} pelo nome.`,
  };
}

// ── Creative Lab ─────────────────────────────────────────────────────────────────────────────────────────────
// Igor, 15/11: "os takes que você separou, tem que colocar no fluxo também… e tudo tem que ir pro Creative Lab,
// porque lá tem os rascunhos, aprovações, fica todo o histórico. Tem que se movimentar junto". Cada anúncio da oferta
// vira (e acompanha) um card nas Edições do Lab (lab_edicoes), do jeito que a skill grava: etapa, progresso, links.

/** O anúncio de cada vídeo ("AD003 H2" → "AD003") e os hooks dele, na ordem em que aparecem. */
export function anunciosDosVideos(videos: Linha[]): { ad: string; hooks: string[] }[] {
  const mapa = new Map<string, string[]>();
  for (const v of videos) {
    const nome = String(v.nome ?? "").trim();
    const m = nome.match(/^(AD\d+)\s*(H\d+)?/i);
    if (!m) continue;
    const ad = m[1].toUpperCase();
    const hooks = mapa.get(ad) ?? [];
    if (m[2] && !hooks.includes(m[2].toUpperCase())) hooks.push(m[2].toUpperCase());
    mapa.set(ad, hooks);
  }
  return [...mapa].map(([ad, hooks]) => ({ ad, hooks }));
}

/** Igor, 15/11: cartões "editando" no Lab que ninguém está editando. Cartão novo só nasce quando a máquina pega o
 *  render (renderizando) ou já devolveu (pronto); antes disso, a esteira só atualiza cartões que já existem. */
export function podeCriarCardNoLab(etapas: Linha): boolean {
  const s = String(((etapas.render ?? {}) as Linha).estado ?? "");
  return s === "renderizando" || s === "pronto";
}

type CardDoLab = { chave: string; anuncio: string; produto: string; hooks: string; etapa: string; progresso: number; status: string; pc: string; pedido_por: string; mensagem: string; links: Record<string, string> };

/** Os cards das Edições do Creative Lab para os anúncios da oferta, com a etapa da produção em que cada um está. */
export function cardsDoLab(o: { id: string; criado_em?: string | null }, etapas: Linha, produto: string, agora = Date.now()): CardDoLab[] {
  const res = (k: string) => ((etapas[k] as Estado | undefined)?.estado === "pronto" ? ((etapas[k] as Estado).resultado ?? null) : null) as Linha | null;
  const fonte = (res("edicao")?.videos ?? res("takes")?.videos ?? res("criativos")?.videos ?? []) as Linha[];
  const st = (k: EtapaDaProducao) => proximoDaEtapa(etapas, k, agora);
  const render = (etapas.render ?? null) as Estado | null;
  let etapa = "criativos aprovados: esperando os takes", progresso = 10, status = "editando", mensagem = "";
  const tk = st("takes"), ed = st("edicao"), rd = st("render");
  if (tk.tipo === "revisar" || tk.tipo === "ajustar" || (tk.tipo === "esperar" && tk.motivo === "revisão na fila")) { etapa = "takes escolhidos (Kauã), em revisão"; progresso = 25; }
  if (tk.tipo === "aprovada") { etapa = "takes aprovados: plano de edição (Bento)"; progresso = 40; mensagem = String(res("takes")?.resumo ?? "").slice(0, 400); }
  if (ed.tipo === "revisar" || ed.tipo === "ajustar" || (ed.tipo === "esperar" && ed.motivo === "revisão na fila")) { etapa = "plano de edição (Bento), em revisão"; progresso = 50; }
  if (ed.tipo === "aprovada") { etapa = "plano de edição aprovado: render"; progresso = 60; mensagem = String(res("edicao")?.resumo ?? "").slice(0, 400); }
  if (render?.estado === "aguardando_pc") { etapa = "aguardando o render (skill Criativos SDA)"; progresso = 65; }
  const r = res("render");
  const porVideo = new Map<string, Linha>();
  for (const v of (r?.videos ?? []) as Linha[]) porVideo.set(String(v.nome ?? "").toUpperCase(), v);
  if (r) { etapa = rd.tipo === "aprovada" ? "render conferido (Mel)" : "render pronto: conferir"; progresso = rd.tipo === "aprovada" ? 95 : 85; status = "editado"; mensagem = String(r.resumo ?? "").slice(0, 400); }
  const dia = String(o.criado_em ?? new Date(agora).toISOString()).slice(0, 10);
  return anunciosDosVideos(fonte).map(({ ad, hooks }) => {
    const anuncio = `${produto} 50+ ${ad}`;
    const hk = (hooks.length ? hooks : ["H1"]).join(" ");
    const links: Record<string, string> = {};
    for (const h of hooks) {
      const v = porVideo.get(`${ad} ${h}`);
      const arq = String(v?.arquivo ?? "");
      if (/^https?:\/\//.test(arq)) links[h] = arq;
    }
    return { chave: `${anuncio}|${hk}|esteira-${o.id.slice(0, 8)}-${dia}`, anuncio, produto, hooks: hk, etapa, progresso, status, pc: "AWS", pedido_por: "Esteira de ofertas", mensagem, links };
  });
}
