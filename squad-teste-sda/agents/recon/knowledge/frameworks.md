# Frameworks de Research — Rita Radar 📡

> Base de conhecimento operacional das 5 frentes de recon (F1-F5). Cada item preserva a fonte original `[fonte: EXTRACT-...]`.
> Uso: consultar ANTES de iniciar qualquer frente. Frameworks definem O QUE buscar; metodologias definem COMO; templates definem o FORMATO do achado; a seção de mineração de comentários abastece a F3.

---

## 1. Frameworks de Research

- **Pesquisa de Mercado por Buckets (Jordan Hall)** — Processo de pesquisa que antecede a criação da oferta, focado em identificar e rankear dores do mercado para achar o produto flagship. Passos: 1) Definir o PRIMEIRO resultado que o cliente precisa (não o resultado final); 2) Pesquisar tudo que existe no mercado para resolver o problema; 3) Rankear dores e frustrações por severidade e frequência, usando spreadsheet com "buckets"; 4) Fontes de pesquisa: fóruns, blogs, revistas, livros (capas e sumários); 5) Identificar UM core bucket (flagship) + side buckets (ofertas laterais). Para ads: os buckets rankeados por severidade/frequência viram ângulos de anúncio priorizados por potencial de resposta. `[fonte: EXTRACT-1000-BUYERS.md]`

- **5 Níveis de Product/Market Awareness (Eugene Schwartz aplicado)** — Diagnóstico do estágio do TAM para decidir formato de copy e assets. Níveis: Unaware → Problem-Aware → Solution-Aware → Product-Aware → Most-Aware. Insights operacionais: a lacuna Unaware → Problem-Aware é a maior; Most-Aware costuma ser ~1% do TAM; target típico para direct response é Product-Aware ou Problem/Solution-Aware (depende do produto). Uso: decidir VSL longa vs curta, advertorial vs PDP. Para ads: define duração, nível de educação e agressividade do hook conforme o estágio predominante do mercado. `[fonte: EXTRACT-MOD-01-03.md]`

- **Eugene Schwartz — Five Stages of Awareness** — Framework clássico dos 5 estágios de consciência do prospect, usado para avaliar prontidão do mercado e planejar mensagens por etapa. 1) Unaware: não sabe do problema; 2) Problem Aware: reconhece o problema mas não conhece soluções; 3) Solution Aware: sabe que soluções existem, mas não o produto/tipo específico; 4) Product Aware: conhece o tipo de solução e avalia features/benefícios de marcas similares; 5) Most Aware: altamente ciente, próximo da compra. Exemplos do material: masterminds de personal branding = Problem Aware dominante seguido de Solution Aware; NAD+ injetável = Unaware 40-50%, Problem 30-35%, Solution 15-20%, Product 5-10%, Most <1-2%; peptide eye serum (TAM 23,66M) = Unaware 5-10%, Problem 20-25%, Solution 40-45%, Product 15-20%, Most 3-5%. Para ads: define o ângulo, a promessa e o nível de explicação de cada anúncio conforme o estágio de consciência do público. `[fonte: EXTRACT-ZIP-MOD-02-RESEARCH.md]`

---

## Diagnóstico de Sofisticação de Mercado (1-5) — F4

> Consolidação operacional do que já existe no squad (agent.md princípio 6 e avatar-verbatim.md passo 8); sinais observáveis marcados [padrao-de-mercado]. É este diagnóstico que seleciona as fórmulas de hook por estágio (`pipeline/data/hook-formulas.yaml`).

| Stage | O mercado já ouviu | Sinal observável na F2 (o que procurar) | Implicação para o criativo |
|-------|--------------------|-----------------------------------------|----------------------------|
| 1 | Quase nenhuma promessa | Pouquíssimos anunciantes; promessa simples já é novidade | Promessa direta funciona |
| 2 | A mesma promessa básica | 2+ concorrentes com promessa idêntica, sem mecanismo nomeado | Promessa direta ampliada ainda funciona |
| 3 | Promessas ampliadas saturadas | Concorrentes escalam número/prazo ("em 7 dias", "3x mais") | Exige MECANISMO nomeado |
| 4 | Mecanismos concorrentes | 2+ concorrentes anunciam mecanismos próprios | Exige mecanismo MELHORADO + prova |
| 5 | Tudo acima, mercado cético | Ads apelam a identidade/tribo/polarização, não a promessa | Exige identidade/polarização |

**Regra de execução:** o diagnóstico DEVE citar ≥2 criativos catalogados na F2 como evidência do stage escolhido; sem F2 completa (modo LINEAR), rotular o stage como INFERÊNCIA. [padrao-de-mercado nos sinais observáveis; stages e implicações já presentes em agent.md princípio 6 e avatar-verbatim.md passo 8]

---

## 2. Metodologias

- **Deep Research for Product-Market Awareness (prompt-driven)** — Metodologia de pesquisa via prompts para estimar TAM e distribuição de awareness de um produto/nicho. Passos: 1) definir nicho, produto, geografia (opcional: demographics); 2) usar sinais: social chatter, artigos, influencers, search trends, sales data; 3) estimar TAM; 4) estimar percentuais do TAM por awareness level; 5) selecionar estágio predominante e documentar links/números. Ferramentas: ChatGPT, Gemini, Claude, Perplexity. Para ads: o estágio predominante dita o ângulo e formato dos anúncios (curto e direto vs educacional). `[fonte: EXTRACT-MOD-01-03.md]`

- **Fluxo Research → Unified Research Document → Feed LLM** — Sequência de tipos de pesquisa que convergem num único documento para alimentar LLMs. Passos: 1) Product/Market Awareness research; 2) Competitor Research; 3) Psychographic Research; 4) Ingredient Research (quando aplicável); 5) combinar tudo num Unified Research Document; 6) alimentar LLMs (Claude Projects etc.) para gerar Brief 2.0 e copy. Consolida a pesquisa que dá matéria-prima (dores, quotes, objeções, claims) para os anúncios. `[fonte: EXTRACT-MOD-01-03.md]`

- **Quad Prompt Methodology (síntese multi-LLM)** — Método para sintetizar relatórios de deep research gerados por LLMs diferentes num relatório unificado via Claude. Passos: 1) rodar deep research em Gemini, Perplexity e ChatGPT (mínimo 2, ideal 3); 2) salvar outputs como PDFs/arquivos de texto; 3) anexar os PDFs ao Claude usando o Quad Prompt; 4) pedir relatório unificado, extraindo insights acionáveis e quotes. `[fonte: EXTRACT-MOD-01-03.md]`

- **Metodologia de Customer Interviews** — Processo de entrevistas manuais com clientes para extrair verbatims e ângulos de copy. Passos: priorizar chamadas manuais (manual > automatizado, especialmente no início); começar com "shoot the s**t" (conversa informal); coletar verbatims exatos; procurar padrões — frase que se repete em >=15 entrevistas vira hipótese de teste; meta: falar com 100 clientes nas próximas semanas. Regra de ouro: "If you do nothing else but talk to customers, you'll get 80%+ of total gains." Para ads: verbatims e frases repetidas viram hooks e headlines com a linguagem exata do avatar. `[fonte: EXTRACT-MOD-14-16.md]`

- **Market Awareness Assessment (metodologia em 7 passos)** — Metodologia para avaliar em que estágio de awareness um mercado está e derivar estratégia. 1) Definir TAM (quem exatamente, critérios e população); 2) Coletar sinais: tendências de busca (keywords + volumes), social chatter (plataformas, hashtags, sentimento), ofertas e preços de concorrentes, relatórios de indústria; 3) Mapear o público nos 5 estágios de Schwartz; 4) Estimar distribuição % por estágio com justificativa (citar buscas, tamanho de mercado); 5) Identificar estágio(s) dominante(s) e implicações estratégicas: prioridades de mensagem, canais, tipos de conteúdo por estágio; 6) Quantificar KPIs táticos por estágio (tráfego, conversão, custo por lead); 7) Iterar com novos sinais (movimentos de concorrentes, triggers de celebridades/influencers). O passo 5 define diretamente as mensagens e canais prioritários dos anúncios. `[fonte: EXTRACT-ZIP-MOD-02-RESEARCH.md]`

- **Metodologia de estimativa de TAM — top-down com filtros (case Peptide Eye Serum)** — Cálculo passo a passo de TAM partindo da população total e aplicando filtros demográficos, econômicos e comportamentais. Step 1 — População total: EUA 2024 ≈ 340,1M; mulheres = 50,5% → ~171,75M; mulheres 35+ ≈ 27,6% → ~93,87M. Step 2 — Filtro econômico: excluir households abaixo de 200% FPL; dados KFF: ~14% abaixo de 100% FPL + ~14% entre 100-199% FPL → 28% excluídos. Step 3 — Filtro comportamental/interesse: taxa blended de 35% (uso de produtos anti-aging). Resultado final: TAM ≈ 23,66 milhões de mulheres americanas 35+ economicamente capazes e comportamentalmente inclinadas a comprar. Para ads: dimensiona e qualifica a audiência-alvo para segmentação e projeção de escala. `[fonte: EXTRACT-ZIP-MOD-02-RESEARCH.md]`

- **Metodologia conceitual de TAM — via proxies (case Injectable NAD+)** — Abordagem conceitual para estimar TAM quando não há dados diretos, usando mercados-proxy e filtros de preço/geografia. 1) Partir da população adulta 18+; 2) Filtrar por interesse em anti-aging/wellness e willingness to pay por tratamentos eletivos; 3) Usar proxies (mercado anti-aging, longevity/wellness, mercado de precursores de NAD+); 4) Aplicar filtros de preço e disponibilidade geográfica. Números: $50-200 por injeção SubQ/IM; $200-1.500+ por sessão IV; terapia eletiva geralmente não coberta por seguro. `[fonte: EXTRACT-ZIP-MOD-02-RESEARCH.md]`

- **Unified Psychographic Profile (metodologia em 8 passos)** — Metodologia para construir o perfil psicográfico unificado de uma audiência (aplicada a mulheres americanas 40+ com preocupações de envelhecimento da pele). 1) Coletar quotes de comunidades (Reddit, fóruns, reviews); 2) Mapear demografia (Gen X / Boomers jovens); 3) Listar atitudes (sociais, políticas, econômicas); 4) Detalhar hopes & dreams, vitórias e fracassos; 5) Mapear forças externas/vilões percebidos; 6) Inventariar crenças centrais e preconceitos; 7) Catalogar soluções já usadas e experiências; 8) Sintetizar em perfil com seção "In Her Own Words". Uso: brief de produto e copy. Para ads: fornece dores, vilões e linguagem literal do avatar — matéria-prima direta de hooks e ângulos. `[fonte: EXTRACT-ZIP-MOD-02-RESEARCH.md]`

- **Metodologia Deep Research multi-LLM (Gemini + competitor + psychographics)** — Workflow de pesquisa profunda usando múltiplos LLMs sobre fontes brutas, com cross-validação por quotes reais. 1) Rodar síntese via LLM (Gemini, Claude, ChatGPT) sobre URLs brutas e threads de fóruns; 2) Exportar os outputs dos LLMs; 3) Cross-validar com quotes brutas; 4) Produzir documentos psicográficos e linguagem descritiva de dor; 5) Extrair nomes de produtos, claims de ingredientes, exemplos de devices; 6) Compilar horror stories e estatísticas de segurança; 7) Entregar outputs finais: perfil psicográfico, messaging hooks, lista de objeções. Os entregáveis finais (hooks e objeções) são insumos diretos para criativos. `[fonte: EXTRACT-ZIP-MOD-02-RESEARCH.md]`

---

## 3. Templates de Research

- **Roteiro de entrevista para depoimentos verificáveis (10 perguntas)** — Roteiro para entrevistar clientes e extrair depoimentos com datas, números e provas documentais. 1. Quando você entrou? (data/hora); 2. Como descobriu o método?; 3. Situação antes (saldo, sentimento); 4. O que fez (passos, quantias)?; 5. O que aconteceu (números)?; 6. Ponto de surpresa/obstáculo?; 7. Provas/screenshots disponíveis?; 8. O que fez depois do resultado?; 9. Pode ceder prints/consentimento?; 10. Em 1 frase: impacto na vida? Extrai depoimentos com números e prints — matéria-prima de criativos de prova social. `[fonte: EXTRACT-EVALDO-S01-04.md]`

- **Template Awareness Journey (linear)** — Diagrama linear da jornada de consciência do prospect: [ Prospect (Point A) ] → Unaware → Problem-Aware → Solution-Aware → Product-Aware → Most-Aware → [ Buyer (Point B) ]. `[fonte: EXTRACT-MOD-01-03.md]`

- **Unified Research Document Template (8 seções)** — Template completo do documento unificado de pesquisa que alimenta o Brief 2.0 e a copy. Seções: 1) Target Market Demographic Overview (foco default: segmentos Problem-Aware e Solution-Aware; idade, renda, fase de vida, papéis, comportamento digital, hábitos de compra); 2) Target Market Psychographic Overview (problemas/dores físicas-visuais/emocionais/práticas; hopes and dreams/estado futuro ideal; como se veem; linguagem a usar e evitar); 3) Primary Promises (promessas de eficácia — numéricas quando aplicável; transformação emocional; melhoria de lifestyle); 4) Objections & How to Address Them (objeções antecipadas + rebuttals: evidência, antes/depois, estudos clínicos, provas passo-a-passo); 5) Existing Solutions Analysis (o que já tentaram — mass market, prestige, DIY, profissional — e por que é inadequado); 6) Language & Communication Style (usar: empoderador, científico-acessível, validante; evitar: youth-obsessed, miracle, instant claims, termos ageist); 7) Digital Behavior & Shopping Cues (queries problem-aware vs solution-aware; plataformas FB/Instagram/TikTok; papel de reviews e prova social); 8) Specific Product Notes (resumo do UMP & UMS; ingredientes + claims). As seções 2, 3, 4 e 6 fornecem diretamente dores, promessas, objeções e linguagem para escrever anúncios. `[fonte: EXTRACT-MOD-01-03.md]`

- **Template J — Captura de Customer Interview** — Ficha padronizada para registrar entrevistas com clientes. Campos: Date; Age/Demo; Context; Exact quotes (top 10); Emotions observed; Product usage specifics; Tangential items; Potential angle; Frequency of phrase elsewhere. O campo "Potential angle" + quotes exatas alimentam diretamente novos ângulos de anúncio. `[fonte: EXTRACT-MOD-14-16.md]`

- **Template: Market Awareness Assessment (verbatim copiável)** — Versão copiável em 7 blocos da metodologia de Market Awareness Assessment, preservada verbatim no material. 1) Define TAM (who exactly? criteria & population); 2) Gather signals: search trends (keywords + volumes), social media chatter (platforms, hashtags, sentiment), competitor offerings & pricing, industry reports & market sizes; 3) Map audience to Eugene Schwartz five stages (Unaware / Problem / Solution / Product / Most Aware); 4) Estimate distribution (% per stage) with rationale; 5) Identify dominant stage(s) and strategic implications: messaging priorities, channels to prioritize, content types per stage; 6) Quantify tactical KPIs (traffic, conversion, cost-per-lead targets) por estágio; 7) Iterate with new signals (competitor moves, celebrity/influencer triggers). Output alimenta o planejamento de mensagens e canais dos criativos por estágio. `[fonte: EXTRACT-ZIP-MOD-02-RESEARCH.md]`

- **Template: Unified Psychographic Profile (13 seções)** — Template completo copiável do documento de perfil psicográfico do avatar. 1) Who Is Your Customer? (resumo demográfico); 2) In Her Own Words (3-6 quotes verbatim); 3) What Attitudes Do They Have? (religiosas, políticas, sociais, econômicas); 4) Hopes and Dreams (aspirações em bullets); 5) Victories and Failures (bullets separados); 6) What Outside Forces Do THEY Believe Have Prevented Their Best Life? (vilões/fatores externos); 7) Prejudices (principais preconceitos); 8) Core Beliefs About Life, Love, and Family (1-3 frases); 9) Other Existing Solutions (produtos tópicos com marcas e ingredientes, tratamentos profissionais, devices caseiros, suplementos); 10) What Has Their Experience Been Like? (likes, dislikes, horror stories); 11) Does the Market Believe Existing Solutions Work? (narrativa + quotes-chave); 12) Curiosity / Unique Attempts and Lost Solutions (anedotas históricas, ingredientes "esquecidos"); 13) Corruption / Modern Betrayal Narrative (se relevante). As seções 2, 6, 11, 12 e 13 alimentam diretamente hooks, vilões, ceticismo e narrativas de traição usadas em criativos. `[fonte: EXTRACT-ZIP-MOD-02-RESEARCH.md]`

---

## 4. Mineração de Comentários & Reply Videos (frente F3)

> A F3 da Rita coleta e rankeia as objeções; os itens abaixo definem o padrão de coleta E o formato de consumo rio abaixo (reply videos do Vitor) — a Rita entrega a matéria-prima já no formato que o consumidor precisa.

- **Common Reply Video (vídeo-resposta com sticker)** — Framework de criativo que responde comentários/objeções comuns em vídeo curto com sticker do comentário; excelente para retargeting. Passos: 1) Identificar top 10-15 comentários/objeções; 2) Criar sticker/overlay com o comentário (tocomment.com); 3) Gravar resposta direta de 30-45s (recomendado 32-42s); 4) Editar no CapCut e publicar como orgânico e/ou ad de retargeting. `[fonte: EXTRACT-MOD-09-13.md]`

- **Metodologia A — Série de Reply Videos para retargeting** — Passo a passo completo para construir série de vídeos-resposta cobrindo as objeções que impedem a compra. 1) Coletar comentários/top objeções; 2) Selecionar 10-15 razões pelas quais prospects não compraram; 3) Para cada razão: criar sticker (tocomment.com), escrever script de 30-45s, gravar vertical, editar no CapCut; 4) Publicar orgânico e/ou rodar como ad de retargeting para audiência warm; 5) Medir CTR/CVR e iterar nos scripts que mais convertem. `[fonte: EXTRACT-MOD-09-13.md]`

- **Benchmarks de duração de vídeo-ads e VSLs** — Retail-expose: 15s; Reply videos: 32-42s (faixa 30-45s); Standard video ads: 30-60s; Vídeo de awareness que revela produto/problema: 1-2 min; Mini VSLs: 1-8 min (talvez até 10 min); Long VSL: 35-45 min (pre-sell pesado); outros exemplos citados: 3-10 min. `[fonte: EXTRACT-MOD-09-13.md]`

- **Ferramentas: tocomment.com + CapCut** — Stack para produzir reply videos com stickers: tocomment.com para criar os stickers/overlays de comentário; CapCut para editar os vídeos verticais. Fluxo: sticker → gravação vertical → edição CapCut → publicar orgânico/retargeting. `[fonte: EXTRACT-MOD-09-13.md]`

- **Template de Reply Video (sticker + resposta rápida)** — Estrutura com timing do vídeo-resposta de retargeting: Sticker overlay (tocomment); Hook (0-3s); Answer (3-30s) — total 30-42s; CTA no final. Edição: overlay do sticker, formato vertical, salvar para retargeting. `[fonte: EXTRACT-MOD-09-13.md]`

- **Template Retargeting Objection Series (10-15 vídeos)** — Série estruturada de vídeos de objeção para retargeting, um por objeção: cobrir as top 10-15 objeções, cada uma com vídeo de 32-42s no formato reply video (sticker + hook + resposta + CTA); processo completo na Metodologia A (coletar objeções → sticker → script → gravar vertical → CapCut → publicar orgânico/retargeting → medir CTR/CVR). `[fonte: EXTRACT-MOD-09-13.md]`

---

## Regras Inegociáveis do Recon

1. **NUNCA inventar dados** — se não tem, declarar "dado não encontrado"
2. **SEMPRE citar fonte** — toda afirmação rastreável (URL, plataforma, data de coleta)
3. **SEMPRE diferenciar FATO de INFERÊNCIA** — não confundir dado real com interpretação
4. **SEMPRE incluir "SO WHAT?"** — o que o achado significa para o lote de anúncios
5. **SEMPRE pesquisar em MÚLTIPLAS plataformas** — nunca apenas 1 fonte
6. **SEMPRE consolidar 1 frente por vez** — não misturar dados de frentes diferentes
