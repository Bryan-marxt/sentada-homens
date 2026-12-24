---
id: step-08-ads-imagem
execution: inline
agent: static-creator
parallel_with: step-07-scripts-video
skip_in_modes: [video_only]
gates: [GA-03]
inputFile:
  - output/hook-bank.md
  - output/fundacao/brief-de-criativos.md
  - output/fundacao/destino-do-clique.md
  - output/fundacao/mapa-de-angulos.md
  - output/fundacao/blueprints-arquitetura.md
outputFile: output/rodada-NN/ads-imagem.md
---

# Step 08: Ads de Imagem (Sofia Estática 🖼️)

Sofia produz o lado imagem do lote: estático único (IMG), carrossel (CAR) e advertorial-style image. Cada peça é ATÔMICA — headline + primary text + CTA + direção visual + prompt de geração de imagem + specs por placement, tudo junto. Copy e arte nascem juntas ou nascem mortas: a imagem para o scroll, a headline vende o clique — nessa ordem.

> **PARALELISMO**: este step roda EM PARALELO com o `step-07-scripts-video` (Vitor). O Capitão dispara os dois juntos após o C3, DEPOIS de rodar o ram-check (`agents/capitao/knowledge/ram-check.md`). O gate GA-03 é avaliado sobre o LOTE COMBINADO (07+08) quando os dois terminam. Em modo `video_only`, este step é pulado e o GA-03 avalia só o lote de vídeo.

> **RESOLUÇÃO DE `rodada-NN`**: antes de escrever, ler `STATE.json → rodada_atual` e formatar com 2 dígitos (1 → `rodada-01`). O output vai em `output/rodada-NN/ads-imagem.md`; o diretório corrente também está em `rodadas[].outputs_dir`. Nunca gravar em `rodada-NN` literal.

## Context Loading

- `output/hook-bank.md` — hooks aprovados no C3 (favoritos ⭐ primeiro) — as headlines saem daqui, com número referenciado
- `output/fundacao/brief-de-criativos.md` — matriz da rodada (quantas peças de imagem, formatos, ângulos) + claims-map (todo número com fonte)
- `output/fundacao/destino-do-clique.md` — mecanismo, promessa, awareness e modo de CTA do destino (congruência GA-06)
- `output/fundacao/mapa-de-angulos.md` — tabela canônica de códigos de ângulo da Helena
- `output/fundacao/blueprints-arquitetura.md` — esqueletos beat-a-beat do Estêvão; quando a peça de imagem segue um arquétipo validado (ex.: estático que carimba a "causa raiz científica"), Sofia parte deste blueprint e comprime os beats-chave (hook contrarian + mecanismo nomeado) em headline + direção visual, preservando os 4 invariantes
- `pipeline/data/formatos-criativos.yaml` — formato de cada peça + sistema de legenda/PiP de Reaction Ads
- `pipeline/data/formatos-plataforma.yaml` — aspect ratios, safe zones e limites de texto por placement (masters 4:5 e 9:16)
- `pipeline/data/compliance-claims.yaml` — proibições por plataforma × nicho — consultar ANTES de escrever a direção visual, não depois do FIX da Vera
- `pipeline/data/angulos-headline.yaml` + `pipeline/data/eixos-de-variacao.yaml` — gerador de variações radicais (ângulos distintos, não micro-variações)
- `pipeline/data/anti-ia-blacklist.yaml` + `pipeline/data/tone-of-voice.md` — autocorreção de copy pré-entrega
- `pipeline/protocols/nomenclatura.md` — componentes do ID (códigos de formato: IMG, CAR)
- `STATE.json` — `rodada_atual` (resolve NN), `campanha.plataformas`, nicho, flag `modo_conservador`

## Execução

1. **Resolver a rodada**: `STATE.json → rodada_atual` → `output/rodada-NN/`. Confirmar quota de imagem da matriz do C2 (quantas peças, formatos, ângulos).
2. **Executar as tasks**: `agents/static-creator/tasks/ads-imagem.md` (lote completo) + `agents/static-creator/tasks/prompts-de-imagem.md` (prompt de geração por peça).
3. **Conceber cada peça INTEIRA de uma vez**: headline (de hook aprovado, número referenciado) + imagem + primary text + CTA num único gesto — testar a coerência entre eles antes de escrever o prompt. Nunca copy para "depois ilustrar".
4. **Derivar variações pelos eixos**: usar `eixos-de-variacao.yaml` + `angulos-headline.yaml` para variar a IDEIA (ângulos distintos), não o sinônimo `[fonte: EXTRACT-EVALDO-S09-11.md]`.
5. **Parear intrigante com safe (GA-03)**: cada peça de curiosidade agressiva nasce com versão direta de benefício claro no mesmo lote, par registrado na peça. Começar safe → provar conversão → escalar o intrigante `[fonte: EXTRACT-EVALDO-S09-11.md]`.
6. **Escrever o prompt de imagem com direção de arte completa**: cena, sujeito, composição, luz, emoção, estilo, texto NA imagem (se houver) e **negative prompt** (sem marcas de terceiros, sem before/after, sem botão fake, sem rostos deformados, sem interface falsa). Prompt de uma linha é loteria.
7. **Compliance BY DESIGN**: zero before/after de corpo, zero atributos pessoais implícitos ("você, diabético"), zero notificação/botão fake para Meta; todo claim numérico com fonte no claims-map — sem fonte, usar especificidade qualitativa, nunca estatística fabricada (GA-05).
8. **Specs por placement**: texto essencial dentro das safe zones; masters 4:5 e 9:16 conforme `formatos-plataforma.yaml`; gancho do primary text nos primeiros 125 caracteres quando Meta.
9. **Autocorreção pré-entrega**: headline e primary text pela `anti-ia-blacklist.yaml`; CTA vs modo do destino (tease nunca nomeia o produto).
10. **Nomear com ID provisório** `R{rodada}-{angulo}-{formato}-{hook}` desde o rascunho (Dante oficializa no step-10 — GA-07).
11. **Sequência da direção de arte de reação**: se a matriz contém peças `reaction-ads`/`cortes-de-podcast`, a `tasks/legenda-burnada.md` é a ÚLTIMA atividade do step-08 — executar depois de fechar o lote de imagem E depois de o Vitor entregar o lote do step-07 (a task exige o script pronto do Vitor como input). Se ao fechar o lote de imagem o script do Vitor ainda não existe, entregar o lote de imagem ao Capitão com a pendência "direção de arte de reação aguardando step-07" — nunca segurar o lote de imagem nem inventar direção de arte sem roteiro.
12. **Reportar ao Capitão** com contagens: peças por formato, hooks/headlines usados por ID, pares safe/intrigante, ângulos cobertos. O Capitão confere o GA-03 sobre o lote combinado (07+08) contra a matriz do C2 antes de liberar o step-09.

## Output Format

```markdown
# ADS DE IMAGEM — Rodada R[NN]

> Autora: Sofia Estática 🖼️ | Data: [data]
> Lote: [n] peças | Formatos: IMG [n] · CAR [n] (advertorial-style: [n]) | Ângulos: [códigos]

## R01-MED-IMG-H23 — [título de trabalho]
**Formato:** IMG (estático único) | **Ângulo:** MED | **Hook-base:** H23 | **PAR:** R01-MED-IMG-H29 (safe)
**Perfil:** intrigante | **CTA:** [tease/direto]

**Headline:** [derivada do H23, adaptada ao estático]
**Primary text:** [gancho nos primeiros 125 caracteres...]
**CTA (botão):** [Saiba mais / ...]

**Direção visual:** [cena, quem, onde, emoção, o que a imagem mostra e por que para o scroll]
**Prompt de imagem:** [cena + sujeito + composição + luz + emoção + estilo + texto overlay]
**Negative prompt:** [o que NÃO pode aparecer]
**Specs:** master 4:5 [dimensões] + 9:16 [dimensões]; texto dentro das safe zones; [placements]
**Claims usados:** [claim → fonte no claims-map | "nenhum claim numérico"]

[...demais peças, uma seção por ID; carrosséis com card a card: card 1 para o scroll sozinho,
cards intermediários ganham o swipe, último card fecha com CTA...]

---
# CONTAGEM DO LOTE (lado imagem do GA-03)
Peças: [n] | Ângulos: [lista de códigos] | Pares safe/intrigante: [n]
Hooks usados: H[..], H[..] | Favoritos ⭐ cobertos: [n]/[n] | Claims com fonte: [n]/[n]
```

## Veto Conditions

1. Peça não-atômica (headline sem prompt de imagem, arte sem copy, specs ausentes)
2. Headline que não deriva de hook numerado do banco (hook órfão) ou usa hook de categoria podada no C3
3. Peça intrigante sem par safe registrado no lote (viola GA-03)
4. Claim numérico sem fonte no claims-map (bloqueante no GA-05 — cortar ou substituir por especificidade qualitativa)
5. Before/after de corpo, atributo pessoal ou botão/notificação fake em direção visual para Meta
6. Prompt de imagem sem negative prompt ou sem os campos mínimos (cena, composição, luz, emoção, estilo)
7. Headline que revela o produto em peça de tease `[fonte: EXTRACT-MOD-04-08.md]`
8. Texto essencial fora das safe zones do placement
9. Stock-photo genérica (imagem que anunciaria qualquer produto não anuncia nenhum)
10. Output gravado fora de `output/rodada-NN/` resolvido via STATE.json

## Quality Criteria

- [ ] Cada peça atômica: headline + primary text + CTA + direção visual + prompt + negative prompt + specs
- [ ] Headlines derivadas de hooks aprovados no C3, com `Hnn` referenciado
- [ ] Quota e mix de ângulos/formatos da matriz do C2 cumpridos (lado imagem; GA-03: ≥3 ângulos distintos no lote combinado)
- [ ] Toda peça intrigante com par safe no mesmo lote (campo PAR)
- [ ] Primary text com gancho nos primeiros 125 caracteres quando Meta
- [ ] Todo claim numérico com fonte no claims-map (GA-05); zero before/after e botões fake para Meta
- [ ] Todo prompt com cena, sujeito, composição, luz, emoção, estilo, overlay e negative prompt
- [ ] Masters 4:5 e 9:16 + texto nas safe zones conforme `formatos-plataforma.yaml`
- [ ] Carrossel com arco: card 1 para o scroll sozinho, intermediários ganham o swipe, último fecha com CTA
- [ ] Advertorial-style image com frame editorial (headline tipo notícia, sobriedade) sem virar advertorial completo
- [ ] Copy 100% limpa na `anti-ia-blacklist.yaml` (autocorreção pré-Vera)
- [ ] CTA congruente com o destino — tease vs direto (GA-06)
- [ ] Toda peça com ID provisório `R{rodada}-{angulo}-{formato}-{hook}` no heading
- [ ] Contagem do lote impressa no rodapé (insumo do GA-03 combinado)
