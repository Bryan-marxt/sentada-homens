# 🎖️ Squad Máquina de ADS Milionários — v2.0.0

> Sistema criado por **Antoni Dinamar** com curadoria da equipe.
> Comandado pelo **🎖️ Capitão** — orquestrador-chefe que aparece em TUDO.

## O que é

Squad de **9 agentes de IA** que produz **SOMENTE anúncios de imagem e vídeo** — em **lotes de 30-50+ variações**, com **iteração por métricas**. Nada de VSL, advertorial, landing page ou e-mail: a máquina inteira é otimizada para uma coisa só — criativos de tráfego pago que vendem o clique.

**Filosofia (v2.0):** anúncio não é peça única, é bateria de artilharia — e não se inventa esqueleto do zero, **modela-se um campeão de 10M+ views e troca-se a pele**. O ciclo é sempre o mesmo: **lote → medição → recarga com correção de mira**. Antes de qualquer peça, um hook bank de 80+ ganchos; e antes de escrever, a fundação SELECIONA uma arquitetura validada e a re-skinna beat-a-beat para o produto novo. Depois do lançamento, o mercado julga — e a rodada seguinte mata os perdedores, escala os vencedores e itera o resto.

## Hierarquia

**Tier 0 — Comando**

| Agente | Função |
|--------|--------|
| 🎖️ **Capitão** | Orquestrador-chefe. Recebe TODO comando, conduz o diagnóstico de 8 perguntas, os checkpoints C1-C5 e a gestão de rodadas. Chama o usuário de "comandante". |

**Tier 1 — Operações** (8 especialistas)

| Agente | Função |
|--------|--------|
| 📡 **Rita Radar** | Recon em 5 frentes: avatar verbatim, bibliotecas de anúncios, mineração de comentários/objeções, awareness e **caracterização do destino do clique** |
| 🧭 **Helena Ângulo** | Mapa de ângulos (14 ângulos incl. Switch Sides × awareness × 6 eixos × **formato**), emoção dominante, brief de criativos e dimensionamento da matriz — decide ONDE atirar |
| 🏛️ **Estêvão Estrutura** | Modelador de estruturas invisíveis. Dado o ângulo × destino × nicho, SELECIONA uma arquitetura validada (esqueleto de campeão de 10M+ views) e a re-skinna **beat-a-beat** para o produto novo — entrega o blueprint preenchível, não a copy |
| 🪝 **Gustavo Gancho** | Hook bank de 80+ hooks em 10+ categorias ANTES de qualquer peça; curador do banco entre rodadas |
| 🎬 **Vitor Vídeo** | Scripts com shot list e tempos: UGC, reply video, retail-expose 15s, vídeo-ad modular, slideshow, **Reaction Ads** |
| 🖼️ **Sofia Estática** | Ads de imagem atômicos: headline + primary text + direção visual + prompt de imagem + specs por placement |
| 🎯 **Dante Dados** | Matriz de teste, nomenclatura única por peça, plano de lançamento e diagnóstico kill/scale/iterate (modo **ANDROMEDA**) |
| 🛡️ **Vera Veredito** | Review POR LOTE: filtro anti-IA, compliance/claims, congruência criativo→destino (gate primário), congruência estrutural e essenciais Makepeace. Verdicts: APPROVE / FIX / KILL |

## Como usar

### Campanha nova

```bash
cd <pasta-onde-voce-descompactou>
claude
```

```
/run
```

O **Capitão** aparece e faz as **8 perguntas do diagnóstico** (tipo de missão, destino do clique, awareness, plataformas, capacidade de produção, insumos, budget + meta, compliance). Depois conduz o pipeline até a entrega do lote com matriz de teste e plano de lançamento.

### Ver a máquina em ação (exemplos de saída)

A pasta [`core/templates/squad/exemplos/`](core/templates/squad/exemplos/) contém **6 peças** produzidas por uma campanha de demonstração completa da máquina (produto de demonstração "Colágeno Vital 40+") e **aprovadas pela Vera** no review — 3 vídeo-ads (incl. a peça de maior nota do lote, 8.3) e 3 imagens (incl. o "melhor CTA do lote"). Cada exemplo traz a peça completa (script/prompt) e a nota que recebeu. É a melhor forma de ver o padrão de saída antes de rodar sua própria campanha.

### Voltou com métricas

```
/rodada
```

Cole as métricas do gerenciador (template ou CSV). **Dante Dados** diagnostica peça a peça — KILL / SCALE / ITERATE, no modo **ANDROMEDA** — e o Capitão apresenta as 5 rotas da próxima rodada.

### Comandos de sistema

| Comando | O que faz |
|---------|-----------|
| `/run` | Inicia campanha nova (diagnóstico de 8 perguntas) |
| `/status` | Posição exata: rodada, fase, step, checkpoints, gates, hook bank |
| `/resume` | Retoma de onde parou, sem regerar o que já existe |
| `/next` | Avança para o próximo step (após aprovação) |
| `/rodada` | Entra no modo iteração com métricas em mãos |

### Skills avulsas (NÃO chamam o Capitão — vão direto ao especialista)

| Skill | O que faz |
|-------|-----------|
| `/hook-blitz` | 30 hooks rápidos para um produto/ângulo (alimenta o hook-bank persistente) |
| `/reply-videos` | Série de reply videos 32-42s a partir de comentários/objeções reais |
| `/retail-expose` | Shot list de vídeo 15s expondo preço de loja vs oferta própria |

## O pipeline em 1 diagrama

```
FUNDAÇÃO (1x por campanha)
  01 Diagnóstico [C1] → 02 Recon (Rita) [GA-01] → 03 Ângulos (Helena)
  → 03b Arquitetura (Estêvão) → 04 Estratégia [C2]

PRODUÇÃO EM LOTE (1x por rodada)
  05 Hook Bank (Gustavo) [GA-02] → 06 Poda de hooks [C3]
  → 07 Scripts de vídeo (Vitor) ‖ 08 Ads de imagem (Sofia)  [GA-03, em paralelo]
  → 09 Review de lote (Vera) [GA-04/05/06/09/10] → 10 Matriz + Lançamento (Dante) [GA-07]
  → 11 Entrega [C4] → 12 Standby (aguardando métricas)

ITERAÇÃO (/rodada)
  R1 Importar métricas [GA-08] → R2 Diagnóstico kill/scale/iterate (ANDROMEDA) → R3 Direção [C5]
  → volta ao step 05 com escopo podado
```

16 steps, **5 checkpoints humanos** (C1-C5), **10 gates automáticos** (GA-01..GA-10, com GA-06 elevado a gate PRIMÁRIO) e 4 modos de execução (`default`, `imagem_only`, `video_only`, `rodada`). O **C2** agora aprova research + ângulos + **arquiteturas** + formatos + matriz JUNTOS. A matriz de teste passou a cruzar **{ângulo × arquétipo × formato × hook}** — o **formato virou dimensão de teste** (15 formatos catalogados, incluindo **Reaction Ads**).

## Requisitos

- **Node.js** 18+ e **Claude Code** instalado (`npm install -g @anthropic-ai/claude-code`)
- Login em uma conta Anthropic (`claude` → seguir o fluxo de login)
- Nenhuma outra dependência: o squad é 100% autocontido nesta pasta

## Estrutura de pastas (resumo)

```
maquina-de-anuncios/
├── squad.yaml              # manifesto do squad
├── STATE.json              # posição exata do pipeline (fonte única da verdade)
├── MANUAL-COMPLETO.md      # manual do comandante (leia depois deste README)
├── agents/                 # 9 agentes (agent.md + knowledge/ + tasks/)
├── pipeline/
│   ├── pipeline.yaml       # o contrato: 16 steps, 5 checkpoints, 10 gates, 4 modos
│   ├── steps/              # detalhe operacional de cada step
│   ├── protocols/          # 7 protocolos (diagnóstico, gates, nomenclatura, métricas...)
│   └── data/               # 21 data files (blacklist anti-IA, benchmarks, compliance,
│                           #   estruturas invisíveis, arquiteturas validadas, formatos...)
├── core/templates/squad/   # 14 templates de peça e estratégia
│   └── exemplos/           # 6 peças aprovadas pela Vera (campanha de demonstração "Colágeno Vital 40+")
├── .claude/skills/         # 8 skills (/run /status /resume /next /rodada + 3 avulsas)
└── output/
    ├── fundacao/           # briefing, recon, ângulos (1x por campanha)
    ├── hook-bank.md        # PERSISTENTE — estoque de hooks que sobrevive entre rodadas
    ├── aprendizados.md     # PERSISTENTE — log de decisões do tráfego
    └── rodada-NN/          # lote da rodada (scripts, ads, review, matriz, plano)
```

---

*Squad Máquina de ADS Milionários v2.0.0 — by Antoni Dinamar e equipe*
