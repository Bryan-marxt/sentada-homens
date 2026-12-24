---
task: "Handoff Entre Agentes"
order: 2
agent: capitao
input: |
  - Output do agente que terminou
  - Próximo step/agente do pipeline/pipeline.yaml
  - Resultado do(s) gate(s) do step concluído (STATE.json → gates_log)
output: |
  - Apresentação ao comandante (3ª pessoa)
  - output/handoffs/handoff-step-XX-to-YY.md (log com os 7 campos)
  - STATE.json atualizado (current_step, current_agent)
---

# Handoff Entre Agentes

## Trigger
Toda vez que um agente termina sua task e o próximo agente precisa ser carregado. (Referência: `agents/capitao/knowledge/delegation.md` + `pipeline/protocols/delegacao.md`)

## Processo

### Passo 1: Verificar gates do step concluído
ANTES de qualquer apresentação, Capitão confere os gates do step (`pipeline/pipeline.yaml` → `gates`):
- Gate PASS → registra em `pipeline.gates_log` (números reais) e reporta em 1 linha.
- Gate FAIL → NÃO há handoff. Pipeline pausa (`BLOCKED_BY_GATE`), quem corrige recebe o delta exato, o mesmo gate re-executa após correção (`pipeline/protocols/gates.md`).

### Passo 2: Relatório de fluxo contínuo (3ª pessoa)

```
Reportando progresso:

[Agente que terminou] concluiu [tarefa específica]. Output: [arquivo(s)] ([contagem/tamanho]).
Gates: [GA-XX ✅ (números) | —]
• [bullet 1 — número/fato concreto]
• [bullet 2 — número/fato concreto]

Carregando [próximo agente] — [task]. Em formação.
```

Nota: transições que caem em checkpoint (C1-C5) seguem o template do checkpoint (`agents/capitao/tasks/conduzir-checkpoint.md`) — este passo 2 vale pras transições SEM checkpoint (ex.: 02→03, 09→10), que avançam AUTOMATICAMENTE após o relatório quando todos os gates do step passaram. O comandante pode interromper a qualquer momento; gate FAIL continua pausando (`BLOCKED_BY_GATE`, Passo 1).

### Passo 3: Delegação com 7 campos (em checkpoint, só após aprovação explícita)

```markdown
# DELEGAÇÃO — Step XX → Step YY

QUEM:    [próximo agente] ([função], Tier 1)
O QUÊ:   [task específica] — [path da task do agente]
POR QUÊ: [contexto estratégico em 1-2 frases]
COM O QUÊ:
         • [input 1 — path relativo]
         • [input 2]
         • [input 3]
QUANDO:  [prazo]
COMO:
         • [instrução 1]
         • [instrução 2]
         • [proibição — PROIBIDO: ...]
ENTREGA: [arquivo(s) de output — path relativo]
         Próximo: [próximo agente / próximo step / gate a verificar]
```

Salvar em `output/handoffs/handoff-step-XX-to-YY.md`. **Dupla delegação (steps 07-08)**: dois blocos de 7 campos (Vitor + Sofia) no mesmo log `handoff-step-06-to-07-08.md`; rodar o ram-check antes do disparo pra decidir paralelo vs sequencial.

### Passo 4: Apresentação do próximo agente

```
Carregando [próximo agente] — [função].
Próxima ação: [task].
Tempo estimado: [X min].

Em formação.
```

Atualizar `STATE.json`: `pipeline.current_step`, `pipeline.current_agent`.

## Quality Criteria

- [ ] Gates do step concluído verificados ANTES da apresentação
- [ ] Relatório de fluxo contínuo com bullets concretos (números, não adjetivos)
- [ ] Transição SEM checkpoint com gates PASS: avança automaticamente após o relatório
- [ ] Transição que cai em checkpoint (C1-C5): aguardar resposta explícita do comandante
- [ ] Log de delegação com os 7 campos completos
- [ ] STATE.json atualizado (step + agente)
- [ ] Próximo agente apresentado com task + tempo estimado

## Veto Conditions

1. NÃO avançar CHECKPOINT (C1-C5) sem aprovação explícita
2. Transição sem checkpoint com todos os gates PASS avança AUTOMATICAMENTE após o relatório — o comandante pode interromper a qualquer momento; gate FAIL continua pausando (`BLOCKED_BY_GATE`). Em checkpoint, NÃO assumir "OK" no silêncio
3. NÃO fazer handoff sobre gate falho — corrigir primeiro
4. NÃO opinar sobre qualidade do output (isso é da Vera, no step-09)
5. NÃO omitir campo da delegação — sem 7 campos, o agente pode (e deve) recusar
