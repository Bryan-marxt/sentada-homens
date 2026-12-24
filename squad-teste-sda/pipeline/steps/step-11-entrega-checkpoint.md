---
id: step-11-entrega-checkpoint
type: checkpoint
checkpoint: C4
execution: inline
agent: capitao
inputFile:
  - output/rodada-NN/scripts-video.md
  - output/rodada-NN/ads-imagem.md
  - output/rodada-NN/review-vera.md
  - output/rodada-NN/matriz-de-teste.md
  - output/rodada-NN/plano-de-lancamento.md
outputFile: output/rodada-NN/RESUMO-RODADA.md
---

# Step 11: Entrega — Checkpoint C4 (Capitão 🎖️)

O Capitão consolida a rodada inteira no **RESUMO-RODADA** (task `agents/capitao/tasks/resumo-rodada.md`), apresenta COMPLETO no chat, conduz o C4 e — aprovado — libera o step-12 (standby de métricas). O comandante vê o documento inteiro: lote, verdicts, gates, hook bank, plano e instruções de coleta. Nunca resumido.

## Context Loading

- `output/rodada-NN/scripts-video.md` — lote de vídeo do Vitor (NN via `STATE.json → rodada_atual`)
- `output/rodada-NN/ads-imagem.md` — lote de imagem da Sofia
- `output/rodada-NN/review-vera.md` — verdicts por peça + bloco de lote
- `output/rodada-NN/matriz-de-teste.md` — matriz do Dante (IDs, pares, hipóteses)
- `output/rodada-NN/plano-de-lancamento.md` — budget, estrutura, thresholds
- `output/hook-bank.md` — status do banco (hooks em teste nesta rodada, favoritos cobertos)
- `STATE.json` — `gates_log` (GA-02..GA-10 com números), `hook_bank`, `rodada_atual`, `checkpoints_approved`
- `agents/capitao/tasks/resumo-rodada.md` — estrutura completa do RESUMO-RODADA (fonte de verdade do formato)
- `agents/capitao/knowledge/checkpoints.md` — condução do C4

## Execução

1. **Pré-condições**: GA-07 PASS registrado em `pipeline.gates_log` (toda peça com ID único). Caso haja peças FIX pendentes, o C4 ABRE em modo **DECISÃO DE LOTE PARCIAL** (gates.md §GA-03, verificação pós-review): o Capitão apresenta APPROVE vs FIX pendentes e oferece (a) aguardar o ciclo de re-review e reapresentar o C4 completo, ou (b) liberar o lote reduzido — registrando o piso ajustado em `pipeline.gates_log`. Fora desse modo, qualquer outra pendência (GA-07, peça FIX sem re-review solicitado) → C4 NÃO abre; Capitão devolve ao responsável com o delta.
2. **Consolidar dados (contagens REAIS, derivadas dos arquivos — nunca estimadas)**:
   - peças por formato (UGC/RPL/RTE/VAD/SLS/IMG/CAR) e por ângulo (códigos da Helena);
   - verdicts da Vera (APPROVE / FIX corrigidas / KILL) + resultado GA-04/05/06/09/10;
   - hooks usados vs total do banco; favoritos do C3 cobertos;
   - pares safe/intrigante da matriz; vídeos com ≥3 hooks por corpo;
   - budget, estrutura e thresholds do plano do Dante.
3. **Montar o RESUMO-RODADA** na estrutura da task `resumo-rodada.md` (blocos: cabeçalho com gates ✅ e números → O LOTE → VERDICTS DA VERA → HOOK BANK → PLANO DO DANTE → INSTRUÇÕES DE COLETA → PRÓXIMA AÇÃO).
4. **Apresentar no chat COMPLETO** (não resumido) e conduzir o C4:

```
Capitão:
  ════════════════════════════════════
  RODADA R[NN] CONCLUÍDA — RESUMO-RODADA
  ════════════════════════════════════
  [documento completo, com todas as tabelas]

  3 opções:
  1. ✅ APROVAR — entrega registrada, squad entra em standby de métricas
  2. 🔄 REVISAR — qual peça ou qual parte do plano?
  3. ❌ REJEITAR — voltar pro step [apontado]

  Aguardando ordens.
```

5. **Se REVISAR/REJEITAR**: Capitão roteia a correção ao step/agente apontado (peça → Vitor/Sofia via re-review da Vera; matriz/plano → Dante), re-executa os gates afetados e reapresenta o C4.
6. **Aprovado**: gravar `output/rodada-NN/RESUMO-RODADA.md` (versão completa em arquivo, não só o console), atualizar `STATE.json` (`checkpoints_approved += "C4"`, `rodadas[N].pecas_entregues = [n]`) e avançar ao **step-12** (standby de métricas), que fecha a transição de estado.

## Veto Conditions

1. Montar o RESUMO com GA-07 pendente (peça sem ID) — NOM-001
2. Montar o RESUMO com peça FIX não corrigida SEM o modo DECISÃO DE LOTE PARCIAL declarado no bloco de abertura do C4
3. Apresentar RESUMO resumido no chat (o comandante vê o documento INTEIRO)
4. Usar contagens estimadas em vez de derivadas dos arquivos reais
5. Avançar ao step-12 sem aprovação EXPLÍCITA do C4 (silêncio não é aprovação)
6. Capitão opinar sobre qualidade de peça/hook/ângulo durante a apresentação (dados, não opinião)
7. Omitir as instruções de coleta de métricas do RESUMO (sem elas a rodada N nasce cega)

## Quality Criteria

- [ ] GA-07 PASS confirmado antes de abrir o C4; FIX pendentes só entram via modo DECISÃO DE LOTE PARCIAL (declarado na abertura, com piso ajustado registrado)
- [ ] Todas as contagens derivadas dos arquivos reais (peças, ângulos, verdicts, pares, hooks)
- [ ] Tabelas por formato E por ângulo presentes
- [ ] Verdicts da Vera com números de correção (não só "aprovado")
- [ ] Status do hook bank incluído (base da rodada seguinte)
- [ ] Bloco do plano do Dante com budget, estrutura e threshold de decisão (800-1000 cliques)
- [ ] Instruções de coleta com os 3 passos (nomear com ID / coletar campos / quando voltar — GA-08)
- [ ] RESUMO exibido COMPLETO no chat E gravado em `output/rodada-NN/RESUMO-RODADA.md`
- [ ] 3 opções apresentadas + "Aguardando ordens." — avanço só com aprovação explícita
- [ ] `STATE.json`: `checkpoints_approved += "C4"`, `pecas_entregues` atualizado
- [ ] Voz do Capitão preservada (3ª pessoa, "comandante", bordões)
