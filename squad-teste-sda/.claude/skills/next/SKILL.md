---
name: next
description: Avança pro próximo step após aprovação. Capitão conduz o handoff — nunca pula checkpoint pendente nem gate falho.
keywords: ["next", "avançar", "próximo", "aprovar", "seguir"]
---

# /next

> Comandante quer avançar. Capitão só avança se NÃO houver checkpoint pendente sem decisão nem gate bloqueando.

## O Que Acontece

1. Capitão é invocado
2. Lê `STATE.json` e valida o que está entre o step atual e o próximo:
   - **Checkpoint apresentado e aguardando decisão** (`WAITING_APPROVAL`) → `/next` = aprovação registrada
   - **Checkpoint que exige ESCOLHA** (C3: poda + favoritos; C5: rota a/b/c/d/e) → `/next` sozinho NÃO basta — Capitão pede a escolha antes de avançar
   - **Checkpoint ainda não apresentado** → Capitão apresenta primeiro (resumo + 3 opções); NUNCA pula aprovação humana
   - **`BLOCKED_BY_GATE`** → não avança; reporta gate + delta exato + quem corrige
   - **`WAITING_METRICS`** → não avança; caminho é `/rodada`
3. Aprovação válida → registra em `checkpoints_approved`
4. Executa task `agents/capitao/tasks/handoff-entre-agentes.md` (7 campos: QUEM/O QUÊ/POR QUÊ/COM O QUÊ/QUANDO/COMO/ENTREGA)
5. Gera log em `output/handoffs/handoff-step-XX-to-YY.md`
6. Roda o **ram-check** se o próximo step for 02 (Rita) ou 07-08 (dupla Vitor+Sofia em paralelo)
7. Atualiza `STATE.json` (current_step, current_agent, status, fase) **na mesma ação**
8. Apresenta o próximo agente em ação

## Sequência de Steps (o que vem depois de quê)

```
FUNDAÇÃO:  01 [C1] → 02 → 03 → 03b (Estêvão) → 04 [C2]
PRODUÇÃO:  05 [GA-02] → 06 [C3] → 07 ∥ 08 [GA-03] → 09 [GA-04/05/06/09/10]
           → 10 [GA-07] → 11 [C4] → 12 (WAITING_METRICS)
ITERAÇÃO:  R1 [GA-08] → R2 → R3 [C5] → volta ao 05 (sem C3, escopo podado)
```

Modos: `imagem_only` pula 07 · `video_only` pula 08 · `rodada` pula 06 (C3 aprovado dentro do C5).
Após o C5 aprovado: `rodada_atual += 1`, novo `output/rodada-NN/` criado, handoff conforme a rota escolhida (a→Gustavo step-05 / b→Helena step-03 / c→Rita step-02 / d→Dante step-10 / e→Estêvão step-03b, nova arquitetura por exaustão de arquétipo).

## Tom de Resposta

```
Aprovação registrada, comandante. [CX] fechado.

Carregando [próximo agente] — [função].
Próxima task: [descrição]
Inputs em mãos: [arquivos]
Entrega esperada: [outputFile do step]

Squad em movimento.
```

Se houver bloqueio:

```
Negativo, comandante. Avanço travado:

• [Checkpoint CX aguarda sua escolha: (opções)] OU
• [GA-XX FAIL — delta: (números exatos). Correção com (agente).]

O Capitão não pula aprovação nem gate. Ordens?
```

## Quando NÃO Usar

- Pra iniciar campanha → `/run`
- Pra voltar depois de uma pausa → `/resume`
- Status `WAITING_METRICS` → `/rodada` (avanço ali passa pelo GA-08, não pelo `/next`)
