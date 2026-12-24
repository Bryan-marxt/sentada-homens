---
task: "Montar o Plano de Lançamento"
order: 3
step: step-10-matriz-e-lancamento
input: |
  - matriz: output/rodada-NN/matriz-de-teste.md (peças nomeadas, ad sets, budgets — GA-07 PASS)
  - brief: output/fundacao/brief-de-criativos.md (meta de CPA/CPL + budget de teste do briefing)
  - tiers: pipeline/data/retargeting-tiers.yaml (públicos, budget split, frequency caps)
  - benchmarks: pipeline/data/benchmarks-ads.yaml (amostra, CPC/CPA de referência, réguas de vídeo)
  - protocolo-metricas: pipeline/protocols/leitura-de-metricas.md (regras K/S/I + GA-08)
  - andromeda: pipeline/data/andromeda-destilado.md (kill por gasto/CPA-alvo, CAC<LTV/3, escala horizontal HYDRA)
output: |
  - plano: output/rodada-NN/plano-de-lancamento.md (estrutura, públicos, budget, thresholds, kill rules)
---

# Montar o Plano de Lançamento

O plano transforma a matriz em campanha executável: estrutura CBO/ABO, públicos por tier, budget
por peça/dia e — antes de qualquer real gasto — os thresholds de decisão e kill rules. Regra de
ouro: **as regras de morte são escritas antes do parto**. Quem define kill rule com campanha no ar
decide com o bolso, não com a cabeça.

## Process

1. **Definir a estrutura de campanha**:
   - Rodada de teste = **ABO** (budget fixo por ad set, dado limpo por peça).
   - **CBO só com justificativa** (ex.: replanejamento de escala vindo do C5, opção d).
   - 1 campanha por objetivo/plataforma; ad sets herdados da matriz (1 tier + 1 público cada).
2. **Montar públicos por tier** (`pipeline/data/retargeting-tiers.yaml`):
   - Critérios de entrada de cada tier (cold: LAL 1-3%/interesses/open; warm: engajadores e
     watchers; hot: leads/carrinho; buyer/loyal: listas de compra).
   - **Exclusões obrigatórias**: compradores fora de cold e warm.
   - Frequency caps por tier (cold 1.5-2.5 em 7 dias; warm 3-5; hot 5-7).
3. **Distribuir o budget**:
   - Respeitar o split por tier: **cold 60-70% / warm 20-25% / hot 8-12% / buyer 2-5% /
     loyal 1-2%**.
   - Budget por peça/dia vem da matriz (amostra-alvo × CPC estimado); somatório = budget de teste
     aprovado no briefing (Pergunta 7). Divergência → repactuar com o Capitão, nunca esticar
     silenciosamente.
   - Declarar o **spend mínimo diário** — é a referência do GA-08 (≥72h com spend mínimo).
4. **Escrever os thresholds de decisão** (de `pipeline/protocols/leitura-de-metricas.md` e
   `pipeline/data/benchmarks-ads.yaml`):
   - **Amostra mínima**: 800-1000 cliques agregados antes de qualquer veredicto (GA-08);
     contraexemplo: 48 cliques com 7% de conversão não decide nada.
   - **Qual amostra vale para quê**: GA-08 = 800-1000 cliques AGREGADOS no lote (abre o
     diagnóstico, não decide peça); veredicto de PEÇA/VARIAÇÃO (K1-K3/S1) = 800-1000 cliques
     NA PEÇA `[fonte: EXTRACT-EVALDO-S09-11.md]`; CONCEITO-NOVO = régua de GASTO (3,5-4×
     CPA-alvo agregado no conceito), sem exigir amostra por variação.
   - **Réguas de vídeo**: hook rate 3s < 20% = problema de hook; watch time 22s fraco / 54s bom /
     2min excelente; TikTok avaliado pelo que acontece até 30s.
   - **Meta de CPA/CPL**: a do briefing — toda régua de kill/scale é relativa a ela.
   - **Janela de kill ANDROMEDA (gasto vs. CPA-alvo)**: cada criativo tem janela de teste curta e
     fechada. Traduzir o "24h sem conversão" da fonte para o gatilho operacional BR: **se a peça
     atravessou o gasto de decisão sem bater o piso de eficiência, morre — sem "esperar mais um
     pouco"** (`pipeline/data/andromeda-destilado.md`, A-02). O gatilho concreto é gasto/CPA-alvo
     cruzado com `benchmarks-ads.yaml`, não o relógio.
     **Definições**: CPA-alvo = meta de CPA/CPL do briefing (Pergunta 7). Gasto de decisão do
     conceito = 3,5-4× o CPA-alvo, somando o spend de todas as variações do conceito. Piso
     batido = pelo menos 1 conversão dentro do gasto de decisão (`precedencia-doutrinas.md`,
     Conflito 2: "sem nenhuma conversão/piso batido"). Atravessou o gasto sem 1 conversão →
     KILL do conceito.
   - **Trava de escala CAC < LTV/3**: declarar que NENHUM vencedor escala se CAC ≥ LTV/3 — mesmo
     "convertendo", escalar prejuízo é multiplicar prejuízo (A-07). Sem o dado de LTV, a escala
     fica condicionada ("escalar SE unit economics fechar").
5. **Escrever as kill rules e condições de escala** (citar as regras pelo código):
   - KILL: K1 (CPA > 2,0x meta após 1 re-hook), K2 (watch time < 22s E hook rate < 20% em 2
     hooks), K3 (estática no quartil inferior de CTR + CPA acima da meta), K4 (reprovação de
     compliance na plataforma → kill imediato, sem esperar amostra).
   - SCALE: S1 (CPA ≤ meta com amostra válida), S2 (intrigante só escala se conversão se mantém
     vs safe), S3 (frequência > 3x → duplicar com novo hook ANTES da fadiga), S4 (hook vencedor →
     banco + 5-10 variações na rodada seguinte).
   - ITERATE: I1 (re-hook), I2 (corpo 22-54s), I3 (congruência/ângulo), I4 (TikTok < 30s),
     I5 (corpo: hook ok + watch < 22s), I6 (CTA: watch ≥ 54s sem conversão), I7 (Loop de
     Morte: saturação → trocar formato/arquétipo, nunca inflar a promessa).
   - Escala vertical: **máx. +20%/dia** ou duplicar o conjunto.
   - Escala HORIZONTAL primeiro (HYDRA): ao escalar, abrir mais cabeças boas (novos públicos,
     arquétipos × formatos em paralelo) em vez de espremer o vencedor até saturar. Realocar o
     excedente para o próximo vencedor / próximo batch ANDROMEDA — estabilidade > espremer
     (`pipeline/data/andromeda-destilado.md`, A-05).
6. **Documentar os pares safe/intrigante**:
   - Tabela de pares (da coluna `PAR` da matriz) + regra de leitura: o safe é o grupo de controle;
     intrigante que clica muito e converte pouco NÃO escala.
7. **Escrever as instruções de subida** (para o comandante executar no gerenciador):
   - Nome do anúncio COMEÇA com o ID exato (NOM-003) — sufixo livre depois do pipe.
   - Pixel/eventos mínimos ativos: ViewContent, Lead, AddToCart, Purchase
     (`retargeting-tiers.yaml`).
   - UTMs com o ID da peça.
8. **Fechar com o protocolo de retorno**:
   - O QUE coletar: template de `pipeline/protocols/leitura-de-metricas.md` (manual ou CSV).
   - QUANDO voltar: ao atingir 800-1000 cliques agregados OU ≥72h com o spend mínimo (GA-08) —
     é a instrução que o Capitão repassa no step-12.

## Output Format

```markdown
# PLANO DE LANÇAMENTO — Rodada R[NN]

## Sumário Executivo
- Peças: [n] ([x] vídeo / [y] estática) | Ad sets: [n] | Plataformas: [lista]
- Budget total: R$ [X]/dia (spend mínimo GA-08: R$ [Y]/dia)
- Meta: CPA/CPL R$ [Z] (briefing) | Amostra-alvo: 800-1000 cliques | Janela estimada: [n] dias

## Estrutura de Campanha (ABO)
| Campanha | Ad set | Tier | Público | Peças (IDs) | Budget/dia |
|----------|--------|------|---------|-------------|------------|

## Públicos e Exclusões
[por tier: critérios, tamanho-alvo, exclusões, frequency cap]

## Distribuição de Budget
| Tier | % | R$/dia | Referência do split |
|------|---|--------|---------------------|

## Thresholds de Decisão
- Amostra mínima: 800-1000 cliques agregados (GA-08) — antes disso, NENHUM veredicto
- Réguas de vídeo: hook rate ≥ 20% | watch time: 22s fraco / 54s bom / 2min excelente
- Meta de CPA/CPL: R$ [Z]
- Janela de kill ANDROMEDA: gasto de decisão R$ [X] (= 3,5-4× CPA-alvo R$ [Y], por conceito) — atravessou sem 1 conversão (piso), morre (A-02)
- Trava de escala: CAC < LTV/3 (A-07) — sem unit economics fechado, não escala

## Kill Rules / Scale / Iterate (leitura-de-metricas.md)
[K1-K4, S1-S4, I1-I7 com os números deste lançamento]

## Pares Safe/Intrigante
| Intrigante | Safe | Regra de leitura |
|------------|------|------------------|

## Instruções de Subida
[nomeação no gerenciador, pixel/eventos, UTMs]

## Protocolo de Retorno (/rodada)
[o que coletar + quando voltar — thresholds do GA-08]
```

## Quality Checklist

- [ ] ABO na rodada de teste (CBO apenas com justificativa escrita)
- [ ] Split de budget por tier dentro das faixas do retargeting-tiers.yaml
- [ ] Compradores excluídos de cold e warm; frequency caps declarados
- [ ] Spend mínimo diário declarado (referência do GA-08)
- [ ] Kill rules, condições de escala e regras de iteração citadas por código (K/S/I)
- [ ] Regra dos 20%/dia registrada na seção de escala
- [ ] Janela de kill ANDROMEDA declarada (gasto de decisão = 3,5-4× CPA-alvo, piso = 1 conversão — não relógio) — A-02
- [ ] Trava CAC < LTV/3 declarada antes de qualquer condição de escala — A-07
- [ ] Escala horizontal (HYDRA) priorizada sobre espremer o vencedor — A-05
- [ ] Pares safe/intrigante documentados com regra de leitura
- [ ] Instrução de nomeação no gerenciador presente (parse da rodada N depende dela)
- [ ] Protocolo de retorno com os dois thresholds do GA-08
