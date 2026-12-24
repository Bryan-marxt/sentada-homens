---
name: rodada
description: Entrada do modo iteração — comandante voltou com métricas de performance. Capitão valida WAITING_METRICS e aciona Dante no step-R1 (GA-08).
keywords: ["rodada", "métricas", "iterar", "performance", "resultados", "voltei com dados"]
---

# /rodada

> O comandante voltou com dados de performance. **Este é o comando de recarga da bateria**: métrica entra, mira corrige, novo lote sai. Capitão recebe, valida, e Dante Dados assume.

## Pré-Condições (Capitão valida ANTES de acionar qualquer agente)

1. Lê `STATE.json` → `pipeline.status` DEVE ser `WAITING_METRICS`
2. Existe rodada anterior entregue: `rodadas[N].status = WAITING_METRICS` com `pecas_entregues > 0` e `RESUMO-RODADA.md` gravado em `output/rodada-NN/`

Se `pipeline.status ≠ WAITING_METRICS`: Capitão informa o estado real e sugere o comando correto (`/run` se IDLE, `/resume` se em produção). **Não força a entrada.**

## O Que Acontece

1. **Capitão é invocado**, valida as pré-condições acima e pede as métricas
2. Comandante cola as métricas em um dos 2 formatos de `pipeline/protocols/leitura-de-metricas.md`:
   - **Formato 1**: template de coleta (1 linha por peça, ID de nomenclatura obrigatório)
   - **Formato 2**: CSV do gerenciador (Meta/TikTok) colado em bloco de código — Dante faz o parse casando `Ad name` → ID
3. Capitão faz handoff (7 campos) → **Dante Dados assume o step-R1**:
   - Parse + agregação por ID; linhas sem ID válido vão pra seção "Fora de nomenclatura"
   - Roda o **GA-08** sobre o agregado: ≥800-1000 cliques OU ≥72h com o spend mínimo do plano
4. **GA-08 PASS** → Dante grava `output/rodada-NN/metricas-importadas.md` e segue pro **step-R2**:
   - Diagnóstico peça a peça: veredicto **KILL / SCALE / ITERATE** citando a regra (K1-K4, S1-S4, I1-I7)
   - Atualiza `output/hook-bank.md` (status por hook: vencedor/perdedor + métrica que o julgou)
   - Append em `output/aprendizados.md` (decisões e padrões)
   - Grava `output/rodada-NN/diagnostico-performance.md`
5. Capitão conduz o **C5 (step-R3)** — direção da próxima rodada:
   - (a) iterar vencedores → volta ao step-05 com escopo podado (rota default)
   - (b) novo ângulo → Helena refaz o step-03 (+ Estêvão no step-03b) antes do step-05
   - (c) novo recon → Rita refaz o step-02 antes do step-03
   - (d) escalar → Dante replaneja budget direto no step-10
   - (e) nova arquitetura → exaustão de arquétipo (Loop de Morte): Estêvão refaz o step-03b (troca de esqueleto/formato mantendo a promessa) antes do step-05
6. C5 aprovado → `rodada_atual += 1`, novo `output/rodada-NN/` criado, `rodadas[]` ganha entrada nova, e o pipeline volta ao step da rota escolhida (a→Gustavo step-05 / b→Helena step-03 / c→Rita step-02 / d→Dante step-10 / e→Estêvão step-03b); na rota (a), **sem C3** (a poda de hooks já foi aprovada no C5)

## Se o GA-08 Falhar (dados insuficientes)

Capitão informa **o que falta coletar**, com delta exato — e NÃO roda diagnóstico sobre ruído:

```
Negativo, comandante. GA-08 FAIL — dados insuficientes.

• Cliques agregados: [n] de 800-1000 necessários (faltam [delta])
• Veiculação: [X]h de 72h com spend mínimo (faltam [Y]h)
• Pendências de dado: [peças com campos vazios no template]

Sem amostra, veredicto é opinião. STATE mantido em WAITING_METRICS.
Deixe rodar e volte com /rodada quando fechar a amostra.

Squad em standby.
```

Registro em `gates_log` obrigatório (GA-08, FAIL, números verificados).

## Tom de Resposta (entrada do modo)

```
Pronto, comandante. Modo iteração solicitado.

Verificando pré-condições:
• STATE.json → pipeline.status = WAITING_METRICS ✅
• Rodada aguardando métricas: R[NN] ([n] peças no ar desde [data])

Dante assume o step-R1: importação e parse das métricas.
Formato aceito: template de coleta OU CSV do gerenciador colado
no chat (pipeline/protocols/leitura-de-metricas.md).

Cole as métricas, comandante.
```

## Quando NÃO Usar

- Sem métricas em mãos → aguardar a amostra (48 cliques com 7% de conversão não é dado, é ruído)
- Campanha nova de outro produto → `/run` (é refundação, não rodada)
- Pipeline em produção (status ≠ WAITING_METRICS) → `/resume` ou `/next`
- Só quer ver o delta que falta pro GA-08 → `/status`
