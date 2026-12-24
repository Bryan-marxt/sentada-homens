---
id: step-R1-importar-metricas
phase: ITERACAO
agent: test-strategist
execution: inline
gates: [GA-08]
protocol: pipeline/protocols/leitura-de-metricas.md
inputFile: null   # métricas coladas pelo comandante via /rodada (template manual ou CSV do gerenciador)
outputFile: output/rodada-NN/metricas-importadas.md
---

# Step R1: Importar Métricas (gate GA-08)

Porta de entrada do modo `/rodada`. Dante Dados 🎯 recebe as métricas coladas pelo comandante, faz o parse por ID e verifica o GA-08 — a régua que separa diagnóstico de astrologia. Sem amostra mínima, a resposta é uma só: **"dados insuficientes — aguardar"**, com o delta exato do que falta.

## Context Loading

- `STATE.json` — pré-condição de entrada: `pipeline.status = WAITING_METRICS` (gravado no step-12). Também fornece `rodada_atual` (resolve `rodada-NN`) e `rodadas[N].outputs_dir`
- Métricas brutas coladas pelo comandante no `/rodada` — Formato 1 (template manual, 1 linha por peça) ou Formato 2 (CSV do gerenciador Meta/TikTok)
- `pipeline/protocols/leitura-de-metricas.md` — protocolo-mãe: colunas do template, mapeamento de CSV por plataforma, regras de parse e agregação
- `output/rodada-NN/plano-de-lancamento.md` — spend mínimo referenciado no GA-08 + meta de CPA/CPL da rodada
- `output/rodada-NN/matriz-de-teste.md` — lista de IDs esperados (toda peça lançada tem linha na matriz; ID ausente nas métricas vira pendência de dado)
- `pipeline/protocols/nomenclatura.md` — validação do padrão `R{rodada}-{angulo}-{formato}-{hook}` (regra NOM-003: o nome do anúncio COMEÇA com o ID)
- `pipeline/protocols/gates.md` — critério completo do GA-08 e procedimento de bloqueio

## Execução

### Fase 1 — Verificar estado de entrada
1. Ler `STATE.json`. Se `pipeline.status ≠ WAITING_METRICS`, PARAR: o Capitão informa ao comandante que não há rodada aguardando métricas (nada foi lançado, ou a rodada corrente ainda está em produção).
2. Confirmar que as métricas foram fornecidas. Se o comandante chamou `/rodada` sem colar nada, o Capitão devolve o template de coleta do protocolo (`pipeline/protocols/leitura-de-metricas.md`, Formato 1) e o mapeamento de CSV (Formato 2) — e o pipeline permanece em `WAITING_METRICS`.

### Fase 2 — Identificar formato e fazer o parse (Dante)
3. **Detectar o formato**: tabela markdown com as colunas do template = Formato 1; bloco de código com header de export = Formato 2 (identificar plataforma pelas colunas: `Amount spent` = Meta, `Cost` = TikTok) e aplicar o mapeamento de colunas do protocolo.
4. **Casar `Ad name` → ID** (NOM-003: o nome começa com o ID). Validar cada ID contra o padrão de `pipeline/protocols/nomenclatura.md`.
5. **Aplicar as regras de parse do protocolo**:
   - Linha sem ID válido → seção **"Fora de Nomenclatura"** — NUNCA entra no diagnóstico nem na mediana do lote (MET-005)
   - Mesmo ID em múltiplas campanhas/ad sets → **AGREGAR por ID**: soma de spend/cliques/conversões; médias ponderadas por impressão para CTR/hook rate/watch time; frequência = máxima observada
   - Campo vazio = "sem dado" ≠ zero (zero = zero conversões); vazios listados em "Pendências de Dado"
   - Estáticas (`IMG`/`CAR`) marcam `—` em hook rate e watch time — não é dado faltante
6. **Reconciliar com a matriz**: IDs presentes na `matriz-de-teste.md` mas ausentes nas métricas → "Pendências de Dado" (peça não subiu? nome errado no gerenciador?). IDs nas métricas mas fora da matriz → "Fora de Nomenclatura", com nota.

### Passo 2.5 — Sanity check aritmético (ANTES do GA-08)

Métricas coladas à mão erram — e um dígito trocado inverte um KILL/SCALE com selo de rigor. Antes de qualquer gate, Dante recomputa as métricas derivadas a partir dos valores brutos e confronta com o que foi informado:

1. **Recomputar por peça** (só onde os valores brutos existem — vazio ≠ zero, MET-002):
   - CTR recomputado = cliques ÷ impressões × 100
   - CPC recomputado = spend ÷ cliques
   - CPA/CPL recomputado = spend ÷ conversões
2. **Comparar com o valor informado**: divergência > 20% entre o recomputado e o informado → **FLAG** (listar peça, métrica, valor informado, valor recomputado).
3. **Verificar plausibilidade dos brutos**, independente de divergência:
   - CTR > 15% → implausível para tráfego pago frio → FLAG
   - CPC < R$ 0,05 → FLAG
   - Conversões > cliques → impossível → FLAG
   - Spend = 0 com cliques > 0 → FLAG
4. **SE houver qualquer FLAG**: PARAR ANTES do GA-08. O Capitão apresenta ao comandante a tabela de flags (peça | métrica | informado | recomputado/motivo) e pergunta: "esses números estão corretos no gerenciador, ou houve erro ao colar?". O pipeline permanece em `WAITING_METRICS` até a resposta.
   - Comandante **corrige** → refazer o parse (Fase 2) com os valores corrigidos e repetir este passo.
   - Comandante **confirma** que o número é real → a métrica segue no diagnóstico com a nota `[métrica confirmada pelo comandante]` ao lado do valor, na tabela "Por Peça" do output.
5. **SE zero flags**: registrar 1 linha ("sanity check aritmético: OK — [n] peças verificadas") e seguir ao GA-08.

### Fase 3 — Verificar o GA-08
7. Calcular agregados da rodada: spend total, cliques totais, horas de veiculação (do PERÍODO informado), conversões, CPA/CPL médio.
8. Aplicar o critério (pelo menos um):
   - ≥ 800-1000 cliques agregados na rodada `[fonte: EXTRACT-EVALDO-S09-11.md]`, OU
   - ≥ 72h de veiculação com o spend mínimo definido no `plano-de-lancamento.md`
9. **SE PASS**: registrar em `STATE.json` → `pipeline.gates_log` (`{gate: GA-08, resultado: PASS, numeros_verificados, timestamp}`); atualizar `pipeline.status = IN_PROGRESS`, `pipeline.fase = ITERACAO`, `rodadas[N].metricas_importadas = true`. Capitão reporta a passagem em 1 linha (gate + números). Pipeline avança ao step-R2.
10. **SE FAIL**: responder **"dados insuficientes — aguardar"** com o delta exato (ex.: "faltam 340 cliques ou 31h de veiculação com o spend mínimo"); registrar FAIL em `pipeline.gates_log`; MANTER `pipeline.status = WAITING_METRICS`; **PARAR — o step-R2 não roda** (MET-001: essa resposta é completa e correta). Quem corrige é o comandante (deixa rodar / aumenta spend) — não há correção interna possível.

### Fase 4 — Gravar o output
11. Gravar `output/rodada-NN/metricas-importadas.md` no formato do protocolo (o arquivo é gravado inclusive em FAIL — registro do que foi recebido e do delta):

```markdown
# Métricas Importadas — Rodada R[NN]

> Importado em: [data] | Fonte: [template manual / CSV Meta / CSV TikTok]
> GA-08: [PASS — [n] cliques agregados / [n]h de veiculação | FAIL — falta [delta]]

## Agregados
SPEND: R$ [n] | CLIQUES: [n] | CONVERSÕES: [n] | CPA/CPL MÉDIO: R$ [n] | META: R$ [n]

## Por Peça
[tabela completa no formato do template de coleta — 1 linha por ID agregado]

## Fora de Nomenclatura
[linhas sem ID válido — excluídas do diagnóstico e da mediana]

## Pendências de Dado
[peças com campos vazios e o que falta coletar; IDs da matriz sem métrica]
```

## Veto Conditions

1. `pipeline.status ≠ WAITING_METRICS` no `STATE.json` — não há rodada aguardando métricas; `/rodada` não se aplica
2. GA-08 FAIL e tentativa de avançar ao step-R2 mesmo assim — sem amostra, não há veredicto (MET-001); não existe avanço "provisório"
3. Linha sem ID válido incluída na tabela "Por Peça" ou na mediana do lote — contamina o diagnóstico (MET-005)
4. Mesmo ID em múltiplas linhas SEM agregação — duplica spend e distorce CPA
5. Campo vazio tratado como zero (ou vice-versa) — inverte o veredicto de conversão
6. Delta do GA-08 reportado sem números exatos ("falta pouco" é proibido — GATE-003)
7. Passagem/falha do gate sem registro em `pipeline.gates_log` — "passou" sem contagem não é passagem (GATE-002)
8. GA-08 verificado SEM o sanity check aritmético do Passo 2.5 — métrica colada errada passa a virar veredicto KILL/SCALE com selo de rigor
9. Métrica com FLAG (divergência > 20% ou valor implausível) usada no diagnóstico sem confirmação explícita do comandante — dado suspeito não vira veredicto

## Quality Criteria

- [ ] Formato das métricas identificado (template manual / CSV Meta / CSV TikTok) e declarado no cabeçalho do output
- [ ] 100% das linhas com `Ad name` casado → ID válido, ou isoladas em "Fora de Nomenclatura"
- [ ] Agregação por ID aplicada (somas; médias ponderadas por impressão; frequência máxima)
- [ ] Estáticas com `—` em hook rate/watch time; vazio ≠ zero respeitado
- [ ] Reconciliação com a matriz feita: IDs sem métrica listados em "Pendências de Dado"
- [ ] Sanity check aritmético executado ANTES do GA-08: CTR/CPC/CPA recomputados dos brutos e comparados aos informados (tolerância 20%)
- [ ] Plausibilidade verificada: CTR ≤ 15%, CPC ≥ R$ 0,05, conversões ≤ cliques, spend > 0 quando há cliques
- [ ] Toda métrica com FLAG só entrou no diagnóstico após confirmação do comandante, com nota `[métrica confirmada pelo comandante]` na tabela "Por Peça"
- [ ] GA-08 verificado com números reais (cliques agregados E/OU horas + spend mínimo do plano)
- [ ] Resultado do GA-08 registrado em `pipeline.gates_log` com `numeros_verificados` e timestamp
- [ ] Em FAIL: resposta "dados insuficientes — aguardar" + delta exato; `WAITING_METRICS` mantido; R2 não executado
- [ ] Em PASS: `pipeline.status = IN_PROGRESS`, `pipeline.fase = ITERACAO`, `rodadas[N].metricas_importadas = true`
- [ ] `output/rodada-NN/metricas-importadas.md` gravado com as 4 seções (Agregados / Por Peça / Fora de Nomenclatura / Pendências de Dado)
