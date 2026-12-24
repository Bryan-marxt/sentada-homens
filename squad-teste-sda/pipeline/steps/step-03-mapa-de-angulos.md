---
execution: inline
agent: angle-strategist
inputFile:
  - output/fundacao/briefing-calibrado.md
  - output/fundacao/recon-criativos.md
  - output/fundacao/avatar-verbatim.md
  - output/fundacao/destino-do-clique.md
outputFile:
  - output/fundacao/mapa-de-angulos.md
  - output/fundacao/brief-de-criativos.md   # inclui o dimensionamento da matriz (quantas peças, formatos, ângulos)
---

# Step 03: Mapa de Ângulos + Brief de Criativos

Helena Ângulo transforma a fundação da Rita em plano de ataque: cruza os 14 arquétipos de ângulo (13 de headline + Switch Sides) × awareness × 6 eixos de variação × FORMATO, prioriza ≥3 ângulos com códigos de 3 letras, dimensiona a matriz pela matemática do teste e redige o brief que Estêvão, Gustavo, Vitor, Sofia, Dante e Vera consomem na rodada. Helena DECIDE onde atirar — não escreve peça, não gera hook, não faz arte. Hierarquia: ideia > headline > creative.

## Context Loading

Carregar ANTES de executar:

- Os 4 inputs da fundação (frontmatter) — briefing calibrado + 3 outputs da Rita
- `agents/angle-strategist/knowledge/frameworks.md` — os 13 ângulos de headline + o arquétipo Switch Sides (14 no total), essência de MECANISMOS (UMP/UMS, Big Marketing Idea), awareness Schwartz → família de ângulo, 6 eixos, FORMATO como dimensão, DIC, matemática do teste
- `pipeline/data/formatos-criativos.yaml` — dados canônicos dos formatos (nicho×awareness) — a dimensão FORMATO da matriz
- `pipeline/data/makepeace-177-destilado.md` — princípio-mãe Dominant Emotion (M-00, PASSO 0) e o arquétipo Switch Sides / Anti-categoria (M-08/M-09)
- `pipeline/data/metodologia-copy10x.md` — decisão vender-clique-vs-solução amarrada ao destino (§1.2)
- `agents/angle-strategist/knowledge/prompts.md` — prompts operacionais de avaliação de ângulo, dimensionamento e brief
- `agents/angle-strategist/knowledge/examples.md` — precedentes de calibragem (Opal Beauty = erro de awareness, etc.)
- Tasks: `agents/angle-strategist/tasks/mapa-de-angulos.md`, `agents/angle-strategist/tasks/dimensionar-matriz.md`, `agents/angle-strategist/tasks/brief-de-criativos.md`
- `pipeline/data/angulos-headline.yaml` — dados canônicos dos 13 ângulos com códigos-base (fonte dos códigos)
- `pipeline/data/eixos-de-variacao.yaml` — 6 eixos (EIX-01..06) + regras de awareness + lógica de dimensionamento
- `pipeline/data/formatos-plataforma.yaml` — specs por plataforma (seção 9 do brief)
- `pipeline/data/benchmarks-ads.yaml` — CPC mediana quando o comandante não informou na pergunta 7
- `pipeline/data/tone-of-voice.md` — paleta de registros para a seção 11 (TOM) do brief
- `pipeline/data/playbook-saude.md` — somente em campanhas de saúde/suplemento/estética/emagrecimento (fonte de ângulos do nicho; insumo 10 da task mapa)
- `pipeline/protocols/nomenclatura.md` — regras dos códigos de 3 letras (base do GA-07)

## Execução

### 0. Pré-condições (verificar ANTES de começar)

| Condição | Onde verificar | Se falhar |
|----------|----------------|-----------|
| GA-01 verificação B PASS | `output/fundacao/destino-do-clique.md` com os 5 campos + registro em `pipeline.gates_log` | PARAR — devolver ao Capitão; sem destino não há mapa |
| C1 aprovado | `STATE.json` → `checkpoints_approved` contém C1 | PARAR — devolver ao Capitão |
| Recon completo | `recon-criativos.md` + `avatar-verbatim.md` existem | PARAR — Rita precisa concluir o step-02 |
| Economia do teste presente | Seção 7 do briefing (budget + CPA/CPL; CPC real ou mediana) | PARAR — sem pergunta 7 não existe teto de decisões |

### 1. Mapa de ângulos (task `mapa-de-angulos.md`)

1. **Extrair o perfil estratégico**: awareness dominante (com evidência do recon), sofisticação, mecanismo/promessa/CTA do destino, ângulos saturados no recon-criativos.
2. **Avaliar os 14 arquétipos (13 + Switch Sides), um a um**, nos 5 critérios: (a) compatibilidade de awareness — regra dura: awareness do criativo ≤ awareness do destino (pré-GA-06); (b) veto de sofisticação — 4-5 veta promessa direta (e exige ao menos um Switch Sides / opção 3); (c) sustentação pelo destino; (d) saturação — ângulo martelado só entra com eixo de diferenciação explícito; (e) matéria-prima — existe quote/prova do recon que o alimente?
3. **Priorizar 3-5 ângulos** (mínimo 3 — exigência do GA-03) de famílias emocionais DISTINTAS, cada um com mecanismo/UMP que sustenta, awareness alvo, emoção dominante ativada, 2-3 eixos recomendados, formato(s) de maior fit por nicho×awareness (de `pipeline/data/formatos-criativos.yaml`, restritos aos liberados na pergunta 5), evidência do recon e one-line pitch <30s (ideia, NÃO headline).
4. **Atribuir códigos de 3 letras** conforme `pipeline/protocols/nomenclatura.md` e registrar a tabela "Códigos de Ângulo" — a ÚNICA fonte válida dos códigos da campanha (Dante depende dela no GA-07). Código estável entre rodadas.
5. **Registrar descartes**: todo ângulo não priorizado entra em "Ângulos Fora da Rodada" com motivo de 1 linha. Descarte silencioso não existe.
6. **Gravar** `output/fundacao/mapa-de-angulos.md` no template da task.

### 2. Dimensionamento da matriz (task `dimensionar-matriz.md`)

A conta em 6 passos, POR EXTENSO (verificável pelo comandante no C2):

```
1. CLIQUES ESPERADOS = BUDGET ÷ CPC (sem CPC → mediana de benchmarks-ads.yaml, citada)
2. TETO DE DECISÕES  = CLIQUES ÷ 800 (arredondar PARA BAIXO)
3. CÉLULAS DE TESTE  = ângulos priorizados × formatos liberados — SEMPRE ≤ teto
                       (estourou → cortar FORMATOS ou ÂNGULOS, nunca a régua de 800)
4. PEÇAS POR CÉLULA  = vídeo: 1 corpo × ≥3 hooks (GA-03); imagem: N conceitos × versões
                       + REGRA DO PAR: toda peça intrigante nasce pareada com versão safe
5. TOTAL DO LOTE     ≥ 30 peças (budget não banca → exceção registrada com risco
                       e alternativas, decidida no C2 — a régua de 800 NUNCA reduz)
6. CHECAGEM FINAL    = budget/célula ÷ CPC ≥ 800 cliques/célula (não deu → voltar ao passo 3)
```

Regras de variação: 1 fator por vez; ordem 1º ângulo → 2º hook → 3º eixos de execução; 2-3 eixos priorizados por rodada, declarados. Formatos: SOMENTE os liberados na pergunta 5. Modo `imagem_only`/`video_only` → matriz só com o formato do modo.

### 3. Brief de criativos (task `brief-de-criativos.md`)

Preencher as **12 seções** — nenhuma vazia; se faltar insumo, a seção declara a lacuna e quem a resolve:

(1) Identidade da Campanha · (2) Avatar (verbatims) · (3) Promessa Central · (4) Mecanismo do Destino (UMP/UMS, o que o anúncio revela) · (5) Awareness + Sofisticação · (6) Ângulos Escolhidos (códigos da tabela canônica) · (7) Eixos de Variação da Rodada · (8) Formatos Disponíveis · (9) Plataformas e Specs · (10) Claims Permitidos e Proibidos (todo claim com fonte do recon — pré-GA-05) · (11) Tom de Voz e Modo de CTA · (12) Dimensionamento da Matriz (tabela completa + conta por extenso).

Cada seção termina com **"O QUE ISSO PROÍBE"** (1-2 linhas que blindam a produção contra o desvio mais provável).

### 4. Entrega

Gravar `output/fundacao/brief-de-criativos.md` e entregar os 2 outputs (mapa + brief) ao Estêvão Estrutura 🏛️ (`agents/structure-modeler`, step-03b), que modela as arquiteturas beat-a-beat por ângulo×awareness×formato ANTES do C2. O fluxo v2.0 é **Helena → Estêvão → C2**: Helena decide ONDE atirar, Estêvão decide COM QUAL ESQUELETO, e só então o Capitão conduz a aprovação CONJUNTA no C2 (step-04) — recon + mapa + brief/matriz + arquiteturas juntos. Helena não entrega ao Capitão diretamente para o C2, nem apresenta ao comandante.

## Veto Conditions

Rejeitar e refazer se QUALQUER uma for verdadeira:

1. `destino-do-clique.md` ausente ou incompleto (GA-01 verificação B) — Helena executou sem destino caracterizado
2. Briefing sem a pergunta 7 (budget/CPC) e Helena dimensionou por chute em vez de devolver ao Capitão
3. Menos de 3 ângulos priorizados, OU ângulos priorizados da mesma família emocional (micro-variações fantasiadas de ângulos)
4. Qualquer ângulo priorizado sem awareness alvo declarado, OU com awareness > awareness do destino (violação pré-GA-06)
5. Sofisticação 4-5 com promessa direta no mapa ou no brief
6. Matriz com mais células que o teto de decisões, OU célula com <800 cliques previstos sem exceção registrada
7. Matriz com formato NÃO liberado na pergunta 5 do briefing
8. Tabela "Códigos de Ângulo" ausente, com colisão, ou com código reciclado com significado diferente de rodada anterior
9. Claim na seção 10 sem fonte do recon (pré-GA-05)
10. QUALQUER headline, hook ou peça pronta no mapa ou no brief — Helena invadiu função dos autores
11. Ângulo descartado sem motivo registrado

## Quality Criteria

- [ ] Os 14 arquétipos (13 + Switch Sides) avaliados nos 5 critérios (tabela completa, nenhum pulado); em sofisticação 4-5, ao menos um Switch Sides / opção 3 avaliado
- [ ] ≥3 ângulos priorizados de famílias distintas — cada um com awareness alvo, mecanismo/UMP, eixos recomendados, evidência do recon e one-line pitch <30s
- [ ] Awareness de todo priorizado ≤ awareness do destino (pré-validação do GA-06)
- [ ] Tabela "Códigos de Ângulo" completa, sem colisão, derivada conforme `pipeline/protocols/nomenclatura.md`, estável com rodadas anteriores
- [ ] Ângulos descartados listados com motivo de 1 linha
- [ ] Dimensionamento com a conta POR EXTENSO (passos 1-6); células ≤ teto; cliques/célula ≥ 800
- [ ] Matriz cumpre o desenho do GA-03: ≥30 peças (ou exceção registrada com risco + alternativas), ≥3 ângulos, ≥3 hooks por corpo de vídeo, 100% dos intrigantes pareados com versão safe
- [ ] Formatos da matriz = somente os liberados na pergunta 5; eixos priorizados (2-3) declarados
- [ ] Brief com as 12 seções preenchidas, cada uma com "O QUE ISSO PROÍBE"; lacunas declaradas com dono
- [ ] Todo claim da seção 10 com fonte; modo GA-05 (PADRÃO/CONSERVADOR) declarado
- [ ] Zero headline, hook ou peça pronta nos 2 documentos
- [ ] Em re-execução (C5 rota "novo ângulo" / missão DIVERSIFICAR): só ângulos NÃO testados entram como novos; exauridos marcados; códigos herdados
