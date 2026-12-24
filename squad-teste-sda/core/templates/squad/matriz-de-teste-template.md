# Template: Matriz de Teste — o Mapa de Tiro da Rodada

> **Para que serve:** molde canônico do `output/rodada-NN/matriz-de-teste.md` — 1 linha por peça aprovada, com ID único (chave primária), pareamento safe/intrigante, alocação em ad set/tier/plataforma, budget/dia calculado e hipótese falsificável. É a matriz que a métrica da rodada N casa de volta: matriz mal feita = diagnóstico impossível.
> **Usado por:** Dante Dados 🎯 (`agents/test-strategist`) no `step-10-matriz-e-lancamento` (gate GA-07). Relida por ele mesmo no `step-R2` para casar métrica → hipótese.
> **Contrato operacional:** `agents/test-strategist/tasks/matriz-de-teste.md` (processo) + `pipeline/protocols/nomenclatura.md` (padrão de ID). Kill rules completas e thresholds: `output/rodada-NN/plano-de-lancamento.md` (task `agents/test-strategist/tasks/plano-de-lancamento.md`) e `pipeline/protocols/leitura-de-metricas.md`.
> **Princípio:** opinião é hipótese; dado é veredito. Peça sem ID não sobe — sem ID, a métrica não volta para o pipeline. Amostra mínima de decisão: 800-1000 cliques — 48 cliques com 7% de conversão não é estatisticamente relevante `[fonte: EXTRACT-EVALDO-S09-11.md]`.

---

## Quando Usar

- No `step-10`, após o review da Vera (`step-09`): montar a matriz SÓ com peças APPROVE.
- Na opção (d) do C5 (escalar): Dante replaneja budget direto no step-10, atualizando a matriz.

## Quando NÃO Usar

- Antes do step-09 — matriz de peça não revisada é retrabalho garantido.
- Para decidir kill/scale — isso é o diagnóstico (step-R2); a matriz só declara as hipóteses e regras ANTES do lançamento.

---

## Estrutura (placeholders)

````markdown
# MATRIZ DE TESTE — Rodada R[NN]

> Gerada em: [data] | Peças no lote: [n] aprovadas / [m] excluídas | GA-07: [PASS/FAIL]
> Budget total de teste: R$ [X]/dia | Amostra-alvo: 800-1000 cliques agregados | Janela: [n] dias

## Matriz

| ID | PAR | Formato | Ângulo | Hook | Tier | Plataforma | Ad set | Budget/dia | Hipótese | Kill rule |
|----|-----|---------|--------|------|------|------------|--------|------------|----------|-----------|
| R[NN]-[ANG]-[FMT]-H[nn] | [ID do par ou —] | [UGC/RPL/RTE/VAD/SLS/IMG/CAR] | [3 letras] | H[nn] | [cold/warm/hot/buyer/loyal] | [Meta/TikTok/YouTube] | [TIER-PUBLICO-NN] | R$ [X] | Se [ângulo/hook/formato] então [métrica] [operador] [valor] | [K1-K4 predominante] |

## Resumo Agregado do Lote

| Dimensão | Distribuição |
|----------|--------------|
| Formatos | [UGC n · IMG n · VAD n · ...] |
| Ângulos | [CUR n · VIO n · ... (≥3 ângulos — GA-03)] |
| Tiers | [cold n · warm n · hot n] |
| Plataformas | [Meta n · ...] |
| Pares safe/intrigante | [n pares] |
| Budget/dia somado | R$ [X] (= budget de teste aprovado na Pergunta 7) |
| Cliques esperados na janela | [budget total ÷ CPC estimado] |
| Células de decisão | [n] (cada uma fecha 800-1000 cliques na janela) |

## Peças Excluídas (não entram no plano)

| Peça | Verdict Vera | Motivo |
|------|--------------|--------|
| [ID ou título de trabalho] | [FIX/KILL] | [motivo citado pela Vera] |

## Pendências
[hooks não catalogados devolvidos ao Gustavo, códigos de ângulo faltantes devolvidos à Helena]
````

### Dicionário das colunas (fonte de cada valor)

| Coluna | Fonte do valor | Regra |
|--------|----------------|-------|
| **ID** | `pipeline/protocols/nomenclatura.md` | `R{rodada}-{angulo}-{formato}-{hook}`; rodada do `STATE.json`; peça sem ID não entra (GA-07, NOM-001) |
| **PAR** | Coluna PAR registrada nos lotes de Vitor/Sofia | Todo intrigante tem par safe; registrar nos DOIS sentidos; par roda no MESMO ad set ou em ad sets espelhados |
| **Formato** | Tabela fixa de `pipeline/protocols/nomenclatura.md` | UGC/RPL/RTE/VAD/SLS (Vitor) · IMG/CAR (Sofia) |
| **Ângulo** | Tabela canônica do `output/fundacao/mapa-de-angulos.md` | Código fora da tabela da Helena reprova o GA-07 (NOM-005) |
| **Hook** | `output/hook-bank.md` | Hook não catalogado no banco → devolver ao Gustavo ANTES da nomeação |
| **Tier** | `pipeline/data/retargeting-tiers.yaml` | NUNCA misturar tiers no mesmo ad set |
| **Plataforma** | Brief (seção 9) + `pipeline/data/formatos-plataforma.yaml` | Mesma peça em outra plataforma mantém o MESMO ID — plataforma é coluna, não parte do ID |
| **Ad set** | Agrupamento do Dante | `[TIER]-[PUBLICO]-[NN]` (ex.: `COLD-LAL1-01`); 1 ad set = 1 tier + 1 público + 3-5 peças |
| **Budget/dia** | Conta de trás para frente | `(amostra-alvo ÷ dias de teste) × CPC estimado`; somatório = budget de teste do briefing (Pergunta 7) e split por tier |
| **Hipótese** | Autoria do Dante | 1 frase falsificável: "Se X então [métrica] [operador] [valor]" — escrita ANTES de subir |
| **Kill rule** | `pipeline/protocols/leitura-de-metricas.md` (K1-K4) | Atalho de leitura: o código K predominante da peça. As regras completas, thresholds e condições de escala vivem no `output/rodada-NN/plano-de-lancamento.md` — as regras de morte são escritas antes do parto |

---

## Exemplo Preenchido

Campanha fictícia: **VitaSono** · rodada 1 · Meta · budget de teste R$ 200/dia · janela 10 dias.

````markdown
# MATRIZ DE TESTE — Rodada R01

> Gerada em: 2026-07-02 | Peças no lote: 30 aprovadas / 2 excluídas | GA-07: PASS
> Budget total de teste: R$ 200/dia | Amostra-alvo: 800-1000 cliques agregados | Janela: 10 dias

## Matriz (recorte de 6 linhas — a matriz real tem 1 linha por peça)

| ID | PAR | Formato | Ângulo | Hook | Tier | Plataforma | Ad set | Budget/dia | Hipótese | Kill rule |
|----|-----|---------|--------|------|------|------------|--------|------------|----------|-----------|
| R01-CUR-UGC-H07 | R01-CUR-UGC-H12 | UGC | CUR | H07 | cold | Meta | COLD-LAL1-01 | R$ 20 | Se o gatilho oculto das 3h segura o cold, então hook rate 3s ≥ 25% | K2 |
| R01-CUR-UGC-H12 | R01-CUR-UGC-H07 | UGC | CUR | H12 | cold | Meta | COLD-LAL1-01 | R$ 20 | Se o benefício direto converte igual ao intrigante, então CPA ≤ meta (R$ 25) | K1 |
| R01-CUR-IMG-H07 | R01-CUR-IMG-H12 | IMG | CUR | H07 | cold | Meta | COLD-INT-02 | R$ 15 | Se a cena 3:04 para o feed, então CTR ≥ mediana do lote | K3 |
| R01-VIO-CAR-H23 | R01-VIO-IMG-H29 | CAR | VIO | H23 | cold | Meta | COLD-INT-02 | R$ 15 | Se o arco Mito→Verdade sustenta o swipe, então CTR ≥ 1,2% com CPA ≤ 1,5x meta | K3 |
| R01-NOT-IMG-H31 | — | IMG | NOT | H31 | cold | Meta | COLD-OPEN-03 | R$ 15 | Se o frame de pesquisa reduz reatância no open, então CPC ≤ R$ 1,50 | K3 |
| R01-VIO-VAD-H23 | R01-VIO-VAD-H44 | VAD | VIO | H23 | warm | Meta | WARM-ENG30-01 | R$ 10 | Se o corpo da VSL re-hookado segura o warm, então watch time ≥ 54s | K2 |

## Resumo Agregado do Lote

| Dimensão | Distribuição |
|----------|--------------|
| Formatos | UGC 6 · IMG 14 · CAR 6 · VAD 4 |
| Ângulos | CUR 14 · VIO 10 · NOT 6 (3 ângulos — GA-03 ✓) |
| Tiers | cold 26 · warm 4 |
| Plataformas | Meta 30 |
| Pares safe/intrigante | 13 pares |
| Budget/dia somado | R$ 200 (= budget de teste aprovado na Pergunta 7; split cold 85% justificado: LANÇAR sem base warm) |
| Cliques esperados na janela | R$ 2.000 ÷ R$ 1,50 ≈ 1.333/célula concentrada |
| Células de decisão | 5 (conforme dimensionamento do brief) |

## Peças Excluídas (não entram no plano)

| Peça | Verdict Vera | Motivo |
|------|--------------|--------|
| "Balança da manhã" (VIO/IMG) | KILL | before/after implícito na direção visual (GA-05, modo conservador) |
| R01-NOT-IMG-H55 (provisório) | FIX | claim "1.213 participantes" fora do primary text permitido — corrigir e reapresentar |

## Pendências
- H61 usado pelo Vitor em corpo alternativo não está no hook-bank → devolvido ao Gustavo (catalogar antes de nomear).
````

---

## Erros Comuns

| # | Erro | Consequência | Correção |
|---|------|--------------|----------|
| 1 | Peça FIX/KILL dentro da matriz | Budget queimado em peça reprovada; GA-07 contaminado | Só APPROVE entra; excluídas listadas com motivo da Vera |
| 2 | ID inventado fora do padrão ou com código de ângulo fora da tabela da Helena | Métrica da rodada N não casa de volta; peça invisível no diagnóstico | Componentes de `pipeline/protocols/nomenclatura.md`; tabela da Helena é lei (NOM-005) |
| 3 | Hipótese vaga ("esperamos que performe bem") | Nada é falsificável; o diagnóstico vira opinião | Formato fixo: "Se X então [métrica] [operador] [valor]" |
| 4 | Budget/dia por chute ("uns R$ 30") | Amostra nunca fecha; decisão vira astrologia | Conta de trás para frente: (amostra ÷ dias) × CPC — verificável |
| 5 | Tiers misturados no mesmo ad set | Dado sujo = diagnóstico impossível | 1 ad set = 1 tier + 1 público + 3-5 peças |
| 6 | PAR registrado num sentido só | O safe perde o vínculo; intrigante escala sem grupo de controle | PAR nos dois sentidos, mesmo ad set ou espelhado |
| 7 | Mais células de decisão do que o budget banca | Todas as células terminam sem veredicto | Células ≤ teto do dimensionamento aprovado no C2 (seção 12 do brief) |
| 8 | Plataforma embutida no ID | ID muda entre plataformas e a agregação por peça quebra (NOM-004) | Plataforma é coluna da matriz, nunca parte do ID |
| 9 | Kill rules deixadas "para depois do lançamento" | Decisão com o bolso, não com a cabeça | Coluna Kill rule preenchida + regras completas no plano ANTES de subir |
| 10 | Métrica de peça fora de nomenclatura aceita na média do lote | Contamina a mediana das kill rules (K3) | Vai para "fora de nomenclatura" no diagnóstico, nunca para a média (NOM-003) |
