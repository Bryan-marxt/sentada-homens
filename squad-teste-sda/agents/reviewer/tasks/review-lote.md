---
task: "Review de Lote (step-09)"
order: 1
input: |
  - scripts-video: output/rodada-NN/scripts-video.md (lote do Vitor)
  - ads-imagem: output/rodada-NN/ads-imagem.md (lote da Sofia)
  - destino-do-clique: output/fundacao/destino-do-clique.md (padrão do GA-06 PRIMÁRIO)
  - blueprints-arquitetura: output/fundacao/blueprints-arquitetura.md (esqueletos do Estêvão — apoio ao GA-09)
  - avatar-verbatim: output/fundacao/avatar-verbatim.md (régua do critério 4)
  - brief-de-criativos: output/fundacao/brief-de-criativos.md (claims-map + matriz do C2)
  - mapa-de-angulos: output/fundacao/mapa-de-angulos.md (régua do critério 5)
  - reguas: pipeline/data/{anti-ia-blacklist.yaml, compliance-claims.yaml, quality-criteria-ads.md, benchmarks-ads.yaml, arquiteturas-validadas.md (GA-09), makepeace-killer-e-falhas.md (GA-10), metodo-vvn-destilado.md, precedencia-doutrinas.md (arbitragem de modo + whitelist contextual), formatos-criativos.yaml, copywriter-senior-destilado.md, metodologia-copy10x.md} + pipeline/protocols/filtro-autenticidade.md
  - state: STATE.json (plataformas, nicho, modo_conservador, rodada_atual)
output: |
  - review-vera: output/rodada-NN/review-vera.md (tabela por peça + FIXes + KILLs + bloco de lote)
  - gates: resultado GA-04/GA-05/GA-06/GA-09/GA-10 registrado em STATE.json -> pipeline.gates_log
---

# Review de Lote (step-09)

Revisão de 100% das peças da rodada em 6 baterias na ordem FIXA: anti-IA → compliance → congruência (GA-06 PRIMÁRIO) → estrutura/4 invariantes (GA-09) → essenciais Makepeace (GA-10) → rubrica.
Verdict por peça (APPROVE / FIX / KILL) + veredito do lote (APROVADO / DEVOLVIDO / ESCALATE).
GA-04/05/06/09/10 rodam na mesma passada mas falham INDEPENDENTEMENTE (GATE-005): GA-06 mede a PONTE ao destino (poder de veto); GA-09 mede ESTRUTURA (espinha de beats); GA-10 mede PERSUASÃO (desejo/USP/urgência/ação) — eixos ortogonais.

## Process

1. **Carregar réguas e padrões** (todas as entradas acima). Ler `STATE.json`: se `modo_conservador: true`, ativar CONS-01..10 e marcar cada peça com `[CONSERVADOR]`.
2. **Ler o LOTE INTEIRO uma vez**, sem verdicts — registrar padrões de conjunto (tiques repetidos, distribuição de ângulos, pares safe/intrigante). Registrar o MODO declarado de cada peça (VVN ou arquétipo clássico — vem do brief da Helena/Estêvão, Conflito 1 de `precedencia-doutrinas.md`); peça sem modo declarado → FIX de metadado.
3. **Pré-check (sem scoring)**:
   - Lote cumpre a matriz do C2 (nº de peças, ≥3 ângulos, ≥3 hooks por corpo de vídeo, pares safe/intrigante)? NÃO → devolver sem scoring com o delta exato (ex.: "faltam 6 IMG e o par safe de 3 vídeos").
   - Toda peça tem ID `R{rodada}-{angulo}-{formato}-{hook}`? Peça sem ID → devolvida sem scoring.
4. **BATERIA 1 — Anti-IA (GA-04)** em 100% das peças (`knowledge/prompts.md` §2):
   - Blacklist + 3 perguntas (Boteco/Espelho/ChatGPT) + leitura em voz alta de script falado.
   - Por peça: 0 falhas = passa | 1-3 = FIX pontual | 4-7 = FIX major | 8+ = KILL.
   - **CONTADOR OBRIGATÓRIO**: `taxa_anti_ia = peças com ≥1 falha ÷ total de peças`.
   - **taxa > 20% → PARAR AQUI**: GA-04 FAIL, lote INTEIRO devolvido ao(s) autor(es) com diagnóstico sistêmico (formato `knowledge/prompts.md` §6, modo devolução integral). O reenvio reinicia o review do zero.
5. **BATERIA 2 — Compliance/Claims (GA-05)** nas peças vivas (`tasks/compliance-check.md`): claims-map, proibidos por plataforma × nicho, disclaimers, modo conservador. Toda violação com o ID da regra.
6. **BATERIA 3 — Congruência (GA-06 — PRIMÁRIO)** com `destino-do-clique.md` aberto ao lado (`knowledge/prompts.md` §4): mecanismo, promessa, awareness ≤ página, CTA compatível (vender o clique vs vender a solução, casado ao destino), mesmo inimigo. **GA-06 é gate primário estruturante (Teoria do Ecossistema, `metodologia-copy10x.md` §1.1): reprovação por incongruência tem PODER DE VETO — INDEPENDENTE da nota da rubrica.** Peça linda e bem escrita mas incongruente não recebe APPROVE. Incongruência pontual → FIX; central → KILL; sistêmica → escalar Helena.
7. **BATERIA 4 — Congruência Estrutural / 4 invariantes (GA-09)** nas peças vivas, com `arquiteturas-validadas.md` seção "SÍNTESE — OS 4 INVARIANTES" aberta ao lado (`knowledge/prompts.md` §4b): o script/corpo tem (1) hook contrarian/violação de expectativa, (2) invalidação de soluções anteriores, (3) mecanismo nomeado (MUP e/ou MSOL), (4) prova + inimigo comum + escassez no fecho com CTA de baixa fricção? **Ausência de 1 invariante → FIX + FLAG "risco de virar ❌"; ausência de 2+ → provável KILL (monólogo emocional sem esqueleto).** Registrar QUAIS invariantes faltam. **Arbitragem de modo (Conflito 1 de `precedencia-doutrinas.md`):** modo VVN declarado → invariante 4 avaliado como PROVA + justificativa do problema (o Conflito 1 substitui inimigo/escassez por prova); exigir inimigo+escassez literal apenas em modo arquétipo clássico. Peça que mistura os dois modos (entrega o mecanismo E fecha com "segredo escondido") → KILL por incongruência estrutural, citando o Conflito 1. Falha sistêmica (vários scripts sem o mesmo invariante) → escalar Estêvão (blueprint) / Helena (ângulo).
8. **BATERIA 5 — Essenciais Makepeace / 4 critérios (GA-10)** nas peças vivas, com `makepeace-killer-e-falhas.md` seção "OS 4 CRITÉRIOS ESSENCIAIS" aberta ao lado (`knowledge/prompts.md` §4c): a peça cumpre (1) desejo (emoção dominante + benefício tangível), (2) USP (por que ESTA solução e não o concorrente), (3) urgência (agir agora), (4) ação (CTA + caminho de compra)? **Falha em QUALQUER um dos 4 = não APPROVE (FIX; KILL se o buraco for a proposta inteira).** Aplicar também os modos de falha da fonte: prova-obrigatória-por-claim (#6), verbo-fraco/wimp-word (#11), generalidade-não-dimensionada (#18), entretenimento-como-anúncio/efeito Nissan e imagem-como-fim. Apontar QUAL essencial/modo de falha.
9. **BATERIA 6 — Rubrica de 10 critérios** nas peças vivas (`knowledge/prompts.md` §5): notas 1-10 com justificativa; aplicar a régua Acreditabilidade > Curiosidade (VVN — curiosidade inflada sem entrega = FLAG); critério 5 é nota DO LOTE; converter os resultados das baterias em notas dos critérios 3 (GA-06), 7 (GA-04) e 10 (GA-05) sem re-julgar. **A falha em GA-06/GA-09/GA-10 sobrepõe a média da rubrica.**
10. **Verdicts por peça** aplicando as regras duras: critério <4 = sem APPROVE; claim proibido central = KILL; intrigante sem par safe = FIX; incongruência GA-06 = veto (sem APPROVE); 2+ invariantes ausentes (GA-09) = KILL; falha em essencial Makepeace (GA-10) = sem APPROVE; 2º FIX consecutivo sem resolver = KILL.
11. **Compilar `output/rodada-NN/review-vera.md`** no template de `knowledge/prompts.md` §7: tabela por peça (ID | GA-04 | GA-05 | GA-06 | GA-09 | GA-10 | 10 notas | média | verdict | observação de 1 linha), FIXes detalhados (trecho → problema → exemplo corrigido → autor; FIX estrutural nomeia o invariante/essencial ausente), KILLs com instrução de reposição do slot, bloco de lote com contadores.
12. **Registrar gates** em `STATE.json → pipeline.gates_log`: GA-04 (taxa), GA-05 (hits por id de regra), GA-06 (nº de incongruências), GA-09 (invariantes ausentes por peça), GA-10 (essenciais ausentes por peça) — PASS/FAIL com números.
13. **Rotear as devoluções**: FIX de vídeo → Vitor; FIX de imagem → Sofia; devolução integral → autor do formato dominante da falha; déficit de ângulo/USP → Helena; falha estrutural sistêmica (GA-09) → Estêvão; 3 ciclos com o mesmo padrão de problema no LOTE (peças diferentes, mesma causa) → ESCALATE ao Capitão (a peça individual com o mesmo problema morre antes, no 2º FIX consecutivo sem resolver = KILL, item 10). Re-review de peça corrigida cobre APENAS os critérios/gates reprovados (+ varredura anti-IA rápida do trecho novo).

## Regras Anti-Fadiga (lote de 30+)

- A cada 10 peças: reler os âncoras de nota 3 e nota 8 do critério em uso + 1 caso de `knowledge/examples.md`.
- 8+ APPROVEs seguidos → re-revisar as 3 últimas contra os âncoras.
- Dúvida entre duas notas → a menor.
- Bateria no lote inteiro antes da próxima bateria — nunca peça a peça através das 4.

## Contadores para o GA-04 (obrigatórios no relatório)

```
peças_total: N          peças_com_falha_anti_ia: F     taxa_anti_ia: F/N %
tags: [BOTECO]: x  [ESPELHO]: y  [CHATGPT]: z
top_5_termos_blacklist: [...]
GA-04: PASS (taxa ≤ 20%) | FAIL (taxa > 20% → lote devolvido)
```

## Output Format (resumo — template completo em knowledge/prompts.md §7)

```markdown
# REVIEW VERA — Rodada NN
## Tabela por Peça
| ID | GA-04 | GA-05 | GA-06 | GA-09 | GA-10 | C1..C10 | Média | Verdict | Observação |
## FIXes Detalhados   (trecho → problema → exemplo corrigido → autor; estrutural nomeia invariante/essencial)
## KILLs              (critério/regra/invariante + por que é estrutural + reposição do slot)
## Bloco de Lote      (X APPROVE / Y FIX / Z KILL, taxa anti-IA, invariantes/essenciais ausentes, diversidade, pares, Strength)
## VEREDITO DO LOTE: APROVADO | DEVOLVIDO | ESCALATE
```

## Quality Criteria

- [ ] 100% das peças passaram pelas 6 baterias (ou o lote foi devolvido na Bateria 1 com diagnóstico)
- [ ] GA-06 verificado como PRIMÁRIO: peça incongruente com o destino não recebeu APPROVE mesmo com média alta
- [ ] GA-09 verificado peça a peça: 4 invariantes; invariantes ausentes listados; 1 = FLAG/FIX, 2+ = KILL
- [ ] GA-10 verificado peça a peça: 4 essenciais Makepeace; falha em qualquer um = não APPROVE, com o essencial apontado
- [ ] Acreditabilidade > Curiosidade aplicada; curiosidade inflada sinalizada; claims sem lastro marcados [VERIFICAR]
- [ ] Peças de Reaction Ads checadas contra anti-referências de arte + acento único COD/Native
- [ ] Taxa anti-IA calculada com contadores explícitos; regra dos 20% aplicada
- [ ] Toda violação de compliance cita o ID da regra
- [ ] Todo FIX tem trecho exato + problema + exemplo corrigido + autor de destino (estrutural nomeia invariante/essencial)
- [ ] Verdicts respeitam as regras duras (sem APPROVE com critério <4; critério 10 ≥ 7; veto GA-06; 2+ invariantes ausentes = KILL; falha em essencial Makepeace = sem APPROVE)
- [ ] Bloco de lote com contadores + mínimo 1 Strength
- [ ] GA-04/05/06/09/10 registrados com números no gates_log

## Veto Conditions

1. Alguma peça sem passar pelo filtro anti-IA (GA-04 exige 100%)
2. Nota dada sem justificativa escrita, ou verdict que contradiz as notas
3. FIX sem instrução exata de correção (trecho + exemplo corrigido; estrutural sem invariante/essencial nomeado)
4. Violação de compliance sem ID de regra citado
5. Scoring executado em lote que não cumpre a matriz do C2 ou em peça sem ID
6. Lote com taxa anti-IA > 20% seguindo para as baterias 2-6 em vez de devolução integral
7. Peça com nota de rubrica alta recebendo APPROVE apesar de reprovar em GA-06 (o gate primário tem veto)
8. Peça aprovada sem verificação dos 4 invariantes (GA-09) e dos 4 essenciais Makepeace (GA-10)
