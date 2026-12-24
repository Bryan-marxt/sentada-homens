# Protocolo: Delegação Estruturada

> Propósito: Padronizar como tarefas passam de um agente para outro no pipeline.
> Aplicado em: TODA transição entre steps do pipeline
> Princípio: Sem contexto completo = entrega ruim = retrabalho

---

## Por Que Existe

Quando Rita Radar termina e passa pra Helena Ângulo, o que exatamente Helena recebe? Só o output? Ou também: por que aquele output, qual o contexto, o que Helena deve fazer com ele, em que prazo, em que formato?

Sem delegação estruturada, cada handoff vira fricção. Helena pergunta de novo o que já foi decidido. Gustavo reabre debates já fechados. Vera refaz análise já pronta.

Delegação estruturada = handoff limpo = pipeline fluido.

---

## Os 7 Campos da Delegação

Toda transição no pipeline DEVE preencher os 7 campos:

### 1. QUEM
Agente responsável (com nome + função).

```
QUEM: Helena Ângulo (Angle-Strategist)
```

### 2. O QUÊ
Task específica, referenciando o arquivo de task quando aplicável.

```
O QUÊ: Mapear ângulos e montar o brief de criativos
TASK: agents/angle-strategist/tasks/mapa-de-angulos.md
```

### 3. POR QUÊ
Contexto estratégico — por que isso é importante para o projeto.

```
POR QUÊ: A Rita mapeou os concorrentes e caracterizou o destino do clique. Os ângulos priorizados são o que vai diferenciar nosso lote dos concorrentes que ela mapeou. Sem mapa de ângulos claro, a matriz vira "mais do mesmo anúncio".
```

### 4. COM O QUÊ
Inputs obrigatórios — arquivos, dados, briefings.

```
COM O QUÊ:
 - output/fundacao/briefing-calibrado.md (briefing do C1)
 - output/fundacao/recon-criativos.md (pesquisa da Rita)
 - output/fundacao/avatar-verbatim.md (linguagem real do avatar)
 - output/fundacao/destino-do-clique.md (referência de congruência)
 - pipeline/data/angulos-headline.yaml (dados canônicos dos 13 ângulos)
```

### 5. QUANDO
Prazo de entrega.

```
QUANDO: Próximos 20 min (pipeline ativo)
```

### 6. COMO
Instruções específicas, restrições, abordagem.

```
COMO:
 - Avaliar os 13 ângulos nos 5 critérios (awareness, sofisticação, sustentação, saturação, matéria-prima)
 - Awareness de todo ângulo priorizado ≤ awareness do destino (pré-GA-06)
 - Priorizar ≥3 ângulos de famílias emocionais distintas, com códigos de 3 letras
 - Dimensionar a matriz com a conta por extenso (régua de 800 cliques/célula)
 - PROIBIDO: headline, hook ou peça pronta — Helena decide onde atirar, não escreve
```

### 7. ENTREGA
Formato esperado, nomenclatura, pasta destino.

```
ENTREGA:
 - Arquivo: output/fundacao/mapa-de-angulos.md + output/fundacao/brief-de-criativos.md
 - Formato: mapa com códigos de ângulo + brief de 12 seções com matriz dimensionada
 - Final: handoff completo para o Capitão (C2 — aprovar estratégia, step-04)
```

---

## Template de Delegação

```markdown
## DELEGAÇÃO — [Nome do Step]

**QUEM:** [Agente]
**O QUÊ:** [Task] — `[caminho/da/task.md]`
**POR QUÊ:** [Contexto estratégico em 1-2 frases]
**COM O QUÊ:**
 - [Input 1]
 - [Input 2]
 - [Input 3]
**QUANDO:** [Prazo]
**COMO:**
 - [Instrução 1]
 - [Instrução 2]
 - [Restrição/proibição]
**ENTREGA:**
 - Arquivo: [caminho/do/output.md]
 - Formato: [template usado]
 - Próximo: [próximo agente / próximo step]
```

---

## Quando Aplicar

Aplicar em TODA transição:
- Step 01 → Step 02 (Capitão → Rita, após C1)
- Step 02 → Step 03 (Rita → Helena)
- Step 04 → Step 05 (Capitão → Gustavo, após C2)
- Step 06 → Steps 07+08 (Capitão → Vitor + Sofia — dupla delegação, paralelo)
- Steps 07-08 → Step 09 (lote combinado → Vera)
- Step 09 → Step 10 (Vera → Dante)
- Step 10 → Step 11 (Dante → Capitão, C4)
- Step R2 → Step R3 (Dante → Capitão, C5)
- Step R3 → Step 05/03/02/10 (conforme rota do C5: iterar / novo ângulo / novo recon / escalar)

Cada handoff = uma delegação preenchida.

---

## O Que NÃO É Delegação

Delegação NÃO é:
- "Helena, sua vez" (sem contexto)
- "Use o output da Rita" (sem instrução)
- "Faz o brief" (sem template específico)
- "Quando puder" (sem prazo)

Se faltar QUALQUER dos 7 campos, o handoff está incompleto.

---

## Output do Handoff

A cada delegação, gerar `handoff-step-XX-to-YY.md` em `output/handoffs/` com os 7 campos preenchidos. O agente seguinte LÊ o handoff antes de qualquer outra coisa.

---

## Heurísticas

**DEL-001**: Sem 7 campos = não há delegação. O agente pode (e deve) recusar.
**DEL-002**: O CAMPO MAIS IMPORTANTE é POR QUÊ. Sem entender o contexto, o agente executa cego.
**DEL-003**: Quando o COMO virar lista de 10+ instruções, é sinal de que a task em si precisa ser quebrada.
**DEL-004**: A ENTREGA deve apontar para o próximo agente — handoff é cadeia.

---

*Handoff estruturado > pergunta repetida.*
