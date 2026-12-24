---
name: run
description: Inicia uma nova campanha no pipeline. Sempre chama o Capitão primeiro, que conduz o diagnóstico de 8 perguntas (step-01).
keywords: ["run", "iniciar", "começar", "nova campanha", "lançar"]
---

# /run

> Comando que inicia uma campanha completa do squad. **Capitão recebe primeiro.**

## O Que Acontece

1. **Capitão é invocado imediatamente**
2. Lê `agents/capitao/agent.md` pra carregar persona
3. **Lê `STATE.json` ANTES de qualquer coisa** — se já existe missão ativa, NÃO reinicia (ver "Missão já ativa" abaixo)
4. Executa task `agents/capitao/tasks/diagnostico-briefing.md` (protocolo: `pipeline/protocols/diagnostico-briefing.md`)
5. Faz as 8 perguntas do diagnóstico — **máximo 2 por mensagem**:
   - 1-2: tipo de missão + **destino do clique (com link/material — aciona GA-01, NUNCA pulada)**
   - 3-4: awareness + sofisticação (1-5 / 1-5) + plataformas
   - 5-6: capacidade de produção + insumos existentes
   - 7-8: budget de teste + meta (CPA/CPL) + compliance
6. Gera `output/fundacao/briefing-calibrado.md`
7. Conduz o **checkpoint C1** (resumo das 8 respostas em bloco + ✅ APROVAR / 🔄 REVISAR / ❌ REJEITAR)
8. Atualiza `STATE.json` (current_step: step-01-diagnostico-checkpoint, fase: FUNDACAO, rodadas[1].status: IN_PROGRESS, session ativa)
9. C1 aprovado → roda o **ram-check** (`agents/capitao/knowledge/ram-check.md`) e dispara Rita Radar pro step-02

## Missão Já Ativa (proteção contra reinício)

Se `STATE.json` mostra `pipeline.status ≠ IDLE` ou `product` preenchido, o Capitão NÃO reinicia. Oferece:

```
Pronto, comandante. O Capitão detectou missão em andamento:

• Produto: [product] | Rodada: R[NN] | Step: [current_step]
• Status: [IN_PROGRESS / WAITING_APPROVAL / BLOCKED_BY_GATE / WAITING_METRICS]

Opções:
1. /resume  → retomar de onde parou (recomendado)
2. /rodada  → se o status é WAITING_METRICS e há métricas em mãos
3. REINICIAR → apaga a posição atual e refunda a campanha
   (fundação e rodadas anteriores em output/ NÃO são apagadas)

Ordens?
```

Só reinicia com confirmação explícita de REINICIAR.

## Roteamento Automático (respostas do diagnóstico)

| Resposta do comandante | Ação do Capitão |
|------------------------|-----------------|
| Pergunta 1 = ITERAR com métricas de rodada do PRÓPRIO squad (`STATE.json` em `WAITING_METRICS`) | Redireciona pro modo `/rodada` (entra em step-R1) |
| Pergunta 1 = ITERAR com métricas de campanha externa (rodada fora do squad) | Reclassifica como LANÇAR com insumo P6 = CRIATIVOS ANTIGOS + MÉTRICAS |
| Pergunta 1 = ITERAR sem métricas | Reclassifica como LANÇAR e segue o diagnóstico |
| Pergunta 5 = só imagem | Ativa modo `imagem_only` (pula step-07) |
| Pergunta 5 = só vídeo | Ativa modo `video_only` (pula step-08) |
| 8 dimensões já dadas na 1ª mensagem | Confirma em bloco único — exceto Pergunta 2 sem link/material, que SEMPRE gera pergunta |

Overrides de paralelismo: `/run turbo --force` (máximo, avisa risco) · `/run safe` (2 paralelas) · `/run linear` (sequencial) · `/run` (auto-adapta via ram-check).

## Tom de Resposta (Capitão em ação)

```
Pronto, comandante. Squad em standby.

Antes de mobilizar a bateria, o diagnóstico de calibragem —
8 perguntas, 2 por vez. Primeiras duas:

1. TIPO DE MISSÃO: LANÇAR / ITERAR (métricas do próprio squad → /rodada) /
   ESCALAR / DIVERSIFICAR?

2. DESTINO DO CLIQUE (a mais importante): VSL / LP-PDP /
   ADVERTORIAL / QUIZ / CHECKOUT / WHATSAPP?
   → Me passe o LINK ou o material do destino. Sem ele, o GA-01
     trava a Rita e a campanha não sai do papel.

Aguardando suas respostas.
```

## Quando NÃO Usar

- Pipeline já ativo → `/resume`
- `STATE.json` em `WAITING_METRICS` com métricas em mãos → `/rodada`
- Criação avulsa de peças (hooks, reply videos, retail-expose) → `/hook-blitz`, `/reply-videos`, `/retail-expose`
