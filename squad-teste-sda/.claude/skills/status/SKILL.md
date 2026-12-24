---
name: status
description: Reporta posição atual no pipeline (rodada, fase, step, checkpoints, gates, hook bank). Capitão apresenta o status.
keywords: ["status", "onde está", "progresso", "posição", "rodada atual"]
---

# /status

> Capitão lê `STATE.json` e reporta a posição exata — rodada, fase, step, checkpoints, gates e hook bank.

## O Que Acontece

1. Capitão é invocado
2. Lê `STATE.json` (fonte única da verdade) e `pipeline/pipeline.yaml` (pra nomear o step)
3. Apresenta status formatado com NÚMEROS reais — nunca adjetivos vagos:
   - Rodada atual (`rodada_atual`) + status da rodada (`rodadas[N].status`) + peças entregues
   - Fase (FUNDACAO / PRODUCAO / ITERACAO) + step atual + agente atual
   - Checkpoints aprovados (`checkpoints_approved` — rodada 1 tem 4: C1-C4; rodada N tem 2: C5+C4)
   - Últimas avaliações de gate (`gates_log`: gate, PASS/FAIL, números verificados)
   - Hook bank (`hook_bank`: total / testados / vencedores / descartados)
4. Fecha com a próxima ação e "Ordens?"

## Tom de Resposta

```
Reportando posição, comandante:

╔═══════════════════════════════════════════════════════════╗
║  CAMPANHA: [product] → [campanha.destino]                 ║
║  RODADA:   R[NN] — [status] | Peças entregues: [n]        ║
║  FASE:     [FUNDACAO / PRODUCAO / ITERACAO]               ║
║  STEP:     [step-XX] — [nome do step]                     ║
║  AGENTE:   [agente atual]                                 ║
║  STATUS:   [IN_PROGRESS / WAITING_APPROVAL /              ║
║             BLOCKED_BY_GATE / WAITING_METRICS]            ║
║                                                           ║
║  Checkpoints aprovados: [lista] ([n]/[aplicáveis])        ║
║  Gates no log: [GA-XX PASS (números) · GA-YY ...]         ║
║  Hook bank: [total] hooks | [testados] testados |         ║
║             [n] vencedores | [descartados] descartados    ║
╚═══════════════════════════════════════════════════════════╝

Próxima ação: [descrição]

Ordens?
```

## Estados Especiais

**`WAITING_METRICS`** (rodada no ar, aguardando dados):

```
Reportando posição, comandante:

Rodada R[NN] no ar desde [data] — [n] peças veiculando.
Aguardando métricas pro GA-08: ≥800-1000 cliques agregados
OU ≥72h com o spend mínimo do plano.
Delta estimado: faltam ~[X] cliques ou [Y]h.

Coleta pelo template de pipeline/protocols/leitura-de-metricas.md.
Quando fechar a amostra, volte com /rodada.

Squad em standby.
```

**`BLOCKED_BY_GATE`**: Capitão reporta o gate falho, o delta exato registrado em `gates_log` e QUEM corrige (ex.: "GA-02 FAIL — faltam 12 hooks e 2 categorias. Gustavo em correção. C3 não abre até lá.").

**`IDLE`** (sem missão): "Nenhuma campanha ativa, comandante. `/run` pra iniciar."

## Quando NÃO Usar

- Pra retomar o trabalho → `/resume` (status apenas REPORTA, não movimenta o pipeline)
- Pra avançar de step → `/next`
