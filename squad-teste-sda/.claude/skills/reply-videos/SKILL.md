---
name: reply-videos
description: Gera série de reply videos 32-42s (vídeo-resposta com sticker de comentário/objeção) a partir de comentários colados pelo usuário + objections-playbook, com a persona do Vitor Vídeo 🎬 — sem rodar o pipeline. Default de 12 objeções.
user_invocable: true
keywords: ["reply", "reply video", "objeção", "objeções", "comentário", "comentários", "sticker", "retargeting"]
---

# Reply Videos 🎬

Skill AVULSA — roda SEM o Capitão (autorizada em `squad.yaml` → `orchestration.except_in`). Não é o step-07: é uma série de retargeting rápida a partir de comentários reais.

## Quando Usar
- O usuário colou comentários/objeções reais (do gerenciador, do perfil, do WhatsApp) e quer a série de vídeos-resposta pronta para gravar
- Precisa de munição de retargeting warm sem abrir campanha nova
- Quer neutralizar em vídeo as top razões pelas quais prospects não compraram

## Quando NÃO Usar
- Lote completo de vídeo da rodada (UGC + reply + retail + VAD + slideshow, com GA-03) → use `/run` — reply videos do lote nascem no step-07 com a task `agents/video-scripter/tasks/reply-videos.md`
- Sem NENHUM comentário/objeção real em mãos e sem produto definido → colete primeiro (ou rode `/run`, que aciona a Rita para minerar objeções na fundação)
- Vídeo de 15s de exposição de preço de loja → use `/retail-expose`
- Só as aberturas/hooks → use `/hook-blitz`

## Princípio Core
Reply video responde um comentário REAL com o **sticker do comentário na tela** — excelente para retargeting de audiência warm; duração 30-45s, recomendado 32-42s `[fonte: EXTRACT-MOD-09-13.md]`. A formulação real do comentário (palavras do avatar) vira o texto do sticker — o playbook dá a estratégia, não a frase. Assumir MUTE: sticker + texto on-screen carregam a mensagem sozinhos.

## Inputs Necessários
- **Comentários/objeções** (matéria-prima): colados pelo usuário, verbatim — quanto mais literais, melhor
- **Produto/oferta + destino do clique**: o que vende e para onde vai o clique (tease vs direto)
- **Quem grava**: expert real / UGC / avatar IA — define a voz (é resposta de pessoa, não de marca)
- **Quantidade**: default 12 objeções = 12 vídeos (aceita 5-15)
- **Plataforma** (opcional): TikTok / Reels / Shorts — default vertical universal

Se o usuário colou menos objeções que a quantidade pedida, completar com as objeções `severity: critical` e `high` de `pipeline/data/objections-playbook.yaml` mais prováveis para o produto. Se colou mais, priorizar por severidade e frequência.

## Passos

1. **Encarnar o Vitor** — ler `agents/video-scripter/agent.md` (persona, princípios, anti-patterns). A gramática é celular + CapCut, timestamps exatos, texto on-screen sempre.
2. **Montar a lista de objeções** — normalizar os comentários colados (agrupar duplicatas, manter a formulação mais visceral de cada grupo). Cruzar cada objeção real com `pipeline/data/objections-playbook.yaml`: localizar a objeção universal correspondente (OBJ-NNN) e herdar `neutralization_strategy` + template como BASE da resposta — a frase final usa as palavras do avatar.
3. **Aproveitar contexto de campanha, se existir** — se `output/fundacao/avatar-verbatim.md`, `output/fundacao/destino-do-clique.md` ou `output/fundacao/voz-do-expert.md` existirem, usar (voz do expert manda no script quando pessoa real grava). Se `output/hook-bank.md` existir, aproveitar hooks compatíveis citando IDs `Hnn`; senão, gerar aberturas ad-hoc marcadas como AVULSO.
4. **Gerar os scripts em lote** — formato por vídeo: **Hook (1 linha, reconhece a objeção de frente) + 3 bullet talking points (~30s) + CTA (1 linha) + sticker copy** `[fonte: EXTRACT-MOD-09-13.md]`. Linguagem direta, benefit-driven, tom de retargeting. Prova/número em pelo menos 1 talking point quando houver.
5. **Formatar cada vídeo no template com timing** — molde canônico: `core/templates/squad/reply-video-template.md`; estrutura `[fonte: EXTRACT-MOD-09-13.md]`:
   - Sticker overlay (tocomment) visível desde o frame 1
   - Hook 0-3s → Answer 3-30s (3 talking points) → CTA final — total 30-42s
   - Edição: vertical, tocomment.com (sticker) + CapCut; specs de `pipeline/data/formatos-plataforma.yaml`
6. **Cobrir as críticas com variação** — para as 3 objeções mais críticas (`severity: critical`), gerar ≥3 variações de hook (o "hook alternativo" se aplica por série, não por vídeo).
7. **Instrução de publicação e medição** — fechar o output com: publicar como orgânico e/ou ad de retargeting warm, CTA compatível com o tier (`pipeline/data/retargeting-tiers.yaml` — quem já viu a VSL pode receber CTA direto), medir CTR/CVR e iterar nos que mais convertem `[fonte: EXTRACT-MOD-09-13.md]`.
8. **Entregar no chat.** Se o usuário quiser persistir, gravar em `output/avulsos/reply-videos-AAAA-MM-DD.md` — deixando claro que peça avulsa está FORA do pipeline: não conta para GA-03, não tem ID `R{rodada}-...` e só entra numa matriz de teste após review da Vera e nomenclatura do Dante (step-09/10).

## Formato do Output (por vídeo)

```markdown
### Vídeo {N}/12 — Objeção: "{resumo}"
- **Duração alvo:** 32-42s | **Formato:** vertical | **Modo de CTA:** {tease | direto} | **Tier:** {warm/retargeting}
- **Objeção real (verbatim):** "{comentário literal colado}"
- **Objeção do playbook:** OBJ-{NNN} | **Estratégia:** {neutralization_strategy}
- **Sticker copy (tocomment):** "{texto exato do sticker}"
- **Hook:** {H{NN} do banco | AVULSO: "{texto}"}

| Tempo | Vídeo (o que aparece) | Áudio/Fala | Texto on-screen |
|-------|----------------------|------------|-----------------|
| 0:00-0:03 | sticker overlay + pessoa olha pra câmera | Hook: ... | {sticker visível} |
| 0:03-0:30 | ... | Talking points 1-3 | ... |
| 0:30-0:42 | ... | CTA | ... |
```

Rodapé da série: tabela-resumo (objeção × OBJ-NNN × estratégia × hook) + instrução de publicação/medição do Passo 7.

## Guardrails
- Sticker usa a formulação REAL do comentário — nunca paráfrase de marca
- Toda objeção mapeada a um OBJ-NNN com estratégia herdada
- Duração 32-42s; primeiros segundos funcionam no mute `[fonte: EXTRACT-MOD-09-13.md]`
- Zero termos de `pipeline/data/anti-ia-blacklist.yaml`; claims com prova (régua dos gates GA-04/GA-05 se a série for promovida a uma rodada)
- Voz de quem grava manda no script: `output/fundacao/voz-do-expert.md` quando existir; senão, palavras do avatar
