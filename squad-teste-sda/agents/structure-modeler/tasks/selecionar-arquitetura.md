# Task: Selecionar Arquitetura

> **Agente:** Estêvão Estrutura 🏛️ (`agents/structure-modeler`)
> **Step do pipeline:** novo step logo APÓS o step-03 da Helena (mapa + brief), ANTES da aprovação C2 (também re-executada no step-R3 opção "novo arquétipo" e em missões DIVERSIFICAR)
> **Output:** primeira metade de `output/fundacao/blueprints-arquitetura.md` (a seleção; a modelagem é a task seguinte)
> **Princípio:** "Não invente esqueleto — modele um campeão de 10M+ views e troque a pele."

---

## Pré-condições (verificar ANTES de começar)

| Condição | Onde verificar | Se falhar |
|----------|----------------|-----------|
| Mapa de ângulos aprovado | `output/fundacao/mapa-de-angulos.md` com ≥3 ângulos priorizados + códigos + awareness alvo | PARAR — devolver à Helena; sem ângulo×awareness não há o que rotear |
| Brief de criativos existe | `output/fundacao/brief-de-criativos.md` (formatos liberados, matriz, mecanismo por ângulo) | PARAR — devolver à Helena |
| Destino caracterizado | `output/fundacao/destino-do-clique.md` (awareness assumido, modo de CTA) | PARAR — Rita precisa concluir o step-02 |
| Avatar-verbatim existe | `output/fundacao/avatar-verbatim.md` | PARAR — sem matéria-prima do skin |

## Insumos

1. `output/fundacao/mapa-de-angulos.md` — ângulos priorizados (código + nome + awareness alvo + mecanismo/UMP + one-line pitch)
2. `output/fundacao/brief-de-criativos.md` — nicho, formatos liberados, matriz (quantas peças por ângulo×formato)
3. `output/fundacao/destino-do-clique.md` — tipo de destino, awareness assumido, modo de CTA (tease/direto)
4. `output/fundacao/avatar-verbatim.md` — dores/desejos/objeções (referência de encaixe, usada de fato na modelagem)
5. `pipeline/data/arquiteturas-validadas.md` — os 7 arquétipos, esqueletos, fontes-validação, anti-padrões
6. `pipeline/data/formatos-criativos.yaml` — formato ideal de cada arquétipo vs formatos liberados
7. `pipeline/data/estruturas-invisiveis.yaml` — taxonomia de beats (referência de fase/awareness)

## Passos

### 1. Extrair o perfil de roteamento por ângulo
Para CADA ângulo priorizado no mapa, consolidar: nicho do produto, awareness alvo do ângulo, mecanismo/UMP que ele sustenta, formatos liberados, e o modo de CTA do destino.

### 2. Rotear cada ângulo aos arquétipos candidatos
Aplicar o roteamento das 3 dimensões (usar Prompt 1 de `knowledge/prompts.md` + tabelas de `knowledge/frameworks.md §1-2`):

1. **NICHO** → tabela de roteamento macro (saúde US → Arq. 1/5; relacionamento → Arq. 2; infoproduto BR feminino → Arq. 3/7; autoridade médica → Arq. 4; produto físico → Arq. 6; palestra BR → Arq. 7).
2. **AWARENESS** → o awareness alvo do ângulo casa com o do arquétipo? Regra dura: awareness do arquétipo ≤ awareness do destino (GA-06).
3. **FORMATO** → o formato ideal do arquétipo está entre os liberados? Se não, há formato-primo? Se nenhum → descartar.

### 2b. Fallback — nicho fora da tabela (proximidade estrutural)
Se o nicho não consta do `quando_usar` de NENHUM arquétipo (ex.: SaaS, pet, educação), NÃO travar e NÃO fingir que o nicho está validado: rotear por **proximidade estrutural** (tipo de mecanismo × awareness × formato — `knowledge/frameworks.md §2`, regra de fallback). Obrigatório: incluir na Saída a marca literal `[ARQUÉTIPO NÃO VALIDADO NESTE NICHO — modelagem por proximidade estrutural]` + 1-2 linhas justificando a analogia + rastreabilidade à fonte-validação original (a validação é do esqueleto, não do nicho atual). O Capitão apresenta esse risco nominalmente no C2.

### 3. Escolher o arquétipo campeão por ângulo
Entre candidatos válidos:
- **Congruência primeiro** — o que casa mais precisamente nas 3 dimensões vence.
- **Views para desempate** — entre igualmente congruentes, o de maior escala provada entra primeiro (Arq. 1 e 2 lideram). Escala NÃO vence congruência.
- **Diversificação** — em rodada de teste, preferir arquétipos DISTINTOS entre si (evita testar a mesma espinha com roupa diferente).

Rastrear o escolhido à(s) fonte(s)-validação: identificador do esqueleto na biblioteca (nicho × views × formato, como consta em `arquiteturas-validadas.md` — ex.: "Arq. 1, variante Zumbido 11M, hack do corpo/cinematográfico").

### 4. Registrar descartes
Todo arquétipo avaliado e não escolhido entra na seção "Arquétipos Descartados" com motivo de 1 linha (nicho não casa / awareness incompatível / formato indisponível / menor escala entre válidos).

### 5. Passar para a modelagem
Concluída a seleção por ângulo, seguir IMEDIATAMENTE para `tasks/modelar-blueprint.md` (a modelagem beat-a-beat da peça-mãe entra no mesmo output).

## Saída (seção "Seleção de Arquiteturas" do blueprint)

```markdown
## Seleção de Arquiteturas — [Produto/Campanha]

> Gerado em: [data] | Rodada: R[NN] | Autor: Estêvão Estrutura 🏛️

### Roteamento por Ângulo
| Ângulo (código) | Nicho | Awareness alvo | Formato liberado | Arquétipo escolhido | Fonte-validação (views) |
|-----------------|-------|----------------|------------------|---------------------|-------------------------|
| [CÓDIGO] | [nicho] | [1-5] | [formato] | Arq. N — [nome] | [identificador do esqueleto: nicho × views × formato] |

### Justificativa por Ângulo
#### [CÓDIGO] → Arq. N ([nome])
- NICHO: [por que casa]
- AWARENESS: [por que casa; awareness arquétipo ≤ awareness destino ✓]
- FORMATO: [ideal do arquétipo ∈ liberados ✓ / adaptação para formato-primo]
- DESEMPATE (se houve): [congruência / views]
- FALLBACK (só se nicho fora da tabela): [ARQUÉTIPO NÃO VALIDADO NESTE NICHO — modelagem por proximidade estrutural] + justificativa da analogia
[repetir por ângulo]

### Arquétipos Descartados
| Ângulo | Arquétipo | Motivo do descarte |
|--------|-----------|--------------------|
```

## Critérios de Qualidade (auto-verificação antes de passar à modelagem)

- [ ] Cada ângulo priorizado roteado com as 3 dimensões explícitas (nicho × awareness × formato)
- [ ] Arquétipo escolhido rastreado à fonte-validação (identificador do esqueleto na biblioteca: nicho × views × formato, como consta em `arquiteturas-validadas.md`)
- [ ] Awareness do arquétipo ≤ awareness do destino (pré-validação do GA-06)
- [ ] Formato do arquétipo ∈ formatos liberados (ou adaptação para formato-primo justificada)
- [ ] Descartes registrados com motivo
- [ ] Em re-execução (R3/DIVERSIFICAR): só arquétipos NÃO testados entram como novos; exauridos marcados (Loop de Morte — trocar arquétipo mantendo a promessa)
- [ ] Zero copy/beat mapeado ainda (a modelagem é a próxima task)
