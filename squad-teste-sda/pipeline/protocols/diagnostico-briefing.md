# Protocolo: Diagnóstico de Briefing

> Propósito: Calibrar a campanha ANTES de qualquer produção. As 8 perguntas definem o que o squad produz, em quais formatos, com quais restrições e para qual destino.
> Aplicado em: `step-01-diagnostico-checkpoint` [C1] — conduzido pelo Capitão
> Output: `output/fundacao/briefing-calibrado.md`
> Princípio: "Anúncio certo para o destino errado é dinheiro queimado."

---

## Por Que Existe

Anúncio não existe sozinho: ele vende um CLIQUE para um destino. Sem saber o destino, a plataforma, a capacidade de produção e o budget, o squad produz um lote bonito e inútil — formatos que o comandante não consegue gravar, claims que a plataforma bloqueia, CTAs incongruentes com a página. O diagnóstico força a calibragem antes da execução: cada resposta liga ou desliga partes do pipeline.

---

## As 8 Perguntas de Calibragem

Regras de condução (Capitão):
- Máximo de 2 perguntas por mensagem ao comandante.
- Toda pergunta tem opções fechadas + 1 campo livre. Se o comandante não souber, oferecer o default indicado.
- A Pergunta 2 é a mais importante e NUNCA é pulada.

### Pergunta 1: TIPO DE MISSÃO

"Qual é a natureza desta missão?"

| Opção | Quando |
|-------|--------|
| **LANÇAR** | Campanha nova, sem dados anteriores (default) |
| **ITERAR** | Já tenho peças rodando e MÉTRICAS em mãos |
| **ESCALAR** | Tenho vencedores comprovados; quero multiplicar |
| **DIVERSIFICAR** | Vencedores saturando; quero ângulos/públicos novos |

Campo livre: contexto da missão em 1-3 frases.

O que a resposta muda no pipeline:

| Resposta | Efeito |
|----------|--------|
| LANÇAR | Pipeline completo: step-01 → step-12 (fundação + produção) |
| ITERAR | Com métricas de rodada do PRÓPRIO squad (`STATE.json` em `WAITING_METRICS`): Capitão redireciona para o modo `/rodada` (entra em step-R1). Métricas de campanha externa (rodada fora do squad, STATE IDLE): reclassificar como LANÇAR com insumo P6 = CRIATIVOS ANTIGOS + MÉTRICAS. Sem métricas em mãos → reclassificar como LANÇAR |
| ESCALAR | Fundação reaproveitada; matriz do C2 centrada nos vencedores do `STATE.json` (`hook_bank.vencedores` e `rodadas[].vencedores`); Dante prioriza plano de escala no step-10 |
| DIVERSIFICAR | Helena refaz `output/fundacao/mapa-de-angulos.md` (step-03) só com ângulos NÃO testados; Rita roda recon incremental apenas nas frentes com lacuna |

### Pergunta 2: DESTINO DO CLIQUE — a mais importante

"Para onde o clique deste anúncio leva? Me passe o link ou o material do destino."

| Opção | Destino típico |
|-------|----------------|
| **VSL** | Página com vídeo de vendas |
| **LP/PDP** | Landing page ou página de produto |
| **ADVERTORIAL** | Página editorial de pré-venda |
| **QUIZ** | Funil de perguntas/qualificação |
| **CHECKOUT** | Compra direta |
| **WHATSAPP** | Conversa/atendimento |

Campo livre OBRIGATÓRIO: URL do destino OU material equivalente (roteiro da VSL, arquivo da página, prints). **Sem link/material, o GA-01 reprova e a Rita não inicia** (ver `pipeline/protocols/gates.md`).

**Destino VSL/vídeo — material específico:** quando o destino é VSL (ou qualquer vídeo), o comandante deve fornecer a **TRANSCRIÇÃO ou o ROTEIRO COMPLETO** do vídeo — NÃO um resumo. A `caracterizar-destino` (step-02) precisa do texto real para extrair mecanismo, promessa e awareness com verificabilidade. Se o comandante só tiver um RESUMO da VSL, aceitar assim mesmo, mas registrar a limitação no briefing e avisar que o `destino-do-clique.md` sairá com **ressalva de verificabilidade** (GA-01-A): mecanismo/promessa serão inferidos do resumo, não confirmados no texto-fonte.

O que a resposta muda no pipeline:

| Destino | Modo de CTA nas peças | Implicação |
|---------|----------------------|------------|
| VSL | Tease ("assista ao vídeo") | Anúncio vende o CLIQUE, não o produto; produto NÃO é revelado, salvo pedido explícito |
| LP/PDP | Direto ou tease, conforme awareness | Peça pode revelar produto; prova visual pesa mais |
| ADVERTORIAL | Editorial/curiosidade ("leia a matéria") | Tom jornalístico; zero cara de anúncio de oferta |
| QUIZ | Participação ("descubra em 2 minutos") | Hook de auto-identificação do avatar |
| CHECKOUT | Direto com oferta explícita | Claims de preço/oferta entram no compliance (GA-05) |
| WHATSAPP | Conversacional ("chama no WhatsApp") | CTA de baixa fricção; peça precisa qualificar antes do clique |

Além do CTA: a Rita executa a task `caracterizar-destino` no step-02 e gera `output/fundacao/destino-do-clique.md` (mecanismo, promessa, awareness assumido, modo de CTA). Esse arquivo é a referência do GA-06 (congruência criativo→destino) para TODAS as peças da campanha.

### Pergunta 3: AWARENESS + SOFISTICAÇÃO

"Em que estágio de consciência o público está (1-5)? E quão saturado de promessas é o mercado (1-5)?"

| Awareness | Significado | Sofisticação | Significado |
|-----------|-------------|--------------|-------------|
| 1 | Unaware — não sabe que tem o problema | 1 | Mercado virgem — promessa direta funciona |
| 2 | Problem Aware — sente a dor, não conhece solução | 2 | Poucas promessas concorrentes |
| 3 | Solution Aware — conhece a categoria de solução (default) | 3 | Promessas ampliadas em disputa (default) |
| 4 | Product Aware — conhece o produto, compara | 4 | Mercado cético — exige mecanismo único |
| 5 | Most Aware — só falta a oferta | 5 | Saturado — exige identificação/nova identidade |

Campo livre: evidência da avaliação (comentários, pesquisa, histórico).

O que a resposta muda no pipeline:
- Helena cruza awareness × ângulos no `mapa-de-angulos.md` (step-03) — cada nível ativa famílias de ângulo diferentes.
- GA-02 exige ≥3 hooks por nível de awareness alvo no hook bank do Gustavo.
- GA-06 usa a regra: awareness do criativo ≤ awareness da página de destino.
- Sofisticação 4-5 → ângulos de mecanismo/curiosidade sem promessa; promessa direta é vetada pela Vera na rubrica de lote.

### Pergunta 4: PLATAFORMAS

"Onde os anúncios vão rodar?" (múltipla escolha)

| Opção | Nota |
|-------|------|
| **META** | Facebook + Instagram (default) |
| **TIKTOK** | Exige vertical punchy; decisão do público em <30s |
| **YOUTUBE** | In-stream/Shorts; regras próprias de duração |

Campo livre: placements específicos, se souber (Reels only, Shorts, etc.).

O que a resposta muda no pipeline:
- Carrega as specs de `pipeline/data/formatos-plataforma.yaml` (durações, aspect ratio, safe zones, limites de texto) — Vitor e Sofia produzem JÁ dentro das specs.
- GA-05 aplica as proibições de `pipeline/data/compliance-claims.yaml` por plataforma selecionada.
- Dante segmenta a matriz de teste e o plano de lançamento por plataforma no step-10.

### Pergunta 5: CAPACIDADE DE PRODUÇÃO

"O que o senhor consegue produzir de verdade?" (múltipla escolha)

| Opção | Significado |
|-------|-------------|
| **UGC REAL** | Pessoa real grava estilo selfie |
| **AVATAR IA** | Avatar/voz gerados por IA disponíveis |
| **EXPERT GRAVA** | O expert/fundador aparece em vídeo |
| **LOJA FÍSICA** | Acesso a loja/prateleira para filmar |
| **SÓ IMAGEM** | Nenhuma captação de vídeo possível |
| **EDIÇÃO DISPONÍVEL** | Há editor para cortes/legendas/stickers |

Campo livre: ferramentas e limitações (ex.: "tenho CapCut, não tenho editor").

O que a resposta muda no pipeline — **esta pergunta FILTRA os formatos da matriz**:

| Situação | Formatos cortados/liberados |
|----------|-----------------------------|
| Sem UGC REAL e sem AVATAR IA | Corta UGC e RPL (reply video) da matriz |
| Sem LOJA FÍSICA | Corta RTE (retail-expose) |
| SÓ IMAGEM | Ativa modo `imagem_only` no `pipeline/pipeline.yaml` (pula step-07); matriz só com IMG e CAR |
| EXPERT GRAVA ou UGC REAL | Ativa `pipeline/protocols/voice-instillation-lite.md` (captura de voz de quem grava) |
| Sem EDIÇÃO DISPONÍVEL | Prioriza SLS (slideshow) e IMG; corta formatos com sticker/cortes rápidos |

(Códigos de formato: ver `pipeline/protocols/nomenclatura.md`.)

### Pergunta 6: INSUMOS EXISTENTES

"O que já existe pronto que o squad pode aproveitar?" (múltipla escolha)

| Opção | Exemplo |
|-------|---------|
| **RESEARCH PRONTO** | Deep-research de avatar/mercado feito para outro projeto do mesmo produto |
| **VSL PRONTA** | Roteiro ou vídeo de vendas já produzido |
| **CRIATIVOS ANTIGOS + MÉTRICAS** | Peças que já rodaram, com números |
| **DEPOIMENTOS** | Provas sociais reais (texto/vídeo) |
| **NENHUM** | Começar do zero (default) |

Campo livre: onde estão os materiais (paths/links).

O que a resposta muda no pipeline:

| Insumo | Efeito |
|--------|--------|
| RESEARCH PRONTO | Rita valida e reaproveita; recon do step-02 reduzido às frentes com lacuna |
| VSL PRONTA | Vira corpo modular do Vitor (task `video-ad-modular`): corpo fixo × N hooks — 1 VSL = N anúncios testáveis |
| CRIATIVOS ANTIGOS + MÉTRICAS | Dante importa como baseline no step-10; hooks vencedores entram em `output/hook-bank.md` com status "vencedor" herdado; perdedores não são re-testados |
| DEPOIMENTOS | Sofia/Vitor usam como blocos de prova social nas peças |
| NENHUM | Recon completo da Rita (5 frentes) no step-02 |

### Pergunta 7: BUDGET DE TESTE + META

"Quanto vai para o teste desta rodada, e qual o CPA/CPL que fecha a conta?"

Campo livre estruturado (todos obrigatórios, exceto CPC):

```
BUDGET DE TESTE DA RODADA: R$ ____
META (CPA ou CPL alvo):    R$ ____
CPC ESTIMADO (se souber):  R$ ____
DURAÇÃO PREVISTA DO TESTE: ____ dias
```

**Se o comandante não souber o CPC**, oferecer 3 faixas default (medianas de `pipeline/data/benchmarks-ads.yaml` §`cpc_medianas_br`, por plataforma × macro-nicho — valores padrão-de-mercado, calibrar com dados próprios):

| Faixa | Quando | Exemplo (Meta) |
|-------|--------|----------------|
| **BAIXA** | E-commerce físico / produto visual barato | ~R$ 1,20 |
| **MÉDIA** | Infoproduto / educação / suplemento (default) | ~R$ 1,80-2,00 |
| **ALTA** | Serviços / high-ticket / leilão disputado | ~R$ 2,50+ |

Resposta "não sei" → usar a mediana da tabela para a plataforma/nicho da campanha e registrar `CPC ESTIMADO: mediana benchmarks-ads.yaml §cpc_medianas_br ([plataforma]/[nicho])` no briefing. **Precedência (inegociável): CPC informado > CPC de campanha anterior do mesmo produto/conta > mediana da tabela.** O CPC REAL observado na rodada substitui a mediana em todos os cálculos seguintes.

**Se o comandante não tiver META (CPA/CPL) definida**, oferecer o helper:

```
CPA-TETO SUGERIDO = TICKET × MARGEM BRUTA × 0,3
(ex.: ticket R$ 297 × margem 70% × 0,3 ≈ R$ 62)
```

O fator 0,3 é ajustável (operação mais enxuta tolera mais; recorrência/LTV alto tolera mais) — é ponto de partida, não dogma. Registrar no briefing que a meta veio do helper, para o comandante recalibrar com dados reais.

O que a resposta muda no pipeline — **dimensiona a matriz** (Helena, step-03/C2; o Dante usa os mesmos números no plano do step-10):
- Cliques esperados = budget ÷ CPC estimado (sem CPC, usar a mediana de `pipeline/data/benchmarks-ads.yaml` §`cpc_medianas_br` por plataforma × macro-nicho, respeitando a precedência acima).
- Teto de decisões = cliques esperados ÷ 800 — em CÉLULAS DE TESTE, não em peças; cada célula agrupa múltiplas peças (ex.: 1 corpo × ≥3 hooks) e exige 800-1000 cliques agregados por decisão `[fonte: EXTRACT-EVALDO-S09-11.md]`.
- Helena dimensiona a matriz do C2 dentro desse teto — matriz maior que o budget banca = matriz reprovada no checkpoint.
- CPA/CPL alvo vira o número-mestre das regras kill/scale de `pipeline/protocols/leitura-de-metricas.md`.

### Pergunta 8: COMPLIANCE

"O nicho é sensível? Já houve bloqueio de conta ou reprovação de anúncio?"

| Sub-pergunta | Opções |
|--------------|--------|
| Nicho sensível? (saúde, finanças, emagrecimento, relacionamento, jogos) | SIM / NÃO |
| Histórico de bloqueio/reprovação? | SIM / NÃO |

Campo livre: qual plataforma bloqueou, quando, motivo (se souber).

O que a resposta muda no pipeline — **qualquer SIM ativa o MODO CONSERVADOR no GA-05**:
- Blocklist estendida de `pipeline/data/compliance-claims.yaml` aplicada (não só a base).
- Zero before/after e zero atributos pessoais ("você está acima do peso") nas peças para Meta.
- Todo claim exige fonte forte no claims-map — claim sem fonte é CORTADO, não suavizado.
- Disclaimers obrigatórios inseridos por formato.
- Vera aplica a rubrica estrita de `pipeline/data/quality-criteria-ads.md` no step-09.

---

## Saída do Diagnóstico

Após as 8 respostas confirmadas no checkpoint C1, o Capitão grava `output/fundacao/briefing-calibrado.md` neste template:

```markdown
# Briefing Calibrado — [Produto/Campanha]

> Gerado em: [data] | Checkpoint C1: APROVADO | Rodada: R01

## 1. Missão
- TIPO: [LANÇAR / ITERAR / ESCALAR / DIVERSIFICAR]
- CONTEXTO: [1-3 frases do comandante]

## 2. Destino do Clique
- TIPO: [VSL / LP-PDP / ADVERTORIAL / QUIZ / CHECKOUT / WHATSAPP]
- LINK/MATERIAL: [URL ou path do material entregue]
- MODO DE CTA: [TEASE / DIRETO / EDITORIAL / PARTICIPAÇÃO / CONVERSACIONAL]

## 3. Público
- AWARENESS: [1-5] — [evidência]
- SOFISTICAÇÃO: [1-5] — [evidência]

## 4. Plataformas
- [META / TIKTOK / YOUTUBE] — placements: [lista]

## 5. Capacidade de Produção
- DISPONÍVEL: [lista das opções marcadas]
- FORMATOS LIBERADOS: [UGC / RPL / RTE / VAD / SLS / IMG / CAR]
- FORMATOS CORTADOS: [lista + motivo]
- MODO DO PIPELINE: [default / imagem_only / video_only]

## 6. Insumos Existentes
- [insumo]: [onde está] → [quem aproveita: Rita/Vitor/Dante/Sofia]

## 7. Economia do Teste
- BUDGET DE TESTE: R$ [valor]
- META (CPA/CPL): R$ [valor] [se veio do helper: "sugerida — ticket × margem × 0,3"]
- CPC ESTIMADO: R$ [valor ou "mediana benchmarks-ads.yaml §cpc_medianas_br ([plataforma]/[nicho])"]
- CLIQUES ESPERADOS: [budget ÷ CPC]
- TETO DE DECISÕES (células de teste — cada célula agrupa múltiplas peças): [cliques esperados ÷ 800]

## 8. Compliance
- NICHO SENSÍVEL: [SIM/NÃO] | HISTÓRICO DE BLOQUEIO: [SIM/NÃO]
- MODO GA-05: [PADRÃO / CONSERVADOR]

## Efeitos Ativados no Pipeline
- AGENTES: [lista dos que executam nesta campanha]
- STEPS: [lista, com pulados marcados]
- GATES EM MODO ESPECIAL: [ex.: GA-05 conservador]
```

---

## Quando Pular o Diagnóstico

Se o comandante já especificou as 8 dimensões na primeira mensagem, o Capitão CONFIRMA em bloco único em vez de perguntar uma a uma. Exceção inegociável: a Pergunta 2 sem link/material do destino sempre gera pergunta — não existe confirmação implícita de destino.

---

## Heurísticas

**DB-001**: Sem `briefing-calibrado.md` aprovado no C1, NENHUM agente do squad executa.
**DB-002**: Pergunta 2 é a espinha da campanha — sem destino caracterizável, sem campanha.
**DB-003**: Comandante em dúvida = oferecer o default (LANÇAR, awareness 3, sofisticação 3, Meta).
**DB-004**: Resposta incompatível (ex.: SÓ IMAGEM + pedir reply videos) → AVISAR a incompatibilidade antes de executar, nunca resolver em silêncio.
**DB-005**: Budget que não banca a matriz mínima (30 peças) → reduzir a matriz no C2, nunca reduzir a régua de 800 cliques por decisão.

---

*Diagnóstico curto > lote desalinhado.*
