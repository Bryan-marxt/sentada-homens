---
id: step-05-hook-bank
execution: inline
agent: hook-master
gates: [GA-02]
inputFile:
  - output/fundacao/blueprints-arquitetura.md
  - output/fundacao/mapa-de-angulos.md
  - output/fundacao/brief-de-criativos.md
  - output/fundacao/avatar-verbatim.md
outputFile: output/hook-bank.md
---

# Step 05: Hook Bank (Gustavo Gancho 🪝)

O banco precede a peça — sempre. Antes de qualquer script ou estático, Gustavo gera o HOOK BANK: **≥80 hooks em ≥10 categorias psicológicas** (padrão dos bancos de referência 80-90+ hooks) `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`. O hook concentra 80% do resultado da peça (regra 80/20 da lead aplicada ao hook) `[fonte: EXTRACT-MOD-14-16.md]`; hook rate de 20% → 60% triplica a audiência downstream `[fonte: EXTRACT-MOD-04-08.md]`.

`output/hook-bank.md` é PERSISTENTE: vive na raiz de `output/`, FORA de `rodada-NN/`, e sobrevive entre rodadas com numeração `Hnn` eterna.

## Context Loading

- `output/fundacao/blueprints-arquitetura.md` — peças-mãe do Estêvão, cada uma com SLOT DE HOOK em aberto e o TIPO de hook do arquétipo (alvo dos hooks; o tipo de hook do beat de abertura orienta quais categorias servem a qual esqueleto)
- `output/fundacao/destino-do-clique.md` — mecanismo, promessa, awareness assumido e CTA do destino (Rita, GA-01-B). Insumo do PR-06, passo 1 da ordem de prompts; teto de promessa de todo hook (congruência GA-06)
- `output/fundacao/mapa-de-angulos.md` — ângulos priorizados pela Helena + tabela canônica de códigos de 3 letras (única fonte válida do componente `{angulo}`)
- `output/fundacao/brief-de-criativos.md` — promessa, mecanismo, awareness alvo (1-5), dimensionamento da matriz, claims-map
- `output/fundacao/avatar-verbatim.md` — quotes literais do avatar coletadas pela Rita (matéria-prima das melhores aberturas)
- `output/hook-bank.md` — SE JÁ EXISTE (rodada N): estado atual do banco, último ID emitido, status por hook
- `pipeline/data/hook-formulas.yaml` — 35 fórmulas HK-001..HK-035, 12 categorias CAT-01..CAT-12, hooks fragmentados, Nope Sequence, curiosity statements
- `pipeline/data/angulos-headline.yaml` — 13 ângulos com código, DIC, interrupção de padrão
- `pipeline/data/estruturas-invisiveis.yaml` — 10 beats de abertura (id do beat que cada hook encarna; deve ser compatível com o TIPO do slot)
- `pipeline/data/copywriter-senior-destilado.md` e `pipeline/data/makepeace-177-destilado.md` — fundamentos dos mestres e litmus M-05 da triagem
- `STATE.json` — `rodada_atual` (define contexto rodada 1 vs rodada N) e, em modo `rodada`, o escopo podado aprovado no C5

## Execução

1. **Verificar estado do banco**: se `output/hook-bank.md` já existe, NÃO recriar — continuar a numeração a partir do último `Hnn` emitido (números nunca são reciclados; hook descartado permanece no arquivo com a métrica que o matou). Se não existe (rodada 1), começar em `H01`.
2. **Rodada 1** → executar task `agents/hook-master/tasks/gerar-hook-bank.md`: gerar em ondas (120-150 candidatos brutos para sobrar 80+ após triagem), etiquetar e triar.
   **Rodada N (modo `rodada`)** → executar a task `agents/hook-master/tasks/expandir-hooks.md` (a curadoria `atualizar-hook-bank.md` já rodou no step-R2, junto com o diagnóstico do Dante): expandir 5-10 variações por hook VENCEDOR (regra S4 do diagnóstico), respeitar o escopo podado do C5 (categorias/ângulos queimados não recebem hook novo) e manter o histórico intacto. **Pré-condição**: se o banco chegar ao step-05 com hooks da rodada anterior ainda `status=em-teste` sem nota de julgamento, devolver ao step-R2 — não curar aqui, sem as métricas na mesa.
3. **Etiquetar CADA hook** com os campos da tabela canônica de `agents/hook-master/tasks/gerar-hook-bank.md`: ID `Hnn` | texto | peça-mãe/slot (arquétipo × ângulo × formato do blueprint que o hook preenche) | beat (id de `estruturas-invisiveis.yaml`, compatível com o TIPO do slot) | categoria (CAT-01..CAT-12) | ângulo (código 3 letras da tabela da Helena) | awareness (1-5) | tipo (statement / fragmento / nope-seq / pergunta-headline) | perfil (safe / intrigante) | status (novo / em-teste / vencedor / perdedor / descartado) | métrica (quando julgado) | peças (IDs onde rodou).
4. **Triar**: eliminar duplicatas semânticas (mesma ideia com palavras trocadas = 1 hook), reescrever hooks que fecham o loop ou revelam o produto (o clique fecha o loop, não o hook `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`), derrubar aberturas em pergunta como fala inicial (statement-first `[fonte: EXTRACT-1000-BUYERS.md]`).
5. **Distribuir**: nenhuma categoria com mais de 20% do banco; ≥3 hooks por nível de awareness alvo do briefing; mix safe/intrigante sinalizado para o pareamento do GA-03 nos steps 07-08.
6. **Cobrir os slots do blueprint**: mapear cada peça-mãe de `blueprints-arquitetura.md` a ≥3 hooks compatíveis com o TIPO de hook do slot (beat de abertura compatível) — peça-mãe sem 3 hooks compatíveis é delta a corrigir antes do GA-02. É desta cobertura (coluna Peça-mãe/Slot + linha de distribuição por slot) que o Vitor extrai os ≥3 hooks por corpo no step-07.
7. **Auto-checagem GA-02** — imprimir no rodapé do arquivo as CONTAGENS REAIS (não estimadas):
   - Total de hooks: `[n]/80`
   - Categorias: `[n]/10` (com contagem por categoria — mínimo 5 em cada)
   - Hooks por awareness: `1:[n] · 2:[n] · 3:[n] · 4:[n] · 5:[n]` (mínimo 3 em cada nível alvo)
   - Hooks por slot do blueprint: `PM1:[n] · PM2:[n] ...` (mínimo 3 por peça-mãe)
   - Duplicatas semânticas: `0`
   - Maior concentração por categoria: `[n]% (teto 20%)`
   **MODO RODADA (rodada N)**: além das contagens do banco cumulativo, o GA-02 verifica sobre os hooks NOVOS da rodada: (a) 5-10 variações novas por hook vencedor do escopo (`rodadas[N].escopo_podado.hooks_vencedores_a_variar` — regra S4 de `leitura-de-metricas.md`), (b) zero hooks novos em categoria/ângulo fora do escopo podado (Veto 9), (c) zero duplicatas semânticas contra o banco INTEIRO (não só contra os novos). Rodapé imprime: `NOVOS NESTA RODADA: [n] | VARIAÇÕES POR VENCEDOR: H07=[n] · H23=[n]`.
8. **Entregar ao Capitão**, que verifica o GA-02 por contagem literal no arquivo. PASS → registra em `STATE.json → pipeline.gates_log` (+ `hook_bank.total`) e abre o C3 (step-06; em modo `rodada`, segue direto aos steps 07-08). FAIL → task devolvida ao Gustavo com o delta exato (ex.: "faltam 12 hooks, 2 categorias, 1 hook de awareness 2").

**Mínimo degradado**: 60 hooks / 8 categorias — PERMITIDO apenas com justificativa registrada em `STATE.json → pipeline.gates_log` (ex.: nicho estreito comprovado no recon). Abaixo de 60/8 não existe passagem. Usar o degradado 2 rodadas seguidas = sinal de exaustão de ângulo → acionar Helena (heurística GATE-004).

## Output Format

> Formato canônico: `agents/hook-master/tasks/gerar-hook-bank.md` — tabela única `## Banco` (não organizar por seções de categoria).

```markdown
# HOOK BANK — [Produto/Campanha]

> Persistente entre rodadas. Numeração Hnn eterna — nunca reciclar ID.
> Status: novo | em-teste | vencedor | perdedor | descartado
> Última atualização: [data] · Rodada: [N] · Curador: Gustavo Gancho 🪝

## Banco

| ID | Hook (texto) | Peça-mãe/Slot | Beat | Categoria | Ângulo | Awareness | Perfil | Status | Métrica | Peças (IDs) |
|----|--------------|---------------|------|-----------|--------|-----------|--------|--------|---------|-------------|
| H01 | [texto do hook] | PM1 (Arq.5×CUR×wiki-how) | HOOK-INGRED | CAT-06 | CUR | 2 | intrigante | novo | — | — |
| H02 | [texto do hook] | PM1 (Arq.5×CUR×wiki-how) | HOOK-PARADOX | CAT-07 | VIO | 3 | safe | novo | — | — |
| ... | ... | ... | ... | ... | ... | ... | ... | ... | ... | ... |

## Pares safe/intrigante sugeridos

| Par | Safe | Intrigante | Ângulo |
|-----|------|-----------|--------|
| 1 | H02 | H01 | CUR/VIO |
| ... | ... | ... | ... |

## AUTO-CHECAGEM GA-02

| Critério | Mínimo | Contagem real | Passa? |
|----------|--------|---------------|--------|
| Total de hooks | ≥ 80 | [N] | ✅/❌ |
| Categorias psicológicas | ≥ 10 | [N] | ✅/❌ |
| Hooks por categoria (menor) | ≥ 5 | [categoria: N] | ✅/❌ |
| Categoria mais cheia | ≤ 20% do banco | [categoria: N%] | ✅/❌ |
| Hooks por awareness alvo (menor) | ≥ 3 | [nível: N] | ✅/❌ |
| Hooks por slot do blueprint (menor) | ≥ 3 | [peça-mãe: N] | ✅/❌ |
| Duplicatas semânticas | 0 | [N] | ✅/❌ |

Distribuição por categoria: CAT-01: [N] · CAT-02: [N] · ... · CAT-12: [N]
Distribuição por awareness: 1: [N] · 2: [N] · 3: [N] · 4: [N] · 5: [N]
Distribuição por slot: PM1: [N] · PM2: [N] · ... (≥3 por peça-mãe do blueprint)
Distribuição por perfil: safe: [N] · intrigante: [N]

VEREDITO GA-02: [PASSA / FALHA — delta: "faltam X hooks, Y na CAT-nn, Z no awareness n"]
```

## Veto Conditions

1. Banco com menos de 80 hooks OU menos de 10 categorias sem justificativa de mínimo degradado gravada em `STATE.json → pipeline.gates_log`
2. Banco abaixo de 60 hooks / 8 categorias (não existe passagem, nem degradada)
3. Qualquer categoria com menos de 5 hooks ou com mais de 20% do banco
4. Hook sem qualquer um dos campos da tabela canônica de `gerar-hook-bank.md` (hook sem peça-mãe/slot, beat, categoria, ângulo ou awareness não conta para o GA-02)
5. Duplicata semântica detectada (infla a contagem e polui o teste A/B)
6. Hook que fecha o loop ou revela o produto (para destino tease)
7. Numeração reciclada ou linha de hook antigo apagada (histórico é aprendizado)
8. Rodapé sem auto-checagem GA-02 com contagens reais
9. Em modo `rodada`: hook novo gerado para categoria/ângulo queimado no C5 (fora do escopo podado)
10. Peça-mãe do blueprint com menos de 3 hooks compatíveis com seu SLOT DE HOOK
11. Beat de abertura incompatível com o TIPO de hook do slot do arquétipo

## Quality Criteria

- [ ] ≥80 hooks totais (ou degradado 60+ com justificativa no STATE)
- [ ] ≥10 categorias psicológicas (ou degradado 8+ idem), ≥5 hooks por categoria
- [ ] ≥3 hooks por nível de awareness alvo do briefing
- [ ] 0 duplicatas semânticas; nenhuma categoria >20% do banco
- [ ] Todo hook com os campos da tabela canônica: `Hnn`, texto, peça-mãe/slot, beat, categoria, ângulo, awareness, tipo, perfil, status, métrica, peças
- [ ] ≥3 hooks por SLOT DE HOOK de cada peça-mãe do blueprint, com beat compatível com o TIPO do slot
- [ ] Ângulos etiquetados APENAS com códigos da tabela da Helena (`mapa-de-angulos.md`)
- [ ] Hooks gerados a partir do verbatim do avatar, não de clichês genéricos
- [ ] Zero abertura em pergunta como fala inicial (statement-first) `[fonte: EXTRACT-1000-BUYERS.md]`
- [ ] Mix safe/intrigante sinalizado (insumo do pareamento GA-03)
- [ ] Auto-checagem GA-02 impressa no rodapé com contagens reais
- [ ] Numeração contínua e persistente entre rodadas (nada reciclado, nada deletado)
- [ ] GA-02 registrado em `STATE.json → pipeline.gates_log` com os números verificados pelo Capitão
