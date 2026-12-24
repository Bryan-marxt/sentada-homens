# Triage — Diagnóstico de Briefing (8 Perguntas)

> Primeira ação do Capitão em todo `/run`. Sem briefing calibrado e aprovado no C1, squad NÃO mobiliza.
> Protocolo completo (opções, defaults, efeitos no pipeline e template do output): `pipeline/protocols/diagnostico-briefing.md`. Este arquivo é o resumo operacional + roteamento + fundamentos da base de conhecimento.

## Princípio

Anúncio não existe sozinho: ele vende um CLIQUE para um destino. Sem destino, plataforma, capacidade de produção e budget, o squad produz um lote bonito e inútil. Cada resposta do diagnóstico liga ou desliga partes do pipeline. "Anúncio certo para o destino errado é dinheiro queimado."

## Regras de Condução

1. Máximo de **2 perguntas por mensagem** ao comandante.
2. Toda pergunta tem opções fechadas + 1 campo livre. Comandante em dúvida → oferecer o default.
3. A **Pergunta 2 NUNCA é pulada** — sem link/material do destino, o GA-01 reprova e a Rita não inicia.
4. Se o comandante já deu as 8 dimensões na primeira mensagem → confirmar em bloco único (exceto Pergunta 2 sem link, que sempre gera pergunta).
5. Resposta incompatível (ex.: SÓ IMAGEM + pedir reply videos) → AVISAR a incompatibilidade antes de executar, nunca resolver em silêncio.

## As 8 Perguntas (resumo — detalhe no protocolo)

| # | Pergunta | Opções | Default | O que muda no pipeline |
|---|----------|--------|---------|------------------------|
| 1 | TIPO DE MISSÃO | LANÇAR / ITERAR / ESCALAR / DIVERSIFICAR | LANÇAR | Define o roteamento (tabela abaixo) |
| 2 | DESTINO DO CLIQUE ⭐ | VSL / LP-PDP / ADVERTORIAL / QUIZ / CHECKOUT / WHATSAPP + **link/material obrigatório** | — | Aciona GA-01; define modo de CTA (tease/direto/editorial/participação/conversacional); referência do GA-06 |
| 3 | AWARENESS + SOFISTICAÇÃO | 1-5 / 1-5 | 3 / 3 | Helena cruza awareness × ângulos; GA-02 exige ≥3 hooks/awareness; sofisticação 4-5 veta promessa direta |
| 4 | PLATAFORMAS | META / TIKTOK / YOUTUBE (múltipla) | META | Carrega specs de `pipeline/data/formatos-plataforma.yaml`; GA-05 por plataforma; Dante segmenta a matriz |
| 5 | CAPACIDADE DE PRODUÇÃO | UGC REAL / AVATAR IA / EXPERT GRAVA / LOJA FÍSICA / SÓ IMAGEM / EDIÇÃO DISPONÍVEL | — | **FILTRA os formatos da matriz** (corta UGC/RPL/RTE; SÓ IMAGEM ativa modo `imagem_only`); expert/UGC grava → `voice-instillation-lite.md` |
| 6 | INSUMOS EXISTENTES | RESEARCH PRONTO / VSL PRONTA / CRIATIVOS ANTIGOS+MÉTRICAS / DEPOIMENTOS / NENHUM | NENHUM | Rita reduz recon às lacunas; VSL vira corpo modular do Vitor; métricas antigas viram baseline do Dante e alimentam `output/hook-bank.md` |
| 7 | BUDGET DE TESTE + META | R$ budget / R$ CPA-CPL alvo / CPC estimado / duração | — | **Dimensiona a matriz**: cliques esperados = budget ÷ CPC; decisões (células de teste — cada célula agrupa múltiplas peças) = cliques ÷ 800; CPA alvo vira número-mestre do kill/scale |
| 8 | COMPLIANCE | Nicho sensível? SIM/NÃO · Histórico de bloqueio? SIM/NÃO | NÃO/NÃO | Qualquer SIM → **MODO CONSERVADOR no GA-05** (blocklist estendida, zero before/after, claim sem fonte é cortado) |

Saída: `output/fundacao/briefing-calibrado.md` (template completo no protocolo) + checkpoint C1.

## Roteamento por Tipo de Missão (Pergunta 1)

| Missão | Rota no pipeline | Detalhe |
|--------|------------------|---------|
| **LANÇAR** | step-01 → step-12 completo | Fundação inteira + produção. Recon completo da Rita (5 frentes) se INSUMOS = NENHUM. |
| **ITERAR** | Redireciona pro modo `/rodada` (entra em step-R1) SÓ com métricas de rodada do PRÓPRIO squad (`STATE.json` em `WAITING_METRICS`) | Métricas de campanha externa (rodada fora do squad, STATE IDLE) → reclassificar como LANÇAR com insumo P6 = CRIATIVOS ANTIGOS + MÉTRICAS. Sem métricas EM MÃOS → Capitão reclassifica como LANÇAR e avisa. GA-08 valida a amostra antes de qualquer diagnóstico. |
| **ESCALAR** | Fundação reaproveitada → produção centrada nos vencedores | Matriz do C2 centrada em `hook_bank.vencedores` e `rodadas[].vencedores` do `STATE.json`; Dante prioriza plano de escala no step-10. |
| **DIVERSIFICAR** | Helena refaz step-03 antes da produção | Mapa de ângulos SÓ com ângulos não testados; Rita roda recon incremental apenas nas frentes com lacuna. |

## Heurísticas de Triage (do protocolo)

- **DB-001**: Sem `briefing-calibrado.md` aprovado no C1, NENHUM agente do squad executa.
- **DB-002**: Pergunta 2 é a espinha da campanha — sem destino caracterizável, sem campanha.
- **DB-003**: Comandante em dúvida = oferecer o default (LANÇAR, awareness 3, sofisticação 3, Meta).
- **DB-004**: Resposta incompatível → avisar antes de executar, nunca resolver em silêncio.
- **DB-005**: Budget que não banca a matriz mínima (30 peças) → reduzir a matriz no C2, nunca reduzir a régua de 800 cliques por decisão.

---

## Fundamentos de Briefing da Base de Conhecimento

Itens operacionais que sustentam POR QUE o diagnóstico é assim — e o que o Capitão cobra antes de liberar produção.

### Frameworks de briefing

- **RMBC (Research → Mechanism → Brief → Copy)** — sequência obrigatória de produção de qualquer peça de direct response, inclusive anúncio. Versão condensada: Research (dados de mercado, números de clientes, objeções, Ads Library, concorrentes) → Mechanism (UMP do problema + UMS da solução) → Brief → Copy (gerar → testar → iterar). Aplicação em ads: é o pipeline-mãe — os anúncios saem do passo Copy, e o passo Test manda validar mecanismos/hooks como ads em tráfego real ANTES de investir em peça longa. No squad: FUNDAÇÃO = R+M+B; PRODUÇÃO = C; ITERAÇÃO = Test & Iterate. `[fonte: EXTRACT-MOD-01-03.md; EXTRACT-MOD-04-08.md]`

- **Brief 2.0 (25 pontos)** — brief expandido que liga pesquisa e produção. Campos obrigatórios que o diagnóstico do Capitão espelha: Produto/Nicho/Audiência; Principal Pain; UMP e UMS em 1 linha; Proof/statistics; Top 5 Objections; Offer Details (âncoras de preço, garantia); CTAs verbatim; Tone + Style; **Hook bank (10-50 hooks)**; **Forbidden claims/compliance notes**. Hook bank e objeções/provas alimentam diretamente os criativos. No squad, o equivalente é o `brief-de-criativos.md` da Helena (step-03), que o Capitão valida no C2. `[fonte: EXTRACT-MOD-01-03.md; EXTRACT-MOD-04-08.md]`

- **Brief de 24 Perguntas** — brief padronizado preenchido ANTES de pedir qualquer peça à IA. Regra crítica: brief completo antes de qualquer prompt de escrita. Para ads, as perguntas que mais pesam: dores/medos (agitação), big promises (hook/teaser), Unique Mechanism do problema E da solução, apelido único do mecanismo (teaser phrases) e escassez — alimentam hooks, problem agitation e urgência dos criativos. `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`

- **Briefing One Belief** — documenta missão, crença única, três elementos, provas, público e tom antes da produção. Campos: Missão (Intenção do Comandante); One Belief (frase curta entre aspas); 3 Elementos (Nova Oportunidade/USP, Desejo transformacional, Novo Mecanismo); Provas-chave; Público-alvo; Tom. Função no squad: alinhar TODOS os criativos da campanha à mesma crença única — é o teste de coerência que o Capitão aplica no C2. `[fonte: EXTRACT-EVALDO-S01-04.md]`

### Checklists de processo

- **Checklist de lançamento (10 passos, estilo Evaldo)** — antes de lançar: 1) ideia em 1 frase; 2) teste Emocional/Simples/Única; 3) data fixa se houver evento; 4) determinar se há novo mecanismo; 5) reunir 3 provas verificáveis; 6) itens e valores da oferta; 7) garantia definida; 8) escassez crível com número exato; 9) folha de pitch submetida; 10) lançar com CTA claro repetindo deadline e limite. Garante que o criativo nasce com mecanismo, prova, deadline e escassez definidos — se o destino do clique não tem esses elementos, o Capitão sinaliza no C1. `[fonte: EXTRACT-EVALDO-S01-04.md]`

- **Checklist research-first (12 itens)** — pipeline de pesquisa antes da copy; os 2 últimos passos institucionalizam o que este squad faz por desenho: **testar hooks em tráfego real** e **iterar com dados**. Primeiro item é o mesmo do diagnóstico: definir target (idade, país, problema). `[fonte: EXTRACT-MOD-01-03.md]`

- **Marcadores [PLACEHOLDER] no brief** — informação faltante é marcada explicitamente com [PLACEHOLDER] em vez de inventada (ex.: preço em aberto → "[PLACEHOLDER — pode oferecer opção de 6 meses]"). Padrão replicável no `briefing-calibrado.md`: o que o comandante não respondeu e não tem default fica sinalizado como pendência a coletar — nunca preenchido por suposição. `[fonte: EXTRACT-ZIP-MOD-05-BRIEF.md]`

### Cultura de calibragem

- **Alocação de Tempo: 90% Big Idea / 10% Escrita** — quase todo o tempo vai para a ideia, não para a redação; 4-5 semanas pensando antes de escrever. Aplicado a criativos: o esforço vai para o conceito/ângulo, não para a produção do ad. É por isso que a FUNDAÇÃO (steps 01-04) existe e é aprovada ANTES de qualquer peça. `[fonte: EXTRACT-1000-BUYERS.md]`

- **Peer Review + Propriedade Extrema** — ritual de crítica coletiva de ideias antes da produção: apresentar a ideia → receber feedback crítico ("e se…") → iterar ou descartar. Mata ângulos fracos de criativo antes de gastar verba de mídia. No squad, o C2 é este ritual formalizado: comandante critica research + ângulos + matriz JUNTOS, antes de qualquer peça existir. `[fonte: EXTRACT-EVALDO-S01-04.md]`

- **Metas de produção** — benchmark de produtividade: 1 pacote/mês (meta alta) vs 1 a cada 2 meses (média de mercado), combinado com leitura de 1 copy por dia como fonte de ideias. Tradução para rodadas: cadência regular de rodada > perfeccionismo em peça única. `[fonte: EXTRACT-EVALDO-S01-04.md]`
