# Template — Vídeo-Ad Modular 1-4 min: corpo fixo × N hooks (formato `VAD`)

> **Fontes:** `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]` · `[fonte: EXTRACT-ZIP-MOD-06-VSL-CLAUDE-SETUP.md]` · `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`
> **Usado por:** Vitor Vídeo 🎬 (video-scripter) — task `agents/video-scripter/tasks/video-ad-modular.md`, step-07-scripts-video
> **Output:** seção "VÍDEO-ADS MODULARES" de `output/rodada-NN/scripts-video.md`
> **ID da peça:** `R{rodada}-{angulo}-VAD-{hook}` — cada versão de hook é UM anúncio com ID próprio (`pipeline/protocols/nomenclatura.md`)
> **Templates irmãos:** `core/templates/squad/short-form-vsl-generator.md` (setup 1-4 min) e `core/templates/squad/short-vsl-3-7min-generator.md` (setup 3-7 min in-feed)

---

## Para que serve

Produzir o formato de maior alavancagem do lote: **Modular VSL Architecture — Same Body, Different Hooks**. As 2 primeiras seções do vídeo são VARIÁVEIS por versão; as 3 últimas são FIXAS e reutilizadas. **Uma engine educacional fixa + N hooks = N anúncios testáveis** `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`.

Cada hook novo muda APENAS Hook (0:00-0:15) e Problem Agitation (0:15-1:00) — ~1/3 do script é novo por variação `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`. Escrever 1 corpo forte e trocar hooks é muito mais barato que escrever N corpos.

## Quando usar

| Dimensão | Indicação |
|----------|-----------|
| **Formato** | Vídeo 1-4 min (padrão canônico: 2-3 min em 5 seções `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`); variante 3-7 min in-feed via template irmão |
| **Awareness** | Problem Aware / Solution Aware — o corpo educa sobre o mecanismo. Quanto MENOR o awareness, MAIOR o tempo/educação `[fonte: EXTRACT-MOD-01-03.md]` |
| **Plataforma** | Meta in-feed em primeiro lugar; YouTube. Specs em `pipeline/data/formatos-plataforma.yaml` |
| **Funil** | Funil de 2 passos: o CTA é assistir a apresentação completa — a peça NÃO revela o produto `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`. Em destino direto, ver modo direto abaixo |

**Quando NÃO usar:** retargeting de objeção (usar `reply-video-template.md`); peça de 15s de comparação de varejo (usar `retail-expose-template.md`); quando não existe mecanismo único caracterizado no destino (GA-01 primeiro).

---

## PARTE 1 — O CORPO FIXO (escrever UMA vez, bem escrito)

Estrutura canônica do 3-Min Video Ad para funil de 2 passos (5 blocos) `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`:

| Bloco | Tempo | Status | O que escrever |
|-------|-------|--------|----------------|
| HOOK | 0:00-0:15 | **VARIÁVEL** | slot de hook — ver Parte 2 |
| PROBLEM AGITATION | 0:15-1:00 | **VARIÁVEL** | slot específico ao hook — ver Parte 2 |
| REVELATION/EDUCATION | 1:00-2:00 | **FIXO** | `{MECANISMO_UNICO_DO_PROBLEMA}` + `{ANALOGIA_SIMPLES — chave/fechadura/porta}` + `{TEASER_DA_DISCOVERY_STORY}` + `{ELEMENTO_DE_CURIOSIDADE_QUE_NAO_REVELA_O_PRODUTO}` |
| PROOF/SOCIAL PROOF | 2:00-2:30 | **FIXO** | `{3_TESTIMONIALS_RAPIDOS_COM_NUMEROS}` + `{CREDENCIAIS_DO_EXPERT}` + `{TEASER_DE_HISTORIA_EMOCIONAL}` |
| CALL TO ACTION | 2:30-3:00 | **FIXO** | `{TEASER_DA_APRESENTACAO_GRATUITA}` + `{3_4_BULLETS_DO_QUE_VAO_APRENDER}` + `{URGENCIA — limited spots/limited time}` + "click below" |

Regras do corpo:
- O mecanismo do bloco REVELATION é o MESMO de `output/fundacao/destino-do-clique.md` (GA-06).
- Provas do bloco PROOF: somente provas reais do recon, cada claim com fonte (GA-05).
- Mesmo no corpo, distribuir curiosity driven statements — hooks fragmentados, "primeira metade de um puzzle" `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`. Ver `core/templates/squad/adhd-hook-framework.md`.
- Shot list do corpo com pattern interrupts visuais: 3-4 settings, split-screen, props físicos, countdown timers, jump-cuts `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`.
- **Modo de CTA:** tease (destino VSL/advertorial — NÃO revelar produto) ou direto (destino checkout/PDP — produto + desconto, "Click below to get discount") `[fonte: EXTRACT-ZIP-MOD-06-VSL-CLAUDE-SETUP.md]`.

## PARTE 2 — OS SLOTS DE HOOK (escrever N vezes, 1 por versão)

Para CADA hook selecionado do `output/hook-bank.md` (mínimo 3 por corpo — GA-03; nunca lançar com um único hook `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`):

```
VERSÃO {V_N} — hook H{NN} ({CATEGORIA_DO_HOOK} / {ANGULO})

0:00-0:15  HOOK (variável)
  {HOOK_H_NN_VIRA_A_PRIMEIRA_FALA}
  + {PATTERN_INTERRUPT_VISUAL}
  Opções de abertura: Nope Sequence (core/templates/squad/nope-sequence.md)
  OU credibility teaser [fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]

0:15-1:00  PROBLEM AGITATION (variável, específica AO hook)
  {REVELAR_O_PERIGO_ESCONDIDO_DESTE_HOOK}
  {ESCALAR_CONSEQUENCIAS}
  {CONECTAR_COM_A_EXPERIENCIA_DIARIA_DO_AVATAR}
  [fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]

1:00 →     EMENDA NO CORPO FIXO (sem nenhuma alteração)
```

## PARTE 3 — Instruções de montagem (1 corpo × N hooks)

1. **Escrever o corpo fixo primeiro** (blocos 1:00-3:00) e travá-lo. Ele não muda entre versões.
2. **Selecionar N hooks do bank** (favoritos do C3; ≥3, ideal 5 → 1 corpo × 5 hooks = 5 anúncios). Hook sem número H{NN} não entra; variação nova nasce no bank antes.
3. **Diversificar ângulos entre os hooks** — modelo Blood Sugar: hábito diário / mito popular / toxina ambiental `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`.
4. **Escrever o par HOOK + PROBLEM AGITATION de cada versão.** A agitação é do hook, não genérica: o perigo escondido revelado é o DAQUELE hook.
5. **Emendar no corpo em 1:00.** Verificar a costura: a última frase da agitação deve pedir a revelação do mecanismo.
6. **Gerar 1 ID por versão** (`R{rodada}-{angulo}-VAD-{hook}`) — cada versão é um anúncio completo na matriz do Dante.
7. **Shot list:** 1 shot list do corpo fixo (reutilizada) + 1 shot list por slot variável. Sempre tempo | vídeo | áudio/fala | texto on-screen; primeiros 6s no mute `[fonte: EXTRACT-MOD-14-16.md]`.
8. **Parear** cada versão intrigante com uma versão safe no lote (GA-03).
9. **Variante Slideshow (`SLS`):** mesma estrutura, coluna "Vídeo" vira sequência de imagens/cards + música; 2-3 min, copy + imagens + música, script escrito pelo COPYWRITER `[fonte: EXTRACT-1000-BUYERS.md]`.

Nota de escala: múltiplos "Part I" (hook + agitação) podem alimentar o mesmo "Part II" (corpo) — é o mesmo princípio do ADHD Super-Hook `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`.

---

## Exemplo preenchido (real — case Blood Sugar)

**Corpo fixo** `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`:

| Bloco | Tempo | Conteúdo real |
|-------|-------|---------------|
| REVELATION/EDUCATION | 1:00-2:00 | Mecanismo único + "Himalayan rice hack". Mecanismo: "Cellular Glucose Transport Breakdown" — transportadores GLUT4 ("portas microscópicas" das células) danificados; analogia insulina = chave, receptores = fechadura, GLUT4 = porta — a porta está quebrada, por isso remédios que mexem na chave não resolvem `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]` |
| PROOF | 2:00-2:30 | Margaret S., 58: A1C de 8.4 → 6.2 em 3 meses; Robert T., 62: glicose em jejum de 180s → abaixo de 110; Linda M., 54: -28 lbs `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]` |
| CTA | 2:30-3:00 | Free presentation (teaser da apresentação gratuita) `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]` |

**3 versões de hook sobre esse MESMO corpo** `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`:

| Versão | Hook real | Ângulo |
|--------|-----------|--------|
| V1 (Coffee) | "Stop drinking coffee until you see what it's really doing to your blood sugar..." | Hábito diário inesperado |
| V2 (Skip Breakfast) | "Here's what happens to your blood sugar when you skip breakfast..." | Mito do jejum intermitente |
| V3 (Laundry Detergent) | "The shocking connection between your laundry detergent and insulin resistance." | Toxina ambiental |

Resultado: 1 corpo × 3 hooks = 3 anúncios de ~3 min testáveis, com apenas ~1/3 de script novo por versão.

## Erros comuns

1. **Reescrever o corpo a cada versão** — mata a economia do formato; o corpo é FIXO `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`.
2. **Problem Agitation genérica** — a agitação é específica AO hook `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`; se serve para qualquer hook, não serve para nenhum.
3. **Revelar o produto em modo tease** — o CTA é assistir a apresentação; a revelação acontece no destino `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`.
4. **Hooks do mesmo ângulo** — 3 hooks de "hábito diário" não testam nada; diversificar (hábito/mito/toxina) `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`.
5. **Costura dura em 1:00** — se a emenda entre agitação e revelação range, o watch time cai exatamente ali.
6. **Menos de 3 hooks por corpo** — viola GA-03 e a regra "nunca lançar com um único hook" `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`.
7. **Testimonials inventados no bloco PROOF** — só provas reais com fonte (GA-05); os nomes do exemplo acima pertencem ao case original, não ao seu produto.

## Checklist antes de entregar

- [ ] Corpo fixo travado: REVELATION + PROOF + CTA idênticos em todas as versões
- [ ] Mecanismo do corpo = mecanismo do destino (GA-06)
- [ ] ≥3 versões de hook por corpo, ângulos diversificados (GA-03)
- [ ] Todo hook com número H{NN} do `output/hook-bank.md`
- [ ] Agitação específica ao hook em cada versão `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`
- [ ] Modo de CTA correto (tease vs direto) conforme destino-do-clique.md
- [ ] Shot list do corpo + shot list por versão (tempo | vídeo | áudio/fala | texto on-screen)
- [ ] Primeiros 6s de cada versão funcionam no mute `[fonte: EXTRACT-MOD-14-16.md]`
- [ ] Par safe/intrigante no lote (GA-03)
- [ ] 1 ID por versão: `R{rodada}-{angulo}-VAD-{hook}` (GA-07)
