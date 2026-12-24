# Task: Dimensionar a Matriz

> **Agente:** Helena Ângulo 🧭 (`agents/angle-strategist`)
> **Step do pipeline:** step-03-mapa-de-angulos (o dimensionamento é parte do brief; insumo direto do gate GA-03 e da matriz de teste do Dante no step-10)
> **Output:** seção "Dimensionamento da Matriz" de `output/fundacao/brief-de-criativos.md`
> **Princípio:** "A matriz é dimensionada pela matemática do teste, não por gosto."

---

## Os 3 conceitos (nunca confundir)

| Conceito | Definição | Quem decide |
|----------|-----------|-------------|
| **CÉLULA DE TESTE** | Combinação ângulo×formato que recebe veredito próprio com 800-1000 cliques agregados | Helena (aqui) |
| **PEÇA** | Variação individual dentro da célula (hooks, artes, pares safe/intrigante) — compete pelas métricas relativas (CTR, hook rate, CPC) dentro da célula | Helena dimensiona; Vitor/Sofia produzem |
| **DECISÃO** | Veredito kill/scale/iterate por célula quando ela atinge a régua de cliques | Dante (step-R2) |

A régua de 800-1000 cliques vale para a CÉLULA (agregado das peças dela) `[fonte: EXTRACT-EVALDO-S09-11.md]`. Dentro da célula, as peças são comparadas entre si pelas métricas rápidas — o melhor hook da célula aparece antes dos 800 cliques, mas o veredito do ÂNGULO só sai com a régua cheia.

## A Matemática (nesta ordem, sempre mostrando a conta)

```
1. CLIQUES ESPERADOS   = BUDGET ÷ CPC estimado
                         REGRA DE PRECEDÊNCIA DO CPC:
                         CPC informado na P7 > CPC de campanha anterior do
                         mesmo produto/conta > mediana da tabela
                         pipeline/data/benchmarks-ads.yaml §cpc_medianas_br
                         (por plataforma × macro-nicho — fallback quando o
                         comandante não sabe o CPC; o CPC REAL sempre
                         prevalece e substitui a mediana na rodada seguinte)

2. TETO DE DECISÕES    = CLIQUES ESPERADOS ÷ 800   (arredondar PARA BAIXO)
                         [fonte: EXTRACT-EVALDO-S09-11.md — decisão a cada
                          800-1000 cliques; nenhuma opinião substitui teste]

3. CÉLULAS DE TESTE    ≤ TETO DE DECISÕES
                         (célula = ângulo × FORMATO; o FORMATO de cada célula é
                          o proposto pela Helena no mapa por ângulo — de
                          pipeline/data/formatos-criativos.yaml, restrito aos
                          formatos liberados na pergunta 5. FORMATO tem 2 níveis:
                          o NARRATIVO do mapa declara o código de PRODUÇÃO em que
                          roda (UGC/RPL/RTE/VAD/SLS/IMG/CAR — nomenclatura.md);
                          a interseção ∩ liberados e o ID da peça usam SÓ o
                          código de produção. Se estourar o teto,
                          cortar FORMATOS ou ÂNGULOS — nunca a régua de 800)

4. PEÇAS POR CÉLULA    Vídeo:  1 corpo × ≥3 hooks alternativos (GA-03)
                       Imagem: N conceitos visuais × versões
                       + REGRA DO PAR: toda peça intrigante nasce pareada
                         com versão safe [fonte: EXTRACT-EVALDO-S09-11.md]

5. TOTAL DO LOTE       ≥ 30 peças (30-50+ por oferta)
                         [fonte: EXTRACT-1000-BUYERS.md — "The biggest mistake
                          I see people making is simply not testing enough ads"]
                       Se o budget não banca 30 → reduzir a matriz e registrar
                       exceção para aprovação no C2 (nunca reduzir a régua)

6. CHECAGEM FINAL      BUDGET por célula = BUDGET ÷ nº de células
                       CLIQUES por célula = BUDGET por célula ÷ CPC
                       → precisa dar ≥ 800. Se não der, voltar ao passo 3.
```

## Exemplo Numérico Completo (usar como gabarito)

**Entradas (pergunta 7 do briefing):** BUDGET R$ 9.000 | META CPA R$ 60 | CPC estimado R$ 1,80 | Duração 14 dias. **Do mapa:** 3 ângulos priorizados (CUR, MED, PRV), cada um com formato(s) proposto(s) pela Helena de `pipeline/data/formatos-criativos.yaml`. **Da pergunta 5:** formatos liberados UGC e IMG. (O FORMATO da célula é o do mapa ∩ os liberados — Helena não dimensiona célula em formato que o comandante não pode produzir.)

```
1. CLIQUES ESPERADOS  = 9.000 ÷ 1,80            = 5.000 cliques
2. TETO DE DECISÕES   = 5.000 ÷ 800             = 6,25 → 6 células
3. CÉLULAS            = 3 ângulos × 2 formatos  = 6 células  ✓ (6 ≤ 6)

4. PEÇAS POR CÉLULA
   Células UGC (3): 1 corpo × 4 hooks (2 intrigantes + 2 safe pareados)
                    = 4 peças/célula  → 12 peças de vídeo
   Células IMG (3): 3 conceitos × 2 versões (safe + intrigante pareadas)
                    = 6 peças/célula  → 18 peças de imagem

5. TOTAL DO LOTE      = 12 + 18 = 30 peças  ✓ GA-03
   (≥30 ✓ | 3 ângulos distintos ✓ | ≥3 hooks por corpo: 4 ✓ |
    pares safe/intrigante: 100% mapeados ✓)

6. CHECAGEM POR CÉLULA
   Budget/célula  = 9.000 ÷ 6   = R$ 1.500
   Cliques/célula = 1.500 ÷ 1,80 = 833 cliques  ✓ (≥ 800)

VALIDAÇÃO DA META: CPA alvo R$ 60 → budget/célula R$ 1.500 ÷ 60 = 25
conversões esperadas se a célula performar no alvo. Se, com a régua de
cliques avançada, a célula estiver abaixo de ~metade disso (≈12 conversões),
o Dante pode matar antes da régua cheia — regras de kill em
pipeline/protocols/leitura-de-metricas.md.
```

**Tabela final da matriz (o formato de entrega):**

| Célula | Ângulo | Formato | Peças | Pares S/I | Budget | Cliques previstos |
|--------|--------|---------|-------|-----------|--------|--------------------|
| C1 | CUR | UGC | 4 (1 corpo × 4 hooks) | 2 pares | R$ 1.500 | 833 |
| C2 | CUR | IMG | 6 (3 conceitos × 2) | 3 pares | R$ 1.500 | 833 |
| C3 | MED | UGC | 4 | 2 pares | R$ 1.500 | 833 |
| C4 | MED | IMG | 6 | 3 pares | R$ 1.500 | 833 |
| C5 | PRV | UGC | 4 | 2 pares | R$ 1.500 | 833 |
| C6 | PRV | IMG | 6 | 3 pares | R$ 1.500 | 833 |
| **Σ** | 3 ângulos | 2 formatos | **30 peças** | 15 pares | R$ 9.000 | 5.000 |

> **Classe da célula (CONFLITO 2):** declarar na entrega a Classe de cada célula — `conceito-novo` ou `variação-de-validado` (coluna extra ou nota por célula). CONCEITO mata por GASTO (3,5-4× CPA-teto agregado sem piso batido), PEÇA/variação mata por AMOSTRA (800-1000 cliques) `[fonte: pipeline/data/precedencia-doutrinas.md CONFLITO 2]`. Em R01, toda célula de ângulo inédito é conceito-novo. A régua de 800/célula acima dimensiona o PIOR caso (veredito pleno) — kill por gasto pode liberar budget antes; o Dante herda a classificação na matriz de teste do step-10.

## Exemplo de Budget Apertado (exceção registrada)

**Entradas:** BUDGET R$ 3.000 | CPC R$ 2,00 → 1.500 cliques → teto = 1.500 ÷ 800 = **1 célula com decisão plena**.

Dimensionamento honesto: 2 células (2 ângulos × 1 formato IMG, ~750 cliques cada — decisão DEGRADADA) × 5 peças = 10 peças. Registrar no brief: "EXCEÇÃO: budget banca 1-2 decisões degradadas; lote de 10 peças abaixo do mínimo de 30; risco: veredito de ângulo com confiança reduzida. Alternativas: subir budget para R$ 9.000 ou aceitar 2 rodadas mais lentas." O comandante decide no C2 — Helena NUNCA esconde a conta, e a exceção fica registrada no `STATE.json` (`pipeline.gates_log`) quando o GA-03 rodar.

## Regras de variação dentro da matriz

- **1 fator por vez**: dentro de uma comparação, variar apenas 1 eixo (`pipeline/data/eixos-de-variacao.yaml`); qualificação e USP permanecem FIXAS entre variações. `[fonte: EXTRACT-ZIP-MOD-12-ADS.md]`
- **Ordem de variação**: 1º ângulo (maior impacto), 2º hook dentro do ângulo, 3º eixos de execução. `[fonte: EXTRACT-MOD-14-16.md]`
- **Eixos priorizados**: 2-3 por rodada, declarados na matriz (ex.: "EIX-01 origem A vs B dentro das células UGC").
- **FORMATO como eixo de teste**: o mesmo ângulo pode ganhar 2 células em formatos distintos (ex.: CUR em Podcast vs CUR em Tela Branca) — formato é ortogonal ao ângulo `[fonte: pipeline/data/formatos-criativos.yaml]`. Testar ângulo×formato revela o invólucro de maior retenção por nicho×awareness. Cada formato de célula sai do mapa da Helena (coluna FORMATO), nunca improvisado aqui.
- **Modo imagem_only/video_only**: a matriz usa só o formato do modo; o GA-03 avalia só o formato produzido.

## Critérios de Qualidade (auto-verificação)

- [ ] A conta aparece POR EXTENSO (passos 1-6), verificável pelo comandante no C2
- [ ] Células ≤ teto de decisões; cliques por célula ≥ 800
- [ ] Total ≥ 30 peças OU exceção registrada com risco e alternativas
- [ ] ≥3 ângulos, ≥3 hooks por corpo de vídeo, 100% dos intrigantes pareados
- [ ] Somente formatos liberados na pergunta 5 do briefing; formato de cada célula herdado da coluna FORMATO do mapa (de `formatos-criativos.yaml`)
- [ ] CPC sem fonte do comandante → mediana de `pipeline/data/benchmarks-ads.yaml` §`cpc_medianas_br` (plataforma × macro-nicho) citada, com a precedência respeitada: CPC informado > CPC de campanha anterior > mediana da tabela
- [ ] Tabela da matriz pronta para o Dante transformar em matriz de teste nomeada (step-10, IDs `R{rodada}-{angulo}-{formato}-{hook}`)
