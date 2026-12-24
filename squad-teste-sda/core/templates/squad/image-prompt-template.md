# Template: Prompt de Geração de Imagem — da Direção Visual ao Prompt Pronto

> **Para que serve:** estrutura canônica de um prompt de geração de imagem (Midjourney/Flux/geradores equivalentes) — completo o suficiente para que qualquer pessoa gere a arte sem fazer nenhuma pergunta, e seguro o suficiente para passar no GA-05 sem FIX.
> **Usado por:** Sofia Estática 🖼️ (`agents/static-creator`) no `step-08-ads-imagem` — todo campo **PROMPT DE IMAGEM** das peças de `output/rodada-NN/ads-imagem.md` sai deste molde.
> **Contrato operacional:** `agents/static-creator/tasks/prompts-de-imagem.md` (o processo + checklist anti-compliance). Biblioteca completa de patterns: `agents/static-creator/knowledge/prompts.md` — Parte B (IMG-PAT-01 a 06).
> **Princípio:** prompt sem direção de arte é loteria. Tudo que não for especificado será decidido aleatoriamente pelo modelo — e o default de todo gerador é stock photo.

---

## Quando Usar

- Em 100% das peças de imagem do lote (`IMG`, `CAR`, advertorial-style) — nenhuma peça sai com prompt de uma linha.
- Avulso, quando o comandante pede prompt para uma arte específica (entregar: pattern usado, prompt, negative prompt, aspect ratio, checklist anti-compliance).

## Quando NÃO Usar

- Para pedir texto legível ao gerador — texto overlay entra em EDIÇÃO, nunca no prompt (geradores produzem gibberish).
- Para "consertar" uma direção visual que viola compliance — se o checklist reprova, reescrever a DIREÇÃO VISUAL, não só o prompt.

---

## Estrutura Obrigatória (9 campos)

| # | Campo | O que define | Erro se omitido |
|---|-------|--------------|-----------------|
| 1 | **Cena** | Onde e o quê está acontecendo (contexto real de uso/problema) | Fundo genérico de estúdio |
| 2 | **Sujeito** | Quem/o quê domina o frame — avatar do brief (idade, corpo, contexto REAIS) ou produto/objeto | Modelo de stock aspiracional |
| 3 | **Composição** | Posição do sujeito (terço esquerdo/direito, nunca central), espaço negativo para texto, ângulo de câmera | Sujeito centralizado = sem lugar para headline |
| 4 | **Luz** | Direção e qualidade (janela lateral, luz de celular, amanhecer) — luz conta história e hora do dia | Luz de estúdio = cara de anúncio |
| 5 | **Emoção** | O que o viewer deve SENTIR em 1 palavra (frustração honesta, alívio, urgência, descoberta) | Rosto neutro de banco de imagem |
| 6 | **Estilo** | Estética nomeada (amateur smartphone photo, editorial product photography, photojournalism, news-photo grade) | Estilo "IA genérica" |
| 7 | **Texto na imagem** | Se houver: texto exato (≤9 palavras), posição (safe zone) — e que entra em EDIÇÃO, nunca no gerador; o prompt só reserva o ESPAÇO | Texto gibberish gerado |
| 8 | **Negative prompt** | O que NÃO pode aparecer: universal + específicos do pattern + proibições de compliance | Mãos deformadas, logos, before/after acidental |
| 9 | **Aspect ratio** | Master (4:5, 9:16 ou 1:1) + derivações, conforme `pipeline/data/formatos-plataforma.yaml` | Corte errado por placement |

**Idioma**: o prompt vai em INGLÊS (geradores performam melhor); a direção visual permanece em pt-BR no arquivo da peça.

**Negative prompt universal** (base de todo prompt, somar os específicos):
```
deformed hands, extra fingers, distorted face, watermark, brand logos,
gibberish text, low resolution, oversaturated
```

---

## Esqueleto Genérico (placeholders)

```
{ESTILO nomeado}, {CENA: onde + o que acontece}, {SUJEITO: avatar/produto com
idade/corpo/contexto reais}, {COMPOSIÇÃO: terço + espaço negativo + ângulo de
câmera}, {LUZ: direção + qualidade + hora do dia}, {EMOÇÃO em 1-2 palavras},
{detalhes de textura/props que contam a história}
--no {negative universal} + {específicos do pattern} + {itens de compliance}

Aspect ratio: {4:5 | 9:16 | 1:1} (master) → derivações: {...}
Texto overlay (EDIÇÃO): "{texto ≤9 palavras}" — posição: {safe zone}
```

---

## Os 5 Patterns (com exemplo cada)

> Nomes alinhados à biblioteca da Sofia (`agents/static-creator/knowledge/prompts.md` Parte B). Para card de carrossel, usar **IMG-PAT-06**: escolher um dos patterns abaixo como estilo-mãe e herdar luz/grade de cor em toda a série.

### PAT 1 · Produto em contexto (IMG-PAT-01)

**Quando**: a peça precisa mostrar o produto/objeto vivendo no mundo real do avatar — nunca produto flutuando em fundo branco.

```
Editorial product photography, a glass jar of herbal sleep supplement on a
wooden nightstand next to reading glasses and a half-read paperback book,
warm bedside lamp light from the left, product on right third of frame,
negative space on upper left for headline, calm and trustworthy mood,
shallow depth of field, realistic textures, lived-in bedroom background
--no deformed hands, extra fingers, distorted face, watermark, brand logos,
gibberish text, low resolution, oversaturated, floating product, white studio
background
Aspect ratio: 4:5 (master) → 1:1, 9:16
```

### PAT 2 · Lifestyle UGC-style (IMG-PAT-02)

**Quando**: a peça precisa parecer conteúdo, não anúncio — homemade > professional; visual caseiro e imperfeito supera produção profissional em autenticidade `[fonte: EXTRACT-1000-BUYERS.md]`.

```
Amateur smartphone photo, slightly imperfect framing, a 48-year-old woman
with natural gray-streaked hair sitting on the edge of her bed at 3am, face
dimly lit by cold phone screen light, digital alarm clock reading 3:04 on
the nightstand, dark bedroom with faint street light, subject on right third,
empty wall on upper left for text, honest tired frustration, muted colors,
slight grain, no makeup, realistic body
--no deformed hands, extra fingers, distorted face, watermark, brand logos,
gibberish text, low resolution, oversaturated, stock photo smile, studio
lighting, model-perfect skin
Aspect ratio: 4:5 (master) → 9:16
```

### PAT 3 · Editorial / notícia (IMG-PAT-03)

**Quando**: advertorial-style image e ângulo NOT (posicionar como notícia) — a imagem tem gramática de fotojornalismo. Compliance: pode PARECER matéria, mas não simula veículo de imprensa real (sem logo de jornal existente); formato notícia exige o disclaimer de anúncio da plataforma preservado `[fonte: EXTRACT-ZIP-MOD-12-ADS.md]`.

```
News-photo grade photojournalism, a sleep researcher in a university lab
reviewing polysomnography charts on a monitor, mid-50s man in casual shirt
(no white coat unless credential exists in claims-map), fluorescent lab
lighting, candid unposed angle from the side, subject on left third, clean
space on right for editorial headline bar, serious and factual mood,
documentary color grading
--no deformed hands, extra fingers, distorted face, watermark, brand logos,
gibberish text, low resolution, oversaturated, existing newspaper logos, fake
news channel branding, staged smiling
Aspect ratio: 4:5 (master) → 1:1
```

### PAT 4 · Comparação conceitual (IMG-PAT-04)

**Quando**: "nós vs eles" / "testamos N" — a comparação é entre ABORDAGENS ou objetos, nunca entre corpos (zero before/after corporal, regra do GA-05).

```
Overhead flat-lay comparison photo, left side: cluttered pile of generic
sleep remedies (tea boxes, pill bottles, eye mask) in cool desaturated light;
right side: single minimalist glass jar on clean linen in warm light, clear
visual split down the middle, top strip of negative space for labels,
conceptual contrast between overwhelm and simplicity, realistic props,
editorial styling
--no deformed hands, extra fingers, distorted face, watermark, brand logos,
gibberish text, low resolution, oversaturated, human bodies, before/after
bodies, brand names on packaging
Aspect ratio: 1:1 (master) → 4:5
```

### PAT 5 · Antes-conceitual (IMG-PAT-05)

**Quando**: nicho sensível (peso/estética/saúde) — o "resultado" aparece por COMPORTAMENTO e cena, nunca por medição corporal: sem balança com número, sem fita métrica, sem zoom depreciativo (checklist anti-compliance de `agents/static-creator/tasks/prompts-de-imagem.md`).

```
Amateur smartphone photo at golden hour, a 48-year-old woman in casual
clothes laughing while setting a breakfast table by a sunlit window, energy
and lightness told through posture and morning routine (not body focus),
subject on left third, negative space upper right, feeling of restored
mornings, warm natural light, realistic body and skin
--no deformed hands, extra fingers, distorted face, watermark, brand logos,
gibberish text, low resolution, oversaturated, scales, measuring tape,
before/after split, unflattering body close-ups, sad-to-happy comparison
Aspect ratio: 4:5 (master) → 9:16
```

---

## Exemplo Preenchido (fluxo completo: direção visual → prompt)

**Peça**: `R01-CUR-IMG-H07` (campanha fictícia VitaSono, ângulo CUR, Meta).

**DIREÇÃO VISUAL (pt-BR, vive no arquivo da peça)**: Quarto escuro real visto da porta. Mulher de ~48 anos na beira da cama, luz fria de celular no rosto cansado, relógio digital marcando 3:04. Emoção: frustração honesta. Texto overlay no terço superior esquerdo.

**Pattern-mãe**: IMG-PAT-02 (avatar em cena real).

**PROMPT FINAL** (9 campos preenchidos):
```
Amateur smartphone photo taken from a bedroom doorway at night [ESTILO+CENA],
a 48-year-old Brazilian woman with natural gray-streaked hair sitting on the
edge of the bed, partially turned away [SUJEITO], face dimly lit by cold phone
screen light, digital alarm clock on the nightstand clearly reading 3:04
[props que contam a história], dark room with faint street light through
curtains [LUZ], subject on right third of frame, empty wall space on upper
left for text overlay [COMPOSIÇÃO], honest tired frustration [EMOÇÃO], muted
colors, slightly grainy, realistic domestic bedroom with lived-in details
--no deformed hands, extra fingers, distorted face, watermark, brand logos,
gibberish text, low resolution, oversaturated, stock photo smile, studio
lighting [NEGATIVE]
Aspect ratio: 4:5 master → 9:16, 1:1 [RATIO]
Texto overlay (EDIÇÃO): "De novo 3 da manhã?" — terço superior esquerdo [TEXTO]
```

**Teste final (3 perguntas, todas SIM antes de colar na peça)**:
1. **Terceirização**: outra pessoa, sem contexto nenhum, geraria uma imagem aprovável só com este prompt?
2. **Stock**: removendo o nicho, a imagem ainda é específica DESTA peça? (Se serve para qualquer anúncio, é stock — reescrever.)
3. **Gate**: a Vera encontraria algo aqui para marcar FIX no GA-05? (Se sim, corrigir agora.)

---

## Erros Comuns

| # | Erro | Consequência | Correção |
|---|------|--------------|----------|
| 1 | Prompt de uma linha ("foto de mulher usando o produto") | Loteria: o gerador devolve stock photo com dedos a mais | Preencher os 9 campos, mesmo os que parecem óbvios |
| 2 | Pedir texto legível ao gerador | Gibberish na arte; retrabalho | Prompt reserva o ESPAÇO (negative space); texto entra em edição |
| 3 | Sujeito centralizado | Sem espaço negativo para headline; peça sem lugar para a copy | Terço esquerdo ou direito + espaço negativo declarado |
| 4 | Esquecer o negative prompt | Mãos deformadas, logos de terceiros, before/after acidental | Universal + específicos do pattern + compliance, em todo prompt |
| 5 | "Beautiful woman smiling" como sujeito | Modelo de stock aspiracional; avatar do brief ignorado | Idade, corpo e contexto REAIS do avatar (representatividade) |
| 6 | Luz de estúdio por default | Cara de anúncio; o feed ignora | Luz que conta história: janela lateral, celular, amanhecer |
| 7 | Jaleco/consultório sem autoridade real no claims-map | False authority → FIX/KILL no GA-05 | Autoridade visual só com credencial citada no claims-map |
| 8 | Before/after de corpo, balança, fita métrica em nicho sensível | Bloqueio de compliance (Meta) | PAT 5: resultado por comportamento e cena, nunca por medição |
| 9 | Prompt em pt-BR | Geradores performam pior; resultados imprevisíveis | Prompt em inglês; direção visual em pt-BR na peça |
| 10 | Cada card de carrossel com estilo próprio | Série sem unidade visual | IMG-PAT-06: declarar o pattern-mãe e herdar luz/grade em todos os cards |
