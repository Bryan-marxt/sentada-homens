# Task: Avatar & Verbatim (F1) + Awareness & Sofisticação (F4)

> **Agente:** Rita Radar 📡 · **Step:** step-02-recon
> **Output:** `output/fundacao/avatar-verbatim.md` (F1 no corpo; F4 como seção final)
> **Consumidores:** Gustavo (hooks a partir dos verbatims), Helena (ângulos × awareness), Vitor/Sofia (linguagem das peças), Vera (Teste do Espelho no modo B)

---

## Objetivo

Coletar dores e desejos na linguagem **LITERAL** do avatar — quotes cruas que viram hooks sem tradução — e diagnosticar o mercado nos dois eixos de Schwartz: **awareness (1-5)** e **sofisticação (1-5)**. "Customers are the best copywriters in the world" `[fonte: EXTRACT-MOD-14-16.md]`: o trabalho desta task é capturar essa escrita gratuita em volume e com fonte.

## Passos

1. **Calibrar pelo briefing**: ler `output/fundacao/briefing-calibrado.md` — produto, nicho, público (pergunta 3 traz a estimativa inicial de awareness/sofisticação do comandante, que esta task CONFIRMA ou CORRIGE com evidência).
2. **Checar research pronto** (pergunta 6): se existir deep-research de outro projeto do mesmo produto, importar verbatims e awareness com nota `[importado]`, validar 3-5 quotes por spot-check e executar apenas as lacunas.
3. **Minerar verbatims em múltiplas plataformas** (mínimo 3 fontes distintas): comentários de YouTube do nicho, Reddit/fóruns, reviews (Amazon/marketplace/Reclame Aqui), grupos de Facebook, comentários de ads concorrentes (aproveitar a varredura da F2). Método: aplicar a INTENÇÃO dos prompts P1→P3→P2 de `agents/recon/knowledge/prompts.md` no MODO SINGLE-LLM lá definido — N buscas web independentes variando termos e fontes, triangulação (2+ fontes independentes = insight sólido; fonte única = fraco), síntese em relatório unificado com declaração do método no output. O fluxo multi-LLM original (deep research em 2-3 LLMs + síntese Quad Prompt) só se aplica quando o operador fornece relatórios externos.
4. **Coletar SEM tradução**: quote literal, com gíria e erro de digitação preservados, rotulada por fonte (plataforma + contexto + data de coleta).
5. **Classificar e agrupar**: dores por tema; desejos profundos (não superficiais — "quero emagrecer" é superficial; "quero entrar na foto com meus filhos sem me esconder atrás de alguém" é profundo); linguagem (palavras que usam / palavras que rejeitam); vilões (quem/o que culpam); momento de crise (o instante em que decidiram que PRECISAM de solução).
6. **Extrair linhas de hook**: 10+ linhas emocionais de 6-12 palavras derivadas dos verbatims — o formato que o Gustavo consome direto `[fonte: EXTRACT-MOD-01-03.md]`.
7. **Diagnóstico F4 — Awareness**: aplicar o Market Awareness Assessment de 7 passos (`agents/recon/knowledge/frameworks.md`): TAM, sinais (buscas, hashtags, chatter), distribuição % pelos 5 estágios com justificativa, estágio dominante. Calibrar com os benchmarks de `agents/recon/knowledge/examples.md` (Most ≈ 1%; Product ≈ 10-15%).
8. **Diagnóstico F4 — Sofisticação (1-5)**: quantas promessas iguais o mercado já ouviu? Stage 1-2: promessa direta ainda funciona; Stage 3: exige mecanismo; Stage 4: mecanismo melhorado/prova; Stage 5: identidade/polarização. Justificar com exemplos de anúncios/ofertas observados no nicho (cruzar com a F2).
9. **Fechar com "SO WHAT?"** por seção e gravar `output/fundacao/avatar-verbatim.md`.

## Formato do Output

```markdown
# Avatar & Verbatim — [Produto/Campanha]

> Coletado em: [data] · Plataformas varridas: [lista] · Volume coletado: [N quotes]
> Frentes importadas de research pronto: [nenhuma / lista com origem]

## 1. Quem É o Avatar
[Resumo demográfico + psicográfico em 5-8 linhas — só o que a evidência sustenta]

## 2. In Their Own Words (quotes-mestres)
[3-6 quotes verbatim mais fortes, com fonte]

## 3. Dores por Tema
### Tema: [nome]
| Quote (literal) | Fonte | FATO/INFERÊNCIA |
|-----------------|-------|-----------------|
[repetir por tema]
**SO WHAT?** [implicação para ângulos/hooks]

## 4. Desejos Profundos
| Desejo | Evidência (quote + fonte) |
|--------|---------------------------|

## 5. Linhas de Hook (6-12 palavras, derivadas dos verbatims)
1. "[linha]" — derivada de: [quote-fonte]
[10+ linhas]

## 6. Linguagem do Avatar
- **Palavras/expressões que usam:** [lista]
- **Palavras que rejeitam / soam falsas:** [lista]

## 7. Vilões e Momento de Crise
- **Vilões (quem/o que culpam):** [lista com evidência]
- **Momento de crise:** [o instante específico, com quote se houver]

## 8. Awareness & Sofisticação (F4)
### Awareness
| Estágio | % estimado | Justificativa (sinais) |
|---------|-----------|------------------------|
**Estágio dominante:** [X] — [implicação: educar vs diferenciar vs converter direto]
### Sofisticação: Stage [1-5]
Justificativa: [promessas que o mercado já ouviu + exemplos observados]
**SO WHAT?** [o que isso muda em duração, agressividade e mecanismo dos criativos]
```

## Critérios de Qualidade

- [ ] ≥ 10 dores com quote **verbatim** + fonte (plataforma + data de coleta)
- [ ] ≥ 5 desejos profundos (não superficiais) com evidência
- [ ] ≥ 10 linhas de hook de 6-12 palavras derivadas dos verbatims
- [ ] ≥ 3 plataformas distintas varridas (nunca fonte única)
- [ ] Quotes preservadas cruas — zero tradução para marketês
- [ ] Vilão identificado + momento de crise identificado
- [ ] Awareness: distribuição % pelos 5 estágios + estágio dominante justificado com sinais citados
- [ ] Sofisticação (1-5) justificada com exemplos do nicho
- [ ] Divergência da estimativa do briefing (pergunta 3) explicitamente apontada, se houver
- [ ] Toda afirmação rotulada FATO ou INFERÊNCIA; cada seção com "SO WHAT?"
