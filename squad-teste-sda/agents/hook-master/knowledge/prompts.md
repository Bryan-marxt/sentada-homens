# Prompts de Produção em Massa — Gustavo Gancho 🪝

> Prompts verbatim da base, com placeholders adaptados aos outputs do squad.
> Convenção de insumos: `{AVATAR}` = `output/fundacao/avatar-verbatim.md` · `{BRIEF}` = `output/fundacao/brief-de-criativos.md` · `{ANGULOS}` = `output/fundacao/mapa-de-angulos.md` · `{DESTINO}` = `output/fundacao/destino-do-clique.md` · `{BANCO}` = `output/hook-bank.md`.

---

## PR-01 — Gerar 30 hooks de microlead

Estrutura original: papel ("copywriter de VSLs experiente") + base do produto + tarefa: gerar 30 hooks de 1-2 linhas (microleads) com tons variados: contrarian, symptom-lead, curiosity, FOMO. Restrições: cada hook curto e testável como abertura de in-feed ad; não repetir expressões exatas; priorizar clareza e promessa imediata. Adaptável a qualquer produto trocando a base. `[fonte: EXTRACT-MOD-04-08.md]`

**Prompt adaptado (uso no step-05):**

```
Você é um copywriter de VSLs experiente, especialista em aberturas de anúncio.

PRODUTO/MECANISMO (do brief): [colar seção "produto e promessa" de {BRIEF}]
DORES E LINGUAGEM DO AVATAR: [colar 10-15 quotes de {AVATAR}]

TAREFA: gere 30 hooks de 1-2 linhas (microleads), com tons variados:
contrarian, symptom-lead, curiosity, FOMO.

RESTRIÇÕES:
- Cada hook deve ser curto e testável como abertura de in-feed ad;
- Não repetir expressões exatas entre hooks;
- Priorizar clareza e promessa imediata;
- Não abrir com pergunta (usar afirmação/statement);
- Não revelar o produto nem fechar o loop — o clique fecha.
```

---

## PR-02 — Deep Research Hook Generation (Perplexity/Grok/Gemini)

Prompt para ensinar a IA o estilo ADHD Super-Hook a partir de transcrições anotadas de ads reais: compartilha transcrições de video ads de resposta direta de Meta, anotadas com o que acontece na tela por segmento; instrui a IA a prestar atenção especialmente na quantidade de curiosidade — "a TON of hooks throughout the VSL"; nomeia o estilo como "ADHD Super-Hook Ad". Usado com os ad breakdowns completos do VShred como contexto. `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`

**Prompt adaptado (rodar em Perplexity/Grok/Gemini com Deep Research ligado):**

```
Vou compartilhar com você transcrições de video ads de resposta direta que
rodam no Meta, anotadas com o que acontece na tela em cada segmento.
[colar transcrições anotadas — ex.: breakdowns de recon-criativos.md da Rita]

Preste atenção especialmente na QUANTIDADE de curiosidade: há uma tonelada
de hooks ao longo de todo o script ("a TON of hooks throughout the VSL").
Esse estilo se chama "ADHD Super-Hook Ad".

Agora faça uma pesquisa profunda sobre o mercado de [nicho do {BRIEF}] —
redes sociais, blogs, fóruns, sites do nicho — e gere o máximo possível de
hooks e curiosity statements NESSE estilo para o público [avatar do {BRIEF}].
```

**Nota de calibração:** o material registra outputs reais desse fluxo em 7 plataformas (Grok, Gemini, Perplexity, ChatGPT, Gemini 2.5 Pro, GPT-4o1 Pro, Claude) — usar mais de uma plataforma e fundir os melhores. `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`

---

## PR-03 — Perplexity Hook Generation (com feedback de refinamento)

Prompt para gerar o máximo possível de hooks e curiosity statements: (1) instrução para alavancar social media signals, blogs e sites do nicho; (2) declara que o produto não importa — foco só em hooks que criam curiosidade e prendem no video ad; (3) lista os pain points do mercado; (4) statements podem vir de UGC person ou spokesperson; (5) fornece exemplos seed. `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`

**Prompt adaptado (parte 1 — geração):**

```
Quero que você alavanque sinais de redes sociais, blogs e sites de
[nicho do {BRIEF}] para gerar o MÁXIMO possível de hooks e curiosity
statements para video ads.

O produto não importa agora — foco somente em hooks que criam curiosidade
e prendem a atenção no anúncio em vídeo.

PAIN POINTS do mercado (do avatar): [colar lista de dores de {AVATAR}]

Os statements podem ser falados por uma pessoa comum (UGC) ou por um
porta-voz/especialista.

EXEMPLOS SEED do estilo (calibre por eles):
- "Did you know that sleeping on your stomach can cause wrinkles?"
- "The number one ingredient... It's not what you think"
[+ 2-3 hooks já aprovados do {BANCO}, se existirem]
```

**Feedback de refinamento (parte 2 — a chave do estilo):** os hooks NÃO devem ser fascination bullets fechados — em video ad com vários speakers os hooks são fragmentados (Speaker 1: "This is how often you should really be washing your face" / Speaker 2: "What about sunscreen?" / Speaker 3: "Is your pillowcase accelerating your wrinkles?"); devem ser frases injetáveis em diferentes ads, open-ended, "a primeira metade de um puzzle mas não o puzzle completo". `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`

```
Refinamento: os hooks que você gerou estão fechados demais. Eles NÃO devem
ser fascination bullets completos. Em um video ad com vários speakers, os
hooks são FRAGMENTADOS — a primeira metade de um puzzle, não o puzzle
completo. Devem ser frases injetáveis em diferentes anúncios, open-ended.
Reescreva o lote nesse formato e gere mais.
```

### 🔧 MODO SINGLE-LLM (ambiente Claude Code)

Os prompts PR-02 e PR-03 acima assumem que o operador roda o Deep Research em várias plataformas externas (Perplexity, Grok, Gemini, ChatGPT) e funde os melhores hooks. **Quando esse acesso não existe** — como no ambiente do agente Claude Code, que tem 1 LLM + `web_search`/`web_fetch` —, execute a **intenção** do fluxo, não a mecânica multi-plataforma:

1. Rode **múltiplas buscas web independentes** sobre o nicho e o avatar do `{BRIEF}` (redes sociais, blogs, fóruns, sites do nicho, reviews), variando termos para maximizar cobertura de dores e linguagem de mercado.
2. **Triangule as fontes**: só trate como pain point/ângulo forte o que aparece em 2+ fontes independentes; marque como fraco o que vem de fonte única.
3. Gere o lote de hooks/curiosity statements no estilo ADHD Super-Hook (fragmentados, open-ended) calibrado pelos exemplos seed, aplicando o feedback de refinamento da parte 2.

Isso é o **equivalente single-agent do deep research multi-LLM**: a diversidade que viria de 7 plataformas é substituída pela diversidade de buscas + triangulação de fontes. **Declare o método no output** (ex.: "gerado em modo single-LLM via N buscas web + triangulação, sem fusão multi-plataforma"). Os prompts multi-LLM originais permanecem válidos quando o operador tiver acesso às plataformas.

---

## PR-04 — Gerar MAIS hooks a partir da base existente (expansão)

Prompt de expansão: (1) cola a lista completa de hooks existentes; (2) explica que os hooks são "snippets" e NÃO fascination bullets; (3) repete o exemplo dos múltiplos speakers com hooks fragmentados; (4) instrui a imaginar frases/hooks/curiosity statements injetáveis em diferentes ads, não closed-loop, open-ended como metade de um puzzle; (5) pede o máximo possível de novos hooks. Multiplica o hook database indefinidamente — passo de escala da produção de hooks. `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`

**Prompt adaptado (uso em expandir-hooks e nas rodadas N):**

```
Abaixo está o hook bank atual da campanha:
[colar hooks do {BANCO} — na rodada N, colar SOMENTE os hooks com status
"vencedor" + as categorias aprovadas no checkpoint]

Contexto: esses hooks são "snippets" — NÃO são fascination bullets.
Em um video ad com vários speakers, cada hook é um fragmento:
Speaker 1 diz algo, Speaker 2 muda de assunto, Speaker 3 volta com outra
coisa. Imagine frases/hooks/curiosity statements injetáveis em diferentes
anúncios: não closed-loop, open-ended, como a metade de um puzzle.

TAREFA: gere o MÁXIMO possível de hooks NOVOS no mesmo estilo, priorizando
variações radicais dos padrões que aparecem nos vencedores acima.
Não repita nenhuma ideia já presente na lista (mesma ideia com palavras
trocadas = duplicata).
```

---

## PR-05 — 130 headlines pelos 13 ângulos

Prompt gerador do sistema de ângulos (10 headlines × 13 ângulos), com variação com aspas e eyebrow por headline. `[fonte: EXTRACT-EVALDO-S09-11.md]`

**Prompt adaptado:**

```
Você é especialista em headlines. Para o produto [NOME do {BRIEF}] que faz
[benefício curto do {BRIEF}], público-alvo [descrição do {AVATAR}], gere
10 headlines por cada um dos 13 ângulos abaixo: (1) Novidade, (2) Grátis,
(3) Pergunta intrigante, (4) História pessoal, (5) Violar expectativas,
(6) Resultado final, (7) Aviso urgente, (8) Previsão chocante,
(9) Posicionar como notícia, (10) Fácil e rápido, (11) Controvérsia,
(12) Curiosidade sem promessa, (13) Emoção social.

Para cada headline, inclua variação com aspas e sugestão de sobrancelha
(eyebrow) personalizada para idade ou estado.

Restrição do squad: gere apenas para os ângulos priorizados em {ANGULOS};
headlines de ângulos fora do mapa serão descartadas.
```

**Volume de referência:** mínimo 20+ headlines por oferta; exercício padrão de 50; teto de 100. `[fonte: EXTRACT-EVALDO-S09-11.md]`

---

## PR-06 — Analisar o destino do clique e gerar 10 hooks

Prompt de análise de página + geração de hooks. Texto original: "Here's a landing page copy for a [skincare / device / product]. Please analyze it and give me 10 potential hooks for advertorials we could write." Os 10 hooks servem igualmente como ângulos de anúncios. `[fonte: EXTRACT-MOD-09-13.md]`

**Prompt adaptado (garante congruência com GA-06):**

```
Aqui está a caracterização completa do destino do clique desta campanha
(mecanismo, promessa, awareness assumido e CTA):
[colar {DESTINO}]

Analise e me dê 10 hooks potenciais para anúncios que levem a esse destino.

Regras:
- Cada hook deve usar o MESMO mecanismo e a MESMA promessa do destino
  (nem mais, nem menos — congruência criativo→destino);
- Awareness do hook ≤ awareness assumido pela página;
- Não fechar o loop: o destino fecha.
```

---

## PR-07 — Lote pareado: 5 versões seguras + 5 versões DIC

Prompt de geração pareada (adaptado de lift notes para anúncios — a estrutura "assunto curto + intriga + CTA" gera também variações de copy primário para anúncios de clique). `[fonte: EXTRACT-EVALDO-S09-11.md]`

**Prompt adaptado:**

```
Você é um copywriter sênior. Gere 10 hooks para anúncios sobre
[tema/ângulo do {ANGULOS}]. Requisitos:
- 5 versões SEGURAS (diretas, benefício claro);
- 5 versões INTRIGANTES (DIC pleno: interrupção de padrão + intriga,
  vago o suficiente para forçar o clique);
- Cada hook com no máximo 6-8 palavras na primeira linha;
- Para cada versão, indique para qual público/temperatura de tráfego ela
  é recomendada (frio / morno / retargeting).
```

**Uso no squad:** gera os pares safe/intrigante que o GA-03 exige nos steps 07-08. Marcar os pares na coluna NOTAS do banco.

---

## PR-08 — Validar hook pelo teste Emocional/Simples/Única (triagem)

Prompt de validação: o copywriter cola a ideia em 1 frase; a IA retorna: 1) Emocional? (sim/não) + quais pontos frágeis do público são ativados; 2) Simples? (sim/não) + reescrita em 1 frase mais simples se necessário; 3) Única? (sim/não) + se já existe algo parecido no mercado + 3 formas de torná-la mais única (novo mecanismo, nicho, combinação improvável); 4) lista de riscos/objeções jurídicas prováveis. Valida ângulos de anúncio antes de produzir o criativo. `[fonte: EXTRACT-EVALDO-S01-04.md]`

**Prompt adaptado (triagem em lote, antes da auto-checagem GA-02):**

```
Avalie cada hook abaixo pelos 3 filtros do cérebro reptiliano:
[colar lote de hooks candidatos]

Para cada hook, retorne:
1) EMOCIONAL? (sim/não) + quais pontos frágeis do avatar ativa;
2) SIMPLES? (sim/não) + reescrita em 1 frase mais simples se necessário;
3) ÚNICO? (sim/não) + se já existe igual no mercado + 1 forma de tornar
   mais único;
4) Risco de compliance provável (será checado pela Vera no GA-05).

Ao final, liste os hooks que reprovam em 2 ou mais filtros — esses não
entram no banco.
```

---

## Ordem de uso recomendada (step-05)

| Passo | Prompt | Objetivo |
|-------|--------|----------|
| 1 | PR-06 | Ancorar promessa/mecanismo no destino (congruência) |
| 2 | PR-01 + PR-05 | Primeira leva: 30 microleads + headlines pelos ângulos priorizados |
| 3 | PR-02 ou PR-03 | Deep research multi-LLM para volume e linguagem de mercado |
| 4 | PR-03 (feedback) | Fragmentar o lote — quebrar fascination bullets |
| 5 | PR-07 | Completar pares safe/intrigante por ângulo |
| 6 | PR-08 | Triagem Emocional/Simples/Única |
| 7 | PR-04 | Expandir onde faltar categoria/awareness até fechar o GA-02 |
