# ANDROMEDA — Destilado de Mídia Paga para o Dante

> **O que é este ativo:** o modo de operação de mídia paga de um dos maiores compradores de tráfego de resposta direta do mundo — mais de US$ 8,3M documentados em ads, escalando de $198K/mês a $1,1M/mês em 6 meses em casos reais. Destilado para o **Dante Dados**: como TESTAR criativos em lote, quando MATAR, quando ESCALAR, e a matemática que governa cada decisão.
> **Como usar:** a lógica original nasceu em funis de voz/high-ticket (call funnels, VSL gated, closer humano). Aqui ela está **traduzida para anúncios de imagem/vídeo em lote** — o produto do squad é criativo de tráfego, não agendamento de call. O PRINCÍPIO é intocado; a APLICAÇÃO foi reancorada ao criativo.
> **Aviso de portabilidade:** este arquivo é auto-contido. Toda a essência foi COPIADA para dentro do squad — não depende de nenhum outro repositório em runtime.
> **Filosofia-raiz que governa tudo abaixo:** *"Mídia paga é matemática, não arte."* e *"Volume de teste vence intuição. Every. Single. Time."*

**Legenda de agentes do squad:**
- **Dante Dados** = matriz de teste, métricas, kill/scale/iterate, priorização (destinatário principal)
- **Helena Ângulo** = ângulos, big idea, awareness, dimensionamento da matriz
- **Gustavo Gancho** = hook bank
- **Vitor Vídeo** / **Sofia Estática** = produção de vídeo / imagem
- **Vera Veredito** = review
- **Rita Radar** = recon
- **Capitão** = orquestração

---

## PRINCÍPIO-MÃE (governa tudo abaixo)

### A-00 — Os números contam a história. Ouça-os. Sua intuição mente.

**Fiel à fonte:** *"Não é arte. Não é criatividade. É matemática. CAC, LTV, ROAS, hook rate, watch time — os números contam a história. Ouça."* E o corolário: *"Sua intuição mente. Os dados nunca mentem. Não existe bala de prata — é 50 boas decisões superando 10 ruins por ganhos marginais compostos."* A frase proibida do especialista é **"acho que esse criativo vai funcionar"** e **"meu feeling diz…"**. A decisão sobre um criativo NUNCA é estética; é a leitura fria de conversão vs. threshold.

**Como aplica no squad:** o Dante nunca decide manter/matar/escalar por opinião sobre a peça. Decide por número contra régua. Um criativo "lindo" com hook rate abaixo do piso morre igual a um feio. Um criativo "estranho" que converte escala. A matriz existe justamente para tirar a decisão da mão do gosto.

**Agente:** Dante Dados (é a raiz operacional dele) + herda para Vera (review por rubrica numérica, não por gosto) e Capitão (gates por métrica).

---

## FRAMEWORK 1 — ANDROMEDA ALGORITHM (o motor de teste em lote)

> **O ativo central deste arquivo.** É o algoritmo de descoberta de criativos vencedores por volume + morte rápida. Traduzido de "50+ criativos/semana num call funnel" para "50+ criativos/semana de imagem e vídeo de tráfego".

### A-01 — A mecânica ANDROMEDA em 4 tempos

**Fiel à fonte:** o especialista roda **100+ ads simultaneamente**, em **batches de ~20 criativos por semana** (a "velocity" ANDROMEDA), e deixa o algoritmo de leilão da plataforma otimizar entre eles. A distribuição real observada: **8-9 de cada 10 campanhas performam igual (o baseline), 1-2 de cada 10 são OUTLIERS que arrebentam.** Você não sabe QUAL será o outlier antes de rodar — por isso testa em volume. Quem testa 20/semana acha outliers **mensalmente**; quem testa devagar acha **trimestralmente**. Velocidade de iteração É a vantagem competitiva: *"delay custa 18 meses no que poderia levar 6."*

**A mecânica, tempo a tempo (traduzida para criativo de tráfego):**

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  ANDROMEDA ALGORITHM — CICLO SEMANAL (adaptado para image/video ads)        │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  1. CRIAR  (50+ criativos/semana — meta de VOLUME, não de perfeição)        │
│     ├── ~20 vídeos  → mesmos ângulos, HOOKS diferentes (eixo primário)      │
│     ├── ~20 imagens → ângulos/estáticos diferentes                          │
│     └── ~10 variações de formato (carrossel, vertical 15s, vertical 30-45s) │
│         REGRA: variar 1 eixo por vez para o teste ser lido (hook, ângulo,   │
│         formato, prova, oferta). Ver "Concept vs Variation" abaixo.         │
│                                                                             │
│  2. LANÇAR  (todos ao mesmo tempo, budget IGUAL por criativo)               │
│     └── deixar o leilão da plataforma distribuir; não pré-julgar vencedor   │
│                                                                             │
│  3. MEDIR  (janela de decisão curta — ler o número contra o piso)           │
│     ├── Converteu / bateu o piso de eficiência? → ESCALAR                   │
│     ├── Sinal fraco no HOOK mas corpo bom?      → ITERAR HOOK (não matar)    │
│     └── Sem conversão dentro da janela?         → MATAR                      │
│                                                                             │
│  4. REPETIR  (o vencedor vira baseline; o batch seguinte tenta batê-lo)     │
│                                                                             │
│  DISTRIBUIÇÃO ESPERADA: 8-9/10 = baseline · 1-2/10 = outlier que arrebenta  │
│  META: encontrar outliers MENSALMENTE (via 20/semana), não trimestralmente  │
└─────────────────────────────────────────────────────────────────────────────┘
```

**Agente:** Dante Dados (é o modo de teste/kill/scale dele) + Helena (dimensiona a matriz para atingir o volume) + Gustavo/Sofia/Vitor (abastecem o volume de peças).

### A-02 — MATAR em 24h sem conversão (o kill threshold)

**Fiel à fonte:** a regra de morte é dura e explícita — *"24h sem conversão = MATAR."* A lógica: em volume alto, esperar mais que a janela para um criativo "provar-se" é queimar budget que deveria estar no próximo batch. O especialista NUNCA espera mais que o threshold para matar; *"vamos esperar mais um pouco"* é frase proibida.

```
DECISÃO: MATAR OU MANTER CRIATIVO?
  SE horas_sem_conversao >= janela_de_kill        → matar_criativo()
  SE conversao == true                            → escalar_budget()
  SE sinal_fraco_no_hook E corpo/watch_time_bom   → iterar_hook (uma tentativa)
  SENÃO                                            → manter_e_monitorar (dentro da janela)
```

> **Calibração para o squad — importante:** "24h" é o número da fonte para um funil de call de high-ticket com muito volume/budget. Em criativo de tráfego BR, o Dante **não decide morte por tempo cru, mas por gasto vs. CPA-teto** (ver A-06). A tradução operacional do "24h" é: **cada criativo tem uma janela de teste fechada e curta; se atravessou o gasto de decisão sem bater o piso de eficiência, morre — sem 'esperar mais um pouco'.** O espírito da regra (janela curta, morte sem dó) prevalece; o gatilho concreto é gasto/CPA, não relógio. Ver benchmarks-ads.yaml para os thresholds numéricos vigentes.

**Refinamento crítico — ITERAR O HOOK antes de matar o corpo:** um caso real da própria escola mostra que trocar **APENAS o hook** de um criativo levou o watch time de 22s para muito mais e o ROI a 94% no dia seguinte, com o produto esgotando em 3 dias. Lição: se o corpo do vídeo/estático é bom mas o **hook** está afundando (queda acentuada de watch time nos primeiros segundos, ou hook rate baixo), a jogada não é matar a peça inteira — é **re-hook**: gerar 3-5 novos hooks para o mesmo corpo e re-testar. O hook é a alavanca de maior ROI do criativo (hook rate 20%→60% TRIPLICA a audiência downstream). Só depois de esgotar o re-hook a peça inteira morre.

**Agente:** Dante Dados (kill por gasto/CPA-teto; roteia "re-hook" para Gustavo antes de matar) + Gustavo (recebe pedido de re-hook do vencedor-de-corpo).

### A-03 — Concept vs Variation (a unidade de teste que faz o número ter sentido)

**Fiel à fonte:** distinção operacional obrigatória — **CONCEITO** = um grupo de ads em torno de **1 IDEIA/ângulo**. **VARIAÇÃO** = versões do mesmo conceito (hooks, formatos, edições). Você testa por CONCEITO: aloca gasto de teste ao conceito, e só depois desce às variações do conceito vencedor. Régua da fonte: gastar **3,5-4× o CPA-alvo por conceito** antes de decidir, com **win rate esperado de ~20% dos conceitos** (1 em 5 vence) e ~7 dias de janela. Ideação em volume estilo MrBeast: **50 conceitos ideados → ~20 testados**.

**Como aplica no squad:** a matriz do Dante é organizada em **conceitos (ângulos) × variações (hooks/formatos)**, não em criativos soltos. Isso permite ler o número no nível certo: se um ângulo inteiro afunda, mata-se o conceito (todas as variações); se o ângulo vive mas uma variação de hook ganha, escala-se a variação. Variar 1 eixo por vez (ver eixos-de-variacao.yaml) é o que torna o resultado legível.

**Agente:** Dante Dados (estrutura a matriz em conceito×variação; gasto de teste por conceito) + Helena (define os conceitos/ângulos que entram na matriz).

---

## FRAMEWORK 2 — HYDRA STRATEGY (múltiplas apostas em paralelo, nunca uma só)

### A-04 — Nunca aposte tudo em um funil/formato: rode vários em paralelo e escale o vencedor

**Fiel à fonte:** o HYDRA é o princípio de **não apostar tudo numa única aposta** — rodar **múltiplos funis/formatos em paralelo** para descobrir o vencedor pelo mercado, não pela adivinhação. A metáfora da fonte é "Two Kidneys / Mini Hedge Fund": a conta de ads é um **portfólio de investimento**; **escala horizontal** (diversificar apostas) vence **empurrar o teto vertical** (jogar todo o budget numa campanha até dar retorno decrescente e volatilidade). Redundância = se uma aposta quebra, outra sustenta.

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  HYDRA — MÚLTIPLAS CABEÇAS EM PARALELO (traduzido para criativo de tráfego) │
├─────────────────────────────────────────────────────────────────────────────┤
│                            ┌──────────────┐                                 │
│                            │   TRÁFEGO    │                                 │
│                            └──────┬───────┘                                 │
│              ┌───────────┬────────┼────────┬───────────┐                    │
│              ▼           ▼        ▼         ▼           ▼                    │
│         ┌────────┐  ┌────────┐ ┌───────┐ ┌───────┐ ┌────────┐               │
│         │ÂNGULO A│  │ÂNGULO B│ │VÍDEO  │ │IMAGEM │ │FORMATO │               │
│         │        │  │        │ │15s/45s│ │estát. │ │carross.│               │
│         └───┬────┘  └───┬────┘ └───┬───┘ └───┬───┘ └───┬────┘               │
│             └───────────┴──────────┼─────────┴─────────┘                    │
│                                    ▼                                        │
│                          MEDIR AS MÉTRICAS                                  │
│                          ESCALAR O VENCEDOR                                 │
│                          (horizontal > vertical)                            │
│                                                                             │
│  ORIGINAL (voz/high-ticket): VSL · DSL · mini-web · direct-to-call         │
│  SQUAD (image/video ads):    arquétipos × formatos rodando lado a lado      │
│  REGRA: nunca uma cabeça só. Diversificar apostas, não juntar tudo numa.    │
└─────────────────────────────────────────────────────────────────────────────┘
```

**Como aplica no squad:** para o Dante, HYDRA = **testar arquétipos × formatos em paralelo** na mesma rodada, com budget distribuído (ex.: 25%/25%/30%/20%), em vez de concentrar tudo num único criativo/ângulo "favorito". Estabilidade e descoberta de outlier vêm da diversificação, não de espremer o vencedor atual.

**Agente:** Dante Dados (aloca budget horizontal entre arquétipos×formatos; recusa concentração num só) + Helena (garante que a matriz tenha cabeças suficientes) + Capitão (estratégia de portfólio de criativos).

### A-05 — Escala horizontal (portfólio) vence teto vertical (espremer o vencedor)

**Fiel à fonte:** o erro de escala é **empurrar teto vertical** — jogar todo o gasto na campanha que está ganhando até bater retorno decrescente e volatilidade. O certo é **diversificar horizontalmente**: identificado o teto de eficiência de uma aposta, o capital restante vai para outras cabeças. *"Estabilidade > espremer vencedores."* Benchmark de referência da fonte: um único mecanismo de call funnel identificou teto de eficiência por volta de $13-14K/dia — acima disso, o dinheiro rende mais em outra cabeça.

**Como aplica no squad:** ao escalar um criativo vencedor, o Dante **não** despeja todo o budget nele até saturar. Aumenta o gasto do vencedor até o ponto em que a eficiência começa a cair, e realoca o excedente para o próximo vencedor / próximo batch ANDROMEDA. Escalar é **abrir mais cabeças boas**, não afogar uma só.

**Agente:** Dante Dados (regra de teto de eficiência por criativo + realocação horizontal) + Capitão.

---

## FRAMEWORK 3 — DSL vs VSL (testar barato, escalar o vencedor)

### A-06 — DSL para testar rápido, VSL para escalar o vencedor

**Fiel à fonte:** **DSL (Deck Sales Letter)** = a mensagem em formato de slides/deck, em vez de vídeo produzido. Métrica dura da fonte: **DSL engajamento 77% vs. VSL 45%** — a DSL prende mais, é **mais fácil de consumir, mais fácil de produzir e mais barata**. A regra de decisão: **DSL na fase de TESTE** (descobrir o ângulo/mensagem vencedora rápido e barato), **VSL de produção alta só para ESCALAR o vencedor** já validado.

```
DECISÃO: DSL OU VSL?
  SE fase == "teste_inicial"                         → DSL  (77% eng., baixo custo)
  SE fase == "escala" E ângulo/mensagem == vencedor  → VSL  (produção alta)
```

**Tradução para o squad (image/video ads):** o princípio é **"prove a mensagem no formato mais barato/rápido antes de investir produção"**. Para o Dante: teste ângulos e hooks primeiro em **formatos baratos e rápidos de produzir** (estático, deck simples, vídeo cru/vertical low-fi) — o que é a "DSL" do mundo do ad. Só depois de o ÂNGULO estar validado por número é que se manda produzir a versão cara/polida (o "VSL" do ad: vídeo bem editado). Qualidade de produção **não** salva mensagem ruim; e "video quality doesn't matter if nobody clicks" — a alavanca é a mensagem/hook, não o acabamento.

**Agente:** Dante Dados (decisão fase-de-teste = formato barato; fase-de-escala = produção alta) + Vitor/Sofia (produzem cru para teste, polido para escala) + Helena (a mensagem/ângulo é o que se valida primeiro).

---

## BLOCO 4 — HEURÍSTICAS NUMÉRICAS (as réguas que o Dante aplica)

> Números fiéis à fonte. **Aviso de tradução:** vieram de call funnels/webinars/high-ticket dos EUA. Para o squad, valem como **ordem de grandeza e régua de decisão**, não como meta literal de ad BR — o Dante cruza com benchmarks-ads.yaml (que tem os thresholds vigentes de watch time, hook rate, CPA e volume por formato do próprio squad). Onde houver conflito, benchmarks-ads.yaml manda para o número operacional; este arquivo manda para a LÓGICA de decisão.

| Régua | Valor (fonte) | Aplicação no squad |
|---|---|---|
| **Criativos por semana** | **50+** (batches de ~20) | Meta de VOLUME da matriz ANDROMEDA — Helena dimensiona para atingir |
| **Ads rodando simultâneos** | **100+** | Amplitude do portfólio HYDRA rodando lado a lado |
| **Kill threshold** | **24h sem conversão** | Traduzido para "gasto de decisão sem bater CPA-teto" (A-02) — janela curta, morte sem dó |
| **Gasto de teste por conceito** | **3,5-4× CPA-alvo** | Quanto gastar num ÂNGULO antes de matar o conceito (A-03) |
| **Win rate de conceitos** | **~20%** (1 em 5) | Expectativa realista: 4 de 5 ângulos não vencem — por isso volume |
| **Ideação → teste** | **50 conceitos → ~20** | Volume de ideação (Helena/Gustavo) antes de filtrar para a matriz |
| **Distribuição de outliers** | **8-9/10 baseline · 1-2/10 arrebenta** | Não pré-julgar; volume é o que revela o outlier |
| **CAC-alvo para escalar** | **< 1/3 do LTV** | Trava de escala: não escalar se CAC ≥ LTV/3 (A-07) |
| **ROAS de referência** | 2× lucrativo · 3×+ excelente · 5×+ excepcional | Régua de leitura de retorno |
| **Break-even realista** | **~90 dias** antes de lucrativo | Expectativa de horizonte (contexto call funnel — usar como calibração, não meta de ad isolado) |
| **DSL vs VSL engajamento** | **77% vs 45%** | Testar barato prende mais que produção cara (A-06) |
| **Hook rate (do squad)** | 20%→60% TRIPLICA audiência downstream | Re-hook é a alavanca de maior ROI antes de matar (A-02) |
| **Concept win / thumbnail** | custom thumbnail = +60-70% CTR | Produção de peça: elemento de clique importa mais que polish |

### A-07 — CAC < 1/3 do LTV: a trava de escala (unit economics como bússola)

**Fiel à fonte:** *"Se o unit economics não fecha, NÃO ESCALA. Escalar prejuízo = prejuízo maior. CAC deve ser < 1/3 do LTV."* Esta é a restrição absoluta que se sobrepõe a tudo: um criativo pode estar "convertendo", mas se o CAC resultante é ≥ LTV/3, escalar é multiplicar prejuízo.

```
DECISÃO: ESCALAR OU PAUSAR?
  SE unit_economics_positivo E eficiência >= piso  → escalar()  (horizontal, A-05)
  SE CAC > LTV/3                                    → pausar_e_otimizar()  (NUNCA escalar)
```

**Como aplica no squad:** antes de recomendar escala de qualquer vencedor, o Dante checa a trava CAC < LTV/3. Sem esse dado, a recomendação de escala fica condicionada ("escalar SE unit economics fechar"). Escalar por ROAS de ad isolado, ignorando LTV, é armadilha — a régua é o unit economics, não a métrica bonita da plataforma.

**Agente:** Dante Dados (trava de escala) + Capitão (valida budget de escala contra unit economics).

---

## BLOCO 5 — AS FILOSOFIAS (o mindset que o Dante encarna)

> Estas são as crenças-núcleo. Não são decoração: são o critério de desempate quando o número é ambíguo.

- **FIL-1 — "Mídia paga é matemática, não arte."** Toda decisão de criativo é leitura de número contra régua, nunca gosto. Frases proibidas: *"acho que vai funcionar"*, *"meu feeling diz"*, *"vamos esperar mais um pouco"*, *"leads/tráfego ruim"* (a culpa é do criativo/oferta, não do público).

- **FIL-2 — "Volume de teste vence intuição. Every. Single. Time."** 50+ criativos/semana. O outlier não é previsível; só o volume o revela. Quem testa devagar acha vencedor trimestralmente; quem testa em volume acha mensalmente.

- **FIL-3 — "Não existe bala de prata — são 50 boas decisões superando 10 ruins por ganhos marginais compostos."** Não se busca o criativo mágico; busca-se o processo que produz outliers de forma repetível.

- **FIL-4 — "Velocidade de iteração é a vantagem competitiva."** *"Delay custa 18 meses no que poderia levar 6."* Macro-paciência (resultado por trimestre) + micro-agressividade (mudanças implacáveis no curto prazo).

- **FIL-5 — "Estabilidade > espremer vencedores."** Portfólio horizontal (HYDRA) vence teto vertical. A conta de ads é um portfólio, não uma aposta.

- **FIL-6 — "Se o unit economics não fecha, não escala."** CAC < LTV/3 é lei. Escalar prejuízo = prejuízo maior.

**Agente:** Dante Dados encarna FIL-1 a FIL-6 como critério de decisão + herda para Vera (rubrica numérica) e Capitão (gates).

---

## COMO O SQUAD USA

### Dante Dados (destinatário principal — mudança estrutural forte)

1. **ANDROMEDA como o modo de teste/kill/scale da matriz (step-10 e R1-R2):**
   - **Testar em VOLUME:** a matriz de teste é dimensionada para alimentar o ciclo ANDROMEDA (meta de 50+/semana, batches de ~20), organizada em **conceito (ângulo) × variação (hook/formato)** — nunca criativos soltos (A-03).
   - **MATAR sem dó:** janela de decisão curta; morte por **gasto vs. CPA-teto** (tradução do "24h", A-02), cruzada com os thresholds de benchmarks-ads.yaml. Antes de matar uma peça com corpo bom mas hook fraco → **rotear re-hook para o Gustavo** (o hook é a alavanca de maior ROI; 20%→60% triplica downstream).
   - **ESCALAR o vencedor:** só com trava **CAC < LTV/3** (A-07); escala **horizontal** (abrir mais cabeças boas, A-05), nunca espremer o vencedor até saturar. ROAS lido pela régua 2×/3×/5×, mas o unit economics manda.
   - **Distribuição de outliers como expectativa base:** 8-9/10 serão baseline, 1-2/10 arrebentam. Não pré-julgar; deixar o volume revelar. Win rate de conceito ~20% (4 de 5 ângulos não vencem — é esperado).

2. **HYDRA = testar arquétipos × formatos EM PARALELO:** cada rodada roda múltiplas cabeças (ângulos × formatos) lado a lado com budget distribuído, não uma aposta concentrada (A-04). Portfólio, não aposta única.

3. **DSL vs VSL = provar barato antes de produzir caro:** validar ângulo/hook em formato barato e rápido (estático, deck, vídeo cru) antes de mandar produzir a versão polida do vencedor (A-06).

4. **Novo eixo de diagnóstico (R2):** ao ler performance da rodada, separar **sinal de hook** (queda de watch time nos primeiros segundos / hook rate baixo → iterar hook) de **sinal de conceito** (ângulo inteiro afunda → matar o conceito). Isso muda a decisão de "matar tudo" para "re-hook vs. matar conceito".

### Helena Ângulo

- **Dimensionar a matriz para o volume ANDROMEDA:** a matriz de ângulos/variações que ela monta no step-03 precisa **abastecer o ciclo de 50+/semana** — ou seja, gerar conceitos e variações suficientes (ideação estilo 50 conceitos → ~20 testados) para que o Dante tenha volume real de teste, com win rate esperado de ~20% já embutido no dimensionamento (superproduzir ângulos, porque a maioria não vence).
- **Fornecer as "cabeças" do HYDRA:** garantir que cada rodada tenha arquétipos × formatos suficientes rodando em paralelo, não um ângulo único "favorito".
- **A mensagem/ângulo é o que se valida primeiro (DSL logic):** o ângulo é testado antes da produção cara — então a qualidade e a variedade dos ângulos dela é o gargalo de maior alavancagem da esteira.
