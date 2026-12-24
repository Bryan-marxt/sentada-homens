# Task: Coletar Objeções (F3 — Comentários & Objeções)

> **Agente:** Rita Radar 📡 · **Step:** step-02-recon
> **Output:** seção "Comentários & Objeções" em `output/fundacao/recon-criativos.md`
> **Referência de classificação:** `pipeline/data/objections-playbook.yaml` (grade de categorias)
> **Consumidores:** Vitor (reply videos de 32-42s — 1 vídeo por objeção), Gustavo (hooks de quebra de objeção), Helena (ângulos defensivos), Vera (antecipação de claims sensíveis)

---

## Objetivo

Minerar os comentários de ads e vídeos do nicho e rankear as **top 10-15 objeções** que impedem a compra — a matéria-prima direta dos reply videos: "1) Identificar top 10-15 comentários/objeções; 2) Criar sticker/overlay; 3) Gravar resposta de 30-45s" `[fonte: EXTRACT-MOD-09-13.md]`. A seção de comentários é onde o prospect declara DE GRAÇA por que não comprou — nenhum brainstorm substitui isso.

## Passos

1. **Localizar os poços de comentários**: (a) criativos concorrentes catalogados na F2 que têm versão pública com comentários (posts impulsionados no Facebook/Instagram, vídeos no TikTok); (b) vídeos orgânicos populares do nicho no YouTube/TikTok/Instagram; (c) reviews negativos e neutros (3 estrelas = mina de objeção honesta) em marketplaces/Reclame Aqui; (d) threads de Reddit/fóruns do nicho.
2. **Coletar comentários LITERAIS**: copiar o texto cru (gíria e erro inclusos), com fonte (plataforma + post/vídeo + data de coleta). Priorizar comentários com engajamento (likes/replies = objeção compartilhada por mais gente).
3. **Classificar por tipo** usando a grade de `pipeline/data/objections-playbook.yaml` como referência de categorias, complementada pelas objeções universais do método: "Isso nunca vai funcionar comigo", "Já tentei tudo", "Confio no meu médico/especialista", "Não acredito em você", "Será que funciona pra MIM?", "O que tem de diferente?", "Não tenho dinheiro".
4. **Rankear por frequência**: contar ocorrências do mesmo tipo de objeção nas fontes varridas; usar likes/replies como peso adicional. Frequência estimada em faixas: ALTA (aparece em 3+ fontes distintas), MÉDIA (2), BAIXA (1).
5. **Selecionar o top 10-15**: as objeções que mais impedem compra, cada uma com a MELHOR quote representativa (a mais literal/visceral — é ela que vira o sticker do reply video). Critério default da separação frio vs retargeting (rotular INFERÊNCIA quando não houver evidência direta): objeção com `severity: critical/high` no playbook E frequência ALTA na mineração → candidata a neutralização já no criativo frio; `severity: medium/low` OU frequência MÉDIA/BAIXA → reply video de retargeting. O campo `timing` do playbook indica onde na peça a neutralização entra. Divergência entre a severidade do playbook e a frequência observada no nicho → prevalece a frequência observada (dado real > referência), com a divergência anotada.
6. **Formatar para consumo do Vitor**: cada objeção no formato quote + tipo + frequência + fonte — exatamente o que o prompt P9 de `agents/recon/knowledge/prompts.md` consome para gerar os 12 scripts de reply video.
7. **Sinalizar novidades para o playbook**: objeções recorrentes que NÃO existem nas categorias de `pipeline/data/objections-playbook.yaml` → listar na subseção "Candidatas ao playbook" (a Rita NÃO edita o YAML — sinaliza; quem promove é o Capitão em manutenção).
8. **Embutir a seção** no `output/fundacao/recon-criativos.md` (seção 4).

## Formato do Output (seção dentro de recon-criativos.md)

```markdown
## 4. Comentários & Objeções (F3)

> Coletado em: [data] · Poços varridos: [N posts/vídeos em M plataformas] · Comentários coletados: [N]

### Top Objeções (rankeadas — matéria-prima dos reply videos)
| # | Objeção (tipo) | Quote representativa (literal) | Frequência | Fontes | Vira reply video? |
|---|----------------|--------------------------------|-----------|--------|-------------------|
| 1 | [tipo da grade] | "[comentário cru]" | ALTA | [plataforma+post, ...] | SIM — prioridade 1 |
[10-15 linhas]

### Leitura por Tipo
- **[Tipo X]** ([N] ocorrências): [padrão observado] — FATO
**SO WHAT?** [quais objeções o lote da rodada 1 precisa neutralizar já no criativo frio, e quais ficam para os reply videos de retargeting]

### Candidatas ao Playbook (categorias novas — sinalização, sem editar o YAML)
- [tipo novo]: [evidência]
```

## Critérios de Qualidade

- [ ] **≥ 10 objeções** rankeadas (ideal 10-15), **cada uma com quote literal + fonte** (plataforma + post/vídeo + data)
- [ ] Cada objeção classificada num tipo da grade (`objections-playbook.yaml` ou universais do método)
- [ ] Cada objeção com frequência (ALTA/MÉDIA/BAIXA) e contagem de fontes
- [ ] Quote representativa escolhida pelo critério "melhor sticker" (literal, visceral, curta)
- [ ] ≥ 3 plataformas/poços distintos varridos (nunca 1 fonte só)
- [ ] Marcação explícita de quais objeções viram reply video (com prioridade)
- [ ] "SO WHAT?" separando: objeções para neutralizar no criativo frio vs objeções de retargeting
- [ ] Zero objeção inventada — sem evidência coletável, o tipo universal entra marcado como "não observado no nicho (INFERÊNCIA de grade)"
- [ ] Candidatas a categorias novas sinalizadas SEM editar `pipeline/data/objections-playbook.yaml`
