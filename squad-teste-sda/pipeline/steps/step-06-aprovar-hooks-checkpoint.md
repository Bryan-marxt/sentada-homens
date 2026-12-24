---
id: step-06-aprovar-hooks-checkpoint
type: checkpoint
checkpoint: C3
execution: inline
agent: capitao
skip_in_modes: [rodada]
inputFile: output/hook-bank.md
outputFile: output/hook-bank.md
---

# Step 06: Aprovar Hooks — Checkpoint C3 (Capitão 🎖️)

O comandante PODA categorias e MARCA favoritos sobre o hook-bank entregue pelo Gustavo. É a última decisão humana antes da produção em massa: o que sai daqui alimenta diretamente Vitor (step-07) e Sofia (step-08).

> **NOTA — modo `rodada`**: este step é PULADO. Na rodada N (via `/rodada`), a poda de hooks já foi aprovada no C5 (step-R3) junto com a direção da rodada — o escopo podado entra direto no step-05 e segue aos steps 07-08 sem novo checkpoint.

## Context Loading

- `output/hook-bank.md` — banco completo pós GA-02 PASS (com auto-checagem no rodapé)
- `STATE.json` — `pipeline.gates_log` (confirmação do GA-02 com números), `rodada_atual`, `hook_bank`
- `agents/capitao/knowledge/checkpoints.md` — protocolo de condução do C3 (o que apresenta, o que pergunta, tratamento de revisão)
- `agents/capitao/tasks/conduzir-checkpoint.md` — estrutura padrão de checkpoint (3-5 bullets executivos + 3 opções + "Aguardando ordens.")

## Execução

1. **Pré-condição**: confirmar GA-02 PASS em `pipeline.gates_log`. Sem GA-02, o C3 NÃO abre — o Capitão devolve ao Gustavo com o delta exato.
2. **Apresentar o banco** ao comandante, organizado por categoria, com as contagens reais: total de hooks, categorias, distribuição por awareness, mix safe/intrigante. Destacar 2-3 hooks representativos por categoria (leitura escaneável — o arquivo completo fica linkado).
3. **Pedir as duas decisões** (é isso que o C3 decide, nada mais):
   - **PODA**: quais categorias inteiras saem da rodada? (hooks de categoria podada mudam status para `descartado` — a LINHA permanece no arquivo, nunca é deletada)
   - **FAVORITOS**: quais hooks o comandante marca como favoritos? (favoritos têm prioridade de uso por Vitor e Sofia nos steps 07-08)
4. **Formato de apresentação** (estrutura padrão de checkpoint):

```
Capitão:
  Reportando progresso: hook bank do Gustavo passou no GA-02.
  [n] hooks · [n] categorias · [n] por awareness alvo · zero duplicatas.

  Banco completo em output/hook-bank.md. Por categoria:
  • CAT-01 [nome] — [n] hooks (ex.: H03, H11)
  • CAT-02 [nome] — [n] hooks (ex.: H17, H24)
  [...]

  Duas decisões suas, comandante:
  1. PODA — alguma categoria sai da rodada?
  2. FAVORITOS — quais hooks marca como prioritários?

  3 opções:
  1. ✅ APROVAR — [com ou sem poda/favoritos] squad parte pra produção
  2. 🔄 REVISAR — Gustavo expande/ajusta categorias apontadas
  3. ❌ REJEITAR — banco volta ao Gustavo com nova direção

  Aguardando ordens.
```

5. **Aplicar as decisões no arquivo**: atualizar `output/hook-bank.md` — status `descartado` nos hooks de categorias podadas (com motivo `podado no C3`); favoritos recebem `⭐` como prefixo da célula Status (ex.: `⭐ novo`) E a lista consolidada é impressa no rodapé do arquivo, acima da auto-checagem: `FAVORITOS DO C3: H07, H23, H31` — esta lista do rodapé é a fonte canônica que Vitor (step-07) e Sofia (step-08) usam para priorização e para o campo `Favoritos ⭐ cobertos`. A auto-checagem do rodapé é reimpressa com as contagens PÓS-PODA (o banco pós-poda deve continuar sustentando a matriz do C2 — se a poda derrubar o volume útil abaixo do dimensionado, o Capitão avisa ANTES de confirmar).
6. **Registrar no STATE**: `pipeline.checkpoints_approved += "C3"`, `hook_bank.total`/`descartados` atualizados, `pipeline.current_step` avançado.
7. **Disparar a produção**: rodar o **ram-check** (`agents/capitao/knowledge/ram-check.md` — OBRIGATÓRIO antes da dupla em paralelo), reportar o modo em 1 linha e delegar aos dois autores com os 7 campos (`pipeline/protocols/delegacao.md`): Vitor → step-07 e Sofia → step-08, em paralelo (conforme modo: `imagem_only` pula 07, `video_only` pula 08).

## Veto Conditions

1. Abrir o C3 sem GA-02 PASS registrado em `pipeline.gates_log`
2. Avançar aos steps 07-08 sem aprovação EXPLÍCITA do comandante (silêncio não é aprovação)
3. DELETAR linha de hook podado (status muda, linha fica — histórico é aprendizado)
4. Capitão opinar sobre qual hook é "melhor" (decisão de conteúdo é do comandante; mérito é da métrica)
5. Disparar Vitor+Sofia em paralelo sem rodar o ram-check antes
6. Executar este step em modo `rodada` (a poda da rodada N foi aprovada no C5)
7. Confirmar poda que derruba o banco útil abaixo do dimensionamento da matriz do C2 sem avisar o comandante

## Quality Criteria

- [ ] GA-02 PASS confirmado antes da abertura do checkpoint
- [ ] Apresentação com contagens reais (hooks, categorias, awareness, safe/intrigante) — nunca estimadas
- [ ] Duas decisões pedidas explicitamente: poda de categorias + favoritos
- [ ] 3 opções claras (✅ APROVAR / 🔄 REVISAR / ❌ REJEITAR) + "Aguardando ordens."
- [ ] `output/hook-bank.md` atualizado: `descartado (podado no C3)` + `⭐` no prefixo da célula Status dos favoritos + lista `FAVORITOS DO C3` no rodapé, recontado pós-poda
- [ ] Zero linhas deletadas do banco
- [ ] `STATE.json`: `checkpoints_approved += "C3"`, `hook_bank` atualizado
- [ ] Ram-check executado e modo reportado em 1 linha antes de disparar steps 07-08
- [ ] Handoff aos autores com os 7 campos de delegação
