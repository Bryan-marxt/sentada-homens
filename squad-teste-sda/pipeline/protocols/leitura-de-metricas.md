# Protocolo: Leitura de Métricas

> Propósito: Padronizar como o comandante entrega as métricas da rodada N e como o Dante decide kill/scale/iterate peça a peça.
> Aplicado em: step-R1 (importar métricas, gate GA-08) e step-R2 (diagnóstico de performance) do modo `/rodada`.
> Output: `output/rodada-NN/metricas-importadas.md` (R1) + diagnóstico kill/scale/iterate (R2)
> Princípio: "O mercado é a verdade — amostra mínima antes de qualquer veredicto." `[fonte: EXTRACT-EVALDO-S09-11.md]`

---

## Por Que Existe

A rodada N é onde a máquina corrige a mira. Sem formato padronizado de coleta, cada rodada vira arqueologia: métricas soltas no chat, anúncios sem ID, decisões por impressão. Este protocolo define (1) exatamente o que coletar, (2) como colar direto do gerenciador e (3) as réguas numéricas que separam matar, escalar e iterar — com a regra de ouro: quem falha nos primeiros segundos é o HOOK, não a peça.

---

## Quando Preencher

- O step-12 deixa o `STATE.json` em `WAITING_METRICS` e instrui o comandante sobre o que coletar e quando voltar.
- O comandante retorna com `/rodada` quando atingir **≥ 800-1000 cliques agregados OU ≥ 72h de veiculação com o spend mínimo do plano** — é o gate GA-08 (`pipeline/protocols/gates.md`). Abaixo disso, a resposta do Dante é "dados insuficientes — aguardar", com o delta exato do que falta.
- Contraexemplo que define a régua: 48 cliques com 7% de conversão NÃO é estatisticamente relevante `[fonte: EXTRACT-EVALDO-S09-11.md]`.

---

## Formato 1: Template de Coleta (preenchimento manual)

O comandante preenche 1 linha por peça (colunas na ordem do template):

```markdown
# Métricas — Rodada R[NN]

PERÍODO: [data início] a [data fim] ([N] dias)
PLATAFORMA(S): [Meta / TikTok / YouTube]
SPEND TOTAL: R$ [valor] | CLIQUES TOTAIS: [n] | META (CPA/CPL): R$ [valor do briefing]

| ID | Spend (R$) | Impressões | Cliques | CTR (%) | Hook rate 3s (%) | Watch time médio (s) | CPC (R$) | CPA/CPL (R$) | Conversões | Frequência |
|----|-----------|------------|---------|---------|------------------|----------------------|----------|--------------|------------|------------|
| R01-CUR-UGC-H07 | | | | | | | | | | |
| R01-MED-IMG-H23 | | | | | | — | | | | |
```

Regras de preenchimento:
- `ID` = ID de nomenclatura (`pipeline/protocols/nomenclatura.md`). Linha sem ID válido é excluída do diagnóstico.
- `Hook rate 3s` = reproduções de 3s ÷ impressões. Só para vídeo; estáticas (IMG/CAR) marcam `—` em hook rate e watch time.
- `CPA/CPL` conforme a meta do briefing (Pergunta 7). Campo vazio ≠ zero: vazio = "sem dado", zero = "zero conversões".

## Formato 2: CSV do Gerenciador (colar direto)

O comandante pode colar o export CSV do gerenciador dentro de um bloco de código. O Dante faz o parse casando `Ad name` → ID (o nome do anúncio COMEÇA com o ID — regra NOM-003).

Mapeamento de colunas:

| Campo do template | Meta Ads (export padrão) | TikTok Ads Manager |
|-------------------|--------------------------|--------------------|
| ID | Ad name (prefixo) | Ad name (prefixo) |
| Spend | Amount spent | Cost |
| Impressões | Impressions | Impressions |
| Cliques | Link clicks | Clicks (destination) |
| CTR | CTR (link click-through rate) | CTR (destination) |
| Hook rate 3s | 3-second video plays ÷ Impressions | 2-second video views ÷ Impressions (proxy) |
| Watch time médio | Video average play time | Average play time per video view |
| CPC | CPC (cost per link click) | CPC (destination) |
| CPA/CPL | Cost per result | Cost per conversion |
| Conversões | Results | Conversions |
| Frequência | Frequency | Frequency |

Regras de parse (Dante, step-R1):
1. Linhas cujo `Ad name` não começa com ID válido → seção "Fora de nomenclatura" do relatório (não entram no diagnóstico).
2. Mesmo ID em múltiplas campanhas/adsets → AGREGAR por ID (soma de spend/cliques/conversões; médias ponderadas por impressão para CTR/hook rate/watch time; frequência = máxima observada).
3. Resultado gravado em `output/rodada-NN/metricas-importadas.md`.

---

## Benchmarks de Referência

| Métrica | Régua | Fonte |
|---------|-------|-------|
| Watch time médio (vídeo) | **22s = fraco / 54s = bom / 2min = excelente** | `[fonte: EXTRACT-MOD-14-16.md]` |
| Amostra por decisão | **800-1000 cliques** antes de matar ou escalar uma variação | `[fonte: EXTRACT-EVALDO-S09-11.md]` |
| Hook rate | Subir de 20% para 60% **triplica** a audiência downstream — o hook é a alavanca de maior ROI da peça | `[fonte: EXTRACT-MOD-04-08.md]` |
| Retenção inicial | Primeiros 6-10 segundos decidem; assumir MUTE; usar cost-per-10s-view como KPI | `[fonte: EXTRACT-MOD-14-16.md]` |
| TikTok | 8% do tráfego compra ou sai em 30 segundos; 80% decide em <30s — avaliar peças TikTok pelo que acontece até 30s. Ressalva: as duas fontes descrevem o MESMO comportamento com números divergentes (8% vs 80%) — não tratar como fatos independentes; usar 80% como régua operacional e tratar o 8% como provável erro de transcrição da fonte (ver `pipeline/data/benchmarks-ads.yaml`) | `[fontes: EXTRACT-MOD-09-13.md, EXTRACT-ZIP-MOD-13-FUNNEL-FACTORS.md]` |
| Vencedor estatístico | Declarar vencedor com ~85% de probabilidade de vitória; ideal >1.000 conversões por variante quando o volume permite | `[fonte: EXTRACT-MOD-04-08.md]` |

Caso de calibragem — **SleepGram (re-hook)**: hook inicial com 22s de watch time médio e breakeven em $60k de spend; após trocar APENAS o hook (tornado), ROI foi a 94% no dia seguinte e o produto esgotou em 3 dias `[fonte: EXTRACT-MOD-14-16.md]`. Moral: antes de matar uma peça de vídeo, teste um re-hook.

---

## Regras de Decisão (Dante, step-R2)

### Ordem de diagnóstico por peça de vídeo

A queda de watch time nos primeiros segundos indica hook ruim — é a métrica principal a checar antes de qualquer veredicto sobre a peça `[fonte: EXTRACT-MOD-09-13.md]`:

```
1. Hook rate 3s < 20%?                → problema é o HOOK  → ITERATE I1 (re-hook: mesmo corpo, novo hook)
2. Hook rate ok, watch time < 22s?    → problema é o CORPO → ITERATE I5 (Vitor revisa blocos pós-hook)
3. Watch time ≥ 54s, sem conversão?   → problema é CTA/congruência → ITERATE I6 (revisar CTA; checar lente GA-06)
4. CPA/CPL ≤ meta com amostra válida? → SCALE S1
```

Estáticas (IMG/CAR) não têm hook rate/watch time: diagnóstico por CTR (headline/arte), CPC e CPA, comparados à mediana do lote.

### Precedência das kill rules (regra única — `pipeline/data/precedencia-doutrinas.md`, Conflito 2)

> **CONCEITO mata por GASTO. PEÇA mata por AMOSTRA.**

- **K1-K4 abaixo aplicam-se a PEÇA/VARIAÇÃO** (hook, formato ou edição sobre corpo/conceito JÁ validado — alguma variação do corpo já converteu): exigem amostra válida de 800-1000 cliques na decisão ou agregado GA-08.
- **CONCEITO/CORPO NOVO** (ângulo ou arquitetura sem nenhuma variação validada) segue a régua de **gasto ANDROMEDA**: agregado do conceito gastou **3,5-4× o CPA-alvo** sem bater o piso → KILL do conceito inteiro (todas as variações), SEM exigir 800-1000 cliques por peça (`pipeline/data/andromeda-destilado.md`, A-02/A-03).
- **Exceção transversal:** K4 (compliance) mata qualquer unidade — conceito ou peça — imediatamente, sem amostra nem gasto.
- A classificação conceito-novo × variação-de-validado é definida pelo Dante na matriz ANTES do lançamento e citada no veredicto junto com a regra aplicada.

### KILL — matar a peça

| # | Condição (todas exigem amostra válida: 800-1000 cliques na decisão ou agregado GA-08) | Ação |
|---|----------------------------------------------------------------------------------------|------|
| K1 | CPA/CPL > 2,0x a meta APÓS 1 iteração de re-hook | KILL definitivo; hook marcado "perdedor" em `output/hook-bank.md` |
| K2 | Vídeo com watch time < 22s E hook rate < 20% em TODOS os hooks já testados sobre o corpo (mínimo os 3 exigidos pelo GA-03) | KILL do corpo; hooks voltam ao banco como "em-teste" (podem servir a outro corpo) |
| K3 | Estática no quartil inferior de CTR do lote E CPA acima da meta | KILL; registrar ângulo+formato no `aprendizados.md` |
| K4 | Peça reprovada retroativamente em compliance (anúncio rejeitado/bloqueado na plataforma) | KILL imediato, SEM esperar amostra; registrar termo/motivo em `aprendizados.md` |

### SCALE — escalar a peça

| # | Condição | Ação |
|---|----------|------|
| S1 | CPA/CPL ≤ meta com amostra válida (800-1000 cliques) `[fonte: EXTRACT-EVALDO-S09-11.md]` | Escalar budget; repetir o vencedor muitas vezes vale mais que criar 50 anúncios novos `[fonte: EXTRACT-EVALDO-S01-04.md]` |
| S2 | Peça "intrigante" com CTR alto | Só escala se a CONVERSÃO final se mantém vs o par safe — clickbait que não converte não escala `[fonte: EXTRACT-EVALDO-S09-11.md]` |
| S3 | Frequência > 3x em peça vencedora | Duplicar com nova variação (novo hook sobre o mesmo corpo) ANTES da fadiga; frequência > 5x com CTR caindo > 30% = trocar criativo imediatamente (ver `pipeline/data/retargeting-tiers.yaml`) |
| S4 | Hook vencedor confirmado | Marcar "vencedor" em `output/hook-bank.md` + `STATE.json` (`hook_bank.vencedores`, `rodadas[].vencedores`); Gustavo gera 5-10 variações do hook vencedor na rodada seguinte |

### ITERATE — corrigir e re-testar

| # | Sinal | O que muda na rodada seguinte |
|---|-------|-------------------------------|
| I1 | Hook rate < 20% com corpo saudável (outras versões do corpo convertem) | RE-HOOK: trocar APENAS o hook — não a peça `[fonte: EXTRACT-MOD-09-13.md]`; padrão SleepGram `[fonte: EXTRACT-MOD-14-16.md]` |
| I2 | Watch time entre 22s e 54s com CPA entre 1,0x e 2,0x da meta | Vitor revisa o corpo (blocos pós-hook); manter os 2 melhores hooks |
| I3 | CTR bom + conversão ruim em TODAS as peças de um ângulo | Problema de congruência com o destino → Helena revisa o ângulo; checar `destino-do-clique.md` |
| I4 | TikTok com queda concentrada até 30s | Reescrever a peça para resolver a decisão nos primeiros 30s (formato mais curto/vertical punchy) `[fonte: EXTRACT-ZIP-MOD-13-FUNNEL-FACTORS.md]` |
| I5 | Hook rate ok (≥ 20%) e watch time < 22s | Problema é o CORPO → Vitor revisa blocos pós-hook (passo 2 da ordem de diagnóstico) |
| I6 | Watch time ≥ 54s sem conversão na peça | Problema é CTA/congruência → revisar CTA; checar lente GA-06 (passo 3 da ordem de diagnóstico) |
| I7 | Peça que ESCALAVA com CPM subindo + engajamento/retenção caindo (saturação) | Loop de Morte: trocar FORMATO/arquétipo mantendo a MESMA promessa — nunca inflar o claim (`pipeline/data/metodo-vvn-destilado.md`); devolver à Helena/Estêvão |

Empate ou dado ambíguo → NÃO decidir: manter a peça mais 1 ciclo até fechar a amostra de 800-1000 cliques.

---

## Saída do Step-R1: `output/rodada-NN/metricas-importadas.md`

```markdown
# Métricas Importadas — Rodada R[NN]

> Importado em: [data] | Fonte: [template manual / CSV Meta / CSV TikTok]
> GA-08: [PASS — [n] cliques agregados / [n]h de veiculação | FAIL — falta [delta]]

## Agregados
SPEND: R$ [n] | CLIQUES: [n] | CONVERSÕES: [n] | CPA/CPL MÉDIO: R$ [n] | META: R$ [n]

## Por Peça
[tabela completa no formato do template de coleta]

## Fora de Nomenclatura
[linhas do CSV sem ID válido — excluídas do diagnóstico]

## Pendências de Dado
[peças com campos vazios e o que falta coletar]
```

O step-R2 consome este arquivo e produz: tabela de veredictos (1 linha por peça: ID | veredicto KILL/SCALE/ITERATE | regra aplicada | próxima ação), atualização de `output/hook-bank.md` (status por hook + métrica que o julgou), append em `output/aprendizados.md` e atualização do `STATE.json`. O resultado vai ao comandante no checkpoint C5.

---

## Heurísticas

**MET-001**: Sem GA-08, não há veredicto — "dados insuficientes — aguardar" é resposta completa e correta.
**MET-002**: Quem morre primeiro é o hook, depois o corpo, por último o ângulo. Nunca na ordem inversa.
**MET-003**: Todo veredicto cita a regra aplicada (K1-K4, S1-S4, I1-I7) — decisão sem regra citada é opinião.
**MET-004**: Hook julgado é hook atualizado no banco NA MESMA sessão — hook-bank desatualizado quebra a rodada seguinte.
**MET-005**: Métrica de peça fora de nomenclatura nunca entra na média do lote — contamina a mediana usada em K3.
**MET-006**: Nenhum veredicto sobre métrica que não passou pelo sanity check aritmético do step-R1 (Passo 2.5): CTR/CPC/CPA recomputados dos brutos (tolerância 20%) e plausibilidade verificada ANTES do GA-08. Flag não resolvida (corrigida ou confirmada pelo comandante) = métrica fora do diagnóstico — um dígito colado errado não pode virar KILL/SCALE com selo de rigor.

---

*A rodada N não produz peças — produz mira. Peça é consequência.*
