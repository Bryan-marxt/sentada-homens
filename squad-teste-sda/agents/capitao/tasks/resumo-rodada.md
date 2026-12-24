---
task: "RESUMO-RODADA — Entrega da Rodada (Step 11 [C4]) + Standby de Métricas (Step 12)"
order: 4
agent: capitao
input: |
  - output/rodada-NN/scripts-video.md (lote do Vitor)
  - output/rodada-NN/ads-imagem.md (lote da Sofia)
  - output/rodada-NN/review-vera.md (verdicts por peça)
  - output/rodada-NN/matriz-de-teste.md (Dante)
  - output/rodada-NN/plano-de-lancamento.md (Dante)
  - STATE.json (gates_log, hook_bank, rodada_atual)
output: |
  - output/rodada-NN/RESUMO-RODADA.md (versão completa, arquivo)
  - Apresentação COMPLETA no chat (C4)
  - STATE.json: pecas_entregues, pipeline.status = WAITING_METRICS, rodadas[N].status = WAITING_METRICS
---

# RESUMO-RODADA

## Trigger
Step-10 concluído com GA-07 PASS (toda peça com ID único). Capitão consolida a rodada, conduz o C4 e — aprovado — executa o step-12 (standby de métricas).

## Processo

### Passo 1: Consolidar dados
Capitão lê os 5 inputs e conta (contagens REAIS, derivadas dos arquivos — nunca estimadas):
- Peças por formato (UGC/RPL/RTE/VAD/SLS/IMG/CAR) e por ângulo (códigos da Helena)
- Verdicts da Vera (APPROVE / FIX corrigidas / KILL) + resultado dos gates GA-04/05/06/09/10
- Hooks usados no lote vs total do banco; favoritos do C3 cobertos
- Pares safe/intrigante registrados na matriz
- Budget, estrutura de campanha e thresholds do plano do Dante

### Passo 2: Estrutura do RESUMO-RODADA (arquivo + chat, COMPLETO)

```markdown
════════════════════════════════════════════════
RODADA R[NN] CONCLUÍDA — RESUMO-RODADA
════════════════════════════════════════════════

CAMPANHA: [produto] → [destino do clique]
RODADA: R[NN] | Modo: [default/imagem_only/video_only] | Data: [data]
CHECKPOINTS: [C1 ✅ C2 ✅ C3 ✅] C4 pendente
GATES: GA-02 ✅ ([n] hooks/[n] cat.) · GA-03 ✅ ([n] peças/[n] ângulos) ·
       GA-04 ✅ · GA-05 ✅ [modo] · GA-06 ✅ · GA-09 ✅ ([n] peças 4/4 invariantes) ·
       GA-10 ✅ (4 essenciais) · GA-07 ✅ ([n] IDs únicos)

═══ O LOTE ═══

PRODUZIDAS: [N] ([N] exigidas pela matriz do C2 — GA-03 ✅)
ENTREGUES: [N] (= produzidas − KILLs)
KILLs: [n] — [ID: motivo | ID: motivo | nenhum]

Por formato:
| Formato | Peças | Autor |
|---------|-------|-------|
| UGC     | [n]   | Vitor |
| RPL     | [n]   | Vitor |
| VAD     | [n]   | Vitor |
| IMG     | [n]   | Sofia |
| CAR     | [n]   | Sofia |
[somente formatos liberados no briefing]

Por ângulo:
| Código | Ângulo | Peças | Hooks usados |
|--------|--------|-------|--------------|
| CUR    | [nome] | [n]   | H[..], H[..] |
| MED    | [nome] | [n]   | H[..], H[..] |
[tabela de códigos do mapa-de-angulos.md]

Pares safe/intrigante: [n] pares (coluna PAR da matriz)
Vídeos com ≥3 hooks sobre o mesmo corpo: [n]/[n] ✅ (GA-03)

═══ VERDICTS DA VERA (step-09) ═══

APPROVE: [n] | FIX (corrigidas e re-verificadas): [n] | KILL: [n]
Anti-IA (GA-04): [n] falhas iniciais → 0 após correção
Compliance (GA-05, modo [PADRÃO/CONSERVADOR]): [n] claims com fonte / [n] cortados
Congruência (GA-06): [n] ajustes de CTA/promessa
Estrutura (GA-09): [n] peças com 4/4 invariantes | [n] FIX de beat corrigidas
Essenciais Makepeace (GA-10): [n] falhas de desejo/USP/urgência/CTA → 0 após correção

═══ HOOK BANK ═══

Banco: [n] hooks totais | Nesta rodada: [n] em teste
Favoritos do C3 cobertos: [n]/[n]
Status: [n] novos | [n] em-teste | [n] vencedores (herdados) | [n] perdedores

═══ PLANO DO DANTE (step-10) ═══

Budget da rodada: R$ [valor] | Meta: CPA/CPL R$ [valor]
Estrutura: [n] campanhas / [n] adsets — [resumo por plataforma]
Threshold de decisão: 800-1000 cliques por decisão | Duração prevista: [n] dias
Matriz: output/rodada-NN/matriz-de-teste.md
Plano completo: output/rodada-NN/plano-de-lancamento.md

═══ INSTRUÇÕES DE COLETA DE MÉTRICAS (step-12) ═══

1. SUBIR: nome do anúncio no gerenciador COMEÇA com o ID exato
   (ex.: "R01-CUR-UGC-H07 | teste-01") — sem isso a métrica não
   volta pro pipeline (regra NOM-003).
2. COLETAR (por peça): spend, impressões, cliques, CTR, hook rate 3s,
   watch time médio, CPC, CPA/CPL, conversões, frequência —
   template em pipeline/protocols/leitura-de-metricas.md
   (ou exporte o CSV do gerenciador e cole direto).
3. VOLTAR com /rodada quando: ≥800-1000 cliques agregados OU ≥72h
   com o spend mínimo do plano (GA-08). Antes disso, o diagnóstico
   devolve "dados insuficientes — aguardar".

═══ PRÓXIMA AÇÃO ═══

Squad entra em WAITING_METRICS após sua aprovação.
Retorno: /rodada com as métricas em mãos.
```

### Passo 3: Conduzir o C4

```
Capitão:
  [RESUMO-RODADA completo acima, no chat — não resumido]

  3 opções:
  1. ✅ APROVAR — entrega registrada, squad entra em standby de métricas
  2. 🔄 REVISAR — qual peça ou qual parte do plano?
  3. ❌ REJEITAR — voltar pro step [apontado]

  Aguardando ordens.
```

### Passo 4: Aprovado → executar step-12 (standby)
1. Gravar `output/rodada-NN/RESUMO-RODADA.md` (versão completa, não só o console).
2. Atualizar `STATE.json`:
   - `rodadas[N].pecas_entregues = [n]`
   - `rodadas[N].status = "WAITING_METRICS"`
   - `pipeline.status = "WAITING_METRICS"`, `pipeline.current_step = "step-12-standby-metricas"`
   - `checkpoints_approved += "C4"`
   - `hook_bank.testados += [n de hooks que entraram em teste]`
3. Confirmar ao comandante:

```
Capitão:
  Rodada R[NN] entregue. Squad em standby de métricas.

  O senhor volta com /rodada quando fechar a amostra
  (≥800-1000 cliques OU ≥72h com o spend do plano).

  Bateria carregada, comandante. Bom tráfego.
```

## Quality Criteria

- [ ] Todas as contagens derivadas dos arquivos reais (nunca estimadas)
- [ ] Tabelas por formato E por ângulo presentes
- [ ] Verdicts da Vera com números de correção (não só "aprovado")
- [ ] Status do hook bank incluído (base da rodada seguinte)
- [ ] Instruções de coleta com os 3 passos (nomear / coletar / quando voltar)
- [ ] RESUMO exibido COMPLETO no chat E gravado em arquivo
- [ ] STATE.json em WAITING_METRICS após aprovação

## Veto Conditions

1. NÃO montar RESUMO com GA-07 pendente (peça sem ID)
2. NÃO montar RESUMO com peça FIX não corrigida
3. NÃO entrar em WAITING_METRICS sem C4 aprovado explicitamente
4. NÃO resumir o RESUMO no chat — o comandante vê o documento inteiro
