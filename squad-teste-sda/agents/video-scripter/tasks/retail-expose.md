---
task: "Retail-Expose 15s (shot list segundo a segundo)"
order: 3
input: |
 - recon-criativos: output/fundacao/recon-criativos.md (preço/oferta do concorrente ou da loja física — dados da Rita)
 - briefing-calibrado: output/fundacao/briefing-calibrado.md (pergunta 5: existe loja física/varejo acessível para filmar?)
 - hook-bank: output/hook-bank.md (hooks aprovados no C3)
 - destino-do-clique: output/fundacao/destino-do-clique.md (para onde vai o clique da oferta)
output: |
 - Seção "RETAIL-EXPOSE" em output/rodada-NN/scripts-video.md — vídeos de 15s com shot list segundo a segundo e texto on-screen exato
---

# Retail-Expose 15s (shot list segundo a segundo)

Produz o criativo de **15 segundos** para produtos também vendidos no varejo: expor o preço da loja e mostrar a oferta superior no canal próprio (TikTok Shop / Shopify / checkout). Tom **"forbidden/insider"** `[fonte: EXTRACT-MOD-09-13.md]` — o gatilho do proibido: "This really great hook might get fired for exposing this... feels forbidden. People like forbidden things." `[fonte: EXTRACT-MOD-09-13.md]`

## Pré-condição

Este formato SÓ se aplica quando: (a) o produto (ou concorrente direto comparável) existe em loja física/varejo com preço visível, E (b) a pergunta 5 do briefing confirma capacidade de filmar in-store (ou usar footage lícito). Sem isso, reportar ao Capitão que o formato RTE sai da matriz da rodada — não improvisar comparação sem prova filmável.

## Processo

### Passo 1: Coletar os dados da discrepância
- Do recon da Rita: nome da loja/concorrente, preço de prateleira ($X), e a oferta própria ($Y ou "Free + shipping").
- A discrepância precisa ser REAL e verificável — "Keep it legal (no false claims)" `[fonte: EXTRACT-MOD-09-13.md]`. Claim de preço entra no claims-map com fonte (GA-05).

### Passo 2: Gerar o script com o prompt pronto
Usar o Prompt D (knowledge/prompts.md §1): script de 15s + shot list com texto on-screen exato, timing de cada corte e CTA, tom forbidden/insider `[fonte: EXTRACT-MOD-09-13.md]`.

### Passo 3: Montar a shot list no template segundo a segundo
Template base `[fonte: EXTRACT-MOD-09-13.md]`:

| Tempo | Cena |
|-------|------|
| 0-4s | filmagem in-store da etiqueta de preço |
| 4-8s | overlay "You're paying $X at [store]" |
| 8-12s | "On our shop you get it for $Y" |
| 12-15s | CTA |

Framework completo: 1) Filmagem na loja física mostrando preço/concorrente; 2) Mostrar discrepância de preço/oferta direta no seu canal; 3) CTA direto (ex.: "Buy here" / "Free + shipping") `[fonte: EXTRACT-MOD-09-13.md]`.

- **Mute-first:** neste formato o texto on-screen É o script — a mensagem inteira precisa passar sem áudio. TikTok: 8% do tráfego compra ou sai em 30s `[fonte: EXTRACT-MOD-09-13.md]` — 15s resolve a decisão dentro da janela.
- Formato vertical; specs de `pipeline/data/formatos-plataforma.yaml` (TikTok/Reels).

### Passo 4: Variações (GA-03)
- ≥3 variações de abertura sobre a mesma prova: variar o hook dos 0-4s (ex.: ângulo "proibido" — "não era pra eu mostrar isso"; ângulo choque de preço — close na etiqueta; ângulo comparação — produto lado a lado). Hooks numerados do bank.
- Par safe: versão direta sem tom "proibido" (comparação de preço factual + CTA).

## Formato de Output (por peça)

```markdown
### [R{rodada}-{angulo}-RTE-{hook}] — {loja/concorrente exposto}
- **Formato:** Retail-expose | **Plataforma/placement:** {TikTok/Reels vertical, de formatos-plataforma.yaml}
- **Duração alvo:** 15s | **Modo de CTA:** direto
- **Prova da discrepância:** {loja} R${X} vs nosso canal R${Y} — fonte: {recon-criativos.md / foto da etiqueta}
- **Hook usado:** H{NN} (alternativos: H{NN}, H{NN})
- **Par:** {safe | intrigante} de [ID da peça par]

| Tempo | Vídeo (o que aparece) | Áudio/Fala | Texto on-screen (EXATO) |
|-------|----------------------|------------|-------------------------|
| 0:00-0:04 | filmagem in-store da etiqueta | ... | "..." |
| 0:04-0:08 | overlay de comparação | ... | "Você paga R${X} na {loja}" |
| 0:08-0:12 | oferta no canal próprio | ... | "No nosso site: R${Y}" |
| 0:12-0:15 | CTA | ... | "{CTA}" |
```

## Quality Checklist

- [ ] Discrepância de preço REAL, verificável e com fonte no claims-map (GA-05)
- [ ] Duração exata: 15s `[fonte: EXTRACT-MOD-09-13.md]`
- [ ] Shot list segundo a segundo (4 cortes no mínimo) com texto on-screen EXATO
- [ ] Mensagem completa funciona no mute
- [ ] Tom forbidden/insider na versão intrigante + par safe factual
- [ ] ≥3 variações de hook sobre a mesma prova, numeradas do bank (GA-03)
- [ ] CTA direto compatível com o destino (GA-06)
- [ ] Filmagem exequível conforme pergunta 5 do briefing
- [ ] ID no padrão R{rodada}-{angulo}-RTE-{hook} (GA-07)
