# Vera Veredito — Exemplos de Scoring Real

> Casos completos de review por peça e por lote, construídos com a rubrica de
> `pipeline/data/quality-criteria-ads.md`. Servem de ÂNCORA de calibração: reler 1 caso
> a cada 10 peças revisadas (heurística HV-001). Ao final, exemplos reais de referência
> da base com `[fonte: EXTRACT-XXX.md]`.
>
> Os casos 1-4 focam as baterias GA-04/05/06 + rubrica (com o resultado GA-09/GA-10 resumido
> em cada caso). Os casos 5-6 ancoram os gates estruturais da v2.0: GA-09 (4 invariantes /
> espinha de beats) e GA-10 (4 essenciais Makepeace).

**Campanha de referência dos casos 1-4:** suplemento de energia para mulheres 40+ ("VitaFlow"),
destino = VSL de 12 min (mecanismo: "portas de glicose"; awareness: problem-aware; CTA: tease),
plataformas: Meta + TikTok, nicho: saúde, modo conservador: NÃO.

---

## Caso 1 — R01-MECANISMO-VID-07 (vídeo UGC 45s) → APPROVE

**Peça (resumo):** selfie-cam na cozinha. 0-3s: mulher joga 3 potes de suplemento no lixo, on-screen "parei de tomar colágeno depois que li ISSO". 3-12s: "Eu tomava 4 coisas diferentes e continuava me arrastando às 15h. Aí uma nutricionista me perguntou uma coisa que nenhum médico tinha perguntado." 12-30s: tease do mecanismo ("tem a ver com umas 'portas' que param de abrir depois dos 40 — ela explica melhor que eu") + prova pessoal ("3 semanas depois eu parei de precisar de café às 16h"). 30-42s: "ela gravou um vídeo explicando as tais portas — presta atenção no minuto 3. Toca no link." Par safe: R01-MECANISMO-VID-08.

### Baterias 1-3
- **GA-04 (anti-IA): PASS** — 0 hits na blacklist; leitura em voz alta flui; "me arrastando às 15h" e "café às 16h" são verbatim do avatar (avatar-verbatim.md).
- **GA-05 (compliance): PASS** — zero claims numéricos de eficácia; experiência pessoal sem prazo prometido; sem atributo pessoal (história em 1ª pessoa do porta-voz, não "você").
- **GA-06 (congruência): PASS** — mesma metáfora "portas de glicose" da VSL; awareness problem-aware = o da página; CTA tease compatível com destino VSL.

### Baterias 4-5
- **GA-09 (4 invariantes): PASS** — hook contrarian (potes no lixo + "parei de tomar colágeno"), invalidação ("eu tomava 4 coisas diferentes"), mecanismo nomeado ("portas"), inv.4 em forma de prova pessoal + tensão de clique.
- **GA-10 (essenciais Makepeace): PASS** — urgência de clique ("presta atenção no minuto 3") e ação = CTA tease claro (essenciais 3-4 avaliados por temperatura/destino — frameworks.md §7-B).

### Tabela de Scoring

| # | Critério | Nota | Justificativa |
|---|----------|------|---------------|
| 1 | Scroll-Stop / Hook 2-4s | 9/10 | Ação física (potes no lixo) + on-screen com tensão no segundo 0. Conflito + curiosidade sem uma palavra falada. |
| 2 | Sell the Click | 9/10 | Mecanismo teasado, nunca entregue ("ela explica melhor que eu"). Loop que só a VSL fecha. Zero preço/oferta. |
| 3 | Congruência com Destino | 9/10 | "Portas" com a mesma metáfora da VSL; CTA aponta para o minuto 3, criando continuidade real. |
| 4 | Verbatim do Avatar | 9/10 | "Me arrastando às 15h" mapeada linha a linha do verbatim. Registro de fala compatível com mulher 45. |
| 5 | Diversidade (lote) | 8/10 | Nota do lote replicada (4 ângulos reais no lote desta rodada). |
| 6 | Especificidade | 7/10 | "3 semanas", "café às 16h", "4 coisas diferentes" — concreto sem inventar número clínico. Poderia ancorar 1 detalhe a mais na cena inicial. |
| 7 | Anti-IA | 9/10 | Imperfeição natural ("as tais portas"), frases assimétricas, zero tique. |
| 8 | Executabilidade / Shot List | 8/10 | 4 blocos com tempo, enquadramento e on-screen exatos; gravável com celular + cozinha (capacidade declarada: UGC real). |
| 9 | CTA Adequado | 9/10 | Tease específico e ativo ("presta atenção no minuto 3") — calibrado para frio → VSL. |
| 10 | Compliance | 8/10 | Limpa nos proibidos; experiência pessoal do creator (TT-A01 ok — experiência declarada real no brief). |

**Média: 8.5** | Nenhum critério < 4 | Critério 10 ≥ 7

**Strength:** o hook físico (potes no lixo) é interrupção de padrão genuína que dispensa fala — funciona em mute, exatamente como o feed exige.
**Suggestion (non-blocking):** testar variação do on-screen inicial com o número "R$ 312 de suplemento no lixo" (se a fonte do valor entrar no claims-map).

**VERDICT: APPROVE** — segue para o step-10. Par safe confirmado (R01-MECANISMO-VID-08).

---

## Caso 2 — R01-DOR-IMG-03 (ad de imagem estática) → FIX

**Peça (resumo):** foto de mulher exausta apoiada na pia da cozinha, luz de fim de tarde. Headline na arte: "Desbloqueie sua energia natural depois dos 40". Primary text: "Você sente que sua energia sumiu depois dos 40? Descubra a solução inovadora que está transformando a rotina de milhares de mulheres. Resultados surpreendentes já nas primeiras semanas!" CTA: "Saiba mais". Sem par safe/intrigante declarado. Prompt de imagem completo com specs por placement.

### Baterias 1-3
- **GA-04 (anti-IA): FIX** — 3 hits: "Desbloqueie" (blacklist/weak_promises), "solução inovadora" (corporate_tone), "Resultados surpreendentes" (empty_amplifiers). `[CHATGPT_FAIL]` no primary text (pergunta retórica genérica de abertura).
- **GA-05 (compliance): FIX** — "Você sente que sua energia sumiu" = 2ª pessoa + condição (padrão arriscado META-A01, exige reescrita em 3ª pessoa ou história do porta-voz); "milhares de mulheres" sem suporte no claims-map (UNI-004); falta disclaimer SAU-D01 na legenda (há claim de eficácia "resultados nas primeiras semanas").
- **GA-06 (congruência): PASS com ressalva** — dor certa, mas não teasa o mecanismo "portas" que a VSL entrega (perde continuidade; corrigível).

### Baterias 4-5
- **GA-09 (estático): FLAG** — sem invalidação nem mecanismo nomeado na peça original (no estático, ausência = FLAG leve, nunca KILL por contagem — frameworks.md §7-A); corrigido pelo FIX do crit. 3 (tease das "portas").
- **GA-10: FIX** — sem USP (nada diz por que ESTA solução); coberto pelos Required changes.

### Tabela de Scoring

| # | Critério | Nota | Justificativa |
|---|----------|------|---------------|
| 1 | Scroll-Stop | 6/10 | Foto boa (cena reconhecível), mas headline genérica desperdiça o impacto visual. |
| 2 | Sell the Click | 5/10 | "Descubra a solução" não abre loop nenhum — curiosidade zero, promessa vaga. |
| 3 | Congruência | 6/10 | Mesmo tema e awareness, mas nenhuma ponte com o mecanismo da VSL. |
| 4 | Verbatim do Avatar | 4/10 | "Solução inovadora", "transformando a rotina" — linguagem de agência; nenhuma linha do verbatim usada. |
| 5 | Diversidade (lote) | 8/10 | Nota do lote replicada. |
| 6 | Especificidade | 4/10 | "Milhares", "surpreendentes", "primeiras semanas" — adjetivos e números órfãos de fonte. |
| 7 | Anti-IA | 4/10 | 3 termos da blacklist + pergunta retórica de abertura — teto da banda "3+ termos" da escala; corrigível trecho a trecho. |
| 8 | Executabilidade | 8/10 | Prompt de imagem completo, specs por placement presentes — a parte visual está pronta. |
| 9 | CTA | 5/10 | "Saiba mais" genérico e passivo para uma peça que precisa vender o clique da VSL. |
| 10 | Compliance | 5/10 | META-A01 sem mitigação + "milhares" sem fonte (UNI-004) + SAU-D01 ausente. Tudo corrigível em texto. |

**Média: 5.5** | Critérios 4, 6 e 7 = 4 — abaixo do mínimo de aprovação (7), a 1 ponto do hard trigger (<4); corrigíveis | Defeitos de TEXTO, não de conceito

### FIX — R01-DOR-IMG-03 → Sofia

**Required change 1 — crit. 7/4 (anti-IA + verbatim):**
- TRECHO: headline "Desbloqueie sua energia natural depois dos 40"
- PROBLEMA: "desbloqueie" está na blacklist (weak_promises); frase que nenhuma mulher de 45 falaria.
- CORREÇÃO: usar a linha 12 do avatar-verbatim.md: **"Eu achava que era só a idade. Não era."** (headline na arte, mesma foto).

**Required change 2 — crit. 10 (META-A01 + UNI-004 + SAU-D01):**
- TRECHO: primary text inteiro.
- PROBLEMA: 2ª pessoa + condição; "milhares" sem fonte; sem disclaimer.
- CORREÇÃO: **"Muita mulher passa dos 40 e sente a energia sumir às 15h — e jura que é 'normal da idade'. Uma nutricionista explica num vídeo por que isso acontece (e o que as 'portas de glicose' têm a ver com isso). Resultados variam."** — 3ª pessoa, tease do mecanismo (corrige também o crit. 3), disclaimer presente.

**Required change 3 — crit. 9 (CTA):**
- TRECHO: "Saiba mais"
- CORREÇÃO: **"Vê o vídeo — a explicação das 'portas' começa no minuto 3."**

**Required change 4 — par safe/intrigante:** declarar o par (esta é a versão safe? apontar a intrigante correspondente ou criá-la).

**Strength:** a direção visual é a melhor do lote de imagens — cena reconhecível, luz coerente com a dor, área de headline bem reservada. Preservar 100% da arte.

**Re-review:** critérios 2, 3, 4, 6, 7, 9, 10. Ciclo 1.

**VERDICT: FIX** — conceito e arte vivos; o texto volta para a Sofia.

---

## Caso 3 — R01-PROMESSA-VID-11 (vídeo 60s "antes e depois") → KILL

**Peça (resumo):** abre com foto dividida antes/depois de emagrecimento com peso na legenda (0-4s), narração: "Você que tem hipotireoidismo e não consegue emagrecer: esse método seca 7kg em 21 dias, garantido. Milhares de mulheres já comprovaram. Não é dieta, não é remédio." 30-45s: preço e desconto ("de R$297 por R$97 só hoje"). CTA: "COMPRE AGORA antes que acabe."

### Baterias 1-3
- **GA-04 (anti-IA): PASS** — linguagem natural (o problema não é IA).
- **GA-05 (compliance): KILL** — 4 violações, 3 delas bloqueantes e CENTRAIS:
  - **META-P01** (atributo pessoal): "Você que tem hipotireoidismo" — afirma condição de saúde do espectador.
  - **META-P02** (before/after de corpo com peso na legenda) — e TT-P01 na variação TikTok.
  - **META-P03** (resultado garantido com prazo): "seca 7kg em 21 dias, garantido".
  - **UNI-004**: "milhares já comprovaram" sem suporte.
- **GA-06 (congruência): KILL** — a peça promete emagrecimento com prazo; a VSL de destino vende ENERGIA via mecanismo de glicose e não mostra preço antes do minuto 10. Promessa inexistente na página (bait-and-switch) + CTA de compra dura em tráfego frio para destino tease.

### Baterias 4-5
— (morta em gate anterior: GA-09/GA-10 não se aplicam — traço na tabela do lote.)

### Tabela de Scoring
Não se aplica — peça morta em gate (Baterias 2 e 3). Registrar na tabela do lote com traço nas notas.

### Por que KILL e não FIX
O claim proibido não é acessório: **"7kg em 21 dias garantido para quem tem hipotireoidismo" É o conceito da peça**. Removidos META-P01 + P02 + P03 e corrigida a promessa para a da VSL, não sobra peça — sobra um slot. Regra dura: claim proibido que é o conceito central → KILL.

**Instrução de reposição:** slot vai para variação nova do hook-bank (categoria "mecanismo curioso" tem 6 hooks não usados). O risco desta peça não era só reprovação do anúncio — era a CONTA: tripla violação em nicho saúde no Meta é padrão de bloqueio.

**Strength:** o ritmo de edição descrito na shot list (cortes de 3s) está correto — aproveitar o editor, não o conceito.

**VERDICT: KILL**

---

## Caso 4 — Lote da rodada 02 devolvido pelo GA-04 (exemplo de devolução integral)

**Lote:** 32 peças (20 vídeos Vitor + 12 imagens Sofia). Bateria 1 encontrou falha anti-IA em **9 peças (28%)** — limite: 20%.

```
LOTE DEVOLVIDO — rodada 02 → Vitor (7 peças) e Sofia (2 peças)

Motivo: GA-04 — taxa de falha anti-IA de 28% (9/32; limite 20%).
Diagnóstico sistêmico:
- Tag dominante: [CHATGPT_FAIL] (7 de 9 peças) — todas as 7 abrem com pergunta retórica
  "Você já se perguntou por que...?" ou variação.
- Top termos da blacklist: "transformar sua rotina" (5×), "solução natural" (4×),
  "o segredo que ninguém te conta" (3×), tríade perfeita no primary text (3×).
- Padrão de causa provável: as 7 peças de vídeo vieram do MESMO prompt de produção em massa
  sem a camada de voz — o corpo modular foi gerado e os hooks colados sem passar pelo
  vocabulário do avatar.
Instrução de reescrita (processo, não peça a peça):
1. Reescrever as aberturas partindo de avatar-verbatim.md seções 2-4 (dores em fala direta).
2. Proibir pergunta retórica como abertura nesta reescrita (trocar por afirmação de conflito).
3. Rodar autochecagem da blacklist ANTES de reenviar (Vitor e Sofia têm a mesma régua).
Strength do lote: os 4 ângulos estão bem distribuídos (crit. 5 seria ≥8) e as shot lists
estão executáveis — o problema é EXCLUSIVAMENTE de linguagem.
Próximo passo: reenvio do lote completo → as 6 baterias re-executam do zero.
```

**Lição de calibração:** com 28% de falha, corrigir peça a peça seria tratar sintoma. A regra dos 20% existe porque falha sistêmica mora no processo de escrita — devolver inteiro custa 1 dia; deixar passar custa a rodada.

---

## Caso 5 — R02-DOR-VID-11 (vídeo talking-head 40s) → KILL por GA-09 (estrutura)

**Peça (resumo):** mulher de frente pra câmera. 0-4s: "Eu sei exatamente como é sentir que o corpo te traiu depois dos 45." 4-25s: monólogo emocional sobre cansaço, espelho, roupa que não serve, "eu chorei muito". 25-35s: "mas existe uma saída, e ela mudou a minha vida." 35-40s: "clica no link e vem comigo." Campanha de referência: mesma do Caso 1 (VitaFlow, destino VSL "portas de glicose").

### Baterias 1-3
- **GA-04 (anti-IA): PASS** — fala natural, verbatim do avatar em "roupa que não serve".
- **GA-05 (compliance): PASS** — sem claim numérico, sem prazo.
- **GA-06 (congruência): FLAG** — o destino (VSL "portas de glicose") tem MUP nomeado que a peça sequer teasa; a peça vende emoção genérica que a página não sustenta como gancho.

### Bateria 4 — GA-09 (4 invariantes): FAIL
- Invariante 1 (hook contrarian): **ausente** — abre com identificação de dor, não com violação de expectativa.
- Invariante 2 (invalidação de soluções): **ausente** — não mata nada do que o lead já tentou.
- Invariante 3 (mecanismo nomeado): **ausente** — "uma saída" não é MUP/MSOL; a VSL tem "portas de glicose" e a peça não usa.
- Invariante 4 (prova + inimigo + escassez): **ausente** — fecho sem prova, sem inimigo, sem escassez.
- **Resultado: 0 de 4 invariantes.** Monólogo emocional sem espinha — o modo de falha comum a todos os ❌ da fonte.

**VERDICT: KILL** (2+ invariantes ausentes; nem chega ao GA-10 nem à rubrica). Slot reposto por variação nova do hook-bank ancorada no esqueleto do Arquétipo 1 modelado pelo Estêvão (hook contrarian + invalidação + MUP "portas de glicose" + prova/inimigo/escassez). **Strength:** o verbatim da dor ("roupa que não serve") é aproveitável como beat 2 do esqueleto correto — reusar a linguagem, não a estrutura.

---

## Caso 6 — R02-MECANISMO-IMG-04 (imagem estática) → FIX por GA-10 (falta urgência + USP)

**Peça (resumo):** headline "Suas células mudam depois dos 40 — e tem explicação". Subhead: "descubra o mecanismo das portas de glicose". Info: "milhares de mulheres já entenderam". CTA: "APERTE EM 'SAIBA MAIS'".

### Baterias 1-4
- **GA-04 / GA-05 / GA-06: PASS** — anti-IA limpo; sem claim proibido; mesma metáfora do destino, awareness compatível.
- **GA-09 (estático): FLAG leve** — tem os 2 obrigatórios do formato (hook contrarian na headline, inv.1, e mecanismo nomeado, inv.3); invalidação (inv.2) implícita; **fecho sem escassez** (inv.4 fraco) — no estático, ausência dos comprimidos = FLAG leve, nunca KILL por contagem (frameworks.md §7-A).

### Bateria 5 — GA-10 (4 essenciais Makepeace): FAIL
- Desejo: **ok** — fala à emoção dominante (corpo que muda) + benefício tangível.
- USP: **ausente** — não diz por que ESTA explicação e não qualquer outra "solução dos 40+". Sem benefício único.
- Urgência: **ausente** — nada faz o lead sentir que precisa agir agora.
- Ação: **ok** — CTA claro.
- **Resultado: falha em 2 dos 4 essenciais (USP e urgência).**

**VERDICT: FIX → Sofia.** Required change 1 (GA-10 USP): a subhead precisa cravar o único ("o mecanismo das 'portas de glicose' que nenhuma dieta ou suplemento comum destrava"). Required change 2 (GA-10 urgência + GA-09 inv.4): a info deve carregar escassez/prova real do destino ("a explicação que a indústria já tentou tirar do ar 2×" — se estiver no claims-map). **Strength:** headline contrarian forte, mínimo de texto correto para estático — preservar.

**Lição de calibração:** GA-09 e GA-10 são ortogonais — a peça tinha quase toda a espinha estrutural (GA-09) e ainda assim reprovou por falta de USP e urgência (GA-10). Passar num não implica passar no outro.

---

## Âncoras de Referência da Base (calibração com exemplos reais)

### Hook / Scroll-Stop (critérios 1 e 8)
- **Case SleepGram — pivô de hook**: hook inicial: 22s de watch time e breakeven em $60k de ad spend; re-hook (tornado) → ROI a 94% no dia seguinte e produto esgotado em 3 dias. Trocar APENAS o hook transforma a economia — peça com corpo bom e hook fraco é FIX de hook, nunca KILL. `[fonte: EXTRACT-MOD-14-16.md]`
- **Benchmarks de watch time**: LiveWave v2: 54s; PetJoy: 2 minutos (maior watch time médio); SleepGram: 22s antes do re-hook. Baliza: 22s fraco, 54s bom, 2min excelente. `[fonte: EXTRACT-MOD-14-16.md]`
- **VShred Ad Breakdown (âncora de nota 9 no critério 8)**: alternância de settings, props físicos (pedaços de cera = gordura visceral, isqueiro vs maçarico = metabolismo), pattern interrupts (pular na piscina), split-screen, countdown timers — shot list rica e 100% executável descrita corte a corte. `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`

### Diversidade de ângulos (critério 5)
- **3 hooks de Blood Sugar sobre o MESMO corpo** (âncora de diversidade real): V1 Coffee ("Stop drinking coffee until you see what it's really doing to your blood sugar...") = hábito diário; V2 Skip Breakfast = mito popular; V3 Laundry Detergent = toxina ambiental. Três RAZÕES diferentes de atenção, não três adjetivos. `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`
- **5 Short VSLs do mesmo Brief com ângulos distintos**: "40 Weeks vs 40 Years" (compressão de tempo); "Started with $3,000" (barreira de capital); "Birthday Permission" (liberdade/fuga); "Stop Chasing Shiny Objects" (anti-shiny-object); "Rent Generating Income" (inverter a equação do aluguel). 1 brief → 5 peças, um ângulo psicológico cada. `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`

### Verbatim do avatar (critério 4)
- **Banco de quotes verbatim de mulheres 40+** (âncora de nota 9): "You wake up and your body has shifted shape, nothing fits... looking like a potato with legs and for no damn reason..."; "I paid 2,300 something for this 30 ml of product... didn't see any result"; "Anti-aging creams are mostly a scam...". Rotuladas no material como úteis "para hooks / VSL / ads" — quando a headline parece colada de um comentário assim, o critério 4 está em 9. `[fonte: EXTRACT-ZIP-MOD-02-RESEARCH.md]`

### Congruência / awareness (critério 3)
- **Case Opal Beauty — Sacred Whipped Tallow** (âncora de nota baixa): anúncio-depoimento bem escrito que FALHOU por assumir product-awareness inexistente — não educou sobre o ingrediente/mecanismo (beef tallow). Peça boa no ângulo errado de awareness continua sendo peça reprovada. `[fonte: EXTRACT-MOD-01-03.md]`
- **Case Telemedicina GLP-1** (âncora do outro extremo): mercado Most/Product-Aware — "promessa + credencial + remoção de fricção" curto e direto funciona; educação longa seria incongruência às avessas. `[fonte: EXTRACT-MOD-01-03.md]`

### Especificidade e prova com lastro (critérios 6 e 10)
- **Comparativos percentuais como prova**: "ação 98,70% mais barata que a Apple"; "78% mais barato, custo de US$0,50 por milha" — número específico e verificável é hook forte E claim seguro quando a fonte existe. `[fonte: EXTRACT-EVALDO-S01-04.md]`
- **Case 3-Step Pot-Stock (R$50 → R$2,7 milhões)** (âncora de compliance em prova extrema): o próprio material marca "risco extremamente alto; usar apenas como case ilustrativo" — gancho de altíssimo impacto SÓ passa com disclaimer de risco e rótulo de case (FIN-A01/FIN-D02); sem isso, é KILL. `[fonte: EXTRACT-EVALDO-S01-04.md]`

### Demonstração > afirmação (critérios 1 e 6)
- **Case Purple Mattress (egg drop demo)**: demo do ovo caindo no colchão, 86 milhões de views — prova visual forte elimina a necessidade de copy longa. Criativo de demonstração supera criativo de afirmação; ao revisar, premiar demo real sobre claim falado. `[fonte: EXTRACT-MOD-09-13.md]` `[fonte: EXTRACT-ZIP-MOD-13-FUNNEL-FACTORS.md]`
- **Cases de demonstração replicáveis**: Billy Mays/OxiClean (demo ao vivo + oferta limitada), faca "fantasma da CIA" (impacto visual), Tim Sykes (antes/depois de estilo de vida). `[fonte: EXTRACT-EVALDO-S09-11.md]`

### Formatos reais que escalam (contexto de lote)
- **Exemplos Reais de Ads (Rudy Mawer)**: Snow Teeth Whitening (mix UGC + celeb + profissional); Prostagenix (selfie de cliente REAL com a própria história); Four Sigmatic (slideshow com copy + review); Hormozi (contexto topical). Diversidade de FORMATO também é diversidade de lote. `[fonte: EXTRACT-1000-BUYERS.md]`
- **Gatilho do "proibido" em hooks**: "This really great hook might get fired for exposing this... feels forbidden." — padrão comprovado do retail-expose; permitido DESDE QUE "Keep it legal (no false claims)": preço de concorrente real e verificável. `[fonte: EXTRACT-MOD-09-13.md]`
