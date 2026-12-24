# Template: Carrossel — 3-5 Cards com Arco Narrativo

> **Para que serve:** molde canônico de uma peça de carrossel (formato `CAR`): sequência de 3-5 cards estáticos com arco narrativo — o card 1 é o hook (funciona SOZINHO como estático), os intermediários ganham o swipe terminando incompletos, e o último card fecha com o único CTA da série.
> **Usado por:** Sofia Estática 🖼️ (`agents/static-creator`) no `step-08-ads-imagem` — peças `CAR` do lote de `output/rodada-NN/ads-imagem.md`.
> **Gates que a peça atravessa:** GA-03, GA-04, GA-05, GA-06, GA-07 (mesma bateria da peça IMG).
> **Contrato operacional:** `agents/static-creator/tasks/ads-imagem.md` (seção CARROSSEL). Prompts de cada card via `core/templates/squad/image-prompt-template.md` (IMG-PAT-06).

---

## Quando Usar

- Quando o argumento precisa de PROGRESSÃO que um estático único não carrega: mecanismo em passos, prova empilhada, mito vs verdade.
- Quando o brief libera o formato `CAR` (seção 8 — Formatos Disponíveis) e a matriz do C2 aloca células de carrossel.
- Quando há prova social abundante: UGC rico transforma os próprios clips/quotes de usuários em cards — prova social funciona como third-party copy, mais persuasiva que qualquer copy própria `[fonte: EXTRACT-ZIP-MOD-13-FUNNEL-FACTORS.md]`.

## Quando NÃO Usar

- Ideia que cabe em 1 frase + 1 imagem → estático único (`core/templates/squad/static-ad-template.md`); carrossel de ideia rasa é estático esticado.
- Para contar a história completa da oferta → o carrossel vende o CLIQUE; o argumento completo vive no destino (GA-06).
- Formato `CAR` cortado no brief → não existe exceção criativa.

---

## A Regra do Arco

```
CARD 1 (hook)          CARDS 2..N-1 (desenvolvimento)       CARD N (fechamento)
para o scroll sozinho  cada card termina INCOMPLETO,        resolve a tensão
como um estático;      puxando o swipe seguinte             e carrega o ÚNICO
abre o loop            (cliffhanger entre cards)            CTA da série
```

- **Card 1 é um estático completo**: a maioria do público vê SÓ ele. Se não para o scroll sozinho, o arco inteiro morre.
- **Cliffhanger entre cards**: cada card intermediário entrega um pedaço e corta antes da resolução.
- **CTA só no último card**: CTA no meio do arco mata o swipe (o clique compete com a progressão).
- **Consistência visual da série**: mesma luz, mesma grade de cor, mesmo estilo — os cards são capítulos, não peças soltas.

## Arcos Disponíveis

| Arco | Progressão card a card | Quando usar |
|------|------------------------|-------------|
| **Problem→Solution→Ingredient** | Dor específica → existe uma saída → o componente/mecanismo que a sustenta → CTA | Awareness 2-3; nicho com ingrediente/mecanismo nomeável `[fonte: EXTRACT-ZIP-MOD-02-RESEARCH.md]` |
| **Logic Flow do Mecanismo (4 linhas)** | "A razão real de as outras soluções falharem: Y" → "Na verdade você precisa de: X" → "Prova: estudos/nomes/números" → CTA. O logic flow em 4 linhas cabe inteiro num criativo de carrossel `[fonte: EXTRACT-ZIP-MOD-05-BRIEF.md]` | Awareness 3; destino que aprofunda o UMS |
| **Story→Secret** | Cena pessoal de dor → virada ("até que descobri...") → tease do segredo SEM revelar → CTA | Tráfego frio, CTA tease; alta reatância |
| **Prova empilhada** | Quote/resultado 1 → quote/resultado 2 → quote/resultado 3 → CTA | Prova social rica (UGC, reviews com números) `[fonte: EXTRACT-ZIP-MOD-13-FUNNEL-FACTORS.md]` |
| **Mito→Verdade** | Mito do nicho ("todo mundo diz X") → por que falha → a inversão contraintuitiva → CTA | Sofisticação 4-5; ângulo VIO/CUR |

---

## Estrutura (placeholders)

````markdown
## R{NN}-{ANG}-CAR-H{NN} — {título de trabalho}

| Campo | Valor |
|-------|-------|
| Ângulo | {código 3 letras + nome, da tabela canônica} |
| Hook de origem | H{NN} — "{texto do hook no banco}" |
| Tipo | {SAFE ou INTRIGANTE} |
| PAR | {ID da peça pareada} |
| Awareness alvo | {1-5 + estágio} |

**ARCO**: {Problem→Solution→Ingredient | Logic Flow | Story→Secret | Prova empilhada | Mito→Verdade} ({N} cards)

**HEADLINE DO ANÚNCIO**: {headline}
**PRIMARY TEXT**: {gancho ≤125 chars + complemento}
**CTA**: {botão + linha final — congruente com destino-do-clique.md}

### Card 1 — {papel no arco: scroll-stop}
- **Texto do card**: {≤12 palavras — abre o loop}
- **Direção visual**: {cena — deve funcionar SOZINHO como estático}
- **Prompt de imagem**: ```{IMG-PAT-06 com pattern-mãe declarado}```

### Card 2..N-1 — {papel no arco}
- **Texto do card**: {≤12 palavras — entrega um pedaço, corta antes da resolução}
- **Direção visual / Prompt**: {idem — mesma luz/grade de cor da série}

### Card N — {fechamento}
- **Texto do card**: {resolução parcial + CTA — único card com CTA}
- **Direção visual / Prompt**: {idem}

**SPECS**: 1:1 (1080x1080) em TODOS os cards; consistência visual da série (mesma luz/grade de cor).
**CLAIMS USADOS**: {claim → fonte no claims-map, ou "nenhum claim numérico"}
````

---

## Exemplo Preenchido

Campanha fictícia: **VitaSono** (suplemento natural de sono) · destino: VSL (CTA tease) · Meta · awareness 2.

````markdown
## R01-VIO-CAR-H23 — "O chá que atrapalha"

| Campo | Valor |
|-------|-------|
| Ângulo | VIO — Violar expectativas |
| Hook de origem | H23 — "Seu chá de camomila pode estar piorando sua insônia." |
| Tipo | INTRIGANTE |
| PAR | R01-VIO-IMG-H29 |
| Awareness alvo | 2 — Problem Aware |

**ARCO**: Mito→Verdade (4 cards)

**HEADLINE DO ANÚNCIO**: O ritual do sono que sabota o sono
**PRIMARY TEXT**: Você faz tudo "certo" antes de dormir e mesmo assim acorda às 3h. Um destes 3 rituais pode ser o motivo. O terceiro surpreende até quem estuda sono.
**CTA**: botão "Saiba mais" + "Veja qual é no vídeo." (tease)

### Card 1 — Mito (scroll-stop)
- **Texto do card**: "Chá de camomila, melatonina, tela zero. E nada resolve?"
- **Direção visual**: Mesa de cabeceira à noite: caneca de chá fumegante, frasco de melatonina, celular virado para baixo. Luz de abajur quente. Nenhuma pessoa no frame. O contraste "kit do sono perfeito" vs a pergunta do texto abre o loop. Funciona sozinho como estático.
- **Prompt de imagem**: ```IMG-PAT-06, estilo-mãe IMG-PAT-01 (produto em contexto): amateur smartphone photo, nightstand at night with steaming chamomile tea mug, melatonin bottle, phone face down, warm lamp light, objects on lower right third, negative space upper left, cozy but slightly melancholic, muted warm tones --no brand logos, gibberish text, deformed objects, watermark, oversaturated```

### Card 2 — Por que o mito falha
- **Texto do card**: "O problema não é o que você faz às 22h."
- **Direção visual**: Mesma mesa de cabeceira, agora com relógio digital marcando 3:04 ao fundo, caneca vazia e fria. Mesma luz e grade de cor do card 1. Termina incompleto: se não é às 22h, é quando?
- **Prompt de imagem**: ```IMG-PAT-06, mesma série do card 1, digital clock reading 3:04 in background, empty cold tea mug, same warm lamp light now dimmer```

### Card 3 — A inversão
- **Texto do card**: "É o que acontece 6 horas antes. E quase ninguém monitora."
- **Direção visual**: Cozinha no fim de tarde, luz dourada de janela, xícara de café pela metade e prato com restos de lanche em primeiro plano desfocado. A cena desloca a atenção para a tarde sem explicar o gatilho. Corta antes da resposta.
- **Prompt de imagem**: ```IMG-PAT-06, mesma série, late afternoon kitchen, golden window light, half cup of coffee and snack plate in soft-focus foreground, empty counter space on left for text```

### Card 4 — Fechamento + CTA
- **Texto do card**: "Um pesquisador do sono explica o gatilho no vídeo. Toque em Saiba mais."
- **Direção visual**: Mulher de ~48 anos dormindo tranquila, quarto ao amanhecer, luz suave azulada. Resolução emocional sem revelar produto nem mecanismo. Único card com CTA.
- **Prompt de imagem**: ```IMG-PAT-06, mesma série, 48-year-old woman peacefully asleep, soft dawn light through curtains, calm and restorative mood, subject on right third```

**SPECS**: 1:1 (1080x1080) em TODOS os cards; série com mesma luz quente/âmbar nos cards 1-3 e virada azulada proposital no card 4 (contraste de resolução).
**CLAIMS USADOS**: nenhum claim numérico (arco de curiosidade; claims vivem no destino)
````

---

## Erros Comuns

| # | Erro | Consequência | Correção |
|---|------|--------------|----------|
| 1 | Card 1 que não funciona sozinho | A maioria vê só o card 1 e passa reto; o arco nunca começa | Testar o card 1 como se fosse um estático: para o scroll sem os irmãos? |
| 2 | Card intermediário que resolve a tensão | O swipe morre no meio; os cards seguintes não são vistos | Todo card 2..N-1 termina incompleto (cliffhanger) |
| 3 | CTA em card do meio | O clique compete com o swipe e o arco perde os dois | CTA SÓ no último card |
| 4 | Cards com luz/estilo/grade de cor diferentes | Série parece 4 anúncios soltos; quebra a leitura de capítulos | Declarar o estilo-mãe (IMG-PAT) uma vez e herdar em todos os prompts |
| 5 | Revelar o produto/mecanismo no card final quando o CTA é tease | Fecha o loop no criativo; o destino perde a função (GA-06) | Resolução EMOCIONAL no card N; a resposta factual vive no destino |
| 6 | Texto do card com mais de 12 palavras | Card vira slide de palestra; ninguém lê no feed | Cortar até a tensão caber em 1 linha |
| 7 | Arco com 8-10 cards "para aproveitar o limite" | Taxa de swipe despenca depois do card 5 | 3-5 cards; se o argumento pede mais, o formato certo é vídeo ou o destino |
| 8 | Carrossel sem par safe | Reprova o lote no GA-03 | Intrigante `CAR` pareia com versão safe (pode ser `IMG`) registrada no PAR |
| 9 | Claim numérico num card sem fonte no claims-map | FIX/KILL no GA-05 | Todo número citado em card tem fonte na seção 10 do brief |
| 10 | Cards em aspect ratios mistos | Corte imprevisível no placement | 1:1 (1080x1080) em todos os cards, sem exceção |
