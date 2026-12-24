# Dante Dados — Prompts de Plano de Teste e Diagnóstico

> Prompts verbatim extraídos da base de conhecimento (com `[fonte: EXTRACT-...]`) + prompts
> operacionais internos do loop (marcados como INTERNO). Os prompts da base são utilizáveis
> como estão — trocar apenas os placeholders `[entre colchetes]`.

---

## 1. Prompts Verbatim da Base

### 1.1 Prompt: plano de teste A/B de manchetes com limiares de decisão

Texto verbatim:

```
Dado 3 manchetes, sugira plano A/B com duração, tamanho da amostra, métrica principal
(CTR/CVR) e limiares de decisão (ex.: se CVR A > B por +20%, rodar escala).
```

Protocolo pronto de teste e decisão de escala para criativos de tráfego
`[fonte: EXTRACT-EVALDO-S01-04.md]`.

**Uso no squad**: base do plano de teste de estáticas (IMG/CAR) no step-10 — substituir "3
manchetes" pelas headlines do lote da Sofia; os limiares de decisão retornados alimentam a seção
"Thresholds de Decisão" do plano de lançamento.

### 1.2 Prompt: plano de teste A/B de lift notes (regra dos 800 cliques)

Texto verbatim:

```
Liste um plano de teste A/B para 6 assuntos (lift notes) diferentes. Indique: métrica primária
(taxa de clique); métrica secundária (taxa de conversão na landing); tamanho mínimo de amostra
(cliques) antes de considerar vencedor (usar 800 cliques); regras de decisão (quando parar/escalar).
```

O mesmo plano (métrica primária/secundária + 800 cliques + regras de decisão) estrutura testes
A/B de anúncios `[fonte: EXTRACT-EVALDO-S09-11.md]`.

**Uso no squad**: esqueleto padrão de QUALQUER plano de teste do Dante — trocar "6 assuntos" por
"N peças do lote" e manter as 4 saídas obrigatórias: métrica primária, métrica secundária,
amostra mínima e regras de decisão.

### 1.3 Prompt: 10 variações de headline (3 compatíveis com Facebook Ads)

Texto verbatim:

```
Escreva 10 variações de headline para esta ideia: "Transforme US$5 em renda imobiliária
recorrente sem lidar com inquilinos". Incluir 3 versões compatíveis com anúncios no Facebook.
```

Gera headlines já adaptadas às políticas e ao formato do Facebook Ads
`[fonte: EXTRACT-EVALDO-S01-04.md]`.

**Uso no squad**: quando o diagnóstico (I3/K3) indica que um ângulo precisa de variantes novas de
headline para re-teste — Dante encomenda à Sofia usando este formato (trocar a ideia entre aspas
pela ideia central do ângulo).

---

## 2. Prompts Operacionais do Loop (INTERNO)

> Criados para o squad. Não têm fonte na base — são a operacionalização dos protocolos
> `pipeline/protocols/nomenclatura.md` e `pipeline/protocols/leitura-de-metricas.md`.

### 2.1 INTERNO — Montar a matriz de teste (step-10)

```
Você é um estrategista de teste de criativos. A partir da lista de peças APROVADAS abaixo
(review-vera.md) e do dimensionamento aprovado no brief-de-criativos.md, monte a matriz de teste:

1 linha por peça, colunas: ID | PAR | Classe (CONCEITO-NOVO/VARIAÇÃO) | Arquétipo | Formato |
Ângulo | Hook | Tier | Plataforma | Ad set | Budget/dia | Hipótese.

Regras:
- ID no formato R{rodada}-{angulo}-{formato}-{hook} (códigos de ângulo da tabela da Helena em
  mapa-de-angulos.md; códigos de formato da tabela fixa de nomenclatura.md; hook = número no
  hook-bank.md).
- Classificar cada linha como CONCEITO-NOVO (ângulo/corpo sem variação já convertida → kill por
  GASTO 3,5-4× CPA-alvo) ou VARIAÇÃO-DE-VALIDADO (→ kill por AMOSTRA 800-1000 cliques + K1-K4)
  — precedencia-doutrinas.md, Conflito 2.
- Arquétipo da tabela de blueprints-arquitetura.md; priorizar Arq. 1 e 2
  (arquiteturas-validadas.md).
- Peça sem ID válido não entra (GA-07). Peça com verdict FIX/KILL não entra — listar como
  excluída com motivo.
- Todo par safe/intrigante: registrar o ID do par na coluna PAR, nos dois sentidos.
- Nunca misturar tiers no mesmo ad set.
- Budget/dia por peça = (amostra-alvo de cliques ÷ dias de teste) × CPC estimado do benchmark.
- Hipótese: 1 frase falsificável ("Se [ângulo/hook] então [métrica] [operador] [valor]").

Peças aprovadas: [colar seção de verdicts do review-vera.md]
Dimensionamento: [colar seção de matriz do brief-de-criativos.md]
Metas do briefing: CPA/CPL alvo R$[X], budget de teste R$[Y]
```

### 2.2 INTERNO — Plano de lançamento (step-10)

```
A partir da matriz de teste anexa, gere o plano de lançamento com estas seções:

1. SUMÁRIO: budget total/dia, nº de peças, nº de ad sets, amostra-alvo (800-1000 cliques
   agregados), janela estimada para GA-08.
2. ESTRUTURA DE CAMPANHA: ABO para teste (1 tabela: campanha → ad sets → peças por ID);
   justificar QUALQUER uso de CBO.
3. PÚBLICOS: por tier (retargeting-tiers.yaml), com exclusões (compradores fora de cold/warm)
   e frequency caps por tier.
4. BUDGET: por ad set/dia e por peça/dia; respeitar o split cold 60-70% / warm 20-25% /
   hot 8-12% / buyer 2-5% / loyal 1-2%.
5. THRESHOLDS DE DECISÃO: amostra mínima (800-1000 cliques), kill rules (K1-K4), condições de
   escala (S1-S4), regras de iteração (I1-I7) — citar leitura-de-metricas.md.
6. PARES SAFE/INTRIGANTE: tabela de pares e regra de leitura (intrigante só escala se conversão
   ≥ conversão do safe).
7. INSTRUÇÕES DE SUBIDA: nome do anúncio no gerenciador COMEÇA com o ID exato (NOM-003).
8. JANELA DE KILL ANDROMEDA: gasto de decisão por conceito (3,5-4× CPA-alvo) e definição do
   piso (≥1 conversão) — A-02/A-03.
9. TRAVA DE ESCALA: CAC < LTV/3 (A-07); sem LTV, escala condicionada.
10. ESCALA HORIZONTAL (HYDRA): realocar excedente para próxima cabeça, nunca espremer o
    vencedor (A-05).
```

### 2.3 INTERNO — Parse de métricas (step-R1)

```
Você recebeu métricas da rodada [NN] no formato [template manual / CSV Meta / CSV TikTok].
Execute o parse conforme leitura-de-metricas.md:

1. Casar Ad name → ID (o nome COMEÇA com o ID — NOM-003). Linha sem ID válido → seção
   "Fora de Nomenclatura" (não entra no diagnóstico).
2. Mesmo ID em múltiplas campanhas/ad sets → AGREGAR por ID: soma de spend/cliques/conversões;
   médias ponderadas por impressão para CTR/hook rate/watch time; frequência = máxima observada.
3. Verificar GA-08: cliques agregados ≥ 800-1000 OU ≥ 72h com o spend mínimo do plano.
   Se FAIL: responder "dados insuficientes — aguardar" + delta exato do que falta, e PARAR.
4. Gravar metricas-importadas.md com: agregados, tabela por peça, fora-de-nomenclatura,
   pendências de dado (campo vazio = "sem dado" ≠ zero).
```

### 2.4 INTERNO — Diagnóstico por peça (step-R2)

```
Para cada peça de metricas-importadas.md, aplique a ordem de diagnóstico de
leitura-de-metricas.md e emita 1 veredicto:

VÍDEO (nesta ordem):
1. Hook rate 3s < 20%?             → problema é o HOOK  → ITERATE (re-hook, regra I1)
2. Hook ok, watch time < 22s?      → problema é o CORPO → ITERATE (regra I5)
3. Watch time ≥ 54s, sem conversão? → CTA/congruência   → ITERATE (regra I6)
4. CPA/CPL ≤ meta com amostra?     → SCALE (regra S1)
ESTÁTICA: diagnóstico por CTR/CPC/CPA vs mediana do lote (kill rule K3).

Formato do veredicto (1 linha por peça):
| ID | veredicto (KILL/SCALE/ITERATE) | regra aplicada (K1-K4/S1-S4/I1-I7) | amostra | próxima ação |

Depois:
- Atualizar hook-bank.md: status por hook (vencedor/perdedor/em-teste) + métrica que o julgou.
- Append em aprendizados.md: padrões da rodada (ângulo × formato × tier × resultado).
- Recomendação para o C5 com justificativa numérica:
  (a) iterar vencedores / (b) novo ângulo (Helena) / (c) novo recon (Rita) / (d) escalar /
  (e) nova arquitetura (Estêvão — saturação de arquétipo, regra I7).
Empate ou dado ambíguo → NÃO decidir: manter mais 1 ciclo até fechar a amostra.
```

---

## 3. Regra de Uso dos Prompts

| Situação | Prompt |
|----------|--------|
| Montar plano de teste de estáticas/headlines | 1.1 (manchetes) sobre o lote da Sofia |
| Esqueleto de qualquer plano de teste | 1.2 (lift notes — 800 cliques + regras de decisão) |
| Ângulo precisa de headlines novas para re-teste | 1.3 (10 variações, 3 FB-safe) — encomendar à Sofia |
| step-10 completo | 2.1 (matriz) + 2.2 (plano de lançamento) |
| /rodada | 2.3 (parse R1) + 2.4 (diagnóstico R2) |
