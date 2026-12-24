# Quality Criteria — Máquina de ADS Milionários

Rubrica de REVIEW POR LOTE usada pela Vera Veredito (Reviewer) no step-09-review-lote.
Diferente de uma peça única, aqui se avalia (1) cada peça individualmente nos 10 critérios
e (2) o LOTE como unidade (diversidade, pareamento safe/intrigante, taxa de falha anti-IA).
Resultado gravado em `output/rodada-NN/review-vera.md`.

Gates executados neste review: **GA-04** (anti-IA), **GA-05** (compliance), **GA-06** (congruência — PRIMÁRIO, veto), **GA-09** (4 invariantes), **GA-10** (essenciais Makepeace).
Pré-condição de entrada: lote cumpre a matriz aprovada no C2 (**GA-03** — nº de peças, ângulos,
hooks alternativos, pares safe/intrigante). Lote fora da matriz volta ao autor SEM scoring.

## 10 Critérios de Avaliação

| # | Critério | Min. Aprovação | Hard Trigger |
|---|----------|----------------|--------------|
| 1 | Scroll-Stop / Hook 2-4s | 7/10 | < 4/10 |
| 2 | Sell the Click | 7/10 | < 4/10 |
| 3 | Congruência com Destino (GA-06) | 7/10 | < 4/10 |
| 4 | Linguagem Verbatim do Avatar | 7/10 | < 4/10 |
| 5 | Diversidade Real de Ângulos (lote) | 7/10 | < 4/10 |
| 6 | Especificidade | 7/10 | < 4/10 |
| 7 | Autenticidade Anti-IA (GA-04) | 7/10 | < 4/10 |
| 8 | Executabilidade Visual / Shot List | 7/10 | < 4/10 |
| 9 | CTA Adequado ao Funil | 7/10 | < 4/10 |
| 10 | Compliance (GA-05) | 7/10 | < 4/10 |

Critérios 1-4 e 6-10 são notas POR PEÇA. Critério 5 é nota DO LOTE (replicada em cada peça no relatório).

---

## Detalhamento

### 1. Scroll-Stop / Hook 2-4s

**Definição:** os primeiros 2-4 segundos (vídeo) ou a primeira leitura visual+headline (imagem) interrompem o scroll de quem não estava procurando o produto. O anúncio disputa atenção com conteúdo orgânico, não com outros anúncios.

**O que olhar:**
- Vídeo: o frame 0 e a primeira frase falada/on-screen criam interrupção de padrão? Texto on-screen presente desde o segundo 0 (assumir mute)?
- Imagem: em 1 segundo de olhada, algo prende (contraste visual, headline com tensão, elemento inesperado)?
- O hook passa nos 3 filtros: é emocional? é simples (cabe em 1 frase)? é único/inesperado?
- Existe "throat clearing" (abertura com contexto irrelevante, logo, vinheta)? Se sim, penalizar.

**Escala:**
- 9-10: Impossível não parar. Interrupção de padrão genuína, nunca vista neste nicho.
- 7-8: Para a maioria do público-alvo. Forte, otimizável.
- 5-6: Para quem já tem o problema latente. Público frio passa reto.
- 3-4: Hook genérico, já visto 100 vezes no feed.
- 1-2: Abre com logo, saudação ou clichê. Morte no primeiro segundo.

**Nota 3:** vídeo abre com "Oi, gente! Hoje eu vim falar de um produto incrível que mudou minha vida..." (4 segundos queimados sem tensão nenhuma).
**Nota 8:** vídeo abre com a criadora jogando 3 potes de suplemento no lixo e o on-screen "parei de tomar colágeno depois que li ISSO" (conflito + curiosidade no segundo 1).

### 2. Sell the Click

**Definição:** o anúncio frio vende o CLIQUE, não o produto. O trabalho de convencer é da página de destino; o anúncio cria tensão suficiente para o clique valer a pena. Vender o produto inteiro no criativo eleva ceticismo e queima o argumento da página.

**O que olhar:**
- O anúncio revela o mecanismo completo? (over-explain = penalizar em tráfego frio)
- Existe loop aberto que só a página fecha?
- Preço, oferta e garantia aparecem no criativo frio? (sinal de venda prematura — exceto retargeting, onde é permitido e desejado)
- Exceção controlada: em retargeting/base quente, claims diretos empilhados com prova são o padrão correto — avaliar contra o tier declarado da peça.
- **Peça declarada MODO VVN no brief:** avaliar "sell the click" por tensão de crença construída, não por loop escondido — mecanismo entregue NÃO penaliza (é a doutrina do modo; ver precedencia-doutrinas.md, Conflito 1); penaliza entregar também oferta/preço ou esgotar a prova (a página mantém o papel de aprofundamento). Régua VVN: 9-10 = mecanismo entregue + prova teasada + CTA de continuação; 3-4 = mecanismo + oferta + preço no frio.

**Escala:**
- 9-10: Tensão perfeita: promessa específica + mecanismo teasado sem entrega. O clique é inevitável.
- 7-8: Vende o clique com pequenos vazamentos (1 detalhe do mecanismo entregue cedo demais).
- 5-6: Meio a meio: explica demais OU intriga de menos.
- 3-4: Mini-VSL disfarçada: mecanismo + oferta + preço no anúncio frio.
- 1-2: Catálogo ambulante. Zero razão para clicar (já contou tudo).

**Nota 3:** anúncio frio de 60s que explica o método dos 3 pilares, mostra o preço de R$497 e detalha a garantia — a página de destino vira redundância.
**Nota 8:** "Ela descobriu por que 9 em 10 dietas falham depois dos 40 — e não tem nada a ver com comida. O que ela faz toda manhã está no vídeo" + CTA para a VSL.

### 3. Congruência com Destino (GA-06)

**Definição:** a peça é coerente com `output/fundacao/destino-do-clique.md`: mesmo mecanismo, mesma promessa, awareness do criativo ≤ awareness assumido pela página, CTA compatível (tease vs direto). Incongruência = clique caro que não converte + risco de compliance (bait-and-switch).

**O que olhar:**
- O mecanismo citado/teasado no anúncio é o MESMO que a página entrega (mesmo nome, mesma lógica)?
- A promessa do anúncio existe na página? (anúncio não pode prometer MAIS que o destino sustenta)
- Nível de awareness: o anúncio assume conhecimento que a página não constrói? (ex.: anúncio product-aware mandando para VSL unaware)
- O tipo de CTA bate com o destino (tease para VSL; direto para PDP/checkout; conversacional para WhatsApp)?
- O inimigo/vilão do anúncio é o mesmo da página (não inventa outro)?

**Escala:**
- 9-10: Continuidade perfeita — a página parece o segundo ato do anúncio.
- 7-8: Congruente com 1 detalhe solto (ex.: promessa com ênfase levemente diferente).
- 5-6: Mesmo tema, mas mecanismo com nome diferente ou awareness desalinhado 1 nível.
- 3-4: Promessa do anúncio não aparece na página, ou awareness desalinhado 2+ níveis.
- 1-2: Bait-and-switch: o clique chega em outra conversa.

**Nota 3:** anúncio promete "o protocolo de 7 minutos" e a VSL de destino nunca menciona protocolo nem tempo — fala de um suplemento.
**Nota 8:** anúncio teasa "a falha das portas de glicose" e a VSL abre explicando exatamente o mecanismo das "portas", com a mesma metáfora.

### 4. Linguagem Verbatim do Avatar

**Definição:** a peça usa as palavras que o avatar realmente usa — extraídas de `output/fundacao/avatar-verbatim.md` (comentários, reviews, entrevistas) — não a paráfrase de marketeiro. O lead precisa se reconhecer na primeira frase.

**O que olhar:**
- Os termos de dor/desejo vêm do verbatim coletado pela Rita (citável linha a linha)?
- Há vocabulário de marketing que o avatar nunca usaria ("potencializar", "transformação definitiva", "solução inovadora")?
- Reply videos: a objeção respondida é uma objeção REAL minerada dos comentários (não inventada)?
- O registro (formalidade, gíria, idade) bate com o avatar do briefing?

**Escala:**
- 9-10: Frases que parecem coladas dos comentários. O lead pensa "saiu da minha cabeça".
- 7-8: Linguagem natural do avatar com 1-2 escorregões de vocabulário de marketing.
- 5-6: Tema certo, palavras erradas: parafraseia a dor em vez de citá-la.
- 3-4: Linguagem de agência: correta, polida e alienígena para o avatar.
- 1-2: Vocabulário que o avatar precisaria de dicionário para entender.

**Nota 3:** "Potencialize sua jornada de emagrecimento com nossa solução inovadora" (nenhuma mulher de 45 anos fala assim).
**Nota 8:** "Eu já não aguentava mais acordar com o corpo travado e aquela sensação de estar inchada até nos dedos" (frase mapeada do verbatim de comentários).

### 5. Diversidade Real de Ângulos (critério de LOTE)

**Definição:** o lote cobre ângulos GENUINAMENTE distintos (conforme mapa de ângulos aprovado no C2), não 30 variações cosméticas do mesmo argumento. Diversidade real é o que a matriz de teste do Dante precisa para aprender algo.

**O que olhar:**
- Quantos ângulos do `output/fundacao/mapa-de-angulos.md` estão representados? (mínimo do GA-03: 3 ângulos distintos)
- Duas peças de "ângulos diferentes" mudariam de verdade a razão de compra, ou só trocaram o adjetivo?
- Os 6 eixos de variação estão sendo usados (não só o eixo "hook")?
- Cada vídeo tem ≥3 hooks alternativos sobre o mesmo corpo (GA-03)?
- Existe par safe/intrigante para cada peça intrigante?

**Escala:**
- 9-10: Cada ângulo ataca uma crença/emoção diferente; a matriz vai produzir aprendizado limpo.
- 7-8: Ângulos distintos com 1 zona de sobreposição.
- 5-6: 2 ângulos reais disfarçados de 4 (variação cosmética).
- 3-4: Um ângulo só com 30 roupas diferentes.
- 1-2: Lote monolítico: mesma promessa, mesmo hook, mesma estrutura em tudo.

**Nota 3 (lote):** 30 peças onde todas abrem com dor de "falta de energia" e fecham com a mesma promessa — só muda a primeira palavra do hook.
**Nota 8 (lote):** 32 peças em 4 ângulos: (a) inimigo comum [a indústria de dietas], (b) mecanismo curioso [portas de glicose], (c) prova social espelhada [mulher 47 anos cética], (d) custo da inação [o que 1 ano parado custa] — cada um com par safe/intrigante.

### 6. Especificidade

**Definição:** números batem adjetivos. Toda promessa, prova e detalhe concreto usa número específico com fonte, no lugar de generalidade inflada. Especificidade é o que separa claim crível de papo de vendedor.

**O que olhar:**
- Promessas com número + prazo + fonte quando existem no claims-map ("nunca usar claim vago quando existe número")?
- Provas sociais com número exato ("4.738 de 4.811 recomendam") em vez de "milhares de clientes"?
- Detalhes sensoriais/concretos em vez de abstração ("acordava 3h da manhã com queimação" vs "se sentia mal")?
- ATENÇÃO: especificidade SEM fonte é violação do critério 10, não mérito do critério 6. Número inventado zera os dois.

**Escala:**
- 9-10: Cada afirmação ancorada em número, nome ou cena concreta com fonte rastreável.
- 7-8: Específico nos claims centrais; genérico em detalhes secundários.
- 5-6: Mistura: 1 número forte cercado de "muitas pessoas", "resultados incríveis".
- 3-4: Adjetivos empilhados: "incrível", "revolucionário", "poderoso" sem um único dado.
- 1-2: Generalidade total — a peça poderia anunciar qualquer produto do nicho.

**Nota 3:** "Milhares de alunos tiveram resultados incríveis com esse método revolucionário."
**Nota 8:** "Dos 212 alunos da última turma, 87 mandaram print da primeira venda em menos de 30 dias — a mais rápida foi da Renata, no dia 6."

### 7. Autenticidade Anti-IA (GA-04)

**Definição:** a peça passa pelo filtro anti-IA (`pipeline/data/anti-ia-blacklist.yaml` — 138 itens, fonte canônica única do gate GA-04, entre termos e padrões estruturais). Anúncio com cara de IA destrói a confiança antes do argumento começar — especialmente em UGC, onde a estética é de pessoa real.

**O que olhar:**
- Varredura da blacklist: zero termos proibidos ("desbloquear", "revolucionário", "não é sobre X, é sobre Y", tríades perfeitas)?
- Estrutura: frases de comprimento variado? Contrações naturais? Imperfeição proposital onde UGC pede?
- Script de UGC soa como pessoa falando de improviso ou como redação lida?
- Texto on-screen: telegráfico e natural, ou "legenda de LLM"?

**Escala:**
- 9-10: Indistinguível de humano; UGC soa improvisado de verdade.
- 7-8: Natural com 1 tique de IA isolado e substituível.
- 5-6: Funcional mas com ritmo sintético perceptível (frases uniformes, conectivos formais).
- 3-4: 3+ termos da blacklist ou estrutura inconfundivelmente de LLM.
- 1-2: Parece prompt não editado. Qualquer nativo digital identifica em 2 segundos.

**Nota 3:** "Descubra como desbloquear todo o seu potencial com essa solução revolucionária que vai transformar sua jornada."
**Nota 8:** "Olha, eu ia nem gravar isso. Mas minha irmã não parava de me perguntar o que eu tava fazendo diferente... então tá, vou mostrar."

### 8. Executabilidade da Direção Visual / Shot List

**Definição:** a direção visual é executável por quem vai produzir, sem interpretação. Vídeo: shot list com tempos, enquadramentos, texto on-screen e ação por corte. Imagem: direção visual + prompt de geração completo + specs por placement. Peça linda no papel que ninguém consegue gravar é peça inútil.

**O que olhar:**
- Vídeo: cada bloco tem tempo (ex.: 0-3s, 3-8s), enquadramento, ação e on-screen text exatos? Duração total bate com o formato (reply 32-42s, retail-expose 15s, vídeo-ad 1-4min)?
- Vídeo: a shot list respeita a capacidade de produção declarada no diagnóstico (pergunta 5: UGC real? avatar IA? loja física?)?
- Imagem: prompt de geração especifica composição, estilo, luz, elementos e área reservada para headline? Specs por placement (feed, stories, reels) presentes?
- Alguma cena exige recurso indisponível (ator extra, locação, produto em mãos que não existe)?

**Escala:**
- 9-10: Produção grava/gera amanhã sem uma única pergunta de volta.
- 7-8: Executável com 1-2 decisões menores deixadas ao produtor.
- 5-6: Direção genérica ("mostrar pessoa feliz usando o produto") que exige interpretação.
- 3-4: Tempos ausentes ou cenas impossíveis para a capacidade declarada.
- 1-2: Só o texto, sem direção visual — metade da peça não existe.

**Nota 3:** "Cena 1: mulher usando o produto em casa. Cena 2: mostrar resultado. Cena 3: CTA." (sem tempos, sem enquadramento, sem on-screen).
**Nota 8:** "0-3s: selfie-cam na cozinha, pote na mão, on-screen 'joguei R$300 de suplemento fora'; 3-9s: close no rótulo do concorrente, dedo apontando a dose, on-screen '600mg? é 10x menos que o estudo'; 9-15s: volta selfie, meio sorriso, 'o que eu uso agora tá no link'."

### 9. CTA Adequado ao Funil

**Definição:** o CTA pede a ação certa para a temperatura do tráfego e o tipo de destino: tease para VSL ("vê o vídeo"), direto para PDP/checkout ("garante o seu"), conversacional para WhatsApp ("chama no whats"). CTA errado desperdiça o clique certo.

**O que olhar:**
- O CTA bate com o destino caracterizado no `output/fundacao/destino-do-clique.md`?
- Tráfego frio: CTA de curiosidade/continuação (não "COMPRE AGORA" no primeiro contato)?
- Retargeting: CTA direto com urgência real (aqui "compre agora" é o correto)?
- O CTA é específico e ativo ("toca no link e vê o minuto 2") ou vago e passivo ("saiba mais se quiser")?
- Vídeo: CTA falado + on-screen? Imagem: CTA na arte ou no primary text (não só no botão da plataforma)?

**Escala:**
- 9-10: Ação única, específica, com razão para agir agora, perfeitamente calibrada ao destino e à temperatura.
- 7-8: CTA correto para o funil, podia ter mais urgência ou especificidade.
- 5-6: CTA genérico ("clique no link") que funciona mas não empurra.
- 3-4: CTA desalinhado (venda dura em frio; tease em retargeting) ou enterrado.
- 1-2: Sem CTA, ou CTA que pede outra ação que o destino não oferece.

**Nota 3:** anúncio frio para VSL de 40min termina com "COMPRE AGORA COM 50% OFF" (a página nem mostra preço antes do minuto 30).
**Nota 8:** anúncio frio para VSL termina com "no vídeo, ela mostra o exame de antes e depois — presta atenção no minuto 3. Toca no link."

### 10. Compliance (GA-05)

**Definição:** a peça está limpa contra `pipeline/data/compliance-claims.yaml` na combinação plataforma × nicho da campanha: zero claims proibidos, padrões arriscados justificados e pareados com versão safe, disclaimers obrigatórios presentes, todo claim com fonte no claims-map. Compliance não protege só a peça — protege a CONTA.

**O que olhar:**
- Varredura de claims_proibidos da(s) plataforma(s) e do nicho (citar o id da regra em caso de hit, ex.: META-P01, SAU-P03)?
- Before/after e atributos pessoais checados especificamente para Meta?
- Promessas de resultado com prazo e income claims checados?
- Todo claim numérico rastreável no claims-map do brief?
- Modo conservador ativo (pergunta 8 do diagnóstico)? Aplicar as 10 regras extras (CONS-01 a CONS-10).

**Escala:**
- 9-10: Limpa em varredura completa; claims com fonte; disclaimers corretos; safe/intrigante pareado.
- 7-8: Limpa nos proibidos; 1 padrão arriscado presente COM justificativa e par safe.
- 5-6: Disclaimer faltando ou 1 claim sem fonte no claims-map (corrigível em 1 linha).
- 3-4: Padrão arriscado sem justificativa/par safe, ou 2+ claims sem fonte.
- 1-2: Claim proibido presente. Risco direto de reprovação/bloqueio de conta.

**Nota 3:** "Você que tem diabetes: esse chá seca 5kg em 7 dias" (atributo pessoal META-P01 + promessa com prazo META-P03 + claim de saúde sem fonte SAU-P01/UNI-001 — tripla violação).
**Nota 8:** "Muita gente acima dos 40 descobriu por que a energia some depois do almoço — um estudo com 212 adultos apontou o motivo (link na bio). Resultados variam." (3ª pessoa, claim com fonte, disclaimer presente).

---

## Verdicts por Peça

| Verdict | Condição | Ação |
|---------|----------|------|
| **APPROVE** | Média ≥ 7/10 E nenhum critério < 4 E critério 10 ≥ 7 E GA-06/GA-09/GA-10 PASS | Peça segue para o step-10 (matriz e lançamento) |
| **FIX** | Média ≥ 5/10 E defeito corrigível (critérios 4-6, disclaimer faltando, termo da blacklist, shot list incompleta) | Devolve ao autor (Vitor ou Sofia) com instrução ESPECÍFICA por critério; re-review só dos critérios reprovados |
| **KILL** | Média < 5/10, OU defeito estrutural (ângulo errado, incongruência de mecanismo, claim proibido que É o conceito central), OU 2º FIX consecutivo sem resolver | Peça morre; o slot na matriz é reposto por variação nova do hook-bank |

**Regras duras (sobrepõem a média):**
- Qualquer critério < 4/10 em uma peça → peça **não recebe APPROVE** (vira FIX se corrigível, KILL se estrutural).
- Critério 10 com claim proibido (nota 1-2) → **KILL** se o claim é o conceito central; **FIX** se é removível sem matar a peça.
- Peça intrigante sem par safe no lote → **FIX** (o par é criado, não se aprova sem ele).
- Peça sem ID de nomenclatura (`R{rodada}-{angulo}-{formato}-{hook}`) → devolvida sem scoring (pré-condição do GA-07).
- Incongruência criativo→destino (GA-06) → **veto: sem APPROVE**, independente da média.
- Ausência de 2+ invariantes (GA-09) → **KILL**; ausência de 1 invariante → **FIX + FLAG**.
- Falha em qualquer essencial Makepeace (GA-10) → **sem APPROVE**.

## Regras de Lote

| Condição do lote | Ação |
|------------------|------|
| > 20% das peças com falha anti-IA (critério 7 < 7) | **LOTE INTEIRO DEVOLVIDO** ao autor (GA-04) — o problema é sistêmico do prompt/processo, não da peça |
| Critério 5 (diversidade) < 7 no lote | Lote devolvido à Helena/autores: refazer distribuição de ângulos ANTES de re-review peça a peça |
| Lote não cumpre a matriz do C2 (nº de peças, ângulos, pares safe/intrigante — GA-03) | Devolvido sem scoring individual |
| ≥ 80% do lote APPROVE e regras duras ok | Lote **APROVADO** → step-10 |
| 3 ciclos de review com o mesmo padrão de problema no LOTE (peças diferentes, mesma causa) | **ESCALATE** ao Capitão → checkpoint com o comandante. Não se aplica à peça individual: a mesma peça com o mesmo problema morre antes, no 2º FIX consecutivo sem resolver (KILL) |

## Formato do Relatório (`output/rodada-NN/review-vera.md`)

Por peça: linha na tabela com ID de nomenclatura, as 10 notas, média, verdict e observação de 1 linha
citando o critério e — em violações de compliance — o id da regra (ex.: "FIX: crit.10 — falta disclaimer SAU-D01").
Por lote: bloco final com % APPROVE/FIX/KILL, taxa de falha anti-IA, nota de diversidade (critério 5),
confirmação dos pares safe/intrigante e o veredito do lote (APROVADO / DEVOLVIDO / ESCALATE).
