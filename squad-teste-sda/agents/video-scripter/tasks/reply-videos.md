---
task: "Reply Videos (vídeo-resposta com sticker)"
order: 2
input: |
 - objecoes-da-rita: objeções/comentários reais minerados na fundação (output/fundacao/avatar-verbatim.md e output/fundacao/recon-criativos.md)
 - objections-playbook: pipeline/data/objections-playbook.yaml (banco de objeções universais + estratégias de neutralização)
 - hook-bank: output/hook-bank.md (hooks aprovados no C3)
 - destino-do-clique: output/fundacao/destino-do-clique.md (CTA compatível)
 - voz-do-expert: output/fundacao/voz-do-expert.md (CONDICIONAL — se pessoa real grava)
output: |
 - Seção "REPLY VIDEOS" em output/rodada-NN/scripts-video.md — série de vídeos 32-42s, um por objeção, com sticker + shot list
---

# Reply Videos (vídeo-resposta com sticker)

Produz a série de vídeos-resposta para retargeting: vídeo curto que responde um comentário/objeção real com **sticker do comentário na tela**. Excelente para retargeting de audiência warm `[fonte: EXTRACT-MOD-09-13.md]`. Duração: **32-42s** `[fonte: EXTRACT-MOD-09-13.md]`.

## Processo

### Passo 1: Montar a lista de objeções (matéria-prima da Rita)
- Coletar os comentários/objeções reais minerados pela Rita na fundação (avatar-verbatim.md / recon-criativos.md).
- Selecionar as **top 10-15 razões pelas quais prospects não compraram** `[fonte: EXTRACT-MOD-09-13.md]`.
- Cruzar com `pipeline/data/objections-playbook.yaml`: para cada objeção real, localizar a objeção universal correspondente (OBJ-NNN) e herdar a `neutralization_strategy` e o template como base da resposta.
- **Prioridade: a formulação REAL do comentário** (palavras do avatar) vira o texto do sticker — o playbook dá a estratégia, não a frase.

### Passo 2: Gerar os scripts em lote
Usar o Prompt C (knowledge/prompts.md §2) preenchido com a lista de objeções `[fonte: EXTRACT-MOD-09-13.md]`. Formato por script: **Hook (1 linha) + 3 bullet talking points (30s) + CTA (1 linha) + sticker copy recomendado (estilo tocomment)**. Linguagem direta, benefit-driven, tom de retargeting.

### Passo 3: Formatar cada vídeo no template com timing
Estrutura com timing `[fonte: EXTRACT-MOD-09-13.md]`:
```
Sticker overlay (tocomment) — visível desde o frame 1
Hook (0-3s) — reconhece a objeção de frente
Answer (3-30s) — os 3 talking points, com prova/número quando houver
CTA (final) — total 32-42s
```
- Edição: overlay do sticker, formato **vertical**, salvar para retargeting. Stack: tocomment.com (sticker) + CapCut (edição) `[fonte: EXTRACT-MOD-09-13.md]`.
- Voz: se voz-do-expert.md existe, a resposta usa o Voice DNA; senão, tom do avatar-verbatim (é uma resposta de pessoa, não de marca).

### Passo 4: Cobertura da série
- 1 vídeo por objeção — série de 10-15 vídeos (Template Retargeting Objection Series) `[fonte: EXTRACT-MOD-09-13.md]`.
- Como reply video é resposta direta (audiência warm), o "hook alternativo" do GA-03 se aplica por SÉRIE, não por vídeo: se o brief pedir menos de 10 objeções, criar ≥3 variações de hook para as 3 objeções mais críticas (severity: critical no playbook).
- CTA compatível com o destino e com o tier de retargeting (`pipeline/data/retargeting-tiers.yaml`): quem já viu a VSL pode receber CTA direto.

### Passo 5: Publicação e medição (instrução no output)
Publicar como orgânico e/ou ad de retargeting para audiência warm; medir CTR/CVR e iterar nos scripts que mais convertem `[fonte: EXTRACT-MOD-09-13.md]` — a instrução vai no output para o Dante usar no plano de lançamento.

## Formato de Output (por peça)

```markdown
### [R{rodada}-{angulo}-RPL-{hook}] — Objeção: "{resumo}"
- **Formato:** Reply video | **Plataforma/placement:** {de formatos-plataforma.yaml, vertical}
- **Duração alvo:** 32-42s | **Modo de CTA:** {tease | direto} | **Tier de retargeting:** {tier}
- **Objeção real (verbatim da Rita):** "{comentário literal}"
- **Objeção do playbook:** OBJ-{NNN} | **Estratégia:** {neutralization_strategy}
- **Sticker copy (tocomment):** "{texto exato do sticker}"
- **Hook usado:** H{NN} (alternativos: H{NN}, H{NN} — quando aplicável)

| Tempo | Vídeo (o que aparece) | Áudio/Fala | Texto on-screen |
|-------|----------------------|------------|-----------------|
| 0:00-0:03 | sticker overlay + pessoa olha pra câmera | Hook: ... | {sticker visível} |
| 0:03-0:30 | ... | Talking points 1-3 | ... |
| 0:30-0:42 | ... | CTA | ... |
```

## Quality Checklist

- [ ] Série cobre as top 10-15 objeções reais (ou o nº dimensionado no brief)
- [ ] Sticker usa a formulação REAL do comentário (palavras do avatar, não paráfrase de marca)
- [ ] Toda objeção mapeada a um OBJ-NNN do playbook com estratégia herdada
- [ ] Duração 32-42s por vídeo `[fonte: EXTRACT-MOD-09-13.md]`
- [ ] Estrutura: sticker + Hook 0-3s + Answer 3-30s + CTA `[fonte: EXTRACT-MOD-09-13.md]`
- [ ] Formato vertical + instrução de edição (tocomment + CapCut)
- [ ] Primeiros segundos funcionam no mute (sticker + texto on-screen carregam)
- [ ] Voz do expert aplicada quando voz-do-expert.md existe
- [ ] ID no padrão R{rodada}-{angulo}-RPL-{hook} (GA-07)
- [ ] Zero termos da anti-ia-blacklist (GA-04); claims com fonte (GA-05)
