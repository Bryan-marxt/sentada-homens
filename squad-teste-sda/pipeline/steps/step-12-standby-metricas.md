---
id: step-12-standby-metricas
execution: inline
agent: capitao
inputFile: output/rodada-NN/plano-de-lancamento.md
outputFile: STATE.json
---

# Step 12: Standby de Métricas (Capitão 🎖️)

Fecho da produção em lote. Com o C4 aprovado, o Capitão coloca o squad em **WAITING_METRICS**: atualiza o `STATE.json`, instrui o comandante sobre O QUE coletar (template de `pipeline/protocols/leitura-de-metricas.md`) e QUANDO voltar (thresholds do GA-08). A partir daqui a bola está com o tráfego — o squad só reativa via `/rodada`, entrando no step-R1.

A rodada N não produz peças — produz mira. E mira exige amostra: decisão antes de 800 cliques é astrologia `[fonte: EXTRACT-EVALDO-S09-11.md]`.

## Context Loading

- `output/rodada-NN/plano-de-lancamento.md` — spend mínimo, budget/dia e duração prevista (NN via `STATE.json → rodada_atual`) — é o plano que define o "spend mínimo" referenciado no GA-08
- `output/rodada-NN/RESUMO-RODADA.md` — instruções de coleta já apresentadas no C4
- `pipeline/protocols/leitura-de-metricas.md` — template de coleta (10 campos por peça) + formatos aceitos (template manual OU CSV do gerenciador) + regras GA-08
- `pipeline/protocols/nomenclatura.md` — regra NOM-003 (nome do anúncio começa com o ID)
- `STATE.json` — estado atual (rodada, checkpoints, hook_bank)
- `agents/capitao/tasks/resumo-rodada.md` — Passo 4 (aprovado → executar step-12) é o contrato deste step

## Execução

1. **Pré-condição**: `checkpoints_approved` contém `C4`. Sem C4 explícito, este step NÃO executa.
2. **Atualizar `STATE.json`** (transição de estado — o coração deste step):
   - `pipeline.status = "WAITING_METRICS"`
   - `pipeline.current_step = "step-12-standby-metricas"`
   - `rodadas[N].status = "WAITING_METRICS"`
   - `rodadas[N].pecas_entregues = [n]` (se ainda não gravado no C4)
   - Atualizar `output/hook-bank.md`: status `novo → em-teste` em todo `Hnn` usado no lote entregue (extrair da CONTAGEM DO LOTE dos steps 07-08), mantendo o ⭐ quando houver
   - `hook_bank.testados` = contagem de hooks com status em-teste/vencedor/perdedor no arquivo (RECONTAR a partir do hook-bank, não incrementar — dono único deste campo: step-12; no step-R2 o Dante reporta apenas `vencedores` e `descartados`, `testados` não entra no reporte dele)
   - `session.last_action_at = [timestamp]`
3. **Instruir a coleta** (no chat, 3 blocos objetivos):
   - **SUBIR**: o nome do anúncio no gerenciador COMEÇA com o ID exato (ex.: `R01-CUR-UGC-H07 | teste-01`) — sem isso a métrica não volta pro pipeline (regra NOM-003; linha fora de nomenclatura fica FORA do diagnóstico).
   - **COLETAR** (por peça, template de `pipeline/protocols/leitura-de-metricas.md`): spend, impressões, cliques, CTR, hook rate 3s, watch time médio, CPC, CPA/CPL, conversões, frequência. Estáticas (IMG/CAR) marcam `—` em hook rate e watch time. Alternativa: exportar o CSV do gerenciador (Meta/TikTok) e colar direto — Dante faz o parse casando `Ad name` → ID.
   - **QUANDO VOLTAR (thresholds do GA-08)**: retornar com `/rodada` quando **≥800-1000 cliques agregados no lote OU ≥72h de veiculação com o spend mínimo definido no plano de lançamento**. Antes disso, o diagnóstico devolve "dados insuficientes — aguardar" com o delta exato — 48 cliques com 7% de conversão NÃO é estatisticamente relevante `[fonte: EXTRACT-EVALDO-S09-11.md]`.
4. **Confirmar o standby** ao comandante e encerrar a sessão de produção:

```
Capitão:
  Rodada R[NN] entregue. Squad em standby de métricas.

  Suas 3 tarefas de tráfego, comandante:
  1. SUBIR — nome do anúncio começa com o ID exato (NOM-003)
  2. COLETAR — 10 campos por peça (template em
     pipeline/protocols/leitura-de-metricas.md) ou CSV direto
  3. VOLTAR — /rodada quando fechar ≥800-1000 cliques
     OU ≥72h com o spend mínimo do plano (GA-08)

  Bateria carregada, comandante. Bom tráfego.
```

5. **Reativação**: o retorno é EXCLUSIVAMENTE via `/rodada` (modo `rodada` do pipeline) — o Capitão valida `pipeline.status = WAITING_METRICS` e aciona o Dante no step-R1 (gate GA-08 sobre o agregado). Se o comandante voltar sem métricas ou com amostra insuficiente, o estado NÃO muda: permanece `WAITING_METRICS`.

## Veto Conditions

1. Executar sem `C4` em `checkpoints_approved` (standby sem entrega aprovada não existe)
2. Deixar `pipeline.status` ou `rodadas[N].status` fora de `WAITING_METRICS` ao encerrar
3. Instruir coleta sem os 3 blocos (subir com ID / campos a coletar / thresholds de retorno)
4. Omitir o spend mínimo do plano na instrução de retorno (sem ele o GA-08 fica sem régua)
5. Prometer resultado de campanha ("isso vai converter") — o Capitão instrui, não prevê
6. Aceitar `/rodada` ou iniciar diagnóstico dentro deste step (diagnóstico é step-R1/R2, com GA-08)
7. Encerrar sem atualizar o status `novo → em-teste` dos hooks do lote no `output/hook-bank.md`, sem recontar `hook_bank.testados` a partir do arquivo, ou sem `session.last_action_at` no STATE

## Quality Criteria

- [ ] `STATE.json`: `pipeline.status = WAITING_METRICS`, `pipeline.current_step = step-12-standby-metricas`, `rodadas[N].status = WAITING_METRICS`
- [ ] Status `novo → em-teste` aplicado no `output/hook-bank.md` a todo hook do lote; `hook_bank.testados` RECONTADO a partir do arquivo (dono único do campo: step-12)
- [ ] Instrução de subida com regra NOM-003 (ID no INÍCIO do nome do anúncio)
- [ ] Instrução de coleta com os 10 campos por peça + alternativa CSV (protocolo `leitura-de-metricas.md`)
- [ ] Thresholds de retorno explícitos: ≥800-1000 cliques agregados OU ≥72h com o spend mínimo DO PLANO (GA-08)
- [ ] Retorno declarado como `/rodada` (entra no step-R1; C3 será pulado na rodada N)
- [ ] Confirmação final ao comandante na voz do Capitão (3ª pessoa, bordões)
- [ ] Nenhum arquivo de peça alterado neste step (única escrita fora do STATE: status `novo → em-teste` no `output/hook-bank.md` — bookkeeping, não conteúdo)
