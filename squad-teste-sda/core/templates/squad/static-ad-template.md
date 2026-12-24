# Template: Static Ad — a Peça Atômica de Imagem

> **Para que serve:** molde canônico de UMA peça de anúncio de imagem (formato `IMG`). A peça é ATÔMICA: headline + primary text + CTA + direção visual + prompt de geração de imagem + specs por placement nascem JUNTOS, num único gesto criativo. Copy e arte não se separam.
> **Usado por:** Sofia Estática 🖼️ (`agents/static-creator`) no `step-08-ads-imagem` — cada peça do lote de `output/rodada-NN/ads-imagem.md` segue este molde.
> **Gates que a peça atravessa:** GA-03 (variação do lote), GA-04 (anti-IA), GA-05 (compliance/claims), GA-06 (congruência criativo→destino), GA-07 (nomenclatura).
> **Contrato operacional:** `agents/static-creator/tasks/ads-imagem.md` (o processo) e este template (o molde com exemplo e erros comuns). Para carrossel (`CAR`), usar `core/templates/squad/carousel-template.md`.

---

## Quando Usar

- No `step-08-ads-imagem`, para TODA peça de imagem única (`IMG`) do lote da rodada — inclusive a variação advertorial-style image (mesmo molde + campo FRAME EDITORIAL).
- Em peça avulsa autorizada pelo Capitão (exceção registrada — peça fora de lote não entra na matriz nem ganha ID).

## Quando NÃO Usar

- Carrossel (3-5 cards) → `core/templates/squad/carousel-template.md`.
- Script de vídeo (UGC/RPL/RTE/VAD/SLS) → templates do Vitor.
- Antes do brief aprovado no C2 e do hook-bank aprovado no C3 → pipeline fora de ordem, devolver ao Capitão.

---

## Os 2 Jobs da Peça (avaliar separadamente)

1. **A imagem para o scroll** — job único: interromper o polegar em ~1,5 segundo.
2. **A headline vende o clique** — job único: fazer o stop valer um clique. Anúncio frio vende o CLIQUE, não o produto `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`.

Se a imagem não para, a headline nunca é lida. Se a headline não intriga, o stop foi desperdiçado.

---

## Estrutura (placeholders)

````markdown
## R{NN}-{ANG}-IMG-H{NN} — {título de trabalho}

| Campo | Valor |
|-------|-------|
| Ângulo | {código 3 letras + nome, da tabela canônica do mapa-de-angulos.md} |
| Hook de origem | H{NN} — "{texto do hook em output/hook-bank.md}" |
| Tipo | {SAFE ou INTRIGANTE} |
| PAR | {ID da peça pareada — obrigatório se INTRIGANTE} |
| Awareness alvo | {1-5 + nome do estágio} |

**HEADLINE** (≤40 caracteres visíveis Meta): {headline derivada do hook, adaptada ao estático}

**PRIMARY TEXT**:
> {gancho completo nos primeiros 125 caracteres quando Meta; 1-3 frases curtas depois; SEM revelar o produto se o CTA do destino é tease}

**CTA**: {botão da plataforma} + {última linha do primary text — congruente com destino-do-clique.md}

**DIREÇÃO VISUAL** (pt-BR):
{2-4 frases: cena, sujeito (avatar real do brief), emoção, o que faz parar o scroll, onde vive o texto overlay}

**TEXTO NA IMAGEM**: {≤9 palavras, ou "nenhum"} — posição: {dentro da safe zone do placement}

**PROMPT DE IMAGEM** (pronto para gerador):
```
{prompt completo em inglês, conforme core/templates/squad/image-prompt-template.md — pattern IMG-PAT-XX}
```

**SPECS POR PLACEMENT**:
| Placement | Aspect ratio | Observação |
|-----------|-------------|------------|
| Feed Meta | 4:5 (1080x1350) | master |
| Stories/Reels | 9:16 (1080x1920) | texto fora das faixas topo/rodapé |
| {outros conforme pipeline/data/formatos-plataforma.yaml} | | |

**CLAIMS USADOS**: {claim → fonte no claims-map do brief, ou "nenhum claim numérico"}
````

**Variação advertorial-style image**: mesmo molde + campo extra **FRAME EDITORIAL** (manchete tipo notícia ≤9 palavras + byline `{Nome} — {Título profissional}` + barra de contexto) e prompt via IMG-PAT-03. A peça PARECE matéria, mas vende só o clique — não carrega o argumento completo de um advertorial.

---

## Bancos de Headline (matéria-prima extraída da base)

A headline nasce de um hook aprovado no C3, adaptado por um dos 13 ângulos (`pipeline/data/angulos-headline.yaml`). Quando o hook precisa de moldura, usar os dois bancos abaixo.

### Headline Hook Templates (5 fórmulas)

Fórmulas de headline/hook que funcionam como headlines de criativos estáticos e aberturas de vídeo. O processo sugere gerar 10 hooks por produto e adaptar ao nicho:

1. "How This [persona] [result] in [time]"
2. "The One Thing Doctors Don't Tell You About [problem]"
3. "Why [common solution] Fails — And The Surprising Fix"
4. "I Tried [x] So You Don't Have To (My Results)"
5. "[#] Secrets To Fixing [Problem] Without [painful alternative]"

`[fonte: EXTRACT-ZIP-MOD-09-ADVERTORIALS.md]`

### Product Positioning Headline Bank (anti-hype, público cético)

Banco de headlines de posicionamento anti-hype prontas para uso — para anúncios e aberturas de criativos para público cético 40+. Em sofisticação 4-5, o anti-hype É o pattern interrupt:

1. "We know you're skeptical. And you have every right to be."
2. "Not a miracle — a scientifically-backed exception."
3. "Restore the reflection to match who you feel like inside."
4. "Clinic-grade results without injections, downtime, or 'frozen' looks."
5. "Finally — something real for women 40+: [Product Name]."

`[fonte: EXTRACT-ZIP-MOD-02-RESEARCH.md]`

### Regras de especificidade

- Números exatos e específicos para o scroll: "83% em 4 semanas" para; "resultados incríveis" não `[fonte: EXTRACT-ZIP-MOD-09-ADVERTORIALS.md]`.
- Números não redondos (2.471 avaliações, 64.317 clientes) geram credibilidade imediata `[fonte: EXTRACT-MOD-04-08.md]`.
- Todo número tem fonte no claims-map do brief (seção 10). Número sem fonte é claim inventado → FIX/KILL no GA-05.
- Versões com aspas superam versões sem aspas — sempre incluir a variação com aspas de cada headline candidata no teste `[fonte: EXTRACT-EVALDO-S09-11.md]`.

---

## Exemplo Preenchido

Campanha fictícia: **VitaSono** (suplemento natural de sono) · destino: VSL (CTA tease) · plataforma: Meta · awareness dominante 2 (Problem Aware).

````markdown
## R01-CUR-IMG-H07 — "Despertar das 3h"

| Campo | Valor |
|-------|-------|
| Ângulo | CUR — Curiosidade sem promessa |
| Hook de origem | H07 — "Existe um motivo para você acordar às 3h da manhã. E não é estresse." |
| Tipo | INTRIGANTE |
| PAR | R01-CUR-IMG-H12 |
| Awareness alvo | 2 — Problem Aware |

**HEADLINE** (≤40 caracteres visíveis Meta): O motivo real do despertar das 3h

**PRIMARY TEXT**:
> Você não acorda às 3h por acaso. Um pesquisador do sono descobriu um gatilho noturno que quase ninguém monitora. Milhares de pessoas 40+ conviviam com ele sem saber. Veja o que ele encontrou.

**CTA**: botão "Saiba mais" + "Veja o que ele encontrou." (tease — não revela produto nem mecanismo; a VSL fecha o loop)

**DIREÇÃO VISUAL** (pt-BR):
Quarto escuro real, visto da porta. Mulher de ~48 anos sentada na beira da cama, de costas parciais, olhando o celular cuja luz ilumina o rosto cansado. Relógio digital na mesa de cabeceira marcando 3:04. Emoção: frustração honesta e silenciosa. O scroll-stopper é o 3:04 legível + a luz fria do celular no escuro. Texto overlay no terço superior esquerdo (espaço negativo da parede).

**TEXTO NA IMAGEM**: "De novo 3 da manhã?" — posição: terço superior esquerdo, dentro da safe zone 4:5

**PROMPT DE IMAGEM** (pronto para gerador):
```
Amateur smartphone photo taken from a bedroom doorway at night, a 48-year-old
Brazilian woman with natural gray-streaked hair sitting on the edge of the bed,
partially turned away, face dimly lit by cold phone screen light, digital alarm
clock on the nightstand clearly reading 3:04, dark room with faint street light
through curtains, subject on right third of frame, empty wall space on upper
left for text overlay, honest tired frustration, muted colors, slightly grainy,
realistic domestic bedroom with lived-in details --no deformed hands, extra
fingers, distorted face, watermark, brand logos, gibberish text, low resolution,
oversaturated, stock photo smile, studio lighting
```
(pattern IMG-PAT-02 — lifestyle UGC-style; texto overlay entra em edição, nunca no gerador)

**SPECS POR PLACEMENT**:
| Placement | Aspect ratio | Observação |
|-----------|-------------|------------|
| Feed Meta | 4:5 (1080x1350) | master |
| Stories/Reels | 9:16 (1080x1920) | reencuadrar mantendo relógio legível; texto fora das faixas topo/rodapé |
| Feed quadrado | 1:1 (1080x1080) | derivado do 4:5 |

**CLAIMS USADOS**: nenhum claim numérico (peça de curiosidade pura — o claim vive no destino)
````

E o par safe registrado no mesmo lote: `R01-CUR-IMG-H12` — headline "O ritual noturno de 10 minutos que devolveu meu sono" (benefício direto, claim com fonte no claims-map), mesma célula ângulo×formato, hook diferente (regra de pares de `pipeline/protocols/nomenclatura.md`).

---

## Erros Comuns

| # | Erro | Consequência | Correção |
|---|------|--------------|----------|
| 1 | Stock-photo genérica (mulher sorrindo com salada, aperto de mãos) | Invisível no feed — se a imagem serve para qualquer produto, não anuncia nenhum | Especificidade de cena: props, contexto e emoção do avatar do brief |
| 2 | Headline que revela o produto em peça de tease | Prospect decide antes de chegar na página; funil de 2 passos morre `[fonte: EXTRACT-MOD-04-08.md]` | Vender a curiosidade sobre o mecanismo; o destino fecha o loop (GA-06) |
| 3 | Headline e imagem de ângulos diferentes | Peça esquizofrênica: para por um motivo, vende por outro | Headline e direção visual saem do MESMO ângulo, sempre |
| 4 | Número inventado "para dar força" | Bloqueante no GA-05 | Sem número com fonte? Especificidade qualitativa (cena, prop, detalhe sensorial) |
| 5 | Texto essencial fora da safe zone | Headline coberta pela interface em Stories/Reels | Conferir `pipeline/data/formatos-plataforma.yaml` antes de posicionar overlay |
| 6 | Peça intrigante sem par safe | Lote reprovado no GA-03 | Toda intrigante nasce pareada; registrar no campo PAR (dois sentidos) |
| 7 | Copy com termos da blacklist anti-IA | FIX no GA-04; >20% do lote com falha devolve o lote inteiro | Autocorreção com `pipeline/data/anti-ia-blacklist.yaml` ANTES de entregar |
| 8 | Primary text sem gancho nos primeiros 125 caracteres (Meta) | Gancho morre atrás do "ver mais" | Frase 1 = o gancho inteiro; o resto é complemento |
| 9 | Caixa alta com mais de 5 palavras / fundo escuro + fonte clara | Legibilidade despenca; design que já converteu zero `[fonte: EXTRACT-EVALDO-S09-11.md]` | Fundo claro + fonte escura; imagem lateral, não central |
| 10 | ID provisório fora do padrão ou hook não catalogado | Peça não passa no GA-07; fica fora do plano de lançamento | Componentes de `pipeline/protocols/nomenclatura.md`; hook novo entra no banco ANTES |
