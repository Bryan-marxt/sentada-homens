---
task: "Vídeo-Ad Modular 1-4 min (corpo fixo × N hooks)"
order: 4
input: |
 - blueprints-arquitetura: output/fundacao/blueprints-arquitetura.md (esqueleto beat-a-beat do Estêvão por peça-mãe — quando existe, é o ponto de partida do corpo fixo)
 - hook-bank: output/hook-bank.md (hooks aprovados no C3, com números e categorias)
 - brief-de-criativos: output/fundacao/brief-de-criativos.md (ângulos, nº de corpos e hooks da matriz, FORMATO-alvo por peça)
 - avatar-verbatim: output/fundacao/avatar-verbatim.md (linguagem + mecanismo na voz do avatar)
 - destino-do-clique: output/fundacao/destino-do-clique.md (mecanismo/promessa do destino + modo de CTA)
 - voz-do-expert: output/fundacao/voz-do-expert.md (CONDICIONAL — se expert grava)
 - templates: core/templates/squad/short-form-vsl-generator.md (1-4 min) e core/templates/squad/short-vsl-3-7min-generator.md (3-7 min)
output: |
 - Seção "VÍDEO-ADS MODULARES" em output/rodada-NN/scripts-video.md — 1 corpo fixo por conceito + N versões de hook (1 corpo × 5 hooks = 5 anúncios)
---

# Vídeo-Ad Modular 1-4 min (corpo fixo × N hooks)

Produz o formato de maior alavancagem do lote: **um corpo educacional FIXO + N hooks intercambiáveis = N anúncios testáveis** `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`. Cada hook novo muda APENAS as 2 primeiras seções — ~1/3 do script é novo por variação `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`. Escrever 1 corpo forte e trocar hooks é 3x mais barato que escrever 5 corpos.

Cobre também o **Slideshow (SLS)**: mesmo corpo modular executado como 2-3 min de copy + imagens + música, com script escrito pelo copywriter (não pelo video team) `[fonte: EXTRACT-1000-BUYERS.md]`.

## Processo

### Passo 0: Ancorar no blueprint do Estêvão (quando existe)
Se `output/fundacao/blueprints-arquitetura.md` existe, o corpo fixo NÃO é montado do zero — ele PREENCHE a peça-mãe correspondente (ângulo × arquétipo × formato):
1. Localizar a peça-mãe do ângulo/formato que este corpo atende.
2. Ler a **Sequência de Beats** (nº | beat da fonte + id | função | skin) — cada beat vira uma seção cronometrada do corpo, na MESMA ordem, com a MESMA função. Traduzir cada beat em vídeo + fala + texto on-screen usando a taxonomia de `pipeline/data/estruturas-invisiveis.yaml`.
3. O beat marcado como **SLOT DE HOOK** é o que se multiplica no Passo 4 (fica variável); os demais beats formam o corpo fixo.
4. Verificar os **4 INVARIANTES** do blueprint (hook contrarian / invalidação de soluções / mecanismo nomeado MUP-MSOL / prova+inimigo+escassez): preservar todos. Remover ou reordenar qualquer beat exige motivo declarado, senão dispara flag "risco de virar ❌" (GA-09) `[fonte: pipeline/data/arquiteturas-validadas.md §SÍNTESE]`.
5. Declarar o **FORMATO-alvo** da peça-mãe e herdar suas `convencoes_de_producao` de `pipeline/data/formatos-criativos.yaml` (ex: Podcast = diálogo de reação na coluna Áudio/Fala; Cinematográfico = narração em off sobre b-roll; Tela Branca = passos sobre fundo neutro). Se o formato-alvo for **Reaction Ads**, usar a task `tasks/reaction-ads.md` em vez desta.

**Com blueprint:** pular APENAS o Passo 2 (a estrutura do corpo vem da sequência de beats da peça-mãe); os Passos 1 (modo de CTA), 3 (escrita do corpo fixo, agora beat-a-beat), 4 (multiplicação de hooks no SLOT) e 5 (shot list) valem SEMPRE. **Sem blueprint (fallback):** Passos 1-5 completos, montando a estrutura do Passo 2 pelos frameworks de `knowledge/frameworks.md`.

### Passo 1: Definir o modo de CTA (decisão que muda o script inteiro)
```
destino-do-clique.md diz que o destino é...
 VSL/advertorial (tease) → NÃO revelar o produto no ad.
   Tease de breakthrough/solução/ritual; CTA "assiste a apresentação"
   [fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]
 Checkout/PDP (direto)   → pode mencionar produto + desconto.
   CTA "clique e garanta o desconto"
   [fonte: EXTRACT-ZIP-MOD-06-VSL-CLAUDE-SETUP.md]
```

### Passo 2: Escolher a estrutura do corpo (por duração da matriz)
| Duração no brief | Estrutura | Referência |
|------------------|-----------|-----------|
| ~2 min | Ultra-curta 4 seções (Hook 0:00-0:20 → Agitation 0:20-0:45 → Solution 0:45-1:15 → CTA 1:15-2:00) | `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]` |
| 1:30-2:00 | Template F: Hook 5-10s → Micro diagnosis 10-15s → Authority 5-10s → Proof 15-25s → Tease 10-15s → Scarcity/CTA 10-15s → Close 5-10s | `[fonte: EXTRACT-MOD-04-08.md]` |
| 2-3 min (funil 2 passos) | 3-Min Video Ad 5 blocos: HOOK 0:00-0:15 → PROBLEM AGITATION 0:15-1:00 → REVELATION 1:00-2:00 → PROOF 2:00-2:30 → CTA 2:30-3:00 | `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]` |
| 1-4 min genérico | Framework 7 (5 blocos) via `core/templates/squad/short-form-vsl-generator.md` | `[fonte: EXTRACT-ZIP-MOD-06-VSL-CLAUDE-SETUP.md]` |
| 3-7 min in-feed Meta | Framework 6 (7 elementos) via `core/templates/squad/short-vsl-3-7min-generator.md` | `[fonte: EXTRACT-ZIP-MOD-06-VSL-CLAUDE-SETUP.md]` |

### Passo 3: Escrever o CORPO FIXO (uma vez, bem escrito)
Seções fixas do corpo (padrão 3 min) `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`:
- **REVELATION/EDUCATION (1:00-2:00):** mecanismo único do problema + analogia simples (chave/fechadura/porta) + elemento de curiosidade que NÃO revela o produto (modo tease). O mecanismo é o MESMO do destino (GA-06).
- **PROOF (2:00-2:30):** 3 testimonials rápidos com números + credenciais — usar SOMENTE provas reais do briefing/recon, cada claim com fonte (GA-05).
- **CTA (2:30-3:00):** modo do Passo 1; no tease, 3-4 bullets do que vão aprender + urgência.
- Ritmo hook-heavy: mesmo no corpo, distribuir curiosity driven statements — hooks fragmentados, "primeira metade de um puzzle" `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`.
- Pattern interrupts visuais na shot list: 3-4 settings, split-screen, props físicos, countdown timers, jump-cuts `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`.

### Passo 4: Plugar os hooks do bank (a multiplicação)
Para cada hook selecionado (favoritos do C3, ≥3 por corpo — GA-03; ideal 5: **1 corpo × 5 hooks = 5 anúncios**):
1. Copiar o hook do `output/hook-bank.md` com seu número H{NN} — nunca inventar hook fora do bank; variação nova = registrar no bank antes.
2. Escrever o bloco **HOOK (0:00-0:15)**: o hook do bank vira a primeira fala + pattern interrupt visual (opções de abertura: Nope Sequence — nega 3 crenças e revela a verdade `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]` — ou credibility teaser `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`).
3. Escrever a **PROBLEM AGITATION (0:15-1:00) específica ao hook**: revelar o perigo escondido DAQUELE hook, escalar consequências, conectar com a experiência diária `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`.
4. A partir de 1:00, o script emenda no corpo fixo SEM alteração.
5. Diversificar ângulos entre hooks (modelo Blood Sugar: hábito diário / mito popular / toxina ambiental `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`).

### Passo 5: Shot list completa + variante Slideshow
- Shot list do corpo fixo (1x) + shot list dos blocos variáveis (1 por hook), sempre tempo | vídeo | áudio/fala | texto on-screen.
- Primeiros 6s no mute; captions hardcoded em 100% do vídeo `[fonte: EXTRACT-MOD-14-16.md]`.
- **Variante SLS:** mesma estrutura, mas a coluna "Vídeo" vira sequência de imagens/cards + indicação de música; texto on-screen carrega a copy integral (slideshow = copy + imagens + música, 2-3 min `[fonte: EXTRACT-1000-BUYERS.md]`). Usar o prompt de b-roll ("5 image suggestions and timestamps") de knowledge/prompts.md §5.
- Specs por placement: `pipeline/data/formatos-plataforma.yaml`.

## Formato de Output (por conceito)

```markdown
### CORPO [C{n}] — {conceito/mecanismo} ({duração alvo})
- **Peça-mãe / arquétipo:** {peça-mãe do blueprint — ângulo × Arq.N × formato | "sem blueprint (fallback)"}
- **Formato-alvo:** {formato de formatos-criativos.yaml} | **Estrutura:** {beats do blueprint | 3-Min 5 blocos | Template F | Framework 6 | Framework 7 | ultra-curta 2min}
- **Modo de CTA:** {tease | direto} | **Plataforma/placement:** {...}
- **Mecanismo (igual ao destino):** {...} | **Provas usadas (com fonte):** {...}
- **4 invariantes preservados:** {✅ / flag "risco de virar ❌" — motivo} (GA-09)

**SHOT LIST DO CORPO FIXO (1:00 em diante):**
| Tempo | Vídeo | Áudio/Fala | Texto on-screen |
|-------|-------|------------|-----------------|
| 1:00-2:00 | ... | ... | ... |

**VERSÕES (1 por hook — cada uma é um anúncio completo):**

#### [R{rodada}-{angulo}-VAD-{hook}] — hook H{NN} ({ângulo do hook})
- **Par:** {safe | intrigante} de [ID]
| Tempo | Vídeo | Áudio/Fala | Texto on-screen |
|-------|-------|------------|-----------------|
| 0:00-0:15 | ... | Hook H{NN}: "..." | ... |
| 0:15-1:00 | ... | Agitation específica | ... |
| 1:00+ | → CORPO FIXO C{n} | → | → |
```

(Slideshow: mesmo formato com código `SLS` no ID e coluna Vídeo descrevendo imagens/cards + música.)

## Quality Checklist

- [ ] Quando o blueprint existe: corpo fixo segue a sequência de beats da peça-mãe, na ordem, com os 4 invariantes preservados (GA-09) `[fonte: pipeline/data/arquiteturas-validadas.md §SÍNTESE]`
- [ ] Formato-alvo declarado e convenções de produção herdadas de `pipeline/data/formatos-criativos.yaml`
- [ ] Modo de CTA (tease/direto) definido a partir de destino-do-clique.md — no tease, produto NÃO aparece (GA-06)
- [ ] Corpo fixo escrito 1x; versões alteram SOMENTE Hook + Agitation `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`
- [ ] ≥3 hooks por corpo (ideal 5), todos com H{NN} do bank (GA-03)
- [ ] Ângulos dos hooks diversificados (não 3 hooks do mesmo tipo psicológico)
- [ ] Mecanismo do corpo = mecanismo do destino (GA-06); claims com fonte (GA-05)
- [ ] Hook de cada versão nos primeiros 2-4s + pattern interrupt visual `[fonte: EXTRACT-1000-BUYERS.md]`
- [ ] Timestamps exatos em todos os blocos; duração total dentro da faixa da matriz
- [ ] Primeiros 6s funcionam no mute; captions hardcoded `[fonte: EXTRACT-MOD-14-16.md]`
- [ ] Cada versão intrigante pareada com safe (GA-03)
- [ ] IDs no padrão R{rodada}-{angulo}-VAD-{hook} (ou SLS) (GA-07)
- [ ] Zero termos da anti-ia-blacklist (GA-04)
