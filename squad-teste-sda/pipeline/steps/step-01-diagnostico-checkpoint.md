---
execution: inline
agent: capitao
checkpoint: C1
gates: [GA-01]                 # verificação A — pergunta 2 exige link/material do destino
protocol: pipeline/protocols/diagnostico-briefing.md
inputFile: null                # conversa com o comandante — 8 perguntas do diagnóstico
outputFile: output/fundacao/briefing-calibrado.md
---

# Step 01: Diagnóstico de Briefing [C1]

O Capitão conduz as 8 perguntas de calibragem que definem o que o squad produz, em quais formatos, com quais restrições e para qual destino. Nenhum agente Tier 1 executa antes deste step fechar. Princípio: "Anúncio certo para o destino errado é dinheiro queimado."

## Context Loading

Carregar ANTES de executar:

- `STATE.json` — posição atual (o Capitão lê SEMPRE antes de responder; se já existe campanha em curso, reportar posição em vez de reiniciar diagnóstico)
- `pipeline/pipeline.yaml` — contrato do pipeline (steps, checkpoints, gates, modos)
- `pipeline/protocols/diagnostico-briefing.md` — protocolo completo das 8 perguntas + template do briefing + heurísticas DB-001..DB-005
- `agents/capitao/tasks/diagnostico-briefing.md` — task executável (mensagens verbatim dos 4 pares de perguntas + Passo 5)
- `agents/capitao/knowledge/triage.md` — resumo do diagnóstico + roteamento por tipo de missão
- `agents/capitao/knowledge/checkpoints.md` — condução do C1 (critérios de aprovação, tratamento de revisão)
- `pipeline/protocols/gates.md` — GA-01 verificação A (critério e ação em falha)
- `pipeline/data/benchmarks-ads.yaml` — CPC mediana por plataforma (quando o comandante não informa CPC na pergunta 7)

## Execução

### 1. Abertura + perguntas em pares (máximo 2 por mensagem)

Seguir os 4 pares da task `agents/capitao/tasks/diagnostico-briefing.md`:

| Par | Perguntas | O que liga/desliga no pipeline |
|-----|-----------|--------------------------------|
| 1 | **P1 TIPO DE MISSÃO** (LANÇAR/ITERAR/ESCALAR/DIVERSIFICAR) + **P2 DESTINO DO CLIQUE** (VSL/LP-PDP/ADVERTORIAL/QUIZ/CHECKOUT/WHATSAPP **+ link/material**) | Roteamento da missão; GA-01 verificação A; modo de CTA de TODAS as peças |
| 2 | **P3 AWARENESS + SOFISTICAÇÃO** (1-5 / 1-5) + **P4 PLATAFORMAS** (META/TIKTOK/YOUTUBE) | Famílias de ângulo da Helena; ≥3 hooks/awareness no GA-02; specs de `pipeline/data/formatos-plataforma.yaml`; blocklist do GA-05 por plataforma |
| 3 | **P5 CAPACIDADE DE PRODUÇÃO** (UGC REAL/AVATAR IA/EXPERT GRAVA/LOJA FÍSICA/SÓ IMAGEM/EDIÇÃO) + **P6 INSUMOS EXISTENTES** (RESEARCH PRONTO/VSL PRONTA/CRIATIVOS+MÉTRICAS/DEPOIMENTOS/NENHUM) | Filtra formatos da matriz (UGC/RPL/RTE/VAD/SLS/IMG/CAR); ativa modo `imagem_only`/`video_only`; ativa F6 da Rita (`voice-instillation-lite`); define escopo do recon (import vs 5 frentes completas) |
| 4 | **P7 BUDGET DE TESTE + META** (budget, CPA/CPL alvo, CPC estimado, duração) + **P8 COMPLIANCE** (nicho sensível? histórico de bloqueio?) | Dimensiona a matriz (teto de decisões = cliques ÷ 800); qualquer SIM na P8 → GA-05 em MODO CONSERVADOR |

Regras de condução: toda pergunta com opções fechadas + campo livre; comandante em dúvida → oferecer o default (LANÇAR, awareness 3/3, Meta — DB-003); a Pergunta 2 NUNCA é pulada (DB-002).

### 2. Desvios de rota (tratar ANTES de prosseguir)

- **P1 = ITERAR com métricas de rodada do PRÓPRIO squad** (`STATE.json` com `pipeline.status = WAITING_METRICS`) → encerrar o diagnóstico e redirecionar ao modo `/rodada` (entrada em step-R1). Métricas de campanha externa (rodada FORA do squad) → reclassificar como LANÇAR com insumo P6 = CRIATIVOS ANTIGOS+MÉTRICAS (viram baseline do Dante e alimentam `output/hook-bank.md`). Sem métricas → reclassificar como LANÇAR e continuar.
- **Comandante deu as 8 dimensões na 1ª mensagem** → confirmar em bloco único e ir direto ao passo 3. Exceção inegociável: P2 sem link/material SEMPRE gera pergunta.
- **Resposta incompatível** (ex.: SÓ IMAGEM + pedir reply videos) → avisar a incompatibilidade ANTES de gravar o briefing (DB-004); nunca resolver em silêncio.
- **Budget não banca 30 peças** → avisar que a matriz será reduzida no C2; a régua de 800 cliques por decisão NÃO reduz (DB-005).

### 3. Calcular a economia do teste

```
CLIQUES ESPERADOS = BUDGET ÷ CPC   (sem CPC → mediana da plataforma em pipeline/data/benchmarks-ads.yaml, citada)
TETO DE DECISÕES = CLIQUES ESPERADOS ÷ 800   (em CÉLULAS DE TESTE, não em peças — cada célula agrupa múltiplas peças)
```

### 4. Acionar GA-01 (verificação A)

Conferir: a P2 foi respondida com **link OU material** do destino (URL, roteiro de VSL, arquivo, prints). Reprovado → Capitão pede o link/material e PAUSA — a Rita não inicia o step-02. Registrar a verificação em `STATE.json` → `pipeline.gates_log`.

### 5. Gravar o output

Preencher `output/fundacao/briefing-calibrado.md` com o template do protocolo (8 seções + "Efeitos Ativados no Pipeline"). Informação faltante sem default → marcar `[PLACEHOLDER — o que coletar]`, nunca inventar. Atualizar `STATE.json`: `product`, `campanha{destino, plataformas, formatos_disponiveis, nicho}` (`nicho` = categoria de `pipeline/data/compliance-claims.yaml`: saude / financas_renda / beleza / relacionamento / geral), `modo_conservador` (true se qualquer SIM na P8, senão false — é o campo que a Vera lê no step-09 para ativar CONS-01..10), `pipeline.fase = FUNDACAO`, `pipeline.current_step = step-01-diagnostico-checkpoint`, `pipeline.status = IN_PROGRESS`.

### 6. Conduzir o checkpoint C1

Apresentar o resumo em bloco (box da task, com campanha, missão, destino+CTA, awareness/sofisticação, plataformas, formatos liberados, modo do pipeline, economia calculada e modo do GA-05) e pedir aprovação explícita com 3 opções:

```
1. ✅ APROVAR — Capitão roda o ram-check e dispara a Rita (step-02, recon)
2. 🔄 AJUSTAR — qual dimensão?
3. ❌ RECOMEÇAR — refazer o diagnóstico
```

- **APROVADO** → `STATE.json`: `checkpoints_approved += C1`; ram-check (`agents/capitao/knowledge/ram-check.md`); handoff de 7 campos para a Rita (`agents/capitao/tasks/handoff-entre-agentes.md`).
- **AJUSTAR** → corrigir o campo apontado e reapresentar APENAS o campo alterado + efeitos recalculados.
- **RECOMEÇAR** → refazer o diagnóstico do par 1.
- **Silêncio ou resposta ambígua** → NÃO avança. Pergunta de novo, mais específico.

## Veto Conditions

Rejeitar e não completar o step se QUALQUER uma for verdadeira:

1. Menos de 8 respostas coletadas E defaults não aceitos explicitamente pelo comandante
2. Pergunta 2 sem link/material do destino — GA-01 verificação A reprovada (não existe confirmação implícita de destino)
3. Qualquer dado do briefing inventado pelo Capitão em vez de marcado `[PLACEHOLDER]`
4. C1 não conduzido com as 3 opções e aprovação explícita — avanço no silêncio é proibido
5. Incompatibilidade detectada (DB-004) e não avisada antes de gravar o briefing
6. Rita disparada sem C1 aprovado OU sem ram-check rodado
7. `STATE.json` não atualizado na mesma ação da aprovação

## Quality Criteria

- [ ] 8 perguntas feitas em pares (máximo 2 por mensagem), com opções fechadas + campo livre
- [ ] P2 coletada com link/material — GA-01 verificação A registrada em `pipeline.gates_log`
- [ ] Desvios tratados: ITERAR→`/rodada` (só com `WAITING_METRICS`; métricas externas → LANÇAR com P6 = CRIATIVOS ANTIGOS+MÉTRICAS); bloco único quando tudo veio na 1ª mensagem; incompatibilidades avisadas
- [ ] Economia do teste calculada e mostrada (cliques esperados + teto de decisões em células de teste; CPC sem fonte → mediana citada)
- [ ] `output/fundacao/briefing-calibrado.md` gravado com TODAS as seções do template do protocolo
- [ ] Modo do pipeline definido conforme P5 (`default` / `imagem_only` / `video_only`)
- [ ] Modo do GA-05 definido conforme P8 (PADRÃO / CONSERVADOR)
- [ ] Lacunas marcadas com `[PLACEHOLDER]`, nunca inventadas
- [ ] C1 conduzido com resumo em bloco + 3 opções + aprovação explícita
- [ ] `STATE.json` atualizado (product, campanha — incluindo `nicho` —, `modo_conservador`, fase, step, status, `checkpoints_approved += C1`)
- [ ] Voz do Capitão preservada (3ª pessoa, "comandante", frases-bordão)
