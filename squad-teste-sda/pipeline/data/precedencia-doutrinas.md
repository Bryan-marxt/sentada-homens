# PRECEDÊNCIA DE DOUTRINAS — Tabela de Arbitragem

> **O que é:** o árbitro oficial quando duas doutrinas da máquina prescrevem coisas opostas. As doutrinas (VVN, arquétipos validados, ANDROMEDA, blacklist anti-IA, kill rules) foram destiladas de fontes diferentes — em alguns pontos elas COLIDEM. Este arquivo decide quem prevalece, em qual contexto, sem reescrever nenhuma doutrina.
> **Como usar:** ao detectar um conflito entre instruções de dois data files, consulte a tabela do conflito correspondente. A regra de contexto decide. Se o conflito não estiver mapeado aqui, escale ao Capitão para checkpoint com o comandante — nunca resolva por gosto.
> **Consumido por:** Vera Veredito (step-09), Dante Dados (step-10/R1/R2), Estêvão Estrutura (step-03b), Helena Ângulo (step-03), Vitor Vídeo e Sofia Estática (steps 07/08).

---

## CONFLITO 1 — VVN × Arquétipos clássicos (inimigo comum, escassez, "segredo")

**A colisão:** o Método VVN (`metodo-vvn-destilado.md`) proíbe "segredo que a indústria esconde", conspiração e curiosidade inflada — e manda ENTREGAR o mecanismo na abertura. Já os arquétipos validados (`arquiteturas-validadas.md`) prescrevem exatamente isso como beats campeões: o Arquétipo 1 tem "INIMIGO COMUM + ESCASSEZ" ("a indústria farmacêutica já removeu esta apresentação da internet duas vezes") e o Arquétipo 2 vende uma "fórmula secreta". Os dois têm escala provada. Quem manda?

**A arbitragem é por CONTEXTO — sofisticação de mercado (Schwartz 1-5, diagnosticada no recon) e natureza do destino:**

| Contexto | Quem prevalece | O que isso significa na prática | Exemplo |
|----------|----------------|----------------------------------|---------|
| Sofisticação 4-5 (mercado saturado, lead cético) | **VVN** | Mecanismo entregue e desenvolvido, tease ACREDITÁVEL, zero "segredo escondido", zero conspiração. Beats de inimigo comum/escassez do arquétipo são substituídos por prova e justificativa do problema (passo 2 do framework VVN). | Emagrecimento BR (mercado martelado): NÃO usar "o segredo que as influenciadoras escondem". Usar "por que 9 em 10 dietas falham depois dos 40 — a resposta está num hormônio que ninguém mede" (mecanismo entregue, acreditável). |
| Destino que exige confiança: saúde regulada, ticket alto, marca com reputação a proteger | **VVN** | Mesmo em sofisticação baixa: acreditabilidade é o piso. Claims conspiratórios queimam a conta e a marca. Compliance (GA-05) reforça o veto. | Clínica/telemedicina, curso de R$ 5k+: tease acreditável com prova, sem "eles não querem que você saiba". |
| Sofisticação 1-3 COM prova disponível (claims-map alimentado, prova social real, mecanismo com lastro) | **Arquétipo clássico permitido** | Os beats de inimigo comum, escassez e "fórmula" podem ser usados COMO NO ESQUELETO — mas a Vera checa acreditabilidade na rubrica do step-09 (critérios 1, 6 e 10 + gates GA-04/GA-05/GA-06): todo beat "quente" precisa de lastro no claims-map e par safe quando arriscado. | Nicho novo, lead pouco exposto: Arquétipo 1 completo (beats 1-14), com o beat 13 (inimigo comum + escassez) sustentado por fato real (ex.: anúncio anterior de fato reprovado) ou reescrito em versão safe pareada. |

**Regra dura (vale nos dois modos):** **NUNCA misturar os dois modos na mesma peça.** Uma peça é VVN (mecanismo entregue, crença construída passo a passo) OU é arquétipo clássico (loop de curiosidade, beats de escassez/inimigo). Peça que entrega o mecanismo na abertura E fecha com "segredo que a indústria esconde" quebra as duas doutrinas ao mesmo tempo — a entrega mata a curiosidade e a conspiração mata a acreditabilidade. A Vera reprova híbridos de modo como incongruência estrutural.

**Quem executa a arbitragem:** Helena e Estêvão decidem o modo POR PEÇA ao montar o mapa de ângulos/arquitetura (declarando o modo no brief da peça); a Vera valida no step-09 que o modo declarado foi respeitado de ponta a ponta.

---

## CONFLITO 2 — Kill rules: amostra (800-1000 cliques) × gasto ANDROMEDA (3,5-4× CPA-alvo)

**A colisão:** a doutrina Evaldo/`leitura-de-metricas.md` manda "nenhum KILL antes de 800-1000 cliques" (decisão antes disso é astrologia). A doutrina ANDROMEDA (`andromeda-destilado.md`, A-02/A-03) manda matar por gasto — 3,5-4× o CPA-alvo gasto no conceito sem bater o piso = morte, sem "esperar mais um pouco". As duas parecem se contradizer. Não se contradizem: operam em UNIDADES diferentes.

**REGRA ÚNICA (declarada aqui como lei da máquina):**

> **CONCEITO mata por GASTO. PEÇA mata por AMOSTRA.**

| Unidade de teste | O que é | Gatilho de kill | Régua | Exemplo |
|------------------|---------|-----------------|-------|---------|
| **CONCEITO / corpo novo** (ângulo ou arquitetura ainda não validada — nenhuma variação dela já converteu) | Grupo de ads em torno de 1 ideia/ângulo (A-03) | **GASTO** | Gastou 3,5-4× o CPA-alvo agregado no conceito sem nenhuma conversão/piso batido → mata o CONCEITO inteiro (todas as variações), sem exigir 800-1000 cliques por peça | Ângulo "custo da inação" estreia com 4 variações; agregado do conceito gastou 4× o CPA-alvo, zero conversão → conceito morto na janela, budget vai pro próximo batch ANDROMEDA |
| **PEÇA / variação** (hook, formato ou edição sobre corpo/conceito JÁ validado — alguma variação do corpo já converteu) | Versão de um conceito vencedor (A-03) | **AMOSTRA** | 800-1000 cliques na decisão (ou agregado GA-08) + regras K1-K4 de `leitura-de-metricas.md`; re-hook antes de matar vídeo (K1/I1) | Corpo do Arquétipo 1 já validado; hook H12 com 300 cliques e CPA 2× a meta → NÃO mata ainda: fecha amostra, testa re-hook, só então K1 |

**Por que a regra é essa:** conceito novo sem sinal é hipótese refutada — segurar até 800 cliques por variação é queimar o budget do próximo batch (o espírito do "24h sem conversão" da fonte). Variação sobre corpo validado é otimização fina — matar cedo é jogar fora um vencedor por ruído estatístico. Exceção transversal: **K4 (compliance) mata qualquer unidade imediatamente, sem amostra nem gasto** — reprovação de plataforma não espera estatística.

**Quem executa:** Dante Dados classifica cada linha da matriz como conceito-novo ou variação-de-validado ANTES do lançamento (coluna da matriz) e cita a régua correspondente em todo veredicto.

---

## CONFLITO 3 — Blacklist anti-IA × sinais canônicos de beat

**A colisão:** a blacklist (`anti-ia-blacklist.yaml`) bane termos e padrões como "descubra o segredo", "você sabia que", "imagine que", "não é sobre X, é sobre Y" e o "custo cumulativo". Mas vários beats dos arquétipos validados PEDEM exatamente essas funções: o beat de invalidação quebra crenças com "não tem nada a ver com X", o future pacing pede "imagine...", o hook de curiosidade do Arquétipo 5 abre literalmente com "Você sabia que...". Se a Vera aplicar a blacklist às cegas, ela mata beats campeões.

**A arbitragem:**

> **A blacklist bane FORMULAÇÕES robóticas, não FUNÇÕES de beat.** Quando um beat canônico pedir um sinal que colide com a blacklist, a função permanece — o sinal é REESCRITO com voz humana e conteúdo concreto.

| Função de beat (legítima) | Formulação banida (blacklist) | Reescrita aceita (voz humana + concretude) |
|---------------------------|-------------------------------|--------------------------------------------|
| Invalidação de solução 1.0 / quebra de crença | "Não é sobre dieta. É sobre a decisão." (antítese oca — não afirma nada) | "O diabetes tipo 2 não tem nada a ver com carboidratos — tem a ver com um muco proteico que entope o pâncreas." (invalida E entrega a causa concreta) |
| Future pacing (projetar o resultado) | "Imagine que sua vida vai se transformar completamente" (hipótese vaga) | "Imagina não precisar mais furar o dedo três vezes por dia." (cena concreta, específica da dor real do lead) |
| Hook de curiosidade com ingrediente/dado | "Você sabia que existe um segredo que pode mudar tudo?" (curiosidade vazia) | "Você sabia que um ingrediente que tá na sua cozinha faz a pele parar de descamar em uma semana?" (curiosidade com objeto concreto e claim verificável) |
| Teaser de mecanismo/fórmula (Arquétipo 2) | "Descubra o segredo que a indústria esconde de você" (conspiração + clichê de IA) | "Vou te contar o que ela faz toda manhã — e por que funciona em qualquer homem, mesmo tímido." (tease com dono, contexto e promessa delimitada) |
| Custo da inação (aprofundar o medo) | "Cada dia sem isso é um lead perdido, uma venda perdida, um cliente perdido..." (cascata abstrata) | "Ano passado ela deixou R$ 34 mil na mesa porque o funil parava na segunda mensagem." (UM custo, com número e situação reais) |

**Regra de execução (Vera, step-09 / GA-04):** ao encontrar hit da blacklist, primeiro perguntar "isso é uma função de beat do arquétipo declarado da peça?". SE NÃO → bloqueio normal da blacklist. SE SIM → verdict FIX com instrução de reescrita (função mantida, formulação trocada), citando a linha correspondente da `contextual_whitelist` do `anti-ia-blacklist.yaml`. A função nunca é motivo de KILL; a formulação robótica nunca é aprovada.

---

## CONFLITO 4 — CTA fixo (copywriter-senior) × congruência com destino (GA-06)

**A colisão:** `copywriter-senior-destilado.md` (seção 4) prescreve CTA **sempre "APERTE EM 'SAIBA MAIS'"** para anúncio — e repete a ordem na seção "Como o squad usa". Já o gate GA-06 exige CTA congruente com o destino do clique (tease vs direto, `output/fundacao/destino-do-clique.md`), `formatos-plataforma.yaml` manda CTA de tease tipo "assiste isso / vê esse vídeo", e o playbook de retargeting gera CTAs variados por temperatura. Quem manda?

**A arbitragem:**

> **A congruência com o destino (GA-06) PREVALECE sempre. GA-06 é gate; o destilado é doutrina de default.**

| Contexto | CTA correto |
|----------|-------------|
| Destino tease em Meta com botão "Saiba Mais" | "APERTE EM 'SAIBA MAIS'" — o default do destilado vale aqui (é o caso para o qual ele foi escrito) |
| Destino direto / native / COD / outra plataforma | O CTA segue o MODO do destino (`destino-do-clique.md`): tease vende o clique ("assiste isso"), direto vende a oferta — nunca o botão fixo por inércia |

**Quem executa:** Sofia e Vitor escolhem o CTA pelo destino declarado no brief; a Vera valida no GA-06 que CTA e destino são congruentes — CTA fixo em destino incompatível é FIX, não estilo.

---

## CONFLITO 5 — Alocação de budget: igual por criativo (ANDROMEDA) × calculado por peça × split por tier

**A colisão:** ANDROMEDA A-01 manda "LANÇAR todos ao mesmo tempo, budget IGUAL por criativo; não pré-julgar". O `agent.md`/task do Dante manda calcular budget POR PEÇA de trás pra frente (amostra × CPC). E `retargeting-tiers.yaml` impõe split desigual por tier (cold 60-70%...). Três doutrinas de alocação colidem.

**A arbitragem [padrao-de-mercado]:** os três operam em **NÍVEIS diferentes**:

| Nível | Quem manda | Regra |
|-------|-----------|-------|
| 1. ENTRE TIERS (cold/warm/hot) | `retargeting-tiers.yaml` | Vale o split por temperatura (ex.: cold 60-70%) |
| 2. ENTRE conceitos/ad sets do mesmo tier | A conta do Dante | Total do ad set dimensionado pela conta (gasto de decisão do conceito ou amostra × CPC) |
| 3. DENTRO do mesmo ad set/conceito | ANDROMEDA A-01 | Budget IGUAL por variação — não pré-julgar o leilão |

> **Regra de bolso:** o split decide a fatia do tier, a conta decide o tamanho do ad set, ANDROMEDA decide a divisão interna.

**Quem executa:** Dante Dados aplica os três níveis nesta ordem ao montar a matriz de teste; desvio de nível (ex.: budget desigual entre variações do mesmo conceito) exige justificativa registrada.

---

## CONFLITO 6 — Statement-first (tone-of-voice) × beats de pergunta validados

**A colisão:** o princípio 5 de `tone-of-voice.md` manda abrir com afirmação (statement-first) — pergunta genérica soa vendedor de porta em porta `[fonte: EXTRACT-1000-BUYERS.md]`. Mas beats e fórmulas canônicos abrem com pergunta: HOOK-PARADOX (`estruturas-invisiveis.yaml`) abre nichos de saúde com "Quem poderia imaginar...?", os Arquétipos 5 e 7 (`arquiteturas-validadas.md`) abrem com "Você sabia que...?" / "E se eu te dissesse...?", HK-012 é hook-pergunta, e M-07 (Makepeace) defende a pergunta-grito-de-guerra.

**A arbitragem (mesma lógica do CONFLITO 3 — função vs formulação):**

> **Statement-first é o DEFAULT; o beat de pergunta validado é a EXCEÇÃO legítima.** Pergunta RETÓRICA com objeto concreto e claim verificável, cuja resposta mental do lead é "sim" (M-07 / HOOK-PARADOX / Arquétipos 5 e 7), é permitida como primeira fala. Proibida é a pergunta genérica de vendedor ("Você quer emagrecer?", "Você sabia que existe um segredo?"). Na dúvida, statement.

**Quem executa:** Gustavo e Vitor só abrem em pergunta quando o blueprint/arquétipo da peça prescreve o beat; a Vera checa no step-09 se a pergunta tem objeto concreto (senão, FIX com reescrita em statement ou em pergunta-grito-de-guerra).

---

## RESUMO — QUEM PREVALECE

| # | Conflito | Árbitro | Regra de bolso |
|---|----------|---------|----------------|
| 1 | VVN × arquétipo clássico | Contexto: sofisticação + destino | Sof. 4-5 ou destino de confiança → VVN. Sof. 1-3 com prova → arquétipo, Vera checa acreditabilidade. Nunca misturar modos na mesma peça. |
| 2 | Amostra × gasto (kill) | Unidade de teste | Conceito/corpo novo → gasto (3,5-4× CPA-alvo). Peça/variação em corpo validado → amostra (800-1000 cliques, K1-K4). K4 mata tudo, sempre. |
| 3 | Blacklist × beat canônico | Função vs formulação | Blacklist bane a FORMULAÇÃO, nunca a FUNÇÃO. Beat colide → reescrever com voz humana (ver `contextual_whitelist`). |
| 4 | CTA fixo × congruência com destino | GA-06 (gate > default) | Destino tease Meta c/ botão Saiba Mais → "APERTE EM 'SAIBA MAIS'". Qualquer outro destino → CTA segue o modo do destino. |
| 5 | Budget: igual × por peça × por tier | Nível de alocação | Split decide a fatia do tier; a conta decide o tamanho do ad set; ANDROMEDA decide a divisão interna (igual por variação). |
| 6 | Statement-first × beat de pergunta | Default vs beat validado | Pergunta retórica com objeto concreto (beat prescrito) → permitida. Pergunta genérica de vendedor → banida. Na dúvida, statement. |

**Conflito não mapeado aqui → ESCALATE ao Capitão → checkpoint com o comandante.** Este arquivo só cresce por decisão registrada, nunca por interpretação de agente.
