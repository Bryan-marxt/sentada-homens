# MANUAL COMPLETO — Squad Máquina de ADS Milionários

> **Versão:** 2.2.0
> **Para quem:** o comandante — operador de tráfego, copywriter ou dono de oferta que vai usar a máquina no dia a dia.
> **Como ler:** o Capítulo 2 coloca sua primeira campanha no ar. O resto é referência — volte quando precisar.
> **Novidades da v2.0:** um 9º agente (Estêvão Estrutura 🏛️) que MODELA arquiteturas campeãs em vez de gerar do zero, o formato Reaction Ads, dois novos gates (GA-09/GA-10) e o modo ANDROMEDA de operação. Comece pelos Capítulos 1-A e 1-B se quiser entender a filosofia nova antes de operar.
> **Novidades da v2.1:** tabela de **precedência de doutrinas** (o árbitro oficial quando VVN, arquétipos e ANDROMEDA colidem — fim do Capítulo 1-B), regra única de kill **CONCEITO mata por gasto, PEÇA mata por amostra** (Capítulo 6), **sanity check aritmético** das suas métricas antes de qualquer veredicto (Capítulo 6), medianas de CPC BR como fallback do dimensionamento (Capítulo 2, pergunta 7) e roteamento por **proximidade estrutural** quando o seu nicho não está na tabela de arquétipos (Capítulo 1-B).

---

## ÍNDICE

1. [O Que É e a Filosofia](#capítulo-1--o-que-é-e-a-filosofia)
   - 1-A. [A Filosofia v2.0: Modelar Campeões, Não Gerar do Zero](#capítulo-1-a--a-filosofia-v20-modelar-campeões-não-gerar-do-zero)
   - 1-B. [Estruturas Invisíveis e Arquiteturas Validadas](#capítulo-1-b--estruturas-invisíveis-e-arquiteturas-validadas)
2. [Primeiros Passos — Sua Primeira Campanha](#capítulo-2--primeiros-passos--sua-primeira-campanha)
3. [Os 9 Agentes](#capítulo-3--os-9-agentes)
4. [O Pipeline Passo a Passo](#capítulo-4--o-pipeline-passo-a-passo)
5. [Os 10 Gates Explicados](#capítulo-5--os-10-gates-explicados)
6. [O Modo Rodada](#capítulo-6--o-modo-rodada)
7. [Hook Bank e Aprendizados — Os Ativos Que Crescem](#capítulo-7--hook-bank-e-aprendizados--os-ativos-que-crescem)
8. [Skills Avulsas](#capítulo-8--skills-avulsas)
9. [Troubleshooting](#capítulo-9--troubleshooting)
10. [Boas Práticas de Produção](#capítulo-10--boas-práticas-de-produção)

---

# CAPÍTULO 1 — O QUE É E A FILOSOFIA

## O que a máquina produz

**Somente anúncios.** Imagem e vídeo. Em lote.

Cada rodada entrega:

- **30-50+ peças de anúncio** prontas (scripts de vídeo com shot list segundo a segundo + ads de imagem com headline, texto, direção visual e prompt de geração de arte)
- **Hook bank de 80+ hooks** (aberturas de anúncio) construído ANTES de qualquer peça
- **Review completo do lote** (filtro anti-IA, compliance por plataforma, congruência com a página de destino)
- **Matriz de teste + plano de lançamento** (o que subir, em qual estrutura de campanha, com qual budget, e quando voltar com dados)

O que a máquina **NÃO** produz: VSL, advertorial, landing page, e-mail, post orgânico. Se o clique leva para uma página, a máquina **lê** essa página para garantir congruência — mas não a escreve.

## A filosofia: bateria de artilharia

Uma VSL é linha de montagem de peça única: um roteiro, lapidado até brilhar. Anúncio é o oposto — **é artilharia**:

```
LOTE      → dispara 30-50+ variações de uma vez (ninguém sabe qual acerta)
MEDIÇÃO   → o mercado julga: cliques, hook rate, watch time, CPA
RECARGA   → mata os perdedores, escala os vencedores, corrige a mira e dispara de novo
```

Três consequências práticas dessa filosofia, que explicam o desenho inteiro do sistema:

1. **Volume antes de perfeição.** O hook (os primeiros 1-3 segundos do anúncio, o que para o dedo no feed) é 80% da peça. Por isso a máquina gera 80-130 hooks ANTES de escrever qualquer anúncio — 30 hooks medianos podados por métrica vencem 5 "perfeitos" escolhidos por opinião.
2. **Sem rastreabilidade não há aprendizado.** Toda peça recebe um ID único (`R01-CUR-UGC-H07`) que vai junto para o gerenciador de anúncios. Quando as métricas voltam, a máquina sabe exatamente qual rodada, ângulo, formato e hook cada número julga.
3. **O mercado é a verdade — com amostra mínima.** Nenhuma decisão de matar ou escalar é tomada com menos de 800-1000 cliques agregados. 48 cliques com 7% de conversão não é sinal, é ruído.

## Como isso vira sistema

A máquina roda em **3 fases**:

| Fase | Frequência | O que acontece |
|------|-----------|----------------|
| **FUNDAÇÃO** | 1x por campanha | Diagnóstico de 8 perguntas, pesquisa (recon), mapa de ângulos, brief de criativos |
| **PRODUÇÃO EM LOTE** | 1x por rodada | Hook bank → peças em paralelo (vídeo + imagem) → review → matriz + plano de lançamento |
| **ITERAÇÃO** | via `/rodada` | Métricas entram → diagnóstico kill/scale/iterate → direção da próxima rodada |

Com **dois tipos de trava**:

- **Checkpoints (C1-C5)** — paradas onde VOCÊ decide. O squad nunca avança sobre uma decisão sua pendente.
- **Gates (GA-01..GA-10)** — travas automáticas com critérios numéricos. Se o hook bank tem 71 hooks em vez de 80, o gate bloqueia e devolve com o delta exato. Ninguém aprova gate "no olho".

---

# CAPÍTULO 1-A — A FILOSOFIA v2.0: MODELAR CAMPEÕES, NÃO GERAR DO ZERO

## A virada da v1.0 para a v2.0

Na v1.0, a máquina **gerava** peças a partir de frameworks: bons princípios, boas fórmulas de hook, boas regras de estrutura — mas cada anúncio nascia, na prática, de uma folha em branco guiada por boas práticas. Funcionava. Só que deixava dinheiro na mesa: **o mercado já pagou milhões para descobrir quais esqueletos de anúncio escalam** — e partir do zero joga esse aprendizado fora.

A v2.0 muda o verbo. O squad deixou de **gerar** e passou a **MODELAR**:

```
GERAR DO ZERO (v1.0)          MODELAR CAMPEÕES (v2.0)
folha em branco               →  esqueleto de um controle de 10M+ views
guiada por frameworks         →  re-skinado beat-a-beat para o produto novo
"o que seria uma boa peça?"   →  "qual campeão comprovado eu troco de pele?"
```

A convicção central: **um anúncio campeão não é texto criativo — é uma SEQUÊNCIA DE BEATS FUNCIONAIS.** Cada linha faz um trabalho específico na mente do lead (fisgar, invalidar o que já tentaram, nomear o mecanismo, provar, fechar). Trocar o nicho mantendo a sequência **replica o vencedor**. Por isso a máquina agora nunca inventa a espinha do anúncio: ela modela uma que o mercado já provou e troca só a pele — mecanismo, produto, prova e formato.

## O que muda para você, comandante

Na prática, três coisas:

1. **Um novo passo na fundação.** Depois que a Helena mapeia os ângulos, o **Estêvão Estrutura 🏛️** entra (step 03b) e, para cada ângulo priorizado, SELECIONA a arquitetura validada que melhor casa com o nicho × awareness × formato e a re-skinna beat-a-beat. Você aprova ângulos **e** arquiteturas juntos no checkpoint C2.
2. **O formato virou variável de teste.** Antes o formato era só "como a peça é produzida". Agora é um **eixo da matriz**: a mesma promessa roda em Podcast, Tela Branca, Receitinha ou **Reaction Ads** — e o mercado diz qual formato carrega a sua oferta. São 15 formatos catalogados.
3. **A régua da revisão ficou estrutural.** A Vera agora não checa só anti-IA, compliance e congruência: checa se a peça tem a espinha campeã (os 4 invariantes — GA-09) e os essenciais que fazem um anúncio vender (GA-10). Peça bonita sem espinha reprova.

> **A frase que resume a v2.0:** *"Não invente esqueleto — modele um campeão de 10M+ views e troque a pele."* O aprendizado do mercado é caro; jogar fora é arrogância cara.

---

# CAPÍTULO 1-B — ESTRUTURAS INVISÍVEIS E ARQUITETURAS VALIDADAS

Este capítulo explica a base de conhecimento que dá nome à v2.0 — e como o Estêvão a usa. Você não precisa operar nada disso à mão (o squad faz), mas entender a taxonomia deixa suas decisões de C2 muito mais afiadas.

## As 52 Estruturas Invisíveis (a taxonomia de beats)

Toda peça campeã foi decomposta em **beats** — unidades funcionais de persuasão. Um beat não é "um parágrafo": é uma FUNÇÃO. "Quebrar uma crença nos primeiros 3 segundos" é um beat; "nomear o mecanismo da causa raiz" é outro; "empilhar prova + inimigo comum + escassez no fecho" é outro.

A biblioteca cataloga **52 beats**, agrupados pelas 4 fases do anúncio:

| Fase do anúncio | O que os beats fazem | Exemplos de beat |
|-----------------|----------------------|------------------|
| **Abertura / Hook** | Ganhar a atenção e o "continue" nos primeiros 3-8s | `HOOK-CONTRARIAN` (quebra de crença), `HOOK-CURIO`, `HOOK-INGRED` |
| **Desenvolvimento / Mecanismo** | Problema → causa raiz → mecanismo → solução | `DEV-SPOILER-MUP`, `DEV-SPOILER-MSOL` (mecanismo nomeado) |
| **Prova** | A credibilidade que torna o claim acreditável | prova científica, depoimento, autoridade |
| **Oferta / CTA** | Transição, escassez, chamada à ação | `OFF-CTA-DIRETO`, escassez, inimigo comum |

Cada beat tem id, função, quando usar, sinais e exemplos reais. **Um anúncio é uma sequência ordenada desses beats** — e a ordem é o que faz funcionar. Trocar o nicho e manter a sequência = replicar o vencedor.

## Os 7 Arquétipos Validados (os esqueletos campeões)

Se os 52 beats são o vocabulário, os **7 arquétipos** são as frases inteiras que já venceram. Cada arquétipo é um **esqueleto de beats numerado**, extraído de anúncios reais de altíssimo volume (700K a 16M de views), com fonte de validação rastreável:

| # | Arquétipo | Melhor para (nicho / destino) |
|---|-----------|-------------------------------|
| **1** | Ritual de 10 segundos / Causa Raiz Científica | Saúde física (US), causa-raiz com ciência |
| **2** | Fórmula Secreta / Relacionamento (Fórmula F) | Relacionamento, habilidade social |
| **3** | Podcast BR / Revelação Íntima (CTA disfarçado) | Infoproduto BR, tom de conversa orgânica |
| **4** | Depoimento / Doutora (autoridade médica em 1ª pessoa) | Autoridade médica, saúde |
| **5** | Wiki-how / Receitinha (ingrediente incomum + tela branca) | Saúde "mais leve", gancho de receita → VSL |
| **6** | Cinematográfico / Produto Físico (dispositivo viral) | Produto físico / dispositivo, direct-to-checkout |
| **7** | Palestra/Aula Gratuita BR (receita manipulável + escassez de vagas) | Aula ao vivo BR, escassez de vagas |

## Os 4 INVARIANTES — o código genético dos campeões

Apesar de os 7 arquétipos serem diferentes, TODOS compartilham 4 padrões. É o "código genético" comum — e é o que o gate **GA-09** verifica em cada peça:

1. **Hook contrarian/curiosidade** — abertura que quebra uma crença ou expectativa do lead nos primeiros 3 segundos.
2. **Invalidação de soluções anteriores** — mata o que o lead já tentou ANTES de vender (remove o "já tentei tudo").
3. **Mecanismo nomeado** — MUP (Mecanismo Único do Problema, a causa raiz com nome próprio) e/ou MSOL (Mecanismo Único da Solução).
4. **Prova + inimigo comum + escassez** — o tripé de acreditabilidade empilhado no fecho, terminando em CTA de baixa fricção.

Remover qualquer um dos quatro ao re-skinnar produz um ❌ estrutural. Um monólogo emocional sem essa espinha é o modo de falha comum a todos os anti-padrões da biblioteca.

## Como o Estêvão modela (o passo 03b, por dentro)

Dado o brief da Helena, o mapa de ângulos, o destino do clique e o avatar-verbatim, o Estêvão faz **quatro coisas**:

1. **Roteia** cada ângulo → arquétipo(s) candidato(s) pelo cruzamento **nicho × awareness × formato** (nunca por gosto — a escolha sempre mostra os 3 eixos). Se o seu nicho não consta da tabela de nenhum arquétipo (SaaS, moda, pet, educação...), ele **não trava**: roteia por **proximidade estrutural** (awareness × formato × tipo de mecanismo — ex.: SaaS B2B com dor latente ≈ Arq. 1 adaptado), marca o blueprint com a etiqueta literal `[ARQUÉTIPO NÃO VALIDADO NESTE NICHO — modelagem por proximidade estrutural]` e o Capitão apresenta esse risco NOMINALMENTE no C2 para você aprovar de olhos abertos — fingir validação que não existe é veto.
2. **Escolhe** o arquétipo campeão entre os candidatos válidos (maior escala provada entra primeiro; mas escala nunca vence congruência) e **registra os descartes** com o motivo.
3. **Re-skinna beat-a-beat**: para cada beat do esqueleto vencedor, uma linha que mapeia a FUNÇÃO ao skin do produto novo (nº | beat da fonte | função | como se preenche com este produto).
4. **Marca os 4 invariantes** explicitamente e **deixa o slot de hook em aberto** — porque o hook é a variável trocável sobre esqueleto fixo. Gustavo preenche o slot com N hooks; o corpo do esqueleto é idêntico entre as variações.

O resultado é **um blueprint por peça-mãe** (ângulo × arquétipo × formato) — a espinha reutilizável de onde nascem as N peças filhas, trocando só o hook. Estêvão **não escreve a copy final**: entrega o esqueleto mapeado, e Vitor/Sofia produzem em cima dele. O blueprint ainda pré-alimenta o GA-09: se o Estêvão marcou um invariante como ausente, a Vera já recebe a flag "risco de virar ❌".

> **Por que isso importa para você:** no C2, quando o Estêvão mostrar "Arq. 1 — validado por Intestino 15M" re-skinado para o seu produto, você está aprovando uma espinha que o mercado já pagou para descobrir. É a diferença entre apostar num roteiro e replicar um controle.

## Quando as doutrinas divergem (a tabela de precedência)

O squad opera com mais de uma doutrina — o Método VVN, os arquétipos validados, o ANDROMEDA, a blacklist anti-IA — destiladas de fontes diferentes. Em alguns pontos elas **colidem de verdade**, e o desempate não é por gosto: está escrito em `pipeline/data/precedencia-doutrinas.md`, o árbitro oficial da máquina. Os três conflitos mapeados:

1. **VVN × arquétipos clássicos** (o VVN proíbe "segredo que a indústria esconde"; o Arquétipo 1 tem esse beat com escala provada). A arbitragem é por **contexto**: em mercado sofisticado (Schwartz 4-5) ou destino que exige confiança (saúde regulada, ticket alto), prevalece o VVN — mecanismo entregue, tease acreditável. Em sofisticação 1-3 COM prova disponível, o arquétipo clássico é permitido, com a Vera checando acreditabilidade beat a beat. **Regra dura: nunca misturar os dois modos na mesma peça** — Helena e Estêvão declaram o modo por peça, a Vera valida.
2. **Kill por amostra × kill por gasto** — resolvido pela regra única do Capítulo 6: *conceito mata por gasto, peça mata por amostra*. Não são doutrinas rivais; operam em unidades diferentes.
3. **Blacklist anti-IA × sinais canônicos de beat** ("imagine que...", "você sabia que..." são banidos, mas beats campeões pedem essas funções). A arbitragem: **a blacklist bane FORMULAÇÕES robóticas, não FUNÇÕES de beat** — a função permanece e o sinal é reescrito com voz humana e conteúdo concreto ("Imagina não precisar mais furar o dedo três vezes por dia" passa; "imagine que sua vida vai se transformar" não).

Conflito novo que não está na tabela? Ninguém resolve por conta: escala ao Capitão, que abre checkpoint com você.

---

# CAPÍTULO 2 — PRIMEIROS PASSOS — SUA PRIMEIRA CAMPANHA

## O que ter em mãos antes de começar

Separe ANTES de abrir o terminal (economiza idas e vindas no diagnóstico):

- [ ] **O link (ou material) da página de destino do clique** — VSL, landing page, advertorial, quiz, checkout ou WhatsApp. É a pergunta mais importante do diagnóstico e **não pode ser pulada**.
- [ ] Budget de teste da rodada e a meta de CPA/CPL (custo por aquisição / por lead) que fecha a conta
- [ ] Noção da capacidade de produção: alguém grava UGC? Tem avatar de IA? O expert aparece? Só imagem?
- [ ] Insumos existentes, se houver: research pronto, VSL gravada, criativos antigos com métricas, depoimentos

## Antes do primeiro /run

Quatro coisas que evitam susto na primeira campanha:

**1. Prompts de permissão do Claude Code.** O Claude Code pede sua autorização antes de executar certas ações (editar arquivos, rodar comandos). É o comportamento normal de segurança da ferramenta. O squad já vem com um `.claude/settings.json` embarcado que libera o essencial (ler/escrever arquivos do projeto, comandos inofensivos como `ls` e `python3`), então a maioria dos prompts nem aparece. Se aparecer algum pedido extra durante a campanha, pode aprovar com confiança — o squad só trabalha dentro da pasta do projeto e comandos destrutivos estão bloqueados na configuração.

**2. Duração da primeira campanha.** Com o diagnóstico, as aprovações nos gates e a produção do lote, reserve **1h30 a 3h**. Não precisa ficar olhando a tela o tempo todo — o Capitão avisa quando precisa de você.

**3. Rate limit (limite de uso).** Em sessões longas, o Claude pode atingir o limite do seu plano e pausar. **Nada se perde**: o progresso fica gravado no `STATE.json`. Quando o limite liberar, abra o squad de novo e digite `/resume` — a campanha retoma exatamente de onde parou.

**4. Windows.** O squad foi desenhado para macOS/Linux. No Windows, o caminho recomendado é rodar via **WSL** (Windows Subsystem for Linux). Se rodar direto no Windows, funciona, mas alguns comandos de sistema (como a checagem de RAM) podem variar — o Capitão detecta e segue no modo seguro sem travar.

## Abrindo o squad

```bash
cd ~/Documents/maquina-de-anuncios
claude
```

```
/run
```

O **Capitão 🎖️** aparece, lê o `STATE.json` (se já existe missão ativa, ele NÃO reinicia — oferece `/resume`) e começa o **diagnóstico de 8 perguntas**, no máximo 2 por mensagem. Cada resposta liga ou desliga partes do pipeline.

## As 8 perguntas explicadas (com exemplos de resposta)

### Pergunta 1 — TIPO DE MISSÃO

*"Qual é a natureza desta missão?"*

| Opção | Quando escolher | Efeito no pipeline |
|-------|-----------------|--------------------|
| **LANÇAR** (default) | Campanha nova, sem dados anteriores | Pipeline completo: fundação + produção |
| **ITERAR** | Já tenho peças rodando E métricas em mãos | Capitão redireciona para `/rodada` |
| **ESCALAR** | Tenho vencedores comprovados, quero multiplicar | Matriz centrada nos vencedores registrados no `STATE.json` |
| **DIVERSIFICAR** | Vencedores saturando, quero ângulos/públicos novos | Helena refaz o mapa só com ângulos NÃO testados |

> **Exemplo de resposta:** "LANÇAR. Produto novo: encapsulado de colágeno premium, nunca rodou tráfego."

### Pergunta 2 — DESTINO DO CLIQUE (a mais importante)

*"Para onde o clique deste anúncio leva? Me passe o link ou o material do destino."*

Anúncio não vende produto — vende o CLIQUE para um destino. Sem saber o destino, é impossível calibrar o CTA (chamada para ação) e a congruência. **Sem link/material, o gate GA-01 reprova e nada anda.**

| Destino | CTA das peças | Implicação |
|---------|---------------|------------|
| VSL | Tease ("assista ao vídeo") | Anúncio NÃO revela o produto |
| LP/PDP | Direto ou tease | Prova visual pesa mais |
| ADVERTORIAL | Editorial ("leia a matéria") | Zero cara de anúncio de oferta |
| QUIZ | Participação ("descubra em 2 min") | Hook de auto-identificação |
| CHECKOUT | Direto com oferta | Claims de preço entram no compliance |
| WHATSAPP | Conversacional | Peça precisa qualificar antes do clique |

> **Exemplo de resposta:** "VSL. Link: https://ofertaxyz.com.br/vsl — vídeo de 22 minutos, mecanismo 'colágeno tri-hidrolisado'."

### Pergunta 3 — AWARENESS + SOFISTICAÇÃO

*"Em que estágio de consciência o público está (1-5)? E quão saturado de promessas é o mercado (1-5)?"*

**Awareness** = o quanto o público já sabe: 1 (nem sabe que tem o problema) → 5 (só falta a oferta). **Sofisticação** = o quanto o mercado já ouviu promessas: 1 (virgem) → 5 (saturado, cético). Default: 3 / 3.

Isso muda: quais famílias de ângulo a Helena ativa, quantos hooks por nível o Gustavo precisa entregar (≥3 por awareness alvo), e — em sofisticação 4-5 — a Vera **veta promessa direta** nas peças (só mecanismo/curiosidade).

> **Exemplo de resposta:** "Awareness 3 (conhecem colágeno, não conhecem o tri-hidrolisado). Sofisticação 4 — mercado de colágeno está saturado de promessa de pele."

### Pergunta 4 — PLATAFORMAS

*"Onde os anúncios vão rodar?"* — META (Facebook+Instagram, default), TIKTOK, YOUTUBE. Múltipla escolha.

Carrega as specs de cada plataforma (durações, proporção de tela, zonas seguras de texto) — Vitor e Sofia já produzem dentro delas — e as proibições de compliance por plataforma.

> **Exemplo de resposta:** "Meta e TikTok. No Meta, prioridade Reels e Feed."

### Pergunta 5 — CAPACIDADE DE PRODUÇÃO

*"O que o senhor consegue produzir de verdade?"* — UGC REAL / AVATAR IA / EXPERT GRAVA / LOJA FÍSICA / SÓ IMAGEM / EDIÇÃO DISPONÍVEL.

**Esta pergunta filtra a matriz.** Não adianta o squad entregar 20 scripts de UGC (vídeo estilo selfie, de pessoa comum) se ninguém grava:

| Situação | Efeito |
|----------|--------|
| Sem UGC real e sem avatar IA | Corta UGC e reply video da matriz |
| Sem loja física | Corta retail-expose |
| SÓ IMAGEM | Ativa modo `imagem_only` (pula o step de vídeo) |
| Expert grava ou UGC real | Ativa captura de voz de quem grava (voice instillation) |
| Sem edição | Prioriza slideshow e estáticos |

> **Exemplo de resposta:** "Tenho 2 UGC creators contratadas e edição no CapCut. Expert não aparece. Sem loja física."

### Pergunta 6 — INSUMOS EXISTENTES

*"O que já existe pronto que o squad pode aproveitar?"*

| Insumo | O que a máquina faz com ele |
|--------|------------------------------|
| RESEARCH PRONTO | Rita valida e reaproveita; recon reduzido às lacunas |
| VSL PRONTA | Vira corpo modular do Vitor: corpo fixo × N hooks = 1 VSL vira N anúncios testáveis |
| CRIATIVOS ANTIGOS + MÉTRICAS | Dante importa como baseline; hooks vencedores entram no banco já como "vencedor"; perdedores não são re-testados |
| DEPOIMENTOS | Viram blocos de prova social nas peças |
| NENHUM (default) | Recon completo da Rita nas 5 frentes |

> **Exemplo de resposta:** "Tenho a VSL pronta (link acima) e 14 depoimentos em texto no meu Drive."

### Pergunta 7 — BUDGET DE TESTE + META

*"Quanto vai para o teste desta rodada, e qual o CPA/CPL que fecha a conta?"*

```
BUDGET DE TESTE DA RODADA: R$ 6.000
META (CPA alvo):           R$ 90
CPC ESTIMADO (se souber):  R$ 1,50
DURAÇÃO PREVISTA DO TESTE: 10 dias
```

Essa resposta **dimensiona a matriz**: cliques esperados = budget ÷ CPC → peças com decisão estatística possível = cliques ÷ 800. No exemplo: 6.000 ÷ 1,50 = 4.000 cliques → teto de ~5 células de decisão. Matriz maior que o budget banca = matriz reprovada no checkpoint C2. E o CPA alvo vira o número-mestre das regras de kill/scale da rodada.

**Não sabe o CPC?** Não trava: o Dante usa as **medianas de CPC BR por plataforma e nicho** do `benchmarks-ads.yaml` como ponto de partida. A precedência é fixa: CPC informado por você > CPC de campanha sua anterior > mediana da tabela — e o CPC real observado na rodada substitui a mediana imediatamente. A mediana é muleta de partida, nunca verdade permanente.

### Pergunta 8 — COMPLIANCE

*"O nicho é sensível (saúde, finanças, emagrecimento, relacionamento, jogos)? Já houve bloqueio de conta ou reprovação de anúncio?"*

Qualquer SIM ativa o **modo conservador**: blocklist estendida, zero antes/depois e zero atributos pessoais ("você está acima do peso") para Meta, todo claim exige fonte forte — claim sem fonte é CORTADO, não suavizado.

> **Exemplo de resposta:** "Nicho sensível: sim, saúde/estética. Bloqueio: uma reprovação no Meta em 2025 por 'antes e depois'."

## O que acontece depois

1. O Capitão consolida tudo em `output/fundacao/briefing-calibrado.md` e apresenta o **checkpoint C1**: resumo das 8 respostas em bloco + ✅ APROVAR / 🔄 REVISAR / ❌ REJEITAR.
2. Você aprova → Rita Radar assume o recon. Dali em diante o Capitão conduz cada handoff e para APENAS nos checkpoints e nos gates.
3. Ao final da rodada, você recebe o **RESUMO-RODADA** com o lote completo, a matriz de teste e o plano de lançamento — e a instrução exata do que coletar e quando voltar com `/rodada`.

> **Dica:** se você já sabe as 8 respostas, mande tudo na primeira mensagem. O Capitão confirma em bloco único em vez de perguntar uma a uma. Única exceção: a Pergunta 2 sem link/material sempre gera pergunta.

---

# CAPÍTULO 3 — OS 9 AGENTES

## 🎖️ Capitão (Orquestrador-Chefe — Tier 0)

O único agente que fala com você o tempo inteiro. Recebe TODO comando, conduz o diagnóstico, apresenta cada especialista, faz os handoffs (transferências de trabalho em 7 campos: quem, o quê, por quê, com o quê, quando, como, entrega), conduz os 5 checkpoints, verifica os gates e mantém o `STATE.json` atualizado. Na virada de rodada, entrega o RESUMO-RODADA.

**Contrato de comportamento:** chama você de "comandante", fala de si em 3ª pessoa e **nunca opina sobre conteúdo** — quem opina sobre hook é o Gustavo, sobre ângulo é a Helena. O Capitão opina sobre processo.

**Entrega:** `briefing-calibrado.md`, condução de C1-C5, `RESUMO-RODADA.md`, `STATE.json` sempre fiel.

## 📡 Rita Radar (Recon — Tier 1)

Pesquisa e espionagem em **5 frentes**: (1) avatar verbatim — as palavras EXATAS que o público usa, colhidas de comentários e reviews; (2) bibliotecas de anúncios (Meta Ad Library, TikTok Creative Center) — o que os concorrentes estão rodando e há quanto tempo; (3) mineração de comentários/objeções — a matéria-prima dos reply videos; (4) awareness/sofisticação com evidência; (5) **caracterização do destino do clique** — ela LÊ a página real de destino e extrai mecanismo, promessa, awareness assumido e modo de CTA.

**Entrega:** `recon-criativos.md`, `avatar-verbatim.md`, `destino-do-clique.md` (a referência do gate de congruência para TODAS as peças da campanha). Roda como subagente, com busca e leitura de páginas web.

## 🧭 Helena Ângulo (Estrategista de Ângulos — Tier 1)

Transforma a fundação da Rita em plano de ataque: cruza **13 ângulos de headline × nível de awareness × 6 eixos de variação** e prioriza. Produz o mapa de ângulos (com o código de 3 letras que entra no ID de cada peça), o brief de criativos (~12 seções) e o **dimensionamento da matriz**: quantas peças, em quais formatos, em quais ângulos — dentro do teto que o budget banca.

**Helena decide ONDE atirar. Ela não escreve peça, não gera hook, não faz arte.**

**Entrega:** `mapa-de-angulos.md`, `brief-de-criativos.md`.

## 🏛️ Estêvão Estrutura (Modelador de Arquiteturas — Tier 1)

O agente que dá nome à v2.0. Fica **entre a Helena e a produção** (step 03b, antes do C2). Dado o ângulo × destino × nicho, ele SELECIONA a arquitetura validada da biblioteca de esqueletos campeões (7 arquétipos, de anúncios de 700K a 16M de views) que melhor casa com o cruzamento **nicho × awareness × formato**, e faz a **modelagem**: engenharia reversa do esqueleto vencedor → re-skin beat-a-beat para o seu produto. Para cada beat da sequência campeã, uma linha mapeando a FUNÇÃO ao skin do produto. Marca os **4 invariantes** explicitamente, deixa o **slot de hook em aberto** (para o Gustavo preencher) e calibra o mecanismo (MUP/MSOL) para não cair em promessa impossível.

**Estêvão é engenheiro reverso, não criador — ele não escreve a copy final.** Entrega o esqueleto preenchível (um blueprint por peça-mãe: ângulo × arquétipo × formato), com cada arquétipo rastreado à fonte que o validou e os arquétipos descartados registrados com o motivo. Seu blueprint pré-alimenta o gate GA-09 da Vera.

**Entrega:** `blueprints-arquitetura.md`.

## 🪝 Gustavo Gancho (Hook Master — Tier 1)

O agente mais distintivo da máquina. ANTES de qualquer peça, gera o **hook bank: mínimo 80 hooks em mínimo 10 categorias psicológicas** (gate GA-02). Grava tudo em `output/hook-bank.md` — arquivo **persistente**, que sobrevive entre rodadas. Na rodada N, vira curador: atualiza o status de cada hook (novo / em-teste / vencedor / perdedor / descartado) com a métrica que o julgou, expande a partir dos vencedores e queima os perdedores.

**Não escreve peça — escreve o estoque de aberturas que Vitor e Sofia consomem.**

**Entrega:** `output/hook-bank.md` (80+ hooks numerados — o número vira o `H07` do ID da peça).

## 🎬 Vitor Vídeo (Roteirista de Vídeo — Tier 1)

Todos os scripts de vídeo do lote, sempre com **shot list e tempos** (o que aparece na tela, segundo a segundo): UGC/selfie, reply video 32-42s (vídeo-resposta com o sticker do comentário na tela), retail-expose 15s (preço de loja exposto vs oferta própria), vídeo-ad modular 1-4 min (corpo fixo × N hooks — cada corpo nasce com ≥3 hooks alternativos), slideshow e o novo **Reaction Ads** (vídeo de reação em Picture-in-Picture, com 5 ângulos de reação: Choque, Ironia, Ensino, Anúncio e Prova). Na v2.0 o Vitor produz **sobre o blueprint do Estêvão** — o esqueleto de beats já vem mapeado, e ele preenche cada beat com o skin do produto em vez de montar do zero. Regra de ouro: **assumir MUTE** — texto on-screen carrega a mensagem sozinho, porque a maioria assiste sem som.

**Entrega:** `output/rodada-NN/scripts-video.md`.

## 🖼️ Sofia Estática (Criadora de Ads de Imagem — Tier 1)

Designer-copywriter híbrida: em ad de imagem, **copy e arte não se separam**. Cada peça dela é atômica — headline + primary text + CTA + direção visual + **prompt de geração de imagem pronto** (Midjourney/Flux) + specs por placement. Formatos: estático único, carrossel (3-5 cards com arco narrativo) e imagem estilo advertorial.

**Entrega:** `output/rodada-NN/ads-imagem.md`. Trabalha em paralelo com o Vitor.

## 🎯 Dante Dados (Estrategista de Teste — Tier 1)

O homem dos números, nas duas pontas. Na produção: **matriz de teste** (o que testa contra o quê), **nomenclatura** (ID único `R{rodada}-{angulo}-{formato}-{hook}` em toda peça — gate GA-07) e **plano de lançamento** (estrutura de campanha, budget por célula, thresholds de decisão de 800-1000 cliques, pares safe/intrigante). Na iteração: importa suas métricas, faz o parse do CSV do gerenciador e entrega o **diagnóstico kill/scale/iterate** peça a peça, sempre citando a regra aplicada.

**Entrega:** `matriz-de-teste.md`, `plano-de-lancamento.md`, `metricas-importadas.md`, `diagnostico-performance.md`.

## 🛡️ Vera Veredito (Revisora de Lote — Tier 1)

O último filtro antes da matriz. Avalia as 30-50+ peças do lote em **baterias, em ordem fixa, sobre 100% das peças**: (1) filtro anti-IA — blacklist de 131 termos com cara de texto de máquina (GA-04); (2) compliance/claims por plataforma × nicho (GA-05); (3) **congruência criativo→destino** contra o `destino-do-clique.md` — na v2.0 este é o gate **PRIMÁRIO** com poder de veto (GA-06); (4) **congruência estrutural** — os 4 invariantes dos campeões contra o blueprint do Estêvão (GA-09); (5) **essenciais Makepeace** — desejo + USP + urgência + ação (GA-10); (6) rubrica de 10 critérios de qualidade.

**Verdict POR PEÇA: APPROVE / FIX / KILL** — e veredito do lote. Se mais de 20% do lote falha no anti-IA, ela devolve o lote INTEIRO ao autor. Uma peça pode passar no anti-IA e cair na congruência, ou ter os 4 invariantes (GA-09) e ainda faltar urgência (GA-10): as baterias falham independentemente.

**Entrega:** `output/rodada-NN/review-vera.md`.

---

# CAPÍTULO 4 — O PIPELINE PASSO A PASSO

## Visão geral

```
FUNDAÇÃO (1x por campanha)
  01 [C1] → 02 [GA-01] → 03 → 03b → 04 [C2]

PRODUÇÃO EM LOTE (1x por rodada)
  05 [GA-02] → 06 [C3] → 07 ‖ 08 [GA-03] → 09 [GA-04/05/06/09/10] → 10 [GA-07] → 11 [C4] → 12

ITERAÇÃO (/rodada)
  R1 [GA-08] → R2 → R3 [C5] → volta ao 05
```

Rodada 1 tem **4 checkpoints** (C1, C2, C3, C4). Rodadas seguintes têm **2** (C5 + C4) — o C3 é pulado porque a poda de hooks já foi aprovada no C5.

## FASE 1 — FUNDAÇÃO (steps 01-04, com o 03b)

### Step 01 — Diagnóstico `[C1]` (Capitão)

As 8 perguntas do Capítulo 2. Output: `output/fundacao/briefing-calibrado.md`.

**O que você decide no C1:** confirmar as 8 respostas em bloco. Cheque em especial: o link do destino está certo? O budget e a meta de CPA são os reais? A capacidade de produção declarada é o que você CONSEGUE entregar (não o que gostaria)? Opções: ✅ APROVAR / 🔄 REVISAR / ❌ REJEITAR.

### Step 02 — Recon (Rita Radar)

Rita executa as 5 frentes e caracteriza o destino do clique. O gate **GA-01** valida aqui que `destino-do-clique.md` saiu completo (5 campos). Outputs: `recon-criativos.md`, `avatar-verbatim.md`, `destino-do-clique.md`.

### Step 03 — Mapa de Ângulos (Helena Ângulo)

Helena cruza ângulos × awareness × eixos de variação, prioriza, atribui código de 3 letras a cada ângulo e dimensiona a matriz dentro do budget. A matriz agora ganha também as dimensões **FORMATO** (coluna explícita — 15 formatos) e **ARQUÉTIPO** (o esqueleto validado, modelado no step seguinte pelo Estêvão). Outputs: `mapa-de-angulos.md`, `brief-de-criativos.md`.

### Step 03b — Modelagem de Arquitetura (Estêvão Estrutura)

**Novo passo da v2.0.** Antes de o Capitão levar a estratégia ao C2, o Estêvão modela as arquiteturas. Para cada ângulo priorizado pela Helena, ele roteia o cruzamento nicho × awareness × formato, escolhe o arquétipo validado (entre os 7), re-skinna o esqueleto beat-a-beat para o produto, marca os 4 invariantes e deixa o slot de hook em aberto. Registra os arquétipos descartados com o motivo. Output: `blueprints-arquitetura.md` (um blueprint por peça-mãe). Esse arquivo vira o esqueleto que Vitor e Sofia usam na produção (steps 07-08) e a referência do gate GA-09 na review.

### Step 04 — Aprovar Estratégia `[C2]` (Capitão)

**O que você decide no C2 — research + ângulos + ARQUITETURAS + formatos + matriz aprovados JUNTOS:**

- O avatar verbatim soa como seu cliente real fala? (Se soa como release de agência, mande revisar.)
- A caracterização do destino bate com a página que você conhece?
- Os ângulos priorizados fazem sentido para o seu mercado? Algum que você já testou e morreu?
- **As arquiteturas escolhidas convencem?** Cada arquétipo re-skinado vem rastreado à fonte que o validou (ex.: "Arq. 1 — Intestino 15M"). Se um esqueleto não casa com o seu destino/formato, é aqui que se troca.
- **A matriz cabe no budget?** Confira o teto: cliques esperados ÷ 800 = células de decisão possíveis. Matriz maior que isso = teste sem conclusão.

Este é o checkpoint mais barato para corrigir rumo: depois daqui, tudo é produção em cima dessa estratégia (e sobre esses esqueletos).

## FASE 2 — PRODUÇÃO EM LOTE (steps 05-12)

### Step 05 — Hook Bank `[GA-02]` (Gustavo Gancho)

Gustavo gera 80+ hooks em 10+ categorias, ≥5 por categoria, zero duplicatas semânticas, ≥3 por nível de awareness. Gate GA-02 conta literalmente. Output: `output/hook-bank.md` (persistente).

### Step 06 — Aprovar Hooks `[C3]` (Capitão)

**O que você decide no C3 — poda e favoritos:**

- **Podar categorias** que não servem à sua marca (ex.: você não quer tom de medo? Corte a categoria inteira).
- **Marcar favoritos** — os hooks que você quer garantir no lote.
- `/next` sozinho NÃO basta aqui: o Capitão pede sua escolha explícita antes de avançar.

Não precisa ler 80 hooks um a um: leia por categoria, corte o que não é sua voz, estrele 10-15.

### Steps 07 ‖ 08 — Produção em Paralelo `[GA-03]` (Vitor + Sofia)

Vitor escreve os scripts de vídeo (step 07) e Sofia os ads de imagem (step 08) **em paralelo**, ambos consumindo o hook bank podado e o brief. O gate GA-03 avalia o lote combinado: ≥30 peças (ou o nº dimensionado no C2), ≥3 ângulos, ≥3 hooks por corpo de vídeo, toda peça "intrigante" com par "safe". Outputs: `scripts-video.md`, `ads-imagem.md`.

Nos modos `imagem_only` / `video_only`, o step do outro formato é pulado e o gate avalia só o formato produzido.

### Step 09 — Review de Lote `[GA-04/05/06/09/10]` (Vera Veredito)

As baterias da Vera sobre 100% das peças: anti-IA (GA-04), compliance/claims (GA-05), congruência criativo→destino (GA-06, **gate primário com veto**), congruência estrutural / 4 invariantes (GA-09), essenciais Makepeace (GA-10) e a rubrica de 10 critérios. Todas rodam na mesma passada, mas falham independentemente. Cada peça sai com verdict: **APPROVE** (entra na matriz), **FIX** (volta ao autor com a correção exata) ou **KILL** (não vale consertar). Output: `review-vera.md`.

### Step 10 — Matriz e Lançamento `[GA-07]` (Dante Dados)

Dante monta a matriz de teste com as peças aprovadas, atribui o ID único a cada uma (GA-07: sem ID não entra no plano) e escreve o plano de lançamento: estrutura de campanha, budget por célula, thresholds de 800-1000 cliques, pares safe/intrigante lado a lado. Outputs: `matriz-de-teste.md`, `plano-de-lancamento.md`.

### Step 11 — Entrega `[C4]` (Capitão)

**O que você decide no C4:** o Capitão apresenta o RESUMO-RODADA — o lote inteiro, os verdicts da Vera, a matriz e o plano. Você aprova a entrega e assume o lançamento (subir os anúncios é com você; o plano diz exatamente como). Output: `RESUMO-RODADA.md`.

### Step 12 — Standby de Métricas (Capitão)

O pipeline entra em `WAITING_METRICS`. O Capitão instrui: **o que coletar** (as colunas do template de leitura de métricas) e **quando voltar** (≥800-1000 cliques agregados OU ≥72h com o spend mínimo do plano). Você lança, deixa rodar, e volta com `/rodada`.

## FASE 3 — ITERAÇÃO (steps R1-R3) — detalhada no Capítulo 6

R1 importa suas métricas (gate GA-08), R2 entrega o diagnóstico kill/scale/iterate, R3 é o **checkpoint C5** onde você escolhe a rota da próxima rodada. Depois, o ciclo volta ao step 05 com escopo podado.

---

# CAPÍTULO 5 — OS 10 GATES EXPLICADOS

## O que é um gate (e por que ele não é burocracia)

Gate é uma trava **automática com critério numérico** — diferente do checkpoint, não pede sua opinião. Gate existe porque, em produção de lote, um erro barato vira caro multiplicado por 50 peças: um hook bank raso contamina a rodada inteira; uma peça sem ID vira métrica órfã; um claim proibido derruba a conta.

Mecânica única para todos:

```
GATE PASSA → registro no STATE.json (números verificados) → pipeline avança
GATE FALHA → pipeline PAUSA (BLOCKED_BY_GATE)
           → quem corrige recebe o DELTA EXATO (o que falta, em números)
           → corrigiu → o MESMO gate re-executa. Não há avanço "provisório".
```

## Gate a gate

### GA-01 — Destino Caracterizado (step 01 → 02)

**Por que existe:** sem destino, Helena não mapeia ângulos e Vera não valida congruência. É o alicerce.
**O que checa:** `destino-do-clique.md` com 5 campos — URL/material, mecanismo, promessa, awareness assumido da página, modo de CTA (tease vs direto).
**Quando bloqueia:** faltou o link na Pergunta 2 → o Capitão pede a você e pausa. A caracterização da Rita saiu incompleta → volta para a Rita com a lista dos campos ausentes.
**O que VOCÊ faz:** entregue o link ou material equivalente (roteiro da VSL, prints da página). Não existe contorno.

### GA-02 — Volume de Hooks (step 05)

**Por que existe:** o hook é a alavanca de maior ROI da peça; banco raso = rodada fraca desde a origem.
**O que checa:** ≥80 hooks, ≥10 categorias, ≥5 por categoria, 0 duplicatas semânticas, ≥3 por nível de awareness. Mínimo degradado: 60/8, **apenas** com justificativa gravada no STATE (ex.: nicho estreito comprovado no recon).
**Quando bloqueia:** o C3 não abre; Gustavo recebe o delta ("faltam 12 hooks, 2 categorias, 1 hook de awareness 2") e completa.
**O que VOCÊ faz:** normalmente nada — é entre o Capitão e o Gustavo. Se aparecer o mínimo degradado 2 rodadas seguidas, é sinal de exaustão de ângulo: hora de acionar a Helena (rota B do C5).

### GA-03 — Variação do Lote (steps 07-08)

**Por que existe:** lote sem variação real não é teste, é aposta única fantasiada de teste.
**O que checa:** a matriz aprovada no C2 foi cumprida — ≥30 peças, ≥3 ângulos, ≥3 hooks por corpo de vídeo, par safe/intrigante registrado em cada peça ousada.
**Quando bloqueia:** a Vera não inicia review de lote incompleto. O autor do formato deficitário completa; déficit de ângulo escala para a Helena.

### GA-04 — Anti-IA (step 09)

**Por que existe:** texto com cara de IA mata autenticidade — e anúncio (especialmente UGC) vive de parecer gente.
**O que checa:** filtro de autenticidade (blacklist de 131 termos) em 100% das peças.
**Quando bloqueia:** peça com falha → FIX. **Mais de 20% do lote com falha → o lote INTEIRO volta ao autor** antes de qualquer scoring — falha sistêmica se corrige na fonte, não peça a peça.

### GA-05 — Compliance/Claims (step 09)

**Por que existe:** claim sem fonte ou termo proibido não é risco de performance — é risco de CONTA.
**O que checa:** todo claim (afirmação de resultado/benefício) com fonte no mapa de claims; zero termos proibidos por plataforma × nicho; antes/depois e atributos pessoais checados para Meta. Com Pergunta 8 = SIM, roda em modo conservador (claim sem fonte é cortado, não suavizado).
**Quando bloqueia:** peça → FIX ou KILL; não segue para a matriz. Se o problema for falta de fonte, a Rita pode ser acionada para buscar a prova.

### GA-06 — Congruência Criativo → Destino (step 09) ⭐ [GATE PRIMÁRIO]

**Por que existe:** o clique caro é o que não converte — anúncio prometendo X para uma página que entrega Y queima budget e confiança. Na v2.0 este NÃO é "mais um" critério da rubrica: é o **eixo estruturante** da review, com **poder de veto**. O anúncio é uma PONTE — se o criativo promete o que o destino não entrega, a conversão é nula independentemente da qualidade visual. Uma peça bonita, bem escrita e com nota alta na rubrica, mas incongruente com o destino, **REPROVA** — a nota não a salva.
**O que checa:** mesmo mecanismo/promessa do `destino-do-clique.md`; awareness do criativo ≤ awareness da página; CTA compatível (tease vs direto — vender o clique vs vender a solução).
**Quando bloqueia:** peça incongruente → FIX; não entra na matriz, independentemente da nota. Incongruência repetida num ângulo inteiro = problema de estratégia → Helena.

### GA-07 — Nomenclatura (step 10)

**Por que existe:** peça sem ID é dinheiro sem extrato. Na rodada seguinte, a métrica precisa voltar para o pipeline sabendo qual rodada/ângulo/formato/hook julga.
**O que checa:** toda peça com ID único `R{rodada}-{angulo}-{formato}-{hook}` (ex.: `R01-CUR-UGC-H07`).
**Quando bloqueia:** sem ID, a peça não entra no plano de lançamento. Correção é do Dante, automática.

### GA-08 — Dados Mínimos (step R1)

**Por que existe:** decidir kill/scale sobre amostra pequena é decidir sobre ruído.
**O que checa:** ≥800-1000 cliques agregados no lote OU ≥72h no ar com o spend mínimo do plano.
**Quando bloqueia:** o Dante responde **"dados insuficientes — aguardar"** com o delta exato (quantos cliques/horas faltam) e o pipeline permanece em `WAITING_METRICS`. Não é teimosia: é a régua que protege seus vencedores de morrerem cedo e seus perdedores de escalarem.

### GA-09 — Congruência Estrutural / 4 Invariantes (step 09) — NOVO na v2.0

**Por que existe:** um anúncio sem a espinha campeã é estruturalmente um ❌ — desperdício de budget garantido. Este gate mede se a peça tem o "código genético" dos vencedores, conferido contra o blueprint que o Estêvão modelou.
**O que checa (os 4 invariantes):** (1) hook contrarian/curiosidade que quebra crença nos 3s; (2) invalidação de soluções anteriores antes de vender; (3) mecanismo nomeado (MUP e/ou MSOL); (4) prova + inimigo comum + escassez no fecho.
**Regra de contagem:** falta 1 invariante → verdict FIX + flag "risco de virar ❌"; faltam 2 ou mais → provável KILL (monólogo emocional sem esqueleto). A Vera devolve a lista EXATA de invariantes ausentes; falha sistêmica em vários scripts escala para o Estêvão revisar o blueprint ou a Helena o ângulo.

### GA-10 — Essenciais Makepeace (step 09) — NOVO na v2.0

**Por que existe:** GA-09 mede ESTRUTURA (a espinha existe?); GA-10 mede PERSUASÃO (a peça faz vender?). São eixos ortogonais — uma peça pode ter os 4 invariantes e ainda não vender por faltar urgência ou USP.
**O que checa (os 4 essenciais):** (1) **Desejo** — fala a uma emoção dominante e cria/intensifica o desejo pelos benefícios tangíveis; (2) **USP / promessa única** — deixa claro por que ESTA solução é a única a considerar; (3) **Urgência** — o prospect sente que é urgente agir agora; (4) **Ação** — CTA claro e caminho de compra.
**Quando bloqueia:** peça que falha em QUALQUER UM dos 4 essenciais é reprovada (FIX; se o buraco for na proposta inteira, KILL) — não entra na matriz. A Vera aponta QUAL essencial falta.

## "Posso pular um gate?"

**Não.** Se você insistir, o Capitão registra o pulo no `STATE.json` (gate, motivo, timestamp) e avisa explicitamente a consequência — ex.: pular o GA-08 = decisões de kill/scale sobre ruído estatístico. O registro existe para que, quando a rodada der errado, o diagnóstico saiba onde a régua foi quebrada.

---

# CAPÍTULO 6 — O MODO RODADA

## O ciclo de recarga

A rodada N é onde a máquina deixa de atirar e passa a **corrigir a mira**. Você lançou o lote (C4), o step 12 deixou o pipeline em `WAITING_METRICS`, os anúncios rodaram. Agora:

```
/rodada
```

Pré-condições que o Capitão valida antes de acionar qualquer agente: `pipeline.status = WAITING_METRICS` e rodada anterior entregue (peças > 0, RESUMO-RODADA gravado). Se o estado for outro, ele aponta o comando certo (`/run` ou `/resume`) — não força a entrada.

## Passo 1 — Coletar as métricas (o que trazer)

**Quando voltar:** com ≥800-1000 cliques agregados OU ≥72h de veiculação com o spend mínimo do plano (gate GA-08).

**Formato 1 — Template de coleta** (preenchimento manual, 1 linha por peça):

```markdown
# Métricas — Rodada R[NN]

PERÍODO: [data início] a [data fim] ([N] dias)
PLATAFORMA(S): [Meta / TikTok / YouTube]
SPEND TOTAL: R$ [valor] | CLIQUES TOTAIS: [n] | META (CPA/CPL): R$ [valor do briefing]

| ID | Spend (R$) | Impressões | Cliques | CTR (%) | Hook rate 3s (%) | Watch time médio (s) | CPC (R$) | CPA/CPL (R$) | Conversões | Frequência |
|----|-----------|------------|---------|---------|------------------|----------------------|----------|--------------|------------|------------|
| R01-CUR-UGC-H07 | | | | | | | | | | |
| R01-MED-IMG-H23 | | | | | | — | | | | |
```

Regras de preenchimento:
- **ID** = o ID de nomenclatura. Linha sem ID válido é excluída do diagnóstico.
- **Hook rate 3s** = reproduções de 3 segundos ÷ impressões (quantos % pararam para ver). Só vídeo; estáticas marcam `—` em hook rate e watch time.
- Campo **vazio ≠ zero**: vazio = "sem dado"; zero = "zero conversões".

**Formato 2 — CSV do gerenciador** (o caminho preguiçoso e correto): exporte do Meta Ads / TikTok Ads Manager e cole dentro de um bloco de código. O Dante faz o parse casando `Ad name` → ID (por isso o nome do anúncio no gerenciador COMEÇA com o ID — Capítulo 10). Mesmo ID em várias campanhas/adsets é agregado automaticamente.

## Passo 2 — R1: importação `[GA-08]`

Antes de qualquer gate, o Dante roda um **sanity check aritmético** nos seus números — porque métrica colada à mão erra, e um dígito trocado inverte um KILL/SCALE com selo de rigor. Ele recomputa as métricas derivadas (CTR, CPC, CPA) a partir dos valores brutos e confronta com o que você informou: **divergência acima de 20% ou valor implausível vira FLAG**, e dado com flag **não entra no diagnóstico sem a sua confirmação explícita**. Dado suspeito não vira veredicto.

Depois, ele grava `metricas-importadas.md` com: resultado do sanity check, status do GA-08 (PASS/FAIL com o delta), agregados do lote, tabela por peça, seção "Fora de nomenclatura" (linhas sem ID válido — não entram no diagnóstico) e pendências de dado.

## Passo 3 — R2: o diagnóstico kill/scale/iterate (modo ANDROMEDA)

### O modo ANDROMEDA — a matemática do volume

Na v2.0, o diagnóstico do Dante opera em modo **ANDROMEDA**, uma postura de operação em escala com três réguas duras:

- **Volume de teste vence intuição:** o alvo é **50+ criativos por semana**. Paid Media é matemática, não arte — quanto mais espinha campeã testada, mais rápido o vencedor aparece.
- **Kill em duas camadas — a regra única da máquina:** *conceito mata por GASTO, peça mata por AMOSTRA.* Um **CONCEITO novo** (ângulo/arquitetura de que nenhuma variação converteu ainda) morre quando o gasto agregado atinge **3,5-4× o CPA-alvo (a meta do briefing) sem nenhuma conversão** — hipótese refutada, sem "esperar mais um pouco". Uma **PEÇA/variação sobre corpo já validado** só recebe veredicto com a amostra do GA-08 (800-1000 cliques) — matar cedo é jogar fora vencedor por ruído. Exceção transversal: reprovação de compliance mata qualquer unidade na hora, sem amostra nem gasto. O Dante classifica cada linha da matriz (conceito-novo ou variação-de-validado) ANTES do lançamento e cita a régua em todo veredicto.
- **CAC sob controle:** o alvo é **CAC < 1/3 do LTV**. Acima disso, a unidade não fecha — não adianta escalar volume sobre economia quebrada.

**O Loop de Morte — a decisão contraintuitiva.** Quando um criativo morre porque a **promessa está inflada** (nome de mecanismo "chiclete", claim grande demais, prazo mágico), a tentação é suavizar a promessa. ANDROMEDA faz o oposto: **mexe no FORMATO/arquétipo, não na promessa.** Você mantém a promessa acreditável e troca o esqueleto por outro (Podcast → Reaction, Arq. 1 → Arq. 5). Se um arquétipo inteiro se esgota, o diagnóstico re-convoca o Estêvão para remodelar (rota (e) do C5). Trocar a promessa a cada morte destrói a acreditabilidade que a peça já construiu; trocar o esqueleto preserva a promessa e testa uma nova espinha.

### Como ler os benchmarks que o Dante usa

| Métrica | Régua | Fonte |
|---------|-------|-------|
| Watch time médio (vídeo) | 22s = fraco / 54s = bom / 2min = excelente | `[fonte: EXTRACT-MOD-14-16.md]` |
| Amostra por decisão | 800-1000 cliques antes de matar ou escalar | `[fonte: EXTRACT-EVALDO-S09-11.md]` |
| Hook rate | de 20% para 60% = audiência downstream 3x maior | `[fonte: EXTRACT-MOD-04-08.md]` |
| TikTok | 80% do público decide em <30s — a peça se julga pelo que acontece até 30s | `[fonte: EXTRACT-MOD-09-13.md]` |

### A ordem do diagnóstico (vídeo)

O Dante diagnostica **na ordem hook → corpo → CTA → escala** — porque quem morre primeiro é quase sempre o hook, não a peça:

```
1. Hook rate 3s < 20%?                → problema é o HOOK  → ITERATE (re-hook: mesmo corpo, novo hook)
2. Hook ok, watch time < 22s?         → problema é o CORPO → ITERATE (Vitor revisa os blocos pós-hook)
3. Watch time ≥ 54s, sem conversão?   → problema é CTA/congruência → ITERATE (revisar CTA; checar destino)
4. CPA/CPL ≤ meta com amostra válida? → SCALE
```

Estáticas não têm hook rate/watch time: o diagnóstico é por CTR (headline/arte), CPC e CPA contra a mediana do lote.

### Os três veredictos

**KILL — matar.** CPA > 2x a meta APÓS uma iteração de re-hook; vídeo fraco com 2 hooks já testados sobre o corpo; estática no quartil inferior de CTR com CPA acima da meta; peça rejeitada/bloqueada pela plataforma (kill imediato, sem esperar amostra). O hook morto vai para o banco como "perdedor" — não é re-testado.

**SCALE — escalar.** CPA ≤ meta com amostra válida. Repetir o vencedor muitas vezes vale mais que criar 50 anúncios novos. Atenção às duas pegadinhas: peça "intrigante" com CTR alto só escala se a CONVERSÃO se mantém vs o par safe (clickbait que não converte não escala); e frequência > 3x pede duplicação com novo hook ANTES da fadiga.

**ITERATE — corrigir e re-testar.** O caso mais comum. Re-hook (troca SÓ o hook, mantém o corpo); revisão de corpo (mantém os 2 melhores hooks); ou revisão de ângulo quando TODAS as peças de um ângulo têm CTR bom e conversão ruim — aí o problema é congruência com o destino, e quem entra é a Helena.

> **O caso que calibra a régua — SleepGram:** hook com 22s de watch time e breakeven em $60k de spend; trocaram APENAS o hook e o ROI foi a 94% no dia seguinte `[fonte: EXTRACT-MOD-14-16.md]`. Moral: **antes de matar um vídeo, teste um re-hook.**

Todo veredicto cita a regra aplicada (K1-K4, S1-S4, I1-I7) — decisão sem regra citada é opinião, e opinião não roda budget. Empate ou dado ambíguo = manter a peça mais 1 ciclo até fechar a amostra.

O R2 também atualiza os ativos persistentes: `hook-bank.md` (status por hook + métrica que o julgou), `aprendizados.md` (append das decisões) e o `STATE.json`.

## Passo 4 — C5: as 5 rotas da próxima rodada

O Capitão apresenta o diagnóstico e você escolhe a direção:

| Rota | Quando escolher | O que acontece |
|------|-----------------|----------------|
| **(a) Iterar vencedores** (default) | O diagnóstico achou vencedores e iterações claras | Volta ao step 05 com escopo podado: Gustavo expande os hooks vencedores (5-10 variações de cada), perdedores fora |
| **(b) Novo ângulo** | Exaustão de ângulo: tudo de um ângulo morreu, ou GA-02 degradado 2 rodadas seguidas | Helena refaz o mapa (step 03) só com ângulos NÃO testados, antes do step 05 |
| **(c) Novo recon** | O problema é de informação: avatar mudou, concorrente novo, destino trocou | Rita refaz o recon (step 02) antes do step 03 |
| **(d) Escalar** | Vencedores sobrando, teste concluído | Dante replaneja budget direto no step 10 — sem produzir peça nova |
| **(e) Nova arquitetura** | Exaustão de arquétipo (Loop de Morte): o esqueleto atual saturou, mas a promessa continua boa | Estêvão refaz o step 03b — troca o esqueleto/formato **mantendo a promessa acreditável** — antes do step 05 |

Aprovada a rota: `rodada_atual += 1`, novo diretório `output/rodada-NN/` criado, e a produção da rodada seguinte pula o C3 (a poda de hooks já foi decidida aqui).

---

# CAPÍTULO 7 — HOOK BANK E APRENDIZADOS — OS ATIVOS QUE CRESCEM

A maioria dos outputs vive dentro de `output/rodada-NN/` e morre com a rodada. **Três ativos vivem fora e crescem com o uso** — eles são o patrimônio da máquina:

## `output/hook-bank.md` — o estoque de munição

Criado no step 05 da rodada 1, atualizado em TODA rodada. Cada hook tem número (que entra no ID das peças), categoria psicológica, nível de awareness e um **status de ciclo de vida**:

```
novo → em-teste → vencedor
                → perdedor  (não re-testar)
     → descartado (podado no C3 antes de rodar, OU perdedor em ≥2 peças/formatos)
```

Regras que mantêm o banco vivo:

- Hook julgado é hook atualizado **na mesma sessão** — banco desatualizado quebra a rodada seguinte.
- Todo vencedor/perdedor carrega **a métrica que o julgou** (ex.: "vencedor — hook rate 41%, CPA R$62 em R01-CUR-UGC-H07").
- Vencedor gera filhotes: na rodada seguinte o Gustavo produz 5-10 variações de cada hook vencedor.
- Perdedor não volta. Mas hook de um corpo morto (K2) volta a "em-teste" — pode servir a outro corpo.
- A skill `/hook-blitz` também deposita aqui (status "novo", origem "hook-blitz").

Depois de 3-4 rodadas, este arquivo vale mais que qualquer swipe file genérico: é um banco de aberturas **julgadas pelo SEU público, com números**.

## `output/aprendizados.md` — a memória do tráfego

Append-only (só cresce, nunca se apaga): a cada R2, o Dante registra as decisões e os padrões — "ângulo X com formato IMG morreu 2x", "termo Y causou rejeição no Meta", "UGC da creator A supera a B em hook rate consistentemente". É o que impede a máquina (e você) de pagar duas vezes pela mesma lição.

## `output/fundacao/` — a estratégia de base

Briefing, recon, avatar verbatim, destino, mapa de ângulos e brief de criativos. Feita 1x por campanha e **reaproveitada em todas as rodadas** — só é refeita quando o diagnóstico indica exaustão de ângulo (rota b) ou lacuna de informação (rota c).

## O espelho no `STATE.json`

O bloco `hook_bank` do STATE guarda os contadores (total / testados / vencedores / descartados) e `rodadas[].vencedores` lista os IDs vencedores por rodada — é o que permite ao `/status` responder com números e à missão ESCALAR centrar a matriz nos vencedores.

---

# CAPÍTULO 8 — SKILLS AVULSAS

Três skills rodam **sem o Capitão e sem pipeline** — direto no especialista, para necessidades pontuais. A regra geral: **avulsa é para UMA necessidade agora; lote é `/run`.** Avulsa não passa por gates (exceto as travas internas da própria skill) — o que sai dela não tem o selo da Vera.

## `/hook-blitz` 🪝 (Gustavo Gancho)

**O que faz:** 30 hooks para um produto/ângulo informado, com os frameworks do Gustavo. Se `output/hook-bank.md` existe, os hooks entram no banco persistente (status "novo", origem "hook-blitz"); senão, entrega no chat e sugere criar o banco.

**Use quando:** precisa de aberturas AGORA para um criativo urgente; quer testar um ângulo novo antes de decidir se ele merece entrar no mapa da Helena; quer recarregar categorias fracas do banco entre rodadas.

**NÃO use quando:** quer o hook bank oficial de 80+ (é o step 05, via `/run`); quer curadoria pós-métricas (é `/rodada`); quer a peça inteira (Gustavo entrega hooks, não peças).

## `/reply-videos` 🎬 (Vitor Vídeo)

**O que faz:** série de reply videos de 32-42s — vídeo-resposta com o **sticker do comentário real na tela** — a partir de comentários/objeções que você cola. Default: 12 objeções. Excelente munição de retargeting para audiência morna (quem já viu seu anúncio e não comprou).

**Use quando:** você tem comentários/objeções reais em mãos (do gerenciador, do perfil, do WhatsApp) e quer os roteiros prontos para gravar.

**NÃO use quando:** não tem NENHUM comentário real (colete primeiro, ou rode `/run` — a Rita minera objeções na fundação); quer o lote completo de vídeo da rodada (step 07).

## `/retail-expose` 🎬 (Vitor Vídeo)

**O que faz:** shot list de vídeo de 15 segundos expondo o preço de loja/varejo vs sua oferta no canal próprio, em tom "forbidden/insider" ("vou me meter em encrenca por mostrar isso..."). Inclui ≥3 variações de hook + par safe. Neste formato, o texto on-screen É o script.

**Use quando:** produto físico com presença no varejo (ou concorrente direto de prateleira), discrepância de preço real e filmável, e oferta superior no seu canal (TikTok Shop / Shopify / checkout).

**NÃO use quando:** a comparação de preço não é verificável (não se improvisa prova); o destino é tease (VSL/advertorial) — retail-expose é CTA direto de oferta.

---

# CAPÍTULO 9 — TROUBLESHOOTING

## "O pipeline parou com BLOCKED_BY_GATE"

Comportamento normal, não defeito. Rode `/status`: o Capitão mostra **qual gate falhou, o delta exato e quem corrige**. Na maioria dos casos a correção é interna (Gustavo completa hooks, Dante atribui IDs) e você só acompanha. Os gates que dependem de VOCÊ: GA-01 (falta o link/material do destino) e GA-08 (faltam dados). O mesmo gate re-executa após a correção — não existe avanço provisório.

## "Rodei /rodada e o Dante disse 'dados insuficientes — aguardar' (GA-08)"

O lote não atingiu 800-1000 cliques agregados nem 72h com o spend mínimo. O Dante informa o delta ("faltam 340 cliques ou 31h"). O que fazer: **deixar rodar** e voltar depois. O que NÃO fazer: insistir para decidir assim mesmo — kill/scale sobre amostra pequena mata vencedor lento e escala sorte. Se o problema é budget baixo demais para gerar amostra, o ajuste é na PRÓXIMA matriz (menos células, mais cliques por célula — regra DB-005: reduz-se a matriz, nunca a régua de 800).

## "A Vera devolveu o lote inteiro"

Mais de 20% das peças falharam no filtro anti-IA (GA-04). Isso indica falha sistêmica do autor (Vitor ou Sofia) — provavelmente uma instrução de voz mal calibrada — e por isso volta TUDO, não peça a peça. O autor reescreve com a blacklist na mão e a Vera re-analisa o lote completo. Você não precisa intervir; se acontecer 2x na mesma rodada, vale revisar o tom de voz declarado no briefing.

## "Os hooks vieram no mínimo degradado (60/8) de novo"

GA-02 degradado 2 rodadas seguidas = **exaustão de ângulo** (heurística GATE-004). O estoque criativo do ângulo atual secou. Caminho: no próximo C5, escolha a rota **(b) novo ângulo** — a Helena refaz o mapa só com ângulos não testados. Se nem os ângulos novos rendem, o problema é de informação: rota **(c) novo recon**.

## "Todas as peças de um ângulo têm CTR bom e conversão ruim"

Não é problema de criativo — é **congruência com o destino** (regra I3). O anúncio promete uma coisa, a página entrega outra, ou o awareness do criativo está acima do que a página assume. O Dante encaminha para a Helena revisar o ângulo contra o `destino-do-clique.md`. Se o destino MUDOU desde a fundação (nova VSL, nova LP), avise o Capitão: a Rita precisa re-caracterizar (rota c).

## "Fechei o terminal / perdi a sessão no meio da rodada"

`/resume`. O Capitão lê o `STATE.json`, verifica no filesystem o que JÁ foi gravado (retomada nunca regera o que existe), reapresenta a posição e pede sinal verde antes de movimentar o squad. Se havia checkpoint pendente, ele reapresenta o checkpoint — retomar ≠ aprovar.

## "Rodei /rodada mas o status não era WAITING_METRICS"

O Capitão não força a entrada: informa o estado real e o comando certo. `IDLE` → `/run` (não há campanha). `IN_PROGRESS` → `/resume` (a rodada ainda não foi entregue). Só existe iteração sobre lote entregue e lançado.

## "Metade das minhas métricas caiu em 'Fora de nomenclatura'"

As linhas do CSV cujo `Ad name` não começa com um ID válido são excluídas do diagnóstico (regra MET-005: métrica órfã contamina a mediana do lote). Causa típica: anúncios renomeados no gerenciador ou subidos sem o prefixo. Correção: renomeie os anúncios no gerenciador com o ID na frente e re-exporte. Prevenção: Capítulo 10.

## "Pedi reply videos mas respondi SÓ IMAGEM no diagnóstico"

Incompatibilidade entre capacidade e formato (heurística DB-004): o squad AVISA e pergunta, nunca resolve em silêncio. Ou você ajusta a capacidade (ex.: contratou UGC creator → avise o Capitão para atualizar o briefing) ou o formato sai da matriz.

---

# CAPÍTULO 10 — BOAS PRÁTICAS DE PRODUÇÃO

## UGC vs estático — quando cada um

**UGC (vídeo estilo selfie, gente comum falando)** é o formato-rei para: produto que precisa de demonstração ou contexto de uso, destino VSL/advertorial (o tom "gente como a gente" pré-vende a história), TikTok (nativo por natureza) e retargeting com reply videos. Custa mais (gravação) e itera mais devagar.

**Estático (imagem + headline)** é imbatível em: velocidade de iteração (Sofia produz 20 variações no tempo de 1 gravação), teste barato de ângulo/headline ANTES de investir em vídeo, ofertas diretas (checkout/LP) e retargeting de fundo de funil. Use o estático como batedor: o ângulo que vence em imagem vira candidato a corpo de vídeo na rodada seguinte.

Na dúvida, a matriz padrão da máquina já mistura os dois — deixe o mercado dizer qual formato carrega a sua oferta.

## Pares safe/intrigante — por que toda peça ousada nasce em dupla

Peça "intrigante" (ângulo agressivo, curiosidade forte, quase-clickbait) tem CTR alto — e risco alto de atrair clique errado. Por isso o GA-03 exige que toda intrigante nasça pareada com uma versão "safe" (mesma promessa, execução conservadora). Na leitura de métricas, a regra S2 fecha o ciclo: **a intrigante só escala se a CONVERSÃO se mantém vs o par safe.** CTR alto com CPA pior que o par = clickbait — mata sem dó. O par é o grupo de controle que te protege de escalar cliques vazios.

## Nomenclatura no gerenciador de anúncios — o hábito que sustenta a máquina

O elo entre a produção e a métrica é o nome do anúncio. Três regras:

1. **O nome do anúncio COMEÇA com o ID** (regra NOM-003): `R01-CUR-UGC-H07 | colageno | ugc-camila`. O que vier depois do ID é livre — o Dante casa pelo prefixo.
2. **Não renomeie anúncio no meio do voo.** Renomeou = métrica órfã na importação.
3. **Pode duplicar o mesmo ID em várias campanhas/adsets** (o Dante agrega por ID automaticamente) — mas nunca reutilize um ID para uma peça DIFERENTE.

Formatos no ID: `UGC` (selfie), `RPL` (reply video), `RTE` (retail-expose), `VAD` (vídeo-ad 1-4min), `SLS` (slideshow), `IMG` (estática), `CAR` (carrossel).

## Assuma MUTE, sempre

A maioria assiste anúncio sem som. Todo script do Vitor traz texto on-screen que carrega a mensagem sozinho — na hora de produzir/editar, **não corte os letterings para "limpar" o vídeo**: eles não são decoração, são o canal principal. No retail-expose, o texto na tela É o script inteiro.

## Repita o vencedor antes de inventar

Repetir o vencedor muitas vezes vale mais que criar 50 anúncios novos `[fonte: EXTRACT-EVALDO-S01-04.md]`. Quando um hook/peça vence: escale o budget, duplique com variações do MESMO hook (é o que o Gustavo faz na rodada seguinte), e só depois diversifique. As réguas de fadiga: frequência > 3x = duplicar com novo hook ANTES do desgaste; frequência > 5x com CTR caindo mais de 30% = trocar o criativo imediatamente.

## Antes de matar um vídeo, teste um re-hook

O padrão SleepGram (Capítulo 6) é a lição mais barata da máquina: um corpo bom com hook ruim parece peça morta — e se conserta trocando 3 segundos. A ordem de morte é sempre **hook → corpo → ângulo**, nunca a inversa. Matar um ângulo porque um hook falhou é jogar fora a artilharia por causa de uma munição.

## Um destino por campanha

Toda a fundação (recon, ângulos, congruência) é calibrada para UM destino do clique. Quer testar a mesma oferta contra VSL E contra LP? São duas campanhas na máquina — briefings, congruências e matrizes separadas. Misturar destinos na mesma rodada invalida o GA-06 e embaralha o diagnóstico.

## Não misture rodadas

Cada `output/rodada-NN/` é um experimento fechado: lote, matriz, métricas e diagnóstico da MESMA safra. Se você lançou peças da rodada 1 e da rodada 2 juntas no gerenciador, o ID resolve (o prefixo `R01`/`R02` separa) — mas evite decidir kill/scale comparando peças que rodaram em períodos/leilões diferentes. Amostra limpa é metade do diagnóstico.

---

# Apêndice: exemplos reais da máquina

Antes de rodar sua primeira campanha, vale ver o que a máquina produz. A pasta `core/templates/squad/exemplos/` guarda **6 peças** de uma campanha de demonstração completa — produto de demonstração "Colágeno Vital 40+", destino VSL, Meta + TikTok, modo conservador de saúde. Não são amostras inventadas: passaram pelo pipeline inteiro (Rita → Helena → Gustavo → Vitor/Sofia → Vera) e foram **aprovadas pela Vera** no review de lote.

## O que os exemplos mostram

| Arquivo | Peça | Nota | Por que é exemplar |
|---------|------|------|--------------------|
| `video-ad-H16-melhor-peca.md` | R01-HIS-VAD-H16 | 8.3 | Melhor peça do lote — quote real rotulada ("me sinto enganada"), história em 3ª pessoa |
| `video-ad-H78.md` | R01-HIS-VAD-H78 | 8.3 | Momento-espelho com quote real, empatia sem autodepreciação |
| `video-ad-H14-nope-sequence.md` | R01-VIO-VAD-H14 | 8.2 | Nope-sequence com verbatim do avatar; ritmo humano |
| `imagem-H28-melhor-cta.md` | R01-CUR-IMG-H28 | 8.3 | Melhor CTA do lote ("Assista antes do próximo pote") |
| `imagem-H28-V2-editorial.md` | R01-CUR-IMG-H28-V2 | 8.2 | Variante de moldura editorial com "PUBLICIDADE" explícito |
| `imagem-H62.md` | R01-CUR-IMG-H62 | 7.8 | Anti-urgência coerente com o modo tease |

Cada exemplo traz a peça completa — o script de vídeo com shot list, timestamps e texto on-screen, ou o anúncio de imagem com headline, primary text, CTA, direção visual e prompt de geração. Estude-os como referência de densidade, tom e compliance.

**Nota:** esta campanha de demonstração usou avatar IA + imagem (sem gravação real), então não gerou UGC, reply-video nem retail-expose. Esses formatos são demonstrados pelos templates em `core/templates/squad/` (`ugc-script-template.md`, `reply-video-template.md`, `retail-expose-template.md`).

---

*Manual Completo — Squad Máquina de ADS Milionários v2.2.0 — by Antoni Dinamar e equipe*
