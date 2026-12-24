# Prompts de Produção de Scripts de Vídeo — Vitor Vídeo 🎬

> Prompts verbatim da base de conhecimento, prontos para uso na produção em lote.
> Todo item preserva a citação `[fonte: EXTRACT-...]`. Placeholders entre [colchetes] são preenchidos com dados da fundação (brief, avatar-verbatim, destino-do-clique) antes de executar.
>
> **PROTOCOLO DE EXECUÇÃO (obrigatório):** os prompts são preservados verbatim da fonte; ao EXECUTAR qualquer um: (1) preencher os placeholders com dados reais da fundação (brief, avatar-verbatim, recon, destino-do-clique); (2) exigir a SAÍDA em pt-BR, com o vocabulário do avatar-verbatim e zero termos da `pipeline/data/anti-ia-blacklist.yaml`; (3) reformatar o resultado na shot list padrão da task correspondente (tempo | vídeo | áudio/fala | texto on-screen) antes de entrar no lote; (4) hooks gerados entram no `output/hook-bank.md` com número ANTES de uso. O prompt gera matéria-prima — a peça final segue as convenções do squad.

---

## 1. Prompt D — Script Retail-Expose 15s para TikTok

Texto verbatim:

```
Write a 15-second TikTok ad script and shot list for a 'retail expose' format.
Product: [nome].
Competitor/store example: [ex.: Sephora price $X].
Include exact on-screen text, timing for each cut, and CTA.
Tone: forbidden/insider.
Keep it legal (no false claims).
```

Produz criativo TikTok completo com texto on-screen e timing de cortes. `[fonte: EXTRACT-MOD-09-13.md]`

**Uso no squad:** preencher [nome] com o produto do briefing e o exemplo de loja com dados do recon da Rita. Saída passa pela shot list padrão da task `tasks/retail-expose.md`.

---

## 2. Prompt C — Scripts de Reply Videos (12 objeções)

Texto verbatim:

```
You are a conversion copywriter. From the following top 12 objections for [product],
write 12 short video scripts, each 32–42 seconds, formatted:
Hook (1 line), 3 bullet talking points (30s), CTA (1 line).
Include recommended sticker copy (tocomment style) for each.
Keep language direct, benefit-driven, and use a retargeting tone.
Top objections: [lista]
```

Gera scripts completos de criativos de retargeting em lote. `[fonte: EXTRACT-MOD-09-13.md]`

**Uso no squad:** [lista] vem das objeções mineradas pela Rita na fundação (comentários reais) cruzadas com `pipeline/data/objections-playbook.yaml`. Saída passa pelo formato da task `tasks/reply-videos.md`.

---

## 3. Prompt — Roteiro de vídeo de demonstração (90 segundos)

Texto verbatim:

```
Crie um roteiro de 90 segundos para vídeo de demonstração para [produto]. Inclua:
5 segundos de interrupção de padrão (som/visual),
10 segundos de afirmação de autoridade,
40 segundos de demonstração real (passo a passo com números),
20 segundos de prova social/testemunho,
15 segundos de chamada para ação suave.
Público: [descrição].
```

Timing exato por bloco (5/10/40/20/15s). `[fonte: EXTRACT-EVALDO-S09-11.md]`

**Uso no squad:** formato ideal quando o produto é visualmente demonstrável (demo substitui copy longa — 15-45s de demo + short lander bastam quando a demonstrabilidade é alta `[fonte: EXTRACT-ZIP-MOD-13-FUNNEL-FACTORS.md]`).

---

## 4. Prompt 1 — Gerar 30 hooks de microlead (aberturas de in-feed ad)

Estrutura verbatim do prompt: papel ("copywriter de VSLs experiente") + base do produto (ex.: reduz edema estimulando panturrilha por NMES) + tarefa: gerar 30 hooks de 1-2 linhas (microleads) com tons variados: contrarian, symptom-lead, curiosity, FOMO. Restrições: cada hook curto e testável como abertura de in-feed ad; não repetir expressões exatas; priorizar clareza e promessa imediata. Adaptável a qualquer produto trocando a base. `[fonte: EXTRACT-MOD-04-08.md]`

**Uso no squad:** produção de hooks em massa é do Gustavo (step-05). Vitor usa este prompt apenas para gerar VARIAÇÕES DE ABERTURA de um hook já aprovado no bank — e registra as variações novas no `output/hook-bank.md` antes de usá-las.

---

## 5. Prompts auxiliares — headlines, imagens, timestamps e captions

Coleção verbatim de prompts curtos para assets complementares de anúncio:

```
Can you generate 10 headline variations?
```
```
Give me 5 image suggestions and timestamps for a 1–2 minute video.
```
```
Write 3 PPC-friendly 2-line captions for Meta/Instagram
```

`[fonte: EXTRACT-MOD-09-13.md]`

**Uso no squad:** o segundo prompt (imagens + timestamps) é o gerador de b-roll da shot list; o terceiro gera as captions que acompanham a publicação do vídeo.

---

## 6. Prompt 4 — Claude Project Setup para ads hook-heavy (ADHD Super-Hook)

Setup completo de Claude Project para ads hook-heavy de Meta: (1) objetivo é escrever meta ads seguindo o ADHD Super-Hook Framework — inúmeros hooks, vários no início, primeiros 30s pulando bastante; (2) incorporar "curiosity driven statements" (como hooks, em qualquer ponto, tipicamente não em pergunta); (3) doc #1 = "CA Pro Copy of Ad Breakdowns (In-Depth)"; doc #2 = "4. CA Pro Version_Hook Database.pdf"; (4) tarefas: criar hooks, conceitos de ad e escrever ads; (5) regra crítica: NÃO falar do produto — tease de breakthrough/solução/ritual com CTA "you need to watch this", vendendo o clique para a VSL; (6) speakers: UGC person, doctor, AI voiceover.

**Execução documentada:** sobe a primeira metade da VSL de destino como contexto; pede ads de 1 a 3 minutos; primeiro passo: **"me dê 10 conceitos de ad incluindo os hooks dos primeiros 30 segundos"** → escolher → escrever. `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`

**Uso no squad:** é o fluxo de produção dos VADs hook-heavy: contexto do destino (destino-do-clique.md) → 10 conceitos com hooks dos primeiros 30s → comandante/Capitão escolhe no lote → Vitor escreve os escolhidos com shot list.

---

## 7. Prompt 2 — Geração de hooks fragmentados (com feedback de refinamento)

Prompt para gerar o máximo possível de hooks e curiosity statements (exemplo: skincare, mulheres 35+): (1) instrução para alavancar social media signals, beauty blogs, health/wellness blogs e sites; (2) declara que o produto não importa — foco só em hooks que criam curiosidade e prendem no video ad; (3) lista pain points do mercado; (4) statements podem vir de UGC person ou spokesperson; (5) fornece 5 exemplos seed ("Did you know that sleeping on your stomach can cause wrinkles?", "The number one ingredient... It's not what you think", etc.).

**Feedback de refinamento (a chave do estilo):** os hooks não devem ser fascination bullets fechados — em video ad com vários speakers os hooks são fragmentados (Speaker 1: "This is how often you should really be washing your face" / Speaker 2: "What about sunscreen?" / Speaker 3: "Is your pillowcase accelerating your wrinkles?"); devem ser frases injetáveis em diferentes ads, open-ended, **"a primeira metade de um puzzle mas não o puzzle completo"**. `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`

**Uso no squad:** referência de COMO distribuir hooks do bank entre speakers num script ADHD — o refinamento fragmentado é regra de escrita, não só de geração.

---

## 8. System prompt — Short Length VSL Generator (formato de anúncio 1-4 min em escala)

System prompt verbatim do Claude Project para VSLs de 1-4 min: analisar a estrutura dos exemplos, sintetizar, receber inputs/outline/gameplan, não condensar ("whenever you run out of space just prompt me and I'll tell you to continue"). Knowledge base: arquivo único "Short VSL Scripts (Combined).docx" com ~15 scripts. Gera formato de anúncio de 1-4 min em escala. `[fonte: EXTRACT-ZIP-MOD-06-VSL-CLAUDE-SETUP.md]`

**Uso no squad:** o setup completo (instruções + estrutura típica + exemplo de prompt) está copiado em `core/templates/squad/short-form-vsl-generator.md`. Para o formato 3-7 min (in-feed Meta, modos tease/direto), usar `core/templates/squad/short-vsl-3-7min-generator.md`.
