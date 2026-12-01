// Os estudos do time de ofertas (a função dos estudos; o nome ficou do primeiro trabalho dela, a dissecação).
// Igor, 14/11: "dissecação dos produtos da Spy Library, cada agente na sua parte, e ficarmos mais inteligentes por
// nicho, tipo de oferta… isso sempre tem que estar rodando, e o aprendizado de fato" e "os próprios agentes precisam
// revisar o seu processo e ver onde podem melhorar; eles têm vida, se errar vai ser demitido".
// Chamada pelo orquestrador da esteira-ofertas a cada rodada (2 min), com o segredo da frota. Tudo passa pela fila do
// Claude Code (esteira_fila_ia): aqui só se pede e se guarda o que voltou.
//  1. guarda o que voltou da fila: dissecações (viram conhecimento), estudos do dia (viram documento + conhecimento)
//     e revisões do próprio processo (viram documento + regras no prompt; quem admite que repetiu erro perde vida);
//  2. vidas: quem passou um dia de trabalho sem estudo perde uma;
//  3. pede o próximo: o estudo do dia de quem ainda não estudou (no expediente); com a fila livre, a revisão do próprio
//     processo de quem trabalhou na semana; e, com a fila livre, o próximo produto da Spy Library.
// Regras puras em _shared/time-dissecacao.ts, time-conhecimento.ts, time-estudos.ts e time-vidas.ts.

import { clienteDeServico, corsHeaders, falha, ok } from "../_shared/agente-runtime.ts";
import { requireSharedSecret } from "../_shared/tenant.ts";
import { SCHEMA_ESTUDO, SYSTEM_BASE, textoDaPagina } from "../_shared/esteira-etapas.ts";
import { PESSOAS_DO_TIME } from "../_shared/esteira-orquestrador.ts";
import { agoraEmBrasilia, ehDiaDeTrabalho, type Jornada, lerJornada, noExpediente } from "../_shared/time-jornada.ts";
import { type ProdutoDaSpy, promptDaDissecacao, proximoParaDissecar, regrasDaDissecacao, regrasDaFicha, schemaDaDissecacao, tipoDaCategoria } from "../_shared/time-dissecacao.ts";
import { CARGOS_FORA_DO_FLUXO } from "../_shared/time-conhecimento.ts";
import { guardarConhecimento } from "../_shared/time-conhecimento-db.ts";
import { type Evento, FOCO_DO_ESTUDO, licoesParaOPrompt, NOMES_DO_CARGO } from "../_shared/time-vidas.ts";
import { imagensDoDossie, materialDaAutorrevisao, promptDaAutorrevisao, promptDoEstudo, regrasDaAutorrevisao, type RevisaoRecebida, SCHEMA_AUTORREVISAO } from "../_shared/time-estudos.ts";
import { membroAtivo, perderVida, registrarNoTime } from "../_shared/time-db.ts";
import { type AnuncioParaEstudo, ESTUDO_EDICAO, familiaDoFormato, promptDoEstudoDeEdicao, proximoParaEstudarEdicao, regrasDoEstudoDeEdicao, SCHEMA_ESTUDO_EDICAO } from "../_shared/time-edicao.ts";
import { CARGOS_QUE_DISSECAM } from "../_shared/time-dissecacao.ts";
import { ESTUDO_QUIZ, promptDoEstudoDeQuiz, proximoParaEstudarQuiz, type QuizParaEstudo, regrasDoEstudoDeQuiz, SCHEMA_ESTUDO_QUIZ, telasDoFunil } from "../_shared/time-quiz.ts";

type Linha = Record<string, unknown>;
const DISSECAR = "dissecar_";

async function lerPagina(url: string | null): Promise<string> {
  if (!url || /api\.whatsapp\.com|wa\.me/.test(url)) return "";
  try {
    const r = await fetch(url, {
      redirect: "follow",
      headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36", "Accept-Language": "pt-BR,pt;q=0.9" },
      signal: AbortSignal.timeout(20_000),
    });
    if (!r.ok) return "";
    const t = textoDaPagina(await r.text());
    return t.length < 300 ? "" : t; // página montada no navegador (Inlead, Typebot): vazia por aqui
  } catch { return ""; }
}

// deno-lint-ignore no-explicit-any
type Cliente = any;

/** O material de um produto: o dossiê do robô (se houver) e o texto da página de destino. */
async function material(supabase: Cliente, dono: string, p: ProdutoDaSpy): Promise<string> {
  const { data: d } = await supabase.from("lab_ofertas").select("etapas, funil").eq("user_id", dono).eq("page_id", p.page_id).is("removido_em", null).limit(1).maybeSingle();
  const et = (((d as Linha | null)?.etapas ?? {}) as Linha);
  const dados = (k: string) => { const v = et[k] as Linha | undefined; return v ? JSON.stringify(v.dados ?? v).slice(0, 2500) : ""; };
  const ads = (((et.top_ads as Linha | undefined)?.dados as Linha | undefined)?.anuncios ?? []) as Linha[];
  const nos = ((((d as Linha | null)?.funil ?? {}) as Linha).nos ?? []) as Linha[];
  const pagina = await lerPagina(p.link_destino ?? null);
  return [
    ads.length ? `ANÚNCIOS QUE MAIS ESCALAM (dossiê do robô)\n${ads.slice(0, 8).map((a, i) => `${i + 1}. ${a.dias_no_ar ?? "?"} dias no ar · hook: "${String(a.hook ?? "").slice(0, 200)}" · ${JSON.stringify(a.analise ?? {}).slice(0, 600)}`).join("\n")}` : "",
    nos.length ? `FUNIL (telas)\n${nos.slice(0, 40).map((n) => `${n.tipo ?? ""}: ${String(n.titulo ?? n.texto ?? "").slice(0, 120)}`).join(" | ")}` : "",
    ...["oferta", "mecanismo", "publico", "padrao", "copy"].map((k) => (dados(k) ? `${k.toUpperCase()} (dossiê)\n${dados(k)}` : "")),
    pagina ? `PÁGINA DE DESTINO (texto lido agora)\n${pagina.slice(0, 7000)}` : "",
  ].filter(Boolean).join("\n\n") || "(só a ficha da Spy Library: disseque o que dá para ver dela e deixe vazias as partes sem material)";
}

/** 1. As respostas da fila viram conhecimento (uma vez: o evento "dissecacao" com o id do item marca). */
async function guardarRespostas(supabase: Cliente, dono: string): Promise<number> {
  const { data: respondidos } = await supabase.from("esteira_fila_ia").select("id, alvo, estado, resultado, erro")
    .eq("user_id", dono).like("alvo", `${DISSECAR}%`).in("estado", ["pronto", "erro"]).order("concluido_em", { ascending: false }).limit(10);
  const resp = (respondidos ?? []) as Linha[];
  if (!resp.length) return 0;
  const { data: feitos } = await supabase.from("ofertas_time_eventos").select("dados").eq("user_id", dono).eq("tipo", "dissecacao")
    .in("dados->>fila_id", resp.map((r) => String(r.id)));
  const consumidos = new Set(((feitos ?? []) as Linha[]).map((f) => String((f.dados as Linha | undefined)?.fila_id ?? "")));
  let n = 0;
  for (const r of resp) {
    if (consumidos.has(String(r.id))) continue;
    const pageId = String(r.alvo).slice(DISSECAR.length);
    const { data: prod } = await supabase.from("lab_spy_achados").select("anunciante, categoria, nicho").eq("user_id", dono).eq("page_id", pageId).limit(1).maybeSingle();
    const pr = (prod ?? {}) as Linha;
    const tipo = tipoDaCategoria(pr.categoria as string | null, pr.nicho as string | null);
    const res = (r.estado === "pronto" ? r.resultado : null) as Linha | null;
    // os cargos que dissecaram esta (o formato pedido só tinha eles); a ficha também vira regra para quem usa cada peça
    const cargosDaVez = Object.keys(((res?.partes ?? {}) as Linha));
    const regras = [...regrasDaDissecacao(res), ...regrasDaFicha(res, cargosDaVez.length ? cargosDaVez : null)];
    const { data: dos } = await supabase.from("lab_ofertas").select("etapas, funil").eq("user_id", dono).eq("page_id", pageId).is("removido_em", null).limit(1).maybeSingle();
    const imagens = imagensDoDossie((dos as Linha | null)?.etapas as Linha | null, (dos as Linha | null)?.funil as Linha | null);
    const guardadas = await guardarConhecimento(supabase, dono, regras, { nicho: pr.nicho as string | null, tipo, page_id: pageId, anunciante: pr.anunciante as string | null, origem: "dissecacao" });
    const { error } = await supabase.from("ofertas_time_eventos").insert({
      user_id: dono, membro_id: null, chave: "time", tipo: "dissecacao",
      texto: `${pr.anunciante ?? pageId}: ${guardadas} regra${guardadas === 1 ? "" : "s"} para o time`,
      dados: {
        fila_id: r.id, page_id: pageId, anunciante: pr.anunciante ?? null, nicho: pr.nicho ?? null, categoria: pr.categoria ?? null, tipo,
        regras: guardadas, cargos: [...new Set(regras.map((x) => x.chave))], resumo: res?.resumo ?? null,
        por_que_escala: res?.por_que_escala ?? [], termos_fortes: res?.termos_fortes ?? [], partes: res?.partes ?? {}, ficha: res?.ficha ?? null, imagens,
        erro: r.estado === "erro" ? r.erro ?? "erro" : null,
      },
    });
    if (error) console.warn(`[dissecar] evento: ${error.message}`);
    n++;
  }
  return n;
}

/** As lições do estudo do dia de cada um também entram no conhecimento, com o nicho do material estudado (uma vez). */
async function guardarEstudos(supabase: Cliente, dono: string): Promise<number> {
  const { data } = await supabase.from("ofertas_time_eventos").select("id, chave, dados").eq("user_id", dono).eq("tipo", "estudo")
    .is("dados->>no_conhecimento", null).order("criado_em", { ascending: false }).limit(20);
  let n = 0;
  for (const e of (data ?? []) as Linha[]) {
    const d = (e.dados ?? {}) as Linha;
    const fonte = (d.fonte ?? {}) as Linha;
    const licoes = (Array.isArray(d.licoes) ? d.licoes : []).filter((x): x is string => typeof x === "string" && x.trim().length > 11);
    n += await guardarConhecimento(supabase, dono,
      licoes.map((t) => ({ chave: String(e.chave), texto: t.trim().slice(0, 400), onde: `estudo do dia${fonte.anunciante ? ` (${fonte.anunciante})` : ""}` })),
      { nicho: (fonte.nicho as string | null) ?? null, tipo: "", page_id: (fonte.page_id as string | null) ?? null, anunciante: (fonte.anunciante as string | null) ?? null, origem: "estudo" });
    await supabase.from("ofertas_time_eventos").update({ dados: { ...d, no_conhecimento: true } }).eq("id", e.id as string);
  }
  return n;
}

// ── estudo do dia e revisão do próprio processo ─────────────────────────────────────────────────────────────
const cargosDoFluxo = () => Object.keys(NOMES_DO_CARGO).filter((k) => !CARGOS_FORA_DO_FLUXO.includes(k));
const quemE = (m: { nome: string }, chave: string) => `${m.nome}, ${PESSOAS_DO_TIME[chave]?.cargo ?? chave} do time de ofertas`;

async function licoesDoCargo(supabase: Cliente, dono: string, chave: string): Promise<string> {
  const { data } = await supabase.from("ofertas_time_eventos").select("tipo, texto, dados, criado_em")
    .eq("user_id", dono).eq("chave", chave).in("tipo", ["autorrevisao", "licao", "pedido_do_dono", "estudo"]).order("criado_em", { ascending: false }).limit(40);
  return licoesParaOPrompt((data ?? []) as Evento[], 12);
}

/** Uma pergunta no Google (Gemini com google_search aterrado): resposta curta e as fontes. */
async function buscarNoGoogle(pergunta: string): Promise<{ resposta?: string; fontes?: string[]; erro?: string }> {
  const key = Deno.env.get("GOOGLE_API_KEY");
  if (!key) return { erro: "GOOGLE_API_KEY não configurada" };
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=${encodeURIComponent(key)}`, {
      method: "POST", headers: { "Content-Type": "application/json" }, signal: AbortSignal.timeout(30_000),
      body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: pergunta }] }], tools: [{ google_search: {} }], generationConfig: { temperature: 0.2, maxOutputTokens: 2000 } }),
    });
    if (!r.ok) return { erro: `busca falhou (${r.status})` };
    const j = await r.json();
    const cand = j?.candidates?.[0];
    const resposta = ((cand?.content?.parts ?? []) as Linha[]).map((p) => (typeof p?.text === "string" ? p.text : "")).join("").trim();
    const fontes = ((cand?.groundingMetadata?.groundingChunks ?? []) as Linha[]).map((c) => String(((c.web ?? {}) as Linha).uri ?? "")).filter(Boolean).slice(0, 8);
    return { resposta: resposta || "nada encontrado", fontes };
  } catch (e) { return { erro: e instanceof Error ? e.message : String(e) }; }
}

/** O que voltou da fila (estudos e revisões do processo de hoje) vira documento no histórico do time. */
async function guardarDoDia(supabase: Cliente, dono: string): Promise<number> {
  const hoje = agoraEmBrasilia().dia;
  const { data: itens } = await supabase.from("esteira_fila_ia").select("id, alvo, resultado")
    .eq("user_id", dono).eq("rodada", `dia-${hoje}`).eq("estado", "pronto").or("alvo.like.estudo_%,alvo.like.autorrevisao_%").limit(40);
  const lista = (itens ?? []) as Linha[];
  if (!lista.length) return 0;
  const { data: evs } = await supabase.from("ofertas_time_eventos").select("chave, tipo, dados").eq("user_id", dono).eq("dia", hoje)
    .in("tipo", ["estudo", "estudo_iniciado", "autorrevisao", "autorrevisao_iniciada"]);
  const eventos = (evs ?? []) as Linha[];
  let n = 0;
  for (const it of lista) {
    const alvo = String(it.alvo);
    const auto = alvo.startsWith("autorrevisao_");
    const chave = alvo.slice(auto ? "autorrevisao_".length : "estudo_".length);
    const tipo = auto ? "autorrevisao" : "estudo";
    if (eventos.some((e) => e.chave === chave && e.tipo === tipo)) continue; // já guardado hoje
    const r = (it.resultado ?? {}) as Linha;
    const inicio = (eventos.find((e) => e.chave === chave && e.tipo === `${tipo}${auto ? "_iniciada" : "_iniciado"}`)?.dados ?? {}) as Linha;
    if (!auto) {
      const fonte = (inicio.fonte ?? null) as Linha | null;
      await registrarNoTime(supabase, dono, chave, "estudo", String(r.titulo ?? "Estudo do dia"),
        { ...r, fonte, imagens: inicio.imagens ?? [], web: inicio.web ?? null, fila_id: it.id, modelo: "claude-code (fila)", no_conhecimento: true });
      const licoes = (Array.isArray(r.licoes) ? r.licoes : []).filter((x): x is string => typeof x === "string" && x.trim().length > 11);
      await guardarConhecimento(supabase, dono, licoes.map((t) => ({ chave, texto: t.trim().slice(0, 400), onde: `estudo do dia${fonte?.anunciante ? ` (${fonte.anunciante})` : ""}` })),
        { nicho: (fonte?.nicho as string | null) ?? null, tipo: "", page_id: (fonte?.page_id as string | null) ?? null, anunciante: (fonte?.anunciante as string | null) ?? null, origem: "estudo" });
    } else {
      await registrarNoTime(supabase, dono, chave, "autorrevisao", String(r.titulo ?? "Revisão do meu processo"), { ...r, fila_id: it.id, base: inicio.base ?? null });
      await guardarConhecimento(supabase, dono, regrasDaAutorrevisao(r).map((t) => ({ chave, texto: t.slice(0, 400), onde: "revisão do próprio processo" })), { nicho: "", tipo: "", origem: "autorrevisao" });
      if (r.repetiu_erro_ja_aprendido === true) {
        await perderVida(supabase, dono, chave, "repetiu_erro", String(r.qual_erro_repetiu ?? "").slice(0, 400));
      }
    }
    n++;
  }
  return n;
}

/** Igor, 01/12 (otimização): o estudo do dia (15 pedidos por dia na fila de IA) passa a ser SEMANAL: um por cargo, na segunda-feira
 *  (horário de Brasília). Fora da segunda não se pede estudo e não se cobra a vida do dia anterior. */
const DIA_DO_ESTUDO_SEMANAL = 1; // 0 = domingo, 1 = segunda
const ehDiaDeEstudo = (dia: string) => new Date(`${dia}T12:00:00-03:00`).getUTCDay() === DIA_DO_ESTUDO_SEMANAL;

/** Vidas: quem passou um dia de trabalho sem estudo perde uma (uma vez; quem entrou ontem ou hoje não conta). */
async function cobrarEstudo(supabase: Cliente, dono: string, jornada: Jornada): Promise<void> {
  const ontem = agoraEmBrasilia(Date.now() - 24 * 3600_000).dia;
  if (!jornada.ligado || !ehDiaDeTrabalho(jornada, ontem)) return; // folga não cobra estudo
  if (!ehDiaDeEstudo(ontem)) return; // estudo semanal: só se cobra a vida do dia de estudo
  const { data: ativos } = await supabase.from("ofertas_time_membros").select("chave, contratado_em").eq("user_id", dono).eq("ativo", true);
  const { data: ev } = await supabase.from("ofertas_time_eventos").select("chave, tipo").eq("user_id", dono).eq("dia", ontem).in("tipo", ["estudo", "sem_estudo"]);
  const tem = (chave: string) => ((ev ?? []) as Linha[]).some((e) => e.chave === chave);
  for (const a of (ativos ?? []) as Linha[]) {
    const chave = String(a.chave);
    if (CARGOS_FORA_DO_FLUXO.includes(chave) || String(a.contratado_em).slice(0, 10) >= ontem || tem(chave)) continue;
    await registrarNoTime(supabase, dono, chave, "sem_estudo", `Sem estudo em ${ontem}.`);
    await perderVida(supabase, dono, chave, "sem_estudo", `Dia ${ontem}.`);
  }
}

/** Pede o estudo do dia de quem ainda não estudou (um por chamada; entra no fim da fila, atrás das ofertas). */
async function pedirEstudo(supabase: Cliente, dono: string): Promise<string | null> {
  const hoje = agoraEmBrasilia().dia;
  if (!ehDiaDeEstudo(hoje)) return null; // estudo semanal (segunda-feira)
  const { data: naFila } = await supabase.from("esteira_fila_ia").select("alvo").eq("user_id", dono).eq("rodada", `dia-${hoje}`).like("alvo", "estudo_%");
  const pedidos = new Set(((naFila ?? []) as Linha[]).map((x) => String(x.alvo).slice("estudo_".length)));
  const { data: feitos } = await supabase.from("ofertas_time_eventos").select("chave").eq("user_id", dono).eq("dia", hoje).eq("tipo", "estudo");
  const estudou = new Set(((feitos ?? []) as Linha[]).map((x) => String(x.chave)));
  const chave = cargosDoFluxo().find((k) => !pedidos.has(k) && !estudou.has(k));
  if (!chave) return null;
  const m = await membroAtivo(supabase, dono, chave);
  if (!m) return null;
  // o material: um dossiê do robô que ele ainda não estudou (com anúncios), e a web
  const { data: antes } = await supabase.from("ofertas_time_eventos").select("dados").eq("user_id", dono).eq("chave", chave).eq("tipo", "estudo").order("criado_em", { ascending: false }).limit(10);
  const vistos = new Set(((antes ?? []) as Linha[]).map((e) => String(((e.dados as Linha | undefined)?.fonte as Linha | undefined)?.page_id ?? "")));
  const { data: dossies } = await supabase.from("lab_ofertas").select("page_id, anunciante, nicho, pais, etapas, funil").eq("user_id", dono).is("removido_em", null).limit(60);
  const lista = ((dossies ?? []) as Linha[]).filter((d) => Array.isArray((((d.etapas as Linha | undefined)?.top_ads as Linha | undefined)?.dados as Linha | undefined)?.anuncios));
  const escolhido = lista.find((d) => !vistos.has(String(d.page_id))) ?? lista[Math.floor(Math.random() * Math.max(1, lista.length))] ?? null;
  const et = ((escolhido?.etapas ?? {}) as Linha);
  const ads = (((et.top_ads as Linha | undefined)?.dados as Linha | undefined)?.anuncios ?? []) as Linha[];
  const nos = (((escolhido?.funil ?? {}) as Linha).nos ?? []) as Linha[];
  const material = escolhido ? [
    `OFERTA: ${escolhido.anunciante} · nicho ${escolhido.nicho ?? "?"} · ${escolhido.pais ?? ""}`,
    `ANÚNCIOS (do que mais escala):\n${ads.slice(0, 8).map((a, i) => `${i + 1}. ${a.dias_no_ar ?? "?"} dias no ar · hook: "${String(a.hook ?? "").slice(0, 160)}" · ${JSON.stringify(a.analise ?? {}).slice(0, 500)}`).join("\n")}`,
    nos.length ? `FUNIL (telas): ${nos.slice(0, 30).map((n) => `${n.tipo ?? ""}: ${String(n.titulo ?? n.texto ?? "").slice(0, 100)}`).join(" | ")}` : "",
    et.oferta ? `OFERTA (dossiê): ${JSON.stringify((et.oferta as Linha).dados ?? et.oferta).slice(0, 2500)}` : "",
    et.mecanismo ? `MECANISMO (dossiê): ${JSON.stringify((et.mecanismo as Linha).dados ?? et.mecanismo).slice(0, 2000)}` : "",
  ].filter(Boolean).join("\n\n") : "(nenhum dossiê com anúncios ainda: estude pela web)";
  const foco = FOCO_DO_ESTUDO[chave] ?? chave;
  const pergunta = `${foco}${escolhido?.nicho ? ` no nicho de ${escolhido.nicho}` : ""} (marketing de resposta direta, infoproduto e nutra, 2026)`;
  const web = await buscarNoGoogle(pergunta);
  const { error } = await supabase.from("esteira_fila_ia").insert(semNulos({
    user_id: dono, oferta_id: null, alvo: `estudo_${chave}`, rodada: `dia-${hoje}`, seq: 1,
    sistema: `${SYSTEM_BASE}\n\nHoje é ${hoje} (horário de Brasília).\n\n${promptDoEstudo(quemE(m, chave), m.vidas, foco)}`,
    pedido: `MATERIAL DA CASA (Spy Library / dossiê)\n${material}\n\nDA WEB (Google)\n${web.resposta ? `${web.resposta.slice(0, 6000)}\nFontes: ${(web.fontes ?? []).join(" · ")}` : `(busca indisponível: ${web.erro ?? "sem resultado"})`}${await licoesDoCargo(supabase, dono, chave)}\n\nEscreva o estudo de hoje.`,
    schema: SCHEMA_ESTUDO, criado_em: new Date(Date.now() + 30 * 60_000).toISOString(),
  }));
  if (error && !/duplicate|unique/i.test(error.message)) throw new Error(error.message);
  await registrarNoTime(supabase, dono, chave, "estudo_iniciado", `${m.nome} começou o estudo do dia.`, {
    fonte: escolhido ? { page_id: escolhido.page_id, anunciante: escolhido.anunciante, nicho: escolhido.nicho } : null,
    imagens: imagensDoDossie(et, (escolhido?.funil ?? null) as Linha | null), web: { pergunta, fontes: web.fontes ?? [] },
  });
  return m.nome;
}

/** Com a fila livre, pede a revisão do próprio processo de quem trabalhou na semana (uma por dia, uma por chamada). */
async function pedirAutorrevisao(supabase: Cliente, dono: string): Promise<string | null> {
  const hoje = agoraEmBrasilia().dia;
  const { data: naFila } = await supabase.from("esteira_fila_ia").select("alvo").eq("user_id", dono).eq("rodada", `dia-${hoje}`).like("alvo", "autorrevisao_%");
  const pedidos = new Set(((naFila ?? []) as Linha[]).map((x) => String(x.alvo).slice("autorrevisao_".length)));
  const semana = new Date(Date.now() - 7 * 86400_000).toISOString();
  const { data: ofertas } = await supabase.from("esteira_ofertas").select("nome, etapas, atualizado_em").eq("user_id", dono).neq("status", "descartada").gte("atualizado_em", semana).limit(60);
  for (const chave of cargosDoFluxo()) {
    if (pedidos.has(chave)) continue;
    const revisoes: RevisaoRecebida[] = [];
    for (const o of (ofertas ?? []) as Linha[]) {
      const rv = ((o.etapas as Linha | undefined)?.[`revisao_${chave}`] ?? null) as Linha | null;
      const res = (rv?.resultado ?? null) as Linha | null;
      if (!res || !rv?.em || String(rv.em) < semana) continue;
      revisoes.push({ oferta: String(o.nome ?? "oferta"), nota: typeof res.nota === "number" ? res.nota : null, aprovado: res.aprovado === true, motivo: String(res.motivo ?? ""), ajustes: Array.isArray(res.ajustes) ? res.ajustes.map(String) : [], em: String(rv.em) });
    }
    const { data: evs } = await supabase.from("ofertas_time_eventos").select("tipo, texto, criado_em").eq("user_id", dono).eq("chave", chave).gte("criado_em", semana).order("criado_em", { ascending: false }).limit(40);
    const eventos = (evs ?? []) as { tipo: string; texto: string; criado_em: string }[];
    const trabalhou = revisoes.length > 0 || eventos.some((e) => ["perdeu_vida", "correcao", "licao"].includes(e.tipo));
    if (!trabalhou) continue;
    const m = await membroAtivo(supabase, dono, chave);
    if (!m) continue;
    revisoes.sort((a, b) => String(b.em).localeCompare(String(a.em)));
    const { sistema, pedido } = promptDaAutorrevisao(quemE(m, chave), m.vidas, materialDaAutorrevisao(revisoes, eventos, await licoesDoCargo(supabase, dono, chave)));
    const { error } = await supabase.from("esteira_fila_ia").insert(semNulos({
      user_id: dono, oferta_id: null, alvo: `autorrevisao_${chave}`, rodada: `dia-${hoje}`, seq: 1,
      sistema: `${SYSTEM_BASE}\n\nHoje é ${hoje} (horário de Brasília).\n\n${sistema}`, pedido, schema: SCHEMA_AUTORREVISAO,
      criado_em: new Date(Date.now() + 40 * 60_000).toISOString(),
    }));
    if (error && !/duplicate|unique/i.test(error.message)) throw new Error(error.message);
    await registrarNoTime(supabase, dono, chave, "autorrevisao_iniciada", `${m.nome} começou a revisar o próprio processo.`, {
      base: { revisoes: revisoes.length, aprovadas: revisoes.filter((r) => r.aprovado).length },
    });
    return m.nome;
  }
  return null;
}

const filaLivre = async (supabase: Cliente, dono: string) => {
  const { count } = await supabase.from("esteira_fila_ia").select("id", { count: "exact", head: true }).eq("user_id", dono).in("estado", ["pendente", "pegou"]);
  return (count ?? 0) === 0;
};

/** Com o time ligado e a fila livre, o próximo produto da Spy Library entra na fila. */
async function pedirProxima(supabase: Cliente, dono: string, cargos: string[] | null): Promise<string | null> {
  const { data: jaNaFila } = await supabase.from("esteira_fila_ia").select("alvo").eq("user_id", dono).like("alvo", `${DISSECAR}%`).limit(10000);
  const vistos = new Set(((jaNaFila ?? []) as Linha[]).map((v) => String(v.alvo).slice(DISSECAR.length)));
  const { data: spy } = await supabase.from("lab_spy_achados")
    .select("page_id, anunciante, categoria, nicho, pais, ativos, rodando_desde, chamada, produto_oferta, link_destino, sinais")
    .eq("user_id", dono).is("removido_em", null).not("page_id", "is", null).limit(5000);
  const { data: dossies } = await supabase.from("lab_ofertas").select("page_id").eq("user_id", dono).is("removido_em", null);
  const comDossie = new Set(((dossies ?? []) as Linha[]).map((d) => String(d.page_id)));
  const prox = proximoParaDissecar(((spy ?? []) as ProdutoDaSpy[]).map((p) => ({ ...p, page_id: String(p.page_id), temDossie: comDossie.has(String(p.page_id)) })), vistos);
  if (!prox) return null;
  const { sistema, pedido } = promptDaDissecacao(prox, await material(supabase, dono, prox), cargos);
  const { error } = await supabase.from("esteira_fila_ia").insert(semNulos({
    user_id: dono, oferta_id: null, alvo: `${DISSECAR}${prox.page_id}`, rodada: "dissecar", seq: 1,
    sistema: `${SYSTEM_BASE}\n\n${sistema}`, pedido, schema: schemaDaDissecacao(cargos),
    criado_em: new Date(Date.now() + 10 * 60_000).toISOString(), // atrás de qualquer oferta que chegar
  }));
  if (error && !/duplicate|unique/i.test(error.message)) throw new Error(error.message);
  return String(prox.anunciante ?? prox.page_id);
}

// ── o estudo de edição do Bento (_shared/time-edicao.ts) ─────────────────────────────────────────────────────
/** As respostas dos estudos de edição viram conhecimento do cargo "edicao" (por formato e nicho) e um documento. */
async function guardarEstudosDeEdicao(supabase: Cliente, dono: string): Promise<number> {
  const { data: respondidos } = await supabase.from("esteira_fila_ia").select("id, alvo, estado, resultado, erro, pedido")
    .eq("user_id", dono).like("alvo", `${ESTUDO_EDICAO}%`).in("estado", ["pronto", "erro"]).order("concluido_em", { ascending: false }).limit(10);
  const resp = (respondidos ?? []) as Linha[];
  if (!resp.length) return 0;
  const { data: feitos } = await supabase.from("ofertas_time_eventos").select("dados").eq("user_id", dono).eq("tipo", "estudo_edicao")
    .in("dados->>fila_id", resp.map((r) => String(r.id)));
  const consumidos = new Set(((feitos ?? []) as Linha[]).map((f) => String((f.dados as Linha | undefined)?.fila_id ?? "")));
  let n = 0;
  for (const r of resp) {
    if (consumidos.has(String(r.id))) continue;
    const res = (r.estado === "pronto" ? r.resultado : null) as Linha | null;
    const ref = (String(r.pedido ?? "").match(/\[REF\](.*)$/m)?.[1] ?? "{}");
    let a: Linha = {};
    try { a = JSON.parse(ref); } catch { /* sem referência */ }
    const regras = regrasDoEstudoDeEdicao(res);
    const guardadas = await guardarConhecimento(supabase, dono, regras, { nicho: (a.nicho as string | null) ?? null, tipo: familiaDoFormato(res), page_id: (a.page_id as string | null) ?? null, anunciante: (a.anunciante as string | null) ?? null, origem: "estudo_edicao" });
    const m = await membroAtivo(supabase, dono, "edicao");
    const formato = String(res?.formato ?? res?.familia ?? "").trim();
    const { error } = await supabase.from("ofertas_time_eventos").insert({
      user_id: dono, membro_id: m?.id ?? null, chave: "edicao", tipo: "estudo_edicao",
      texto: res?.conseguiu_ver === false || !res ? `${m?.nome ?? "Bento"} não conseguiu ver o anúncio de ${a.anunciante ?? "?"}` : `${m?.nome ?? "Bento"} estudou a edição de ${formato || "um anúncio"} (${a.anunciante ?? "?"})`,
      dados: { fila_id: r.id, ...a, familia: familiaDoFormato(res), regras: guardadas, estudo: res, erro: r.estado === "erro" ? r.erro ?? "erro" : null },
    });
    if (error) console.warn(`[edicao] evento: ${error.message}`);
    n++;
  }
  return n;
}

/** Os anúncios que dá para estudar: os dos dossiês (vídeo guardado, impressões medidas) e os da Spy Library. */
async function anunciosParaEstudo(supabase: Cliente, dono: string): Promise<AnuncioParaEstudo[]> {
  const lista: AnuncioParaEstudo[] = [];
  const { data: dos } = await supabase.from("lab_ofertas").select("page_id, anunciante, nicho, categoria, anuncios:etapas->top_ads->dados->anuncios").eq("user_id", dono).limit(200);
  for (const d of (dos ?? []) as Linha[]) {
    for (const ad of (Array.isArray(d.anuncios) ? d.anuncios : []) as Linha[]) {
      if (!ad.video) continue;
      lista.push({ id: String(ad.id ?? `${d.page_id}-${ad.posicao}`), page_id: String(d.page_id), anunciante: d.anunciante as string, nicho: d.nicho as string, categoria: d.categoria as string,
        video: String(ad.video), capa: (ad.capa as string) ?? null, hook: (ad.hook as string) ?? null, formato: String(((ad.analise ?? {}) as Linha).formato_criativo ?? ad.formato ?? "") || null,
        edicao_robo: ad.edicao ?? null, impressoes: Number(ad.impressoes_min ?? 0) || null, copias: Number(ad.copias ?? 0) || null, dias: Number(ad.dias_no_ar ?? 0) || null, fonte: "dossie" });
    }
  }
  const { data: capas } = await supabase.from("lab_spy_capas").select("page_id, ad_library_id, anunciante, capa, video, vistos").eq("user_id", dono).not("video", "is", null).limit(2000);
  const paginas = [...new Set(((capas ?? []) as Linha[]).map((c) => String(c.page_id)))];
  const achados = new Map<string, Linha>();
  for (let i = 0; i < paginas.length; i += 200) {
    const { data } = await supabase.from("lab_spy_achados").select("page_id, ativos, rodando_desde, nicho, categoria").eq("user_id", dono).in("page_id", paginas.slice(i, i + 200)).is("removido_em", null);
    for (const x of (data ?? []) as Linha[]) achados.set(String(x.page_id), x);
  }
  const { data: imp } = await supabase.from("lab_spy_impressoes").select("page_id, impressoes_est").eq("user_id", dono);
  const impressoes = new Map(((imp ?? []) as Linha[]).map((x) => [String(x.page_id), Number(x.impressoes_est ?? 0)]));
  for (const c of (capas ?? []) as Linha[]) {
    const x = achados.get(String(c.page_id));
    if (!x) continue; // fora da Spy Library (removida)
    const dias = x.rodando_desde ? Math.round((Date.now() - Date.parse(String(x.rodando_desde))) / 86_400_000) : null;
    lista.push({ id: String(c.ad_library_id ?? c.page_id), page_id: String(c.page_id), anunciante: c.anunciante as string, nicho: x.nicho as string, categoria: x.categoria as string,
      video: String(c.video), capa: (c.capa as string) ?? null, impressoes: impressoes.get(String(c.page_id)) || null, vistos: Number(c.vistos ?? 0) || null, dias, ativos_da_pagina: Number(x.ativos ?? 0) || null, fonte: "spy" });
  }
  return lista;
}

/** Com a fila livre, o próximo anúncio entra na fila para o Bento estudar a edição. */
async function pedirEstudoDeEdicao(supabase: Cliente, dono: string): Promise<string | null> {
  const { data: ja } = await supabase.from("esteira_fila_ia").select("alvo").eq("user_id", dono).like("alvo", `${ESTUDO_EDICAO}%`).limit(10000);
  const vistos = new Set(((ja ?? []) as Linha[]).map((v) => String(v.alvo).slice(ESTUDO_EDICAO.length)));
  const a = proximoParaEstudarEdicao(await anunciosParaEstudo(supabase, dono), vistos);
  if (!a) return null;
  const { sistema, pedido } = promptDoEstudoDeEdicao(a);
  const ref = JSON.stringify({ id: a.id, page_id: a.page_id, anunciante: a.anunciante ?? null, nicho: a.nicho ?? null, categoria: a.categoria ?? null, capa: a.capa ?? null, video: a.video, fonte: a.fonte });
  const { error } = await supabase.from("esteira_fila_ia").insert(semNulos({
    user_id: dono, oferta_id: null, alvo: `${ESTUDO_EDICAO}${a.id}`, rodada: "edicao", seq: 1,
    sistema: `${SYSTEM_BASE}\n\n${sistema}`, pedido: `${pedido}\n\n[REF]${ref}`, schema: SCHEMA_ESTUDO_EDICAO,
    criado_em: new Date(Date.now() + 10 * 60_000).toISOString(), // atrás de qualquer oferta que chegar
  }));
  if (error && !/duplicate|unique/i.test(error.message)) throw new Error(error.message);
  await registrarNoTime(supabase, dono, "edicao", "estudo_iniciado", `Bento começou a estudar a edição de um anúncio de ${a.anunciante ?? "?"}.`, {});
  return String(a.anunciante ?? a.id);
}

// ── o estudo de quizzes da Iara (_shared/time-quiz.ts) ──────────────────────────────────────────────────────
// Igor, 15/11: "isso tem que virar regra de estudo para o agente que monta o quiz: sempre estar dissecando quizzes e
// entendendo psicologia, estrutura, como é montado".
/** As respostas dos estudos de quiz viram conhecimento do cargo "montagem" (por nicho) e um documento. */
async function guardarEstudosDeQuiz(supabase: Cliente, dono: string): Promise<number> {
  const { data: respondidos } = await supabase.from("esteira_fila_ia").select("id, alvo, estado, resultado, erro, pedido")
    .eq("user_id", dono).like("alvo", `${ESTUDO_QUIZ}%`).in("estado", ["pronto", "erro"]).order("concluido_em", { ascending: false }).limit(10);
  const resp = (respondidos ?? []) as Linha[];
  if (!resp.length) return 0;
  const { data: feitos } = await supabase.from("ofertas_time_eventos").select("dados").eq("user_id", dono).eq("tipo", "estudo_quiz")
    .in("dados->>fila_id", resp.map((r) => String(r.id)));
  const consumidos = new Set(((feitos ?? []) as Linha[]).map((f) => String((f.dados as Linha | undefined)?.fila_id ?? "")));
  let n = 0;
  for (const r of resp) {
    if (consumidos.has(String(r.id))) continue;
    const res = (r.estado === "pronto" ? r.resultado : null) as Linha | null;
    const ref = (String(r.pedido ?? "").match(/\[REF\](.*)$/m)?.[1] ?? "{}");
    let a: Linha = {};
    try { a = JSON.parse(ref); } catch { /* sem referência */ }
    const regras = regrasDoEstudoDeQuiz(res, (a.anunciante as string | null) ?? null);
    const guardadas = await guardarConhecimento(supabase, dono, regras, { nicho: (a.nicho as string | null) ?? null, tipo: "quiz", page_id: (a.page_id as string | null) ?? null, anunciante: (a.anunciante as string | null) ?? null, origem: "estudo_quiz" });
    const m = await membroAtivo(supabase, dono, "montagem");
    const quem = m?.nome ?? "Iara";
    const { error } = await supabase.from("ofertas_time_eventos").insert({
      user_id: dono, membro_id: m?.id ?? null, chave: "montagem", tipo: "estudo_quiz",
      texto: res?.conseguiu_ver === false || !res ? `${quem} não conseguiu ver o quiz de ${a.anunciante ?? "?"}` : `${quem} dissecou o quiz de ${a.anunciante ?? "?"} (${guardadas} regra${guardadas === 1 ? "" : "s"} para a montagem)`,
      dados: { fila_id: r.id, ...a, regras: guardadas, estudo: res, erro: r.estado === "erro" ? r.erro ?? "erro" : null },
    });
    if (error) console.warn(`[quiz] evento: ${error.message}`);
    n++;
  }
  return n;
}

/** Os quizzes que dá para estudar: os do dossiê (telas e prints do robô) e os da Spy Library (categoria quiz, com link). */
async function quizzesParaEstudo(supabase: Cliente, dono: string): Promise<QuizParaEstudo[]> {
  const lista: QuizParaEstudo[] = [];
  const { data: dos } = await supabase.from("lab_ofertas").select("page_id, anunciante, nicho, pais, funil").eq("user_id", dono).is("removido_em", null).limit(200);
  const comTelas = new Set<string>();
  for (const d of (dos ?? []) as Linha[]) {
    const { link, telas } = telasDoFunil(d.funil as Linha | null);
    if (!link || !telas.length) continue;
    comTelas.add(String(d.page_id));
    lista.push({ page_id: String(d.page_id), anunciante: d.anunciante as string, nicho: d.nicho as string, pais: d.pais as string, link, telas, fonte: "dossie" });
  }
  const { data: spy } = await supabase.from("lab_spy_achados").select("page_id, anunciante, nicho, pais, ativos, rodando_desde, chamada, link_destino")
    .eq("user_id", dono).is("removido_em", null).ilike("categoria", "%quiz%").not("link_destino", "is", null).limit(2000);
  for (const x of (spy ?? []) as Linha[]) {
    if (!x.page_id || comTelas.has(String(x.page_id))) continue;
    const dias = x.rodando_desde ? Math.round((Date.now() - Date.parse(String(x.rodando_desde))) / 86_400_000) : null;
    lista.push({ page_id: String(x.page_id), anunciante: x.anunciante as string, nicho: x.nicho as string, pais: x.pais as string, link: String(x.link_destino),
      telas: [], ativos: Number(x.ativos ?? 0) || null, dias, chamada: (x.chamada as string) ?? null, fonte: "spy" });
  }
  return lista;
}

/** Com a fila livre, o próximo quiz entra na fila para a Iara dissecar. */
async function pedirEstudoDeQuiz(supabase: Cliente, dono: string): Promise<string | null> {
  const { data: ja } = await supabase.from("esteira_fila_ia").select("alvo").eq("user_id", dono).like("alvo", `${ESTUDO_QUIZ}%`).limit(10000);
  const vistos = new Set(((ja ?? []) as Linha[]).map((v) => String(v.alvo).slice(ESTUDO_QUIZ.length)));
  const q = proximoParaEstudarQuiz(await quizzesParaEstudo(supabase, dono), vistos);
  if (!q) return null;
  const m = await membroAtivo(supabase, dono, "montagem");
  if (!m) return null;
  const { sistema, pedido } = promptDoEstudoDeQuiz(q);
  const ref = JSON.stringify({ page_id: q.page_id, anunciante: q.anunciante ?? null, nicho: q.nicho ?? null, link: q.link, telas: q.telas.length, fonte: q.fonte });
  const { error } = await supabase.from("esteira_fila_ia").insert(semNulos({
    user_id: dono, oferta_id: null, alvo: `${ESTUDO_QUIZ}${q.page_id}`, rodada: "quiz", seq: 1,
    sistema: `${SYSTEM_BASE}\n\n${sistema}`, pedido: `${pedido}${await licoesDoCargo(supabase, dono, "montagem")}\n\n[REF]${ref}`, schema: SCHEMA_ESTUDO_QUIZ,
    criado_em: new Date(Date.now() + 10 * 60_000).toISOString(), // atrás de qualquer oferta que chegar
  }));
  if (error && !/duplicate|unique/i.test(error.message)) throw new Error(error.message);
  await registrarNoTime(supabase, dono, "montagem", "estudo_iniciado", `${m.nome} começou a dissecar o quiz de ${q.anunciante ?? "?"}.`, {
    fonte: { page_id: q.page_id, anunciante: q.anunciante ?? null, nicho: q.nicho ?? null, link: q.link },
    imagens: q.telas.map((t) => t.print).filter(Boolean).slice(0, 12),
  });
  return String(q.anunciante ?? q.page_id);
}

// Igor, 15/11: o time parou de estudar de madrugada. O funil capturado de uma oferta trazia o caractere nulo
// (U+0000), que o Postgres não aceita em texto; o pedido não entrava na fila e a rodada inteira falhava sempre no
// mesmo candidato. Tudo que vai para a fila passa por aqui.
const NULO = String.fromCharCode(0);
function semNulos<T>(v: T): T {
  if (typeof v === "string") return v.split(NULO).join("") as T;
  if (Array.isArray(v)) return v.map(semNulos) as T;
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v as Record<string, unknown>).map(([k, x]) => [k, semNulos(x)])) as T;
  return v;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  try {
    requireSharedSecret(req, Deno.env.get("FLEET_CRON_SECRET"), "x-fleet-secret");
    const corpo = (await req.json().catch(() => ({}))) as Linha;
    const dono = String(corpo.owner_id ?? "");
    if (!dono) throw new Error("owner_id é obrigatório");
    const supabase = clienteDeServico();
    // a produção das ofertas prontas (takes, edição, montagem do funil) roda junto, na função dela
    const producao = fetch(`${Deno.env.get("SUPABASE_URL")}/functions/v1/esteira-producao`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-fleet-secret": Deno.env.get("FLEET_CRON_SECRET") ?? "" },
      body: JSON.stringify({ owner_id: dono }),
    }).then((r) => r.json()).catch((e) => ({ erro: e instanceof Error ? e.message : String(e) }));
    const { data: cfg } = await supabase.from("ofertas_time_config").select("*").eq("user_id", dono).maybeSingle();
    const jornada = lerJornada(cfg as Linha | null);
    // 1. guardar o que voltou da fila
    const guardadas = await guardarRespostas(supabase, dono);
    const doDia = await guardarDoDia(supabase, dono);
    const doEstudo = await guardarEstudos(supabase, dono); // estudos antigos, gravados antes desta função
    const doEdicao = await guardarEstudosDeEdicao(supabase, dono);
    const doQuiz = await guardarEstudosDeQuiz(supabase, dono);
    // 2. vidas
    await cobrarEstudo(supabase, dono, jornada);
    // 3. pedir o próximo (estudo do dia no expediente; com a fila livre, revisão do processo e dissecação)
    let pedido: string | null = null;
    if (jornada.ligado) {
      if (noExpediente(jornada).pode) pedido = (await pedirEstudo(supabase, dono)) && "estudo";
      if (!pedido && noExpediente(jornada).pode && await filaLivre(supabase, dono)) pedido = (await pedirAutorrevisao(supabase, dono)) && "autorrevisao";
      // a dissecação da Spy Library tem chave própria na Jornada (Igor, 14/11)
      // só quem está marcado na Jornada disseca (lista vazia = ninguém)
      const cargos = jornada.dissecar_cargos;
      // quem disseca oferta (Duda, Mel…) e o Bento, que estuda a edição dos anúncios; os dois revezam a fila livre
      const ofertaCargos = cargos === null ? null : cargos.filter((k) => CARGOS_QUE_DISSECAM.includes(k));
      const disseca = jornada.dissecar && (ofertaCargos === null || ofertaCargos.length > 0);
      const estudaEdicao = jornada.dissecar && (cargos === null || cargos.includes("edicao"));
      // a Iara disseca quizzes (Igor, 15/11); entra no revezamento da fila livre com a dissecação e o Bento
      const estudaQuiz = jornada.dissecar && (cargos === null || cargos.includes("montagem"));
      if (!pedido && (disseca || estudaEdicao || estudaQuiz) && await filaLivre(supabase, dono)) {
        const { data: ult } = await supabase.from("esteira_fila_ia").select("alvo").eq("user_id", dono)
          .or(`alvo.like.${DISSECAR}%,alvo.like.${ESTUDO_EDICAO}%,alvo.like.${ESTUDO_QUIZ}%`).order("criado_em", { ascending: false }).limit(1).maybeSingle();
        const ultimo = String((ult as Linha | null)?.alvo ?? "");
        // a vez de cada um, em roda (dissecação → edição → quiz), pulando quem está desligado ou sem nada para estudar
        const roda: { liga: boolean; prefixo: string; pedir: () => Promise<string | null>; nome: string }[] = [
          { liga: disseca, prefixo: DISSECAR, pedir: () => pedirProxima(supabase, dono, ofertaCargos), nome: "dissecacao" },
          { liga: estudaEdicao, prefixo: ESTUDO_EDICAO, pedir: () => pedirEstudoDeEdicao(supabase, dono), nome: "estudo_edicao" },
          { liga: estudaQuiz, prefixo: ESTUDO_QUIZ, pedir: () => pedirEstudoDeQuiz(supabase, dono), nome: "estudo_quiz" },
        ];
        const achou = roda.findIndex((x) => ultimo.startsWith(x.prefixo));
        const base = achou < 0 ? roda.length - 1 : achou; // nada antes: começa pela dissecação
        for (let j = 1; j <= roda.length && !pedido; j++) {
          const vez = roda[(base + j) % roda.length];
          if (vez.liga) pedido = (await vez.pedir()) && vez.nome;
        }
      }
    }
    return ok({ guardadas, doDia, doEstudo, doEdicao, doQuiz, pedido, producao: await producao });
  } catch (e) {
    return falha(e);
  }
});
