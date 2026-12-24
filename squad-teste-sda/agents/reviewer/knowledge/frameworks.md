# Vera Veredito — Frameworks & Metodologias

> Base de conhecimento para revisar LOTES de anúncios (30-50+ peças por rodada) no step-09.
> Cobre as 6 baterias: anti-IA (GA-04), compliance/claims (GA-05), congruência criativo→destino (GA-06 PRIMÁRIO),
> congruência estrutural / 4 invariantes (GA-09), essenciais Makepeace (GA-10) e rubrica de 10 critérios.
> Itens extraídos da base preservam a marcação `[fonte: EXTRACT-XXX.md]`.

---

## 1. Ordem das 6 Baterias (fluxo mestre do review de lote)

A ordem das baterias é fixa, mas peça com verdict FIX CONTINUA pelas baterias seguintes — todos os defeitos são consolidados numa única devolução ao autor (FIX fatiado em ciclos queima os 2 ciclos da peça à toa). Só peça KILL (morta em gate) sai do fluxo e recebe traço nas notas. "Peças vivas" = todas exceto KILL.
GA-04/05/06/09/10 rodam na mesma passada mas falham INDEPENDENTEMENTE (GATE-005): GA-06 mede a PONTE ao destino (veto), GA-09 mede ESTRUTURA (espinha de beats), GA-10 mede PERSUASÃO (desejo/USP/urgência/ação) — ortogonais (GATE-007).

```
PRÉ-CHECK (sem scoring)
├── Lote cumpre a matriz do C2? (GA-03: nº de peças, ≥3 ângulos, ≥3 hooks/vídeo, pares safe/intrigante)
│      NÃO → devolver SEM scoring individual
└── Toda peça tem ID R{rodada}-{angulo}-{formato}-{hook}?
       NÃO → peça devolvida sem scoring (pré-condição do GA-07)

BATERIA 1 — ANTI-IA (GA-04) ........... 100% das peças, blacklist + 3 perguntas
├── taxa de falha ≤20% → FIX pontual peça a peça
└── taxa de falha >20% → LOTE INTEIRO devolvido ao autor (PARA AQUI)

BATERIA 2 — COMPLIANCE/CLAIMS (GA-05) .. claims-map + proibidos por plataforma×nicho + disclaimers
└── claim proibido central → KILL | removível → FIX | disclaimer ausente → FIX de 1 linha

BATERIA 3 — CONGRUÊNCIA (GA-06 PRIMÁRIO) .. destino-do-clique.md aberto ao lado — PODER DE VETO
└── mecanismo ≠, promessa ≠, awareness >, CTA incompatível → sem APPROVE (independe da rubrica; sistêmico → escalar Helena)

BATERIA 4 — ESTRUTURA / 4 INVARIANTES (GA-09) .. arquiteturas-validadas.md "SÍNTESE" aberta ao lado
└── falta 1 invariante → FIX + FLAG "risco de virar ❌" | falta 2+ → provável KILL (monólogo sem esqueleto)
    (contagem integral só p/ vídeo ≥30s — curto/estático: régua adaptada, ver §7-A)

BATERIA 5 — ESSENCIAIS MAKEPEACE (GA-10) .. makepeace-killer-e-falhas.md "OS 4 CRITÉRIOS" aberto ao lado
└── falha em desejo/USP/urgência/ação → sem APPROVE (FIX; KILL se o buraco for a proposta inteira)

BATERIA 6 — RUBRICA (10 critérios) ..... só para peças vivas; régua VVN Acreditabilidade > Curiosidade
└── médias + hard triggers → APPROVE / FIX / KILL por peça (falha em GA-06/09/10 sobrepõe a média)

FECHAMENTO — bloco de lote: contadores, taxa anti-IA, invariantes/essenciais ausentes, diversidade (crit. 5), veredito do lote
```

---

## 2. Checklist Anti-IA por Peça (Bateria 1 — GA-04)

Aplicar a CADA peça: imagem = headline + primary text + texto na arte; vídeo = fala completa + on-screen + CTA.
Régua completa: `pipeline/protocols/filtro-autenticidade.md` + `pipeline/data/anti-ia-blacklist.yaml` (contagem viva em `total_blacklist_items` — hoje 133).

- [ ] **Teste do Boteco**: lido em voz alta, soa como pessoa real falando? (frases que ninguém diria = `[BOTECO_FAIL]`)
- [ ] **Teste do Espelho**: reflete a voz de quem grava (voz-do-expert.md) ou o vocabulário do avatar (avatar-verbatim.md)? (jargão de agência = `[ESPELHO_FAIL]`)
- [ ] **Teste do ChatGPT**: estrutura única? (paralelismo de 3, "imagine que você...", transições genéricas, emojis decorativos = `[CHATGPT_FAIL]`)
- [ ] Varredura da blacklist: zero termos das 9 categorias (formal_cliches, ai_tells, generic_intros, redundant_phrases, chatgpt_patterns, structural_ai_patterns, empty_amplifiers, corporate_tone, weak_promises)?
- [ ] Hit da blacklist que é FUNÇÃO de beat do arquétipo declarado da peça? (consultar `contextual_whitelist` do yaml + Conflito 3 de `precedencia-doutrinas.md`) → FIX com reescrita citando o caso da whitelist (função mantida, formulação trocada); a função NUNCA é motivo de KILL. Marcar o hit com tag `[BEAT]` — conta na taxa dos 20%, mas o diagnóstico sistêmico separa "tique de IA puro" de "beat mal formulado".
- [ ] Script falado lido em voz alta sem travar? (obrigatório — heurística FA-004)
- [ ] Texto on-screen telegráfico e natural (não "legenda de LLM" repetindo a fala palavra por palavra)?

**Escala por peça**: 0 falhas → passa | 1-3 falhas → FIX pontual | 4-7 falhas → FIX com reescrita major | 8+ falhas → KILL (refazer do zero).
**Taxa do lote**: peças com ≥1 falha ÷ total. >20% → lote inteiro devolvido (falha sistêmica de processo, não de peça).

---

## 3. Checklist de Ad — Scroll-Stop & Sell the Click (Bateria 4, critérios 1-2)

Adaptação do checklist de Meta Ads / ADHD Hook para peça de anúncio:

- [ ] Hook nos primeiros 2-4 segundos do vídeo? `[fonte: EXTRACT-1000-BUYERS.md]`
- [ ] Scroll-stopping hook nos primeiros 3 segundos? `[fonte: EXTRACT-ZIP-MOD-06-VSL-CLAUDE-SETUP.md]`
- [ ] Texto on-screen desde o segundo 0 — "Starting 6s must be juicy, assume mute — captions hardcoded"? `[fonte: EXTRACT-MOD-14-16.md]`
- [ ] O anúncio frio vende o CLIQUE, não o produto? Ads vendem o clique; a página vende o produto — misturar os dois quebra o funil. `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`
- [ ] Hooks fragmentados (loop aberto que só a página fecha), não unidades completas? O viewer preenche mentalmente a informação faltante. `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`
- [ ] Zero "throat clearing" (logo, vinheta, "Oi, meu nome é..." antes do gancho)?
- [ ] Preço/oferta/garantia AUSENTES no criativo frio? (exceção: retargeting declarado, onde claim direto empilhado com prova é o correto `[fonte: EXTRACT-EVALDO-S12-14.md]`)
- [ ] Modo de CTA coerente com o formato: tease-to-click (não revela produto) OU venda direta com desconto — nunca híbrido confuso. `[fonte: EXTRACT-ZIP-MOD-06-VSL-CLAUDE-SETUP.md]`
- [ ] Cada peça carrega UMA promessa, UMA história, UMA emoção (Rule of One)? `[fonte: EXTRACT-MOD-14-16.md]`

---

## 4. Os 3 Filtros do Cérebro Reptiliano (validação de hook/headline)

Filtro de triagem para validar se a ideia central da peça "passa" nos primeiros segundos. 3 filtros: (1) **Leão e o Coelho** — ativa emoção: ajuda/prejudica? (medo, FoMO, desejo); (2) **Geiko** — simplicidade: o cérebro economiza energia e rejeita ideias complexas (explicável em 1 frase sem A→B→C); (3) **Curiosidade** — novidade/inesperado (verificar se já foi feito). Para ads: só rodar criativos cuja ideia central passa nos 3 filtros nos primeiros segundos. `[fonte: EXTRACT-EVALDO-S01-04.md]`

**Reprovação em qualquer filtro = critério 1 (Scroll-Stop) não passa de 6/10.**

---

## 5. Os 4 Erros Fatais — adaptados a anúncio (detecção rápida)

| Erro | Como detectar num anúncio | Impacto na rubrica |
|------|---------------------------|--------------------|
| **Throat Clearing** | Primeiros 2-4s sem gancho: logo, saudação, contexto irrelevante | Critério 1 ≤ 4 |
| **Estatística no hook** | Número seco antes de conexão emocional (sem estatísticas na abertura — história emocional primeiro `[fonte: EXTRACT-1000-BUYERS.md]`) | Critério 1 penalizado; exceção: estatística-choque COM fonte on-screen (TT-A03) |
| **Over-Explainer** | Explica o mecanismo completo no criativo frio — não explicar o mecanismo, tease e recuo ("Copy Foreplay") `[fonte: EXTRACT-1000-BUYERS.md]` | Critério 2 ≤ 4 |
| **Abrir com pergunta genérica** | "Você está cansado de...?" — NÃO abrir com perguntas (soa salesey) `[fonte: EXTRACT-1000-BUYERS.md]`; além de tell de IA, no Meta pode configurar padrão arriscado META-A01 | Critérios 1 e 7 penalizados |

---

## 6. Compliance e Claims Seguros — Regras da Base (Bateria 2 — GA-05)

Régua operacional completa: `pipeline/data/compliance-claims.yaml`. Estes são os princípios de origem, para julgar casos não mapeados:

### 6.1 Alertas legais e éticos (nicho financeiro e geral)
Evitar afirmações médicas/legais diretas — conduzir o leitor à conclusão sem afirmar (reduz resistência e problemas legais); se o jurídico rejeitar uma frase, reformular apoiado em evidências (contratos, IDs, URLs); testemunhos e resultados passados não garantem futuro — declarar riscos em promo financeira; evitar uso enganoso de estatísticas — citar fontes verificáveis (Forbes, Time, Columbia, SEC). `[fonte: EXTRACT-EVALDO-S01-04.md]`

### 6.2 Heurísticas de linguagem e compliance
1) Evitar claims "instant/overnight" sem dados de suporte; 2) Evitar claims ageist ou de "milagre"; preferir promessas realistas e testáveis (ex.: resultados em 4-8 semanas); 3) Usar prova social em vez de endorsement de celebridade (o mercado valoriza reviews); 4) Simplificar o naming do mecanismo; evitar jargão (ex.: "bio-tensegrity" → analogia "fabric weave"). `[fonte: EXTRACT-MOD-01-03.md]`

### 6.3 Metaphor disclosure e revisão legal
Incluir "metaphor disclosure" ao usar metáforas sensacionais (claims financeiros/saúde); passar claims clínicos/estatísticos por revisão legal; evitar claims como "better than metformin" sem evidência; evitar ganchos conspiratórios — Meta/YouTube os penalizam. `[fonte: EXTRACT-MOD-04-08.md]`

### 6.4 Red flags de claims (checar peça a peça)
1) Claims de saúde sem validação (ex.: "increases risk of asthma by up to 5x") — exigem validação; 2) testemunhos que parecem AI/fake — verificar; 3) referências científicas sem fontes; 4) declarações de "sold out" e números de clientes precisam de suporte/documentação; 5) NÃO inventar claims médicos sem fonte; 6) usar prova social e escassez com cuidado (compliance/legal). `[fonte: EXTRACT-MOD-09-13.md]`

### 6.5 Clinical Substantiation Process (claims clínicos)
5 passos para lastrear claims clínicos antes do marketing: 1) Formular com ativos adequados; 2) Rodar testes clínicos independentes de terceiros ANTES do lançamento; 3) Divulgar resultados (ex.: "95% saw reduction...") apenas se testado; 4) Incentivar patch testing com instruções claras; 5) Manter CS responsivo para reações adversas. Percentual clínico sem teste independente = claim proibido, não arriscado. `[fonte: EXTRACT-ZIP-MOD-02-RESEARCH.md]`

### 6.6 Marketing responsável com evidência incompleta
Focar nos benefícios com evidência robusta e posicionar claims maiores como "áreas de pesquisa ativa" — nunca como fato (case NAD+: "Primarily Animal Studies... Limited Human Trials"). `[fonte: EXTRACT-ZIP-MOD-02-RESEARCH.md]`

### 6.7 Gestão de risco em claims financeiros
Claims de ganho vêm SEMPRE acompanhados de heurísticas de risco: alocar capital pequeno inicialmente (US$50-500), stop loss, perda média histórica declarada (4,8% nos setups de Tim Sykes); ativos voláteis (pot stocks, microcaps) — sempre declarar riscos. `[fonte: EXTRACT-EVALDO-S01-04.md]`

### 6.8 Heurísticas clínicas e de segurança
1) Claims clínicos anti-aging: teste de terceiros ANTES de afirmar; 2) Procedimentos: comunicar manutenção realista (Botox: a cada 3-6 meses); 3) Divulgar complicações conhecidas (The Guardian: 1 em 6 com complicações; 2% com paralisia facial). Omitir risco conhecido é violação, não otimização. `[fonte: EXTRACT-ZIP-MOD-02-RESEARCH.md]`

### 6.9 Tom "forbidden/insider" com lastro
O tom de revelação proibida (retail-expose) é permitido, MAS "Keep it legal (no false claims)": preço de concorrente citado deve ser real e verificável (print/URL arquivado). `[fonte: EXTRACT-MOD-09-13.md]`

### 6.10 Filtro ético final
Teste do checklist: "Isso é algo que não vai te envergonhar depois?" — adicionar restrições éticas é saudável para o trabalho e a marca. Nenhuma peça aprovada com claim que envergonharia a operação. `[fonte: EXTRACT-EVALDO-S12-14.md]`

---

## 7. Princípios de Congruência Criativo→Destino (Bateria 3 — GA-06)

Padrão de comparação: `output/fundacao/destino-do-clique.md` (mecanismo, promessa, awareness, CTA).

### 7.1 Front-end indireto vs back-end direto
Duas lógicas de copy conforme a posição do prospect: **Front-end (indireto)** — capturar atenção sem elevar ceticismo, implantar desejo indiretamente, evitar promessas excessivas; **Back-end (direto)** — reivindicações claras com prova exaustiva (prova, reivindicação, prova... ad nauseam). Para ads: frio = indireto e sutil; base já convertida/retargeting = claims diretos empilhados com prova. `[fonte: EXTRACT-EVALDO-S12-14.md]` — **Julgar o registro da peça contra o tier de temperatura declarado.**

### 7.2 Awareness do criativo ≤ awareness da página
Níveis de Schwartz aplicados ao funil: Most/Product-Aware → push em preço/diferenciação/escassez; Solution-Aware → martelar mecanismo único & prova; Problem/Unaware → educar dor & mecanismo antes do pitch. O hook deve endereçar o nível de consciência que a página de destino consegue sustentar. `[fonte: EXTRACT-ZIP-MOD-13-FUNNEL-FACTORS.md]` — **Anúncio product-aware mandando tráfego para página unaware (ou vice-versa) = incongruência de 2 níveis = nota ≤4 no critério 3.**

### 7.3 Temperatura do tráfego muda o que o criativo pode pedir
Tráfego frio (ex.: TikTok cold) → multi-step warm-up; warm/retargeting → straight-to-cart. Cold TikTok vs warm email click muda RADICALMENTE o nível de crença inicial do prospect. `[fonte: EXTRACT-ZIP-MOD-13-FUNNEL-FACTORS.md]`

### 7.4 Congruência é regra de compliance, não só de conversão
Em redes nativas: inserir advertorial (interstitial) entre o anúncio e a página de venda mantém a expectativa editorial do clique — resolve compliance E congruência de uma vez. Anúncio que promete conteúdo editorial e entrega venda direta = bait-and-switch. `[fonte: EXTRACT-ZIP-MOD-09-ADVERTORIALS.md]`

### 7.5 Jornada Meta: quando o destino é raso, o criativo não pode prometer fundo
Static Ad → Short PDP: CPA muito alto, prospect não educado; Static Ad → LONG Advertorial → Short PDP: CPA menor, AOV maior. Se o destino não educa, o criativo não pode assumir educação — ou a jornada precisa de interstitial (recomendar ao Dante). `[fonte: EXTRACT-ZIP-MOD-09-ADVERTORIALS.md]`

### 7.6 One Belief — a mesma crença em toda a cadeia
UMA afirmação central que o leitor deve acreditar (Nova Oportunidade + Desejo + Novo Mecanismo). Define a crença que todos os criativos da campanha devem instalar, garantindo congruência anúncio→VSL→oferta. `[fonte: EXTRACT-EVALDO-S01-04.md]` — **Peça que instala crença diferente da página = incongruência estrutural (KILL se for o conceito central).**

### 7.7 Sell the click delimita o escopo do criativo
O ad tem um único job: conseguir o clique para a página. A página tem o job de vender o produto. Misturar os dois quebra o funil. `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`

### 7.8 Anti-exemplo canônico: erro de awareness
Case Opal Beauty (Sacred Whipped Tallow): anúncio-depoimento falhou por assumir product-awareness inexistente — faltou educar sobre o ingrediente/mecanismo (beef tallow). Erro de pular a educação do mecanismo no anúncio. `[fonte: EXTRACT-MOD-01-03.md]`

---

## 7-A. Congruência Estrutural — Os 4 Invariantes dos Campeões (Bateria 4 — GA-09)

Fonte: `pipeline/data/arquiteturas-validadas.md`, seção "SÍNTESE — OS 4 INVARIANTES DOS CAMPEÕES" + os ❌ (anti-padrões). Régua de "espinha de beats presente". Abrir a fonte ao lado; verificar peça a peça no script/corpo:

- [ ] **Invariante 1 — HOOK CONTRARIAN / violação de expectativa**: a abertura quebra uma crença do lead nos primeiros 3s? (ex.: "A diarreia é, na verdade, uma forma de constipação"; "Pare de ser tão legal com as mulheres"). Ausente = abre morno, sem fisgar.
- [ ] **Invariante 2 — INVALIDAÇÃO DE SOLUÇÕES anteriores**: mata o que o lead já tentou ANTES de vender a própria solução? (remove o contra-argumento "já tentei tudo"). Ausente = o lead chega com objeção pronta.
- [ ] **Invariante 3 — MECANISMO NOMEADO**: MUP (causa raiz com nome próprio — "cocô velcro", "proteína canibal") e/ou MSOL (o ritual/método com nome) explicitamente nomeado? Ausente = promessa sem inimigo/herói concreto; culpa fica no lead.
- [ ] **Invariante 4 — PROVA + INIMIGO COMUM + ESCASSEZ no fecho** empilhados, terminando em CTA de baixa fricção? Ausente = fecho fraco sem urgência.

**Regra de contagem (objetiva):**
- Ausência de QUALQUER 1 → **FIX + FLAG "risco de virar ❌"** (peça sem espinha campeã). Registrar o invariante ausente.
- Ausência de 2 OU MAIS → **provável KILL** (monólogo emocional sem esqueleto — o modo de falha comum a TODOS os anti-padrões ❌ da fonte). Registrar quais faltam.

**Aplicabilidade por formato [padrao-de-mercado]** — os 4 invariantes foram destilados de scripts de vídeo; a régua de contagem se adapta ao formato da peça:

| Formato | Invariantes exigíveis | Como aplicar |
|---------|----------------------|--------------|
| **VÍDEO ≥30s** | 1, 2, 3, 4 integralmente | Regra de contagem completa (1 ausente = FIX+FLAG; 2+ = KILL) |
| **VÍDEO CURTO** (<30s, ex.: retail-expose 15s) | 1 e 3 obrigatórios (hook contrarian + mecanismo nomeado/teasado) | Invariantes 2 e 4 avaliados como presentes-se-couber — ausência gera nota no relatório, não FLAG |
| **IMAGEM ESTÁTICA** | 1 obrigatório na headline; 3 obrigatório como NOME do mecanismo (teaser) | Invariantes 2 e 4 aceitos em forma comprimida (1 linha de invalidação OU 1 elemento de prova/escassez) — ausência = FLAG leve, nunca KILL por contagem (ver Caso 6 do examples.md) |

A regra "2+ ausentes = KILL" aplica-se INTEGRALMENTE só a vídeo ≥30s.

**Arbitragem de modo (Conflito 1 de `precedencia-doutrinas.md`):** cada peça chega com MODO declarado no brief (VVN ou arquétipo clássico — decisão de Helena/Estêvão). Modo VVN declarado → o invariante 4 é avaliado como **prova + justificativa do problema** (o Conflito 1 substitui inimigo/escassez por prova); exigir inimigo+escassez literal apenas em modo arquétipo clássico. Peça que mistura os dois modos (entrega o mecanismo E fecha com "segredo que a indústria esconde") → **KILL por incongruência estrutural**, citando o Conflito 1. Peça sem modo declarado → FIX de metadado.

**Lição transversal dos ❌ (o que reprova):** todos os anúncios reprovados falham no MESMO ponto — não nomeiam mecanismo (MUP/MSOL) e não invalidam soluções concorrentes antes de vender. O que separa ✅ de ❌ não é o nicho nem a produção — é a **presença da espinha de beats**. FIX exemplar: "falta invariante 2 — nenhuma solução concorrente é invalidada; falta invariante 3 — o mecanismo não tem nome próprio (dê um MUP)". Falha sistêmica (vários scripts sem o mesmo invariante) → escalar Estêvão (blueprint) / Helena (ângulo).

---

## 7-B. Os 4 Essenciais Makepeace + Modos de Falha (Bateria 5 — GA-10)

Fonte: `pipeline/data/makepeace-killer-e-falhas.md`, seção "OS 4 CRITÉRIOS ESSENCIAIS" + os anti-padrões (Parte B). Makepeace: um anúncio que vende cumpre os 4; ele estimava que <10% dos anúncios fazem os 4 — o resto é dos "90% que não vendem". Abrir a fonte ao lado; peça a peça:

- [ ] **Essencial 1 — DESEJO**: a peça fala a uma emoção dominante do prospect e cria/intensifica o desejo pelos benefícios TANGÍVEIS do tipo de produto?
- [ ] **Essencial 2 — USP / promessa única**: deixa claro por que ESTA solução é a única a considerar (benefício-chave único, inatingível no concorrente)?
- [ ] **Essencial 3 — URGÊNCIA**: o prospect sente que é urgente agir agora (ou muito em breve)?
- [ ] **Essencial 4 — AÇÃO**: CTA claro e caminho de compra/próximo passo — o lead tem tudo que precisa para agir?

**Regra de reprovação**: falha em QUALQUER um dos 4 = não recebe APPROVE (FIX; se o buraco for a proposta inteira, KILL). FIX exemplar: "falta essencial 3 — nenhuma urgência/escassez; falta essencial 2 — não diz por que ESTA solução e não o concorrente".

**Essenciais 3 e 4 por temperatura/destino [padrao-de-mercado, derivado da missão do essencial 4: "ordem direta OU marca gravada"]:**
- **FRIO + destino tease (VSL):** urgência = razão concreta para agir AGORA no CLIQUE (custo da inação específico, janela real, tensão do loop — ex.: "a explicação começa no minuto 3"); ação = CTA claro para o próximo passo do funil (o clique), NÃO caminho de compra. O criativo frio NÃO carrega preço/oferta/garantia (§3) — cobrar "compre agora" aqui é erro de régua, não rigor.
- **RETARGETING / destino direto (PDP/checkout):** urgência e ação literais (oferta, prazo real, compra).
- Avaliar os essenciais 3 e 4 sempre contra o tier de temperatura declarado da peça.

### Modos de falha do Makepeace (aplicar no scoring, casam com GA-05/rubrica)

| Modo de falha | Como detectar | Ação |
|---|---|---|
| **Prova-obrigatória-por-claim (#6)** | Claim apresentado "de cara", sem 1 dos 4 devices de prova (estudo de fonte respeitada / depoimento de expert / depoimento de usuário / apoio de grande periódico) | Pedir prova ou FIX. Cruza com GA-05 (claim sem fonte = bloqueante) |
| **Verbo fraco / banha-mole (#11 wimp-words)** | "pode", "poderia", "talvez", "tem o potencial de", "busca", "na minha opinião" — os "covardes da escrita" | Sinalizar; enfraquece o claim. Sugerir o verbo que diz o que o produto VAI fazer (sem estourar compliance: "tem o poder de" > "garante") |
| **Generalidade não-dimensionada (#18)** | "toda generalidade é uma mina que vai te matar" — "economize tempo", "resultados incríveis", benefício sem número/cena | REPROVA até virar específico/número ("economize R$99 nos próximos 10 min") |
| **Entretenimento-como-anúncio / efeito Nissan** | Peça "premiável"/criativa que não cumpre NENHUM dos 4 essenciais — zero benefício, USP ou razão para agir | REPROVAR. Argumento de autoridade: campanha Nissan premiada = −10,2% de vendas no pico; "quando a criatividade atrapalha a venda, não é criativa, é burra" |
| **Imagem / awareness como fim** | Peça fraca justificada por "reconhecimento/estética/imagem" sem caminho para venda | REPROVAR — em DR, "brand image" não é justificativa |
| **Sem CTA / sem reason why** | Peça sem caminho de ação claro, ou claims sem "por que desejar / por que esta marca / por que agora" | REPROVAR (linka essenciais 4 e 2) |

### Fronteira exagero-figurado × claim-falso (Makepeace #7)
Exagero over-the-top ÓBVIO sobre o SENTIMENTO do lead (figura de linguagem reconhecidamente figurada) é PERMITIDO e engaja — não confundir com claim falso sobre o PRODUTO, que reprova em GA-05. Ex.: "alguns cirurgiões abririam um buraco em você só pra chegar na sua carteira" (sentimento) ≠ "este produto cura X em 7 dias" (claim de produto sem prova).

---

## 7-C. Acreditabilidade > Curiosidade — Régua VVN (Bateria 6, critérios 1-2)

Fonte: `pipeline/data/metodo-vvn-destilado.md`. A pergunta-mãe ANTES de qualquer nota: **"o lead acredita nisso HOJE, no mundo real dele?"** Se for acreditável, converte; se não, nenhum hook/gatilho salva.

- **Curiosidade inflada = FLAG**: curiosidade exagerada infla a expectativa; quando a entrega não corresponde (quase nunca corresponde), a credibilidade queima, o lead comenta hostil, o CPM sobe, o criativo morre em dias. Peça que ganha tração por gap de curiosidade em vez de crença construída não é APPROVE.
- **Claim "bom demais" queima mesmo sendo verdade**: prefira o claim que o lead acredita HOJE ao claim maior que exige fé. "Morno mas crível" escala mais que "explosivo mas duvidoso".
- **Índice Prolífico do mecanismo**: nem extremo (prazo/cura impossível, "segredo que a indústria esconde", nome chiclete inventado → morre em ~7 dias), nem comum demais (todo mundo já fala, sem epifania → não converte). Fora do índice = FLAG.
- **Mecanismo entregue, não escondido**: a abertura já fala do mecanismo (desenvolvido ao longo da peça), sem twist tardio "continue assistindo pra descobrir".
- **Claim sem lastro → marcar `[VERIFICAR]`** (nunca afirmar a ciência do mecanismo sem fonte).

**Sinais de loop de morte a reportar ao Dante** (não são reprovação da peça, mas nota de risco): comentários hostis / "isso é golpe" (promessa já inflada — não inflar mais); retenção cai na transição (ruptura tese→oferta); CPM sobe com engajamento caindo (formato saturou — trocar envelope, nunca inflar a promessa).

---

## 7-D. Anti-Referências de Direção de Arte — Reaction Ads (Bateria 6, critérios 3/8/9)

Fonte: `pipeline/data/formatos-criativos.yaml` → `reaction-ads.anti_referencias` + `cod_vs_native.regra_de_mistura`. Aplicar SÓ a peças no formato Reaction Ads (vídeo de reação com PiP). Cada item abaixo é motivo de FIX (ou KILL se for a estética central da peça):

- [ ] **Coach gritando em fundo neon** (roxo/laranja gradiente, roupa de palco, gesticulação excessiva) — o oposto do tom cru/autêntico do formato.
- [ ] **Ostentação alugada** (carro de luxo, mansão, hotel 5 estrelas sem contexto operacional) — quebra o "skin in the game".
- [ ] **Emoji excessivo na legenda** (🔥💸✅ estilo Telegram motivacional) — zero compatibilidade com o tom.
- [ ] **Música de fundo em destaque cortando a voz** — a voz do operador é primeiro plano; música é subordinada ou inexistente.
- [ ] **Transição com efeito** (swoosh, zoom dramático, glitch, partículas) — só corte seco ou fade simples.
- [ ] **Prova pequena / PiP grande**: a prova deve ocupar 60-70% do frame; o operador em PiP nunca maior que a prova. Invertido = FIX.
- [ ] **Legenda ausente**: legenda burnada é obrigatória em 100% dos vídeos (85% consumidos sem áudio) — ausência = FIX.

**Regra COD/Native (acento único):** um vídeo usa UM acento de cor de legenda — **COD Europa = cobre (#B08050)**; **Native Ads = verde petróleo (#3A8A72)**. **Misturar os dois acentos no mesmo vídeo = incongruência de direção de arte = FIX.** Quando o ad serve às duas ofertas, usar o acento cobre e mencionar o Native só no CTA oral — nunca os dois acentos juntos. Badge "AO VIVO" não deve aparecer no ângulo Ensino (quebra o didatismo).

---

## 8. Benchmarks de Criativo para Calibrar Notas (rubrica 1-10)

Régua completa: `pipeline/data/benchmarks-ads.yaml`. Referência rápida para ancorar notas:

### 8.1 Retenção / hook (critérios 1 e 8)
| Métrica | Fraco | Bom | Excelente | Fonte |
|---------|-------|-----|-----------|-------|
| Watch time médio de vídeo-ad | 22s | 54s | 2min | `[fonte: EXTRACT-MOD-14-16.md]` |
| Hook rate (3s view) | 20% | — | 60% (triplica a audiência downstream) | `[fonte: EXTRACT-MOD-04-08.md]` |

- Hook obrigatório nos primeiros 2-4 segundos do video ad. `[fonte: EXTRACT-1000-BUYERS.md]`
- Primeiros 5-15s são críticos; 30-60s = micro-lead; quem fica 3-5 min provavelmente fica 12-15+. `[fonte: EXTRACT-MOD-04-08.md]`
- KPI recomendado: cost-per-10s-view — "First 10 seconds is everything". `[fonte: EXTRACT-MOD-14-16.md]`
- Case SleepGram: trocar APENAS o hook levou watch time de 22s / breakeven em $60k para ROI 94% no dia seguinte — hook é a alavanca nº 1; peça com corpo bom e hook fraco é FIX de hook, nunca KILL. `[fonte: EXTRACT-MOD-14-16.md]`
- TikTok: 80% do tráfego compra ou abandona em <30s no mobile → criativo vertical punchy que resolve a decisão nos primeiros segundos. `[fonte: EXTRACT-ZIP-MOD-13-FUNNEL-FACTORS.md]`
- Queda acentuada de watch time nos primeiros segundos = hook ruim; iterar os 3 primeiros segundos. `[fonte: EXTRACT-MOD-09-13.md]`

### 8.2 Volume e teste (contexto do lote — critério 5)
- Testar 30-50+ ads por oferta; o maior erro é testar 5-10 e parar. `[fonte: EXTRACT-1000-BUYERS.md]`
- Pelo menos 3 hooks por criativo; 30+ hooks por rodada; equipes grandes testam 100+ micro-leads. `[fonte: EXTRACT-MOD-04-08.md]`
- Hook bank de 80-90 hooks em 10-12 categorias ANTES de escrever; nunca lançar com 1 hook. `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`
- Mínimo 800-1000 cliques por variação antes de matar ou escalar (48 cliques com 7% de conversão NÃO é estatisticamente relevante). `[fonte: EXTRACT-EVALDO-S09-11.md]`
- Sempre manter versão "safe" ao testar creatives intrigantes: começar safe → provar conversão → só então intrigante. `[fonte: EXTRACT-EVALDO-S09-11.md]`
- ~50% de falha em testes é performance normal, não processo quebrado — calibra a expectativa do lote. `[fonte: EXTRACT-EVALDO-S12-14.md]`

### 8.3 Custo (contexto para o par safe/intrigante e proteção de conta)
- Kennedy — custo por solicitação: US$0,40 = excelência; US$0,85 = bom; US$1,20-1,85 = médio/ruim; US$14,20 = terrível. A eficiência do criativo multiplica as "chances" comparáveis com o mesmo budget. `[fonte: EXTRACT-EVALDO-S01-04.md]`
- Education-cost tradeoff: menos awareness = mais educação = maior CAC/CPA (Search alto intent ≈ $250 vs awareness baixo ≈ $1.000-2.000). `[fonte: EXTRACT-MOD-01-03.md]`

### 8.4 Duração por formato (critério 8 — executabilidade)
- Retail-expose: 15s. Reply video: 32-42s. Standard video ad: 30-60s. Vídeo que revela produto: 1-2 min. Vídeo-ad modular: 3 min (hook 0:00-0:15 e agitation 0:15-1:00 variáveis; revelation/proof/CTA fixos). `[fonte: EXTRACT-MOD-09-13.md]` `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`
- Duração fora da faixa do formato declarado = penalizar critério 8.

---

## 9. Rubrica de 10 Critérios — Resumo Operacional

Detalhamento completo com escalas e âncoras: `pipeline/data/quality-criteria-ads.md`. Mínimo de aprovação: 7/10 em cada critério. Hard trigger: <4/10.

| # | Critério | Gate ligado | Nota de quê |
|---|----------|-------------|-------------|
| 1 | Scroll-Stop / Hook 2-4s | — | peça |
| 2 | Sell the Click | — | peça |
| 3 | Congruência com Destino | GA-06 | peça |
| 4 | Linguagem Verbatim do Avatar | — | peça |
| 5 | Diversidade Real de Ângulos | — | LOTE (replicada por peça) |
| 6 | Especificidade | — | peça |
| 7 | Autenticidade Anti-IA | GA-04 | peça |
| 8 | Executabilidade Visual / Shot List | — | peça |
| 9 | CTA Adequado ao Funil | — | peça |
| 10 | Compliance | GA-05 | peça |

**Atenção cruzada**: especificidade SEM fonte é violação do critério 10, não mérito do critério 6 — número inventado zera os dois.

---

## 10. Verdicts por Peça (regras de decisão)

> Espelho operacional de `pipeline/steps/step-09-review-lote.md` e `pipeline/protocols/gates.md`. Em caso de divergência, `pipeline/pipeline.yaml` > `gates.md` > step-09 prevalecem sobre esta tabela.

| Verdict | Condição | Ação |
|---------|----------|------|
| **APPROVE** | Média ≥ 7 E nenhum critério < 4 E critério 10 ≥ 7 | Segue para o step-10 (Dante) |
| **FIX** | Média ≥ 5 E defeito corrigível (nota 4-6, disclaimer faltando, termo da blacklist, shot list incompleta) | Devolve ao autor com instrução ESPECÍFICA; re-review só dos critérios reprovados |
| **KILL** | Média < 5, OU defeito estrutural (ângulo errado, incongruência de mecanismo, claim proibido central), OU 2º FIX consecutivo sem resolver | Peça morre; slot reposto por variação nova do hook-bank |

**Regras duras (sobrepõem a média):**
- Qualquer critério < 4/10 → peça não recebe APPROVE.
- Claim proibido que É o conceito central → KILL; removível sem matar a peça → FIX.
- **Incongruência criativo→destino (GA-06) → veto: sem APPROVE, INDEPENDENTE da nota da rubrica** (gate primário).
- **Ausência de 2+ invariantes (GA-09) → KILL; ausência de 1 → FIX + FLAG.**
- **Falha em qualquer um dos 4 essenciais Makepeace (GA-10) → sem APPROVE.**
- Peça intrigante sem par safe → FIX (o par é criado, não se aprova sem ele — regra UNI-010).
- Peça sem ID de nomenclatura → devolvida sem scoring.
- Anti-referência de arte em Reaction Ads / mistura de acento COD-Native → FIX.

---

## 11. Regras de Lote (decisão agregada)

> Espelho operacional de `pipeline/steps/step-09-review-lote.md` e `pipeline/protocols/gates.md`. Em caso de divergência, `pipeline/pipeline.yaml` > `gates.md` > step-09 prevalecem sobre esta tabela.

| Condição do lote | Ação |
|------------------|------|
| >20% das peças com falha anti-IA (critério 7 < 7) | **LOTE INTEIRO DEVOLVIDO** ao autor (GA-04) — problema sistêmico do prompt/processo |
| Critério 5 (diversidade) < 7 no lote | Devolvido à Helena/autores: refazer distribuição de ângulos ANTES do re-review peça a peça |
| Lote não cumpre a matriz do C2 (GA-03) | Devolvido sem scoring individual |
| ≥80% APPROVE e regras duras ok | Lote **APROVADO** → step-10 |
| 3 ciclos com os mesmos problemas | **ESCALATE** ao Capitão → checkpoint com o comandante |

---

## 12. Heurísticas de Revisão em Volume (anti-fadiga)

1. **HV-001 — Recalibração a cada 10 peças**: reler os âncoras de nota 3 e nota 8 do critério em `pipeline/data/quality-criteria-ads.md` e 1 caso de `knowledge/examples.md`. A régua desliza com o cansaço — sempre para cima.
2. **HV-002 — Bateria por bateria, não peça por peça**: rodar a Bateria 1 no lote INTEIRO antes de abrir a Bateria 2. Varredura homogênea detecta padrão sistêmico (mesmo tique em 12 peças) que a leitura peça-a-peça mascara.
3. **HV-003 — Contadores em tempo real**: anti-IA fails, hits de compliance por id de regra, incongruências. A regra dos 20% exige o número exato, não impressão.
4. **HV-004 — Sequência de APPROVE é sinal de alerta**: 8+ APPROVEs seguidos → parar e re-revisar as 3 últimas contra os âncoras. Ou o lote está excepcional, ou a régua caiu.
5. **HV-005 — Dúvida entre duas notas = a menor**: em anúncio, nota inflada custa dinheiro real na matriz do Dante. O mercado é a verdade final — o teste decide, não a benevolência da revisora. `[fonte: EXTRACT-EVALDO-S09-11.md]`
6. **HV-006 — Peça espelhada, review espelhado**: pares safe/intrigante são revisados em sequência, lado a lado — a diferença entre eles deve estar SÓ no eixo de intriga, nunca no mecanismo/promessa.
