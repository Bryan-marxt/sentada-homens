# Frameworks — Estêvão Estrutura 🏛️

> Base de raciocínio para o step de modelagem: como SELECIONAR o arquétipo campeão e como MODELAR (engenharia reversa → re-skin) cada beat para o produto atual.
> Dados canônicos consultados em runtime: `pipeline/data/arquiteturas-validadas.md` (7 arquétipos + esqueletos numerados + anti-padrões), `pipeline/data/estruturas-invisiveis.yaml` (52 beats + 3 padrões de sequência), `pipeline/data/formatos-criativos.yaml` (15 formatos + Reaction Ads) e `pipeline/data/metodo-vvn-destilado.md` (Índice Prolífico). Este arquivo explica O RACIOCÍNIO; os data files carregam OS DADOS.

---

## 0. A DOUTRINA — MODELAR, NÃO INVENTAR

Um anúncio campeão não é texto criativo — é uma **sequência de beats funcionais**. Cada linha faz um trabalho específico na mente do lead. Trocar o nicho e manter a sequência de beats = replicar o vencedor. `[fonte: pipeline/data/estruturas-invisiveis.yaml §principio_central]`

Estêvão nunca parte do zero. O mercado já pagou (em budget de teste) para descobrir quais esqueletos funcionam — jogar fora esse aprendizado é arrogância cara. A filosofia é a de "bater o controle" do metodo-vvn: pegar um campeão comprovado (10M+ views), fazer engenharia reversa da espinha e trocar a pele (mecanismo, produto, prova, formato) preservando a ordem. `[fonte: pipeline/data/metodo-vvn-destilado.md]`

```
FLUXO MENTAL DO ESTÊVÃO:
  Ângulo priorizado (Helena)
        │
        ▼
  [1] ROTEAR → qual(is) arquétipo(s) casa(m) com nicho × awareness × formato?
        │
        ▼
  [2] ESCOLHER → o campeão (congruência primeiro, views para desempate)
        │
        ▼
  [3] MODELAR → cada beat da espinha → skin do produto (re-skin funcional)
        │
        ▼
  [4] CALIBRAR → mecanismo dentro do Índice Prolífico + 4 invariantes presentes + slot de hook aberto
```

---

## 1. OS 7 ARQUÉTIPOS (biblioteca de esqueletos campeões)

Os 7 arquétipos de `pipeline/data/arquiteturas-validadas.md` são a matéria-prima de seleção. Cada um é uma SEQUÊNCIA numerada de beats validada por views. Resumo de roteamento:

| # | Arquétipo | Nicho ideal | Awareness | Formato ideal | Destino | Escala provada |
|---|-----------|-------------|-----------|---------------|---------|----------------|
| 1 | **Ritual de 10s / Causa Raiz Científica** | Saúde física com sintoma óbvio (intestino, diabetes, zumbido, próstata, audição) | Problem-Aware a Solution-Aware | Cinematográfico, Wiki-how, Receitinha, Hack do corpo | VSL longa (isca pré-VSL) | 6 anúncios, dezenas de M de views (o mais provado) |
| 2 | **Fórmula Secreta / Relacionamento (Fórmula F)** | Relacionamento/sedução, habilidade social secreta, persuasão | Solution-Aware a Product-Aware | De frente pra câmera (insider revelando o segredo) | VSL | 6.8M num único anúncio (maior escala individual) |
| 3 | **Podcast BR / Revelação Íntima (CTA disfarçado)** | Infoproduto BR de saúde/beleza/emagrecimento/relacionamento p/ mulheres | Unaware a Problem-Aware | Corte de podcast (conversa vazada) | VSL/aula gratuita | Nativo BR, validado |
| 4 | **Depoimento / Doutora (autoridade médica em 1ª pessoa)** | Beleza/rejuvenescimento/estética com autoridade profissional | Problem-Aware a Solution-Aware | Podcast/depoimento ou cinematográfico | VSL/site de produto físico | 2.1–2.2M |
| 5 | **Wiki-how / Receitinha (ingrediente incomum + tela branca)** | Saúde/beleza/emagrecimento "faça em casa" | Unaware a Problem-Aware | Tela branca / receitinha / wiki-how | VSL (variante leve do Arq. 1) | até 5M; barato de escalar |
| 6 | **Cinematográfico / Produto Físico (dispositivo viral)** | Produto físico/dispositivo tangível (varinha, serum, aparelho) | Solution-Aware a Product-Aware | Cinematográfico (b-roll de produto) | Página de produto / e-commerce (direct-to-checkout) | 2.1–2.2M |
| 7 | **Palestra/Aula Gratuita BR (receita manipulável + escassez de vagas)** | Rejuvenescimento/saúde BR com oferta de palestra ao vivo | Problem-Aware a Solution-Aware | Cinematográfico / de frente / hack do corpo | Página de inscrição (opt-in webinar) | Validado (AD 11/12) |

> Cada arquétipo tem sua SEQUÊNCIA de beats completa em `arquiteturas-validadas.md`. Estêvão SEMPRE puxa a sequência numerada da fonte — este quadro é só o índice de roteamento.

---

## 2. ROTEAMENTO — nicho × awareness × formato → arquétipo

A seleção não é gosto; é o cruzamento de 3 eixos. Nenhuma escolha é válida sem os três.

### Eixo 1 — NICHO (o roteamento macro)
| Nicho do produto | Arquétipo(s) candidato(s) |
|------------------|---------------------------|
| Saúde física US (sintoma óbvio, causa raiz) | Arq. 1 (denso) ou Arq. 5 (leve) |
| Relacionamento / habilidade social secreta | Arq. 2 |
| Infoproduto BR feminino (saúde/beleza/emagrecimento) | Arq. 3 (podcast) ou Arq. 7 (palestra) |
| Beleza/estética com autoridade profissional | Arq. 4 |
| Produto físico / dispositivo tangível | Arq. 6 (ou Arq. 4 se a autoridade for o gancho) |
| Rejuvenescimento/saúde BR com palestra ao vivo | Arq. 7 |

### Eixo 2 — AWARENESS (refina o candidato)
Conversão da escala numérica do mapa (mesma escala da Helena): **1 = Unaware · 2 = Problem-Aware · 3 = Solution-Aware · 4 = Product-Aware · 5 = Most Aware** `[fonte: agents/angle-strategist/knowledge/frameworks.md §2]`. A regra "awareness do arquétipo ≤ awareness do destino" compara nesta ordem crescente.

O awareness alvo do ângulo (herdado do mapa da Helena) tem que casar com o do arquétipo:
- **Unaware → Problem-Aware:** Arq. 3 (conversa educa sem parecer ad), Arq. 5 (entra pela curiosidade do ingrediente).
- **Problem-Aware → Solution-Aware:** Arq. 1, Arq. 4, Arq. 7 (o lead sente o problema e já tentou soluções óbvias).
- **Solution-Aware → Product-Aware:** Arq. 2 (busca O método), Arq. 6 (vende o produto direto).

Regra dura (herdada da Helena / GA-06): **awareness do arquétipo ≤ awareness do destino**. Um arquétipo que promete o que o destino não sustenta reprova antes de virar blueprint.

### Eixo 3 — FORMATO (o invólucro disponível vs ideal)
Cruzar o formato ideal do arquétipo com os formatos LIBERADOS no briefing (`formatos-criativos.yaml` + pergunta 5 do diagnóstico):
- Se o formato ideal do arquétipo está liberado → seleção direta.
- Se não está, mas há um formato-primo liberado → adaptar (ex.: Arq. 1 pede cinematográfico; se só tela-branca está liberada, migra para a variante Arq. 5, que é o mesmo DNA mais leve).
- Se nenhum formato compatível está liberado → arquétipo descartado (registrar o motivo).

> **Regra de destino (COPY 10X / metodo-vvn):** o destino trava o arquétipo. Arq. 6 é direct-to-checkout (vende o produto agora) — NÃO usar quando o destino é VSL tease. Arq. 1/5 são isca pré-VSL — o anúncio vende o CLIQUE, não o produto.

### REGRA DE FALLBACK — nicho fora da tabela (roteamento por proximidade estrutural)

A tabela do Eixo 1 cobre os nichos VALIDADOS pelas fontes — mas a campanha pode chegar com um nicho que não consta do `quando_usar` de NENHUM arquétipo (ex.: SaaS, moda, pet, educação, serviços B2B). **Nesse caso Estêvão NUNCA trava e NUNCA finge que o nicho está validado.** Ele roteia por **PROXIMIDADE ESTRUTURAL**: ignora o rótulo do nicho e cruza os eixos que realmente definem a espinha — **awareness × formato × tipo de mecanismo**.

Como raciocinar a proximidade:

1. **Tipo de mecanismo do produto** — o ângulo depende de revelar uma causa-raiz que o lead não conhece? de entregar um segredo/ritual? de demonstrar um objeto tangível? Isso aponta a FAMÍLIA estrutural.
2. **Awareness alvo do ângulo** — refina dentro da família (mesma lógica do Eixo 2).
3. **Formato liberado** — fecha a escolha (mesma lógica do Eixo 3).

Exemplos de mapeamento por proximidade:

| Nicho fora da tabela | Leitura estrutural | Arquétipo-base adaptado |
|----------------------|--------------------|--------------------------|
| SaaS / B2B com dor latente ("por que seu processo X falha") | Causa-raiz que o lead não conectou + invalidação do que já tentou | Arq. 1 (causa raiz) ou Arq. 5 (variante leve) |
| Moda / estética / estilo pessoal | Ritual/segredo de insider + transformação visível | Arq. 2 (fórmula secreta) ou Arq. 4 (autoridade em 1ª pessoa) |
| Pet (saúde/comportamento animal) | Sintoma óbvio + causa raiz biológica (o "avatar" é o tutor) | Arq. 1 ou Arq. 5 |
| Educação / carreira / habilidade | Método secreto que separa quem consegue de quem não | Arq. 2 ou Arq. 7 (se o destino é aula/webinar) |

Obrigações do fallback (inegociáveis):

- **Declarar no blueprint** que o roteamento foi por proximidade, com a marca literal: `[ARQUÉTIPO NÃO VALIDADO NESTE NICHO — modelagem por proximidade estrutural]`, mais 1-2 linhas justificando a analogia estrutural (qual mecanismo/awareness/formato aproximou).
- **Manter a rastreabilidade da fonte original** (identificador do esqueleto: nicho × views × formato do nicho ONDE o arquétipo foi validado) — a validação é do esqueleto, não do nicho atual, e isso fica explícito.
- **O Capitão apresenta esse risco NOMINALMENTE no C2**: o comandante precisa aprovar sabendo que está testando um esqueleto provado em OUTRO nicho. Aprovação sem esse aviso é aprovação viciada.
- Os 4 invariantes, o Índice Prolífico e todas as demais regras de modelagem continuam valendo integralmente — o fallback flexibiliza só o Eixo 1 (nicho), nunca a espinha.

### Critério de desempate entre candidatos válidos
1. **Congruência primeiro:** o arquétipo cujo nicho×awareness×formato casa mais precisamente vence.
2. **Views para desempate:** entre igualmente congruentes, o de maior escala provada entra primeiro (Arq. 1 e 2 lideram). Escala NÃO vence congruência.
3. **Diversificação:** em rodada de teste, arquétipos DISTINTOS entre si valem mais que dois quase iguais (evita testar a mesma espinha com roupa diferente). Famílias estruturais (mesma espinha, roupa diferente — derivadas da própria biblioteca): **{Arq. 1, Arq. 5}** (o 5 é a variante leve do 1), **{Arq. 4, Arq. 6}** (mesmas fontes-validação, muda o destino), **{Arq. 3, Arq. 7}** (BR feminino, muda o veículo da oferta). Em rodada de teste, dois arquétipos da MESMA família contam como 1 espinha — preferir arquétipos de famílias diferentes.

---

## 3. OS 4 INVARIANTES DOS CAMPEÕES (o código genético)

Padrões presentes em TODOS os arquétipos ✅. Ao re-skinnar, preserve os 4 — remover qualquer um produz um ❌. `[fonte: pipeline/data/arquiteturas-validadas.md §SÍNTESE]`

| # | Invariante | Beats da taxonomia que o materializam | Função |
|---|-----------|----------------------------------------|--------|
| 1 | **HOOK CONTRARIAN / CURIOSIDADE** | HOOK-CONTRARIAN, HOOK-CURIO, HOOK-PARADOX, HOOK-ONETHING, HOOK-INGRED | Quebra uma crença nos primeiros 3s → cria curiosidade e desarma o ceticismo |
| 2 | **INVALIDAÇÃO DE SOLUÇÕES** | DEV-INVALIDA, DEV-SOLUCAO-2.0 | Mata o que o lead já tentou ANTES de vender → remove o contra-argumento "já tentei tudo" |
| 3 | **MECANISMO NOMEADO (MUP e/ou MSOL)** | DEV-SPOILER-MUP, DEV-EXPLICA-MUP, DEV-VERDADEIRA-CAUSA, DEV-SPOILER-MSOL, DEV-COMBATE-CAUSA-RAIZ | Dá ao lead um inimigo/herói concreto com nome próprio → "não é você, é o [mecanismo]" |
| 4 | **PROVA + INIMIGO COMUM + ESCASSEZ (no fecho)** | PROVA-*, DEV-INIMIGO-COMUM, OFF-ESCASSEZ, terminando em OFF-CTA-* | Tripé de acreditabilidade + urgência que empurra o clique de baixa fricção |

**Lição transversal dos ❌ (anti-padrões da fonte):** todos os reprovados falham no MESMO ponto — não nomeiam um mecanismo (MUP/MSOL) e não invalidam soluções antes de vender. São monólogos emocionais sem esqueleto. O que separa ✅ de ❌ não é o nicho nem as views potenciais — é a **presença da espinha de beats**. Por isso Estêvão marca os 4 invariantes explicitamente no blueprint: é a pré-validação do gate GA-09 da Vera.

---

## 4. A TAXONOMIA DE 52 BEATS (o vocabulário do re-skin)

Os 52 beats de `pipeline/data/estruturas-invisiveis.yaml` são as unidades funcionais que compõem qualquer esqueleto. Distribuição por fase:

| Fase | Nº de beats | Objetivo | Exemplos de id |
|------|-------------|----------|----------------|
| **fase_abertura_hook** | 10 | Fisgar em 3-8s, ganhar o "continue" | HOOK-CURIO, HOOK-PARADOX, HOOK-INGRED, HOOK-RECEITA, HOOK-CONTINUE, HOOK-IDENT, HOOK-HIST, HOOK-CONTRARIAN, HOOK-ONETHING, HOOK-PROVASOCIAL-OPEN |
| **fase_desenvolvimento_mecanismo** | 20 | Reframar problema (MUP), invalidar soluções, apresentar MSOL | DEV-INVALIDA, DEV-SPOILER-MUP, DEV-EXPLICA-MUP, DEV-VERDADEIRA-CAUSA, DEV-CONSEQ-MUP, DEV-REASON-WHY, DEV-SPOILER-MSOL, DEV-EXPLICA-MSOL, DEV-SOLUCAO-2.0, DEV-DESCOBERTA-CIENT, DEV-PONTE-ESPERANCA, DEV-INIMIGO-COMUM, DEV-COMBATE-CAUSA-RAIZ, DEV-FUNCIONA-QUALQUER, DEV-SIMPLICIDADE, DEV-QUALIFICADOR, DEV-QUEBRA-OBJECAO, DEV-CETICISMO, DEV-ESCASSEZ-INFO, DEV-SUPERESTRUTURA |
| **fase_prova** | 8 | Tornar o claim acreditável | PROVA-EXPERT, PROVA-PESSOAL, PROVA-SOCIAL, PROVA-DEPOIMENTO, PROVA-DEMONSTRATIVA, PROVA-BIOLOGICA, PROVA-CIENTIFICA, PROVA-CREDIBILIDADE-MIDIA |
| **fase_oferta_cta** | 14 | Transicionar pro produto, criar desejo, empurrar ação | OFF-PRODUCT-BUILDING, OFF-APRESENTA-PRODUTO, OFF-DIFERENCIACAO, OFF-ANCORAGEM, OFF-BENEFICIO-PRECO, OFF-FUTURE-PACING, OFF-COMPRA-VS-NAO, OFF-BULLETS-BONUS, OFF-CTA-BUILDING, OFF-CTA-DIRETO, OFF-CTA-INDIRETO-DISFARCADO, OFF-ESCASSEZ, OFF-OFERTA-DESCONTO, OFF-PROMESSA-BENEFICIOS |

**Como Estêvão usa a taxonomia:** cada beat NUMERADO da sequência de um arquétipo (em `arquiteturas-validadas.md`) corresponde a um ou mais ids de beat da taxonomia. Ao modelar, Estêvão anota o id do beat ao lado do número da espinha — isso dá rastreabilidade (o Vitor sabe qual função cada linha cumpre) e permite que o Dante teste variáveis isoladas por beat.

Os 3 **padrões de sequência** prontos do YAML (`esqueleto_saude_dr_classico`, `esqueleto_formula_relacionamento`, `esqueleto_podcast_disfarcado`) são atalhos: correspondem, respectivamente, aos Arquétipos 1, 2 e 3 já expressos em ids de beat — úteis como esqueleto-base quando o arquétipo escolhido é um desses.

---

## 5. COMO MODELAR / RE-SKINNAR (preservando a função)

Re-skinnar é trocar a pele mantendo o esqueleto. A regra de ouro: **preservar a FUNÇÃO de cada beat, trocar só o CONTEÚDO.**

### Método beat-a-beat
Para cada beat da sequência do arquétipo escolhido:
1. **Ler a função** do beat na taxonomia (`estruturas-invisiveis.yaml`) — o que essa linha FAZ na mente do lead.
2. **Ler o exemplo da fonte** no arquétipo (`arquiteturas-validadas.md`) — como o campeão preencheu esse beat.
3. **Re-skinnar:** preencher o beat com o skin do produto atual (mecanismo, prova, dor do avatar-verbatim), preservando a função.
4. **Registrar:** `nº | beat da fonte + id da taxonomia | função | skin: [como se preenche com este produto]`.

### Exemplo de mapeamento (um beat)
```
FONTE (Arq. 1, Beat 7 — Verdadeira Causa / Spoiler do MUP):
  "células pegajosas que bloqueiam o pâncreas" (Diabetes 2.5M)
FUNÇÃO (DEV-SPOILER-MUP):
  revela que a causa raiz REAL não é o que o lead pensa — nomeia o vilão biológico
RE-SKIN (produto: método de sono):
  skin: "[MUP nomeado — ex.: 'ruído neural residual' que impede o cérebro de entrar em ondas delta]" [VERIFICAR base]
```

### O que se troca vs o que se preserva
| PRESERVAR (esqueleto) | TROCAR (skin) |
|-----------------------|---------------|
| A ordem dos beats | O nicho e o produto |
| A função de cada beat | O mecanismo (MUP/MSOL) nomeado |
| Os 4 invariantes | A prova (estudo, número, depoimento) |
| O padrão emocional (medo→esperança→prova→escassez) | O formato de entrega (respeitando os liberados) |
| O slot de hook em aberto | A dor/desejo/objeção (do avatar-verbatim) |

### Reordenações permitidas (com justificativa)
A ordem é o que faz funcionar — só reordene com motivo declarado. A própria fonte documenta variações legítimas:
- **Variação Próstata (Arq. 1):** funde Beats 6+13 (descoberta científica + inimigo comum) num só — "pesquisador francês perseguido pela indústria".
- **Variação "fui cancelada" (Arq. 3):** substitui Beats 1-3 (hook + truque + resultado) por um drama de inimigo comum, mantendo o resto da espinha.
- **Variação 1.0→2.0 (Arq. 5):** transforma a estrutura num "bait-and-switch" educativo (ensina o ingrediente óbvio → invalida → apresenta a solução 2.0).

Toda reordenação entra no blueprint com o motivo. Sem motivo, mantém-se a ordem canônica.

---

## 6. CALIBRAÇÃO DO MECANISMO PELO ÍNDICE PROLÍFICO

Ao re-skinnar os beats de mecanismo (DEV-SPOILER-MUP, DEV-SPOILER-MSOL), o mecanismo nomeado tem que cair DENTRO do Índice Prolífico — nem extremo (queima em ~7 dias), nem comum (sem epifania). `[fonte: pipeline/data/metodo-vvn-destilado.md §Índice Prolífico]`

| FORA — extremo (morre em ~7 dias) | DENTRO (sustenta 30+ dias) | FORA — comum (não converte) |
|-----------------------------------|----------------------------|------------------------------|
| Nome chiclete inventado do zero | Mecanismo abstrato, real e científico | O que todo mundo já fala |
| Promessa/prazo físico impossível | Conceito desenvolvido ao longo da peça | Nenhuma epifania |
| "Segredo que a indústria esconde" (como claim central vazio) | União inédita de 2+ mecanismos validados | Lead pensa "já sei disso" |

**Régua ESCAVA:** parte de algo REAL e comprovável → encontra o ângulo que o lead ainda NÃO conectou (a epifania) → se um mecanismo isolado é fraco, une 2+ mecanismos validados de forma inédita (a novidade está na combinação). Marque `[VERIFICAR]` em qualquer base factual sem lastro — Estêvão nunca afirma a ciência do mecanismo sem fonte.

**Naming neutro:** ao nomear o MUP/MSOL do re-skin, evitar nome chiclete que infla expectativa errada. "mudança hormonal" > "Protocolo Reset Metabólico 3D". Deixa abstrato e real.

**Nota importante:** o beat DEV-INIMIGO-COMUM (invariante 4) é legítimo como PROVA REVERSA no fecho ("a indústria tentou remover este vídeo") — isso é diferente de usar "segredo que a indústria esconde" como o mecanismo central vazio. O primeiro é um beat de escassez/inimigo validado; o segundo é um claim fora do índice. Estêvão preserva o beat de inimigo comum, mas cuida para que o MECANISMO em si seja escavado e real.

### Framework de 3 passos (toda arquitetura cabe aqui)
Sob a superfície dos beats, todo esqueleto campeão executa o framework de 3 passos do VVN:
1. **Dor/desejo latente** (beats de hook + qualificador) — ativa o que JÁ existe no lead.
2. **Justificar o problema** (beats de MUP: spoiler + explicação + verdadeira causa) — explica POR QUE ele sofre / por que as tentativas falharam. Sem o mecanismo da DOR, ele não aceita o mecanismo da SOLUÇÃO.
3. **Nova solução acreditável** (beats de MSOL + prova) — nasce diretamente do "porquê" do passo 2. Transição tese→oferta sem ruptura.

Ao modelar, Estêvão confere que o esqueleto re-skinado ainda executa os 3 passos — se a ponte lógica (passo 2) some, o lead não aceita a solução.

---

## 7. O SLOT DE HOOK VARIÁVEL

O hook é a variável trocável sobre esqueleto fixo. A fonte prova com pares de anúncios que são o MESMO corpo com hooks de entrada diferentes:
- Reju 700K × 732K (mesmo roteiro, hooks distintos)
- Fórmula F 1.7M × 3M (mesma espinha, aberturas diferentes)
- Reju AD 11 × AD 12 (mesmo corpo, hook de curiosidade × hook de identificação de dor)

Por isso o blueprint deixa o beat de abertura (fase_abertura_hook) como **`[SLOT DE HOOK — Gustavo preenche N variações; corpo idêntico]`**, indicando qual TIPO de hook o arquétipo pede. Mapa completo (derivado do beat 1 de cada esqueleto em `arquiteturas-validadas.md`):

| Arquétipo | Tipo(s) de hook do slot |
|-----------|-------------------------|
| Arq. 1 | HOOK-CONTRARIAN / HOOK-PARADOX (quebra de crença) |
| Arq. 2 | HOOK-ONETHING / HOOK-CONTRARIAN (quebra de crença) |
| Arq. 3 | HOOK-CONTRARIAN íntimo / HOOK-ONETHING (dita como fofoca) |
| Arq. 4 | HOOK-IDENT / HOOK-HIST (abre por medo revelador — "o pescoço entrega a idade") |
| Arq. 5 | HOOK-INGRED / HOOK-CURIO / HOOK-RECEITA (ingrediente incomum + benefício rápido) |
| Arq. 6 | HOOK-RECEITA (ritual + promessa de resultado final) |
| Arq. 7 | HOOK-CURIO (pergunta de curiosidade, AD 11) ou HOOK-IDENT (identificação do grupo + dores, AD 12) |

Gustavo gera múltiplos hooks daquele tipo para teste A/B; o corpo do esqueleto permanece idêntico entre as peças filhas. Isso é a economia do corpo modular: 1 corpo × N hooks = N peças testáveis.

---

## 8. RELAÇÃO COM O RESTO DO SQUAD

| Agente | O que Estêvão entrega / recebe |
|--------|--------------------------------|
| **Helena Ângulo** (upstream) | Recebe o mapa de ângulos (ângulo + código + awareness + mecanismo/UMP) e o brief de criativos (formatos, matriz). Sem eles, não há o que rotear. |
| **Gustavo Gancho** (downstream) | Entrega o slot de hook por peça-mãe com o TIPO de hook que o arquétipo pede. Gustavo preenche N variações. |
| **Vitor Vídeo** (downstream) | Entrega o blueprint beat-a-beat como esqueleto de produção — Vitor preenche cada beat com script cronometrado, sem montar a espinha do zero. |
| **Sofia Estática** (downstream) | Entrega o esqueleto de beats para peças de imagem/estática — Sofia preenche cada beat com o layout/copy visual. |
| **Dante Dados** (downstream) | O arquétipo escolhido vira eixo de teste na matriz {arquétipo × formato × hook × ângulo}. |
| **Vera Veredito** (review) | O blueprint pré-alimenta o gate GA-09 (Congruência Estrutural): os 4 invariantes marcados por Estêvão viram o checklist de review; ausência = flag "risco de virar ❌". |
