# Template: Brief de Criativos — o Documento Único da Rodada

> **Para que serve:** molde canônico do `output/fundacao/brief-de-criativos.md` — o documento que consolida briefing calibrado + recon + mapa de ângulos + dimensionamento em instruções MONTÁVEIS. Com o brief certo, o autor MONTA — não interpreta.
> **Usado por:** Helena Ângulo 🧭 (`agents/angle-strategist`) no `step-03-mapa-de-angulos` (última entrega do step; aprovado junto com o mapa no checkpoint C2). Consumido por Gustavo (step-05), Vitor (step-07), Sofia (step-08), Dante (step-10) e Vera (step-09).
> **Contrato operacional:** `agents/angle-strategist/tasks/brief-de-criativos.md` (processo + validações). Pré-requisitos: `agents/angle-strategist/tasks/mapa-de-angulos.md` e `agents/angle-strategist/tasks/dimensionar-matriz.md` executadas.
> **Princípio:** o brief NÃO contém headlines, hooks nem peças — contém os limites dentro dos quais as peças nascem. Cada seção termina com **"O QUE ISSO PROÍBE"**: 1-2 linhas que blindam a produção contra o desvio mais provável daquela seção.

---

## Quando Usar

- Em toda campanha nova, no step-03, após o GA-01 validado (destino caracterizado pela Rita).
- Quando o C5 escolhe "novo ângulo" (opção b): Helena refaz mapa + brief antes do step-05.
- Em missão DIVERSIFICAR: brief refeito só com ângulos não testados.

## Quando NÃO Usar

- Sem os 4 insumos da fundação (briefing calibrado + 3 outputs da Rita) — devolver ao Capitão.
- Para escrever peça, hook ou headline — se o brief contém headline pronta, Helena invadiu função.

---

## Estrutura (12 seções, com placeholders)

````markdown
# Brief de Criativos — [Produto/Campanha]

> Gerado em: [data] | Rodada: R[NN] | Autor: Helena Ângulo 🧭
> Aprovação: pendente C2 | Consumidores: Gustavo, Vitor, Sofia, Dante, Vera

## 1. Identidade da Campanha
- PRODUTO/OFERTA: [nome + 1 linha do que é]
- TIPO DE MISSÃO: [LANÇAR / ITERAR / ESCALAR / DIVERSIFICAR]
- RODADA: R[NN] | MODO DO PIPELINE: [default / imagem_only / video_only]
**O QUE ISSO PROÍBE:** [ex.: "peças fora do escopo da missão — ESCALAR não abre ângulo novo"]

## 2. Avatar
- QUEM É: [demografia + psicografia em 3-5 linhas, de avatar-verbatim.md]
- TOP DORES (verbatim): [3-5 quotes literais com aspas]
- TOP DESEJOS (verbatim): [3-5 quotes literais]
- TOP OBJEÇÕES (verbatim): [3-5 quotes — matéria dos reply videos e pares safe]
**O QUE ISSO PROÍBE:** [ex.: "parafrasear a dor — usar a linguagem do avatar, não a nossa"]

## 3. Promessa Central
- A PROMESSA: [1 frase — específica + crível]
- MAGNITUDE PERMITIDA: [claim conservador vs agressivo, conforme EIX-04 e verificabilidade]
**O QUE ISSO PROÍBE:** [ex.: "promessa acima da que o destino sustenta"]

## 4. Mecanismo do Destino
- UMP (causa real do problema): [1 linha — como caracterizado em destino-do-clique.md]
- UMS (por que esta solução funciona): [1 linha]
- NOME DO MECANISMO: [se nomeado; se não, registrar decisão de renomear ou não]
- O QUE O ANÚNCIO REVELA: [só UMP como curiosidade / UMP+UMS / nada — conforme modo de CTA]
**O QUE ISSO PROÍBE:** [ex.: "revelar o UMS no criativo quando o CTA é tease"]

## 5. Awareness + Sofisticação
- AWARENESS DOMINANTE: [1-5 + evidência] | AWARENESS DO DESTINO: [1-5]
- SOFISTICAÇÃO: [1-5 + efeito prático]
- REGRA DE OURO: awareness do criativo ≤ [nível do destino]
**O QUE ISSO PROÍBE:** [ex.: "sofisticação 4: promessa direta vetada em todo o lote"]

## 6. Ângulos Escolhidos
[tabela do mapa: CÓDIGO | ângulo | awareness alvo | mecanismo que sustenta | one-line pitch]
- TABELA CANÔNICA DE CÓDIGOS: ver output/fundacao/mapa-de-angulos.md (fonte única — GA-07)
**O QUE ISSO PROÍBE:** "peça fora dos ângulos listados; código inventado fora da tabela"

## 7. Eixos de Variação da Rodada
- EIXOS PRIORIZADOS: [2-3 de pipeline/data/eixos-de-variacao.yaml, com os valores a testar]
- INVARIANTES: qualificação e USP fixas; [bloco fixo do corpo, se houver]
**O QUE ISSO PROÍBE:** "variar 2 fatores na mesma comparação"

## 8. Formatos Disponíveis (pergunta 5)
- LIBERADOS: [códigos: UGC/RPL/RTE/VAD/SLS/IMG/CAR + capacidade real que os libera]
- CORTADOS: [código + motivo — ex.: "RTE: sem loja física"]
**O QUE ISSO PROÍBE:** "peça em formato cortado — não existe exceção criativa"

## 9. Plataformas e Specs
- PLATAFORMAS: [META/TIKTOK/YOUTUBE + placements]
- SPECS: consultar pipeline/data/formatos-plataforma.yaml [durações, aspect ratio, safe zones]
**O QUE ISSO PROÍBE:** [ex.: "vídeo >30s de decisão para TikTok; texto fora de safe zone"]

## 10. Claims Permitidos e Proibidos
| Claim | Fonte (recon/material) | Onde pode aparecer |
|-------|------------------------|--------------------|
- MODO GA-05: [PADRÃO / CONSERVADOR] — [efeitos: blocklist estendida, zero before/after etc.]
- PROIBIDOS NESTE NICHO×PLATAFORMA: consultar pipeline/data/compliance-claims.yaml
**O QUE ISSO PROÍBE:** "claim sem fonte — é CORTADO pela Vera, não suavizado"

## 11. Tom de Voz e Modo de CTA
- TOM: [3-5 adjetivos + referência: pipeline/data/tone-of-voice.md]
- MODO DE CTA: [TEASE / DIRETO / EDITORIAL / PARTICIPAÇÃO / CONVERSACIONAL — do destino]
- CTA-PADRÃO: [instrução, não frase pronta — ex.: "convidar a assistir, sem revelar produto"]
**O QUE ISSO PROÍBE:** [ex.: "CTA de compra direta quando o destino é VSL (tease)"]

## 12. Dimensionamento da Matriz
[tabela completa da task dimensionar-matriz: célula × ângulo × formato × peças × pares × budget × cliques]
- A CONTA: [budget ÷ CPC = cliques; ÷ 800 = teto; células ≤ teto — por extenso]
- TOTAL DO LOTE: [N peças] | EXCEÇÕES: [se houver, com risco declarado]
**O QUE ISSO PROÍBE:** "produzir acima do lote (dilui cliques) ou abaixo (reprova GA-03)"

## Anexo — Referências da Espionagem (opcional, de recon-criativos.md)
| Referência (concorrente/peça) | O que roda | Ângulo/formato | O que aproveitar | O que evitar |
|-------------------------------|-----------|----------------|------------------|--------------|
[3-8 linhas: padrões vencedores observados na espionagem da Rita + ângulos saturados a evitar]
**O QUE ISSO PROÍBE:** "copiar peça de concorrente — referência é padrão, não texto"
````

## Quem Consome o Quê

| Seção | Consumidor primário | Uso |
|-------|--------------------|----|
| 2, 3, 4, 6 | Gustavo (step-05) | Hook bank por ângulo, na linguagem do avatar |
| 2, 4, 7, 8, 9, 11 | Vitor (step-07) | Scripts dentro das specs, corpo fixo × hooks |
| 2, 3, 6, 9, 10, 11 | Sofia (step-08) | Estáticas: headline + arte dentro de claims e specs |
| 6, 12 | Dante (step-10) | Matriz de teste nomeada + plano de lançamento |
| 4, 5, 10, 11 | Vera (step-09) | Réguas de congruência (GA-06) e compliance (GA-05) |

---

## Exemplo Preenchido (condensado)

Campanha fictícia: **VitaSono** (suplemento natural de sono) · destino VSL · Meta.

````markdown
# Brief de Criativos — VitaSono

> Gerado em: 2026-07-02 | Rodada: R01 | Autor: Helena Ângulo 🧭
> Aprovação: pendente C2 | Consumidores: Gustavo, Vitor, Sofia, Dante, Vera

## 1. Identidade da Campanha
- PRODUTO/OFERTA: VitaSono — suplemento natural de sono para 40+ (assinatura mensal)
- TIPO DE MISSÃO: LANÇAR
- RODADA: R01 | MODO DO PIPELINE: default
**O QUE ISSO PROÍBE:** peça de retargeting quente — R01 é 100% teste em cold.

## 2. Avatar
- QUEM É: mulheres 45-60, urbanas, renda média, acordam 2-4x por noite há anos; já tentaram chá, melatonina e higiene do sono; ceticismo alto com "fórmula milagrosa".
- TOP DORES (verbatim): "acordo às 3h e minha cabeça liga sozinha" · "durmo 8 horas e acordo exausta" · "já tomei de tudo e nada segura meu sono"
- TOP DESEJOS (verbatim): "só queria dormir a noite inteira uma vez" · "acordar descansada sem depender de remédio"
- TOP OBJEÇÕES (verbatim): "suplemento de sono é tudo igual" · "melatonina me deixou grogue"
**O QUE ISSO PROÍBE:** parafrasear a dor — usar a linguagem do avatar, não a nossa.

## 3. Promessa Central
- A PROMESSA: noites inteiras de sono ao regular o gatilho noturno que fragmenta o sono depois dos 40.
- MAGNITUDE PERMITIDA: conservadora (EIX-04) — sem prazo numérico no criativo; prazo vive no destino.
**O QUE ISSO PROÍBE:** promessa com prazo ("em 7 dias") — o destino não a sustenta.

## 4. Mecanismo do Destino
- UMP: o despertar das 3h vem de um pico noturno de cortisol disparado por hábitos do fim da tarde, não do "estresse" genérico.
- UMS: a fórmula regula esse pico com 3 compostos que agem no ciclo do cortisol, não na sedação.
- NOME DO MECANISMO: "Gatilho das 3h" (nomeado na VSL).
- O QUE O ANÚNCIO REVELA: só o UMP como curiosidade — o UMS é da VSL.
**O QUE ISSO PROÍBE:** revelar o UMS ou o nome do produto no criativo (CTA é tease).

## 5. Awareness + Sofisticação
- AWARENESS DOMINANTE: 2 (Problem Aware — evidência: 70% das quotes falam da dor, não de soluções) | AWARENESS DO DESTINO: 3
- SOFISTICAÇÃO: 4 — mercado saturado de promessas de sono; efeito: promessa direta vetada.
- REGRA DE OURO: awareness do criativo ≤ 3.
**O QUE ISSO PROÍBE:** sofisticação 4: big claim direto em qualquer peça do lote.

## 6. Ângulos Escolhidos
| CÓDIGO | Ângulo | Awareness alvo | Mecanismo que sustenta | One-line pitch |
|--------|--------|----------------|------------------------|----------------|
| CUR | Curiosidade sem promessa | 2 | UMP (gatilho oculto) | "existe um motivo para as 3h" |
| VIO | Violar expectativas | 2 | UMP vs rituais queridos | "o ritual do sono que sabota o sono" |
| NOT | Posicionar como notícia | 2-3 | UMP com frame de pesquisa | "pesquisadores identificam o gatilho" |
- TABELA CANÔNICA DE CÓDIGOS: ver output/fundacao/mapa-de-angulos.md (fonte única — GA-07)
- DESCARTADOS: RES (promessa direta — sofisticação 4 veta), GRA (não há item grátis real no destino)
**O QUE ISSO PROÍBE:** peça fora dos 3 ângulos; código fora da tabela.

## 7. Eixos de Variação da Rodada
- EIXOS PRIORIZADOS: EIX-01 (origem do mecanismo: pesquisa vs experiência pessoal) e EIX-06 (moldura: UGC vs editorial)
- INVARIANTES: qualificação (40+), USP (age no cortisol, não seda)
**O QUE ISSO PROÍBE:** variar origem E moldura na mesma comparação.

## 8. Formatos Disponíveis (pergunta 5)
- LIBERADOS: UGC (avatar IA aprovado), VAD (VSL existente vira corpo modular), IMG, CAR
- CORTADOS: RTE (sem loja física), RPL (sem biblioteca de comentários ainda — candidato à R02), SLS (sem banco de imagens próprio)
**O QUE ISSO PROÍBE:** peça em RTE/RPL/SLS — não existe exceção criativa.

## 9. Plataformas e Specs
- PLATAFORMAS: Meta (feed 4:5, Stories/Reels 9:16)
- SPECS: consultar pipeline/data/formatos-plataforma.yaml (gancho ≤125 chars no primary text; headline ≤40 chars)
**O QUE ISSO PROÍBE:** texto essencial fora das safe zones de Stories.

## 10. Claims Permitidos e Proibidos
| Claim | Fonte (recon/material) | Onde pode aparecer |
|-------|------------------------|--------------------|
| "estudo com 1.213 participantes sobre picos noturnos de cortisol" | paper citado na VSL (claims-map do destino) | primary text de peças NOT; nunca na imagem |
| "sem sonolência residual" | laudo do fabricante | apenas peças safe |
- MODO GA-05: CONSERVADOR (nicho saúde/Meta) — zero before/after, zero atributo pessoal, blocklist estendida.
- PROIBIDOS NESTE NICHO×PLATAFORMA: consultar pipeline/data/compliance-claims.yaml
**O QUE ISSO PROÍBE:** claim sem fonte — é CORTADO pela Vera, não suavizado.

## 11. Tom de Voz e Modo de CTA
- TOM: honesto, cético-amigável, específico, zero hype (pipeline/data/tone-of-voice.md)
- MODO DE CTA: TEASE (destino = VSL)
- CTA-PADRÃO: convidar a ver o que o pesquisador encontrou — sem nomear produto.
**O QUE ISSO PROÍBE:** CTA de compra direta em qualquer peça do lote.

## 12. Dimensionamento da Matriz
| Célula | Ângulo | Formato | Peças | Pares | Budget/dia | Cliques esperados |
|--------|--------|---------|-------|-------|------------|-------------------|
| 1 | CUR | UGC | 6 (2 corpos × 3 hooks) | 3 | R$ 60 | ~800 |
| 2 | CUR | IMG | 8 | 4 | R$ 40 | ~800 |
| 3 | VIO | IMG+CAR | 8 | 4 | R$ 40 | ~800 |
| 4 | NOT | IMG | 6 | 3 | R$ 30 | ~800 |
| 5 | VIO | VAD | 4 (1 corpo × 4 hooks) | 2 | R$ 30 | ~800 |
- A CONTA: R$ 6.000 ÷ R$ 1,50 (CPC mediana benchmarks) = 4.000 cliques; 4.000 ÷ 800 = teto de 5 decisões; 5 células ≤ 5. ✓
- TOTAL DO LOTE: 32 peças | EXCEÇÕES: nenhuma
**O QUE ISSO PROÍBE:** produzir acima de 32 (dilui cliques) ou abaixo de 30 (reprova GA-03).

## Anexo — Referências da Espionagem
| Referência | O que roda | Ângulo/formato | O que aproveitar | O que evitar |
|------------|-----------|----------------|------------------|--------------|
| Concorrente A (líder Meta) | UGC selfie "parei de acordar às 3h" há 4 meses no ar | CUR/UGC | prova de que o despertar das 3h é gancho vivo | copiar a cena da cama (saturada) |
| Concorrente B | estático de "melatonina não funciona" | VIO/IMG | inversão contra melatonina valida VIO | tom agressivo que gerou comentários negativos |
**O QUE ISSO PROÍBE:** copiar peça de concorrente — referência é padrão, não texto.
````

---

## Erros Comuns

| # | Erro | Consequência | Correção |
|---|------|--------------|----------|
| 1 | Headline/hook pronto dentro do brief | Helena invade função dos autores; C2 aprova peça sem querer | Brief define LIMITES; a primeira frase de qualquer peça é do Gustavo/Vitor/Sofia |
| 2 | Seção em branco silencioso | Autor inventa o que faltou; desvio invisível | Lacuna declarada com dono (ex.: "objeções: Rita completa até o C2") |
| 3 | Claim listado sem fonte | Vera corta no GA-05; peça inteira pode virar KILL | Claim sem fonte NÃO entra na seção 10 |
| 4 | Ângulo sem awareness alvo declarado | Peça fala com o estágio errado — erro nº 1 de criativos `[fonte: EXTRACT-MOD-01-03.md]` | Toda linha da seção 6 carrega awareness alvo |
| 5 | Matriz maior que o teto de decisões | Todas as células terminam sem veredicto (amostra diluída) | A conta por extenso: budget ÷ CPC ÷ 800 ≥ células |
| 6 | Formato na matriz que o comandante não produz | Matriz inútil; retrabalho no step-07/08 | Seção 8 = somente formatos liberados na pergunta 5 do briefing |
| 7 | "O QUE ISSO PROÍBE" genérico ("não errar") | A blindagem não blinda | Nomear o desvio MAIS PROVÁVEL daquela seção específica |
| 8 | Awareness do criativo > awareness do destino | Reprova em massa no GA-06 | Regra de ouro na seção 5; pré-validar cada ângulo contra o destino |
| 9 | Copiar peça da espionagem para o brief | Plágio de concorrente + ângulo saturado | Anexo registra PADRÕES e saturações, nunca texto para reuso |
| 10 | Brief sem os pré-requisitos (mapa + dimensionamento) | Seções 6 e 12 viram chute | Executar `mapa-de-angulos` e `dimensionar-matriz` ANTES |
