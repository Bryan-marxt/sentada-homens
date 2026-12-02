// espelho-skill: grava no repositório criativos-sda (references/produtos/<COD>/<pasta>/<id>-<slug>.md + indice.md) o
// conhecimento que o sistema já guardou no banco (dissecação, estudo de formato, voz do público).
// Igor, 01/12: "o TG é reflexo das skills". A máquina 24h só LÊ o GitHub; quem escreve é esta função, com o token
// guardado como segredo (GITHUB_ESPELHO_TOKEN: só criativos-sda, só Contents). Nunca imprime o token.
// Chamada: cron (invoke_edge_function, header x-cron-secret) a cada 5 min; processa a fila public.espelho_fila.
// GET/POST ?teste=1 só confere segredo e acesso ao repositório, sem gravar nada.

const REPO = "Bryan-marxt/criativos-sda";
const BRANCH = "main";
const SB = Deno.env.get("SUPABASE_URL")!;
const KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const GH = Deno.env.get("GITHUB_ESPELHO_TOKEN") ?? "";
const PASTAS = new Set(["spy", "validados", "dissecacoes", "estudos-formato", "voz", "dissecagens"]);

const J = (o: unknown, s = 200) =>
  new Response(JSON.stringify(o), { status: s, headers: { "Content-Type": "application/json" } });

async function sb(path: string, init: RequestInit = {}) {
  const r = await fetch(`${SB}/rest/v1/${path}`, {
    ...init,
    headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, "Content-Type": "application/json", ...(init.headers || {}) },
  });
  if (!r.ok) throw new Error(`banco ${r.status}: ${(await r.text()).slice(0, 200)}`);
  const t = await r.text();
  return t ? JSON.parse(t) : null;
}

async function gh(path: string, init: RequestInit = {}) {
  return await fetch(`https://api.github.com/repos/${REPO}${path ? "/" + path : ""}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${GH}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "espelho-skill", ...(init.headers || {}),
    },
  });
}

const b64 = (s: string) => {
  const by = new TextEncoder().encode(s);
  let bin = "";
  for (const b of by) bin += String.fromCharCode(b);
  return btoa(bin);
};
const unb64 = (s: string) => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\n/g, "")), (c) => c.charCodeAt(0)));

// ---------------------------------------------------------------- texto limpo (sem nome de aluna, @, URL do storage)
function limpa(s: unknown): string {
  let t = typeof s === "string" ? s : s == null ? "" : JSON.stringify(s);
  t = t.replace(/\r\n?/g, "\n");
  t = t.replace(/(aluna|alunas|depoente|aluno)\s+[A-ZÁÉÍÓÚÂÊÔÃÕÇ][a-záéíóúâêôãõç]+/g, "$1");
  t = t.replace(/@[A-Za-z0-9_.]{3,}/g, "@perfil");
  t = t.replace(/https?:\/\/[^\s)"]*supabase\.co[^\s)"]*/g, "(arquivo guardado no sistema)");
  return t.trim();
}
function cut(s: unknown, n: number): string {
  const t = limpa(s).replace(/\n{2,}/g, "\n");
  if (t.length <= n) return t;
  const h = t.slice(0, n);
  const k = Math.max(h.lastIndexOf(". "), h.lastIndexOf("\n"), h.lastIndexOf("; "));
  return (k > n * 0.6 ? h.slice(0, k + 1) : h.trimEnd()) + " […]";
}
const slug = (s: string, n = 5) =>
  (s || "").normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().match(/[a-z0-9]+/g)?.slice(0, n).join("-") || "item";
function hook15(s: unknown): string {
  const t = limpa(s);
  const m = t.match(/[“"]([^”"]{6,})[”"]/);
  const w = (m ? m[1] : t.split("\n")[0].replace(/^(HOOK|Hook)\s*[:\-]\s*/, "")).split(/\s+/).filter(Boolean);
  return w.slice(0, 15).join(" ") + (w.length > 15 ? "…" : "");
}
// deno-lint-ignore no-explicit-any
const lst = (v: any, k: number, n: number) =>
  (Array.isArray(v) ? v : []).slice(0, k).map((i) => "- " + cut(typeof i === "string" ? i : JSON.stringify(i), n)).join("\n");

// ---------------------------------------------------------------- renderizadores (um arquivo por item)
// deno-lint-ignore no-explicit-any
function rDissecacao(x: any, hoje: string) {
  const f = x.ficha || {};
  const mec = f.mecanismo || {};
  const ofe = f.oferta || {};
  const an = f.anuncios || {};
  const nome = (x.anunciante || "oferta").split(/\s[(—|]/)[0].trim();
  const g0 = Array.isArray(an.ganchos) && an.ganchos.length ? hook15(an.ganchos[0]) : "";
  const fun = Array.isArray(f.funil) ? f.funil : [];
  const md = `---
fonte: produtos_dissecacao ${x.id} (page_id ${x.page_id})
data: ${hoje} (dissecação de ${String(x.criado_em).slice(0, 10)})
tipo: dissecação de oferta do nicho (infoproduto)
---
# ${nome}: ${cut(f.produto || x.produto, 140)}

Nicho: ${cut(x.nicho, 200)}

## Promessa
${cut(f.promessa, 400)}

## Mecanismo
${cut(typeof mec === "string" ? mec : mec.nome, 160)}: ${cut(typeof mec === "string" ? "" : mec.explicacao, 520)}

## Oferta
- Ticket: ${cut(ofe.ticket, 260)}
- Garantia: ${cut(ofe.garantia, 120)}
- Ancoragem: ${cut(ofe.ancoragem, 260)}

## Anúncios e ganchos
- Anúncios ativos: ${an.ativos ?? "?"}
${lst(an.ganchos, 4, 200)}
Gancho principal (resumo, até 15 palavras): ${g0}

## Funil
${fun.length} passos mapeados: ${fun.slice(0, 8).map((p: { passo?: string }) => cut(p?.passo || "", 40)).join("; ")}

## Por que escala
${lst(f.por_que_escala, 4, 260)}

## O que modelar
${lst(f.o_que_modelar, 3, 380)}

## O que NÃO copiar (parte black)
${cut(f.parte_black, 520)}
`;
  return { pasta: "dissecacoes", nome: `${String(x.id).slice(0, 8)}-${slug(nome, 4)}.md`, md, titulo: nome, formato: cut(f.produto || "", 60), gancho: g0 };
}

// deno-lint-ignore no-explicit-any
function rEstudo(x: any, hoje: string) {
  const f = x.ficha || {};
  const cen = Array.isArray(x.cenas) ? x.cenas : [];
  const fala0 = cen.map((c: { fala?: string }) => c.fala || "").find((s: string) => s.split(/\s+/).length >= 3 && !s.trim().startsWith("(")) || "";
  const g0 = fala0 ? hook15(fala0) : "(sem fala no gancho)";
  const cenas = cen.slice(0, 8).map((c: Record<string, string>) =>
    `- ${c.t ?? "?"} s · ${cut(c.funcao, 40)} · ${cut(c.plano, 40)} · “${(c.fala || "").split(/\s+/).slice(0, 14).join(" ")}”`).join("\n");
  const md = `---
fonte: formatos_estudos ${x.id}
data: ${hoje}
tipo: estudo de formato (${x.formato})
---
# ${x.formato}: ${cut(x.anunciante, 70)}

- Nicho do anúncio: ${cut(x.nicho, 160)}
- Resumo geral dos formatos do mercado: \`references/base/formatos-do-mercado.md\`

## Ficha do formato
- Tamanho: ${f.tamanho_s ?? "?"} s · cortes por 10 s: ${f.cortes_por_10s ?? "?"} · b-roll: ${f.broll_pct ?? "?"}%
- Transições: ${cut(f.transicoes, 200)}
- Legenda: ${cut(f.legenda, 260)}
- Música: ${cut(f.musica || x.musica, 220)}
- Câmera: ${cut(f.camera, 260)}
- Tom de voz: ${cut(x.tom_de_voz, 160)}

## Gancho literal
${g0}

## Estrutura invisível
${cut(x.estrutura_invisivel, 520)}

## Cenas (primeiras)
${cenas}

## O que faz funcionar
${cut(f.o_que_faz_funcionar, 420)}

## Como fazer com IA / o que denuncia IA
${cut(f.como_fazer_com_ia, 360)}
${cut(f.erros_que_entregam_ia, 300)}
`;
  return { pasta: "estudos-formato", nome: `${String(x.id).slice(0, 8)}-${slug(x.formato + " " + (x.anunciante || ""), 5)}.md`, md, titulo: `${x.formato}: ${cut(x.anunciante, 40)}`, formato: String(x.formato), gancho: g0 };
}

// deno-lint-ignore no-explicit-any
function rVoz(x: any, hoje: string) {
  const r = x.resultado || {};
  const temas = (Array.isArray(r.temas) ? r.temas : []).slice(0, 8).map((t: { tema?: string; angulos?: Record<string, unknown>[] }) =>
    `### ${cut(t.tema, 80)}\n` + (t.angulos || []).slice(0, 6).map((a) =>
      `- **${cut(a.nome, 80)}** (${a.comentarios ?? "?"} comentários, ${a.curtidas ?? "?"} curtidas): ${cut(a.o_que_dizem, 160)} · “${cut(a.frase_real, 120)}” · gancho: ${cut(a.gancho, 110)}`).join("\n")).join("\n\n");
  const md = `---
fonte: lab_voz ${x.id} (produto ${x.produto})
data: ${hoje}
tipo: voz do público e ângulos
---
# Voz do público: ${cut(x.produto, 60)}

${cut(r.resumo, 500)}

## Temas e ângulos
${temas}

## Dores
${lst(r.dores, 6, 200)}

## Desejos
${lst(r.desejos, 6, 200)}

## Objeções
${lst(r.objecoes, 5, 200)}

## Como falam
${cut(r.como_falam, 400)}

## Com cuidado
${cut(r.com_cuidado, 400)}
`;
  return { pasta: "voz", nome: `${String(x.id).slice(0, 8)}-${slug(x.contexto || x.produto, 4)}.md`, md, titulo: `Voz do público ${x.produto}`, formato: "voz", gancho: "" };
}

// ---------------------------------------------------------------- GitHub
async function lerArquivo(path: string): Promise<{ sha: string; txt: string } | null> {
  const r = await gh(`contents/${path}?ref=${BRANCH}`);
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`github leitura ${r.status}`);
  const j = await r.json();
  return { sha: j.sha, txt: unb64(j.content) };
}
async function gravar(path: string, txt: string, msg: string, sha?: string) {
  const r = await gh(`contents/${path}`, {
    method: "PUT",
    body: JSON.stringify({ message: msg, content: b64(txt), branch: BRANCH, ...(sha ? { sha } : {}) }),
  });
  return r;
}

async function espelhar(codigo: string, it: { pasta: string; nome: string; md: string; titulo: string; formato: string; gancho: string }) {
  if (!/^[A-Z0-9_-]{2,10}$/.test(codigo) || !PASTAS.has(it.pasta) || !/^[a-z0-9-]+(\/dissecagem)?\.md$/.test(it.nome)) throw new Error("caminho recusado");
  const base = `references/produtos/${codigo}`;
  const path = `${base}/${it.pasta}/${it.nome}`;
  const atual = await lerArquivo(path);
  const igual = (a: string, b: string) => a.replace(/^data:.*$/m, "").trim() === b.replace(/^data:.*$/m, "").trim();
  if (atual && igual(atual.txt, it.md)) return "sem mudança";
  const w = await gravar(path, it.md, `Espelho do TG: ${it.pasta}/${it.nome}`, atual?.sha);
  if (!w.ok) throw new Error(`github escrita ${w.status}: ${(await w.text()).slice(0, 160)}`);
  // índice: uma linha por arquivo; tenta de novo se alguém mexeu ao mesmo tempo
  const linha = `- \`${it.pasta}/${it.nome}\` · ${it.titulo} · ${it.formato}${it.gancho ? " · " + it.gancho : ""}`;
  for (let t = 0; t < 3; t++) {
    const ix = await lerArquivo(`${base}/indice.md`);
    const cab = `# Índice do conhecimento ${codigo} (espelho do TG; leia isto e só os arquivos que for usar)\n\n`;
    const txt = ix?.txt ?? cab;
    if (txt.includes(`\`${it.pasta}/${it.nome}\``)) return "gravado";
    const r = await gravar(`${base}/indice.md`, txt.trimEnd() + "\n" + linha + "\n", `Espelho do TG: índice ${codigo}`, ix?.sha);
    if (r.ok) return "gravado";
    if (r.status !== 409 && r.status !== 422) throw new Error(`github índice ${r.status}`);
  }
  throw new Error("índice em conflito");
}

// ---------------------------------------------------------------- fila
// deno-lint-ignore no-explicit-any
async function processar(f: any) {
  const hoje = new Date().toISOString().slice(0, 10);
  let item, codigo = f.produto as string | null;
  if (f.tabela === "produtos_dissecacao") {
    const x = (await sb(`produtos_dissecacao?id=eq.${f.registro_id}&select=*`))[0];
    if (!x) throw new Error("registro sumiu");
    item = rDissecacao(x, hoje);
    if (!codigo) {
      const o = await sb(`lab_ofertas?page_id=eq.${encodeURIComponent(x.page_id)}&removido_em=is.null&select=produto_destino&limit=1`);
      codigo = (o?.[0]?.produto_destino || "").toUpperCase() || "_GERAL";
    }
  } else if (f.tabela === "formatos_estudos") {
    const x = (await sb(`formatos_estudos?id=eq.${f.registro_id}&select=*`))[0];
    if (!x) throw new Error("registro sumiu");
    item = rEstudo(x, hoje);
    codigo = codigo || "_GERAL";
  } else if (f.tabela === "lab_voz") {
    const x = (await sb(`lab_voz?id=eq.${f.registro_id}&select=*`))[0];
    if (!x || x.estado !== "pronto") throw new Error("voz ainda não pronta");
    item = rVoz(x, hoje);
    codigo = codigo || String(x.produto || "").toUpperCase().slice(0, 10);
  } else if (f.tabela === "dissecagens") {
    // Igor, 02/12: dissecagem de criativo no padrão único; o md já vem pronto (17 seções), grava como está
    const x = (await sb(`dissecagens?id=eq.${f.registro_id}&select=*`))[0];
    if (!x) throw new Error("registro sumiu");
    if (String(x.md || "").startsWith("(o documento completo")) throw new Error("md ainda não chegou");
    const pasta = x.arquivo ? String(x.arquivo).split("/").slice(-2, -1)[0] : `${String(x.id).slice(0, 8)}-${slug(x.titulo, 3)}`;
    item = { pasta: "dissecagens", nome: `${pasta}/dissecagem.md`, md: String(x.md), titulo: x.titulo || "Dissecagem",
      formato: x.formato || "", gancho: "" };
    codigo = codigo || String(x.produto || "_GERAL").toUpperCase().slice(0, 10);
  } else throw new Error("tabela desconhecida");
  if (codigo === "_GERAL") codigo = "_GERAL";
  return await espelhar(codigo!.replace(/^_/, "_"), item);
}

Deno.serve(async (req) => {
  const seg = req.headers.get("x-cron-secret") ?? req.headers.get("x-fleet-secret") ?? "";
  const ok = [Deno.env.get("CRON_SECRET"), Deno.env.get("FLEET_CRON_SECRET")].filter(Boolean).includes(seg);
  if (!ok) return J({ erro: "não autorizado" }, 401);
  const url = new URL(req.url);
  if (url.searchParams.get("teste")) {
    if (!GH) return J({ ok: false, segredo: false, dica: "GITHUB_ESPELHO_TOKEN não existe nos segredos" });
    const r = await gh("");
    const j = r.ok ? await r.json() : {};
    return J({ ok: r.ok, segredo: true, repo_status: r.status, push: j?.permissions?.push ?? null, privado: j?.private ?? null });
  }
  if (!GH) return J({ erro: "GITHUB_ESPELHO_TOKEN ausente" }, 500);
  const fila = await sb("espelho_fila?feito_em=is.null&tentativas=lt.5&order=criado_em.asc&limit=10");
  const out: Record<string, string> = {};
  for (const f of fila || []) {
    try {
      out[f.id] = await processar(f);
      await sb(`espelho_fila?id=eq.${f.id}`, { method: "PATCH", body: JSON.stringify({ feito_em: new Date().toISOString(), erro: null }) });
    } catch (e) {
      out[f.id] = "erro: " + String((e as Error).message).slice(0, 120);
      await sb(`espelho_fila?id=eq.${f.id}`, { method: "PATCH", body: JSON.stringify({ tentativas: (f.tentativas || 0) + 1, erro: String((e as Error).message).slice(0, 300) }) });
    }
  }
  return J({ processados: out });
});
