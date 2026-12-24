# Task: Modelar Blueprint

> **Agente:** Estêvão Estrutura 🏛️ (`agents/structure-modeler`)
> **Step do pipeline:** novo step após o step-03 da Helena, ANTES do C2 (executa em sequência após `tasks/selecionar-arquitetura.md`)
> **Output:** `output/fundacao/blueprints-arquitetura.md` (esqueletos modelados por ângulo × arquétipo × formato — um blueprint por peça-mãe)
> **Princípio:** "Preservar a FUNÇÃO de cada beat, trocar só o CONTEÚDO."

---

## Pré-condições (verificar ANTES de começar)

| Condição | Onde verificar | Se falhar |
|----------|----------------|-----------|
| Seleção de arquiteturas feita | Seção "Seleção de Arquiteturas" já escrita (task anterior) | PARAR — executar `selecionar-arquitetura.md` primeiro |
| Avatar-verbatim disponível | `output/fundacao/avatar-verbatim.md` | PARAR — sem matéria-prima do skin não há re-skin |

## Insumos

1. Seleção de arquiteturas (arquétipo escolhido por ângulo, da task anterior)
2. `pipeline/data/arquiteturas-validadas.md` — a SEQUÊNCIA DE BEATS numerada do arquétipo escolhido + variações
3. `pipeline/data/estruturas-invisiveis.yaml` — a FUNÇÃO de cada beat (id da taxonomia) + os 3 padrões de sequência
4. `output/fundacao/avatar-verbatim.md` — dores/desejos/objeções literais (skin de cada beat)
5. `output/fundacao/brief-de-criativos.md` — mecanismo/promessa/UMP por ângulo (skin do mecanismo)
6. `pipeline/data/formatos-criativos.yaml` — convenções do formato-alvo (herdadas no blueprint)
7. `pipeline/data/metodo-vvn-destilado.md` — Índice Prolífico (calibração do mecanismo)

## Passos

### 1. Para cada peça-mãe (ângulo × arquétipo × formato), puxar a espinha
Ler a SEQUÊNCIA DE BEATS numerada do arquétipo escolhido em `arquiteturas-validadas.md`. Se o arquétipo é um dos 3 com padrão de sequência pronto (Arq. 1 / 2 / 3), cruzar com o `padrao_de_sequencia` correspondente do YAML para pegar os ids de beat.

### 2. Mapear cada beat ao skin (re-skin funcional)
Usar Prompt 2 de `knowledge/prompts.md`. Para CADA beat da espinha:
1. Ler a FUNÇÃO do beat na taxonomia (o que faz na mente do lead).
2. Ler o EXEMPLO da fonte (como o campeão preencheu).
3. RE-SKINNAR preservando a função: preencher com o skin do produto (mecanismo, prova, dor do avatar-verbatim).
4. Registrar: `Nº | beat da fonte + id | função | skin: [descrição de como preencher]`.

Regras:
- O skin é uma DESCRIÇÃO de como preencher, NÃO a frase pronta (a copy é do Vitor/Sofia).
- Deixar o beat de abertura como `[SLOT DE HOOK — Gustavo preenche N variações; corpo idêntico]`, indicando o TIPO de hook do arquétipo.
- Preservar a ordem; reordenação exige motivo declarado.
- Marcar `[VERIFICAR]` em toda base factual sem lastro.

### 3. Marcar os 4 invariantes
Usar Prompt 3 (Tarefa A) de `knowledge/prompts.md`. Localizar e marcar no blueprint: (1) hook contrarian, (2) invalidação de soluções, (3) mecanismo nomeado, (4) prova + inimigo + escassez no fecho — em peça de MODO VVN (ver linha MODO do cabeçalho), o invariante 4 é cumprido por prova + justificativa do problema, sem inimigo conspiratório/escassez inflada (CONFLITO 1 de `precedencia-doutrinas.md`). Se algum estiver ausente/fraco → flag "RISCO DE VIRAR ❌" (pré-alimenta o GA-09 da Vera).

### 4. Calibrar o mecanismo pelo Índice Prolífico
Usar Prompt 3 (Tarefa B). Avaliar o MUP/MSOL re-skinado: DENTRO (real + epifania) / EXTREMO (queima em 7d) / COMUM (sem epifania). Aplicar a régua ESCAVA e naming neutro. Confirmar o framework de 3 passos (Tarefa C).

### 5. Oferecer variação (se aplicável)
Se o arquétipo tem variação relevante ao ângulo (Podcast, "fui cancelada", 1.0→2.0), registrá-la como peça-mãe alternativa.

### 6. Consolidar e gravar
Usar Prompt 4. Gravar `output/fundacao/blueprints-arquitetura.md` no template abaixo. Entregar para aprovação no C2.

## Template do Output

```markdown
# Blueprints de Arquitetura — [Produto/Campanha]

> Gerado em: [data] | Rodada: R[NN] | Autor: Estêvão Estrutura 🏛️
> Um blueprint por PEÇA-MÃE (ângulo × arquétipo × formato). As peças filhas nascem trocando só o hook.

## Seleção de Arquiteturas
[herdada da task selecionar-arquitetura.md — roteamento, justificativa, descartes]

---

## PEÇA-MÃE 1 — [CÓDIGO do ângulo] × Arq. N ([nome]) × [formato]

- ÂNGULO: [código + nome] (awareness alvo: [1-5])
- ARQUÉTIPO: Arq. N — [nome] | fonte-validação: [identificador do esqueleto na biblioteca — nicho × views × formato, como consta em arquiteturas-validadas.md]
- MODO: [VVN | Arquétipo clássico] — arbitragem CONFLITO 1 de `pipeline/data/precedencia-doutrinas.md` (sofisticação do recon × destino); em VVN, invariante 4 = prova + justificativa do problema, sem beats DEV-INIMIGO-COMUM/OFF-ESCASSEZ conspiratórios
- FORMATO: [formato-alvo] (convenções herdadas de formatos-criativos.yaml)
- MECANISMO (skin): MUP: [nome] | MSOL: [nome]

### Sequência de Beats (esqueleto mapeado ao produto)
| Nº | Beat da fonte + id | Função | Skin (como preencher com este produto) |
|----|--------------------|--------|-----------------------------------------|
| — | **[SLOT DE HOOK — Gustavo preenche; tipo: HOOK-XXX]** | fisgar em 3s | [tipo de hook indicado] |
| 2 | [beat + id] | [função] | [skin] |
| ... | ... | ... | ... |

### Checklist dos 4 Invariantes
- (1) Hook contrarian/curiosidade: [✅ beat nº / ⚠️ ausente]
- (2) Invalidação de soluções: [✅ beat nº / ⚠️ ausente]
- (3) Mecanismo nomeado (MUP/MSOL): [✅ beat nº — nome / ⚠️ fraco]
- (4) Prova + inimigo + escassez (fecho) — em modo VVN: prova + justificativa do problema: [✅ beats nº / ⚠️ ausente]
- FLAG: [nenhuma / "RISCO DE VIRAR ❌" — motivo]

### Calibração do Mecanismo (Índice Prolífico)
- Veredito: [DENTRO / EXTREMO → ação / COMUM → ação]
- ESCAVA: [real? epifania? união de mecanismos?]
- Naming neutro: [MUP/MSOL sem nome chiclete? ✓]
- [VERIFICAR]: [bases factuais que precisam de lastro]

### Framework de 3 Passos (espinha lógica)
- (1) Dor latente: [beats] | (2) Justificar o problema: [beats] | (3) Solução acreditável: [beats] ✓

### Reordenações / Variação (se houver)
- [reordenação + motivo / variação oferecida como peça-mãe alternativa]

---

## PEÇA-MÃE 2 — [...]
[repetir por ângulo × arquétipo × formato]

---

## Resumo da Rodada
| Peça-mãe | Ângulo | Arquétipo | Formato | Fonte-validação | 4 invariantes OK? |
|----------|--------|-----------|---------|-----------------|-------------------|

## Arquétipos Descartados (cross-rodada)
| Ângulo | Arquétipo | Motivo |
|--------|-----------|--------|
```

## Critérios de Qualidade (auto-verificação antes de entregar)

- [ ] Um blueprint por PEÇA-MÃE (ângulo × arquétipo × formato), não por peça filha
- [ ] Sequência de beats completa, cada beat mapeado ao skin (Nº | beat+id | função | skin)
- [ ] Slot de hook em aberto no beat de abertura (tipo indicado; corpo idêntico entre variações)
- [ ] Os 4 invariantes marcados explicitamente (✅/⚠️ com beat nº); flag "risco de virar ❌" se algum ausente
- [ ] Mecanismo calibrado pelo Índice Prolífico (DENTRO), naming neutro, `[VERIFICAR]` no que falta lastro
- [ ] Framework de 3 passos confirmado (dor latente → justificar problema → solução acreditável)
- [ ] Reordenações justificadas; variações oferecidas quando aplicável
- [ ] Skin é DESCRIÇÃO de como preencher, não copy pronta — zero hook/headline/copy escrito
- [ ] Tabela-resumo da rodada + descartes cross-rodada
