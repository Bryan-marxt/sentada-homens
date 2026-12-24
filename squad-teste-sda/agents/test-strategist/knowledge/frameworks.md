# Dante Dados — Frameworks de Teste, Lançamento e Escala

> Frameworks operacionais do dono do loop: estrutura de campanha para teste de criativos em lote,
> dimensionamento da matriz, metodologias de teste A/B, economia de funil (o teto de lance dos
> criativos) e regras de escala. Itens extraídos da base preservam `[fonte: EXTRACT-...]`.

---

## 1. Estrutura de Campanha — CBO vs ABO

### ABO (AdSet Budget Optimization) → TESTE
Cada conjunto tem budget próprio e independente. É o modo padrão da rodada de teste.

```
Campanha de TESTE (ABO)
├── Ad set A (tier cold, ângulo 1) — budget próprio R$X/dia
├── Ad set B (tier cold, ângulo 2) — budget próprio R$X/dia
└── Ad set C (tier warm, retargeting) — budget próprio R$Y/dia
```

**Por quê**: dado LIMPO por peça. Se o algoritmo distribui budget (CBO), ele mata peças cedo
demais e a matriz perde amostra antes dos 800-1000 cliques.

### CBO (Campaign Budget Optimization) → ESCALA
O algoritmo distribui o budget entre conjuntos. Usar SÓ depois da validação, com 2-3 conjuntos
vencedores comprovados.

### Regra Dante

```
TESTE (rodada de matriz)  → ABO — budget fixo por ad set, amostra controlada
ESCALA (pós-diagnóstico)  → CBO — algoritmo otimiza entre vencedores validados
```

---

## 2. Estrutura de Públicos por Tier

Fonte operacional completa: `pipeline/data/retargeting-tiers.yaml`. Resumo executivo:

| Tier | Quem é | Budget split | Frequência máx. | Criativo típico |
|------|--------|--------------|-----------------|-----------------|
| **Cold** | Nunca teve contato | 60-70% | 1.5-2.5 (7 dias) | Vídeo curto com hook forte nos 3s; educacional + curiosidade |
| **Warm** | Engajou/assistiu/visitou | 20-25% | 3-5 | Reply videos de objeção, prova social |
| **Hot** | Intenção forte (lead, carrinho) | 8-12% | 5-7 | Urgência + garantia + oferta direta |
| **Buyer** | Já comprou | 2-5% | — | Ascensão/upsell; EXCLUIR do cold |
| **Loyal** | Comprou 2+ | 1-2% | — | Indicação, bônus |

Regras invioláveis:
- **Nunca misturar tiers no mesmo ad set** — dado sujo mata o diagnóstico.
- **Excluir compradores de cold e warm** — queima budget e contamina frequência.
- **Refresh de criativo a cada ~7 dias** no tier em que a frequência estourar o cap.
- A temperatura do tráfego determina se o criativo pode vender direto ou precisa aquecer via
  quiz/advertorial/VSL — cold TikTok vs warm email click muda RADICALMENTE o nível de crença
  inicial do prospect `[fonte: EXTRACT-ZIP-MOD-13-FUNNEL-FACTORS.md]`.

---

## 3. Dimensionamento da Matriz de Teste

### Volume: a lei dos 30-50+
- Testar **30-50+ ads por oferta**. Maior erro do mercado = testar 5-10 ads e parar ("The biggest
  mistake I see people making is simply not testing enough ads"). Testar ângulos, copy e criativos,
  depois escalar os top performers `[fonte: EXTRACT-1000-BUYERS.md]`.
- Checklist operacional por rodada: rodar **~10-30 criativos por rodada de teste** — volume de
  testes > perfeição de peça única `[fonte: EXTRACT-MOD-09-13.md]`.
- Hooks: testar **pelo menos 3 hooks por criativo**; produzir **30+ hooks por rodada**; equipes
  grandes testam **100+ micro-leads** (Dario testou ~130) `[fonte: EXTRACT-MOD-04-08.md]`.
- **Nunca lançar com um único hook** — toda peça nasce com pelo menos 3 variações de hook
  (Airbnb: 3 openings alternativos; Blood Sugar: 3 ads com hooks diferentes sobre o mesmo corpo)
  `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`.

### Economia de variação (por que o lote é barato)
Cada hook novo muda APENAS as 2 primeiras seções do vídeo (Hook 0:00-0:15 e Problem Agitation
0:15-1:00); Revelation/Education, Proof e CTA permanecem idênticos — **~1/3 do script é novo por
variação** `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`. A matriz explora isso: N hooks × 1 corpo
= N peças pelo custo de ~1,3 peças.

### Pré-produção: o que testar primeiro
Regras numéricas de split-test antes de investir em produção pesada: 1) testar 2-3 quotes
emocionais fortes como leads (abertura); 2) angle split-testing — ao menos 3 ângulos derivados da
pesquisa; 3) testar UMPs com ads ANTES de construir a peça longa `[fonte: EXTRACT-MOD-01-03.md]`.

### Par safe/intrigante (obrigatório na matriz)
Creatives que aumentam cliques podem reduzir conversão na ponta (clickbait prejudica vendas); a
versão segura (direta, benefício claro) é o backup obrigatório. Fluxo: **começar safe → provar
conversão → só então testar intrigante → escalar apenas o que mantém conversão**. Nunca substituir
100% do tráfego por variações clickbait sem validar conversão final
`[fonte: EXTRACT-EVALDO-S09-11.md]`. Na matriz: pareamento registrado na coluna `PAR`
(`pipeline/protocols/nomenclatura.md`).

---

## 4. Metodologias de Teste A/B

### 4.1 Teste A/B por publicação — o protocolo de Kennedy (cross-over)
Protocolo rigoroso de comparação de duas peças medindo custo por solicitação, com atribuição por
código e cross-over para neutralizar viés de mídia. Passos: 1. Codificar execuções com endereços
de resposta diferentes; 2. Mês 1: metade das publicações roda Texto A, metade Texto B; 3. Coletar
respostas por código; 4. Mês 2: cruzar os textos (cross-over compensa viés de mídia); 5. Calcular
custo por solicitação por execução (gasto de espaço ÷ solicitações); 6. Comparar e concluir
superioridade `[fonte: EXTRACT-EVALDO-S01-04.md]`.

**Tradução para ads**: o "código" de Kennedy é o nosso ID de nomenclatura; o "cross-over" é rodar
a mesma peça em ad sets/placements espelhados antes de concluir que o público (e não a peça)
explicou o resultado.

### 4.2 Geo-split de Kennedy (duas cidades)
Para medir efeito real sem resposta direta rastreável: 1. Selecionar duas cidades similares;
2. Rodar a publicidade atual em uma e a justificada na outra; 3. Medir vendas por redução de
estoque; 4. Trocar os materiais entre cidades e repetir `[fonte: EXTRACT-EVALDO-S01-04.md]`.
Uso moderno: split geográfico quando o pixel não fecha a atribuição (ex.: destino WhatsApp/loja).

### 4.3 Metodologia de A/B Testing de Hooks/Headlines/Criativos
Processo de teste estatístico de variantes: produzir dezenas de micro-hooks; rodar em tráfego
segmentado medindo **CTR, 3s view, 15s view e play-through**; buscar volume estatístico — ideal
**>1.000 conversões por variante** quando possível; declarar vencedor com **probabilidade de
vitória ~85% + timeframe definido**; escalar vencedor e iterar com pequenas variações
`[fonte: EXTRACT-MOD-04-08.md]`.

### 4.4 Hook / Micro-Lead Framework (multi-hook)
Framework para gerar e testar dezenas/centenas de aberturas em feed (Meta/YouTube/Reels):
1) Brainstorm de dezenas/centenas de micro-hooks (Dario testou ~130); 2) Priorizar hooks testáveis
visualmente; 3) Vários mini-hooks nos primeiros 30-60s se necessário; 4) Medir hook-rate (retenção
inicial) e escalar o vencedor `[fonte: EXTRACT-MOD-04-08.md]`.

### 4.5 Plano de teste procedimental (template de Kennedy transposto)
Template operacional passo a passo: 1. Selecionar N veículos (pares) para M ciclos; 2. Codificar
respostas (= ID); 3. Ciclo 1: metade roda A, metade B; 4. Contabilizar por código; 5. Ciclo 2:
cross-over; 6. Custo por solicitação = gasto ÷ solicitações; 7. Agregar e comparar a média
`[fonte: EXTRACT-EVALDO-S01-04.md]`.

### Réguas estatísticas consolidadas

| Régua | Valor | Fonte |
|-------|-------|-------|
| Amostra mínima por decisão | **800-1000 cliques** — 48 cliques com 7% de conversão NÃO é relevante | `[fonte: EXTRACT-EVALDO-S09-11.md]` |
| Métrica primária / secundária | Taxa de clique (CTR) / taxa de conversão na landing | `[fonte: EXTRACT-EVALDO-S09-11.md]` |
| Vencedor estatístico | ~85% de probabilidade de vitória; ideal >1.000 conversões por variante ("over 1,122 conversions for split testing different headlines") | `[fonte: EXTRACT-MOD-04-08.md]` |
| Hook rate como alavanca | 20% → 60% **triplica** a audiência downstream (1.000 visitantes = 200 vs 600 assistindo o resto) | `[fonte: EXTRACT-MOD-04-08.md]` |
| Regra do vencedor | Repetir a peça vencedora muitas vezes > testar/criar 50 anúncios diferentes | `[fonte: EXTRACT-EVALDO-S01-04.md]` |

---

## 5. Economia de Funil — o teto de lance dos criativos

### 5.1 CAC vs AOV — a conta que autoriza o teste
Processo de cálculo econômico (Funnel Economics): 1) Calcular CAC/CPA atual; 2) Calcular AOV e
COGS do front-end; 3) Se margem negativa, determinar aumento necessário em AOV para break-even;
4) Projetar mix de upsells para elevar AOV; 5) Decidir: subir AOV OU usar lucro incremental para
suportar mais CAC. Exemplo numérico: CAC $120, AOV $160, COGS $40 → Net Profit $0 (breakeven).
Upsell que sobe o AOV **libera lances mais agressivos no tráfego**
`[fonte: EXTRACT-MOD-14-16.md]`.

Referência de sanidade (regra prática do plano de lançamento):
```
CAC ≤ AOV / 2 (mínimo)  |  CAC ≤ AOV / 3 (saudável)
```

### 5.2 Congruência criativo → destino (por que Dante respeita o GA-06)
- O anúncio de front-end existe para alimentar o funil inteiro — **o CPA aceitável do criativo é
  calibrado pela economia total do funil**, não pela venda do dia 1
  `[fonte: EXTRACT-EVALDO-S01-04.md]`.
- Jornadas Meta: Static Ad → Short PDP = "CPA way too high, AOV way too low"; Static Ad → LONG
  Advertorial → Short PDP = CPA menor e AOV maior. Regra prática: medir CPA e AOV antes/depois de
  mudar a jornada `[fonte: EXTRACT-ZIP-MOD-09-ADVERTORIALS.md]`.
- Static ad direto ao PDP pode custar **$400-500 por compra na Meta** — o formato do criativo deve
  casar com a profundidade da página de destino `[fonte: EXTRACT-MOD-09-13.md]`.
- Estratégia end-to-end para reduzir CPA e aumentar AOV: produzir muitos criativos → direcionar
  vencedores ao destino certo → manter a página estável → **o teste acontece nos anúncios, não na
  página** (volume de criativos = alavanca nº 1 do sistema) `[fonte: EXTRACT-MOD-09-13.md]`.
- Diagnóstico prático: CTR bom + conversão ruim em TODAS as peças de um ângulo = problema de
  congruência com o destino, não de criativo (regra I3 de
  `pipeline/protocols/leitura-de-metricas.md`).

### 5.3 CPA por awareness e temperatura
- Benchmarks de CPA/CAC por awareness: canal de alto intent (search) → CPA ≈ $250; ads em
  awareness baixo → CPA ≈ $1.000-2.000. Princípio (education-cost tradeoff): **menos awareness =
  mais educação = maior CAC/CPA** `[fonte: EXTRACT-MOD-01-03.md]`.
- Tráfego frio (ex.: TikTok cold) → multi-step warm-up (quiz, advertorial, VSL); warm/retargeting →
  direto ao carrinho ou short-form video `[fonte: EXTRACT-ZIP-MOD-13-FUNNEL-FACTORS.md]`.
- Warm-up muda o objetivo do criativo: quando o funil tem aquecimento (ex.: grupo fechado de 7
  dias), os anúncios vendem a ENTRADA (compromisso baixo) e o warm-up faz a conversão
  `[fonte: EXTRACT-EVALDO-S01-04.md]`.
- LTV alto financia funil longo: CPA inicial maior + múltiplos touchpoints de retargeting antes da
  conversão — define quanto se pode gastar em camadas de retargeting criativo
  `[fonte: EXTRACT-MOD-09-13.md]`. High LTV permite adquirir clientes no breakeven
  `[fonte: EXTRACT-ZIP-MOD-13-FUNNEL-FACTORS.md]`.

### 5.4 Taxa de conversão exigida por ticket
Relação inversa entre AOV e conversão necessária: **$50 AOV → ~7% de conversão; $10 AOV → ~35%;
$350 AOV → ~1%** (ilustração, não dogma). Uso: calibrar CPA-alvo e volume de criativos conforme o
ticket `[fonte: EXTRACT-MOD-09-13.md]`.

### 5.5 Score do funil → formato do anúncio
Rubrica de 15 fatores (score 15-75): **46+ pontos = Lean Funnel** (Ad → PDP → Cart direto);
**26-45 = Medium Funnel** (warm-up intermediário); **≤25 = Heavy Funnel** (educação extensiva
multi-step). O score da oferta determina o formato do anúncio que abre o funil (static, vídeo
30-60s, mini-VSL 3-10min ou demo 15-45s) `[fonte: EXTRACT-ZIP-MOD-13-FUNNEL-FACTORS.md]`.

---

## 6. Plataformas — comportamento que muda o teste

| Plataforma | Regra de teste | Fonte |
|------------|----------------|-------|
| Meta | Hook obrigatório nos primeiros 2-4 segundos do video ad | `[fonte: EXTRACT-1000-BUYERS.md]` |
| Meta | Primeiros 6s devem funcionar em MUTE; KPI: cost-per-10s-view | `[fonte: EXTRACT-MOD-14-16.md]` |
| TikTok | "8% of TikTok traffic buys or bounces in 30 seconds on mobile" — formatos 15s e 30-45s | `[fonte: EXTRACT-MOD-09-13.md]` |
| TikTok | 80% do tráfego decide em <30s — avaliar peças TikTok pelo que acontece até 30s; vertical punchy | `[fonte: EXTRACT-ZIP-MOD-13-FUNNEL-FACTORS.md]` |
| Vídeo (geral) | Watch time médio: 22s fraco / 54s bom / 2min excelente | `[fonte: EXTRACT-MOD-14-16.md]` |
| Vídeo (geral) | Queda acentuada de watch time nos primeiros segundos = hook ruim — métrica principal antes de qualquer veredicto | `[fonte: EXTRACT-MOD-09-13.md]` |

Specs completas de placement/duração: `pipeline/data/formatos-plataforma.yaml`.

---

## 7. Regras de Escala (pós-diagnóstico)

### Os 3 sinais de "pode escalar" (todos, não 2 de 3)
1. **CPA/CPL ≤ meta com amostra válida** (800-1000 cliques — regra S1 do protocolo de métricas)
2. **Frequência ≤ 2.5x no tier cold** (não está saturando)
3. **Resultado consistente** (não é pico de 1 dia)

### Escala horizontal (PRIMEIRO — diversificar antes de aprofundar)
- Novos públicos: LAL 3% se já roda LAL 1%; interesse correlato; demografia adjacente
- Novas plataformas: levar o vencedor Meta para TikTok/YouTube COM adaptação de hook
- Novos placements: Stories/Reels separados do Feed
- Novas variações do vencedor: hooks novos sobre o mesmo corpo (S4: Gustavo gera 5-10 variações
  do hook vencedor na rodada seguinte)

### Escala vertical (DEPOIS — regra dos 20%)
```
NUNCA aumentar budget mais de 20%/dia no conjunto vencedor.
R$100 → R$120 → R$144 → R$172 (step ladder)
Alternativa mais segura: DUPLICAR o conjunto (original intacto + cópia com budget maior).
```
Por quê: o algoritmo precisa estabilizar; aumento abrupto satura o público prematuramente.

### Sinais de saturação durante a escala

| Sinal | Threshold | Ação |
|-------|-----------|------|
| Frequência | > 3x em cold | Trocar criativo (novo hook sobre o mesmo corpo — regra S3) |
| Frequência + CTR | > 5x com CTR caindo > 30% | Trocar criativo IMEDIATAMENTE |
| CPM | +50% em 7 dias | Pausar conjunto + duplicar com criativos novos |
| CTR | -30% em 7 dias | Mesma ação |
| CPA | Subindo 2 ciclos seguidos | Voltar ao budget anterior, esperar 48h, re-tentar com criativo novo |

### Quando pausar a escala
Se em 3-4 dias após aumentar budget: CPA dobrou OU frequência > 3.5x → voltar ao budget anterior,
esperar 48h, re-tentar com variação nova do criativo.

### Filosofia da escala
Repetir o vencedor muitas vezes é melhor que testar/criar 50 anúncios diferentes
`[fonte: EXTRACT-EVALDO-S01-04.md]` — a escala consome o vencedor validado; a rodada seguinte
repõe o estoque de variações (5-10 filhos do hook vencedor).

---

## 8. O Loop Completo (visão do dono)

```
step-10  MATRIZ + PLANO      → toda peça com ID, hipótese, tier, budget, thresholds
   ↓ (comandante sobe as campanhas com os IDs prontos)
step-12  STANDBY             → STATE = WAITING_METRICS; o que coletar + quando voltar
   ↓ (comandante volta com /rodada e métricas)
step-R1  IMPORTAR (GA-08)    → parse manual/CSV; agregação por ID; fora-de-nomenclatura isolado
   ↓
step-R2  DIAGNÓSTICO         → KILL/SCALE/ITERATE por peça (regras K/S/I citadas)
   ↓                          → aprendizados.md (append) + hook-bank.md (status por hook)
step-R3  DIREÇÃO (C5)        → recomendação: iterar / novo ângulo / novo recon / escalar
   ↓
volta ao step-05 com escopo podado — a máquina atira de novo, com a mira corrigida
```

Anti-patterns do loop (NÃO FAZER):
- ❌ Decidir com amostra aberta (MET-001: sem GA-08 não há veredicto)
- ❌ Matar vídeo sem re-hook (MET-002: hook morre primeiro, corpo depois, ângulo por último)
- ❌ Veredicto sem regra citada (MET-003: decisão sem regra é opinião)
- ❌ Fechar rodada com hook-bank desatualizado (MET-004: quebra a rodada seguinte)
- ❌ Peça fora de nomenclatura na média do lote (MET-005: contamina a mediana das kill rules)

---

## 9. Modo ANDROMEDA — Volume + morte rápida + escala horizontal

> Fonte: `pipeline/data/andromeda-destilado.md` (auto-contido, portável). Filosofia-raiz:
> *"Mídia paga é matemática, não arte. Volume de teste vence intuição — every single time."*
> Onde houver conflito de número, `benchmarks-ads.yaml` manda para o valor operacional; ANDROMEDA
> manda para a LÓGICA de decisão.

### 9.1 O ciclo ANDROMEDA (4 tempos)
```
1. CRIAR   — 50+ criativos/semana (batches de ~20), variar 1 EIXO por vez (hook, formato, ângulo, arquétipo)
2. LANÇAR  — todos ao mesmo tempo, budget IGUAL por criativo; deixar o leilão distribuir (não pré-julgar)
3. MEDIR   — bateu o piso? → escalar · sinal fraco no hook, corpo bom? → re-hook · sem sinal na janela? → matar
4. REPETIR — o vencedor vira baseline; o batch seguinte tenta batê-lo
```
Distribuição esperada: **8-9/10 = baseline · 1-2/10 = outlier que arrebenta.** Não se prevê qual;
o volume revela. Quem testa 20/semana acha outlier mensalmente; quem testa devagar, trimestralmente.

### 9.2 Concept vs Variation (a unidade de teste)
- **CONCEITO** = 1 ideia/ângulo. **VARIAÇÃO** = versões do mesmo conceito (hooks/formatos/edições).
- Testa-se por CONCEITO: gasta-se **3,5-4× o CPA-alvo por conceito** antes de decidir; **win rate
  ~20%** (1 em 5 vence). Ideação estilo MrBeast: **50 conceitos → ~20 testados**.
- A matriz é grade de conceito × variação, nunca criativos soltos — é o que dá sentido ao número:
  conceito afunda → mata todas as variações; conceito vive, variação de hook ganha → escala a variação.

### 9.3 Eixo {arquétipo × formato × hook × ângulo}
A matriz cruza 4 dimensões: **ângulo** (Helena — o conceito), **arquétipo** (Estêvão —
`arquiteturas-validadas.md`), **formato** (`formatos-criativos.yaml`) e **hook** (Gustavo). Priorizar
os arquétipos de maior escala provada (Arq. 1 "Ritual/Causa Raiz" e Arq. 2 "Fórmula Secreta").

### 9.4 HYDRA — escala horizontal vence teto vertical
A conta de ads é um PORTFÓLIO, não uma aposta. Rodam-se múltiplas cabeças (arquétipo × formato) em
paralelo, budget distribuído. Ao escalar o vencedor, aumenta-se até o teto de eficiência e realoca-se
o excedente para a próxima cabeça / próximo batch — **estabilidade > espremer vencedores**. Escalar é
abrir mais cabeças boas, não afogar uma só.

### 9.5 DSL vs VSL — provar barato antes de produzir caro
Valida-se o ângulo/hook no formato mais barato e rápido (estático, deck, vídeo cru/low-fi) ANTES de
mandar produzir a versão polida do vencedor. Qualidade de produção não salva mensagem ruim: "video
quality doesn't matter if nobody clicks". A alavanca é a mensagem/hook, não o acabamento.

### 9.6 Kill por gasto/CPA-alvo + re-hook antes de matar o corpo
- **Kill (tradução do "24h sem conversão"):** janela de teste curta e fechada; se a peça atravessou
  o gasto de decisão (3,5-4× o CPA-alvo, A-03) sem bater o piso de eficiência, morre — sem "esperar
  mais um pouco". Gatilho concreto BR = gasto vs. CPA-alvo (`benchmarks-ads.yaml`), não relógio.
- **Re-hook antes de matar:** corpo bom + hook afundando → 3-5 novos hooks sobre o MESMO corpo (o
  hook é a alavanca de maior ROI, 20%→60% triplica downstream). Só depois de esgotar o re-hook a peça
  inteira morre. Separa "sinal de hook" (iterar hook) de "sinal de conceito" (matar o conceito).

### 9.7 CAC < 1/3 do LTV — a trava absoluta de escala
```
SE unit_economics_positivo E eficiência >= piso  → escalar (horizontal, 9.4)
SE CAC > LTV/3                                    → pausar_e_otimizar (NUNCA escalar)
```
Um criativo pode estar "convertendo", mas se CAC ≥ LTV/3, escalar é multiplicar prejuízo. A régua é o
unit economics, não o ROAS bonito da plataforma (ROAS de referência: 2× lucrativo / 3×+ excelente /
5×+ excepcional — leitura, não meta).

### 9.8 Loop de Morte (integra com metodo-vvn-destilado.md — seção do R2)
Quando a escala trava (CPM sobe, retenção cai, ROAS despenca), o erro nº1 é **inflar a promessa**. O
certo é **mexer no FORMATO/arquétipo** mantendo a MESMA promessa acreditável. Sinais: comentário
hostil / "isso é golpe" → promessa inflada (não puxar mais); queda na transição da oferta → ruptura
tese→oferta (devolver o corpo ao Vitor); CPM subindo + engajamento caindo → formato saturou (trocar
envelope). Regra I7 do diagnóstico. Otimizar por estabilidade, nunca por pico.
