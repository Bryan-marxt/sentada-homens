# Template — Retail-Expose 15s (formato `RTE`)

> **Fontes:** `[fonte: EXTRACT-MOD-09-13.md]`
> **Usado por:** Vitor Vídeo 🎬 (video-scripter) — task `agents/video-scripter/tasks/retail-expose.md`, step-07-scripts-video
> **Output:** seção "RETAIL-EXPOSE" de `output/rodada-NN/scripts-video.md`
> **ID da peça:** `R{rodada}-{angulo}-RTE-{hook}` (`pipeline/protocols/nomenclatura.md`)

---

## Para que serve

Roteirizar o **Retail-Expose Hook**: criativo em vídeo para produtos também vendidos no varejo — expor o preço da loja física e mostrar a oferta superior no canal próprio. Passos do framework: 1) Filmagem na loja física mostrando preço/concorrente; 2) Mostrar discrepância de preço/oferta direta no seu canal (TikTok Shop / Shopify); 3) CTA direto (ex.: "Buy here" / "Free + shipping"). Duração sugerida: **15 segundos**. Tom: **"forbidden/insider"** `[fonte: EXTRACT-MOD-09-13.md]`.

O motor psicológico é o gatilho do "proibido": "This really great hook might get fired for exposing this... feels forbidden. People like forbidden things." `[fonte: EXTRACT-MOD-09-13.md]`

## Quando usar

| Dimensão | Indicação |
|----------|-----------|
| **Formato** | Vídeo vertical de 15s exatos, filmagem in-store com celular + overlays de texto |
| **Awareness** | Product Aware / Most Aware — o viewer já conhece a categoria; a peça vende o CANAL, não o conceito |
| **Plataforma** | TikTok em primeiro lugar (TikTok Shop) `[fonte: EXTRACT-MOD-09-13.md]`; Reels. Specs em `pipeline/data/formatos-plataforma.yaml` |
| **CTA** | SEMPRE direto (compra/oferta) — este formato não funciona em modo tease |
| **Capacidade** | Exige acesso a loja física para filmar (pergunta 5 do briefing) e produto com presença real no varejo |

**Quando NÃO usar:** produto sem versão/concorrente no varejo físico; destino do clique em modo tease (VSL/advertorial); comparação de preço que não se sustenta com evidência real (GA-05 mata a peça).

---

## Estrutura — shot list segundo a segundo (oficial)

Shot list do template: 0-4s filmagem in-store da etiqueta de preço; 4-8s overlay "You're paying $X at [store]"; 8-12s "On our shop you get it for $Y"; 12-15s CTA `[fonte: EXTRACT-MOD-09-13.md]`.

| Tempo | Vídeo | Áudio/Fala | Texto on-screen |
|-------|-------|------------|-----------------|
| **0-4s** | Filmagem in-store: mão/câmera aproxima da **etiqueta de preço real** na gôndola de `{LOJA}` | `{HOOK_H_NN_DO_BANK — tom insider, ex. sussurrado}` | `{PRECO_DA_LOJA_VISIVEL_NA_ETIQUETA}` |
| **4-8s** | Congela/zoom na etiqueta + overlay gráfico | `{FALA_DA_DISCREPANCIA}` | **"You're paying ${X} at {LOJA}"** → adaptar: "Você tá pagando R$ {X} na {LOJA}" |
| **8-12s** | Corte para o canal próprio (tela do TikTok Shop / loja) mostrando a oferta | `{OFERTA_SUPERIOR}` | **"On our shop you get it for ${Y}"** → adaptar: "Aqui você leva por R$ {Y}" + `{BONUS_OU_CONDICAO}` |
| **12-15s** | Zoom no botão/oferta | `{CTA_DIRETO}` | `{CTA — ex.: "Buy here" / "Free + shipping"}` |

Regras de escrita:
- Texto on-screen EXATO e timing de cada corte definidos no script — não delegar à edição `[fonte: EXTRACT-MOD-09-13.md]`.
- Tom forbidden/insider na fala E no enquadramento (câmera "escondida", voz baixa, cara de flagra).
- Mute-proof: os 4 cards de texto contam a história inteira sem som.
- Legal: **"Keep it legal (no false claims)"** `[fonte: EXTRACT-MOD-09-13.md]` — preço da loja tem que ser real e filmado; a comparação entra no claims-map da Vera (GA-05).

## Prompt de produção (verbatim)

> "Write a 15-second TikTok ad script and shot list for a 'retail expose' format. Product: [nome]. Competitor/store example: [ex.: Sephora price $X]. Include exact on-screen text, timing for each cut, and CTA. Tone: forbidden/insider. Keep it legal (no false claims)." `[fonte: EXTRACT-MOD-09-13.md]`

Adaptar `[nome]` e o exemplo de loja/preço com dados REAIS do recon; revisar o output contra a shot list oficial acima.

## Exemplo preenchido

Âncora real do prompt da base (exemplo Sephora `[fonte: EXTRACT-MOD-09-13.md]`); preenchimento ilustrativo marcado:

| Tempo | Vídeo | Áudio/Fala *(ilustrativo)* | Texto on-screen |
|-------|-------|----------------------------|-----------------|
| 0-4s | Câmera de celular meio escondida aproximando da etiqueta na prateleira da Sephora | "Não era pra eu tá filmando isso..." | Etiqueta real: preço $X `[fonte: EXTRACT-MOD-09-13.md]` |
| 4-8s | Zoom na etiqueta, overlay vermelho | "É isso que você paga na loja." | "You're paying $X at Sephora" `[fonte: EXTRACT-MOD-09-13.md]` |
| 8-12s | Corte para a tela do TikTok Shop com o produto | "O MESMO produto. Olha o preço aqui." | "On our shop you get it for $Y" `[fonte: EXTRACT-MOD-09-13.md]` |
| 12-15s | Zoom no botão de compra | "Corre antes que arrumem isso." | "Free + shipping" `[fonte: EXTRACT-MOD-09-13.md]` |

## Erros comuns

1. **Estourar 15 segundos** — o formato É 15s `[fonte: EXTRACT-MOD-09-13.md]`; cada segundo a mais dilui o flagra.
2. **Preço/loja inventados** — sem filmagem real da etiqueta a peça é claim sem fonte → FIX/KILL no GA-05. "Keep it legal (no false claims)" `[fonte: EXTRACT-MOD-09-13.md]`.
3. **Tom de comercial** — locução animada mata o "forbidden/insider"; o formato pede cara de segredo vazado `[fonte: EXTRACT-MOD-09-13.md]`.
4. **CTA tease** — este formato fecha em compra direta ("Buy here" / "Free + shipping") `[fonte: EXTRACT-MOD-09-13.md]`; tease aqui é incongruência (GA-06).
5. **Texto on-screen genérico** — os overlays de preço (etapas 4-8s e 8-12s) SÃO a copy; sem eles a peça não existe no mute.
6. **Comparação desleal juridicamente frágil** — checar `pipeline/data/compliance-claims.yaml` (plataforma × nicho) antes de citar concorrente nominalmente.

## Checklist antes de entregar

- [ ] Duração total: 15s exatos, 4 cortes cronometrados `[fonte: EXTRACT-MOD-09-13.md]`
- [ ] Etiqueta de preço REAL filmada in-store (evidência do claim)
- [ ] Overlays com preço da loja ($X) e oferta própria ($Y) — texto exato no script
- [ ] Tom forbidden/insider na fala e no enquadramento `[fonte: EXTRACT-MOD-09-13.md]`
- [ ] CTA direto (Buy here / Free + shipping / equivalente pt-BR) `[fonte: EXTRACT-MOD-09-13.md]`
- [ ] Peça funciona 100% no mute (4 cards contam a história)
- [ ] Claim de comparação registrado no claims-map (GA-05) + compliance-claims.yaml checado
- [ ] Zero termos da `pipeline/data/anti-ia-blacklist.yaml` (GA-04)
- [ ] ID `R{rodada}-{angulo}-RTE-{hook}` no heading da peça (GA-07)
