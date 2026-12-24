---
task: "Expandir hooks a partir de vencedores e categorias aprovadas"
order: 2
input: |
 - hook-bank: output/hook-bank.md (banco atual — hooks favoritos do C3 e/ou vencedores da rodada anterior)
 - diagnostico: output/rodada-NN/diagnostico-performance.md (quando existir — padrões dos vencedores, do Dante)
 - aprendizados: output/aprendizados.md (quando existir — log persistente de decisões do tráfego)
output: |
 - hook-bank: output/hook-bank.md atualizado — novos hooks Hnn continuando a sequência, status "novo"
---

# Expandir Hooks

Multiplicar o banco a partir do que JÁ provou tração: favoritos marcados pelo comandante no C3 e hooks com status "vencedor" na rodada N. É o passo de escala da produção — o prompt de expansão "multiplica o hook database indefinidamente" `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`.

## Quando esta task roda

| Gatilho | Escopo da expansão |
|---------|--------------------|
| C3 — comandante marcou favoritos e podou categorias | Expandir SÓ nas categorias aprovadas, puxando pelos favoritos |
| C5 → rota "iterar vencedores" (rodada N volta ao step-05) | Expandir a partir dos hooks status=vencedor, nas categorias que produziram vencedor |
| GA-02 em delta (faltam hooks em categoria/awareness específico) | Expansão dirigida ao gap apontado pelo Capitão |

## Process

1. **Extrair o núcleo de expansão** — do `hook-bank.md`: hooks favoritos (C3) ou status=vencedor (rodada N) COM suas etiquetas (categoria, ângulo, awareness, perfil). Do `diagnostico-performance.md` e `aprendizados.md` (se existirem): padrões nomeados pelo Dante (ex.: "CAT-06 com número específico venceu em awareness 2").
2. **Identificar o DNA de cada vencedor** — para cada hook do núcleo, responder em 1 linha: qual lacuna ele abre? qual crença ele viola? qual número o torna demonstrável? É esse DNA que se multiplica — não as palavras.
3. **Rodar PR-04 (expansão a partir da base)** — colar SOMENTE o núcleo de expansão (nunca o banco inteiro: perdedores contaminam o estilo). Instruir variação RADICAL: mesma categoria psicológica, ideias novas — mesma ideia com palavras trocadas é duplicata.
4. **Cruzar vencedor × ângulo** — pegar o DNA de cada vencedor e reescrevê-lo pelos ângulos irmãos do mapa da Helena (ex.: vencedor CUR reescrito como VIO, NOT e PRE). Priorizar ângulos DISTINTOS, não micro-variações `[fonte: EXTRACT-EVALDO-S09-11.md]`.
5. **Completar pares** — todo hook intrigante novo ganha um par safe (PR-07); vencedor sem par na rodada anterior tem prioridade.
6. **Triagem** — mesma régua da geração (Emocional/Simples/Única, loop aberto, statement-first, anti-duplicata vs banco INTEIRO — inclusive perdedores e descartados: reinventar um perdedor com palavras novas é duplicata de perdedor).
7. **Gravar no banco** — novos hooks entram com ID contínuo (nunca reciclar número), status `novo`, métrica `—`. Atualizar a auto-checagem GA-02 no rodapé com as novas contagens.

## Output Format

Mesma tabela de `output/hook-bank.md` (ver `tasks/gerar-hook-bank.md`). Adicionar bloco de registro da expansão antes da auto-checagem:

```markdown
## Registro de expansão — [data]

- Gatilho: [C3 favoritos / C5 iterar vencedores / delta GA-02]
- Núcleo de expansão: [H07, H12, H23...] ([N] hooks)
- Novos hooks gerados: [H85..H112] ([N] hooks)
- Categorias reforçadas: [CAT-06 +8, CAT-09 +5...]
- Padrões multiplicados: [1 linha por DNA de vencedor multiplicado]
```

## Regras absolutas

- NUNCA expandir a partir de hooks perdedores/descartados — perdedor não gera filhote.
- NUNCA expandir categoria podada pelo comandante no C3 (a poda é lei até novo checkpoint).
- Expansão também passa no GA-02: o banco resultante inteiro precisa continuar batendo ≥80/≥10/≥5/0 dup/≥3 por awareness.
- Se a expansão não alcança volume nas categorias aprovadas (nicho esgotado), reportar ao Capitão com números — pode ser sinal de exaustão de ângulo (acionar Helena via C5), não de falta de esforço.
