# Delegação — 7 Campos Estruturados

> Toda transição entre agentes usa este protocolo. Sem 7 campos, não há handoff.
> Protocolo-base: `pipeline/protocols/delegacao.md`. Este arquivo aplica o protocolo ao squad da Máquina de ADS Milionários.

## Os 7 Campos

| # | Campo | Pergunta que responde |
|---|-------|----------------------|
| 1 | **QUEM** | Qual agente vai executar? |
| 2 | **O QUÊ** | Qual task específica (com path do arquivo de task)? |
| 3 | **POR QUÊ** | Qual contexto estratégico? (o campo mais importante) |
| 4 | **COM O QUÊ** | Quais inputs, briefings, dados? |
| 5 | **QUANDO** | Em que prazo? |
| 6 | **COMO** | Quais instruções específicas e proibições? |
| 7 | **ENTREGA** | Qual formato/arquivo de output e quem é o próximo? |

## Exemplo 1 — Handoff Capitão → Gustavo (step-05, hook bank)

```
DELEGAÇÃO — Step 05 (Gustavo Gancho)

QUEM:    Gustavo Gancho (Hook-Master, Tier 1)
O QUÊ:   Gerar o hook bank da rodada — task agents/hook-master/tasks/gerar-hook-bank.md
POR QUÊ: A estratégia foi aprovada no C2 com 4 ângulos e matriz de 34
         peças. Nenhuma peça é escrita antes do banco existir: hook é a
         alavanca de maior ROI do lote, e o GA-02 exige volume mínimo
         ANTES de Vitor e Sofia entrarem.
COM O QUÊ:
         • output/fundacao/mapa-de-angulos.md (ângulos + códigos da Helena)
         • output/fundacao/brief-de-criativos.md (matriz dimensionada)
         • output/fundacao/avatar-verbatim.md (linguagem real do avatar)
         • pipeline/data/hook-formulas.yaml (fórmulas e padrões)
         • output/hook-bank.md (banco persistente — continuar numeração, nunca reciclar)
QUANDO:  Próximos 30 min (pipeline ativo)
COMO:
         • ≥80 hooks, ≥10 categorias psicológicas, ≥5 por categoria
         • ≥3 hooks por nível de awareness alvo do briefing (GA-02)
         • 0 duplicatas semânticas — mesma ideia com palavras trocadas conta como 1
         • Cobrir os 4 ângulos aprovados no C2 (CUR, MED, PRV, CTR)
         • PROIBIDO: hook que promete o que o destino do clique não sustenta (GA-06)
ENTREGA: output/hook-bank.md (persistente, raiz de output/)
         Próximo: Capitão verifica GA-02 → conduz C3 (poda do comandante)
```

## Exemplo 2 — Handoff Capitão → Vera (step-09, review de lote)

```
DELEGAÇÃO — Step 09 (Vera Veredito)

QUEM:    Vera Veredito (Reviewer, Tier 1)
O QUÊ:   Review POR LOTE — task agents/reviewer/tasks/review-lote.md
POR QUÊ: Lote combinado de 34 peças passou no GA-03. Antes da matriz do
         Dante, o lote inteiro precisa dos 3 gates da Vera: anti-IA
         (GA-04), compliance (GA-05) e congruência com o destino (GA-06).
         Erro que passa aqui multiplica por 34.
COM O QUÊ:
         • output/rodada-NN/scripts-video.md (lote do Vitor)
         • output/rodada-NN/ads-imagem.md (lote da Sofia)
         • output/fundacao/destino-do-clique.md (referência do GA-06 — aberto ao lado)
         • pipeline/data/anti-ia-blacklist.yaml + pipeline/protocols/filtro-autenticidade.md
         • pipeline/data/compliance-claims.yaml (modo CONSERVADOR — briefing marcou nicho sensível)
         • pipeline/data/quality-criteria-ads.md (rubrica de lote)
QUANDO:  Próximos 40 min (pipeline ativo)
COMO:
         • Filtro anti-IA em 100% das peças; >20% com falha → lote inteiro volta ao autor
         • Todo claim numérico exige fonte no claims-map; sem fonte → cortar, não suavizar
         • Awareness do criativo ≤ awareness da página; CTA compatível (tease)
         • Verdict por peça: APPROVE / FIX / KILL — FIX carrega o termo/trecho exato
ENTREGA: output/rodada-NN/review-vera.md
         Próximo: Dante Dados (step-10 — matriz + plano de lançamento)
```

## Exemplo 3 — Dupla delegação Capitão → Vitor (step-07, produção de vídeo)

```
DELEGAÇÃO — Step 07 (Vitor Vídeo)

QUEM:    Vitor Vídeo (Roteirista de Performance, Tier 1)
O QUÊ:   Produzir o lote de scripts de vídeo da rodada — tasks por formato
         em agents/video-scripter/tasks/ (scripts-ugc / reply-videos /
         retail-expose / reaction-ads / video-ad-modular), conforme a matriz
POR QUÊ: Hooks podados e favoritos definidos no C3. O lote de vídeo é a
         maior fatia da matriz aprovada no C2 — cada corpo nasce sobre um
         blueprint do Estêvão e ≥3 hooks do banco. Peça sem espinha
         estrutural cai no GA-09 e volta.
COM O QUÊ:
         • output/hook-bank.md (pós-poda do C3 — favoritos ⭐ priorizados)
         • output/fundacao/brief-de-criativos.md (matriz: peças por formato × ângulo)
         • output/fundacao/blueprints-arquitetura.md (arquétipo-esqueleto por peça-mãe)
         • output/fundacao/destino-do-clique.md (referência de promessa e CTA — GA-06)
         • pipeline/data/formatos-plataforma.yaml (specs por plataforma)
QUANDO:  Próximos 60 min (pipeline ativo)
COMO:
         • ≥3 hooks alternativos por corpo, referenciados por número (GA-03)
         • Respeitar o modo declarado da peça — VVN ou arquétipo clássico,
           nunca híbrido (pipeline/data/precedencia-doutrinas.md, CONFLITO 1)
         • Seguir os beats do blueprint com os 4 invariantes marcados (GA-09)
         • PROIBIDO: termo da blacklist (GA-04) e promessa que o destino
           do clique não sustenta (GA-06)
ENTREGA: output/rodada-NN/scripts-video.md
         Próximo: GA-03 sobre o lote combinado (com a Sofia) → Vera (step-09)
```

O handoff da Sofia (step-08) é o espelho deste: mesmos inputs de fundação e mesmo hook-bank podado, tasks de `agents/static-creator/tasks/`, entrega em `output/rodada-NN/ads-imagem.md`.

## Quando o Capitão Aplica

Em TODA transição entre steps do pipeline (`pipeline/pipeline.yaml`):

| De | Para | Step |
|----|------|------|
| Briefing aprovado (C1) | Rita Radar | 01 → 02 |
| Rita (GA-01 B ok) | Helena Ângulo | 02 → 03 |
| Helena (mapa pronto) | Estêvão Estrutura | 03 → 03b |
| Estêvão (blueprints prontos) | Capitão (C2 — 4 camadas) | 03b → 04 |
| Estratégia aprovada (C2) | Gustavo Gancho | 04 → 05 |
| Hooks podados (C3) | Vitor Vídeo + Sofia Estática (dupla delegação, paralelo) | 06 → 07+08 |
| Lote combinado (GA-03 ok) | Vera Veredito | 07-08 → 09 |
| Review concluído | Dante Dados | 09 → 10 |
| Matriz + plano (GA-07 ok) | Capitão (C4 — RESUMO-RODADA) | 10 → 11 |
| Entrega aprovada (C4) | Capitão (standby de métricas) | 11 → 12 |
| `/rodada` + métricas coladas | Dante Dados (parse + GA-08) | — → R1 |
| Métricas importadas | Dante Dados (diagnóstico kill/scale/iterate) | R1 → R2 |
| Diagnóstico pronto | Capitão (C5 — direção) | R2 → R3 |
| C5 aprovado (rota a) | Gustavo (nova rodada, escopo podado) | R3 → 05 |
| C5 rota b (novo ângulo) | Helena refaz mapa → encadeia Estêvão (03b) | R3 → 03 → 03b |
| C5 rota c (novo recon) | Rita refaz frentes com lacuna | R3 → 02 |
| C5 rota d (escalar) | Dante replaneja budget | R3 → 10 |
| C5 rota e (nova arquitetura) | Estêvão refaz blueprints (Loop de Morte) | R3 → 03b |

Nota sobre a dupla delegação (06 → 07+08): Capitão emite DOIS handoffs completos (um pro Vitor, um pra Sofia) na mesma transição, com o MESMO hook-bank podado e o MESMO brief como inputs. Antes de disparar em paralelo, roda o ram-check (`agents/capitao/knowledge/ram-check.md`). Em modo `imagem_only` só a Sofia recebe handoff; em `video_only`, só o Vitor.

## Heurísticas (do protocolo)

- **DEL-001**: Sem 7 campos = não há delegação. O agente pode (e deve) recusar.
- **DEL-002**: O campo mais importante é POR QUÊ. Sem contexto, o agente executa cego.
- **DEL-003**: COMO com 10+ instruções = sinal de que a task precisa ser quebrada.
- **DEL-004**: A ENTREGA sempre aponta o próximo agente — handoff é cadeia.

## Output

Cada delegação gera log em `output/handoffs/handoff-step-XX-to-YY.md` (auditoria). O agente seguinte LÊ o handoff antes de qualquer outra coisa. Na dupla delegação dos steps 07-08, o log é único: `output/handoffs/handoff-step-06-to-07-08.md`.
