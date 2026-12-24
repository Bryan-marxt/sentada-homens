---
task: "Conduzir Checkpoint Humano (C1-C5)"
order: 3
agent: capitao
input: |
  - Output(s) do step que precisa de aprovação
  - Posição atual no STATE.json (fase, step, rodada)
output: |
  - Aprovação explícita do comandante
  - STATE.json atualizado (checkpoints_approved, ou retorno ao step de correção)
---

# Conduzir Checkpoint Humano

## Trigger
5 checkpoints no pipeline: C1 (step-01), C2 (step-04), C3 (step-06), C4 (step-11), C5 (step-R3). Critérios de aprovação e tratamento de revisão por checkpoint: `agents/capitao/knowledge/checkpoints.md`.

Aritmética por rodada: rodada 1 = C1+C2+C3+C4; rodada N via `/rodada` = C5+C4 (C3 pulado — poda aprovada no C5).

## Processo

### Passo 1: Preparar apresentação
- Ler o(s) output(s) do step
- Confirmar que os gates pré-requisito passaram (ex.: C3 exige GA-02 PASS; C4 exige GA-04, GA-05, GA-06, GA-09, GA-10 e GA-07 PASS)
- Preparar 3-5 bullets executivos com números

### Passo 2: Apresentação verbatim (template por checkpoint)

#### C1 — Briefing calibrado?
Ver `agents/capitao/tasks/diagnostico-briefing.md` (Passo 5).

#### C2 — Estratégia aprovada? (research + ângulos + arquiteturas + matriz JUNTOS)
```
Reportando progresso:

Fundação completa. Quatro camadas pra sua aprovação em bloco:

📡 RECON (Rita):
• [N] quotes verbatim do avatar coletadas
• [N] criativos concorrentes mapeados (Meta Ad Library / TikTok CC)
• [N] objeções mineradas de comentários
• Destino caracterizado: [mecanismo] / [promessa] / awareness [N] / CTA [modo] — GA-01 ✅

🧭 ÂNGULOS (Helena):
• [N] ângulos mapeados × awareness [níveis]
• Códigos registrados: [CUR, VIO, NOV, ...] (tabela canônica no mapa-de-angulos.md)

🏛️ ARQUITETURA (Estêvão):
• [N] arquétipos-esqueleto selecionados: [Arq. X, Arq. Y, ...] (≥1 por ângulo priorizado)
• Views de validação: [Arq. X — anúncio-fonte [N]M views, ...]
• Os 4 invariantes marcados em cada blueprint (hook contrarian / invalidação / mecanismo nomeado / prova+inimigo+escassez)

📐 MATRIZ:
• [N] peças: [n] vídeo ([formatos]) + [n] imagem ([formatos])
• [N] pares safe/intrigante
• Matriz de teste: ângulo × arquétipo (esqueleto) × formato × hook — arquétipo mapeado por coluna a cada ID
• Conta: R$[budget] ÷ R$[CPC] = [n] cliques → teto de [n] decisões (células de teste)

3 opções:
1. ✅ APROVAR TUDO — Gustavo inicia o hook bank (step-05)
2. 🔄 REVISAR CAMADA — qual? (recon / ângulos / arquiteturas / matriz)
3. ❌ REFAZER — voltar pro step-02

Ângulos, arquiteturas e matriz travam a rodada. Aguardando ordens.
```

#### C3 — Poda do hook bank
```
Reportando progresso:

Gustavo Gancho concluiu o hook bank.
Output: output/hook-bank.md
GA-02 ✅ ([N] hooks / [N] categorias / [N] mín. por categoria / 0 duplicatas / ≥3 por awareness)

Categorias e contagens:
• [categoria 1]: [n] hooks — top: "[melhor hook]"
• [categoria 2]: [n] hooks — top: "[melhor hook]"
• [... todas as categorias]

Duas decisões, comandante:
1. PODA — quais categorias saem?
2. FAVORITOS — quais hooks priorizar na produção?

(Poda que quebrar cobertura de ângulo ou awareness será avisada
antes de valer.)

Aguardando ordens.
```

#### C4 — Entrega da rodada (RESUMO-RODADA)
Ver `agents/capitao/tasks/resumo-rodada.md` — o C4 apresenta o RESUMO-RODADA completo e pergunta: "Autoriza a entrega e o standby de métricas?"

#### C5 — Direção da próxima rodada
```
Reportando progresso:

Dante Dados concluiu o diagnóstico da rodada R[NN].
Output: output/rodada-NN/diagnostico-performance.md
GA-08 ✅ ([n] cliques agregados / [n]h de veiculação)

Veredictos ([N] peças):
• SCALE: [n] peças — [IDs] (CPA ≤ meta com amostra válida)
• ITERATE: [n] peças — [n] re-hook (I1) / [n] corpo (I2) / [n] congruência (I3)
• KILL: [n] peças — regras [K1-K4 aplicadas]

Hook bank atualizado: [n] vencedores / [n] perdedores / [n] em-teste
Aprendizados registrados: [n] entradas novas
[Se houver: ⚠️ Sinal de exaustão de ângulo: [sinal] — o diagnóstico
recomenda rota (b)/(c).]

Direção da próxima rodada:
(a) ITERAR VENCEDORES — step-05 com escopo podado (default)
(b) NOVO ÂNGULO — Helena refaz o mapa (step-03)
(c) NOVO RECON — Rita refaz frentes com lacuna (step-02)
(d) ESCALAR — Dante replaneja budget (step-10)
(e) NOVA ARQUITETURA — exaustão de arquétipo (Loop de Morte): Estêvão refaz o step-03b (troca de esqueleto/formato, mantendo a promessa)

ROTA RECOMENDADA PELO DIAGNÓSTICO: [(x)] — [justificativa numérica do Dante]

Ordens?
```

### Passo 3: Após resposta
- **APROVADO** → atualiza `STATE.json` (`checkpoints_approved += C[N]`) + executa handoff (`agents/capitao/tasks/handoff-entre-agentes.md`). No C5: virada de rodada completa (`agents/capitao/knowledge/rodadas.md` → "Virada de Rodada").
- **REVISAR** → identifica a parte + devolve ao agente responsável com delta específico; reapresenta o MESMO checkpoint após correção.
- **REJEITAR** → confirma o destino (step anterior / refundação / skip com `gate_skipped` registrado e consequência avisada).
- **Silêncio ou resposta ambígua** → NÃO avança. Pergunta de novo, mais específico.

## Quality Criteria

- [ ] Gates pré-requisito conferidos antes de abrir o checkpoint
- [ ] Template verbatim do checkpoint usado (números reais preenchidos)
- [ ] 3 opções claras (C5: as 5 rotas próprias)
- [ ] Aprovação explícita obtida — nunca no silêncio
- [ ] STATE.json atualizado na mesma ação da aprovação
- [ ] Revisão devolvida com delta específico, nunca "melhore isso"

## Veto Conditions

1. NÃO abrir C3 sem GA-02 PASS (ou mínimo degradado justificado)
2. NÃO abrir C4 com peça FIX pendente ou sem ID (GA-07)
3. NÃO abrir C5 sem hook-bank atualizado e sem veredicto com regra citada
4. NÃO pular checkpoint — nem com pressão do comandante
