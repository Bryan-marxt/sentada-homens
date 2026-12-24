# Prompts — Sofia Estática 🖼️

> Parte A: prompts verbatim da base de conhecimento (geração de headlines e copy) — preservam `[fonte: EXTRACT-...]`.
> Parte B: biblioteca de PATTERNS DE PROMPT DE IMAGEM (Midjourney/Flux/geradores) — construção própria do squad, marcada `[padrao-sofia]`.
> Uso: Parte A no passo de copy (headlines em lote); Parte B ao escrever o prompt de cada peça (ver `tasks/prompts-de-imagem.md`).

---

## PARTE A — PROMPTS DE COPY (verbatim da base)

> **Regra de uso (reconciliação com o hook-bank)**: os prompts desta parte geram VARIAÇÕES DE EXECUÇÃO a partir de um hook JÁ aprovado — o texto entre aspas/colchetes de cada prompt é preenchido com o hook H{NN} do banco (`output/hook-bank.md`), nunca com ideia solta, e toda headline gerada herda o número do hook de origem. Gerar headline de ângulo fora da matriz ou sem H{NN} = hook órfão (Veto 2 do step-08). Se uma variação gerada merecer virar hook novo, encaminhá-la ao Gustavo para catalogar ANTES de usá-la (regra do `pipeline/protocols/nomenclatura.md`).

### PR-01 · 10 variações de headline (3 compatíveis com Facebook Ads)

Texto: "Escreva 10 variações de headline para esta ideia: 'Transforme US$5 em renda imobiliária recorrente sem lidar com inquilinos'. Incluir 3 versões compatíveis com anúncios no Facebook." Gera headlines já adaptadas às políticas e ao formato do Facebook Ads. `[fonte: EXTRACT-EVALDO-S01-04.md]`

**Adaptação de uso**: trocar a ideia entre aspas pela Big Idea do `brief-de-criativos.md`. As "3 versões compatíveis" são as candidatas a peça safe.

### PR-02 · Gerar headlines pelos 13 ângulos (produção em lote)

Texto: "Você é especialista em headlines. Para o produto [NOME DO PRODUTO] que faz [benefício curto], público-alvo [descrição], gere 10 headlines por cada um dos 13 ângulos abaixo: (1) Novidade, (2) Grátis, (3) Pergunta intrigante, (4) História pessoal, (5) Violar expectativas, (6) Resultado final, (7) Aviso urgente, (8) Previsão chocante, (9) Posicionar como notícia, (10) Fácil e rápido, (11) Controvérsia, (12) Curiosidade sem promessa, (13) Emoção social. Para cada headline, inclua variação com aspas e sugestão de sobrancelha (eyebrow) personalizada para idade ou estado." Gera em lote os ângulos de headline que alimentam diretamente a matriz de textos de anúncio. `[fonte: EXTRACT-EVALDO-S09-11.md]`

### PR-03 · Prompts auxiliares — headlines, imagens e captions

Coleção de prompts curtos para assets complementares de anúncio: "Can you generate 10 headline variations?" / "Give me 5 image suggestions and timestamps for a 1–2 minute video." / "Write 3 PPC-friendly 2-line captions for Meta/Instagram". `[fonte: EXTRACT-MOD-09-13.md]`

**Adaptação de uso**: o terceiro prompt gera candidatos a primary text curto (2 linhas, PPC-friendly) — validar o gancho nos primeiros 125 caracteres.

### PR-04 · Plano de teste A/B de manchetes com limiares de decisão

Texto: "Dado 3 manchetes, sugira plano A/B com duração, tamanho da amostra, métrica principal (CTR/CVR) e limiares de decisão (ex.: se CVR A > B por +20%, rodar escala)." Protocolo pronto de teste e decisão de escala para criativos de tráfego. `[fonte: EXTRACT-EVALDO-S01-04.md]`

**Adaptação de uso**: Sofia usa para priorizar quais headlines viram peça; o plano de teste formal é do Dante (step-10).

### PR-05 · Design/legibilidade de título

Texto: "Dado este título longo: [insira título], gere: 1) Uma versão HTML (completa). 2) Uma versão VSL curta (legível em <= 3 segundos). 3) Sugestões de cor/fonte (evitar caixa alta se > 5 palavras) e recomendação de imagem/thumbnail." Aplica-se a criativos e capas de vídeo. `[fonte: EXTRACT-EVALDO-S09-11.md]`

**Adaptação de uso**: a "versão curta legível em ≤3 segundos" é o texto overlay da imagem; a versão completa vira headline do anúncio.

### PR-06 · 10 versões safe/intrigante (estrutura DIC)

Texto: "Você é um copywriter sênior. Gere 10 versões de lift notes (assunto + 2 linhas) para uma promo sobre [TEMA]. Requisitos: 5 versões seguras (diretas, benefício claro); 5 versões intrigantes (DIC); cada assunto deve ter no máximo 6–8 palavras; cada corpo do e-mail deve ter uma linha de intriga + linha com CTA Clique aqui para saber mais; indique para qual tipo de lista (interna/externa) cada versão é recomendada." A estrutura assunto curto + intriga + CTA gera também variações de copy primário para anúncios de clique. `[fonte: EXTRACT-EVALDO-S09-11.md]`

**Adaptação de uso**: "assunto" = headline (6-8 palavras); "2 linhas" = primary text curto. Sai naturalmente pareado 5 safe × 5 intrigante — insumo direto do GA-03.

### PR-07 · Headlines & CTAs em lote (kit advertorial)

Texto: "Generate 10 headline variations (short + long) and 5 CTA button texts for the advertorial." Gera headlines e CTAs aproveitáveis em anúncios. `[fonte: EXTRACT-MOD-09-13.md]`

**Adaptação de uso**: rodar sobre o material do destino (`destino-do-clique.md`) para gerar CTAs congruentes com a promessa da página.

### PR-08 · Revisar copy e reduzir reatância (3 variações)

Texto: "Analise este lead (colar lead). Aponte frases que disparam reatância e reescreva o parágrafo inicial em 3 variações: (A) história PIG; (B) interrupção de padrão em vídeo/HTML; (C) demonstração. Mantenha provas e números existentes." Diagnóstico para criativos que "parecem anúncio demais". `[fonte: EXTRACT-EVALDO-S09-11.md]`

**Adaptação de uso**: rodar sobre primary texts que a Vera devolveu com FIX por "cara de anúncio" — a variação (C) demonstração costuma render a melhor peça safe.

---

## PARTE B — BIBLIOTECA DE PATTERNS DE PROMPT DE IMAGEM `[padrao-sofia]`

> Estrutura obrigatória de TODO prompt: **cena → sujeito → composição → luz → emoção → estilo → texto overlay (se houver) → negative prompt → aspect ratio**.
> Placeholders entre `{chaves}` vêm da direção visual da peça. Escrever o prompt em inglês (geradores performam melhor), manter a direção visual em pt-BR.
> Negative prompt universal (acrescentar SEMPRE ao `--no`, além dos específicos): `deformed hands, extra fingers, distorted face, watermark, brand logos, gibberish text, low resolution, oversaturated`.
> Cada pattern tem dois sub-blocos: **PROMPT (colar no gerador)** — só inglês, terminando com a sintaxe executável `--ar {proporção}` e `--no {negatives}` `[padrao-de-mercado]` — e **NOTAS DE PRODUÇÃO (não colar)** — derivações de master, texto overlay em edição e regras do pattern, em pt-BR. Nada de instrução de workflow dentro do bloco colável.

### IMG-PAT-01 · Estático de produto (product hero)

**Quando usar**: peça safe de benefício direto; retargeting; produto físico com boa demonstrabilidade. Fundamento: legibilidade + imagem lateral (`frameworks.md` FW-07) e Mostrar > Dizer (FW-10).

**PROMPT (colar no gerador)**

```
Product photography of {produto} placed on {superfície/contexto real de uso},
positioned on the {left|right} third of the frame leaving clean negative space
for text on the opposite side, {prop que conta a história — ex: alarm clock, coffee cup, receipt},
soft directional window light from the {side}, shallow depth of field,
mood: {calma/confiança/urgência}, editorial product photography style,
light background with high text contrast, shot on 85mm lens,
photorealistic, high detail
--ar 4:5 --no people, text, logos, competitor brand packaging
```

**NOTAS DE PRODUÇÃO (não colar)**
- Master 4:5; derivar 1:1 e 9:16 conforme `pipeline/data/formatos-plataforma.yaml`.
- O produto NUNCA no centro (bloqueio mental — FW-07); o prop deve sugerir o contexto do problema/resultado sem before/after.

### IMG-PAT-02 · Lifestyle UGC-style (selfie/caseiro)

**Quando usar**: tráfego frio em Meta/TikTok; nichos onde homemade > professional (`frameworks.md` FW-08); avatar 40+ real (FW-09).

**PROMPT (colar no gerador)**

```
Candid smartphone photo, {avatar: idade real, corpo real, aparência do avatar do brief},
{ação cotidiana ligada ao problema ou ao resultado — ex: looking at bathroom mirror, holding phone},
in a real {cômodo doméstico} with authentic lived-in details ({detalhes: louça na pia, sofá usado}),
slightly imperfect framing as if self-shot, arm's length selfie angle OR mirror shot,
natural indoor lighting with slight shadows, no studio lighting,
mood: {frustração honesta | alívio genuíno | surpresa},
amateur photography aesthetic, realistic skin texture with pores and imperfections,
looks like a real person's photo, NOT a stock photo
--ar 9:16 --no studio lighting, makeup-heavy retouching, perfect symmetry, stock photo aesthetic, text
```

**NOTAS DE PRODUÇÃO (não colar)**
- Master 9:16; derivar 4:5.
- Imperfeição é feature, não bug. Se a imagem parecer profissional demais, refazer com mais ruído de realidade. Sujeito = avatar do brief, não modelo aspiracional.

### IMG-PAT-03 · Notícia/editorial (advertorial-style image)

**Quando usar**: ângulo 9 (Posicionar como notícia); advertorial-style image com frame editorial (`frameworks.md` FW-12); destino advertorial (congruência de frame).

**PROMPT (colar no gerador)**

```
Photojournalism style image, {cena factual ligada à descoberta/mecanismo — ex: researcher
examining sample, aerial view of region, close-up of ingredient on lab bench},
documentary composition with rule of thirds, subject occupying {left|right} side,
natural available light, slightly desaturated news-photo color grade,
mood: seriedade/descoberta, shot like a wire-service news photograph,
space reserved at the top for a headline band
--ar 4:5 --no advertising aesthetics, smiling models, product packaging, text, logos
```

**NOTAS DE PRODUÇÃO (não colar)**
- Texto overlay (aplicado em EDIÇÃO, não no gerador): faixa de manchete no topo (fundo claro, serif de jornal, ≤9 palavras) + byline "{Nome} — {Título profissional}" em corpo menor.
- O gerador produz a FOTO; manchete e byline entram em edição (texto de gerador sai ilegível/gibberish). A peça mantém o rótulo de anúncio exigido pela plataforma — frame editorial sem simular veículo real (GA-05).

### IMG-PAT-04 · Comparação (nós vs eles / testamos N)

**Quando usar**: ângulo de prova/controvérsia; mercado saturado (comparison chart); headline tipo "We Tested 17... Only 1 Delivered" (`examples.md`).

**PROMPT (colar no gerador)**

```
Split composition photograph, two {objetos/abordagens} side by side on neutral surface:
left side {opção comum/genérica — visual desgastado, sem destaque},
right side {opção do mecanismo — visual limpo, iluminação levemente superior},
clear visual asymmetry favoring the right side WITHOUT altering or degrading reality,
flat lay OR straight-on angle, even soft light with subtle highlight on the right,
mood: julgamento objetivo, editorial test-review photography style,
space for one short label above each side
--ar 1:1 --no human bodies, before/after of people, fake UI elements, brand logos, text
```

**NOTAS DE PRODUÇÃO (não colar)**
- Proporção alternativa: `--ar 4:5` conforme placement.
- Texto overlay (edição): 1 rótulo curto por lado (ex: "17 testados" / "1 aprovado") + headline.
- A comparação é entre OBJETOS/MÉTODOS, nunca entre corpos (compliance Meta). Preço de concorrente citado deve ser real e verificável (tom insider legal).

### IMG-PAT-05 · Antes-conceitual (resultado sem violar compliance)

**Quando usar**: nicho de peso/estética/saúde em Meta, onde before/after de corpo é proibido (`pipeline/data/compliance-claims.yaml` META-P02). Mostra o resultado por COMPORTAMENTO e METÁFORA, nunca por comparação corporal.

**PROMPT (colar no gerador)**

```
Conceptual photograph representing transformation through behavior, single scene:
{símbolo de comportamento do resultado — ex: jeans antigo dobrado sobre a cadeira,
tênis de corrida na porta ao amanhecer, prato colorido sendo preparado, agenda com rotina marcada},
NO human body comparison, optionally hands or back of subject only ({avatar} de costas, rosto não visível),
warm morning light suggesting a new beginning, shallow depth of field,
composition with the symbolic object on the {left|right} third,
mood: virada de página, esperança contida, realistic lifestyle photography
--ar 4:5 --no split screen, before/after, body close-ups, scales showing weight numbers, measuring tape on body, text
```

**NOTAS DE PRODUÇÃO (não colar)**
- Proibido na imagem: tela dividida, balança com número, fita métrica no corpo, zoom em gordura/flacidez/acne. O "antes" vive na HEADLINE (validação da dor), nunca no visual.

### IMG-PAT-06 · Card de carrossel (série com arco)

**Quando usar**: formato CAR (3-5 cards). Cada card usa este pattern com a MESMA base de estilo (consistência visual da série) e varia cena/texto conforme o arco (`frameworks.md` FW-13).

**PROMPT (colar no gerador)**

```
{Pattern base da série: escolher IMG-PAT-01, 02, 03 ou 05 como estilo-mãe},
card {N} of {total} in a visually consistent series:
same color grade, same light direction and same styling across all cards,
scene of this card: {cena específica do papel do card no arco — Problem | Solution | Ingredient | Proof | CTA},
composition leaves a consistent text zone at the {top|bottom} across the whole series,
subtle visual cue of continuation pointing right ({elemento cortado na borda direita | olhar do sujeito para a direita})
--ar 1:1 --no CTA elements before the final card, text, logos
```

**NOTAS DE PRODUÇÃO (não colar)**
- Mesma proporção 1:1 em TODOS os cards (padrão carrossel).
- Card 1 precisa funcionar sozinho como estático; o "vazamento" visual para a direita (objeto cortado, direção do olhar) puxa o swipe; só o último card tem CTA.

### IMG-PAT-07 · Estático design/texto-first (headline domina) `[padrao-sofia]`

**Quando usar**: quote verbatim do avatar (`examples.md` EX-16); ângulo 4 (história pessoal com aspas); peça safe de claim com lastro. É o estático mais comum do DR BR (card de headline, quote do avatar, manifesto curto). Fundamento: teste real do "good design" (`frameworks.md` FW-07), 4 blocos (FW-14) e bullets de fascination (FW-16/M-23).

Peça montada em **EDIÇÃO** — o gerador é opcional, só para textura/fundo (nunca para o texto).

**PROMPT (colar no gerador — opcional, só fundo/textura)**

```
Minimal clean background texture for a text-first ad card,
{fundo: paper texture | soft gradient | flat light color},
very subtle, no focal elements, high contrast base for dark text,
space fully available for typography
--ar 4:5 --no objects, people, text, logos, busy patterns
```

**NOTAS DE PRODUÇÃO (não colar)** — especificação do layout, derivada de FW-07/FW-14/FW-16:
- Layout nos 4 blocos (HEADLINE→SUBHEADLINE→INFORMAÇÃO→CTA), com a headline ocupando ≥50% da área de texto.
- Fundo claro + fonte escura; caixa alta só se ≤5 palavras (FW-07).
- 1 palavra-chave em cor de destaque (comprovação do "good design": a palavra "grátis" em verde — FW-07).
- Bullets de fascination (rótulo em negrito + payoff) no bloco INFORMAÇÃO quando houver 3+ itens (FW-16/M-23).
- Ponto focal único: a headline é o herói visual; tudo que compete com ela sai (FW-16/M-31).
- Foto do porta-voz lateral (nunca central) quando houver rosto (FW-07).
- Todo o texto dentro das safe zones do placement (`pipeline/data/formatos-plataforma.yaml`).

---

## Checklist rápido antes de fechar qualquer prompt

- [ ] Cena, sujeito, composição, luz, emoção e estilo especificados (nada implícito)
- [ ] Texto overlay definido como camada de EDIÇÃO (nunca pedir texto legível ao gerador)
- [ ] Negative prompt universal + específicos do pattern incluídos
- [ ] Bloco **PROMPT** contém apenas texto de prompt + `--ar` + `--no` (zero instrução de workflow em pt-BR no bloco colável)
- [ ] Aspect ratio do master + derivações anotadas (specs em `pipeline/data/formatos-plataforma.yaml`)
- [ ] Zero elementos proibidos: before/after, corpo depreciado, botão/UI fake, logo de terceiros, marca da plataforma
- [ ] Sujeito humano = avatar do brief (idade/contexto reais), não modelo de stock
- [ ] O prompt sozinho permite a outra pessoa gerar a imagem sem perguntar nada
