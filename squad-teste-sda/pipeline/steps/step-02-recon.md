---
execution: subagent
agent: recon
gates: [GA-01]                 # verificação B — destino-do-clique.md com os 5 campos obrigatórios
inputFile: output/fundacao/briefing-calibrado.md
outputFile:
  - output/fundacao/recon-criativos.md
  - output/fundacao/avatar-verbatim.md
  - output/fundacao/destino-do-clique.md
# Output condicional (não listado no contrato porque depende da pergunta 5 do briefing):
#   output/fundacao/voz-do-expert.md — F6, só quando expert/UGC real grava (voice-instillation-lite)
---

# Step 02: Recon — 5 Frentes + F6 Condicional

Rita Radar varre o terreno antes de qualquer tiro: concorrentes, avatar em linguagem literal, objeções, awareness/sofisticação e — o mais crítico — o destino do clique (LIDO, não descrito de ouvido). Feito 1x por campanha, este recon alimenta TODAS as rodadas. "The game is won in research."

## Context Loading

### Rita carrega (em runtime):

- `output/fundacao/briefing-calibrado.md` — perguntas 2, 3, 5, 6 e 8 calibram as frentes
- `agents/recon/knowledge/frameworks.md` — frameworks de research, Awareness Schwartz, metodologias, templates
- `agents/recon/knowledge/prompts.md` — 9 prompts verbatim prontos (Deep Research, Quad Prompt, Social Mining, etc.)
- `agents/recon/knowledge/examples.md` — heurísticas com números, benchmarks de distribuição de awareness, cases de calibragem
- Tasks: `agents/recon/tasks/recon-criativos.md` (F2), `agents/recon/tasks/avatar-verbatim.md` (F1+F4), `agents/recon/tasks/coletar-objecoes.md` (F3), `agents/recon/tasks/caracterizar-destino.md` (F5)
- `pipeline/data/objections-playbook.yaml` — grade de categorias para classificar a F3
- `pipeline/data/benchmarks-ads.yaml` — APENAS grupos `cpa_por_awareness`, `duracao_por_formato` e `retencao_video.janelas_criticas`: consultar ao fechar o SO WHAT da F4 (awareness → duração/educação/custo esperado) e da F2 (formato dominante vs benchmarks de duração)
- `pipeline/protocols/voice-instillation-lite.md` — condição de ativação e método da F6
- Material de research pronto indicado na pergunta 6 (quando existir — importar e adaptar)

### Capitão carrega (antes de disparar a Rita):

- `agents/capitao/knowledge/ram-check.md` — Auto-Adapter de RAM (OBRIGATÓRIO)
- `pipeline/protocols/delegacao.md` + `agents/capitao/tasks/handoff-entre-agentes.md` — handoff de 7 campos
- `pipeline/protocols/gates.md` — GA-01 (verificações A e B)

## Execução

### Pre-Step: RAM Auto-Adapter (OBRIGATÓRIO antes de disparar a Rita)

O Capitão DEVE executar o ram-check (`agents/capitao/knowledge/ram-check.md`) — Rita roda até 5 frentes paralelas de recon, cada uma um subagent com web_search/web_fetch:

```
1. Capitão roda Bash: vm_stat | awk ... → calcula RAM livre em MB
2. Capitão decide o modo:
   - ≥ 8000 MB      → 🚀 TURBO    (5 frentes paralelas)
   - 4000-7999 MB   → ⚡ REDUZIDO (5 frentes em 2 ondas: 3+2)
   - 2000-3999 MB   → 🛡️ SAFE     (4 frentes em 2 ondas de 2; F4 sintetizada)
   - < 2000 MB      → 🐌 LINEAR   (3 frentes prioritárias, 1 a 1; F2 e F4 sintetizadas)
3. Capitão reporta 1 linha ao comandante:
   "🎖️ Capitão: RAM livre X.X GB → modo [MODO] (N frentes, ~T min). Disparando Rita."
4. Capitão NÃO pede aprovação (auto-silencioso) e loga o modo em STATE.json → pipeline.ram_check
5. Capitão passa o modo à Rita como parâmetro do handoff (7 campos)
```

**Override do comandante**: `/run turbo --force` → pula ram-check, força 5 frentes (avisa risco); `/run safe` → força SAFE; `/run linear` → força LINEAR.

**Ondas por modo** (mapeamento completo no ram-check.md):
- ⚡ REDUZIDO — Onda 1: Destino do Clique + Avatar Verbatim + Mineração de Comentários; Onda 2: Ad Libraries + Awareness & Sofisticação
- 🛡️ SAFE — Onda 1: Destino do Clique + Avatar Verbatim; Onda 2: Mineração de Comentários + Ad Libraries (F4 sintetizada das outras)
- 🐌 LINEAR — prioridade: F5 Destino (GA-01, inegociável) → F1 Avatar → F3 Comentários (F2 e F4 sintetizadas a partir das 3 + briefing)

**Definição de frente SINTETIZADA (modos SAFE/LINEAR):** F2 sintetizada = executar SOMENTE o fallback nível 3 da task `recon-criativos` (proxy por web_search), com TODO dado rotulado [estimado], datas marcadas não-verificadas, mínimo reduzido para 3 concorrentes — e aviso obrigatório ao Capitão de que a saturação está parcial, com revalidação antes do step-03 (já previsto na task). F4 sintetizada = distribuição derivada dos sinais coletados em F1/F3 + benchmarks de `examples.md`, com TODA a distribuição rotulada INFERÊNCIA. Frente sintetizada declarada como tal no output NÃO aciona o veto 3 — o veto pune omissão silenciosa, não limitação declarada.

**Entre ondas** (REDUZIDO/SAFE): Capitão refaz o ram-check. RAM livre < 1500 MB → aborta a próxima onda e completa em LINEAR.

### Processo (executado pela Rita no modo definido pelo Capitão)

0. **Validar GA-01 verificação A**: `output/fundacao/briefing-calibrado.md` existe, C1 aprovado e a seção 2 contém link/material do destino. Sem isso, Rita NÃO inicia — devolve ao Capitão.

1. **F5 — Destino do Clique** (task `caracterizar-destino.md` — prioridade MÁXIMA, NUNCA cortada): LER a peça real (web_fetch da URL / transcrição da VSL / scripts fornecidos) e caracterizar os 5 campos do GA-01 — (1) URL/material, (2) mecanismo com citação literal, (3) promessa central com citação literal, (4) awareness assumido 1-5 justificado, (5) CTA tease vs direto com texto literal. Catalogar ≥5 claims com localização (referência da Vera no GA-05) + notas de congruência. **Destino inacessível → PARAR a frente, declarar ao Capitão e aguardar material — NUNCA preencher por inferência.**

2. **F1 — Avatar & Verbatim** (task `avatar-verbatim.md`): minerar quotes LITERAIS (gíria e erro de digitação preservados, fonte + data em cada uma) em ≥3 plataformas distintas. ≥10 dores com quote, ≥5 desejos profundos, ≥10 linhas emocionais de 6-12 palavras (formato que o Gustavo consome direto), vilões e momento de crise.

3. **F2 — Espionagem de Criativos** (task `recon-criativos.md`): Biblioteca de Anúncios Meta + TikTok Creative Center; 3-7 concorrentes; por criativo: formato, **data de início (tempo no ar = proxy de vencedor)**, hook/headline transcrito literal, ângulo aparente, destino. Classificar 🔥 30+ dias / ⚡ 7-30 / 🆕 <7. Mapear gaps (rotulados INFERÊNCIA).

4. **F3 — Comentários & Objeções** (task `coletar-objecoes.md`): minerar comentários de ads/vídeos do nicho; classificar pela grade de `pipeline/data/objections-playbook.yaml`; rankear top 10-15 objeções com quote representativa, tipo, frequência (ALTA/MÉDIA/BAIXA) e fonte — matéria-prima direta dos reply videos do Vitor. Embutir como seção 4 de `recon-criativos.md`.

5. **F4 — Awareness & Sofisticação** (seção final de `avatar-verbatim.md`): diagnóstico Schwartz 1-5 nos dois eixos com distribuição % estimada e justificativa — CONFIRMA ou CORRIGE a estimativa da pergunta 3 do briefing, com evidência.

6. **F6 — Voz do Expert (CONDICIONAL)**: SÓ quando a pergunta 5 do briefing indica que pessoa REAL grava (expert e/ou UGC creator). Aplicar `pipeline/protocols/voice-instillation-lite.md` (4 dimensões: vocabulário, ritmo, bordões, jeito de contar história) → `output/fundacao/voz-do-expert.md` (1 por pessoa que grava). Quando NÃO aplicável (avatar IA / só imagem): NENHUM arquivo é criado; registrar em `STATE.json` → `pipeline.gates_log += {gate: "voice-instillation-lite", resultado: "N/A", motivo: "[motivo]", timestamp}` (mesmo formato dos gates em `pipeline/protocols/gates.md`).

7. **Import de research pronto** (pergunta 6 = RESEARCH PRONTO): ler o material, mapear cobertura contra F1-F5, importar com nota `[importado: <origem>, validado em <data>]` após spot-check de 3-5 verbatims, e executar SÓ as lacunas. F5 NUNCA é importada — o destino é lido de novo sempre (página muda sem avisar); F2 refeita se o dado tiver >60 dias.

8. **Consolidar e fechar**: cada frente com "SO WHAT?" (implicação prática para o lote), toda afirmação rotulada FATO ou INFERÊNCIA com fonte, registro de coleta (plataformas, volume, data). Gravar os 3 outputs (+ F6 condicional).

9. **Registrar GA-01 verificação B**: `destino-do-clique.md` completo com os 5 campos → registro em `STATE.json` → `pipeline.gates_log` com números e timestamp. Reprovado → Capitão devolve a task `caracterizar-destino` à Rita com a lista dos campos ausentes; Helena NÃO inicia o step-03.

10. **Limpeza pós-execução** (Capitão): após a Rita consolidar os outputs, marcar os subagents como finalizados e descartar contexto antes do handoff para a Helena.

## Veto Conditions

Rejeitar e refazer se QUALQUER uma for verdadeira:

1. Rita disparada sem C1 aprovado, sem GA-01 verificação A ou sem ram-check (salvo override explícito do comandante)
2. `destino-do-clique.md` com qualquer um dos 5 campos vazio, com "N/A" silencioso, ou preenchido por inferência/"de ouvido" em vez de leitura da peça real
3. Menos de 10 dores com quote verbatim OU menos de 10 objeções mineradas OU menos de 3 concorrentes com data de início — sem declaração explícita de esgotamento das fontes
4. Verbatims traduzidos para "marketês", sem fonte, ou sem data de coleta
5. Afirmações sem rótulo FATO/INFERÊNCIA — interpretação apresentada como dado verificado
6. Research importado sem spot-check ou F5 importada em vez de relida
7. F6 nem executada nem registrada como "N/A" no `STATE.json` (a condição da pergunta 5 foi ignorada)
8. Dado inventado para "completar" uma frente — "dado não encontrado" declarado é aceitável; dado inventado, nunca

## Quality Criteria

- [ ] `destino-do-clique.md` com os 5 campos do GA-01 (URL/material, mecanismo, promessa, awareness assumido, CTA tease vs direto) — citações literais, não paráfrase
- [ ] ≥5 claims do destino catalogados com localização (ou declaração "a página contém menos de 5 claims")
- [ ] ≥10 dores com quote verbatim + fonte | ≥5 desejos profundos com evidência | ≥10 linhas emocionais de 6-12 palavras
- [ ] ≥10 objeções rankeadas (quote literal, tipo da grade, frequência, fonte) — top 10-15 prontas para reply videos
- [ ] ≥3 concorrentes com criativos catalogados E data de início (tempo no ar classificado 🔥/⚡/🆕)
- [ ] Awareness (1-5) com distribuição % e justificativa | Sofisticação (1-5) com justificativa
- [ ] Momento de crise e inimigo/vilão do avatar identificados
- [ ] Toda afirmação rotulada FATO ou INFERÊNCIA, com fonte; cada frente fecha com "SO WHAT?"
- [ ] F6 executada (1 `voz-do-expert.md` por pessoa que grava) OU registrada "N/A" em `STATE.json`
- [ ] Frentes importadas vs pesquisadas do zero declaradas no relatório (quando houve import)
- [ ] GA-01 verificação B registrada em `STATE.json` → `pipeline.gates_log` com timestamp
- [ ] Ram-check logado em `STATE.json` → `pipeline.ram_check`; contexto dos subagents descartado após consolidação
