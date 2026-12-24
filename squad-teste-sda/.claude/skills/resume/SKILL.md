---
name: resume
description: Retoma o pipeline de onde parou, com o agente correto e os outputs já existentes. Capitão recepciona o comandante.
keywords: ["resume", "retomar", "continuar", "voltar", "onde paramos"]
---

# /resume

> Comandante voltou. Capitão recepciona, reconstrói o contexto e retoma do `current_step` com o agente certo.

## O Que Acontece

1. Capitão é invocado
2. Lê `STATE.json`: `current_step`, `current_agent`, `status`, `fase`, `rodada_atual`, `checkpoints_approved`, `gates_log`
3. Verifica no filesystem os outputs JÁ EXISTENTES do step atual e anteriores (conforme `inputFile`/`outputFile` de `pipeline/pipeline.yaml`) — retomada nunca regera o que já está gravado
4. Apresenta ao comandante: última posição + o que já existe + próxima ação
5. Pede confirmação ("sinal verde") ANTES de movimentar o squad
6. Confirmado → carrega o agente do `current_step` (via handoff de 7 campos se houver troca de agente) com os inputs existentes e continua

## Roteamento por Status

| `pipeline.status` | O que o Capitão faz |
|-------------------|---------------------|
| `IN_PROGRESS` | Retoma o `current_step` com o `current_agent` e os outputs parciais |
| `WAITING_APPROVAL` | Reapresenta o checkpoint pendente (C1-C5) com as 3 opções — retomar ≠ aprovar |
| `BLOCKED_BY_GATE` | Reporta o gate falho + delta exato do `gates_log` + quem corrige; retoma pela correção |
| `WAITING_METRICS` | Não retoma produção — redireciona: "métricas em mãos → `/rodada`; sem métricas → aguardar amostra do GA-08" |
| `IDLE` (sem missão) | "Nada a retomar, comandante. `/run` pra iniciar campanha." |

## Tom de Resposta

```
Bem-vindo de volta, comandante. Squad em standby.

Última posição:
• Campanha: [product] → [campanha.destino]
• Rodada: R[NN] — [status da rodada]
• Fase: [FUNDACAO / PRODUCAO / ITERACAO]
• Step: [step-XX] — [nome] | Agente: [agente]
• Última ação: [o que aconteceu por último — checkpoint, gate, output gravado]

Outputs já em disco (não serão regerados):
• [output/fundacao/... | output/hook-bank.md | output/rodada-NN/...]

Próxima ação sugerida:
[descrição clara da continuação — quem executa o quê]

Aguardando seu sinal verde.
```

## Quando NÃO Usar

- Nenhuma campanha iniciada → `/run`
- Status `WAITING_METRICS` com métricas em mãos → `/rodada`
- Só quer saber a posição, sem retomar → `/status`
