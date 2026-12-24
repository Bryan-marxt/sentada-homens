---
id: step-09-review-lote
execution: inline
agent: reviewer
gates: [GA-04, GA-05, GA-06, GA-09, GA-10]
inputFile:
  - output/rodada-NN/scripts-video.md
  - output/rodada-NN/ads-imagem.md
  - output/fundacao/destino-do-clique.md
  - output/fundacao/blueprints-arquitetura.md
outputFile: output/rodada-NN/review-vera.md
---

# Step 09: Review de Lote (Vera Veredito 🛡️)

Vera revisa 100% das peças do lote combinado (vídeo + imagem) em **6 baterias em ordem FIXA**: (1) anti-IA → GA-04, (2) compliance/claims → GA-05, (3) congruência criativo→destino → GA-06 (PRIMÁRIO, poder de veto), (4) estrutura/4 invariantes → GA-09, (5) essenciais Makepeace → GA-10, (6) rubrica de 10 critérios. Verdict POR PEÇA — **APPROVE / FIX / KILL** — e veredito DO LOTE — APROVADO / DEVOLVIDO / ESCALATE. É o último filtro antes da matriz do Dante: uma peça com claim proibido pode queimar a conta inteira do comandante; um monólogo emocional sem esqueleto (GA-09) é desperdício de budget garantido.

**Pré-condição de entrada**: GA-03 PASS sobre o lote combinado (verificado pelo Capitão contra a matriz do C2). Vera NÃO revisa lote incompleto — review de meia matriz é retrabalho garantido.

## Context Loading

- `output/rodada-NN/scripts-video.md` — lote de vídeo do Vitor (NN resolvido via `STATE.json → rodada_atual`)
- `output/rodada-NN/ads-imagem.md` — lote de imagem da Sofia
- `output/fundacao/destino-do-clique.md` — mecanismo, promessa, awareness e CTA do destino (padrão do GA-06)
- `output/fundacao/blueprints-arquitetura.md` — espinha de beats + 4 invariantes marcados por peça-mãe (régua do GA-09)
- `output/fundacao/avatar-verbatim.md` — vocabulário real do avatar (régua da linguagem, critério 4)
- `output/fundacao/brief-de-criativos.md` — claims-map (fonte de cada claim numérico) + matriz aprovada no C2
- `output/fundacao/mapa-de-angulos.md` — ângulos aprovados (régua da diversidade, critério 5)
- `pipeline/data/anti-ia-blacklist.yaml` — 131 termos + padrões estruturais proibidos, com alternativas (GA-04)
- `pipeline/protocols/filtro-autenticidade.md` — 3 perguntas bloqueantes, escala de falhas, regra dos 20% (GA-04)
- `pipeline/data/compliance-claims.yaml` — proibições por plataforma × nicho + modo conservador CONS-01..10 (GA-05)
- `pipeline/data/quality-criteria-ads.md` — rubrica de 10 critérios com escalas, âncoras de nota, verdicts e regras de lote
- `pipeline/data/arquiteturas-validadas.md` — seção "SÍNTESE — OS 4 INVARIANTES DOS CAMPEÕES" (régua do GA-09)
- `pipeline/data/makepeace-killer-e-falhas.md` — seção "OS 4 CRITÉRIOS ESSENCIAIS" + modos de falha (régua do GA-10)
- `pipeline/data/metodo-vvn-destilado.md` — régua Acreditabilidade > Curiosidade (modo VVN)
- `pipeline/data/precedencia-doutrinas.md` — arbitragem de modo por peça (VVN vs arquétipo clássico — Conflito 1) + whitelist contextual
- `pipeline/data/formatos-criativos.yaml` — convenções por formato-alvo (checagem de Reaction Ads e direção de arte)
- `pipeline/data/benchmarks-ads.yaml` — números de referência para calibrar notas
- `STATE.json` — `campanha.plataformas`, nicho, flag `modo_conservador`, `rodada_atual`

## Execução

Executar a task `agents/reviewer/tasks/review-lote.md` (com `agents/reviewer/tasks/compliance-check.md` na bateria 2):

1. **Verificar pré-condições**: lote combinado presente e GA-03 PASS em `pipeline.gates_log`; toda peça com ID provisório no heading (peça sem ID é devolvida SEM scoring). Ler `STATE.json`: se `modo_conservador: true`, ativar CONS-01..10 em todas as peças.
2. **Ler o lote INTEIRO antes do primeiro verdict** — padrões sistêmicos (mesmo tique de IA em 12 peças) só aparecem na visão de conjunto. Manter contadores em tempo real.
3. **BATERIA 1 — Anti-IA (GA-04)**: filtro em 100% das peças (`anti-ia-blacklist.yaml` + `filtro-autenticidade.md`; trechos falados lidos em voz alta — travou a leitura, é IA).
   - Peça com falha → verdict FIX (nunca APPROVE), com o termo/padrão exato apontado.
   - **Regra dos 20%**: >20% do lote com falha → falha SISTÊMICA → lote INTEIRO devolvido ao autor (Vitor e/ou Sofia) com diagnóstico do padrão recorrente, ANTES de qualquer scoring. O step encerra aqui e reinicia após correção (re-executa o GA-04 sobre 100% do lote).
4. **BATERIA 2 — Compliance/claims (GA-05)**: todo claim numérico com fonte no claims-map; zero termos proibidos por plataforma × nicho; para Meta, before/after e atributos pessoais checados peça a peça; em modo conservador, claim sem fonte é CORTADO. Toda violação cita o id da regra (META-P01, SAU-D01, CONS-03...). Claim sem fonte → Rita busca no recon; sem fonte encontrada → claim cortado. Violação → FIX ou KILL (claim proibido CENTRAL da peça = KILL).
5. **BATERIA 3 — Congruência criativo→destino (GA-06)**, com `destino-do-clique.md` aberto ao lado, por peça: mesmo mecanismo e mesma promessa do destino; awareness do criativo ≤ awareness da página; CTA compatível (tease vs direto). Incongruência pontual → FIX ao autor. Sistêmica (vários ângulos prometendo o que o destino não sustenta) → ESCALATE para Helena revisar o mapa de ângulos.
6. **BATERIA 4 — Congruência estrutural / 4 invariantes (GA-09)**: com o blueprint da peça-mãe (`blueprints-arquitetura.md`) aberto ao lado e `arquiteturas-validadas.md` §SÍNTESE como régua, conferir por peça os 4 invariantes — (1) hook contrarian/quebra de expectativa nos 3s, (2) invalidação de soluções anteriores, (3) mecanismo nomeado (MUP e/ou MSOL), (4) prova + inimigo comum + escassez no fecho — e a ordem de beats da espinha. **1 invariante ausente → FIX + FLAG "risco de virar ❌", citando o invariante; 2+ ausentes → provável KILL** (monólogo emocional sem esqueleto — gates.md §GA-09). Modo VVN declarado (Conflito 1 de `precedencia-doutrinas.md`): invariante 4 avaliado como PROVA + justificativa do problema. Falha sistêmica (vários scripts sem o mesmo invariante) → escalar Estêvão (blueprint) / Helena (ângulo).
7. **BATERIA 5 — Essenciais Makepeace (GA-10)**: com `makepeace-killer-e-falhas.md` §OS 4 CRITÉRIOS ESSENCIAIS aberto ao lado, conferir por peça — (1) desejo (emoção dominante + benefício tangível), (2) USP (por que ESTA solução e não o concorrente), (3) urgência (agir agora), (4) ação (CTA claro + caminho). **Falha em QUALQUER um dos 4 → sem APPROVE (FIX; KILL se o buraco for a proposta inteira)**, apontando QUAL essencial falta.
8. **BATERIA 6 — Rubrica**: só para peças que passaram nas 5 baterias de gate. 10 critérios de `quality-criteria-ads.md`, nota 1-10 com justificativa ("7/10 porque..."). Recalibrar a régua a cada 10 peças relendo as âncoras — a peça 34 é julgada com a régua da peça 1. **Hard triggers sobrepõem a média**: qualquer critério <4 → sem APPROVE (FIX se corrigível, KILL se estrutural); falha em GA-06/GA-09/GA-10 sobrepõe a média da rubrica.
9. **Verdicts**: por peça (APPROVE / FIX / KILL) e do lote (APROVADO / DEVOLVIDO / ESCALATE). Todo FIX com: trecho exato → problema → exemplo corrigido → autor de destino (FIX estrutural nomeia o invariante/essencial ausente). Mínimo 1 "Strength:" no lote. Peça intrigante sem par safe = FIX (o par é criado antes do APPROVE, não prometido).
10. **Registrar**: gravar `output/rodada-NN/review-vera.md` e o resultado de GA-04/GA-05/GA-06/GA-09/GA-10 em `STATE.json → pipeline.gates_log` (com taxas, invariantes/essenciais ausentes por peça e contadores reais).
11. **Ciclos de FIX**: peça FIX volta ao autor do formato (Vitor/Sofia) com instrução exata; re-review apenas dos critérios reprovados. **Máximo 3 ciclos** com o mesmo padrão de problema no LOTE (peças diferentes, mesma causa) → ESCALATE ao Capitão para checkpoint com o comandante. Não se aplica à peça individual: a mesma peça com o mesmo problema morre antes, no 2º FIX consecutivo sem resolver (KILL).
12. **Downstream**: apenas peças APPROVE seguem para o Dante (step-10); KILLs são listadas com motivo. Em lote DEVOLVIDO parcial (com FIX pendente), o DEFAULT é RETER as APPROVE até o re-review — o lote sobe junto, corrigido. Lançar já o lote reduzido (só as APPROVE, sem esperar as FIX) é EXCEÇÃO e é DECISÃO do Capitão no C4 (step-11), não do Dante — o Dante prepara a matriz de todas as APPROVE, o Capitão decide se libera parcial.

## Output Format

```markdown
# REVIEW DE LOTE — Rodada R[NN] (Vera Veredito 🛡️)

> Data: [data] | Lote: [n] peças ([n] vídeo + [n] imagem) | Modo compliance: [PADRÃO/CONSERVADOR]
> GA-04: [PASS/FAIL — taxa [n]%] | GA-05: [PASS/FAIL] | GA-06: [PASS/FAIL] | GA-09: [PASS/FAIL] | GA-10: [PASS/FAIL]

## Tabela de Verdicts (1 linha por peça)
| ID | Anti-IA | Compliance | Congruência | Estrutural (GA-09) | Essenciais (GA-10) | Notas (10 crit.) | Média | Verdict | Observação |
|----|---------|-----------|-------------|--------------------|--------------------|------------------|-------|---------|------------|
| R01-CUR-UGC-H07 | ✅ | ✅ | ✅ | ✅ 4/4 | ✅ 4/4 | [8,7,9,...] | 8.4 | APPROVE | [1 linha] |
| R01-MED-IMG-H23 | ✅ | ❌ SAU-D01 | ✅ | ✅ 4/4 | ❌ falta urgência | — | — | FIX | falta disclaimer |

## FIXes (instrução exata por peça)
### R01-MED-IMG-H23 → Sofia
- Required change: [trecho exato] → [problema, id da regra] → [exemplo corrigido]

## KILLs (com motivo)
[ID + motivo estrutural / id da regra]

## Bloco de Lote
APPROVE: [n] | FIX: [n] | KILL: [n] | Taxa anti-IA: [n]% (teto 20%)
Invariantes ausentes (GA-09): [contagem por invariante] | Essenciais ausentes (GA-10): [contagem por essencial]
Diversidade (crit. 5): [nota + ângulos representados] | Pares safe/intrigante: [n] confirmados
Strength: [mínimo 1 ponto forte do lote, com peça e trecho]
VEREDITO DO LOTE: [APROVADO / DEVOLVIDO ao autor / ESCALATE]
```

## Veto Conditions

1. Amostrar o lote ("revisei 10 de 34, o resto parece igual") — 100% das peças, 100% do checklist
2. Pontuar peça na rubrica ANTES das 5 baterias de gate (peça reprovada em gate não recebe nota de mérito)
3. Prosseguir o scoring com >20% do lote reprovado no anti-IA (devolução integral obrigatória)
4. FIX sem trecho exato + problema + exemplo corrigido + autor de destino
5. Violação de compliance sem id da regra citado
6. APPROVE em peça com critério <4, com claim sem fonte, ou intrigante sem par safe
7. Vera reescrever a peça ela mesma (aponta o caminho; quem corrige é o autor)
8. Ignorar `modo_conservador: true` do STATE ("só dessa vez" não existe)
9. Encerrar o step sem registrar GA-04/05/06/09/10 em `pipeline.gates_log`
10. Iniciar review com GA-03 pendente ou lote incompleto
11. Peça aprovada sem verificação dos 4 invariantes (GA-09) e dos 4 essenciais Makepeace (GA-10)

## Quality Criteria

- [ ] 100% das peças pelas 6 baterias na ordem fixa: anti-IA → compliance → congruência (GA-06 PRIMÁRIO) → estrutural (GA-09) → essenciais Makepeace (GA-10) → rubrica
- [ ] GA-09 verificado peça a peça com o blueprint da peça-mãe ao lado: 4 invariantes conferidos, ausentes listados (1 = FLAG/FIX, 2+ = KILL)
- [ ] GA-10 verificado peça a peça: 4 essenciais Makepeace; falha em qualquer um = sem APPROVE, com o essencial apontado
- [ ] Toda peça com linha na tabela: ID, resultado por gate (incl. GA-09/GA-10), 10 notas, média, verdict, observação
- [ ] Taxa de falha anti-IA calculada (peças com ≥1 falha ÷ total) e regra dos 20% aplicada
- [ ] Cada nota <7 com justificativa + correção específica; cada FIX com exemplo corrigido e autor
- [ ] Cada violação de compliance com id da regra (META-P01, SAU-D01, CONS-03...)
- [ ] Hard triggers respeitados (crit. <4 = sem APPROVE; claim proibido central = KILL; intrigante sem par = FIX; veto GA-06; 2+ invariantes ausentes = KILL; falha em essencial Makepeace = sem APPROVE)
- [ ] Régua recalibrada a cada 10 peças (âncoras relidas) — nota da peça 34 = régua da peça 1
- [ ] Bloco de lote com contadores, taxa anti-IA, diversidade, pares confirmados e veredito
- [ ] Mínimo 1 "Strength:" identificado, mesmo em devolução integral
- [ ] Máximo 3 ciclos de FIX com o mesmo padrão de problema no LOTE (peças diferentes, mesma causa); no 3º, ESCALATE ao Capitão (peça individual: 2º FIX consecutivo sem resolver = KILL)
- [ ] `output/rodada-NN/review-vera.md` gravado + GA-04/05/06/09/10 registrados em `pipeline.gates_log`
- [ ] Apenas peças APPROVE liberadas para o step-10
