# Frameworks de Vídeo-Ads — Vitor Vídeo 🎬

> Base operacional do roteirista. Todo item preserva a citação `[fonte: EXTRACT-...]` da base de conhecimento.
> Uso: consultar ANTES de escrever qualquer script. A seção 1 define o formato; a 2, a arquitetura modular; a 3, hooks e aberturas; a 4, as heurísticas numéricas; a 5, a régua de decisão.

---

## 1. Frameworks por Formato

### 1.1 Framework 6 — VSL 3-7 min para Meta in-feed (tease-to-click)

Estrutura em 7 elementos do criativo de 3-7 min que roda como anúncio in-feed no Meta:

1. **Scroll-stopping hook** nos primeiros 3 segundos ("This one organ can make a woman's belly stick out")
2. **Rapid pattern interrupt** com repetição visual rápida ("This is a liver killer. This is a liver killer. This is a liver killer.")
3. **Estrutura listicle** ("Here are five signs your liver is crying out for help")
4. **Myth busting** ("Lemon water detoxes your liver, right? Nope.")
5. **Root cause reveal** breve (2-3 frases sobre o mecanismo)
6. **Solution tease** ("Do this to flush out liver toxins fast")
7. **CTA em dois modos**: "Click below to learn more" (tease para landing page) OU "Click below to get discount" (venda direta)

**Nota crítica:** VSLs 3-7 min no Meta frequentemente NÃO revelam o produto — o fluxo é tease → clique → landing page com VSL longa ou advertorial. `[fonte: EXTRACT-ZIP-MOD-06-VSL-CLAUDE-SETUP.md]`

O formato 3-7 min é o top-of-funnel no Meta — a decisão-chave é escolher entre tease-to-click (esconde o produto, CTA "go watch a video or read a report") e venda direta com desconto. É o único generator que define plataforma de veiculação e 2 modos de CTA. `[fonte: EXTRACT-ZIP-MOD-06-VSL-CLAUDE-SETUP.md]`

> Setup completo de geração: `core/templates/squad/short-vsl-3-7min-generator.md`

### 1.2 Framework 7 — Short Form VSL (1-4 min) + variante UGC

Estrutura em 5 blocos cronometrados para VSLs curtas de anúncio:

| Bloco | Duração | Conteúdo |
|-------|---------|----------|
| 1. Problem hook | 2-3s imediatos | "If your toe pain is driving you nuts..." |
| 2. Explanation | 30-60s | root cause em linguagem simples, 1-2 parágrafos no máximo |
| 3. Solution | 30-45s | ingredientes ou método + benefícios rápidos |
| 4. Social proof (opcional) | 15-30s | 1-3 testimonials curtos |
| 5. CTA direto | 10-15s | "Click the link below" + urgência simples |

**Variante UGC:** pessoa real falando para a câmera, tom casual e conversacional ("Cat parents, pause the scroll..."). `[fonte: EXTRACT-ZIP-MOD-06-VSL-CLAUDE-SETUP.md]`

> Setup completo de geração: `core/templates/squad/short-form-vsl-generator.md`

### 1.3 Retail-Expose Hook (vídeo curto de 15s)

Framework de criativo em vídeo para produtos também vendidos no varejo: expor o preço da loja e mostrar a oferta superior no canal próprio.

**Passos:** 1) Filmagem na loja física mostrando preço/concorrente; 2) Mostrar discrepância de preço/oferta direta no seu canal (TikTok Shop / Shopify); 3) CTA direto (ex.: "Buy here" / "Free + shipping"). Duração sugerida: **15 segundos**. Tom: **"forbidden/insider"**. `[fonte: EXTRACT-MOD-09-13.md]`

**Shot list segundo a segundo (template):**

| Tempo | Cena |
|-------|------|
| 0-4s | filmagem in-store da etiqueta de preço |
| 4-8s | overlay "You're paying $X at [store]" |
| 8-12s | "On our shop you get it for $Y" |
| 12-15s | CTA |

`[fonte: EXTRACT-MOD-09-13.md]`

### 1.4 Common Reply Video (vídeo-resposta com sticker)

Framework de criativo que responde comentários/objeções comuns em vídeo curto com sticker do comentário; excelente para retargeting.

**Passos:** 1) Identificar top 10-15 comentários/objeções; 2) Criar sticker/overlay com o comentário (tocomment.com); 3) Gravar resposta direta de 30-45s (recomendado **32-42s**); 4) Editar no CapCut e publicar como orgânico e/ou ad de retargeting. `[fonte: EXTRACT-MOD-09-13.md]`

**Template com timing:** Sticker overlay (tocomment) → Hook (0-3s) → Answer (3-30s) — total 30-42s → CTA no final. Edição: overlay do sticker, formato vertical, salvar para retargeting. `[fonte: EXTRACT-MOD-09-13.md]`

**Metodologia A — Série de Reply Videos para retargeting (passo a passo completo):**
1. Coletar comentários/top objeções
2. Selecionar 10-15 razões pelas quais prospects não compraram
3. Para cada razão: criar sticker (tocomment.com), escrever script de 30-45s, gravar vertical, editar no CapCut
4. Publicar orgânico e/ou rodar como ad de retargeting para audiência warm
5. Medir CTR/CVR e iterar nos scripts que mais convertem
`[fonte: EXTRACT-MOD-09-13.md]`

**Template Retargeting Objection Series (10-15 vídeos):** série estruturada, um vídeo por objeção — cobrir as top 10-15 objeções, cada uma com vídeo de 32-42s no formato reply video (sticker + hook + resposta + CTA). `[fonte: EXTRACT-MOD-09-13.md]`

**Stack de ferramentas:** tocomment.com para os stickers/overlays de comentário; CapCut para editar os vídeos verticais. Fluxo: sticker → gravação vertical → edição CapCut → publicar orgânico/retargeting. `[fonte: EXTRACT-MOD-09-13.md]`

### 1.5 Template: 3-Min Video Ad para funil de 2 passos (5 blocos)

Template reutilizável do anúncio em vídeo de 3 min cujo CTA é assistir a apresentação completa (não revela o produto):

| Bloco | Tempo | Conteúdo |
|-------|-------|----------|
| HOOK | 0:00-0:15 | pattern interrupt statement + Nope sequence OU credibility teaser |
| PROBLEM AGITATION | 0:15-1:00 | revelar o perigo escondido do hook; escalar consequências; conectar com a experiência diária |
| REVELATION/EDUCATION | 1:00-2:00 | unique mechanism do problema; analogia simples (chave/fechadura/porta); teaser da discovery story; elemento de curiosidade que NÃO revela o produto |
| PROOF/SOCIAL PROOF | 2:00-2:30 | 3 testimonials rápidos com números; credenciais do expert; teaser de história emocional de paciente |
| CALL TO ACTION | 2:30-3:00 | teaser da apresentação gratuita; 3-4 bullets do que vão aprender; urgência (limited spots/limited time); "click below" |

É o template canônico de criativo de tráfego do módulo. `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`

### 1.6 Template F — Short VSL / Ad de 1:30-2:00 (com tempos)

Estrutura de anúncio/VSL curta com duração de cada bloco:

```
Hook (5-10s)
→ Micro diagnosis (10-15s)
→ Authority snippet (5-10s)
→ One proof/story (15-25s)
→ Tease full presentation (10-15s)
→ Scarcity/CTA (10-15s)
→ Close reinforcement (5-10s)
Total: 1:30-2:00
```
`[fonte: EXTRACT-MOD-04-08.md]`

### 1.7 Estrutura ultra-curta de 2 min (com timestamps)

Versão mínima de 4 seções no tamanho de um criativo de tráfego: Opening Hook 0:00-0:20; Problem Agitation 0:20-0:45; Solution Introduction 0:45-1:15; Call to Action 1:15-2:00. Esqueleto de um video ad de 2 minutos derivado de uma VSL principal. `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`

### 1.8 Slideshow Videos (2-3 min) — do cardápio "6 Tipos de Ads que Funcionam"

Taxonomia dos formatos de anúncio que escalam no Facebook (Rudy Mawer): 1) **User Generated Content** — estilo selfie, real, não profissional (homemade > professional no Facebook); 2) **Topical News Stories** — usar o que está na mente do público agora (eleição, pandemia, séries populares); 3) **Pop Culture References** — Marvel, Game of Thrones, The Office, memes; 4) **Slide Show Videos** — 2-3 min, copy + imagens + música, script escrito pelo COPYWRITER e não pelo video team; 5) **Authority/Expert Ads** — médicos, celebridades, figuras conhecidas, melhor se autêntico (selfie style); 6) **Reviews + Dynamic Ads** — mix de headlines, criativos e reviews como dynamic ads. Cardápio pronto de formatos para gerar as 30-50+ variações por oferta. `[fonte: EXTRACT-1000-BUYERS.md]`

### 1.9 Micro-template Story → Secret → Story (7 passos A-G) — para UGC narrativo

A) Story in media res (herói no problema agora); B) Empatia + detalhes sensoriais; C) Cliffhanger/tensão; D) Transição IMEDIATA: "O que eu descobri foi..." (segredo/mecanismo); E) Explicação curta do mecanismo; F) Case/testemunho imediato mostrando o mecanismo em ação; G) Reforço: resultado + próxima ação. Estrutura pronta para criativo UGC/story-based. `[fonte: EXTRACT-EVALDO-S12-14.md]`

---

## 2. Arquitetura Modular (corpo fixo × N hooks)

### 2.1 Modular VSL Architecture — Same Body, Different Hooks

Arquitetura modular de video ad de 3 min: as 2 primeiras seções são variáveis por versão, as 3 últimas são fixas e reutilizadas.

| Seção | Tempo | Status |
|-------|-------|--------|
| HOOK | 0:00-0:15 | **VARIÁVEL** |
| PROBLEM AGITATION | 0:15-1:00 | **VARIÁVEL** (específico ao hook) |
| REVELATION/EDUCATION | 1:00-2:00 | FIXO (mecanismo único + hack central) |
| PROOF/SOCIAL PROOF | 2:00-2:30 | FIXO (ex.: Margaret A1C 8.4→6.2, Robert 180s→110, Linda -28lbs) |
| CALL TO ACTION | 2:30-3:00 | FIXO (free presentation) |

**Uma engine educacional fixa + N hooks = N anúncios testáveis.** `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`

### 2.2 Regra operacional: cada hook novo muda APENAS as 2 primeiras seções

Ao criar variações, só Hook (0:00-0:15) e Problem Agitation (0:15-1:00) mudam; Revelation/Education, Proof e CTA permanecem idênticos em todas as versões. Reduz drasticamente o custo de produzir N criativos: ~1/3 do script é novo por variação. `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`

### 2.3 Hook stacking

"Test multiple hooks across banners/creatives": testar múltiplos hooks em banners e criativos diferentes para o mesmo produto; multiplicar variações de hook por peça, não apostar em um único. Mesmo corpo, múltiplos hooks testados. `[fonte: EXTRACT-MOD-14-16.md]`

### 2.4 Mínimo 3 hooks diferentes para teste A/B de abertura

Toda peça deve nascer com pelo menos 3 variações de hook para teste. Airbnb: 3 openings alternativos para a mesma VSL; Blood Sugar: 3 ads com hooks diferentes sobre o mesmo corpo. **Nunca lançar com um único hook.** `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]` — é o critério do GA-03.

---

## 3. Hooks e Aberturas

### 3.1 ADHD Super-Hook Framework

Framework para ads de Meta hook-heavy em vídeo, com inúmeros hooks ao longo do script e ritmo fragmentado.

**Princípios:** (a) INÚMEROS hooks ao longo de todo o script, vários já no início; (b) primeiros 30 segundos "pulam" entre speakers e temas; (c) usar "curiosity driven statements" (afirmações que geram curiosidade, não necessariamente perguntas); (d) hooks FRAGMENTADOS — não precisam ser closed-loop, podem ser a primeira metade de um puzzle.

**Estrutura (baseada no VShred):**
- **PART I — Opening Hooks and Attention Grabbers:** múltiplos speakers rápidos (AI narrator, UGC, doctor, celebrity), cada um dizendo algo curioso/provocativo, pattern interrupts visuais constantes
- **PART II — Root of Ad:** corpo mais educacional mas ainda fragmentado, com hooks; múltiplos Part I podem alimentar o mesmo Part II

**Regra crítica:** NÃO falar do produto no ad (a menos que pedido) — tease de breakthrough/solução/ritual e CTA "you need to watch this" / "check out this video"; o objetivo é "selling the click" para a VSL. `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`

### 3.2 "Nope Sequence" — Pattern Interrupt de abertura

Padrão usado em TODOS os video ads curtos de Blood Sugar: nega 3 crenças comuns em sequência antes de revelar a verdade.

**Fórmula:**
```
"[Hook statement] /
You think [belief 1], right? / Nope. /
What about [belief 2]? / Nope. /
How about [belief 3]? / Still nope. /
Here's what's really [happening/truth]..."
```

Prende atenção nos primeiros 15 segundos negando crenças do avatar. `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`

### 3.3 Hook vs Curiosity Driven Statement (H9)

**Hook** = pergunta que gera curiosidade (ex.: "Did you know sleeping on your stomach causes wrinkles?"). **Curiosity Driven Statement** = afirmação que gera curiosidade, não é pergunta (ex.: "The KEY isn't collagen loss... it's something 99% of skincare experts won't tell you about."). Ambos devem ser usados abundantemente em video ads — são os dois blocos de construção básicos do criativo hook-heavy. `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`

### 3.4 Hooks fragmentados, não closed-loop (H10)

Em video ads com múltiplos speakers, hooks são "a primeira metade de um puzzle sem completar". Speaker 1 diz algo, Speaker 2 muda de assunto, Speaker 3 volta com outra coisa — cria uma teia de curiosidade que prende o viewer. Regra de escrita central para o ritmo ADHD Super-Hook. `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`

### 3.5 Pattern interrupts visuais constantes — checklist estilo VShred (H12)

Técnicas visuais para manter atenção: alternar entre 3-4 settings diferentes (podcast, cozinha, academia, outdoor); split-screen e triple-panel; props físicos inusitados (isqueiro vs maçarico, cera amarela como gordura); countdown timers on-screen; jump-cuts agressivos. `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`

### 3.6 Template D — Microlead variations (3 fórmulas de abertura)

Opção A (symptom list): "Say goodbye to [symptom]. Try this trick tonight." + 3 sinais; Opção B (contrarian): "This is why people are switching to [genius device]. Doing X can make your problem worse."; Opção C (curiosity): "What if I told you that [unexpected cause]? Sounds counterintuitive." `[fonte: EXTRACT-MOD-04-08.md]`

### 3.7 Hook / Micro-Lead Framework (multi-hook)

Framework para gerar e testar dezenas/centenas de aberturas para tráfego em feed (Meta/YouTube/Reels). Passos: 1) Brainstorm de dezenas/centenas de micro-hooks (Dario testou ~130); 2) Priorizar hooks testáveis visualmente; 3) Colocar vários mini-hooks nos primeiros 30-60s se necessário (guardar os demais para depois); 4) Medir hook-rate (retenção inicial) e escalar o vencedor. `[fonte: EXTRACT-MOD-04-08.md]`

### 3.8 Números exatos em micro-leads

Usar instruções e números precisos já na abertura (ex.: pinch test "for about six seconds"). Especificidade numérica no micro-lead gera credibilidade imediata e torna o hook demonstrável visualmente. `[fonte: EXTRACT-MOD-04-08.md]`

### 3.9 Gatilho do "proibido"

Hooks que soam como revelação proibida geram atenção. Citação literal: "This really great hook might get fired for exposing this... feels forbidden. People like forbidden things." Aplicado no formato retail-expose (tom insider/forbidden). Padrão comprovado: revelação que "não deveria" ser feita. `[fonte: EXTRACT-MOD-09-13.md]`

---

## 4. Heurísticas Numéricas (duração, watch time, plataforma)

| # | Heurística | Número | Fonte |
|---|-----------|--------|-------|
| 1 | Hook obrigatório no início do vídeo — o copywriter escreve o script, NÃO o time de vídeo | primeiros **2-4 segundos** | `[fonte: EXTRACT-1000-BUYERS.md]` |
| 2 | "Starting 6s must be juicy, assume mute — captions hardcoded." "First 10 seconds is everything" — usar cost-per-10s-view como KPI; sempre ter thumbnail (autoplay falha ~6,4%) | **6-10s** / mute | `[fonte: EXTRACT-MOD-14-16.md]` |
| 3 | Benchmarks de duração: Retail-expose; Reply videos; Standard video ads; awareness que revela produto/problema; Mini VSLs | **15s / 32-42s / 30-60s / 1-2 min / 1-8 min** | `[fonte: EXTRACT-MOD-09-13.md]` |
| 4 | Watch time médio de referência: SleepGram (fraco) / LiveWave v2 (bom) / PetJoy (excelente) | **22s / 54s / 2 min** | `[fonte: EXTRACT-MOD-14-16.md]` |
| 5 | Matemática do hook rate: melhorar de 20% → 60% **triplica** a audiência downstream (1.000 visitantes = 200 vs 600 assistindo o resto) | 20%→60% = 3x | `[fonte: EXTRACT-MOD-04-08.md]` |
| 6 | "8% of TikTok traffic buys or bounces in 30 seconds on mobile" — hooks instantâneos e formatos curtos | **8% / 30s** | `[fonte: EXTRACT-MOD-09-13.md]` |
| 7 | 80% do tráfego TikTok compra ou abandona em < 30 segundos — formato vertical, punchy | **80% / <30s** | `[fonte: EXTRACT-ZIP-MOD-13-FUNNEL-FACTORS.md]` |
| 8 | Watch time curve como diagnóstico de hook: queda acentuada nos primeiros segundos = hook ruim; iterar os 3 primeiros segundos | primeiros **3s** | `[fonte: EXTRACT-MOD-09-13.md]` |
| 9 | Demo de 15-45s substitui copy longa quando o produto é visualmente demonstrável | **15-45s** | `[fonte: EXTRACT-ZIP-MOD-13-FUNNEL-FACTORS.md]` |
| 10 | Duração por template de funil: Medium #1: 30-60s (static ou vídeo); Medium #2: 3-10 min (Mini VSL in-feed); Demo-driven: 15-45s | 30-60s / 3-10 min / 15-45s | `[fonte: EXTRACT-ZIP-MOD-13-FUNNEL-FACTORS.md]` |
| 11 | Video ads frontais (front da jornada) tipicamente 1-2 min e já revelam produto + mecanismo | **1-2 min** | `[fonte: EXTRACT-ZIP-MOD-09-ADVERTORIALS.md]` |
| 12 | Video ad para funil de 2 passos = 2-3 min em 5 seções (Hook, Problem Agitation, Revelation, Proof, CTA) | **2-3 min / 5 seções** | `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]` |
| 13 | Volume mínimo de hooks: ≥3 hooks por criativo; 30+ hooks por rodada; equipes grandes testam 100+ micro-leads (Dario: ~130) | **3 / 30+ / 100+** | `[fonte: EXTRACT-MOD-04-08.md]` |
| 14 | Testar 30-50+ ads por oferta — maior erro do mercado é testar 5-10 e parar | **30-50+** | `[fonte: EXTRACT-1000-BUYERS.md]` |
| 15 | Slideshow videos: 2-3 min, copy + imagens + música, script do copywriter | **2-3 min** | `[fonte: EXTRACT-1000-BUYERS.md]` |

---

## 5. Regras de Decisão (qual formato, qual tom, qual CTA)

### 5.1 Sell the click, not the product (H11 / P6)

Ads de Meta não vendem o produto — vendem o CLIQUE para a VSL. O CTA do ad é "watch this" ou "check out this video", nunca "buy now". Tease de breakthrough/solução/ritual sem mencionar o produto (a menos que explicitamente pedido). `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]` Ads vendem o CLIQUE; VSLs vendem o PRODUTO. Misturar os dois (ex.: vender produto no ad) quebra o funil. `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`

**Regra derivada:** se o funil é ad → VSL, favorecer curiosity/tease no anúncio e NÃO revelar o produto. A revelação acontece dentro da VSL. `[fonte: EXTRACT-MOD-04-08.md]`

**Aplicação no squad:** o modo (tease vs direto) vem de `output/fundacao/destino-do-clique.md` — nunca é decisão do roteirista.

### 5.2 Sempre manter versão "safe" ao testar criativos intrigantes

Creatives que aumentam cliques podem reduzir conversão na ponta (clickbait prejudica vendas); a versão segura (direta, benefício claro) é o backup obrigatório. Fluxo: começar safe → provar conversão → só então testar intrigante → escalar apenas o que mantém conversão. Nunca substituir 100% do tráfego por variações clickbait sem validar conversão final. `[fonte: EXTRACT-EVALDO-S09-11.md]`

### 5.3 Alinhar criativo ao avatar

O mesmo produto pede criativos diferentes por avatar (ex.: pais de adolescentes com acne vs donos idosos de gatos); tom e duração acompanham o avatar. Regra de segmentação criativa: **um hook por avatar**. `[fonte: EXTRACT-MOD-09-13.md]`

### 5.4 Segmentar copy por estágio de awareness

Não usar a mesma mensagem para todo o mercado: definir copy, canal e tipo de conteúdo separadamente para Unaware, Problem, Solution, Product e Most Aware. Base da matriz de criativos: um conjunto de anúncios por estágio de consciência. `[fonte: EXTRACT-ZIP-MOD-02-RESEARCH.md]`

### 5.5 Mostrar > Dizer

Demonstrações visuais/empíricas, comportamento observável e validação por terceiros são mais persuasivos que afirmações diretas. Criativos de demonstração (produto funcionando, antes/depois, prova de terceiro) superam criativos de afirmação. `[fonte: EXTRACT-EVALDO-S09-11.md]`

### 5.6 UGC como substituto de copy

Milhares de UGC clips funcionam como copy escrita por terceiros — mais persuasiva que qualquer copy própria. Com biblioteca rica de UGC, os próprios clips de usuários viram os criativos de anúncio. `[fonte: EXTRACT-ZIP-MOD-13-FUNNEL-FACTORS.md]`

### 5.7 Filtros reptilianos nos primeiros segundos

O cérebro filtra estímulos por ameaça/atenção; os primeiros segundos do criativo precisam de estímulo primitivo (som, choque, novidade), não de argumento racional. `[fonte: EXTRACT-EVALDO-S09-11.md]`

### 5.8 Big Idea antes do script

Hierarquia de importância na criação: primeiro a grande ideia, depois a headline, depois o criativo. O gargalo é a ideia central; execução vem depois. `[fonte: EXTRACT-MOD-14-16.md]` — no squad, a ideia central vem do mapa de ângulos da Helena e do hook-bank do Gustavo; Vitor executa em vídeo.

### 5.9 Matriz rápida formato × situação

| Situação (do briefing/brief de criativos) | Formato indicado | Framework |
|---|---|---|
| Produto vendido também no varejo, oferta própria melhor | Retail-Expose 15s (RTE) | §1.3 |
| Retargeting de audiência warm com objeções mapeadas | Reply Videos 32-42s (RPL) | §1.4 |
| Cold traffic, destino tease (VSL/advertorial) | Vídeo-Ad modular 2-3 min (VAD) | §1.5 + §2.1 |
| Cold traffic Meta, educação leve, 2 modos de CTA | VAD 3-7 min in-feed | §1.1 |
| Pessoa real grava com celular / prova social é o ativo | UGC/selfie 30-60s (UGC); acima de 60s vira VAD com execução selfie | §1.2 (variante UGC) + §1.9 |
| Sem gravação possível, só assets de imagem + narração | Slideshow 2-3 min (SLS) | §1.8 |
| Produto altamente demonstrável | Demo 15-45s (variação de UGC/VAD) | §4 item 9 |
| Oferta com prova numérica / dashboard / skin in the game | Reaction Ads PiP 15-60s (RCT) | §6.3 |

---

## 6. Camada v2.0 — Modelagem, Formato e Reaction Ads

> A v2.0 muda o ponto de partida do script: em vez de montar a estrutura dos frameworks acima do zero, Vitor **preenche o esqueleto validado** que o Estêvão modelou, e trata o FORMATO como dimensão explícita. Os frameworks das seções 1-5 continuam válidos como **fallback** quando não há blueprint.

### 6.1 Modelagem-first (blueprint do Estêvão)

Quando `output/fundacao/blueprints-arquitetura.md` existe, o corpo do script nasce da peça-mãe correspondente (ângulo × arquétipo × formato):
- Cada beat da **Sequência de Beats** (nº | beat da fonte + id | função | skin) vira uma seção cronometrada, na MESMA ordem e função — o vocabulário dos beats está em `pipeline/data/estruturas-invisiveis.yaml` (52 beats).
- O beat marcado como **SLOT DE HOOK** é o que se multiplica (corpo modular × N hooks); os demais formam o corpo fixo.
- Os **4 INVARIANTES** são inegociáveis: hook contrarian/curiosidade, invalidação de soluções antes de vender, mecanismo nomeado (MUP/MSOL), prova + inimigo comum + escassez no fecho. Remover ou reordenar qualquer um exige motivo declarado, senão dispara flag "risco de virar ❌" (GA-09) `[fonte: pipeline/data/arquiteturas-validadas.md §SÍNTESE]`.
- Filosofia: modelar um campeão de 10M+ views e trocar a pele bate escrever roteiro criativo do zero — é a doutrina "bater o controle" aplicada à arquitetura `[fonte: pipeline/data/metodo-vvn-destilado.md]`.

### 6.1.1 Orçamento de tempo por beat (regra de rateio)

Como converter os beats do blueprint em timestamps exatos da shot list (o Arquétipo 1 tem 14 beats para 2-4 min — sem rateio, a alocação vira chute):

1. **Beats da fase abertura_hook:** 3-8s cada, com o hook principal nos primeiros 2-4s `[fonte: pipeline/data/estruturas-invisiveis.yaml + EXTRACT-1000-BUYERS.md]`.
2. **Mapear cada beat do blueprint às 5 seções cronometradas do §2.1:**

| Beats (por prefixo/id) | Seção do §2.1 |
|---|---|
| HOOK-* | HOOK (0:00-0:15) |
| DEV-QUALIFICADOR / DEV-INVALIDA / DEV-CONSEQ-MUP | PROBLEM AGITATION (0:15-1:00) |
| DEV-SPOILER / EXPLICA-MUP / MSOL / DESCOBERTA / PONTE | REVELATION/EDUCATION (1:00-2:00) |
| PROVA-* | PROOF (2:00-2:30) |
| OFF-* | CTA (2:30-3:00) |

3. **Dentro de cada seção,** ratear o tempo igualmente entre os beats mapeados, arredondando para múltiplos de 2-3s, e registrar o total de segundos contra a duração-alvo da peça (Always Do 7 do agent.md).

[padrao-de-mercado — a regra de rateio é operacional; os âncoras de tempo vêm das fontes citadas]

### 6.2 Formato-aware

O FORMATO é ortogonal ao ângulo e à estrutura de copy — um mesmo ângulo roda em Podcast, Tela Branca, Cinematográfico ou Reaction. Todo script declara o **formato-alvo** e herda suas `convencoes_de_producao` de `pipeline/data/formatos-criativos.yaml`:
- **Podcast** → diálogo de reação linha a linha na coluna Áudio/Fala (interjeições "Estranho, certo?", "Espera, eu não sabia disso").
- **Cinematográfico** → narração em off sobre b-roll, não talking head; abre com história emocional ou prova social numérica.
- **Tela Branca** → passos/números sobre fundo neutro, baixo custo, alta escala de variação (sempre modificador de Receitinha/Wiki-how/Receita estranha).
- **Receitinha / Receita estranha** → solução como ritual rápido (60s) ou combinação surpreendente de ingrediente.
- **Hack do corpo** → gesto físico demonstrável como peça visual central.
- **De frente pra câmera** → talking head, olhar na lente, confissão/conselho direto.
- **IA** → avatar/voz sintética sobre um formato-base, para escalar variações a baixo custo.
Formatos empilham ("Receitinha / Tela Branca", "Hack do corpo / Cinematográfico") `[fonte: pipeline/data/formatos-criativos.yaml §combinacoes_observadas]`.

### 6.3 Reaction Ads (formato NOVO — sub-modo)

Formato de vídeo de reação: operador reage a prova real com a tela aberta. Prova em 60-70% do frame, rosto em PiP (≤25-30%), legenda burnada em 100% (é dado, não acessibilidade — 85% consomem sem áudio). 5 ângulos (Choque/Ironia/Ensino/Anúncio/Prova), cada um com gancho de 3s, PiP A/B, e CTA próprio. Serve COD Europa (acento cobre) e Native (acento verde petróleo) — NUNCA misturar acentos no mesmo vídeo. Mini-fluxo completo em `tasks/reaction-ads.md`; especificação em `pipeline/data/formatos-criativos.yaml §reaction-ads`.

### 6.4 Voz do Anúncio de Vídeo

A fala de todo script segue os padrões do **Anúncio de Vídeo** de `pipeline/data/copywriter-senior-destilado.md`: hook no momento mais forte nos **3 primeiros segundos** (sem "oi pessoal", sem aquecimento), parágrafos curtos, palavras fáceis de ler/falar/entender, vírgula em série liberada (diferente do estático), transição sonora entre blocos. E a régua de **acreditabilidade** de `pipeline/data/metodo-vvn-destilado.md`: todo claim precisa caber no mundo real do lead HOJE — claim "morno mas crível" escala mais que "explosivo mas duvidoso", e sem naming chiclete. A regra "mecanismo entregue, não escondido" vale QUANDO o modo declarado da peça (no brief/blueprint) é VVN; quando o modo é arquétipo clássico (loop de curiosidade, DEV-SPOILER-MSOL), o mecanismo é teased conforme o esqueleto — a arbitragem por sofisticação de mercado está em `pipeline/data/precedencia-doutrinas.md` §CONFLITO 1, e os dois modos NUNCA se misturam na mesma peça.
