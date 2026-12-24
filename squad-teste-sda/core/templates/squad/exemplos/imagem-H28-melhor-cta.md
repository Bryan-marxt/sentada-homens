# Exemplo — Imagem R01-CUR-IMG-H28 (Melhor CTA do lote)

| Campo | Valor |
|-------|-------|
| **ID** | R01-CUR-IMG-H28 |
| **Formato** | IMG (imagem estática) · Moldura EIX-06: **POST SOCIAL** |
| **Ângulo** | CUR — curiosidade sem promessa (aw. 3) |
| **Plataforma** | Meta feed 4:5, Stories/Reels 9:16, 1:1 derivado (TikTok N/A para estático) |
| **Score Vera** | **8.3** — `APPROVE` (maior nota do lado imagem) |
| **Notas por critério** | C1 8 · C2 8 · C3 9 · C4 8 · C5 8 · C6 8 · C7 7 · C8 8 · C9 9 · C10 9 |
| **Gates** | GA-04 PASS · GA-05 PASS · GA-06 PASS |
| **Comentário da Vera** | *"Ritual do rótulo reconhecível; 'Assista antes do próximo pote' = **melhor CTA do lote**"* |

> Copiada **verbatim** de `output/rodada-01/ads-imagem.md`.

---

## R01-CUR-IMG-H28 — A enzima sem nome (moldura social)

| Campo | Valor |
|-------|-------|
| Ângulo | CUR — Curiosidade sem promessa |
| Hook de origem | H28 ⭐ — "Existe uma enzima que dispara depois dos 40 e desmancha colágeno mais rápido do que o corpo consegue repor. Quase nenhuma mulher ouviu falar dela." |
| Tipo | SAFE (CONS-05 — lote 100% safe) |
| PAR | 0 pares S/I na R01 (CONS-05) · Par de moldura EIX-06: `R01-CUR-IMG-H28-V2` (editorial) |
| Awareness alvo | 3 (Solution-Aware) |
| EIX-01 (leitura secundária) | Legitimação: fisiologia dos 40 (o corpo muda) |
| Moldura (EIX-06) | POST SOCIAL |

**HEADLINE** (31 caracteres): A enzima que desmancha colágeno

**PRIMARY TEXT** (gancho = 98 caracteres):
> Existe uma enzima que dispara depois dos 40 e desmancha colágeno mais rápido do que o corpo repõe. Quase nenhuma mulher ouviu falar dela — e é exatamente ela que explica por que tantos potes não mudam nada no espelho. A explicação completa, com o nome da enzima, está gravada em um vídeo. Assista antes do próximo pote.
>
> Este produto não se destina a diagnosticar, tratar, curar ou prevenir qualquer doença. Resultados variam de pessoa para pessoa.

**CTA**: Botão "Saiba mais" (Meta) + última linha do primary text: "Assista antes do próximo pote." (verbo de assistir — tease, congruente com destino VSL)

**DIREÇÃO VISUAL** (pt-BR):
Banheiro real de casa de classe média BR, de manhã. Mulher brasileira de ~50 anos (avatar do brief: 40-60, já tentou a categoria), cabelo preso às pressas, segura um pote de suplemento SEM marca perto do rosto e lê o rótulo com dúvida honesta — sobrancelha franzida de quem procura no rótulo uma resposta que ele não traz. Emoção: curiosidade/dúvida honesta, NUNCA tristeza ou autodepreciação (META-P02). Sujeito no terço esquerdo, espaço negativo no canto superior direito para o bloco de texto. O scroll-stopper é o ritual íntimo reconhecível: ler o rótulo procurando resposta — 6 em cada 10 mulheres 40+ não se veem nos anúncios (FW-09); esta se vê.

**TEXTO NA IMAGEM**: "A enzima que desmancha colágeno" (5 palavras) — bloco de fundo claro + fonte escura (FW-07), faixa central-superior, dentro das safe zones dos 2 masters.

**PROMPT DE IMAGEM** (IMG-PAT-02 · lifestyle UGC-style — texto overlay entra em EDIÇÃO, nunca no gerador):
```
Candid smartphone photo, Brazilian woman in her early 50s, natural gray-streaked
brown hair loosely tied, ordinary middle-class appearance, no heavy makeup,
realistic skin texture with pores and fine lines, standing in a real small home
bathroom in Brazil with lived-in details (toothbrush cup, slightly worn mirror
cabinet, folded towel), holding an unbranded white supplement jar close to her
face and reading the label with an honest puzzled expression, as if searching
for an answer the label does not give, subject on the left third of the frame,
clean negative space on the upper right for a text block, slightly imperfect
framing as if photographed at arm's length, natural morning window light from
the side with soft shadows, no studio lighting, mood: honest doubt and curiosity
(not sadness), amateur smartphone photography aesthetic, looks like a real
person's photo, NOT a stock photo
```
**Negative prompt**: `deformed hands, extra fingers, distorted face, watermark, brand logos, gibberish text, low resolution, oversaturated, studio lighting, heavy retouching, perfect symmetry, stock photo aesthetic, text, before/after comparison, split screen, unflattering close-up of sagging skin, fake interface elements, readable label text`

**SPECS POR PLACEMENT**:
| Placement | Aspect ratio | Observação |
|-----------|-------------|------------|
| Feed Meta | 4:5 (1080x1350) | master — overlay na faixa central-superior |
| Stories/Reels Meta | 9:16 (1080x1920) | reenquadrar sujeito no terço inferior-esquerdo; texto na banda central (fora topo 14% / rodapé 20% / laterais 6%) |
| Feed quadrado / right column | 1:1 (1080x1080) | derivado do 4:5 |
| TikTok in-feed | — | N/A para estático (formatos-plataforma.yaml só define vídeo 9:16 no TikTok — ver Observações) |
Disclaimer SAU-D01: última linha do primary text + campo descrição do anúncio (CONS-06).

**CLAIMS USADOS**: enzima insinuada SEM nome (UMP — tease parcial, destino-do-clique.md §2; nomear = awareness 4, proibido) · ritmo "perde mais rápido do que repõe depois dos 40" = claim 1 na FORMA SEM NÚMERO (destino-do-clique.md claim 1; forma sancionada no hook-bank para H28/H62). Nenhum claim numérico.
