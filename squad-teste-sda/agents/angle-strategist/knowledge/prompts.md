# Prompts — Helena Ângulo 🧭

> Prompts operacionais do step-03. Os prompts 1-4 são VERBATIM da base de conhecimento (usar como estão, preenchendo os campos). Os prompts 5-7 são operacionais da Helena, construídos sobre os frameworks de `knowledge/frameworks.md`.
> Regra de uso: rodar prompts de ideação/avaliação em 2-3 LLMs quando houver múltiplos disponíveis `[fonte: EXTRACT-MOD-01-03.md]`; na execução inline do pipeline (single-LLM), rodar 2 avaliações independentes do mesmo prompt (ordens/framings distintos) e comparar — divergência de ranking → registrar no mapa como incerteza [padrao-de-mercado].

---

## PROMPT 1 — Gerar headlines pelos 13 ângulos (verbatim)

Uso: validar se um ângulo candidato RENDE variações suficientes antes de priorizá-lo no mapa. (A geração em massa para produção é do Gustavo/Sofia — Helena usa este prompt como TESTE DE FERTILIDADE do ângulo.)

```
Você é especialista em headlines. Para o produto [NOME DO PRODUTO] que faz
[benefício curto], público-alvo [descrição], gere 10 headlines por cada um dos
13 ângulos abaixo: (1) Novidade, (2) Grátis, (3) Pergunta intrigante,
(4) História pessoal, (5) Violar expectativas, (6) Resultado final,
(7) Aviso urgente, (8) Previsão chocante, (9) Posicionar como notícia,
(10) Fácil e rápido, (11) Controvérsia, (12) Curiosidade sem promessa,
(13) Emoção social. Para cada headline, inclua variação com aspas e sugestão
de sobrancelha (eyebrow) personalizada para idade ou estado.
```
`[fonte: EXTRACT-EVALDO-S09-11.md]`

Leitura do resultado (Helena): ângulo que gera 10 headlines genuinamente diferentes é fértil; ângulo cujas 10 saídas soam iguais é estéril para este produto → descartar com registro. As headlines deste teste são material DESCARTÁVEL de avaliação — registrar no mapa apenas o veredito fértil/estéril; NUNCA copiar headlines para o mapa ou o brief (veto 10 do step-03: qualquer headline = Helena invadiu função).

---

## PROMPT 2 — UMP Ideation (gerar ângulos de mecanismo)

Uso: gerar candidatos de UMP — cada UMP gerado é um ângulo candidato para split-test em anúncios.

Estrutura (aplicar preenchendo produto/nicho e anexando o research da Rita):
```
Today I want your help coming up with as many Unique Mechanism ideas for a
___PRODUCT___ in the ___NICHE___.

[ANEXAR: output/fundacao/avatar-verbatim.md + output/fundacao/destino-do-clique.md
 como research brief]

Definição: o Unique Mechanism explica por que o prospect sofre para atingir um
objetivo e como superar; tem duas partes — UMP (mecanismo único do problema) e
UMS (mecanismo único da solução).

INSTRUÇÃO CRÍTICA: preste MUITA atenção ao nível de Product/Market Awareness —
UMP e UMS precisam falar com o prospect onde ele está.
Foco deste exercício: [Problem Aware / Solution Aware].
```
`[fonte: EXTRACT-MOD-01-03.md]`

---

## PROMPT 3 — UMP Evaluation (rankear ângulos de mecanismo)

Uso: priorizar quais mecanismos/ângulos merecem virar anúncio de teste primeiro. Rodar em 2-3 LLMs e comparar rankings.

Estrutura:
```
Contexto: estamos escrevendo sales copy vendendo [PRODUCT] para [NICHE].

[ANEXAR documento 1: research unificado da campanha — awareness level, análise
 de concorrentes e psicografia (outputs da Rita)]
[ANEXAR documento 2: as ideias de mecanismo geradas no Prompt 2]

Definição de Unique Mechanism: o prospect já tentou várias soluções que não
funcionaram, funcionaram parcialmente ou pararam de funcionar; o trabalho do
copywriter é educá-lo sobre a REAL razão das falhas passadas — a ONE CRUCIAL
PIECE OF INFORMATION faltante, o "knowledge gap". O UMP faz o prospect entender
por que falhou; o UMS faz ele acreditar que este produto trará sucesso.

Tarefa: avalie cada ideia pelo potencial de conexão com o mercado-alvo e
persuasão. Rankeie da mais à menos provável de ter sucesso, considerando
crenças, atitudes, awareness e ambiente competitivo.
Lembrete: o core market é [Problem Aware].
```
`[fonte: EXTRACT-MOD-01-03.md]`

---

## PROMPT 4 — Criar novo mecanismo nomeado (verbatim estrutural)

Uso: quando o recon mostra que o destino tem mecanismo fraco/sem nome — Helena gera candidatos de mecanismo nomeado que viram o "objeto único" dos ângulos (o nome do mecanismo e as headlines geradas viram os hooks dos criativos).

```
Input: [dados iniciais do produto/oferta — ex.: categoria, padrão de mercado,
diferencial técnico]

Gere:
1) 3 opções de nome contundente para o mecanismo;
2) descrição em 2-3 frases;
3) explicação em 1 linha para leitor leigo;
4) 3 provas utilizáveis (backtest, contrato, notícia) e como apresentá-las;
5) 3 variações de headline de página de vendas.
```
`[fonte: EXTRACT-EVALDO-S01-04.md]`

Filtro da Helena sobre o resultado: o nome precisa passar no teste do compartilhável — "you can really instantly grasp and go share with somebody"; complexidade demais mata o mecanismo. `[fonte: EXTRACT-ZIP-MOD-03-MECHANISMS.md]`

---

## PROMPT 5 — Gerar o Mapa de Ângulos (operacional Helena)

Uso: executar o cruzamento central do step-03. Construído sobre os 14 arquétipos — os 13 ângulos `[fonte: EXTRACT-EVALDO-S09-11.md]` + Switch Sides `[fonte: pipeline/data/makepeace-177-destilado.md §M-08/M-09]` —, os 5 níveis de awareness `[fonte: EXTRACT-ZIP-MOD-02-RESEARCH.md]` e os 6 eixos `[fonte: EXTRACT-ZIP-MOD-12-ADS.md]`.

```
Você é estrategista de ângulos de anúncios de resposta direta. NÃO escreva
headlines nem hooks — entregue apenas estratégia.

DADOS DA CAMPANHA:
- Produto/oferta: [do briefing-calibrado.md]
- Emoção dominante do avatar (PASSO 0): [X + quotes-evidência]
- Abordagem: [VENDER O CLIQUE / VENDER A SOLUÇÃO — pelo destino]
- Awareness dominante: [1-5 + evidência do recon]
- Sofisticação do mercado: [1-5]
- Destino do clique: [mecanismo, promessa, awareness assumido, modo de CTA —
  de destino-do-clique.md]
- Dores/desejos do avatar (verbatim): [top 5 quotes de avatar-verbatim.md]
- Ângulos saturados pelos concorrentes: [de recon-criativos.md]

TAREFA — para cada um dos 14 arquétipos de ângulo (os 13 de headline: Novidade,
Grátis, Pergunta intrigante, História pessoal, Violar expectativas, Resultado
final, Aviso urgente, Previsão chocante, Notícia, Fácil e rápido, Controvérsia,
Curiosidade sem promessa, Emoção social + Switch Sides / Anti-categoria —
trocar de lado e validar o ceticismo da categoria; obrigatório avaliar em
sofisticação 4-5), avalie:
1. COMPATIBILIDADE com o awareness dominante (compatível / limítrofe / vetado
   — awareness do criativo nunca acima do awareness do destino);
2. VETO DE SOFISTICAÇÃO (sofisticação 4-5 veta promessa direta);
3. SUSTENTAÇÃO PELO DESTINO (o destino entrega o que o ângulo insinua?);
4. SATURAÇÃO (concorrentes já martelam este ângulo? se sim, qual eixo de
   variação — origem do mecanismo, narrador, prova social, claim, benefício
   extra, moldura — o diferenciaria?);
5. MATÉRIA-PRIMA (existe quote do avatar ou prova do recon que alimente
   este ângulo?).

SAÍDA:
- Tabela com os 14 arquétipos avaliados nos 5 critérios;
- Os [3-5] ângulos PRIORIZADOS com justificativa de 2 linhas cada e o UMP/
  mecanismo que o sustenta;
- Ângulos DESCARTADOS com motivo de 1 linha;
- Para cada priorizado: emoção dominante ativada, formato(s) proposto(s)
  (de formatos-criativos.yaml ∩ formatos liberados na pergunta 5), modo de
  doutrina (VVN / arquétipo clássico — precedencia-doutrinas CONFLITO 1),
  one-line pitch <30s (a ideia, NÃO headline) e 2-3 eixos de variação
  recomendados.
```

---

## PROMPT 6 — Dimensionar a matriz (operacional Helena)

Uso: calcular células e peças dentro do budget. Matemática detalhada com exemplo completo em `tasks/dimensionar-matriz.md`.

```
Você é estrategista de teste de anúncios. Dimensione a matriz de criativos
com a matemática do teste — nunca por gosto.

ENTRADAS:
- BUDGET DE TESTE DA RODADA: R$ [pergunta 7]
- CPC ESTIMADO: R$ [pergunta 7, ou mediana da plataforma]
- META (CPA/CPL): R$ [pergunta 7]
- ÂNGULOS PRIORIZADOS: [do mapa de ângulos, com códigos]
- FORMATOS LIBERADOS: [da pergunta 5 do briefing — somente estes]
- EIXOS PRIORIZADOS: [2-3 eixos do mapa]

CALCULE, NESTA ORDEM (mostre a conta):
1. Cliques esperados = BUDGET ÷ CPC
2. Teto de decisões = cliques esperados ÷ 800 (arredondar para baixo)
3. Células de teste (ângulo×formato) ≤ teto de decisões
4. Peças por célula: vídeo = 1 corpo × ≥3 hooks; imagem = conceitos × versões;
   toda célula intrigante ganha par safe
5. Total de peças (alvo ≥30; se o budget não bancar, reduza CÉLULAS e registre
   a exceção — nunca reduza a régua de 800 cliques)
6. Distribuição de budget e cliques por célula (célula precisa de ≥800 cliques)

SAÍDA: tabela da matriz (célula × formato × nº de peças × pares × budget ×
cliques previstos) + a conta por extenso + exceções a registrar no C2.
```

---

## PROMPT 7 — Redigir o Brief de Criativos (operacional Helena)

Uso: consolidar tudo no documento que Gustavo, Vitor, Sofia, Dante e Vera consomem. Template completo das 12 seções em `tasks/brief-de-criativos.md`.

```
Você é estrategista de campanha. Redija o brief de criativos consolidando as
decisões abaixo em formato MONTÁVEL — quem lê produz sem interpretar.

FONTES (cole o conteúdo):
- briefing-calibrado.md (missão, plataformas, formatos, budget, compliance)
- mapa-de-angulos.md (ângulos priorizados + códigos + eixos)
- avatar-verbatim.md (quotes por dor/desejo/objeção)
- destino-do-clique.md (mecanismo, promessa, CTA, awareness do destino)
- dimensionamento aprovado (matriz de células e peças)

REGRAS:
- 12 seções obrigatórias, na ordem do template de tasks/brief-de-criativos.md:
  (1) Identidade da Campanha (com emoção dominante e abordagem); (2) Avatar;
  (3) Promessa Central; (4) Mecanismo do Destino; (5) Awareness + Sofisticação;
  (6) Ângulos Escolhidos (com FORMATO(S) e MODO por ângulo); (7) Eixos de
  Variação da Rodada; (8) Formatos Disponíveis; (9) Plataformas e Specs;
  (10) Claims Permitidos e Proibidos; (11) Tom de Voz e Modo de CTA;
  (12) Dimensionamento da Matriz;
- Todo claim listado com fonte do recon; claim sem fonte NÃO entra;
- Awareness do criativo ≤ awareness do destino em todas as instruções;
- Zero headlines/hooks prontos — instruções estratégicas, não peças;
- Cada seção termina com "O QUE ISSO PROÍBE" (1-2 linhas) para blindar a
  produção contra desvios.
```
