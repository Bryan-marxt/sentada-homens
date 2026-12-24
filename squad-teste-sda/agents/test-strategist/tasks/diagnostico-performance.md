---
task: "Diagnóstico de Performance (kill/scale/iterate)"
order: 4
step: step-R1-importar-metricas + step-R2-diagnostico-performance
gate: GA-08
input: |
  - metricas-brutas: coladas pelo comandante no /rodada (template manual ou CSV do gerenciador)
  - protocolo: pipeline/protocols/leitura-de-metricas.md (parse, réguas, regras K/S/I)
  - matriz: output/rodada-NN/matriz-de-teste.md (hipóteses e pares por ID)
  - plano: output/rodada-NN/plano-de-lancamento.md (meta de CPA/CPL + spend mínimo do GA-08)
  - hook-bank: output/hook-bank.md (status atual por hook)
  - benchmarks: pipeline/data/benchmarks-ads.yaml (réguas de retenção e amostra)
  - andromeda: pipeline/data/andromeda-destilado.md (kill por gasto/CPA-alvo, re-hook antes de matar o corpo, concept×variation)
  - vvn: pipeline/data/metodo-vvn-destilado.md (Loop de Morte — saturou → troca o formato/arquétipo, não infla a promessa)
output: |
  - metricas-importadas: output/rodada-NN/metricas-importadas.md (step-R1)
  - diagnostico: output/rodada-NN/diagnostico-performance.md (step-R2 — veredicto por peça)
  - aprendizados: output/aprendizados.md (append — persistente)
  - hook-bank-atualizado: output/hook-bank.md (status por hook + métrica que o julgou)
---

# Diagnóstico de Performance (kill/scale/iterate)

A rodada N não produz peças — produz mira. Esta task executa o loop de correção: importar
métricas (R1, gate GA-08), diagnosticar peça a peça (R2) e gravar a memória da máquina
(aprendizados + hook-bank). Protocolo-mãe: `pipeline/protocols/leitura-de-metricas.md`.

## Process — Step-R1: Importar Métricas (gate GA-08)

1. **Identificar o formato**: template manual (1 linha por peça) ou CSV do gerenciador
   (Meta/TikTok) — mapeamento de colunas no protocolo.
2. **Parse por ID**:
   - Casar `Ad name` → ID (o nome COMEÇA com o ID — NOM-003).
   - Linha sem ID válido → seção "Fora de Nomenclatura" (NUNCA entra no diagnóstico nem na
     mediana do lote — MET-005).
   - Mesmo ID em múltiplas campanhas/ad sets → AGREGAR por ID: soma de spend/cliques/conversões;
     médias ponderadas por impressão para CTR/hook rate/watch time; frequência = máxima observada.
   - Campo vazio = "sem dado" ≠ zero (zero = zero conversões).
3. **Verificar GA-08**:
   - PASS: ≥800-1000 cliques agregados OU ≥72h de veiculação com o spend mínimo do plano.
   - FAIL: responder **"dados insuficientes — aguardar"** com o delta exato (quantos cliques ou
     horas faltam), manter `pipeline.status = WAITING_METRICS` e PARAR — o step-R2 não roda
     (MET-001: sem GA-08, não há veredicto — e essa resposta é completa e correta).
4. **Gravar `output/rodada-NN/metricas-importadas.md`**: agregados, tabela por peça,
   fora-de-nomenclatura, pendências de dado.

## Process — Step-R2: Diagnóstico por Peça

5. **Aplicar a ordem de diagnóstico de VÍDEO** (quem falha primeiro é o hook — MET-002):
   ```
   1. Hook rate 3s < 20%?              → problema é o HOOK  → ITERATE (I1: re-hook — mesmo corpo, novo hook)
   2. Hook ok, watch time < 22s?       → problema é o CORPO → ITERATE (I5: Vitor revisa blocos pós-hook)
   3. Watch time ≥ 54s, sem conversão? → CTA/congruência    → ITERATE (I6: revisar CTA; checar lente GA-06)
   4. CPA/CPL ≤ meta com amostra?      → SCALE (S1)
   ```
   **Estáticas (IMG/CAR)**: sem hook rate/watch time — diagnóstico por CTR (headline/arte), CPC e
   CPA comparados à mediana do lote (K3).

   **Re-hook antes de matar o corpo (ANDROMEDA A-02)**: se o CORPO/arquétipo funciona (watch time
   pós-hook saudável, conversão viável) mas o HOOK afunda (queda acentuada nos 3s, hook rate baixo),
   a jogada NÃO é matar a peça — é **re-hook**: rotear 3-5 novos hooks do Gustavo para o MESMO corpo
   e re-testar. O hook é a alavanca de maior ROI (20%→60% triplica a audiência downstream). Só depois
   de esgotar o re-hook a peça inteira morre. Isso separa "sinal de hook" (iterar hook) de "sinal de
   conceito" (ângulo inteiro afunda → matar o conceito).

5b. **Diagnóstico do LOOP DE MORTE — criativo em saturação** (`pipeline/data/metodo-vvn-destilado.md`):
   Para peças que ESTAVAM escalando e começaram a morrer (CPM subindo, retenção caindo, ROAS
   despencando), aplicar a leitura VVN antes de qualquer veredicto:
   ```
   1. Comentários hostis / "isso é golpe"        → promessa INFLADA ou fora do índice
                                                    → NÃO inflar mais; recomendar trocar FORMATO/arquétipo
   2. Retenção cai na transição (entrada da oferta) → ruptura tese→oferta / mecanismo mal justificado
                                                    → devolver ao Vitor (corpo), não inflar promessa
   3. CPM subindo + engajamento caindo            → formato SATUROU (algoritmo deixou de ver como nativo)
                                                    → TROCAR o formato/arquétipo, mesma promessa acreditável
   ```
   **Regra de ferro do Loop de Morte:** quando a escala trava, **mexe-se no FORMATO/arquétipo — nunca
   se infla a promessa.** A promessa acreditável está certa; o que saturou foi o envelope. Recomendar
   à Helena/Estêvão um novo formato ou arquétipo para o MESMO ângulo/mecanismo (talking-head →
   depoimento → tela branca → carrossel → UGC → Reaction…), otimizando por estabilidade, não por pico.
   Inflar o claim acelera a morte — é o jogo antigo. Registrar o sinal lido em `aprendizados.md`.
6. **Emitir 1 veredicto por peça, citando a regra** (MET-003: decisão sem regra citada é opinião):
   - **KILL**: K1 (CPA > 2,0x meta APÓS 1 re-hook — hook vira "perdedor" no banco), K2 (watch
     time < 22s E hook rate < 20% em TODOS os hooks já testados sobre o corpo — mínimo os 3
     exigidos pelo GA-03 — kill do CORPO, hooks voltam como "em-teste"), K3 (estática no quartil inferior de CTR + CPA acima da meta), K4 (reprovada em
     compliance na plataforma — kill imediato SEM esperar amostra).
   - **SCALE**: S1 (CPA ≤ meta com amostra válida — repetir o vencedor vale mais que 50 anúncios
     novos), S2 (intrigante só escala se a conversão se mantém vs o par safe), S3 (frequência >
     3x → duplicar com novo hook ANTES da fadiga; > 5x com CTR caindo > 30% = trocar já), S4
     (hook vencedor confirmado → banco + STATE + 5-10 variações do Gustavo na próxima rodada).
     **Trava ANDROMEDA (A-07): nenhum SCALE sem CAC < LTV/3** — mesmo com CPA ≤ meta, se o unit
     economics não fecha, o veredicto vira "pausar e otimizar", nunca escalar. Escala é HORIZONTAL
     (abrir mais cabeças boas, A-05), não espremer o vencedor até saturar.
     **Fonte do dado**: LTV e AOV vêm do `brief-de-criativos.md` (economia do funil). SE LTV
     ausente: aplicar o fallback de `knowledge/frameworks.md` §5.1 — CAC ≤ AOV/3 (saudável) como
     trava provisória, registrar em Pendências que a escala definitiva exige LTV, e marcar o
     veredicto como SCALE-CONDICIONADO. NUNCA emitir SCALE pleno sem uma das duas travas
     verificada.
   - **ITERATE**: I1 (re-hook: trocar APENAS o hook — padrão SleepGram; SEMPRE antes de matar o
     corpo — A-02), I2 (corpo com watch time 22-54s e CPA 1-2x da meta), I3 (CTR bom + conversão
     ruim em TODAS as peças de um ângulo = congruência → Helena revisa o ângulo), I4 (TikTok com
     queda concentrada até 30s → reescrever para decidir nos primeiros 30s), I5 (hook ok + watch
     time < 22s = corpo → Vitor revisa blocos pós-hook), I6 (watch time ≥ 54s sem conversão =
     CTA/congruência → revisar CTA; lente GA-06), **I7 (Loop de Morte: peça que saturou na escala
     — CPM subindo + engajamento caindo → TROCAR o formato/arquétipo mantendo a MESMA promessa;
     NUNCA inflar o claim — devolver à Helena/Estêvão novo envelope para o mesmo ângulo/mecanismo)**.
   - **Empate ou dado ambíguo → NÃO decidir**: manter a peça mais 1 ciclo até fechar amostra.
7. **Atualizar o hook-bank** (`output/hook-bank.md`, com o Gustavo — MET-004: NA MESMA sessão):
   - Cada hook julgado recebe status (**vencedor / perdedor / em-teste**) + a métrica que o
     julgou (ex.: "H07 vencedor — hook rate 31%, CPA 0,8x meta em R01-CUR-UGC-H07").
   - Hooks de corpo morto (K2) voltam como "em-teste" — podem servir a outro corpo.
   - Vencedores também registrados no `STATE.json` (`hook_bank.vencedores`,
     `rodadas[].vencedores`).
8. **Append em `output/aprendizados.md`** (persistente — aprendizado não registrado é aprendizado
   perdido):
   - Padrões da rodada (ângulo × formato × tier × resultado), kill de ângulo/formato (K3),
     motivos de compliance (K4), hipóteses confirmadas/refutadas da matriz.
   - Formato: entrada datada `## R[NN] — [data]` com bullets de decisão + evidência.
9. **Fechar com a recomendação para o C5** (step-R3, decisão do comandante):
   - **(a) Iterar vencedores** → rota default: volta ao step-05 com escopo podado (re-hooks I1 +
     variações S4).
   - **(b) Novo ângulo** → sinal: I3 em todas as peças de um ângulo ou exaustão dos ângulos
     testados → Helena refaz o step-03.
   - **(c) Novo recon** → sinal: TODOS os ângulos falharam ou o destino mudou → Rita refaz o
     step-02.
   - **(d) Escalar** → sinal: vencedores S1 com folga de CPA → Dante replaneja budget direto no
     step-10 (regra dos 20%/dia ou duplicação).
   - **(e) Nova arquitetura** → sinal: saturação de arquétipo nos vencedores (CPM subindo +
     retenção caindo + ROAS despencando, sem hook/ângulo novo que segure — Loop de Morte, I7) →
     Estêvão refaz o step-03b mantendo a promessa acreditável.
   - Recomendar UMA rota com justificativa numérica; listar as demais como alternativas.

## Output Format (diagnóstico)

```markdown
# DIAGNÓSTICO DE PERFORMANCE — Rodada R[NN]

> GA-08: PASS ([n] cliques / [n]h com spend mínimo) | Meta CPA/CPL: R$ [Z]

## Veredictos por Peça

| ID | Veredicto | Regra | Amostra (cliques) | Evidência | Próxima ação |
|----|-----------|-------|-------------------|-----------|--------------|
| R01-CUR-UGC-H07 | SCALE | S1 | 940 | CPA R$ 38 (0,8x meta) | +20%/dia ou duplicar |
| R01-CUR-UGC-H12 | ITERATE | I1 | 815 | hook rate 14% < 20%, corpo saudável | re-hook (Gustavo) |
| R01-MED-IMG-H23 | KILL | K3 | 860 | CTR quartil inferior + CPA 1,6x meta | registrar em aprendizados |
| R01-CUR-VAD-H31 | ITERATE | I7 | 1200 | escalava, agora CPM +50% + engajamento caindo — formato saturou | trocar formato/arquétipo (Helena/Estêvão), MESMA promessa |

## Placar da Rodada
KILL: [n] | SCALE: [n] | ITERATE: [n] | Sem decisão (amostra aberta): [n]
Loop de Morte detectado (I7): [n] peças → trocar formato/arquétipo, sem inflar promessa

## Hook-Bank Atualizado
[hooks julgados: nº, status novo, métrica que julgou, peças em que rodou]

## Aprendizados Registrados
[resumo do append em output/aprendizados.md]

## Recomendação para o C5
ROTA RECOMENDADA: [(a)/(b)/(c)/(d)/(e)] — [justificativa numérica]
Alternativas: [...]
Escopo podado sugerido para a próxima rodada: [hooks/ângulos/formatos que seguem vivos]
```

## Quality Checklist

- [ ] GA-08 verificado ANTES de qualquer veredicto; FAIL = "dados insuficientes — aguardar" + delta
- [ ] Fora-de-nomenclatura isolado (não contamina a mediana do lote)
- [ ] Todo veredicto cita regra (K1-K4/S1-S4/I1-I7) + amostra + evidência
- [ ] Nenhum KILL de vídeo sem re-hook prévio (exceto K4 — compliance) — re-hook antes de matar o corpo (A-02)
- [ ] Nenhum SCALE de intrigante sem comparar conversão com o par safe (S2)
- [ ] Nenhum SCALE sem a trava CAC < LTV/3 (A-07); sem unit economics fechado → pausar e otimizar
- [ ] Trava de escala verificada com dado real (LTV) ou fallback declarado (AOV/3, §5.1) — nunca com valor inventado
- [ ] Peças em saturação diagnosticadas pelo Loop de Morte (I7): trocar formato/arquétipo, NUNCA inflar a promessa
- [ ] Hook-bank atualizado NA MESMA sessão, com a métrica que julgou cada hook
- [ ] Append em aprendizados.md feito (rodada datada, decisões + evidências)
- [ ] Recomendação para o C5 com UMA rota entre (a)-(e) + justificativa numérica + escopo podado
