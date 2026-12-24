---
id: step-10-matriz-e-lancamento
execution: inline
agent: test-strategist
gates: [GA-07]
inputFile:
  - output/rodada-NN/review-vera.md
  - output/rodada-NN/scripts-video.md
  - output/rodada-NN/ads-imagem.md
  - output/fundacao/brief-de-criativos.md
  - output/fundacao/blueprints-arquitetura.md
outputFile:
  - output/rodada-NN/matriz-de-teste.md
  - output/rodada-NN/plano-de-lancamento.md
---

# Step 10: Matriz de Teste e Plano de Lançamento (Dante Dados 🎯)

Dante pega o lote aprovado pela Vera e transforma em plano executável: nomeia toda peça com ID único (**GA-07** — sem ID não sobe, sem exceção), monta a matriz de teste (peça × ad set × tier × plataforma, com hipótese falsificável por linha) e escreve o plano de lançamento com budget, estrutura de campanha e thresholds — **as regras de morte são escritas antes do parto**.

O ID `R{rodada}-{angulo}-{formato}-{hook}` é o fio que liga produção → lançamento → métrica → aprendizado. Peça sem ID é dinheiro sem extrato: a métrica da rodada N nunca volta pro pipeline.

## Context Loading

- `output/rodada-NN/review-vera.md` — verdicts por peça (NN via `STATE.json → rodada_atual`) — **só APPROVE entra na matriz**
- `output/rodada-NN/scripts-video.md` + `output/rodada-NN/ads-imagem.md` — as peças em si (formato, ângulo, hook, pares)
- `output/fundacao/brief-de-criativos.md` — dimensionamento aprovado no C2 + meta de CPA/CPL + budget de teste (Pergunta 7 do briefing)
- `output/fundacao/blueprints-arquitetura.md` — arquétipo da peça-mãe de cada peça — eixo de teste da matriz (alimenta a coluna Arquétipo)
- `output/fundacao/mapa-de-angulos.md` — tabela canônica `código → ângulo` da Helena (ÚNICA fonte válida dos códigos; Dante não inventa código)
- `output/hook-bank.md` — numeração dos hooks (componente `{hook}` do ID) + status por hook
- `pipeline/protocols/nomenclatura.md` — padrão do ID, códigos de formato (UGC/RPL/RTE/VAD/SLS/RCT/IMG/CAR), regras NOM-001..005
- `pipeline/data/benchmarks-ads.yaml` — amostra 800-1000 cliques, CPC/CPA de referência, réguas de vídeo
- `pipeline/data/retargeting-tiers.yaml` — tiers cold/warm/hot/buyer/loyal, budget split, frequency caps
- `pipeline/data/formatos-plataforma.yaml` — placements por plataforma
- `pipeline/protocols/leitura-de-metricas.md` — regras K1-K4 / S1-S4 / I1-I7 (as kill rules do plano citam estas regras) + GA-08
- `STATE.json` — `rodada_atual`, `campanha.plataformas`

> **Rota (d) do C5 (escala de vencedores):** quando o step-10 é acionado pela rota (d), os inputs NÃO resolvem pela rodada nova: Dante lê `matriz-de-teste.md` e `plano-de-lancamento.md` da rodada ANTERIOR (`rodadas[N-1].outputs_dir`), filtra pelas peças em `rodadas[N-1].vencedores`, MANTÉM os IDs originais (NOM-004: duplicar mantém o mesmo ID) e grava o novo `plano-de-lancamento.md` no diretório da rodada nova, e grava a matriz de escala COMO `output/rodada-NN/matriz-de-teste.md` da rodada nova — mesmas colunas do Output Format (IDs originais mantidos, NOM-004), com a coluna Hipótese preenchida com a hipótese de ESCALA da linha (ex.: mantém CPA ≤ meta com +20%/dia até R$X). É este arquivo que o step-R1/R2 da rodada seguinte usa para reconciliação e diagnóstico. Sem exigir `review-vera.md`/`scripts-video.md`/`ads-imagem.md` da rodada nova nem renomear `R{rodada}`.

## Execução

Executar as tasks do Dante nesta ordem: `nomenclatura.md` → `matriz-de-teste.md` → `plano-de-lancamento.md` (em `agents/test-strategist/tasks/`).

1. **Filtrar o lote**: só peças com verdict APPROVE no `review-vera.md`. Peças FIX/KILL ficam FORA da matriz — listadas na seção "Excluídas" com o motivo da Vera. Se o veredito do lote foi DEVOLVIDO parcial (FIX pendente), o Dante MONTA a matriz das APPROVE normalmente, mas o default é o lote subir junto após o re-review: a subida antecipada só das APPROVE é EXCEÇÃO decidida pelo Capitão no C4 (step-11), não é lançamento automático deste step.
2. **Nomear TODA peça (GA-07)**: oficializar o ID `R{rodada}-{angulo}-{formato}-{hook}`:
   - `R{rodada}` de `STATE.json → rodada_atual` (2 dígitos);
   - `{angulo}` APENAS da tabela de códigos da Helena (código fora da tabela reprova como colisão — NOM-005);
   - `{formato}` da tabela fixa do protocolo;
   - `{hook}` = `Hnn` do hook-bank (hook não catalogado → Gustavo registra ANTES da nomeação);
   - re-edições com sufixo `-V2`/`-V3`; plataforma NÃO entra no ID (é coluna da matriz).
   - **Auto-verificação GA-07**: nº de peças APPROVE = nº de IDs únicos; zero colisões. Registrar em `STATE.json → pipeline.gates_log`.
3. **Montar a matriz de teste** (`output/rodada-NN/matriz-de-teste.md`) — 1 linha por peça, chave = ID, com TODAS as colunas: ID | PAR (par safe/intrigante, herdado do GA-03) | formato | ângulo | **arquétipo** (nº do arquétipo do blueprint que gerou a peça-mãe, ex.: `Arq.1` — herdado de `scripts-video.md`/`ads-imagem.md`) | hook | tier | plataforma | ad set | budget/dia | **hipótese** ("o que esperamos? qual métrica confirma?") — escrita ANTES de subir, é ela que o diagnóstico da rodada N vai falsificar.
4. **Registrar eixos de teste no STATE.json (via Capitão)**: `rodadas[N].arquetipos_em_teste` = [arquétipos distintos da coluna Arquétipo da matriz] e `rodadas[N].formatos_em_teste` = [formatos distintos da matriz] — é este registro que permite ao step-R2 diagnosticar saturação de arquétipo por dados.
5. **Calcular budget de trás pra frente**: amostra necessária (800-1000 cliques por decisão) × CPC estimado (`benchmarks-ads.yaml`) = budget mínimo de teste por peça/dia. Budget não sai de chute — sai de conta contra a meta de CPA/CPL do briefing.
6. **Estruturar a campanha**: teste em **ABO** (dado limpo por peça; CBO só com justificativa), públicos por tier conforme `retargeting-tiers.yaml` (cold 60-70%, warm 20-25%, hot 8-12%, buyer 2-5%, loyal 1-2%), NUNCA misturar tiers no mesmo ad set; pares safe/intrigante no mesmo ad set ou em ad sets espelhados.
7. **Escrever o plano de lançamento** (`output/rodada-NN/plano-de-lancamento.md`): estrutura de campanhas/ad sets por plataforma, públicos por tier, budget total e por peça/dia, **spend mínimo** (referência do GA-08), duração prevista, **thresholds de decisão declarados**: amostra mínima 800-1000 cliques `[fonte: EXTRACT-EVALDO-S09-11.md]`, kill rules (citando K1-K4), condições de escala (S1-S4, teto 20%/dia de aumento de budget), frequency caps por tier.
8. **Instruções de subida**: o nome do anúncio no gerenciador COMEÇA com o ID exato (regra NOM-003 — é isso que permite o parse do CSV na rodada N); duplicar campanha/adset mantém o mesmo ID (agregação por ID — NOM-004).
9. **Entregar ao Capitão** para o C4 (step-11), com contagens: peças na matriz, IDs únicos, pares, budget total, campanhas/ad sets. Se houver FIX pendente no lote, sinalizar ao Capitão que o default é aguardar o re-review (lote sobe junto) e que liberar já o lote reduzido é decisão dele no C4.

## Output Format

```markdown
# MATRIZ DE TESTE — Rodada R[NN]
> Data: [data] | GA-07: PASS ([n] peças = [n] IDs únicos, 0 colisões) | Meta: CPA/CPL R$ [n]

| ID | PAR | Formato | Ângulo | Arquétipo | Hook | Tier | Plataforma | Ad set | Budget/dia | Hipótese |
|----|-----|---------|--------|-----------|------|------|-----------|--------|-----------|----------|
| R01-CUR-UGC-H07 | R01-CUR-UGC-H12 | UGC | CUR | Arq.1 | H07 | cold | Meta | AS-01 | R$ [n] | [o que esperamos + métrica que confirma] |

## Excluídas da matriz
| ID/peça | Verdict Vera | Motivo |

---
# PLANO DE LANÇAMENTO — Rodada R[NN]
## Estrutura ([ABO] — [n] campanhas / [n] ad sets por plataforma)
## Públicos por tier (split: cold [n]% · warm [n]% · hot [n]% · buyer [n]% · loyal [n]%)
## Budget (total R$ [n] | por peça/dia R$ [n] | spend mínimo p/ GA-08: R$ [n] | duração prevista [n] dias)
## Thresholds de decisão (declarados ANTES do lançamento)
- Amostra mínima: 800-1000 cliques por decisão
- Kill rules: [condições citando K1-K4]
- Escala: [condições citando S1-S4; +20%/dia máx.; duplicar conjunto antes de aumentar]
- Frequência: [caps por tier]
## Instruções de subida (nome do anúncio COMEÇA com o ID — NOM-003)
```

## Veto Conditions

1. Peça sem ID válido dentro da matriz ou do plano (GA-07 — sem exceção, NOM-001)
2. Peça FIX/KILL da Vera dentro da matriz (só APPROVE entra)
3. Código de ângulo fora da tabela canônica da Helena (NOM-005) ou colisão de ID no lote
4. Hook no ID sem registro no `output/hook-bank.md`
5. Linha da matriz sem hipótese escrita ou sem coluna PAR quando a peça tem par
6. Budget definido por chute (sem conta amostra × CPC vs meta de CPA/CPL)
7. Plano sem kill rules/thresholds declarados ANTES do lançamento
8. Tiers misturados no mesmo ad set (dado sujo = diagnóstico impossível)
9. Escala planejada acima de 20%/dia de aumento de budget
10. Intrigante escalável por CTR sem controle de conversão vs o par safe

## Quality Criteria

- [ ] Toda peça APPROVE com linha na matriz e ID único `R{rodada}-{angulo}-{formato}-{hook}` (GA-07)
- [ ] Auto-verificação GA-07 impressa (nº peças = nº IDs únicos, 0 colisões) e registrada em `pipeline.gates_log`
- [ ] Peças excluídas listadas com verdict e motivo
- [ ] Toda linha com: ID, PAR, formato, ângulo, arquétipo (nº do blueprint, herdado da peça-mãe), hook, tier, plataforma, ad set, budget/dia, hipótese
- [ ] `rodadas[N].arquetipos_em_teste` e `rodadas[N].formatos_em_teste` reportados ao Capitão para o STATE.json
- [ ] Códigos de ângulo 100% da tabela da Helena; hooks 100% do banco
- [ ] Budget calculado de trás pra frente (amostra 800-1000 cliques × CPC estimado vs meta)
- [ ] Estrutura ABO para teste (CBO só com justificativa escrita)
- [ ] Públicos por tier com split do `retargeting-tiers.yaml`; zero mistura de tiers por ad set
- [ ] Pares safe/intrigante no mesmo ad set ou espelhados, registrados na coluna PAR
- [ ] Thresholds, kill rules (K1-K4) e condições de escala (S1-S4) declarados no plano
- [ ] Spend mínimo do GA-08 definido no plano (referência do step-12 e do step-R1)
- [ ] Instruções de subida com regra NOM-003 (nome do anúncio começa com o ID)
