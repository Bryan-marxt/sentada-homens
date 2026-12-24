---
execution: inline
agent: structure-modeler
inputFile:
  - output/fundacao/brief-de-criativos.md
  - output/fundacao/mapa-de-angulos.md
  - output/fundacao/destino-do-clique.md
  - output/fundacao/avatar-verbatim.md
  - output/fundacao/briefing-calibrado.md   # sofisticação 1-5 do recon — exigida pela arbitragem de modo (CONFLITO 1)
# Inputs condicionais (só existem em re-execução — rota (e) do R3 / missão DIVERSIFICAR):
#   output/rodada-NN/diagnostico-performance.md — qual arquétipo saturou e por quais sinais
#   output/rodada-NN/matriz-de-teste.md — arquétipos já testados por linha da matriz
outputFile:
  - output/fundacao/blueprints-arquitetura.md   # esqueletos beat-a-beat por ângulo × arquétipo × formato (um blueprint por peça-mãe)
---

# Step 03b: Modelagem de Arquitetura — Blueprints Beat-a-Beat

Estêvão Estrutura entra logo APÓS o mapa de ângulos da Helena (step-03) e ANTES da aprovação C2 (step-04). Dado o mapa de ângulos + o brief de criativos + o destino + o avatar-verbatim, Estêvão SELECIONA a(s) arquitetura(s) validada(s) da biblioteca de esqueletos campeões (`arquiteturas-validadas.md`, 7 arquétipos) que melhor casa(m) com ângulo × awareness × formato e faz a MODELAGEM: engenharia reversa do esqueleto vencedor → re-skin para o produto atual, mapeando cada beat (taxonomia de 52 beats em `estruturas-invisiveis.yaml`) ao skin do produto. Entrega um **blueprint beat-a-beat preenchível por peça-mãe** (ângulo × arquétipo × formato), com os 4 invariantes marcados e o slot de hook em aberto. Estêvão NÃO escreve copy, hook ou headline — entrega o esqueleto mapeado. Filosofia: "Não invente esqueleto — modele um campeão de 10M+ views e troque a pele."

## Context Loading

Carregar ANTES de executar:

- Os inputs da fundação (frontmatter) — mapa de ângulos + brief de criativos da Helena, destino e avatar-verbatim da Rita, e `output/fundacao/briefing-calibrado.md` (sofisticação 1-5 diagnosticada no recon — insumo da arbitragem de modo)
- `pipeline/data/precedencia-doutrinas.md` — CONFLITO 1: decidir e declarar o modo (VVN | clássico) por peça-mãe, cruzando sofisticação do recon × destino de confiança
- `agents/structure-modeler/knowledge/frameworks.md` — roteamento nicho × awareness × formato → arquétipo, os 4 INVARIANTES, método de re-skin preservando a função de cada beat, calibração pelo Índice Prolífico
- `agents/structure-modeler/knowledge/examples.md` — modelagens completas (re-skin do Arq. 1 Intestino 15M, Arq. 3 Podcast BR, Arq. 5 Wiki-how) beat a beat
- `agents/structure-modeler/knowledge/prompts.md` — prompts operacionais de seleção e modelagem
- Tasks: `agents/structure-modeler/tasks/selecionar-arquitetura.md`, `agents/structure-modeler/tasks/modelar-blueprint.md`
- `pipeline/data/arquiteturas-validadas.md` — dados canônicos: 7 arquétipos + esqueletos numerados + quando usar + fontes-validação (views) + variações + anti-padrões (❌) + SÍNTESE (os 4 invariantes)
- `pipeline/data/estruturas-invisiveis.yaml` — 52 beats (10 hook + 20 mecanismo + 8 prova + 14 oferta/cta) com id, função, quando_usar, sinais e exemplos; + 3 padrões de sequência prontos (fonte dos ids de beat)
- `pipeline/data/formatos-criativos.yaml` — 15 formatos + Reaction Ads com quando_usar e convenções (confirmar que o formato do arquétipo está entre os liberados)
- `pipeline/data/metodo-vvn-destilado.md` — Índice Prolífico (régua ESCAVA), o que queima o mecanismo (calibração de MUP/MSOL)
- **Em re-execução (rota (e) do R3 / DIVERSIFICAR)**: `output/rodada-NN/diagnostico-performance.md` (qual arquétipo saturou e por quais sinais) e `output/rodada-NN/matriz-de-teste.md` (arquétipos já testados por linha da matriz) — ANTES de rotear, listar os testados (matriz) e os saturados (diagnóstico R2), marcá-los como EXAURIDOS na tabela de descartes e rotear apenas entre os NÃO testados, mantendo a promessa da peça (trocar esqueleto, não promessa). Sem estes arquivos na mesa, a re-execução não roteia de memória de sessão.

## Execução

### 0. Pré-condições (verificar ANTES de começar)

| Condição | Onde verificar | Se falhar |
|----------|----------------|-----------|
| step-03 completo | `mapa-de-angulos.md` + `brief-de-criativos.md` existem | PARAR — Helena precisa concluir o mapa e o brief |
| ≥3 ângulos priorizados com awareness alvo | `mapa-de-angulos.md` → "Ângulos Priorizados" | PARAR — sem ângulo×awareness não há o que rotear |
| GA-01 verificação B PASS | `destino-do-clique.md` com os 5 campos + `pipeline.gates_log` | PARAR — sem destino não há awareness/CTA-teto para o arquétipo (pré-GA-06) |
| Formatos liberados declarados | `brief-de-criativos.md` → seção 8 (Formatos Disponíveis) | PARAR — sem formatos liberados não se cruza a dimensão FORMATO |

### 1. Seleção de arquitetura (task `selecionar-arquitetura.md`)

Para CADA ângulo priorizado no mapa da Helena:

1. **Extrair os 3 eixos de roteamento**: nicho (do brief/destino), awareness alvo do ângulo (herdado do mapa) e formato(s) liberado(s) (seção 8 do brief × `formatos-criativos.yaml`).
2. **Rotear ângulo → arquétipo(s) candidato(s)** cruzando os 3 eixos (regra de roteamento de `frameworks.md`): saúde física US → Arq. 1/5; relacionamento/habilidade social → Arq. 2; infoproduto BR feminino → Arq. 3/7; autoridade médica → Arq. 4; produto físico/dispositivo → Arq. 6; palestra/aula ao vivo BR → Arq. 7. Awareness e formato refinam o candidato.
3. **Escolher o arquétipo campeão** entre os candidatos válidos: congruência (nicho × awareness × formato) primeiro; entre válidos, o de MAIOR escala provada entra na frente (Arq. 1 e 2 são os mais provados). Escala NÃO vence congruência.
4. **Rastrear a escolha** à(s) fonte(s)-validação: identificador do esqueleto na biblioteca (nicho × views × formato, como consta em `arquiteturas-validadas.md` — ex.: "Arq. 1, variante Zumbido 11M, hack do corpo/cinematográfico").
5. **Registrar os descartes**: todo arquétipo candidato recusado entra com motivo (nicho não casa / awareness incompatível / formato indisponível / menor escala entre válidos). Descarte silencioso não existe.
6. **FALLBACK — nicho fora da tabela (NUNCA travar):** se o nicho da campanha não consta do `quando_usar` de NENHUM arquétipo (ex.: SaaS, moda, pet, educação), Estêvão roteia por **PROXIMIDADE ESTRUTURAL** (awareness × formato × tipo de mecanismo — regra completa em `frameworks.md` §2, ex.: SaaS B2B com dor latente ≈ Arq. 1 causa-raiz adaptado; moda/estética ≈ Arq. 2 ritual/segredo). Obrigações: (a) marcar o blueprint com a marca literal `[ARQUÉTIPO NÃO VALIDADO NESTE NICHO — modelagem por proximidade estrutural]` + justificativa da analogia; (b) manter a rastreabilidade à fonte-validação original (a validação é do esqueleto, não do nicho atual); (c) o Capitão apresenta esse risco NOMINALMENTE no C2 para aprovação explícita do comandante. Proibido travar o pipeline por nicho não listado; proibido omitir a marca e fingir validação que não existe.

### 2. Modelagem do blueprint (task `modelar-blueprint.md`)

Para CADA peça-mãe (ângulo × arquétipo × formato):

1. **Pegar a SEQUÊNCIA numerada do arquétipo** de `arquiteturas-validadas.md` (o esqueleto validado).
2. **Mapear cada beat ao skin do produto**: uma linha por beat — `nº | beat da fonte + id (estruturas-invisiveis.yaml) | função | skin: como se preenche com este produto/mecanismo/prova` (matéria-prima do avatar-verbatim).
3. **Marcar os 4 INVARIANTES explicitamente**: onde está (a) o hook contrarian/curiosidade, (b) a invalidação de soluções antes de vender, (c) o mecanismo nomeado (MUP/MSOL), (d) prova + inimigo comum + escassez no fecho — em peça de MODO VVN (declarado na linha MODO do cabeçalho, arbitragem CONFLITO 1 de `precedencia-doutrinas.md`: sofisticação 4-5 do recon ou destino de confiança), o invariante (d) é cumprido por prova + justificativa do problema, sem inimigo conspiratório/escassez inflada; nunca misturar os dois modos na mesma peça. Cada invariante ausente vira flag "risco de virar ❌" (pré-alimenta o GA-09 da Vera).
4. **Deixar o slot de hook em aberto**: o beat de abertura (fase_abertura_hook) aparece como `[SLOT DE HOOK — Gustavo preenche N variações; corpo idêntico]` — o corpo do esqueleto é idêntico entre as N peças filhas.
5. **Calibrar o mecanismo (MUP/MSOL) pelo Índice Prolífico** (`metodo-vvn-destilado.md`): declarar por que o mecanismo re-skinado cai DENTRO do índice (real + epifania — nem nome-chiclete impossível que queima em ~7 dias, nem comum demais sem epifania). Marcar `[VERIFICAR]` em qualquer base factual sem lastro.
6. **Justificar reordenações**: se algum beat foi movido/fundido, declarar o motivo explicitamente (ex.: fusão de Beats 6+13 na variação Próstata). A ordem do esqueleto é o que faz funcionar.

### 3. Entrega

Gravar `output/fundacao/blueprints-arquitetura.md` — um blueprint por peça-mãe (ângulo × arquétipo × formato), sequência de beats mapeada, 4 invariantes marcados, slot de hook variável, descartes registrados. Se algum blueprint carrega a marca `[ARQUÉTIPO NÃO VALIDADO NESTE NICHO — modelagem por proximidade estrutural]`, essa marca segue para o C2 e o Capitão apresenta o risco NOMINALMENTE ao comandante (não pode ser diluído no resumo). Entregar ao Capitão para aprovação CONJUNTA no C2 (step-04): recon + ângulos + **arquiteturas** + matriz + formatos são aprovados JUNTOS. Estêvão não apresenta ao comandante diretamente; o Capitão conduz.

## Veto Conditions

Rejeitar e refazer se QUALQUER uma for verdadeira:

1. `mapa-de-angulos.md` ou `brief-de-criativos.md` ausente/incompleto — Estêvão executou sem o mapa de ângulos da Helena
2. Nenhum arquétipo selecionado para algum ângulo priorizado (todo ângulo priorizado precisa de ≥1 arquétipo — nicho fora da tabela NÃO justifica ausência: existe a regra de fallback por proximidade estrutural)
3. Arquétipo escolhido SEM cruzar os 3 eixos (nicho × awareness × formato) — escolha por gosto viola o roteamento. EXCEÇÃO DECLARADA: quando o nicho não consta do `quando_usar` de nenhum arquétipo, o Eixo 1 é substituído pela proximidade estrutural (awareness × formato × tipo de mecanismo) e isso NÃO é veto — desde que a marca `[ARQUÉTIPO NÃO VALIDADO NESTE NICHO — modelagem por proximidade estrutural]` esteja no blueprint
3b. Fallback de proximidade estrutural usado SEM a marca literal no blueprint, OU marca presente sem justificativa da analogia, OU risco não apresentado nominalmente no C2 — fingir validação que não existe é veto
4. Arquétipo escolhido com awareness incompatível com o do ângulo (herdado do mapa) OU > awareness do destino (violação pré-GA-06)
5. Arquétipo modelado com formato NÃO liberado na seção 8 do brief (ex.: Arq. 6 direct-to-checkout quando o destino é VSL tease)
6. Blueprint sem TODOS os 4 invariantes presentes e marcados para pelo menos ≥1 arquétipo por ângulo (hook contrarian / invalidação / mecanismo nomeado / prova+inimigo+escassez) — flag estrutural obrigatória. EXCEÇÃO: peça em modo VVN declarado (linha MODO do cabeçalho) cumpre o invariante 4 via prova + justificativa do problema (CONFLITO 1 de `precedencia-doutrinas.md`) — a ausência de inimigo comum/escassez NÃO é veto nesse modo
7. Arquétipo sem rastreabilidade à fonte-validação (identificador do esqueleto na biblioteca: nicho × views × formato, como consta em `arquiteturas-validadas.md`)
8. Slot de hook PREENCHIDO por Estêvão (roubou a variável de teste do Gustavo) OU qualquer copy/hook/headline escrito no blueprint
9. Mecanismo (MUP/MSOL) modelado fora do Índice Prolífico sem calibração declarada
10. Blueprint por peça filha em vez de por peça-mãe (desperdiça a economia do corpo modular)
11. Arquétipo descartado sem motivo registrado, OU reordenação de beat sem justificativa

## Quality Criteria

- [ ] Cada ângulo priorizado com ≥1 arquétipo selecionado por cruzamento explícito nicho × awareness × formato (ou, se nicho fora da tabela, por proximidade estrutural declarada)
- [ ] Se houve fallback de proximidade estrutural: marca `[ARQUÉTIPO NÃO VALIDADO NESTE NICHO — modelagem por proximidade estrutural]` no blueprint, analogia justificada e risco sinalizado para apresentação nominal no C2
- [ ] Cada arquétipo escolhido rastreado à(s) fonte(s)-validação (identificador do esqueleto na biblioteca: nicho × views × formato) de `arquiteturas-validadas.md`
- [ ] Arquétipos descartados listados com motivo
- [ ] Awareness do arquétipo compatível com o do ângulo (herdado do mapa) e ≤ awareness do destino (pré-validação do GA-06)
- [ ] Formato do arquétipo ∈ formatos liberados na seção 8 do brief (cruzado com `formatos-criativos.yaml`)
- [ ] Blueprint por peça-mãe (ângulo × arquétipo × formato), não por peça filha
- [ ] Sequência de beats numerada, cada beat mapeado ao skin do produto (nº | beat+id | função | skin)
- [ ] Os 4 INVARIANTES marcados explicitamente em ≥1 arquétipo por ângulo (hook contrarian / invalidação / mecanismo nomeado / prova+inimigo+escassez — em modo VVN, o 4º = prova + justificativa do problema) — pré-alimenta o GA-09
- [ ] Slot de hook deixado em aberto no beat de abertura (Gustavo preenche; corpo idêntico entre variações)
- [ ] Mecanismo (MUP/MSOL) calibrado pelo Índice Prolífico — DENTRO (real + epifania), com `[VERIFICAR]` no que não tem lastro
- [ ] Reordenações de beat (se houver) justificadas explicitamente
- [ ] Zero copy, hook ou headline escrito — só o esqueleto mapeado
