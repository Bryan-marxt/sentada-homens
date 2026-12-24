# Prompts Prontos de Pesquisa — Rita Radar 📡

> Prompts verbatim da base, com placeholders adaptados para uso direto no squad de ads.
> Convenção de placeholders: `[PRODUTO]`, `[NICHO]`, `[GEOGRAFIA]`, `[DEMO]` (ex.: "mulheres 40+"), `[TÓPICO]`, `[LISTA DE OBJEÇÕES]`, `[INGREDIENTES]`.
> Regra do método: rodar deep research em **mínimo 2, ideal 3 LLMs** diferentes (Gemini, Perplexity, ChatGPT) e sintetizar via Quad Prompt no Claude. `[fonte: EXTRACT-MOD-01-03.md]`
> Mapa prompt → frente: P1/P2 → F4 · P3/P4 → F1 · P5 → F5 (claims) · P6/P7 → F1 (prova social) · P8 → F1 (headlines) · P9 → F3 (formato de consumo das objeções).

---

## P1 — Deep Research Prompt (canônico RMBC — awareness + TAM)

**Frente:** F4 (Awareness & Sofisticação). **Rodar em 2-3 LLMs com deep research ativado.**

Estrutura canônica (usar em inglês, exatamente nesta lógica): pede avaliação do nível de market awareness para `[PRODUTO]` em `[NICHO]` e `[GEOGRAFIA]` (opcional: `[DETALHES DEMOGRÁFICOS]`); referencia os 5 níveis de Eugene Schwartz (descrição completa dos níveis no corpo do prompt); instrui a considerar "product-aware/most-aware" como awareness de produtos SIMILARES (não a marca específica); manda usar sinais variados (social media chatter, artigos, blogs, influencers, search trends, sales data); pede estimativa de TAM e % do TAM em cada categoria; termina exigindo seleção final do estágio em que a maioria do mercado está. `[fonte: EXTRACT-MOD-01-03.md]`

```
I want you to assess the level of market awareness for [PRODUTO] in the
[NICHO] niche, in [GEOGRAFIA] (audience: [DETALHES DEMOGRÁFICOS]).

Use Eugene Schwartz's five stages of awareness:
1) Unaware — doesn't know they have the problem
2) Problem Aware — knows the problem, doesn't know solutions exist
3) Solution Aware — knows solutions exist, doesn't know this specific product/type
4) Product Aware — knows this type of product and compares brands/features
5) Most Aware — highly aware, close to purchase

Important: treat "product-aware/most-aware" as awareness of SIMILAR products
in the category, not of this specific brand.

Base your assessment on varied signals: social media chatter, articles, blogs,
influencers, search trends and sales data. Estimate the TAM for this market and
the percentage of the TAM at each awareness stage, citing the signals and
numbers that justify each estimate.

Finish by selecting the single awareness stage where the MAJORITY of this
market currently is.
```

---

## P2 — Quad Prompt (Claude — unificar relatórios de deep research)

**Frente:** consolidação de F1 + F4 (síntese multi-LLM). **Anexar os PDFs/textos de Gemini/Perplexity/ChatGPT.**

Estrutura: informa que está escrevendo sales copy para um demográfico específico; que múltiplos LLMs geraram Deep Research reports (anexos em PDF); pede um relatório unificado; fornece como contexto o prompt de pesquisa psicográfica usado (struggles, pain points, beliefs) com as perguntas do método (colar a lista de perguntas: "Insights Into Demographic", "Other Existing Solutions", "Curiosity" e "Corruption"); pede quotes reais do demo vindas de comentários em redes sociais/fóruns ("answers in their own words"). `[fonte: EXTRACT-MOD-01-03.md]`

```
I'm writing sales copy (short-form ads) aimed at [DEMO].

Multiple LLMs generated Deep Research reports on this demographic — they are
attached as PDFs. Please produce ONE unified research report that merges them,
extracting the actionable insights and the real quotes.

For context, this is the psychographic research prompt that generated the
reports (struggles, pain points, beliefs): [COLAR O PROMPT DE PESQUISA USADO,
com os blocos de perguntas: Insights Into Demographic / Other Existing
Solutions / Curiosity / Corruption]

In the unified report, make sure to include real quotes from this demographic
taken from social media comments and forums — their answers in their own words.
```

---

### 🔧 MODO SINGLE-LLM (ambiente Claude Code)

Os prompts P1 e P2 acima assumem que o operador tem acesso a múltiplos LLMs externos com Deep Research (Gemini, Perplexity, ChatGPT) para gerar relatórios independentes e depois fundi-los no Quad Prompt. **Quando esse acesso não existe** — como no ambiente do agente Claude Code, que tem 1 LLM + `web_search`/`web_fetch` —, execute a **intenção** do fluxo, não a mecânica multi-plataforma:

1. Rode **múltiplas buscas web independentes** cobrindo cada frente do prompt (awareness/TAM, dores verbatim, soluções concorrentes, curiosidade, corrupção), variando termos e fontes (fóruns, Reddit, grupos de Facebook, reviews, artigos de mercado).
2. **Triangule as fontes**: cruze o que aparece em 2+ fontes independentes antes de tratar como insight sólido; marque como fraco o que aparece em fonte única.
3. Sintetize em UM relatório unificado com o mesmo esqueleto do P2 (insights acionáveis + quotes reais, cada quote com a fonte/provável fonte).

Isso é o **equivalente single-agent do deep research multi-LLM**: a diversidade que viria de vários modelos é substituída pela diversidade de buscas + triangulação de fontes. **Declare o método no output** (ex.: "gerado em modo single-LLM via N buscas web + triangulação, sem síntese multi-LLM"). Os prompts multi-LLM originais permanecem válidos quando o operador tiver acesso às plataformas.

### 🇧🇷 ADAPTAÇÃO BR (obrigatória quando o público do briefing é brasileiro)

Os prompts P1, P2 e P3 foram escritos para o mercado US (Reddit r/[SUBREDDIT], Facebook groups). Rodá-los como estão tende a retornar verbatims em inglês/de mercado americano — linguagem que o avatar BR não usa. Regras:

1. **Rodar as buscas derivadas de P1/P3 em pt-BR**, com termos que o avatar BR usa (cruzar com a pergunta 3 do briefing);
2. **Fontes prioritárias BR:** Reclame Aqui, comentários de YouTube BR, grupos de Facebook BR, comentários de anúncios BR (Instagram/TikTok), reviews de Mercado Livre/Amazon BR, fóruns BR do nicho;
3. **Quotes permanecem no idioma original** (pt-BR cru, com gíria e erro de digitação) — NUNCA traduzir quote de fonte estrangeira e apresentar como verbatim do avatar BR (se usada, rotular "fonte estrangeira — INFERÊNCIA de transferência");
4. **Produto de mercado global** = declarar a geografia de cada quote.

---

## P3 — Follow-up: minerar quotes sociais / pain points (Social Mining)

**Frente:** F1 (Avatar & Verbatim). **É o prompt que gera diretamente linhas de 6-12 palavras utilizáveis como hooks.**

Pede: o máximo de quotes de `[DEMO]` descrevendo dores específicas sobre `[TÓPICO]` — verbatim ou realistas, rotuladas por fonte (fórum, comentário de Facebook, review); lista de adjetivos e descritores que usam; linhas emocionais curtas de 6–12 palavras utilizáveis como leads/headlines; agrupamento de quotes por tema de dor (ex.: ressecamento, inchaço, dinheiro desperdiçado, perda de identidade); incluir fonte original ou provável (fórum de nicho, Reddit, grupo de Facebook). `[fonte: EXTRACT-MOD-01-03.md]`

```
Now give me as many quotes as possible from [DEMO] describing their specific
pains about [TÓPICO].

Requirements:
1) Quotes must be verbatim or realistic, each LABELED with its source
   (forum, Facebook comment, product review, Reddit thread).
2) Also list the adjectives and descriptors this demographic uses.
3) Give me short emotional lines of 6-12 words usable as ad hooks/headlines.
4) Group the quotes by pain theme (e.g.: [TEMAS DO NICHO — ex.: dinheiro
   desperdiçado, vergonha, perda de identidade]).
5) For every quote, include the original or likely source (niche forum,
   Reddit r/[SUBREDDIT], Facebook group).
```

> ⚠️ **OVERRIDE NO AMBIENTE DO SQUAD (inegociável):** as instruções "or realistic" e "or likely source" do prompt original NÃO valem quando a Rita executa via `web_search`. Toda quote entregue DEVE ter sido efetivamente localizada, com plataforma + URL/identificação do post + data de coleta reais. Quote não localizável = descartada (ou entregue à parte como "hipótese de linguagem — INFERÊNCIA, não usar como verbatim"). "Fonte provável" é proibido: fonte é fonte verificada ou não é fonte.

---

## P4 — Prompt de execução (exemplo preenchido — modelo de uso do P1)

**Frente:** F4. Exemplo real de preenchimento do Deep Research Prompt (case injectable NAD+): Produto: injectable NAD+; geografia: U.S.; público: homens e mulheres 18+; pede estimar TAM e % em Unaware, Problem-Aware, Solution-Aware, Product-Aware e Most-Aware usando social media, artigos, search trends e dados de mercado/vendas; termina pedindo a conclusão sobre em qual estágio está a maioria do mercado. Usar como gabarito de preenchimento do P1 para qualquer produto do briefing. `[fonte: EXTRACT-MOD-01-03.md]`

---

## P5 — Ingredient Deep Research Prompt V1 (claims com fonte científica)

**Frente:** F5 (validação de claims do destino do clique) — quando o produto tem ingredientes/componentes.

Estrutura: lista os ingredientes; anexa 2 documentos (overview do mercado+dores e o unique mechanism); pede lista de claims por ingrediente ligados a estudos publicados no NCBI/journals científicos (proibido blogs/sites aleatórios); preferência por RCTs com humanos, outros estudos se não houver. Claims focados em: 1) como o ingrediente suporta o mecanismo único (quando aplicável); 2) estudos adicionais de como alivia dores do mercado (independente do mecanismo). Claims digestíveis com referências, sem "aula de biologia". `[fonte: EXTRACT-MOD-01-03.md]`

```
Here are the ingredients of [PRODUTO]: [INGREDIENTES].

Attached are 2 documents: (1) the market overview + main pains, and
(2) the unique mechanism of the product.

Give me a list of claims per ingredient, each tied to studies published on
NCBI or scientific journals — NO blogs or random websites. Prefer RCTs with
humans; accept other study types only when no RCT exists.

Focus the claims on:
1) How the ingredient supports the unique mechanism (when applicable);
2) Additional studies on how it relieves the market's pains (independent
   of the mechanism).

Keep the claims digestible, each with its reference — no biology lecture.
```

---

## P6 — Provas operacionais + citações de imprensa

**Frente:** F1/F5 (arsenal de prova para criativos e validação do destino).

Texto original: "Liste 8 provas operacionais e 5 citações da imprensa que reforcem uma tecnologia disruptiva (ex.: veículos autônomos), com dados/fatos verificáveis que um leitor comum entenderá." Adaptação de uso: substituir a tecnologia pelo mecanismo/produto do briefing. `[fonte: EXTRACT-EVALDO-S01-04.md]`

```
Liste 8 provas operacionais e 5 citações da imprensa que reforcem
[MECANISMO/PRODUTO DO BRIEFING], com dados/fatos verificáveis que um
leitor comum entenderá. Para cada item, inclua a fonte (veículo, data, link).
```

---

## P7 — Extrair dados verificáveis de depoimento (10 perguntas de prova)

**Frente:** F1 (prova social verificável — insumo de criativos de depoimento).

Texto original: "Você é um entrevistador que prepara perguntas de prova. Dado um testemunho resumido, gere 10 perguntas para identificar datas, valores, screenshots, URLs e passos executados." `[fonte: EXTRACT-EVALDO-S01-04.md]`

```
Você é um entrevistador que prepara perguntas de prova. Dado o testemunho
resumido abaixo, gere 10 perguntas para identificar datas, valores,
screenshots, URLs e passos executados — o objetivo é transformar o depoimento
em prova verificável e à prova de compliance para anúncios.

Testemunho: [COLAR DEPOIMENTO]
```

---

## P8 — Headlines a partir de transcrições de entrevistas

**Frente:** F1 (verbatim → headlines). **Threshold de validação: frases com 15+ repetições.**

Prompt pronto (PT): extrair 30 frases/expressões repetidas de 100 transcrições; para cada frase gerar 3 headlines (curta, média, emocional) usando a linguagem exata do cliente; priorizar frases que aparecem em >=15 entrevistas; entregar ranking de prioridade. `[fonte: EXTRACT-MOD-14-16.md]`

```
A partir das [N] transcrições de conversas/comentários de clientes anexadas:

1) Extraia as 30 frases/expressões mais REPETIDAS, na linguagem exata do
   cliente (verbatim).
2) Para cada frase, gere 3 headlines de anúncio: uma curta, uma média e uma
   emocional — usando a linguagem exata do cliente, sem traduzir para marketês.
3) Priorize frases que aparecem em 15 ou mais conversas.
4) Entregue um ranking de prioridade das headlines, do maior para o menor
   potencial de teste.
```

---

## P9 — Scripts de Reply Videos (12 objeções) — formato de consumo da F3

**Frente:** F3 (Comentários & Objeções). **Quem RODA este prompt é o Vitor (step-07); a Rita entrega as objeções exatamente no formato que ele consome: quote + tipo + frequência + fonte.**

Texto original: "You are a conversion copywriter. From the following top 12 objections for [product], write 12 short video scripts, each 32–42 seconds, formatted: Hook (1 line), 3 bullet talking points (30s), CTA (1 line). Include recommended sticker copy (tocomment style) for each. Keep language direct, benefit-driven, and use a retargeting tone. Top objections: [lista]." `[fonte: EXTRACT-MOD-09-13.md]`

```
You are a conversion copywriter. From the following top 12 objections for
[PRODUTO], write 12 short video scripts, each 32-42 seconds, formatted:
Hook (1 line), 3 bullet talking points (30s), CTA (1 line).
Include recommended sticker copy (tocomment style) for each.
Keep language direct, benefit-driven, and use a retargeting tone.
Top objections: [LISTA DE OBJEÇÕES — saída da frente F3, com quote literal]
```

---

## Fluxo de Uso Recomendado (por execução do step-02)

1. **P1** em 2-3 LLMs → distribuição de awareness + TAM (F4)
2. **P3** como follow-up em cada LLM → verbatims rotulados por fonte (F1)
3. **P2** no Claude com os outputs anexados → relatório unificado
4. **P6/P7** conforme o briefing tiver claims/depoimentos a fortalecer
5. **P5** se o produto tem ingredientes/componentes com claims no destino (F5)
6. **P8** se existirem transcrições/comentários em volume (F1)
7. Saída da F3 formatada para o **P9** (consumo do Vitor no step-07)
