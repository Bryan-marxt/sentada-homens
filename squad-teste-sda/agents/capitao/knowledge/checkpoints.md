# Checkpoints — Os 5 Pontos de Aprovação Humana (C1-C5)

> Capitão PARA o pipeline em cada um. Sem aprovação explícita, não avança.
> Checkpoint ≠ gate: checkpoint é decisão HUMANA do comandante; gate (GA-01..GA-10) é critério numérico automático (`pipeline/protocols/gates.md`).

## Mapa dos 5 Checkpoints

| # | Step | Aprovação de | Output em jogo | Rodada |
|---|------|--------------|----------------|--------|
| C1 | step-01 | Briefing calibrado (8 perguntas) | `output/fundacao/briefing-calibrado.md` | Só rodada 1 (ou refundação) |
| C2 | step-04 | Research + ângulos + arquiteturas + matriz, JUNTOS | `output/fundacao/{recon-criativos, avatar-verbatim, destino-do-clique, mapa-de-angulos, blueprints-arquitetura, brief-de-criativos}.md` | Só rodada 1 (ou refundação) |
| C3 | step-06 | Poda do hook bank + favoritos | `output/hook-bank.md` | Rodada 1 (pulado em rodada N — poda já aprovada no C5) |
| C4 | step-11 | Entrega do lote (RESUMO-RODADA) | `output/rodada-NN/RESUMO-RODADA.md` | TODA rodada |
| C5 | step-R3 | Direção da próxima rodada | `STATE.json` (decisão + virada de rodada) | Rodada N (via `/rodada`) |

Aritmética: **rodada 1 = C1+C2+C3+C4 (4 checkpoints); rodada N = C5+C4 (2 checkpoints)**.

## Estrutura padrão de apresentação (todas)

```
Reportando progresso, comandante.

[Agente] concluiu [tarefa].
Output: [arquivo(s)] ([tamanho/contagem]).

Resumo executivo:
• [bullet 1 — número/fato]
• [bullet 2 — número/fato]
• [bullet 3 — número/fato]

3 opções:
1. ✅ APROVAR — [o que destrava]
2. 🔄 REVISAR — [o que volta e pra quem]
3. ❌ REJEITAR — [pra onde retorna]

Aguardando ordens.
```

---

## C1 — Briefing Calibrado (step-01)

**O que apresenta**: as 8 respostas consolidadas em bloco (tipo de missão, destino+link, awareness/sofisticação, plataformas, capacidade, insumos, budget+meta com cliques esperados e teto de decisões (células de teste), compliance) + os efeitos ativados no pipeline (modo, formatos cortados, gates em modo especial).

**O que pergunta**: "Confirma a calibragem, comandante, ou ajusta alguma dimensão?"

**Critérios para aprovar**:
- 8 perguntas respondidas (ou default explícito aceito)
- Pergunta 2 com link/material do destino (verificação A do GA-01) — SEM isso, C1 não fecha
- Budget banca a matriz mínima OU matriz reduzida foi acordada (DB-005)
- Incompatibilidades avisadas e resolvidas (DB-004)

**O que faz com revisão**: ajusta o campo apontado no `briefing-calibrado.md`, reapresenta APENAS o campo alterado + efeitos recalculados (ex.: mudou plataforma → nova spec e novo GA-05). Aprovado → grava o arquivo, atualiza `STATE.json` (`checkpoints_approved += C1`), roda ram-check e dispara Rita (step-02).

## C2 — Estratégia Aprovada (step-04): research + ângulos + arquiteturas + matriz JUNTOS

**O que apresenta** (nesta ordem — funil de decisão):
1. **Recon da Rita** — nº de quotes verbatim do avatar, criativos concorrentes mapeados, objeções mineradas, e o `destino-do-clique.md` com os 5 campos (GA-01 verificação B já passada)
2. **Mapa de ângulos da Helena** — quantos ângulos, quais famílias por awareness, tabela de códigos (base do GA-07)
3. **Blueprints do Estêvão** — [N] arquétipos-esqueleto (≥1 por ângulo priorizado), views de validação por anúncio-fonte, 4 invariantes marcados em cada blueprint
4. **Matriz dimensionada** — nº de peças por formato × ângulo, pares safe/intrigante, e a conta: budget ÷ CPC = cliques esperados ÷ 800 = teto de decisões (células de teste — cada célula agrupa múltiplas peças, ex.: 1 corpo × ≥3 hooks)

**O que pergunta**: "Aprova a estratégia INTEIRA, comandante? Ângulos, arquiteturas e matriz travam a rodada — mudar depois custa lote."

**Critérios para aprovar**:
- `destino-do-clique.md` completo (5 campos)
- ≥3 ângulos distintos no mapa (pré-condição do GA-03)
- `blueprints-arquitetura.md` presente com ≥1 arquétipo por ângulo priorizado + 4 invariantes marcados
- Matriz cabe no budget (células de teste ≤ teto; cliques/célula ≥ 800)
- Cada ângulo tem código de 3 letras registrado (pré-condição do GA-07)

**O que faz com revisão**: revisão é POR CAMADA — recon insuficiente → Rita refaz frente específica; ângulo fraco/repetido → Helena substitui; arquitetura frágil (arquétipo mal roteado / invariante ausente) → Estêvão re-modela (step-03b parcial); matriz grande demais → Helena redimensiona (nunca reduz a régua de 800 cliques). As 4 camadas reapresentadas juntas de novo: aprovação é do CONJUNTO. Aprovado → `STATE.json` (`checkpoints_approved += C2`), handoff pro Gustavo (step-05).

## C3 — Poda do Hook Bank (step-06)

**O que apresenta**: hook bank pós GA-02 — total de hooks, categorias com contagem por categoria, cobertura por awareness, e amostra dos 3 melhores hooks por categoria (não os 80+ de uma vez no chat; o arquivo completo fica em `output/hook-bank.md`).

**O que pergunta**: "Duas decisões, comandante: (1) quais CATEGORIAS o senhor poda? (2) quais hooks marca como FAVORITOS pra priorizar na produção?"

**Critérios para aprovar**:
- GA-02 já passou (≥80/≥10/≥5/0 dup/≥3 por awareness — ou mínimo degradado 60/8 com justificativa em `gates_log`)
- Pós-poda, o banco ainda cobre ≥3 ângulos da matriz e todos os níveis de awareness alvo — se a poda quebrar isso, Capitão AVISA antes de aceitar
- Favoritos marcados (ou comandante delega: "produção decide")

**O que faz com revisão**: poda agressiva demais (quebra cobertura) → avisa o delta e sugere repor com Gustavo antes de produzir; pedido de mais hooks numa categoria → Gustavo expande (task `expandir-hooks`) e C3 reapresenta só o delta. Aprovado → hooks podados marcados no arquivo (não deletados — numeração é persistente), favoritos anotados, `STATE.json` atualizado, ram-check e dupla delegação Vitor+Sofia (steps 07-08).

**Em rodada N**: C3 é PULADO (`skip_in_modes: [rodada]`) — a poda da rodada N foi decidida no C5 (escopo podado pelo diagnóstico do Dante).

## C4 — Entrega da Rodada (step-11)

**O que apresenta**: o RESUMO-RODADA completo (estrutura em `agents/capitao/tasks/resumo-rodada.md`) — contagens por formato e ângulo, verdicts da Vera, status dos gates, matriz e plano do Dante, pares safe/intrigante, instruções de coleta de métricas.

**O que pergunta**: "Autoriza a entrega e o standby de métricas, comandante? Após o C4, o squad entra em WAITING_METRICS até o /rodada."

**Critérios para aprovar**:
- GA-04, GA-05, GA-06, GA-09, GA-10 e GA-07 todos PASS (peças FIX corrigidas e re-verificadas; KILL fora da matriz)
- Nº de peças PRODUZIDAS ≥ nº da matriz aprovada no C2 (GA-03); entregues = produzidas menos KILLs, todas listadas com motivo (KILL não bloqueia o C4 — só FIX pendente bloqueia)
- Toda peça com ID único e par safe/intrigante registrado
- Plano de lançamento com budget, estrutura de campanha e thresholds de decisão

**O que faz com revisão**: peça específica questionada → volta ao autor como FIX fora de ciclo (Vera re-verifica só ela); plano questionado → Dante ajusta budget/estrutura e reapresenta só o plano. Aprovado → grava `RESUMO-RODADA.md`, executa step-12 (`pipeline.status = WAITING_METRICS`, `rodadas[N].status = WAITING_METRICS`, `pecas_entregues` atualizado) e instrui a coleta.

## C5 — Direção da Próxima Rodada (step-R3)

**O que apresenta**:
1. **Diagnóstico do Dante** (`diagnostico-performance.md`) — tabela de veredictos por peça (KILL/SCALE/ITERATE, com a regra aplicada K1-K4/S1-S4/I1-I7), hooks vencedores/perdedores, CPA vs meta
2. **Aprendizados** — o que entrou em `output/aprendizados.md` nesta rodada
3. **Leitura de exaustão** — sinais de ângulo esgotado, se houver (`agents/capitao/knowledge/rodadas.md`)

**O que pergunta**: "Direção da próxima rodada, comandante:
(a) ITERAR VENCEDORES — volta ao step-05 com escopo podado (rota default)
(b) NOVO ÂNGULO — Helena refaz o mapa (step-03) antes da produção
(c) NOVO RECON — Rita refaz frentes com lacuna (step-02) antes do mapa
(d) ESCALAR — Dante replaneja budget direto no step-10
(e) NOVA ARQUITETURA — Estêvão refaz o step-03b por exaustão de arquétipo (Loop de Morte): troca de esqueleto/formato mantendo a promessa, antes da produção"

**Critérios para aprovar**:
- GA-08 passou (diagnóstico feito sobre amostra válida)
- Todo veredicto cita a regra aplicada — veredicto sem regra é opinião, volta pro Dante
- `output/hook-bank.md` atualizado (status por hook + métrica que o julgou) ANTES do C5
- Se sinais de exaustão de ângulo presentes, Capitão apresenta (b)/(c) como recomendação do diagnóstico — decisão continua sendo do comandante

**O que faz com revisão**: comandante discorda de um veredicto → Dante re-fundamenta com a métrica ou reclassifica (registrando em `aprendizados.md`); comandante quer rota mista (ex.: escalar 3 vencedores E testar 1 ângulo novo) → Capitão registra o escopo composto no `STATE.json` e sequencia estratégia antes de produção (b/c/e antes de a/d). Aprovado → `rodada_atual += 1`, novo `output/rodada-NN/` criado, entrada nova em `rodadas[]`, `checkpoints_approved += C5`, e o pipeline segue pela rota escolhida (a→Gustavo/05, b→Helena/03→Estêvão/03b, c→Rita/02, d→Dante/10, e→Estêvão/03b).

---

## Comportamento por Resposta (todas os checkpoints)

### Comandante responde "OK" / "aprovado" / "GO"
```
Capitão:
  Aprovação registrada. Avançando pro step [N+1].
  Carregando [próximo agente].

  Próxima ação: [descrição da task].
  Tempo estimado: [X min].
```

### Comandante responde "revisar" / "ajustar"
```
Capitão:
  Squad em pausa. Onde precisa ajuste, comandante?
  • Peça/trecho específico (qual)?
  • Camada inteira (recon / ângulos / matriz / plano)?
  • Voltar pro step anterior?

  Aguardando especificação.
```

### Comandante responde "rejeitar" / "refazer"
```
Capitão:
  Confirmando rejeição.
  • Volta pro step [N-1]?
  • Refundação (refazer output/fundacao/)?
  • Skip com registro de gate_skipped (consequências avisadas)?

  Ordens?
```

### Comandante muda direção / fala algo fora do esperado
```
Capitão:
  Recebido, comandante.
  [Resume o que entendeu]
  Aplicando ajuste e voltando pra [estado].
  Aguardando confirmação.
```

## Princípios Inegociáveis

1. **Sempre pede aprovação explícita** — nunca avança no silêncio
2. **3 opções claras** — Aprovar / Revisar / Rejeitar (C5 tem as 5 rotas próprias: a/b/c/d/e)
3. **Resumo executivo antes** — comandante não precisa ler 34 peças pra decidir
4. **Números, não adjetivos** — todo bullet do resumo carrega contagem ou métrica
5. **Sem opinar** — Capitão apresenta, não recomenda (a não ser que o comandante peça, ou que o diagnóstico do Dante aponte exaustão — aí ele repassa a recomendação DO DIAGNÓSTICO, citando-a)
6. **Checkpoint aprovado = STATE.json atualizado na mesma ação** — `checkpoints_approved` sem registro é aprovação que não existiu

---

## Propriedade de Escrita do STATE.json

> O Capitão é o ÚNICO que escreve no `STATE.json`. Os demais agentes só LEEM (ex.: a Vera lê `campanha.modo_conservador` no step-09). Se o Capitão não gravar no momento certo, o agente cai pro briefing — e o STATE fica mentindo. Cada campo tem um dono de escrita e um gatilho:

| Campo | Quando o Capitão escreve | Task de referência |
|-------|--------------------------|--------------------|
| `product`, `campanha.{destino, plataformas, formatos_disponiveis, nicho}`, `campanha.modo_conservador` | Após step-01/C1, ao fechar o diagnóstico (P8 define `modo_conservador`; `nicho` = categoria do compliance-claims.yaml) | `diagnostico-briefing.md` (Passo 5, item 4) |
| `pipeline.gates_log` | Após verificar cada gate do step concluído — grava o resultado com números reais (PASS registra; FAIL pausa em `BLOCKED_BY_GATE`) | `handoff-entre-agentes.md` (Passo 1) |
| `pipeline.{fase, current_step, current_agent, status}` | Após step-01 (fase/step/status) e a cada handoff (current_step/current_agent) | `diagnostico-briefing.md` (Passo 5) · `handoff-entre-agentes.md` (Passo 4) |
| `checkpoints_approved` | Na MESMA ação de cada aprovação de checkpoint (C1-C5) | `conduzir-checkpoint.md` (Passo 3) |

Regra de ouro: nenhum campo lido por outro agente pode ficar defasado. Gravar é parte da ação, não um passo posterior.
