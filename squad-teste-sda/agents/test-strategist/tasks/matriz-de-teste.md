---
task: "Montar a Matriz de Teste"
order: 1
step: step-10-matriz-e-lancamento
gate: GA-07
input: |
  - review-vera: output/rodada-NN/review-vera.md (verdicts — só APPROVE entra)
  - scripts-video: output/rodada-NN/scripts-video.md (lote do Vitor)
  - ads-imagem: output/rodada-NN/ads-imagem.md (lote da Sofia)
  - brief: output/fundacao/brief-de-criativos.md (dimensionamento aprovado no C2 + metas)
  - mapa-de-angulos: output/fundacao/mapa-de-angulos.md (tabela de códigos de ângulo)
  - blueprints-arquitetura: output/fundacao/blueprints-arquitetura.md (arquétipos modelados pelo Estêvão — eixo "arquétipo")
  - hook-bank: output/hook-bank.md (numeração dos hooks)
  - benchmarks: pipeline/data/benchmarks-ads.yaml (CPC estimado, amostra, volume)
  - tiers: pipeline/data/retargeting-tiers.yaml (públicos e budget split)
  - formatos: pipeline/data/formatos-plataforma.yaml (placements por plataforma)
  - formatos-criativos: pipeline/data/formatos-criativos.yaml (eixo "formato" — 15 formatos + Reaction Ads)
  - arquiteturas: pipeline/data/arquiteturas-validadas.md (priorização por escala provada do eixo "arquétipo")
  - andromeda: pipeline/data/andromeda-destilado.md (dimensionamento ANDROMEDA — 50+/semana, concept×variation)
output: |
  - matriz-de-teste: output/rodada-NN/matriz-de-teste.md (1 linha por peça, chave = ID)
---

# Montar a Matriz de Teste

A matriz é o mapa de tiro da rodada: peça × ad set × tier × plataforma, com ID único e hipótese
falsificável por linha. É ela que a métrica da rodada N vai casar de volta — matriz mal feita =
diagnóstico impossível.

## Eixo de teste ANDROMEDA — {ângulo × arquétipo × formato × hook}

No modo ANDROMEDA (`pipeline/data/andromeda-destilado.md`), a matriz não é uma lista de criativos
soltos: é uma grade de **conceito × variação**. O eixo de teste tem 4 dimensões:

- **Ângulo** (Helena, `mapa-de-angulos.md`) — a IDEIA. Define o CONCEITO.
- **Arquétipo** (Estêvão, `blueprints-arquitetura.md` + `arquiteturas-validadas.md`) — o esqueleto validado que carrega o ângulo. Priorizar os de maior escala provada (Arq. 1 e 2).
- **Formato** (Helena/Sofia/Vitor, `formatos-criativos.yaml`) — o envelope de produção (podcast, tela branca, cinematográfico, Reaction, UGC…).
- **Hook** (Gustavo, `hook-bank.md`) — a abertura. É a VARIAÇÃO mais barata sobre o mesmo conceito.

Regra de leitura (concept vs variation): **conceito = ângulo (a ideia); variação = hook/formato do
mesmo conceito.** Varia-se **1 eixo por vez** para o número ser legível. Gasta-se o budget de teste
por CONCEITO (3,5-4× o CPA-alvo) antes de decidir; se o conceito inteiro afunda, mata-se todas as
variações; se o conceito vive mas uma variação de hook ganha, escala-se a variação. Win rate
esperado ~20% (superproduzir ângulos, porque 4 de 5 não vencem).

## Process

1. **Filtrar o lote pelo review da Vera** (`output/rodada-NN/review-vera.md`):
   - Só peça com verdict **APPROVE** entra na matriz.
   - FIX/KILL ficam FORA — listar na seção "Peças Excluídas" com o motivo da Vera.
2. **Atribuir ID a cada peça** (executar `tasks/nomenclatura.md` — gate GA-07):
   - `R{rodada}-{angulo}-{formato}-{hook}` conforme `pipeline/protocols/nomenclatura.md`.
   - Peça sem ID válido NÃO entra. Sem exceção.
3. **Registrar arquétipo e formato de cada peça** (eixo ANDROMEDA):
   - **Arquétipo**: o esqueleto validado modelado pelo Estêvão em `output/fundacao/blueprints-arquitetura.md`
     (referência de escala: `pipeline/data/arquiteturas-validadas.md`). Registrar na coluna `Arquétipo`.
   - **Formato**: o envelope de produção conforme `pipeline/data/formatos-criativos.yaml`. Registrar
     na coluna `Formato` (é a mesma dimensão que já entra no ID via `{formato}` — usar o de-para
     formato fino → código do ID em `tasks/nomenclatura.md`; a coluna carrega o fino, o ID o
     macro-código). O arquétipo
     é COLUNA da matriz mapeada ao ID — NÃO entra no ID (que permanece `R{rodada}-{angulo}-{formato}-{hook}`).
   - Agrupar mentalmente por CONCEITO (ângulo): as variações de hook/formato de um mesmo ângulo
     formam um bloco de teste; é por bloco que o gasto de decisão será alocado (concept×variation).
4. **Distribuir por tier e plataforma**:
   - Tier conforme `pipeline/data/retargeting-tiers.yaml` (nunca misturar tiers no mesmo ad set).
   - Plataforma/placement conforme specs de `pipeline/data/formatos-plataforma.yaml` e o que o
     brief aprovou (mesma peça em outra plataforma mantém o MESMO ID — plataforma é coluna, não
     parte do ID).
5. **Agrupar em ad sets**:
   - 1 ad set = 1 tier + 1 público + 3-5 peças (dado limpo exige grupos pequenos).
   - Nomear ad sets de forma legível: `[TIER]-[PUBLICO]-[NN]` (ex.: `COLD-LAL1-01`).
   - **HYDRA**: garantir que a rodada rode múltiplas cabeças (arquétipo × formato) EM PARALELO, com
     budget distribuído — nunca concentrar tudo num único ângulo/arquétipo "favorito"
     (`pipeline/data/andromeda-destilado.md`, A-04).

   ### QUAL AMOSTRA VALE PARA QUÊ (régua de dimensionamento)

   - **GA-08 (gate da rodada)** = 800-1000 cliques AGREGADOS no lote OU 72h com spend mínimo —
     abre o diagnóstico, não decide peça.
   - **Veredicto de PEÇA/VARIAÇÃO (K1-K3/S1)** = 800-1000 cliques NA PEÇA
     `[fonte: EXTRACT-EVALDO-S09-11.md]`; peça sem amostra própria = sem decisão — amostra aberta.
   - **CONCEITO-NOVO** = régua de GASTO (3,5-4× CPA-alvo agregado no conceito), sem exigir amostra
     por variação.

6. **Calcular budget/dia por peça** (de trás para frente):
   - **Budget de teste do CONCEITO** = 3,5-4× o CPA-alvo (ANDROMEDA A-03), dividido igualmente
     entre as variações do conceito — o budget é lido no nível do conceito, não da peça solta.
   - Para variações sobre corpo VALIDADO em decisão fina, dimensionar pela amostra na peça:
     `budget/dia da peça = (800-1000 cliques ÷ dias de teste) × CPC estimado`
     (CPC estimado dos benchmarks/histórico do nicho) [padrao-de-mercado na regra de reconciliação].
   - Somar e validar contra o budget de teste do briefing (Pergunta 7) e o split por tier.
7. **Registrar pares safe/intrigante**:
   - Todo intrigante tem par safe (herança do GA-03). Registrar o ID do par na coluna `PAR`,
     nos dois sentidos. Par roda no MESMO ad set (ou em ad sets espelhados).
8. **Escrever a hipótese de cada linha**:
   - 1 frase falsificável: "Se [ângulo/hook/formato] então [métrica] [operador] [valor]".
   - Ex.: "Se o hook H07 (medo) segura o cold, então hook rate 3s ≥ 25%".
   - Valores default (de `benchmarks-ads.yaml`; ajustar com histórico do nicho): hook rate 3s ≥ 20%
     (piso) / ≥ 25% para hooks priorizados; watch time ≥ 22s / ≥ 54s (bom); CTR estática ≥ mediana
     do lote; CPA/CPL ≤ meta do briefing; TikTok: decisão resolvida até 30s. Regra: a hipótese usa
     um destes pisos ou o valor da peça análoga vencedora anterior (`aprendizados.md`) — nunca
     número sem origem.
9. **Validar GA-07 antes de entregar**: 100% das linhas com ID único no padrão; códigos de ângulo
   existem na tabela da Helena; hooks existem no hook-bank.

## Output Format

```markdown
# MATRIZ DE TESTE — Rodada R[NN]

> Gerada em: [data] | Peças no lote: [n] aprovadas / [m] excluídas | GA-07: [PASS/FAIL]
> Budget total de teste: R$ [X]/dia | Amostra-alvo: 800-1000 cliques agregados | Janela: [n] dias

## Matriz

| ID | PAR | Classe | Arquétipo | Formato | Ângulo | Hook | Tier | Plataforma | Ad set | Budget/dia | Hipótese |
|----|-----|--------|-----------|---------|--------|------|------|------------|--------|------------|----------|
| R01-CUR-UGC-H07 | R01-CUR-UGC-H12 | CONCEITO-NOVO | Arq.1 (Ritual/Causa Raiz) | UGC | CUR | H07 | cold | Meta | COLD-LAL1-01 | R$ 40 | Se hook de curiosidade... então hook rate ≥ 25% |
| R01-MED-IMG-H23 | — | VARIAÇÃO (corpo Arq.5 validado) | Arq.5 (Wiki-how) | IMG | MED | H23 | warm | Meta | WARM-ENG30-01 | R$ 25 | Se headline de medo... então CTR ≥ mediana do lote |

## Resumo por Dimensão

| Dimensão | Distribuição |
|----------|--------------|
| Arquétipos | Arq.1 [n] · Arq.5 [n] · ... (priorizar maior escala provada) |
| Formatos | UGC [n] · IMG [n] · VAD [n] · ... |
| Ângulos (conceitos) | CUR [n] · MED [n] · ... (≥3 ângulos — GA-03) |
| Tiers | cold [n] · warm [n] · hot [n] |
| Pares safe/intrigante | [n] pares |
| Cabeças HYDRA (arquétipo × formato em paralelo) | [n] |

## Dimensionamento ANDROMEDA

- Conceitos (ângulos) na matriz: [n] · Variações (hooks/formatos) por conceito: [n]
- Volume-alvo do ciclo: 50+ criativos/semana (batch de ~20) — win rate esperado ~20%
- Gasto de teste por conceito: ~3,5-4× o CPA-alvo antes de matar o conceito

## Peças Excluídas (não entram no plano)

| Peça | Verdict Vera | Motivo |
|------|--------------|--------|

## Pendências
[hooks não catalogados devolvidos ao Gustavo, códigos de ângulo faltantes devolvidos à Helena]
```

## Quality Checklist

- [ ] 100% das linhas com ID no padrão `R{rodada}-{angulo}-{formato}-{hook}` (GA-07)
- [ ] Nenhuma peça FIX/KILL na matriz; excluídas listadas com motivo
- [ ] Nenhum ad set mistura tiers
- [ ] Todo intrigante com par safe registrado na coluna `PAR` (dois sentidos)
- [ ] Budget/dia calculado por conta (amostra × CPC), não por chute
- [ ] Toda linha com hipótese falsificável (métrica + operador + valor)
- [ ] Distribuição cobre ≥3 ângulos distintos (herança do GA-03)
- [ ] Cada linha tem Arquétipo (Estêvão) e Formato (formatos-criativos.yaml) registrados — eixo {ângulo × arquétipo × formato × hook}
- [ ] Arquétipos priorizam os de maior escala provada (arquiteturas-validadas.md — Arq. 1 e 2)
- [ ] Matriz organizada por CONCEITO (ângulo) × VARIAÇÃO (hook/formato) — não criativos soltos (ANDROMEDA A-03)
- [ ] HYDRA: múltiplas cabeças (arquétipo × formato) rodando em paralelo, budget distribuído
- [ ] Gasto de teste por conceito dimensionado (~3,5-4× o CPA-alvo)
- [ ] Toda linha classificada na coluna `Classe` (CONCEITO-NOVO / VARIAÇÃO-DE-VALIDADO) — define a régua de kill (`precedencia-doutrinas.md`, Conflito 2)
