---
name: retail-expose
description: Gera shot list de retail-expose 15s (preço de loja/varejo exposto vs oferta própria, tom forbidden/insider) para um produto/loja informado, com a persona do Vitor Vídeo 🎬 — sem rodar o pipeline. Inclui ≥3 variações de hook + par safe.
user_invocable: true
keywords: ["retail", "expose", "loja", "varejo", "preço", "etiqueta", "15s", "tiktok shop"]
---

# Retail-Expose 15s 🎬

Skill AVULSA — roda SEM o Capitão (autorizada em `squad.yaml` → `orchestration.except_in`). Não é o step-07: é um criativo de 15 segundos pronto para filmar hoje.

## Quando Usar
- Produto físico vendido também no varejo (ou com concorrente direto de prateleira) e oferta superior no canal próprio (TikTok Shop / Shopify / checkout)
- O usuário tem (ou consegue) filmagem in-store da etiqueta de preço e quer a shot list segundo a segundo
- Precisa de um criativo de conversão direta rápido, sem abrir campanha

## Quando NÃO Usar
- Produto SEM presença em loja física/varejo comparável, ou discrepância de preço não verificável → o formato não se aplica; não improvisar comparação sem prova filmável
- Lote completo de vídeo da rodada (com GA-03) → use `/run` — retail-expose do lote nasce no step-07 com a task `agents/video-scripter/tasks/retail-expose.md`
- Vídeo-resposta a comentários/objeções → use `/reply-videos`
- Destino tease (VSL/advertorial) — retail-expose é CTA direto de oferta; para tease, outro formato

## Princípio Core
Expor o preço da loja e mostrar a oferta superior no canal próprio, em 15 segundos, tom **forbidden/insider**: "This really great hook might get fired for exposing this... feels forbidden. People like forbidden things." `[fonte: EXTRACT-MOD-09-13.md]`. TikTok: 8% do tráfego compra ou sai em 30s `[fonte: EXTRACT-MOD-09-13.md]` — 15s resolve a decisão dentro da janela. Neste formato, o texto on-screen É o script: a mensagem inteira passa sem áudio.

## Inputs Necessários
- **Produto**: o que é vendido
- **Loja/varejo + preço de prateleira (R$X)**: onde o produto (ou concorrente direto comparável) está exposto — REAL e verificável
- **Oferta própria (R$Y ou "frete grátis + brinde")**: preço e canal (TikTok Shop / site / checkout)
- **Capacidade de filmar**: dá para filmar in-store (ou existe footage lícito)?
- **Plataforma** (opcional): TikTok / Reels — default TikTok vertical

**Pré-condição dura:** discrepância REAL e verificável — "Keep it legal (no false claims)" `[fonte: EXTRACT-MOD-09-13.md]`. Sem preço de prateleira confirmável ou sem filmagem exequível, declarar que o formato não se aplica e sugerir alternativa (`/reply-videos` ou `/run`). Não inventar preço nem loja.

## Passos

1. **Encarnar o Vitor** — ler `agents/video-scripter/agent.md` (persona, princípios, anti-patterns). Timestamps exatos, shot list em tabela, mute-first.
2. **Coletar e validar a discrepância** — nome da loja, preço de prateleira (R$X), oferta própria (R$Y), fonte da prova (foto da etiqueta / link). Se `output/fundacao/recon-criativos.md` existir, cruzar com os dados da Rita. Registrar a fonte junto ao claim — se a peça for promovida a uma rodada, o claim de preço entra no claims-map com fonte (GA-05).
3. **Gerar o script de 15s** — tom forbidden/insider, framework `[fonte: EXTRACT-MOD-09-13.md]`: 1) filmagem na loja física mostrando preço/concorrente; 2) discrepância de preço/oferta direta no seu canal; 3) CTA direto (ex.: "compra aqui" / "frete grátis").
4. **Montar a shot list segundo a segundo** — molde canônico: `core/templates/squad/retail-expose-template.md`; base `[fonte: EXTRACT-MOD-09-13.md]`:

   | Tempo | Cena |
   |-------|------|
   | 0-4s | filmagem in-store da etiqueta de preço |
   | 4-8s | overlay "Você paga R$X na {loja}" |
   | 8-12s | "No nosso canal: R$Y" |
   | 12-15s | CTA |

   Formato vertical; specs de `pipeline/data/formatos-plataforma.yaml` (TikTok/Reels). Texto on-screen EXATO em cada corte, máximo 6-8 palavras por card.
5. **Gerar as variações** — ≥3 variações de abertura sobre a MESMA prova, variando o hook dos 0-4s: ângulo proibido ("não era pra eu mostrar isso"), choque de preço (close na etiqueta), comparação (produto lado a lado). Se `output/hook-bank.md` existir, usar hooks numerados `Hnn` compatíveis; senão, aberturas ad-hoc marcadas como AVULSO.
6. **Parear com a versão safe** — versão direta sem tom "proibido": comparação de preço factual + CTA. Toda intrigante nasce com par safe.
7. **Entregar no chat.** Se o usuário quiser persistir, gravar em `output/avulsos/retail-expose-AAAA-MM-DD.md` — peça avulsa está FORA do pipeline: não conta para GA-03, não tem ID `R{rodada}-...` e só entra numa matriz de teste após review da Vera e nomenclatura do Dante (step-09/10).

## Formato do Output (por variação)

```markdown
### Variação {N} ({proibido | choque de preço | comparação | SAFE}) — {loja exposta}
- **Duração:** 15s exatos | **Formato:** vertical | **Modo de CTA:** direto
- **Prova da discrepância:** {loja} R${X} vs nosso canal R${Y} — fonte: {foto da etiqueta / link / recon-criativos.md}
- **Hook:** {H{NN} do banco | AVULSO: "{texto}"} | **Par:** {safe | intrigante} da Variação {N}

| Tempo | Vídeo (o que aparece) | Áudio/Fala | Texto on-screen (EXATO) |
|-------|----------------------|------------|-------------------------|
| 0:00-0:04 | filmagem in-store da etiqueta | ... | "..." |
| 0:04-0:08 | overlay de comparação | ... | "Você paga R${X} na {loja}" |
| 0:08-0:12 | oferta no canal próprio | ... | "No nosso site: R${Y}" |
| 0:12-0:15 | CTA | ... | "{CTA}" |
```

Rodapé: instruções de gravação (celular, in-store, 1 pessoa, sem set) + edição (CapCut, overlay de texto hardcoded) + aviso de prova (guardar a foto da etiqueta como fonte do claim).

## Guardrails
- Duração EXATA de 15s; shot list com no mínimo 4 cortes cronometrados `[fonte: EXTRACT-MOD-09-13.md]`
- Mensagem completa funciona no MUTE — texto on-screen carrega tudo
- Discrepância real, verificável, com fonte registrada — zero claims falsos (régua do GA-05)
- ≥3 variações de hook sobre a mesma prova + par safe factual (régua do GA-03)
- Filmagem exequível com celular — se a shot list exigir mais que isso, ela está errada
- Zero termos de `pipeline/data/anti-ia-blacklist.yaml` (régua do GA-04)
