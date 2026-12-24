# Task: Brief de Criativos

> **Agente:** Helena Ângulo 🧭 (`agents/angle-strategist`)
> **Step do pipeline:** step-03-mapa-de-angulos (última entrega do step; aprovado junto com o mapa no C2)
> **Output:** `output/fundacao/brief-de-criativos.md`
> **Princípio:** "Com o brief certo, o autor MONTA — não interpreta."

---

## O que o brief é (e o que não é)

O brief de criativos é o documento único que Estêvão (arquitetura), Gustavo (hooks), Vitor (vídeo), Sofia (imagem), Dante (matriz/plano) e Vera (review) consomem na rodada. Ele consolida briefing calibrado + recon + mapa de ângulos + dimensionamento em instruções MONTÁVEIS. Ele NÃO contém headlines, hooks nem peças — contém os limites dentro dos quais as peças nascem. Cada seção termina com **"O QUE ISSO PROÍBE"**: 1-2 linhas que blindam a produção contra o desvio mais provável daquela seção. No fluxo v2.0, o brief é o insumo do **Estêvão Estrutura 🏛️** (novo step logo após o step-03, antes do C2), que escolhe o arquétipo de esqueleto por ângulo×awareness×formato.

## Pré-condições

1. `tasks/mapa-de-angulos.md` executada → mapa gravado com tabela de códigos
2. `tasks/dimensionar-matriz.md` executada → matriz calculada com a conta por extenso
3. Os 4 insumos da fundação disponíveis (briefing + 3 outputs da Rita)

## Passos

1. Consolidar as fontes (usar Prompt 7 de `knowledge/prompts.md`).
2. Preencher as 12 seções do template abaixo — NENHUMA fica vazia; se faltar insumo, a seção declara a lacuna e quem a resolve.
3. Validar claims: todo claim listado na seção 10 tem fonte do recon; claim sem fonte NÃO entra (pré-validação do GA-05).
4. Validar congruência: toda instrução respeita awareness do criativo ≤ awareness do destino (pré-validação do GA-06).
5. Gravar `output/fundacao/brief-de-criativos.md` e entregar mapa + brief ao **Estêvão Estrutura 🏛️** (`agents/structure-modeler`, step-03b), que modela as arquiteturas ANTES do C2. O Capitão conduz a aprovação conjunta no C2 (recon + mapa + brief/matriz + arquiteturas) — fluxo v2.0 **Helena → Estêvão → C2**; Helena nunca apresenta direto ao comandante.

## Template do Output (12 seções)

```markdown
# Brief de Criativos — [Produto/Campanha]

> Gerado em: [data] | Rodada: R[NN] | Autor: Helena Ângulo 🧭
> Aprovação: pendente C2 | Consumidores: Estêvão, Gustavo, Vitor, Sofia, Dante, Vera

## 1. Identidade da Campanha
- PRODUTO/OFERTA: [nome + 1 linha do que é]
- TIPO DE MISSÃO: [LANÇAR / ITERAR / ESCALAR / DIVERSIFICAR]
- RODADA: R[NN] | MODO DO PIPELINE: [default / imagem_only / video_only]
- EMOÇÃO DOMINANTE (PASSO 0): [a emoção residente do avatar que rege todo o lote — makepeace M-00]
- ABORDAGEM DE COPY: [VENDER O CLIQUE / VENDER A SOLUÇÃO] — pelo destino do clique (copy10x §1.2)
**O QUE ISSO PROÍBE:** [ex.: "peças fora do escopo da missão — ESCALAR não abre ângulo novo; abordagem incongruente com o destino (vender solução para destino advertorial)"]

## 2. Avatar
- QUEM É: [demografia + psicografia em 3-5 linhas, de avatar-verbatim.md]
- TOP DORES (verbatim): [3-5 quotes literais com aspas]
- TOP DESEJOS (verbatim): [3-5 quotes literais]
- TOP OBJEÇÕES (verbatim): [3-5 quotes — matéria dos reply videos e pares safe]
**O QUE ISSO PROÍBE:** [ex.: "parafrasear a dor — usar a linguagem do avatar, não a nossa"]

## 3. Promessa Central
- A PROMESSA: [1 frase — específica + crível]
- MAGNITUDE PERMITIDA: [claim conservador vs agressivo, conforme EIX-04 e verificabilidade]
**O QUE ISSO PROÍBE:** [ex.: "promessa acima da que o destino sustenta"]

## 4. Mecanismo do Destino
- UMP (causa real do problema): [1 linha — como caracterizado em destino-do-clique.md]
- UMS (por que esta solução funciona): [1 linha]
- NOME DO MECANISMO: [se nomeado; se não, registrar decisão de renomear ou não]
- O QUE O ANÚNCIO REVELA: [só UMP como curiosidade / UMP+UMS / nada — conforme modo de CTA]
**O QUE ISSO PROÍBE:** [ex.: "revelar o UMS no criativo quando o CTA é tease"]

## 5. Awareness + Sofisticação
- AWARENESS DOMINANTE: [1-5 + evidência] | AWARENESS DO DESTINO: [1-5]
- SOFISTICAÇÃO: [1-5 + efeito prático]
- REGRA DE OURO: awareness do criativo ≤ [nível do destino]
**O QUE ISSO PROÍBE:** [ex.: "sofisticação 4: promessa direta vetada em todo o lote"]

## 6. Ângulos Escolhidos
[tabela do mapa: CÓDIGO | ângulo | emoção dominante | awareness alvo | FORMATO(S) | MODO | mecanismo que sustenta | one-line pitch]
- MODO DE DOUTRINA por ângulo: [VVN / arquétipo clássico] — regra: sofisticação 4-5 OU destino de confiança → VVN; sof. 1-3 com prova → clássico permitido; NUNCA misturar modos na mesma peça `[fonte: pipeline/data/precedencia-doutrinas.md CONFLITO 1]` — a Vera valida o modo declarado no step-09
- TABELA CANÔNICA DE CÓDIGOS: ver output/fundacao/mapa-de-angulos.md (fonte única — GA-07)
- FORMATO POR ÂNGULO: de `pipeline/data/formatos-criativos.yaml`, restrito aos liberados (seção 8) — insumo do Estêvão para rotear arquétipo×formato
- NÍVEIS DE FORMATO: a coluna FORMATO(S) usa o formato NARRATIVO (formatos-criativos.yaml); cada um declara o código de PRODUÇÃO (UGC/RPL/RTE/VAD/SLS/IMG/CAR — nomenclatura.md) em que roda — o ID da peça e a seção 8 usam SÓ códigos de produção
**O QUE ISSO PROÍBE:** "peça fora dos ângulos listados; código inventado fora da tabela; formato fora do proposto no mapa"

## 7. Eixos de Variação da Rodada
- EIXOS PRIORIZADOS: [2-3 de pipeline/data/eixos-de-variacao.yaml, com os valores a testar]
- INVARIANTES: qualificação e USP fixas; [bloco fixo do corpo, se houver]
**O QUE ISSO PROÍBE:** "variar 2 fatores na mesma comparação"

## 8. Formatos Disponíveis (pergunta 5)
- LIBERADOS: [códigos de PRODUÇÃO: UGC/RPL/RTE/VAD/SLS/IMG/CAR + capacidade real que os libera — os formatos NARRATIVOS da seção 6 rodam dentro destes códigos]
- CORTADOS: [código + motivo — ex.: "RTE: sem loja física"]
**O QUE ISSO PROÍBE:** "peça em formato cortado — não existe exceção criativa"

## 9. Plataformas e Specs
- PLATAFORMAS: [META/TIKTOK/YOUTUBE + placements]
- SPECS: consultar pipeline/data/formatos-plataforma.yaml [durações, aspect ratio, safe zones]
**O QUE ISSO PROÍBE:** [ex.: "vídeo >30s de decisão para TikTok; texto fora de safe zone"]

## 10. Claims Permitidos e Proibidos
| Claim | Fonte (recon/material) | Onde pode aparecer |
|-------|------------------------|--------------------|
- MODO GA-05: [PADRÃO / CONSERVADOR] — [efeitos: blocklist estendida, zero before/after etc.]
- PROIBIDOS NESTE NICHO×PLATAFORMA: consultar pipeline/data/compliance-claims.yaml
**O QUE ISSO PROÍBE:** "claim sem fonte — é CORTADO pela Vera, não suavizado"

## 11. Tom de Voz e Modo de CTA
- TOM: [3-5 adjetivos + referência: pipeline/data/tone-of-voice.md]
- MODO DE CTA: [TEASE / DIRETO / EDITORIAL / PARTICIPAÇÃO / CONVERSACIONAL — do destino]
- CTA-PADRÃO: [instrução, não frase pronta — ex.: "convidar a assistir, sem revelar produto"]
**O QUE ISSO PROÍBE:** [ex.: "CTA de compra direta quando o destino é VSL (tease)"]

## 12. Dimensionamento da Matriz
[tabela completa da task dimensionar-matriz: célula × ângulo × formato × peças × pares × budget × cliques]
- A CONTA: [budget ÷ CPC = cliques; ÷ 800 = teto; células ≤ teto — por extenso]
- TOTAL DO LOTE: [N peças] | EXCEÇÕES: [se houver, com risco declarado]
**O QUE ISSO PROÍBE:** "produzir acima do lote (dilui cliques) ou abaixo (reprova GA-03)"
```

## Quem consome o quê

| Seção | Consumidor primário | Uso |
|-------|--------------------|----|
| 1, 4, 5, 6, 8 | Estêvão (novo step, pré-C2) | Rotear arquétipo de esqueleto por ângulo×awareness×formato + modelar blueprint beat-a-beat |
| 2, 3, 4, 6 | Gustavo (step-05) | Hook bank por ângulo, na linguagem do avatar |
| 2, 4, 7, 8, 9, 11 | Vitor (step-07) | Scripts dentro das specs, corpo fixo × hooks |
| 2, 3, 6, 9, 10, 11 | Sofia (step-08) | Estáticas: headline + arte dentro de claims e specs |
| 6, 12 | Dante (step-10) | Matriz de teste nomeada + plano de lançamento |
| 4, 5, 10, 11 | Vera (step-09) | Réguas de congruência (GA-06) e compliance (GA-05) |

## Critérios de Qualidade (auto-verificação)

- [ ] 12 seções preenchidas; lacunas declaradas com dono (nunca em branco silencioso)
- [ ] Emoção dominante e abordagem (clique vs solução) declaradas na seção 1
- [ ] Seção 6 com FORMATO(S) por ângulo (de `formatos-criativos.yaml`) e emoção dominante
- [ ] Todo claim da seção 10 com fonte; modo GA-05 declarado
- [ ] Awareness do criativo ≤ awareness do destino em TODAS as instruções
- [ ] Códigos de ângulo idênticos à tabela canônica do mapa
- [ ] Formatos = somente os liberados na pergunta 5
- [ ] Dimensionamento com a conta por extenso (copiado da task dimensionar-matriz)
- [ ] Cada seção com "O QUE ISSO PROÍBE" preenchido
- [ ] Zero headline, hook ou peça pronta no documento inteiro
