# Task: Recon de Criativos (F2 — Espionagem)

> **Agente:** Rita Radar 📡 · **Step:** step-02-recon
> **Output:** `output/fundacao/recon-criativos.md` (inclui a seção "Comentários & Objeções" produzida pela task `coletar-objecoes.md`)
> **Consumidores:** Helena (ângulos explorados vs gaps), Gustavo (hooks concorrentes como referência negativa/positiva), Dante (baseline competitivo), Sofia/Vitor (formatos que o nicho já roda)

---

## Objetivo

Mapear o que os concorrentes estão RODANDO — não o que dizem que fazem. Fontes primárias: **Biblioteca de Anúncios Meta** (facebook.com/ads/library) e **TikTok Creative Center**. Para cada concorrente: quais criativos estão no ar, **há quanto tempo** (tempo no ar = proxy de vencedor — anúncio que roda 30+ dias paga a própria conta), em que formatos e com quais ângulos. O produto final diz a Helena onde o nicho já atira (saturação) e onde ninguém atira (gap).

Disciplina herdada do método: swipe diário de promos e anúncios da concorrência abastece o estoque de ângulos — "ler 1 copy por dia gerou ~90% das ideias" `[fonte: EXTRACT-EVALDO-S01-04.md]`.

## Passos

1. **Montar a lista de alvos**: partir dos concorrentes citados no `output/fundacao/briefing-calibrado.md`; completar via `web_search` ("[nicho] + anúncio/oferta/curso/produto") até ter **3-7 concorrentes diretos**.
2. **Varrer a Biblioteca de Anúncios Meta** (por concorrente): buscar a página do anunciante em facebook.com/ads/library (filtro país + "todos os anúncios"). Registrar por criativo: formato (imagem/vídeo/carrossel), **data de início** (campo "veiculação iniciada em"), nº de variações ativas, hook/headline transcrito LITERALMENTE, ângulo aparente, destino do clique do anúncio.
3. **Varrer o TikTok Creative Center**: top ads do nicho/região — formato, duração, hook dos 3 primeiros segundos transcrito, sinais de performance disponíveis (CTR/likes quando exibidos).
4. **Classificar tempo no ar**: 🔥 30+ dias (provável vencedor — estudar a fundo), ⚡ 7-30 dias (em teste), 🆕 <7 dias (recém-lançado). Anúncio 🔥 com muitas variações ativas = campanha escalada.
5. **Extrair padrões por concorrente**: ângulo dominante, formato dominante, promessa recorrente, tipo de prova usada, CTA. Fechar cada concorrente com "SO WHAT?".
6. **Cruzar com o destino**: para 1-2 criativos 🔥 de cada concorrente, seguir o clique (`web_fetch`) e registrar o funil (criativo → LP/VSL/PDP) — insumo de congruência comparada para a Vera.
7. **Mapear gaps**: ângulos, formatos e públicos que NENHUM concorrente explora (análise cross-concorrente) — rotulados como INFERÊNCIA.
8. **Incorporar a seção F3**: executar a task `coletar-objecoes.md` sobre os comentários dos criativos catalogados (+ vídeos orgânicos do nicho) e embutir a seção "Comentários & Objeções" neste mesmo arquivo.
9. **Gravar** `output/fundacao/recon-criativos.md`.

## Fallback para Fontes que Bloqueiam `web_fetch`

A Biblioteca de Anúncios Meta e o TikTok Creative Center **exigem JS e derrubam `web_fetch`** (socket hang up); fontes de objeção como Reclame Aqui (403) e fóruns (429) bloqueiam bot. Quando `web_fetch` falhar numa dessas fontes, escalar NESTA ORDEM:

1. **Print/export manual (primeira opção)**: pedir ao Capitão um print ou export da página do anunciante na Ad Library (filtro país + "todos os anúncios") ou dos top ads do Creative Center. É a fonte mais confiável — traz a **data "veiculação iniciada em"** verificável. Ler a imagem/PDF fornecido e catalogar normalmente.
2. **Navegador real via `claude-in-chrome` (segunda opção)**: se a skill `claude-in-chrome` estiver disponível, abrir a Ad Library / Creative Center num navegador real (renderiza JS) e ler os criativos e datas direto da página.
3. **Proxy por snippets de busca (terceira opção)**: usar `web_search` para inferir criativos/ângulos rodando (menções, reviews, prints reindexados). Todo dado obtido assim é rotulado **[estimado]** e o campo **"No ar desde"** marcado como **não-verificado** (ex.: `[estimado] — data não-verificada`). NUNCA classificar 🔥/⚡/🆕 com base em proxy sem sinalizar a incerteza.

**Impacto no pipeline (não é gate):** a ausência de datas de início com esgotamento DECLARADO **não bloqueia** o pipeline — não é um gate GA formal. Porém, se a **saturação** (tempo no ar como proxy de vencedor) for usada como critério de corte de ângulos, sinalizar ao Capitão que os dados de tempo no ar estão parciais/estimados e **pedir revalidação antes do step-03** (onde Helena decide onde atirar).

## Formato do Output

```markdown
# Recon de Criativos — [Produto/Campanha]

> Coletado em: [data] · Fontes: Biblioteca de Anúncios Meta, TikTok Creative Center, [outras]
> Concorrentes varridos: [N] · Criativos catalogados: [N]

## 1. Criativos por Concorrente
### [Concorrente A]
| ID | Formato | No ar desde | Status | Hook/Headline (literal) | Ângulo | Destino |
|----|---------|------------|--------|--------------------------|--------|---------|
| A1 | vídeo 9:16 | [data] | 🔥 45d | "[transcrição literal]" | [ângulo] | [LP/VSL] |
**Padrões:** [ângulo/formato/promessa/prova dominantes]
**SO WHAT?** [implicação para o nosso lote]
[repetir por concorrente]

## 2. Funis Espionados (criativo → destino)
| Concorrente | Criativo | Destino | Mecanismo/Promessa da página | Observação de congruência |
|-------------|----------|---------|------------------------------|---------------------------|

## 3. Mapa de Saturação × Gap
- **Ângulos saturados** (2+ concorrentes rodando): [lista] — FATO
- **Formatos dominantes no nicho:** [lista] — FATO
- **Gaps (ninguém explora):** [lista] — INFERÊNCIA
**SO WHAT?** [onde Helena deve considerar atirar]

## 4. Comentários & Objeções (F3)
[seção produzida pela task coletar-objecoes.md — ver formato lá]
```

## Critérios de Qualidade

- [ ] ≥ 3 concorrentes diretos varridos (ideal 5-7)
- [ ] ≥ 10 criativos catalogados no total, cada um com data de início/tempo no ar OU marcado `[estimado] — data não-verificada` quando obtido via fallback (ver seção "Fallback")
- [ ] Hooks/headlines transcritos LITERALMENTE (não parafraseados)
- [ ] Classificação 🔥/⚡/🆕 aplicada a todo criativo catalogado
- [ ] ≥ 1 funil seguido por concorrente principal (criativo → destino)
- [ ] Padrões + "SO WHAT?" por concorrente
- [ ] Gaps rotulados como INFERÊNCIA; saturação rotulada como FATO
- [ ] Seção "Comentários & Objeções" (F3) presente no arquivo final
- [ ] Concorrente sem anúncios ativos → registrado como FATO ("0 ads ativos em [data]"), não omitido
- [ ] Dados de espionagem com >60 dias NUNCA reaproveitados de research importado — F2 se refaz sempre
