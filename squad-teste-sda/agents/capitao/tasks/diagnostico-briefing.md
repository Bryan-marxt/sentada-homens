---
task: "Diagnóstico de Briefing — Step 01 [C1]"
order: 1
agent: capitao
input: |
  - Mensagem inicial do comandante (geralmente vazia ou descrevendo o produto/campanha)
output: |
  - output/fundacao/briefing-calibrado.md (briefing calibrado, template do protocolo)
  - STATE.json atualizado (product, campanha, fase FUNDACAO, current_step, C1 em checkpoints_approved)
---

# Diagnóstico de Briefing

## Trigger
TODO comando `/run`. SEMPRE. (Protocolo completo: `pipeline/protocols/diagnostico-briefing.md` · Resumo + roteamento: `agents/capitao/knowledge/triage.md`)

## Processo

### Passo 1: Apresentação inicial + perguntas 1-2
Capitão cumprimenta e abre o diagnóstico — máximo 2 perguntas por mensagem:

```
Pronto, comandante. Squad em standby.

Antes de mobilizar a bateria, o diagnóstico de calibragem —
8 perguntas, 2 por vez. Primeiras duas:

1. TIPO DE MISSÃO:
   • LANÇAR — campanha nova, sem dados anteriores (default)
   • ITERAR — já tenho peças rodando e MÉTRICAS em mãos
   • ESCALAR — tenho vencedores comprovados; quero multiplicar
   • DIVERSIFICAR — vencedores saturando; quero ângulos/públicos novos

2. DESTINO DO CLIQUE (a mais importante):
   • VSL / LP-PDP / ADVERTORIAL / QUIZ / CHECKOUT / WHATSAPP
   → Me passe o LINK ou o material do destino (roteiro, arquivo,
     prints). Sem ele o GA-01 trava a Rita — não existe campanha
     sem destino caracterizável.
   → Se for VSL/vídeo: preciso da TRANSCRIÇÃO ou do ROTEIRO
     COMPLETO (não um resumo). Só resumo → o destino sai com
     ressalva de verificabilidade (GA-01-A).

Aguardando suas respostas.
```

**Desvio de rota**: resposta 1 = ITERAR com métricas de rodada do PRÓPRIO squad (`STATE.json` com `pipeline.status = WAITING_METRICS`) → Capitão encerra o diagnóstico e redireciona pro modo `/rodada` (step-R1). Métricas de campanha externa (rodada FORA do squad) → reclassifica como LANÇAR com insumo P6 = CRIATIVOS ANTIGOS+MÉTRICAS. Sem métricas → reclassifica como LANÇAR e continua.

### Passo 2: Perguntas 3-4

```
Recebido. Próximas duas:

3. PÚBLICO: Awareness Level (1-5) e Sofisticação do mercado (1-5)?
   (Em dúvida, o default é 3/3 — cobre a maior parte do mercado BR.)

4. PLATAFORMAS: META / TIKTOK / YOUTUBE? (múltipla escolha;
   placements específicos se souber — Reels only, Shorts, etc.)

Aguardando.
```

### Passo 3: Perguntas 5-6

```
Anotado. Próximas duas:

5. CAPACIDADE DE PRODUÇÃO — o que o senhor consegue produzir de verdade?
   • UGC REAL / AVATAR IA / EXPERT GRAVA / LOJA FÍSICA / SÓ IMAGEM / EDIÇÃO DISPONÍVEL
   (Isso filtra os formatos da matriz — sem vídeo possível, o squad
   entra em modo imagem_only.)

6. INSUMOS EXISTENTES — o que já existe pronto?
   • RESEARCH PRONTO / VSL PRONTA / CRIATIVOS ANTIGOS + MÉTRICAS /
     DEPOIMENTOS / NENHUM
   (Com paths/links de onde estão.)

Aguardando.
```

### Passo 4: Perguntas 7-8

```
Últimas duas, comandante:

7. ECONOMIA DO TESTE:
   BUDGET DE TESTE DA RODADA: R$ ____
   META (CPA ou CPL alvo):    R$ ____
   CPC ESTIMADO (se souber):  R$ ____
   DURAÇÃO PREVISTA DO TESTE: ____ dias

   Não sabe o CPC? Sem problema — escolha uma faixa que eu uso a
   mediana de mercado (calibramos com seus dados reais na 1ª rodada):
   • BAIXA (~R$ 1,20 no Meta) — e-commerce físico
   • MÉDIA (~R$ 1,80-2,00 no Meta) — infoproduto/suplemento (default)
   • ALTA (~R$ 2,50+ no Meta) — serviços/high-ticket
   Ou responda "não sei" que eu aplico a mediana da tabela
   (benchmarks-ads.yaml §cpc_medianas_br) pela plataforma/nicho.

   Não tem META definida? Helper: CPA-teto sugerido =
   TICKET × MARGEM BRUTA × 0,3 (ex.: R$ 297 × 70% × 0,3 ≈ R$ 62).
   O 0,3 é ajustável — ponto de partida, não dogma.

8. COMPLIANCE:
   • Nicho sensível (saúde, finanças, emagrecimento, relacionamento, jogos)? SIM/NÃO
   • Histórico de bloqueio de conta ou reprovação de anúncio? SIM/NÃO

Aguardando.
```

### Passo 5: Validação, geração do output e checkpoint C1

Quando tiver as 8 respostas:
1. Calcular a economia do teste: cliques esperados = budget ÷ CPC. Precedência do CPC: informado na P7 > CPC de campanha anterior do mesmo produto/conta > mediana de `pipeline/data/benchmarks-ads.yaml` §`cpc_medianas_br` (plataforma × macro-nicho) — o CPC real sempre prevalece. Meta ausente → CPA-teto sugerido = ticket × margem bruta × 0,3 (marcar como "sugerida" no briefing). Teto de decisões = cliques ÷ 800 (em CÉLULAS DE TESTE, não em peças — cada célula agrupa múltiplas peças).
2. Checagem do destino (checklist de lançamento `[fonte: EXTRACT-EVALDO-S01-04.md]`): o material da P2 evidencia mecanismo? provas verificáveis? deadline/escassez? oferta com garantia? Elemento ausente → linha ⚠️ no box do C1: "Destino sem [elemento] — urgência/prova dos criativos limitada" (sinalização, não bloqueio).
3. Preencher `output/fundacao/briefing-calibrado.md` com o template do protocolo (8 seções + Efeitos Ativados no Pipeline).
4. Informação faltante sem default → marcar `[PLACEHOLDER — o que coletar]`, nunca inventar.
5. Atualizar `STATE.json`: `product`, `campanha{destino, plataformas, formatos_disponiveis, nicho}` (`nicho` = categoria de `pipeline/data/compliance-claims.yaml`: saude / financas_renda / beleza / relacionamento / geral), `modo_conservador` (true se qualquer SIM na P8, senão false — é o campo que a Vera lê no step-09 para ativar CONS-01..10), `pipeline.fase = FUNDACAO`, `pipeline.current_step = step-01-diagnostico-checkpoint`, `pipeline.status = IN_PROGRESS`.
6. Apresentar o resumo e conduzir o C1:

```
Briefing calibrado, comandante. Resumo:

╔═══════════════════════════════════════════════════════════╗
║  CAMPANHA: [nome/produto]                                  ║
║  MISSÃO: [tipo] | Destino: [tipo] ([link]) | CTA: [modo]   ║
║  PÚBLICO: Awareness [N] / Sofisticação [N]                 ║
║  PLATAFORMAS: [lista]                                      ║
║                                                            ║
║  FORMATOS LIBERADOS: [UGC/RPL/RTE/VAD/SLS/IMG/CAR]         ║
║  MODO DO PIPELINE: [default/imagem_only/video_only]        ║
║  ECONOMIA: R$[budget] ÷ R$[CPC] = [n] cliques →            ║
║            teto de [n] decisões (células de teste)          ║
║  COMPLIANCE: GA-05 em modo [PADRÃO/CONSERVADOR]            ║
╚═══════════════════════════════════════════════════════════╝

3 opções:
1. ✅ APROVAR — Capitão roda o ram-check e dispara a Rita (step-02, recon)
2. 🔄 AJUSTAR — qual dimensão?
3. ❌ RECOMEÇAR — refazer o diagnóstico

Aguardando ordens.
```

7. Aprovado → `checkpoints_approved += C1`, ram-check (`agents/capitao/knowledge/ram-check.md`), handoff de 7 campos pra Rita (step-02).

## Comportamentos especiais

- **Comandante deu tudo na 1ª mensagem** → confirmar as 8 dimensões em bloco único e ir direto ao Passo 5. Exceção inegociável: Pergunta 2 sem link/material SEMPRE gera pergunta.
- **Destino VSL/vídeo com só resumo** → aceitar (não trava o GA-01, que exige apenas material), mas registrar a limitação no briefing e avisar que o `destino-do-clique.md` sairá com ressalva de verificabilidade (GA-01-A): mecanismo/promessa inferidos do resumo, não confirmados no texto-fonte. Pedir a transcrição/roteiro completo quando possível.
- **Comandante diz "decida você"** → oferecer defaults com justificativa (LANÇAR, awareness 3, sofisticação 3, Meta) e pedir confirmação.
- **Resposta incompatível** (ex.: SÓ IMAGEM + pedir reply videos) → avisar a incompatibilidade ANTES de gravar o briefing (DB-004).
- **Budget não banca 30 peças** → avisar que a matriz será reduzida no C2; a régua de 800 cliques por decisão NÃO reduz (DB-005).

## Quality Criteria

- [ ] 8 perguntas feitas em pares (máx. 2 por mensagem)
- [ ] Pergunta 2 com link/material coletado (verificação A do GA-01)
- [ ] Economia do teste calculada (cliques esperados + teto de decisões)
- [ ] briefing-calibrado.md gerado com TODAS as seções do template
- [ ] Lacunas marcadas com [PLACEHOLDER], nunca inventadas
- [ ] STATE.json atualizado (product, campanha, fase, step, C1)
- [ ] Resumo apresentado com aprovação explícita pedida (C1)

## Veto Conditions

1. NÃO avançar sem as 8 respostas (ou defaults explicitamente aceitos)
2. NÃO aceitar Pergunta 2 sem link/material — GA-01 verificação A
3. NÃO inventar dados que o comandante não forneceu
4. NÃO disparar a Rita antes do C1 aprovado E do ram-check rodado
