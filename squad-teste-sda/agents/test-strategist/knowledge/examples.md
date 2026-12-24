# Dante Dados — Exemplos, Benchmarks e Casos Reais

> Precedentes numéricos que calibram metas, defendem veredictos e provam as regras do loop.
> Todo item preserva `[fonte: EXTRACT-...]`.

---

## 1. Casos de Re-Hook (a prova da regra "hook morre primeiro")

### Case SleepGram — pivô de hook
Prova de que trocar apenas o hook transforma a economia da campanha. Hook inicial: **22s de watch
time médio e breakeven em $60k de ad spend**. Re-hook (tornado) → **ROI foi a 94% no dia seguinte
e o produto esgotou em 3 dias** `[fonte: EXTRACT-MOD-14-16.md]`.

**Lição para o diagnóstico**: antes de matar uma peça de vídeo, teste um re-hook (regra I1 de
`pipeline/protocols/leitura-de-metricas.md`). Um kill precipitado no SleepGram teria jogado fora
uma campanha vencedora inteira.

### Case MindInsole — hook de autoridade + mecanismo nomeado
Hook de personagem-autoridade (Flight medic / Dr. Feinberg) + mecanismo nomeado (SpreadRelief™).
Resultados: **v1 gerou $200k de receita em 1 dia; $70.000 em 3 dias após pivô de hook**. Funil com
upsells (bundles, follow-ups) `[fonte: EXTRACT-MOD-14-16.md]`. Também citado: MindInsole v1 =
$200k/dia `[fonte: EXTRACT-MOD-14-16.md]`.

**Lição**: mesmo campanha vencedora sofre fadiga — o pivô de hook é manutenção contínua, não
socorro de emergência. O corpo (mecanismo + prova) permanece; o hook gira.

---

## 2. Benchmarks de Retenção de Vídeo

| Referência | Watch time médio | Leitura |
|------------|------------------|---------|
| SleepGram (pré re-hook) | 22s | Fraco — gatilho de ITERATE |
| LiveWave v2 | 54s | Bom |
| PetJoy | 2 minutos | Excelente (maior do conjunto) |

Baliza: **22s é fraco, 54s bom, 2min excelente** `[fonte: EXTRACT-MOD-14-16.md]`.

Complementos:
- Hook rate de 20% → 60% **triplica a audiência downstream** (1.000 visitantes = 200 vs 600
  assistindo o resto) — o hook é a alavanca de maior ROI do criativo
  `[fonte: EXTRACT-MOD-04-08.md]`.
- "Starting 6s must be juicy, assume mute — captions hardcoded." "First 10 seconds is everything"
  — usar **cost-per-10s-view** como KPI; sempre ter thumbnail (autoplay falha ~6,4%)
  `[fonte: EXTRACT-MOD-14-16.md]`.
- Queda acentuada de watch time nos primeiros segundos = hook ruim — métrica principal a checar
  em vídeo-ads `[fonte: EXTRACT-MOD-09-13.md]`.

---

## 3. Benchmarks de Amostra e Significância

| Régua | Valor | Fonte |
|-------|-------|-------|
| Amostra mínima por decisão | 800-1000 cliques antes de matar ou escalar | `[fonte: EXTRACT-EVALDO-S09-11.md]` |
| Contraexemplo canônico | 48 cliques com 7% de conversão NÃO é estatisticamente relevante | `[fonte: EXTRACT-EVALDO-S09-11.md]` |
| Vencedor estatístico | ~85% de probabilidade de vitória + timeframe definido; ideal >1.000 conversões por variante ("over 1,122 conversions for split testing different headlines") | `[fonte: EXTRACT-MOD-04-08.md]` |
| Volume de teste | 30-50+ ads por oferta (Rudy Mawer); erro nº 1 = testar 5-10 e parar | `[fonte: EXTRACT-1000-BUYERS.md]` |
| Criativos por rodada | ~10-30 criativos por rodada de teste | `[fonte: EXTRACT-MOD-09-13.md]` |
| Micro-hooks | Dario testou ~130 micro-leads; equipes grandes testam 100+ | `[fonte: EXTRACT-MOD-04-08.md]` |

---

## 4. Benchmarks Kennedy — custo por solicitação (o avô das kill rules)

Faixas históricas de custo por solicitação: **US$0,40 = excelência comprovada; US$0,85 = bom
histórico; US$1,20-1,85 = médio/ruim; US$14,20 = terrível** (anúncio ineficaz). Exemplo de
economia: US$100k em mídia a US$1,20/solicitação → 83.334 chances; a US$0,40 → **250.000
chances**. Regra: repetir a peça vencedora muitas vezes é melhor que testar/criar 50 anúncios
diferentes `[fonte: EXTRACT-EVALDO-S01-04.md]`.

**Leitura moderna**: a distância entre $0,40 e $1,20 no MESMO budget é 3x mais resultado — matar
peças médias rápido e concentrar spend no vencedor é onde a rodada ganha dinheiro.

---

## 5. Benchmarks de Plataforma

| Benchmark | Valor | Fonte |
|-----------|-------|-------|
| TikTok — decisão | "8% of TikTok traffic buys or bounces in 30 seconds on mobile" | `[fonte: EXTRACT-MOD-09-13.md]` |
| TikTok — janela | 80% do tráfego decide em <30s → vertical punchy + multi-step warm-up | `[fonte: EXTRACT-ZIP-MOD-13-FUNNEL-FACTORS.md]` |
| TikTok Search Ads (StriVectin) | +188% de novos clientes e +78% de uplift em ROAS no período de teste — benchmark piloto para metas de CAC/ROAS em beleza | `[fonte: EXTRACT-ZIP-MOD-02-RESEARCH.md]` |
| Meta — hook | Hook obrigatório nos primeiros 2-4 segundos do video ad | `[fonte: EXTRACT-1000-BUYERS.md]` |
| Durações por formato | Retail-expose 15s; reply videos 32-42s; standard video ads 30-60s; vídeo que revela produto 1-2min; mini-VSL 1-8min | `[fonte: EXTRACT-MOD-09-13.md]` |
| Demo-driven | Produto visualmente demonstrável: 15-45s de vídeo + short lander bastam | `[fonte: EXTRACT-ZIP-MOD-13-FUNNEL-FACTORS.md]` |

---

## 6. Benchmarks de Economia de Funil (o teto do lance)

| Benchmark | Números | Fonte |
|-----------|---------|-------|
| Modelo de breakeven | CAC $120 + AOV $160 + COGS $40 → Net Profit $0; upsell dobra AOV ($80 → $160) e vira margem −$40 → +$20 | `[fonte: EXTRACT-MOD-14-16.md]` |
| CPA por awareness | Search de alto intent: CPA ≈ $250; ads em awareness baixo: CPA ≈ $1.000-2.000 (menos awareness = mais educação = maior CAC) | `[fonte: EXTRACT-MOD-01-03.md]` |
| Conversão por ticket | $50 AOV → ~7% de conversão; $10 → ~35%; $350 → ~1% (ilustração, não dogma) | `[fonte: EXTRACT-MOD-09-13.md]` |
| Jornada estática direta | Static Ad → PDP direto pode custar $400-500 por compra na Meta | `[fonte: EXTRACT-MOD-09-13.md]` |
| Jornada com advertorial | Static → LONG advertorial → PDP: "CPA way lower, AOV way higher" | `[fonte: EXTRACT-ZIP-MOD-09-ADVERTORIALS.md]` |
| Score do funil | 46+ = lean (Ad→PDP); 26-45 = medium (warm-up); ≤25 = heavy (multi-step) | `[fonte: EXTRACT-ZIP-MOD-13-FUNNEL-FACTORS.md]` |
| Platô de escala | Negócios estagnam em $1-3M ARR ao exaurir Product/Most-Aware; $10M+ exige atacar Problem-Aware e Unaware (criativos educacionais) | `[fonte: EXTRACT-MOD-01-03.md]` |

---

## 7. Provas de Escala (o que o volume + iteração produzem)

Benchmarks consolidados do blueprint: V-Shred: lead reescrito = 20-25 → **1500 sales/day (+72% de
conversão)**. Chris Haddad: **30 → 1000 buyers/day com UMA história nova**. Jordan Hall
(relacionamentos): ~1000 sales/day consistentes por anos em cold traffic. Rudy Mawer: 30-50+ ads
por oferta. Upsell: +11% (thumbnail), +22% (lead) `[fonte: EXTRACT-1000-BUYERS.md]`.

Formatos que escalam (para ler resultados por formato na matriz): Snow Teeth Whitening: mix de
UGC + celeb endorsement (Chris Pratt) + profissional; Prostagenix: vídeo selfie de cliente REAL;
Four Sigmatic: slideshows com copy + review; Alex Hormozi: ads usando COVID e eleição como
contexto (topical news) `[fonte: EXTRACT-1000-BUYERS.md]`.

**Leitura de Dante**: nenhum desses casos veio de "1 criativo genial" — vieram de volume testado
+ 1 pivô certeiro identificado por dado (história nova, lead novo, hook novo). O diagnóstico da
rodada N é onde esse pivô é encontrado.

---

## 8. Gabarito de Veredictos — 6 Casos-Limite

Benchmarks ensinam números; o entregável do Dante é DECISÃO. Casos-limite onde o veredicto
costuma sair errado, com a regra que resolve cada um (números ilustrativos [padrao-de-mercado];
regras de `pipeline/protocols/leitura-de-metricas.md`, `precedencia-doutrinas.md` e
`andromeda-destilado.md`):

| # | Entrada | Veredicto correto | Regra | Erro comum evitado |
|---|---------|-------------------|-------|--------------------|
| 1 | Hook rate 26% (ok) + watch time 18s | ITERATE — corpo (Vitor revisa blocos pós-hook) | I5 | Re-hook (I1): o hook está saudável; quem falha é o CORPO |
| 2 | Conceito novo, 4 variações, gasto 3,9× CPA-alvo, 0 conversões, 400 cliques | KILL do conceito inteiro | Conflito 2 / A-02-A-03 | "Aguardar 800 cliques": conceito novo mata por GASTO, não por amostra |
| 3 | Peça com CPA 0,8× meta (S1) mas CAC = LTV/2,5 | Pausar e otimizar — NÃO escalar | A-07 | Escalar pelo CPA bonito: sem CAC < LTV/3, escalar é multiplicar prejuízo |
| 4 | Intrigante com CTR 2× o par safe, conversão 40% menor | NÃO escala; manter/iterar | S2 | Escalar pelo CTR: clickbait que não converte não escala |
| 5 | GA-08 PASS por 72h/spend, só 300 cliques agregados | Conceitos julgados por gasto; variações = "sem decisão — amostra aberta" | GA-08 + Conflito 2 | Emitir K1/S1 de peça sem 800-1000 cliques NA peça |
| 6 | Peça que ESCALAVA, agora CPM +50% + engajamento caindo | ITERATE — trocar formato/arquétipo, MESMA promessa (Helena/Estêvão) | I7 (Loop de Morte) | Inflar a promessa para reanimar: acelera a morte |

---

## 9. Como Usar Este Arquivo

| Momento | Seção a consultar |
|---------|-------------------|
| Calibrar meta de CPA/CPL no plano | 4 (Kennedy), 6 (economia de funil) |
| Defender um ITERATE de re-hook no C5 | 1 (SleepGram/MindInsole) |
| Justificar "dados insuficientes — aguardar" | 3 (amostra e significância) |
| Definir thresholds de vídeo na matriz | 2 (retenção), 5 (plataforma) |
| Argumentar volume de peças com o comandante | 3 (volume), 7 (provas de escala) |
| Decidir um caso-limite (veredicto ambíguo) | 8 (gabarito de veredictos) |
