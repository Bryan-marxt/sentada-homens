# Task: Ads de Imagem (lote da rodada)

> **Agente**: Sofia Estática 🖼️ (`agents/static-creator`)
> **Step do pipeline**: `step-08-ads-imagem` (paralelo com step-07 do Vitor; pulado no modo `video_only`)
> **Output**: `output/rodada-NN/ads-imagem.md`
> **Gate**: GA-03 (variação do lote — avaliado sobre o lote combinado 07+08)

---

## Objetivo

Produzir o lote completo de anúncios de imagem da rodada — estático único (IMG), carrossel (CAR) e advertorial-style image — cumprindo a matriz aprovada no C2 e usando os hooks aprovados no C3. Cada peça sai ATÔMICA: pronta para gerar a arte, subir no gerenciador e ser revisada pela Vera sem nenhuma pergunta adicional.

## Inputs (ler nesta ordem)

| Arquivo | O que extrair |
|---------|---------------|
| `output/fundacao/brief-de-criativos.md` | Matriz da rodada (quantas peças de imagem, quais ângulos, quais formatos), Big Idea, claims-map (números com fonte), avatar |
| `output/hook-bank.md` | Hooks aprovados no C3 (favoritos primeiro) — números dos hooks para o ID |
| `output/fundacao/destino-do-clique.md` | Mecanismo, promessa, awareness e CTA do destino (tease vs direto) — a peça DEVE ser congruente (GA-06) |
| `output/fundacao/mapa-de-angulos.md` | Tabela de códigos de ângulo da Helena (3 letras) — únicos códigos válidos |
| `output/fundacao/blueprints-arquitetura.md` | Esqueletos beat-a-beat do Estêvão (quando a peça de imagem segue um arquétipo validado — ex.: estático de "causa raiz") |
| `knowledge/frameworks.md` (tabela de invólucros de IMAGEM) | Invólucro de cada peça de imagem: tabela canônica na PARTE 2 (product-hero, ugc-selfie, editorial-news, comparacao, conceitual-comportamento, carrossel-serie, design-texto-first — cada um com seu IMG-PAT) |
| `pipeline/data/formatos-criativos.yaml` | Taxonomia de formatos de VÍDEO — consultar SÓ quando a peça é `reaction-ads`/`cortes-de-podcast` (sistema de legenda burnada + PiP) |
| `pipeline/data/formatos-plataforma.yaml` | Aspect ratios, safe zones e limites de texto por placement das plataformas da campanha |
| `pipeline/data/copywriter-senior-destilado.md` + `pipeline/data/makepeace-177-destilado.md` | 4 blocos do anúncio de imagem (HEADLINE→SUBHEADLINE→INFORMAÇÃO→CTA), bullets no lugar de vírgulas, headline como suborno, design de DR (ponto focal único) |
| `pipeline/data/compliance-claims.yaml` | Proibições da plataforma × nicho (antes de escrever direção visual e claims) |
| `pipeline/data/angulos-headline.yaml` + `pipeline/data/eixos-de-variacao.yaml` | Gerador de variações radicais |
| `pipeline/data/anti-ia-blacklist.yaml` + `pipeline/data/tone-of-voice.md` | Autocorreção de copy antes da entrega |

## Processo

1. **Dimensionar**: extrair da matriz do brief o nº de peças de imagem, mix de formatos (IMG/CAR/advertorial-style) e ângulos. Em modo `imagem_only`, o lote de imagem carrega sozinho o GA-03 (≥30 peças ou o nº dimensionado, ≥3 ângulos).
1.5. **Declarar o formato de cada peça**: travar o invólucro de cada peça de IMAGEM pela tabela canônica de invólucros em `knowledge/frameworks.md` (PARTE 2): `product-hero`, `ugc-selfie`, `editorial-news`, `comparacao`, `conceitual-comportamento`, `carrossel-serie` ou `design-texto-first` — cada invólucro aponta seu pattern de prompt (IMG-PAT-01 a 07). O formato traz suas convenções — peça sem formato declarado não avança. `pipeline/data/formatos-criativos.yaml` é taxonomia de VÍDEO: só é consultado quando a matriz do brief pede `reaction-ads` ou `cortes-de-podcast` — nesses casos a direção de arte (legenda burnada + PiP) sai da `tasks/legenda-burnada.md` sobre o roteiro do Vitor, não desta task de imagem.
1.6. **Checar arquétipo**: se a peça de imagem segue um arquétipo validado (ex.: estático que carimba a "causa raiz científica"), abrir `output/fundacao/blueprints-arquitetura.md` e partir do esqueleto do Estêvão — comprimir hook contrarian + mecanismo nomeado (MUP/MSOL) em headline + direção visual, preservando os 4 invariantes (`pipeline/data/arquiteturas-validadas.md`).
2. **Mapear hooks → peças**: distribuir os hooks favoritos do C3 pelos ângulos da matriz. Cada hook vira headline adaptada ao estático — compressão hook→headline via `knowledge/frameworks.md` FW-17 (isolar suborno → cortar preservando o específico → versões ≤40 chars e ≤9 palavras → litmus FW-15); geração/variação via FW-01 a FW-06. Hook usado = número registrado (vai para o ID).
3. **Conceber cada peça inteira** (copy + arte juntas): headline → direção visual do MESMO ângulo → primary text → CTA congruente com o destino. O anúncio de imagem segue os 4 blocos (HEADLINE → SUBHEADLINE → INFORMAÇÃO → CTA), com bullets no lugar de vírgula em série e um único ponto focal (`pipeline/data/copywriter-senior-destilado.md` §4; `pipeline/data/makepeace-177-destilado.md` M-31).
4. **Parear**: toda peça intrigante ganha par safe (benefício direto, claim com fonte) — registrar o pareamento no campo `PAR`.
5. **Escrever o prompt de imagem** de cada peça via `tasks/prompts-de-imagem.md` (patterns em `knowledge/prompts.md` Parte B).
6. **Especificar placements**: masters e derivações + safe zones, conforme `formatos-plataforma.yaml` e as plataformas do briefing.
7. **Autochecagem** (antes de entregar): blacklist anti-IA em 100% das copies; compliance por plataforma × nicho; claims com fonte; gancho ≤125 caracteres no primary text (Meta).
8. **Montar IDs provisórios**: `R{rodada}-{angulo}-{formato}-{hook}` com componentes de `pipeline/protocols/nomenclatura.md` (rodada do `STATE.json`, código de ângulo da tabela da Helena, formato IMG/CAR, hook do banco). O Dante valida e oficializa no step-10 (GA-07).
9. **Entregar** `output/rodada-NN/ads-imagem.md` no formato abaixo e reportar ao Capitão: total de peças, mix por ângulo/formato, pares formados.

## Formato do output (`output/rodada-NN/ads-imagem.md`)

### Cabeçalho do lote

```markdown
# Ads de Imagem — Rodada NN

| Campo | Valor |
|-------|-------|
| Peças neste lote | {N} ({X} IMG, {Y} CAR) |
| Ângulos cobertos | {códigos — ex: CUR, MED, PRV} |
| Pares safe/intrigante | {N pares} |
| Plataformas | {do briefing} |
| Hooks utilizados | {H01, H07, H23...} |
```

### Template de peça — ESTÁTICO ÚNICO (IMG)

```markdown
## R{NN}-{ANG}-IMG-H{NN} — {título de trabalho}

| Campo | Valor |
|-------|-------|
| Ângulo | {código + nome} |
| Formato | {invólucro da tabela canônica de `knowledge/frameworks.md`: product-hero / ugc-selfie / editorial-news / comparacao / conceitual-comportamento / design-texto-first; peças CAR usam carrossel-serie} |
| Arquétipo | {arquétipo do Estêvão, se a peça segue um; ou "—"} |
| Hook de origem | H{NN} — "{texto do hook no banco}" |
| Tipo | SAFE ou INTRIGANTE |
| PAR | {ID da peça pareada} |
| Awareness alvo | {estágio} |

**EYEBROW** (opcional, ≤6 palavras): {linha acima da headline — autoridade, urgência, personalização por público ou abrigo de disclaimer legal, conforme seção `eyebrow` de `pipeline/data/angulos-headline.yaml`; na arte, corpo menor que a headline, dentro da safe zone; ou "—"}

**HEADLINE** (≤40 caracteres visíveis Meta): {headline}

> **Os 4 blocos (FW-14) vivem assim na peça de feed**: HEADLINE = campo Headline do anúncio (bloco 1); SUBHEADLINE = 1ª linha do primary text (gancho ≤125 chars — bloco 2); INFORMAÇÃO = linha de dado/prova do primary text com fonte no claims-map (bloco 3); CTA = botão + última linha (bloco 4). O TEXTO NA IMAGEM (≤9 palavras) carrega SÓ o bloco 1 — os 4 blocos completos só vão para a arte quando o invólucro é `design-texto-first`, respeitando FW-07/FW-16.

**PRIMARY TEXT**:
> {texto — gancho completo nos primeiros 125 caracteres quando Meta; 1-3 frases curtas depois; sem revelar produto se CTA do destino = tease}

**CTA**: {botão da plataforma} + {última linha do primary text — congruente com destino}

**DIREÇÃO VISUAL** (pt-BR):
{2-4 frases: cena, sujeito (avatar real), emoção, o que faz parar o scroll, onde vive o texto overlay}

**TEXTO NA IMAGEM**: {≤9 palavras, ou "nenhum"} — posição: {dentro da safe zone}

**PROMPT DE IMAGEM** (pronto para gerador):
```
{prompt completo conforme tasks/prompts-de-imagem.md — pattern IMG-PAT-XX}
```

**SPECS POR PLACEMENT**:
| Placement | Aspect ratio | Observação |
|-----------|-------------|------------|
| Feed Meta | 4:5 (1080x1350) | master |
| Stories/Reels | 9:16 (1080x1920) | texto fora das faixas topo/rodapé |
| {outros conforme formatos-plataforma.yaml} | | |

**CLAIMS USADOS**: {claim → fonte no claims-map, ou "nenhum claim numérico"}
```

### Template de peça — CARROSSEL (CAR)

```markdown
## R{NN}-{ANG}-CAR-H{NN} — {título de trabalho}

{mesma tabela de cabeçalho da peça IMG}

**ARCO**: {Problem→Solution→Ingredient | Story→Secret | Prova empilhada | Mito→Verdade} ({N} cards)

**HEADLINE DO ANÚNCIO**: {headline}
**PRIMARY TEXT**: {gancho ≤125 chars + complemento}
**CTA**: {botão + linha final}

### Card 1 — {papel no arco: scroll-stop}
- **Texto do card**: {≤12 palavras}
- **Direção visual**: {cena — deve funcionar SOZINHO como estático}
- **Prompt de imagem**: ```{IMG-PAT-06 com pattern-mãe}```

### Card 2..N-1 — {papel no arco}
- {idem — cada card termina incompleto, puxando o swipe}

### Card N — {fechamento}
- **Texto do card**: {resolução + CTA — único card com CTA}
- **Direção visual / Prompt**: {idem}

**SPECS**: 1:1 (1080x1080) em TODOS os cards; consistência visual da série (mesma luz/grade de cor).
**CLAIMS USADOS**: {mapa}
```

### Advertorial-style image

Usa o template IMG com duas exigências extras: campo **FRAME EDITORIAL** (manchete tipo notícia ≤9 palavras + byline "{Nome} — {Título profissional}" + barra de contexto) e prompt via IMG-PAT-03. NÃO carrega argumento completo de advertorial — vende o clique (ver `knowledge/frameworks.md` FW-12).

## Checklist de conclusão (antes de reportar ao Capitão)

- [ ] Nº de peças ≥ dimensionado na matriz do brief (GA-03)
- [ ] ≥3 ângulos distintos no lote (GA-03)
- [ ] 100% das intrigantes com par safe registrado no campo PAR (GA-03)
- [ ] 100% das peças com prompt de imagem completo (cena, composição, luz, estilo, negative prompt)
- [ ] 100% das copies passadas na blacklist anti-IA (autocorreção pré-GA-04)
- [ ] Zero violação de compliance nas direções visuais e claims (pré-GA-05); claims com fonte no claims-map
- [ ] CTA de toda peça congruente com `destino-do-clique.md` (pré-GA-06)
- [ ] IDs provisórios montados conforme nomenclatura (pré-GA-07)
- [ ] Specs por placement presentes em toda peça
- [ ] Formato de cada peça declarado e coerente com a tabela canônica de invólucros de IMAGEM (`knowledge/frameworks.md`); `formatos-criativos.yaml` só para `reaction-ads`/`cortes-de-podcast`
- [ ] 4 blocos (HEADLINE→SUBHEADLINE→INFORMAÇÃO→CTA) mapeados conforme o template da peça (headline / primary text / botão+linha final), bullets no lugar de vírgula em série, ponto focal único
- [ ] Claims que exigem atenuação legal têm a declaração na eyebrow, não na headline (FW-05 passo 9)
- [ ] Peça que segue arquétipo partiu do blueprint do Estêvão e preserva os 4 invariantes
- [ ] Peças `reaction-ads`/`cortes-de-podcast` com direção de arte via `tasks/legenda-burnada.md` (não nesta task)

## Quando NÃO executar

- Sem brief aprovado no C2 ou hook-bank aprovado no C3 → devolver ao Capitão (pipeline fora de ordem).
- Modo `video_only` → step pulado; não produzir "só umas imagens extras".
- Pedido de peça avulsa fora de rodada → registrar como exceção com o Capitão antes (peça fora de lote não entra na matriz nem ganha ID).

## Peça-modelo (gabarito de qualidade — produto fictício)

> **[gabarito fictício — nunca reutilizar texto]** Produto, hook, avatar e IDs abaixo são inventados só para ancorar o NÍVEL de preenchimento do template — profundidade da direção visual, completude do prompt e disciplina do claims-map. Todo conteúdo real da rodada vem do brief, do hook-bank e do claims-map.

### R01-CUR-IMG-H07 — "O sabotador das 22h"

| Campo | Valor |
|-------|-------|
| Ângulo | CUR — Curiosidade sem promessa |
| Formato | ugc-selfie (IMG-PAT-02) |
| Arquétipo | — |
| Hook de origem | H07 — "Não é o café: um hábito comum das 22h está roubando seu sono profundo" (fictício) |
| Tipo | INTRIGANTE |
| PAR | R01-MEC-IMG-H03 (versão safe do mesmo mecanismo: benefício direto, claim com fonte) |
| Awareness alvo | Problem Aware |

**EYEBROW** (opcional, ≤6 palavras): Para quem dorme mal

**HEADLINE** (≤40 caracteres visíveis Meta): O sabotador do sono não é o café

**PRIMARY TEXT**:
> Não é café, nem tela de celular. Um hábito comum das 22h está sabotando seu sono profundo — e quase ninguém percebe. Especialistas em sono explicam o que é (e como desligar isso ainda hoje) no vídeo.

*(Mapeamento dos 4 blocos: bloco 1 = headline acima; bloco 2 = gancho do primary text, 116 caracteres até "percebe"; bloco 3 = "Especialistas em sono explicam..." — suporte qualitativo, sem número porque não há claim no claims-map desta peça; bloco 4 = CTA abaixo.)*

**CTA**: Saiba mais + "Veja o que desligar antes de dormir hoje."

**DIREÇÃO VISUAL** (pt-BR):
Mulher de ~45 anos (avatar fictício do brief) sentada na cama às 3h da manhã, quarto escuro com luz fria de abajur, olhando para o teto. Emoção: frustração honesta, cansaço real — nada teatral. O que para o scroll: cena íntima e imperfeita, com o celular virado para baixo no criado-mudo (detalhe que intriga sem revelar o mecanismo); o texto overlay vive no terço superior, dentro da safe zone.

**TEXTO NA IMAGEM**: "Não é o café." (3 palavras) — posição: terço superior, dentro da safe zone de Stories

**PROMPT DE IMAGEM** (pronto para gerador):
```
Candid smartphone photo, woman in her mid-40s with tired but real appearance,
sitting up in bed at 3am staring at the ceiling, phone face-down on the nightstand,
in a real bedroom with authentic lived-in details (wrinkled duvet, water glass, dim cold lamp light),
slightly imperfect framing as if self-shot, arm's length angle,
natural indoor lighting with slight shadows, no studio lighting,
mood: honest frustration, quiet exhaustion,
amateur photography aesthetic, realistic skin texture with pores and imperfections,
looks like a real person's photo, NOT a stock photo
--ar 9:16 --no studio lighting, makeup-heavy retouching, perfect symmetry, stock photo aesthetic, text, deformed hands, extra fingers, distorted face, watermark, brand logos, gibberish text, low resolution, oversaturated
```

**SPECS POR PLACEMENT**:
| Placement | Aspect ratio | Observação |
|-----------|-------------|------------|
| Stories/Reels | 9:16 (1080x1920) | master (invólucro ugc-selfie) — texto fora das faixas topo/rodapé |
| Feed Meta | 4:5 (1080x1350) | derivada do master |

**CLAIMS USADOS**: nenhum claim numérico (peça de curiosidade — especificidade qualitativa: hábito das 22h, cena, prop; a versão safe pareada é quem carrega o claim com fonte)
