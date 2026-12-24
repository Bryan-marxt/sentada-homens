# Template — Reply Video 32-42s (formato `RPL`)

> **Fontes:** `[fonte: EXTRACT-MOD-09-13.md]`
> **Usado por:** Vitor Vídeo 🎬 (video-scripter) — task `agents/video-scripter/tasks/reply-videos.md`, step-07-scripts-video
> **Output:** seção "REPLY VIDEOS" de `output/rodada-NN/scripts-video.md`
> **ID da peça:** `R{rodada}-{angulo}-RPL-{hook}` (`pipeline/protocols/nomenclatura.md`)

---

## Para que serve

Roteirizar o **Common Reply Video**: vídeo-resposta curto que responde comentários/objeções comuns com sticker do comentário na tela; excelente para retargeting `[fonte: EXTRACT-MOD-09-13.md]`. Cada objeção que impede a compra vira uma peça de 32-42s. A série completa (Retargeting Objection Series) cobre as top 10-15 objeções, um vídeo por objeção `[fonte: EXTRACT-MOD-09-13.md]`.

## Quando usar

| Dimensão | Indicação |
|----------|-----------|
| **Formato** | Vídeo vertical de 30-45s (recomendado **32-42s**), gravação selfie + edição CapCut `[fonte: EXTRACT-MOD-09-13.md]` |
| **Awareness** | Product Aware / Most Aware — audiência WARM que viu o criativo/destino e não comprou `[fonte: EXTRACT-MOD-09-13.md]` |
| **Plataforma** | TikTok e Reels como orgânico E/OU ad de retargeting `[fonte: EXTRACT-MOD-09-13.md]`. Tiers de audiência em `pipeline/data/retargeting-tiers.yaml` |
| **Insumo obrigatório** | Objeções REAIS mineradas pela Rita (`output/fundacao/avatar-verbatim.md`) + banco `pipeline/data/objections-playbook.yaml` |

**Quando NÃO usar:** tráfego frio sem histórico (não há comentário para responder — usar UGC/VAD); campanha sem objeções coletadas (devolver ao recon antes de roteirizar).

## Processo-mãe (Metodologia A — série de reply videos)

1. Coletar comentários/top objeções; 2) Selecionar 10-15 razões pelas quais prospects não compraram; 3) Para cada razão: criar sticker (tocomment.com), escrever script de 30-45s, gravar vertical, editar no CapCut; 4) Publicar orgânico e/ou rodar como ad de retargeting para audiência warm; 5) Medir CTR/CVR e iterar nos scripts que mais convertem `[fonte: EXTRACT-MOD-09-13.md]`.

Stack de ferramentas: **tocomment.com** (stickers/overlays de comentário) + **CapCut** (edição vertical). Fluxo: sticker → gravação vertical → edição CapCut → publicar orgânico/retargeting `[fonte: EXTRACT-MOD-09-13.md]`.

---

## Estrutura da peça (timing oficial: 32-42s)

Estrutura com timing do vídeo-resposta: Sticker overlay (tocomment) → Hook (0-3s) → Answer (3-30s) → CTA no final `[fonte: EXTRACT-MOD-09-13.md]`. Formato de escrita por peça: Hook (1 linha) → 3 bullet talking points (~30s) → CTA (1 linha) + sticker copy recomendado `[fonte: EXTRACT-MOD-09-13.md]`.

```
STICKER (overlay na tela desde o frame 1)
  "{COMENTARIO_REAL_VERBATIM}" — @{usuario}
  (copiar a objeção como o avatar escreve, de output/fundacao/avatar-verbatim.md)

0:00-0:03  HOOK (1 linha)
  {HOOK_H_NN_DO_BANK — reagindo diretamente ao comentário}

0:03-0:08  VALIDAÇÃO (abre a resposta reconhecendo a objeção)
  {RECONHECER_SEM_DEFENSIVA — ex.: "pergunta justa" / "eu pensaria igual"}
  (estratégias de reconhecimento: anchor-and-explain, chef-analogy —
   pipeline/data/objections-playbook.yaml -> neutralization_strategies)

0:08-0:35  RESPOSTA (3 bullet talking points, ~30s)
  • {TALKING_POINT_1 — o fato que desmonta a objeção}
  • {TALKING_POINT_2 — prova/caso real com fonte (GA-05)}
  • {TALKING_POINT_3 — reframe final}

0:35-0:42  CTA (1 linha, tom retargeting)
  {CTA_DIRETO_OU_TEASE — congruente com output/fundacao/destino-do-clique.md}
```

**Shot list:**

| Tempo | Vídeo | Áudio/Fala | Texto on-screen |
|-------|-------|------------|-----------------|
| 0:00-0:03 | Selfie vertical, sticker do comentário visível | `{HOOK}` | sticker + `{CAPTION}` |
| 0:03-0:08 | Mesmo enquadramento, aproxima levemente | `{VALIDACAO}` | `{CAPTION}` |
| 0:08-0:35 | Jump-cuts entre os 3 pontos | `{3_TALKING_POINTS}` | 1 caption por ponto |
| 0:35-0:42 | Olho na lente | `{CTA}` | `{CTA_ON_SCREEN}` |

Linguagem direta, benefit-driven, tom de retargeting `[fonte: EXTRACT-MOD-09-13.md]`. Edição: overlay do sticker, formato vertical, salvar para retargeting `[fonte: EXTRACT-MOD-09-13.md]`.

## Variações por tipo de objeção

Mapear cada peça da série a uma estratégia de neutralização de `pipeline/data/objections-playbook.yaml`:

| Tipo de objeção (exemplos do playbook) | Estratégia da resposta (bullets 1-3) | Tom do hook |
|----------------------------------------|--------------------------------------|-------------|
| Preço alto ("tá muito caro") | `cost-of-delay` — custo de NÃO agir agora | Confronto gentil |
| Preço baixo ("barato demais, é furada") | `anchor-and-explain` — ancorar preço alto, justificar o atual | Cumplicidade |
| Ceticismo ("não acredito / promessa demais") | `social-proof-stack` + `specific-cases` — empilhar provas e casos reais | Prova na mão |
| "Já tentei e não funcionou" | `chef-analogy` + `differentiation` — ferramenta vs método; o que é diferente aqui | Empatia |
| Falta de tempo | `time-reframe` + `simplification` — tempo como investimento curto | Leveza |
| Medo de risco | `risk-reversal` — todo o risco no vendedor (garantia) | Segurança |
| "Não é pra mim / meu caso é diferente" | `specific-cases` + `bridge-to-familiar` — casos do mesmo perfil | Identificação |

Regra da série: 1 objeção = 1 vídeo = 1 ID. Nunca responder 2 objeções na mesma peça de 32-42s.

## Prompt de produção em lote (verbatim)

> "You are a conversion copywriter. From the following top 12 objections for [product], write 12 short video scripts, each 32–42 seconds, formatted: Hook (1 line), 3 bullet talking points (30s), CTA (1 line). Include recommended sticker copy (tocomment style) for each. Keep language direct, benefit-driven, and use a retargeting tone. Top objections: [lista]." `[fonte: EXTRACT-MOD-09-13.md]`

Adaptar `[product]` e `[lista]` com o produto do briefing e as objeções verbatim da Rita; revisar o output contra este template e a blacklist antes de entrar no lote.

## Exemplo preenchido

Âncoras reais do playbook do projeto; estrutura e timing da base `[fonte: EXTRACT-MOD-09-13.md]`:

```
STICKER: "Tá muito caro, não tenho esse dinheiro agora."
         (objeção OBJ-001 de pipeline/data/objections-playbook.yaml)

0:00-0:03  HOOK: "Esse comentário aqui me fez parar tudo pra gravar isso."
           (ilustrativo — na produção, hook H{NN} do bank)

0:03-0:08  VALIDAÇÃO: "E eu entendo. Sério."

0:08-0:35  RESPOSTA (estratégia cost-of-delay, do playbook):
           • "Quanto está te custando continuar onde você está?"
           • "Mais um mês perdendo cliente. Mais um trimestre travado
              no mesmo faturamento."
           • "O preço do método cabe num cartão. O preço de continuar
              parado, não."

0:35-0:42  CTA: "O link tá aqui embaixo. Resolve isso hoje."
           (modo direto — audiência warm)
```

## Erros comuns

1. **Sticker inventado** — o comentário do sticker é REAL, verbatim da mineração da Rita; sticker fake quebra o formato e a confiança.
2. **Estourar 42s** — acima disso vira UGC comum e perde o ritmo de resposta; a faixa é 30-45s, recomendado 32-42s `[fonte: EXTRACT-MOD-09-13.md]`.
3. **Responder na defensiva** — pular a validação e ir direto ao contra-ataque soa vendedor encurralado.
4. **Mais de 3 talking points** — a resposta tem ~30s; 3 bullets é o teto `[fonte: EXTRACT-MOD-09-13.md]`.
5. **Rodar para tráfego frio** — reply video é peça de retargeting/warm `[fonte: EXTRACT-MOD-09-13.md]`; em frio o sticker não tem contexto.
6. **Claim sem fonte no talking point 2** — toda prova com fonte no claims-map (GA-05).
7. **Esquecer o par métrica** — medir CTR/CVR e iterar nos scripts que mais convertem `[fonte: EXTRACT-MOD-09-13.md]`; sem ID (GA-07) a métrica não volta.

## Checklist antes de entregar

- [ ] Objeção real, verbatim, 1 por peça (fonte: avatar-verbatim.md / objections-playbook.yaml)
- [ ] Sticker copy recomendado incluído (estilo tocomment) `[fonte: EXTRACT-MOD-09-13.md]`
- [ ] Timing: hook 0-3s, resposta até ~0:35, total 32-42s `[fonte: EXTRACT-MOD-09-13.md]`
- [ ] Hook (1 linha) + 3 bullets + CTA (1 linha) `[fonte: EXTRACT-MOD-09-13.md]`
- [ ] Estratégia de neutralização declarada (objections-playbook.yaml)
- [ ] Shot list vertical completa + captions (mute-proof)
- [ ] Zero termos da `pipeline/data/anti-ia-blacklist.yaml` (GA-04)
- [ ] ID `R{rodada}-{angulo}-RPL-{hook}` no heading da peça (GA-07)
- [ ] Série cobre as top 10-15 objeções (1 vídeo por objeção) `[fonte: EXTRACT-MOD-09-13.md]`
