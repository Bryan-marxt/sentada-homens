---
id: step-R3-direcao-checkpoint
phase: ITERACAO
agent: capitao
execution: inline
checkpoint: C5
inputFile:
  - output/rodada-NN/diagnostico-performance.md
  - output/aprendizados.md
outputFile: STATE.json    # decisão registrada; rodada_atual += 1; novo output/rodada-NN/ criado
next: step-05-hook-bank   # rota (a) default — demais rotas roteiam conforme decisão do C5
---

# Step R3: Direção da Próxima Rodada — Checkpoint C5

O Capitão 🎖️ apresenta o diagnóstico do Dante ao comandante e conduz a ÚNICA decisão do checkpoint: a rota da próxima rodada. Aprovado o C5, executa a virada de rodada no `STATE.json` e roteia o squad. O Capitão apresenta, não opina — quando há recomendação, é a DO DIAGNÓSTICO, citada como tal.

## Context Loading

- `output/rodada-NN/diagnostico-performance.md` — veredictos por peça, placar, hook-bank atualizado, leitura de exaustão e recomendação de rota do Dante
- `output/aprendizados.md` — o que entrou no log persistente NESTA rodada (append do step-R2)
- `output/hook-bank.md` — status por hook pós-curadoria (pré-condição: atualizado ANTES do C5 — ROD-002)
- `STATE.json` — `rodada_atual`, `rodadas[]`, `hook_bank{total,testados,vencedores,descartados}`, `pipeline.gates_log` (GA-08 PASS)
- `agents/capitao/knowledge/checkpoints.md` — condução do C5 (estrutura de apresentação, critérios, comportamento por resposta)
- `agents/capitao/knowledge/rodadas.md` — passo a passo da virada de rodada + aritmética de checkpoints da rodada N
- `agents/capitao/tasks/conduzir-checkpoint.md` e `agents/capitao/tasks/handoff-entre-agentes.md` — mecânica de checkpoint e delegação (7 campos)

## Execução

### Fase 1 — Verificar pré-condições do C5
1. GA-08 PASS registrado em `pipeline.gates_log` (diagnóstico feito sobre amostra válida).
2. Todo veredicto do diagnóstico cita a regra aplicada (K1-K4/S1-S4/I1-I7) — veredicto sem regra volta pro Dante ANTES de abrir o C5.
3. `output/hook-bank.md` atualizado (status por hook + métrica que o julgou). Banco desatualizado = C5 não abre (ROD-002).
4. Duas rodadas seguidas sem nenhum SCALE → exaustão entra como pauta OBRIGATÓRIA do C5 (ROD-004).

### Fase 2 — Apresentar ao comandante (COMPLETO no chat)
5. Na estrutura padrão de checkpoint ("Reportando progresso, comandante."), apresentar nesta ordem:
   1. **Diagnóstico do Dante** — placar da rodada (KILL/SCALE/ITERATE/sem decisão), tabela de veredictos com regra + amostra, hooks vencedores/perdedores, CPA vs meta
   2. **Aprendizados** — bullets do que entrou em `output/aprendizados.md` nesta rodada
   3. **Leitura de exaustão** — sinais detectados, se houver; se presentes, o Capitão repassa a recomendação (b)/(c)/(e) DO DIAGNÓSTICO, citando-a — a decisão continua sendo do comandante. Saturação de arquétipo (CPM subindo + retenção caindo + ROAS despencando, sem hook/ângulo novo que segure) aponta a rota (e) nova arquitetura
6. Perguntar (as 5 rotas próprias do C5, no lugar das 3 opções padrão):

   ```
   Direção da próxima rodada, comandante:
   (a) ITERAR VENCEDORES — volta ao step-05 com escopo podado (rota default)
   (b) NOVO ÂNGULO — Helena refaz o mapa (step-03) + Estêvão remodela (step-03b) antes da produção
   (c) NOVO RECON — Rita refaz frentes com lacuna (step-02) antes do mapa
   (d) ESCALAR — Dante replaneja budget direto no step-10
   (e) NOVA ARQUITETURA — exaustão de arquétipo (Loop de Morte): Estêvão refaz o step-03b (troca de esqueleto/formato, mantendo a promessa) antes do step-05

   ROTA RECOMENDADA PELO DIAGNÓSTICO: [(x)] — [justificativa numérica do Dante]

   Aguardando ordens.
   ```

### Fase 3 — Tratar a resposta
7. **Comandante discorda de um veredicto** → Dante re-fundamenta com a métrica ou reclassifica (registrando a mudança em `output/aprendizados.md`); C5 reapresenta só o delta.
8. **Rota mista** (ex.: escalar 3 vencedores E testar 1 ângulo novo) → Capitão registra o escopo composto no `STATE.json` e sequencia: (b)/(c) antes de (a)/(d) — estratégia antes de produção.
9. **Sem aprovação explícita, não avança** — silêncio não é sinal verde.

### Fase 4 — Virada de rodada (SÓ após C5 aprovado — passo a passo de `agents/capitao/knowledge/rodadas.md`)
10. Registrar em `STATE.json`, na mesma ação: `checkpoints_approved += C5` + rota escolhida no `gates_log` (auditoria).
11. `rodada_atual += 1` (ROD-005: só incrementa no C5 aprovado — nunca antes, nunca por conveniência).
12. Criar `output/rodada-NN/` novo (NN = novo `rodada_atual`, 2 dígitos) + entrada nova em `rodadas[]` (`numero`, `status: IN_PROGRESS`, `outputs_dir`, `pecas_entregues: 0`, `metricas_importadas: false`, `vencedores: []`). Diretório da rodada fechada fica CONGELADO — correção pós-fechamento vai pra rodada seguinte (ROD-003). Rodada anterior: `status = COMPLETE`, com o histórico de aprovações arquivado em `rodadas[N].checkpoints_approved` e `pipeline.checkpoints_approved` resetado para `[]` — aprovação de checkpoint vale POR rodada (a pré-condição de C4 do step-12 exige o C4 da rodada corrente).
13. Gravar o **escopo podado** em `STATE.json → rodadas[N].escopo_podado` (N = nova rodada): `{ hooks_vencedores_a_variar: ["H07", ...], hooks_fora: ["H12", ...], categorias_podadas: ["CAT-04", ...], angulos_ativos: ["CUR", ...], angulos_fora: [...], formatos_vivos: ["UGC", ...], arquetipos_vivos: [...] }` — é ESTE campo que o Gustavo lê no step-05 (fonte única da poda; o Veto 9 do step-05 é verificado contra ele) e que SUBSTITUI o C3 na rodada N (`skip_in_modes: [rodada]` no step-06). Hooks vencedores a variar: S4 — Gustavo gera 5-10 variações de cada.
14. Rotear via handoff (7 campos, `pipeline/protocols/delegacao.md`):
    - **(a)** → Gustavo Gancho 🪝, step-05-hook-bank (SEM C3) — rota default, campo `next` deste step
    - **(b)** → Helena Ângulo 🧭, step-03-mapa-de-angulos (novo mapa aprovado como parte do C5 — não reabre C2 inteiro); ENCADEIA Estêvão Estrutura 🏛️ no step-03b-modelagem-arquitetura (remodela o blueprint para os ângulos novos) ANTES de seguir ao step-05
    - **(c)** → Rita Radar 📡, step-02-recon (frentes com lacuna) — depois step-03 → step-03b → step-05
    - **(d)** → Dante Dados 🎯, step-10-matriz-e-lancamento (replaneja budget: 20%/dia ou duplicação de conjunto). Nesta rota os inputs do step-10 NÃO resolvem pela rodada nova: Dante lê `matriz-de-teste.md` e `plano-de-lancamento.md` da rodada ANTERIOR (`rodadas[N-1].outputs_dir`), filtra pelas peças em `rodadas[N-1].vencedores`, MANTÉM os IDs originais (NOM-004: duplicar mantém o mesmo ID) e grava apenas o novo `plano-de-lancamento.md` (+ matriz de escala) no diretório da rodada nova — sem exigir `review-vera.md`/`scripts-video.md`/`ads-imagem.md` da rodada nova nem renomear `R{rodada}`
    - **(e)** → Estêvão Estrutura 🏛️, step-03b-modelagem-arquitetura (exaustão de arquétipo / Loop de Morte — troca de esqueleto/formato mantendo a mesma promessa acreditável; Helena NÃO refaz o mapa, o ângulo segue vivo); segue ao step-05

    > **DELTA DE ARQUITETURA (rotas b/e)**: quando o Estêvão concluir a remodelagem (step-03b), o Capitão apresenta um DELTA DE ARQUITETURA em bloco único ANTES de liberar o step-05: arquétipos novos por ângulo + views de validação + 4 invariantes marcados + marca de fallback `[ARQUÉTIPO NÃO VALIDADO NESTE NICHO]` nominal (se houver) — aprovação delta do comandante (não reabre o C2 inteiro; registro em `pipeline.gates_log`). Sem aprovação do delta, o step-05 não inicia — na rodada N não existe C2, e o fallback do Estêvão exige apresentação nominal antes de virar lote.
15. Atualizar `pipeline.current_step`/`current_agent`/`fase` conforme a rota (`fase = PRODUCAO` nas rotas a/d; `FUNDACAO` parcial nas rotas b/c/e — a (e) reabre só o step-03b do Estêvão) e reportar em 1 bloco:

    ```
    Rodada R[NN] aberta.
    Escopo: [n] hooks vencedores a variar, [n] ângulos ativos, [formatos].
    Rota: [(x)] — [agente] em ação.
    Próxima ação: [step + task].
    ```

## Veto Conditions

1. C5 aberto sem GA-08 PASS no `gates_log` — diagnóstico sobre ruído não sustenta decisão de direção
2. Diagnóstico com veredicto sem regra citada apresentado ao comandante — volta pro Dante primeiro
3. `output/hook-bank.md` desatualizado no momento do C5 (ROD-002)
4. Avanço sem aprovação explícita do comandante — checkpoint é decisão HUMANA
5. `rodada_atual` incrementado antes da aprovação do C5 (ROD-005)
6. Novo lote produzido sobre o diretório da rodada anterior — rodada fechada é congelada (ROD-003)
7. Capitão emitindo opinião própria sobre a rota — só repassa a recomendação DO DIAGNÓSTICO, citando-a
8. Rota (b)/(c)/(e) executada sem registro do escopo no `STATE.json` — refundação parcial sem auditoria
9. Escopo podado ausente na virada — rodada N sem poda reabre o C3, quebrando a aritmética de checkpoints (C5 + C4)

## Quality Criteria

- [ ] Pré-condições verificadas: GA-08 PASS, veredictos com regra, hook-bank atualizado
- [ ] Apresentação completa no chat: diagnóstico (placar + veredictos) → aprendizados → leitura de exaustão
- [ ] As 5 rotas apresentadas com o que cada uma destrava; recomendação do diagnóstico citada como do Dante
- [ ] ROD-004 respeitada: 2 rodadas sem SCALE = pauta de exaustão apresentada
- [ ] Aprovação explícita registrada: `checkpoints_approved += C5` + rota no `gates_log`, na mesma ação
- [ ] `rodada_atual += 1` somente após aprovação; novo `output/rodada-NN/` criado; entrada nova em `rodadas[]`; rodada anterior `COMPLETE` e congelada; `checkpoints_approved` arquivado em `rodadas[N]` e resetado para `[]`
- [ ] Escopo podado gravado em `STATE.json → rodadas[N].escopo_podado` (hooks vencedores a variar, perdedores fora, categorias podadas, ângulos/formatos/arquétipos vivos)
- [ ] Handoff de 7 campos disparado ao agente da rota escolhida (a→Gustavo/05, b→Helena/03→Estêvão/03b, c→Rita/02, d→Dante/10, e→Estêvão/03b)
- [ ] `pipeline.current_step`, `current_agent` e `fase` atualizados conforme a rota
- [ ] Relatório de abertura da rodada em 1 bloco (escopo + rota + próxima ação)
