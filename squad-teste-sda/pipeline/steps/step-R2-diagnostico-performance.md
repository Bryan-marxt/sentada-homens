---
id: step-R2-diagnostico-performance
phase: ITERACAO
agent: test-strategist
execution: inline
protocol: pipeline/protocols/leitura-de-metricas.md
inputFile:
  - output/rodada-NN/metricas-importadas.md
  - output/rodada-NN/matriz-de-teste.md
  - output/hook-bank.md
outputFile:
  - output/rodada-NN/diagnostico-performance.md
  - output/aprendizados.md          # PERSISTENTE — append de decisões e padrões
  - output/hook-bank.md             # PERSISTENTE — status por hook atualizado (com Gustavo)
---

# Step R2: Diagnóstico de Performance (kill/scale/iterate)

A rodada N não produz peças — produz MIRA. Dante Dados 🎯 emite 1 veredicto por peça (KILL / SCALE / ITERATE), sempre citando a regra aplicada e a amostra que a sustenta, e grava a memória da máquina: status dos hooks no banco (com Gustavo Gancho 🪝) e append no log de aprendizados. Fecha com a recomendação de rota para o C5.

Só executa com GA-08 PASS no step-R1. Sem gate, sem veredicto.

## Context Loading

- `output/rodada-NN/metricas-importadas.md` — métricas parseadas por ID (step-R1, GA-08 PASS)
- `output/rodada-NN/matriz-de-teste.md` — hipótese, par safe/intrigante, tier e ad set de cada ID (métrica confirma ou refuta a hipótese escrita ANTES do lançamento)
- `output/rodada-NN/plano-de-lancamento.md` — meta de CPA/CPL, kill rules e condições de escala declaradas antes do dinheiro queimar
- `output/hook-bank.md` — status atual por hook (numeração persistente; componente `{hook}` do ID)
- `output/aprendizados.md` — **Dante lê ANTES de todo diagnóstico**: padrões de rodadas anteriores calibram a leitura da atual
- `pipeline/protocols/leitura-de-metricas.md` — regras K1-K4 / S1-S4 / I1-I7, ordem de diagnóstico, benchmarks e heurísticas MET-001..005
- `pipeline/data/benchmarks-ads.yaml` — réguas: watch time 22s/54s/2min, hook rate, TikTok 30s
- `agents/test-strategist/tasks/diagnostico-performance.md` — task operacional do Dante
- `agents/hook-master/tasks/atualizar-hook-bank.md` — task de curadoria do Gustavo (executa junto, nesta mesma sessão)
- `agents/capitao/knowledge/rodadas.md` — tabela de sinais de exaustão de ângulo (insumo da recomendação ao C5)

## Execução

### Fase 1 — Diagnóstico por peça (Dante)
1. Para cada ID da tabela "Por Peça", casar métrica → hipótese da matriz. Peça de VÍDEO segue a ordem de diagnóstico (quem morre primeiro é o hook, depois o corpo, por último o ângulo — MET-002):
   ```
   1. Hook rate 3s < 20%?              → problema é o HOOK  → ITERATE (I1: re-hook — mesmo corpo, novo hook)
   2. Hook ok, watch time < 22s?       → problema é o CORPO → ITERATE (I5: Vitor revisa blocos pós-hook)
   3. Watch time ≥ 54s, sem conversão? → CTA/congruência    → ITERATE (I6: revisar CTA; checar lente GA-06)
   4. CPA/CPL ≤ meta com amostra?      → SCALE (S1)
   ```
   **Estáticas (IMG/CAR)**: sem hook rate/watch time — diagnóstico por CTR (headline/arte), CPC e CPA comparados à mediana do lote (K3). A mediana usa SÓ peças dentro de nomenclatura (MET-005).
2. Emitir **1 veredicto por peça, citando a regra** (MET-003: decisão sem regra citada é opinião):
   - **KILL**: K1 (CPA > 2,0x meta APÓS 1 re-hook — hook vira "perdedor"), K2 (watch time < 22s E hook rate < 20% em TODOS os hooks já testados sobre o corpo — mínimo os 3 exigidos pelo GA-03 — kill do CORPO; hooks voltam "em-teste"), K3 (estática no quartil inferior de CTR + CPA acima da meta), K4 (reprovada em compliance na plataforma — kill imediato SEM esperar amostra; termo/motivo vai pro aprendizados)
   - **SCALE**: S1 (CPA/CPL ≤ meta com amostra válida — repetir o vencedor vale mais que 50 anúncios novos), S2 (intrigante só escala se a conversão se mantém vs o par safe), S3 (frequência > 3x → duplicar com novo hook ANTES da fadiga; > 5x com CTR caindo > 30% = trocar criativo já), S4 (hook vencedor confirmado → banco + STATE + 5-10 variações do Gustavo na próxima rodada)
   - **ITERATE**: I1 (re-hook — padrão SleepGram: 22s de watch time e breakeven viraram ROI 94% trocando SÓ o hook `[fonte: EXTRACT-MOD-14-16.md]`), I2 (corpo com watch time 22-54s e CPA 1-2x da meta), I3 (CTR bom + conversão ruim em TODAS as peças de um ângulo = congruência → Helena revisa), I4 (TikTok com queda concentrada até 30s → reescrever para decidir nos primeiros 30s), I5 (hook ok + watch time < 22s = corpo → Vitor revisa blocos pós-hook), I6 (watch time ≥ 54s sem conversão = CTA/congruência → revisar CTA; lente GA-06), I7 (Loop de Morte: saturou na escala — CPM subindo + engajamento caindo → trocar formato/arquétipo mantendo a MESMA promessa, nunca inflar o claim)
   - **Empate ou dado ambíguo → NÃO decidir**: manter a peça mais 1 ciclo até fechar amostra de 800-1000 cliques. Indecisão declarada é decisão válida.

### Fase 2 — Memória da máquina (NA MESMA sessão — MET-004)
3. **Atualizar `output/hook-bank.md`** com Gustavo Gancho 🪝 (task `atualizar-hook-bank`): extrair `{hook}` de cada ID julgado, agregar por hook (um hook pode ter rodado em N peças) e aplicar status — **vencedor / perdedor / em-teste** — sempre com a métrica que o julgou (ex.: "H07 vencedor — hook rate 31%, CPA 0,8x meta em R01-CUR-UGC-H07"). Hooks de corpo morto (K2) voltam "em-teste"; KILL por causa alheia ao hook (arte, compliance, destino) NÃO julga o hook. Perdedor em ≥2 peças/formatos → "descartado" (linha permanece no arquivo — numeração nunca recicla).
4. **Append em `output/aprendizados.md`** (append-only, entrada datada `## R[NN] — [data]`): padrões da rodada (ângulo × formato × tier × resultado), kills de ângulo/formato (K3), motivos de compliance (K4), hipóteses da matriz confirmadas/refutadas, padrões de hook extraídos pelo Gustavo. Aprendizado não registrado é aprendizado perdido.
5. Reportar ao Capitão os números para o `STATE.json`: `hook_bank{testados, vencedores, descartados}` e `rodadas[N].vencedores` (IDs das peças SCALE). Quem grava o STATE é o Capitão.

### Fase 3 — Detecção de exaustão de ângulo (insumo do C5)
6. Cruzar o diagnóstico com os sinais de `agents/capitao/knowledge/rodadas.md`:

   | Sinal detectado | Leitura | Rota indicada |
   |-----------------|---------|---------------|
   | I3 em TODAS as peças de um ângulo | Ângulo promete o que o destino não sustenta | (b) Helena revisa o ângulo + checar `destino-do-clique.md` |
   | Todos os ângulos testados com amostra válida e ZERO S1 | O mapa esgotou | (b) mapa só com ângulos não testados; mapa varrido inteiro → (c) |
   | GA-02 no mínimo degradado (60/8) por 2 rodadas seguidas (GATE-004) | Avatar-verbatim secou | (c) Rita — recon incremental nas frentes com lacuna |
   | Frequência alta + CTR caindo > 30% nos vencedores, sem hook novo que segure (S3 esgotado) | Fadiga de criativo generalizada | (b) ângulos novos ou (c) públicos/awareness novos |
   | 3+ entradas do mesmo padrão de falha em ângulos DIFERENTES no aprendizados | Problema é destino ou oferta, não ângulo | Escalar ao comandante — rodada não resolve |
   | Saturação de arquétipo nos vencedores: CPM subindo + retenção caindo + ROAS despencando, sem hook/ângulo novo que segure (Loop de Morte — `pipeline/data/metodo-vvn-destilado.md`) | O envelope (formato/arquétipo esqueleto) esgotou, não o ângulo | (e) nova arquitetura → Estêvão refaz o step-03b, mantendo a promessa acreditável |

   Regra de ouro: só declarar exaustão de ângulo quando hook e corpo já foram iterados sem resposta (MET-002).
7. **Fechar com a recomendação para o C5**: UMA rota — (a) iterar vencedores / (b) novo ângulo / (c) novo recon / (d) escalar / (e) nova arquitetura de formato/arquétipo (Estêvão step-03b, em saturação de arquétipo) — com justificativa numérica; demais rotas listadas como alternativas; escopo podado sugerido (hooks/ângulos/formatos que seguem vivos).

### Output Format — `output/rodada-NN/diagnostico-performance.md`

```markdown
# DIAGNÓSTICO DE PERFORMANCE — Rodada R[NN]

> GA-08: PASS ([n] cliques / [n]h com spend mínimo) | Meta CPA/CPL: R$ [Z]

## Veredictos por Peça
| ID | Veredicto | Regra | Amostra (cliques) | Evidência | Próxima ação |
|----|-----------|-------|-------------------|-----------|--------------|
| R01-CUR-UGC-H07 | SCALE | S1 | 940 | CPA R$ 38 (0,8x meta) | +20%/dia ou duplicar |
| R01-CUR-UGC-H12 | ITERATE | I1 | 815 | hook rate 14% < 20%, corpo saudável | re-hook (Gustavo) |
| R01-MED-IMG-H23 | KILL | K3 | 860 | CTR quartil inferior + CPA 1,6x meta | registrar em aprendizados |

## Placar da Rodada
KILL: [n] | SCALE: [n] | ITERATE: [n] | Sem decisão (amostra aberta): [n]

## Hook-Bank Atualizado
[hooks julgados: nº, status novo, métrica que julgou, peças em que rodou]

## Aprendizados Registrados
[resumo do append em output/aprendizados.md]

## Leitura de Exaustão
[sinais detectados (tabela acima) ou "nenhum sinal de exaustão"]

## Recomendação para o C5
ROTA RECOMENDADA: [(a)/(b)/(c)/(d)/(e)] — [justificativa numérica]
Alternativas: [...]
Escopo podado sugerido: [hooks vencedores a variar, ângulos ativos, formatos vivos]
```

## Veto Conditions

1. GA-08 não passou no step-R1 — sem amostra mínima não há diagnóstico, há espera (MET-001)
2. Qualquer veredicto sem regra citada (K1-K4/S1-S4/I1-I7) — decisão sem regra é opinião (MET-003); volta pro Dante
3. KILL de vídeo (K1) sem 1 iteração de re-hook prévia — exceção única: K4 (compliance)
4. SCALE de peça intrigante sem comparar a conversão com o par safe (S2)
5. Peça "Fora de Nomenclatura" usada na mediana do lote ou recebendo veredicto (MET-005)
6. Hook julgado sem atualização no `output/hook-bank.md` na MESMA sessão (MET-004) — banco desatualizado quebra a rodada seguinte (ROD-002)
7. Diagnóstico fechado sem append em `output/aprendizados.md` — a máquina só corrige a mira se a memória existir
8. Recomendação ao C5 ausente, com mais de uma rota "recomendada", ou sem justificativa numérica

## Quality Criteria

- [ ] `output/aprendizados.md` lido ANTES do diagnóstico (padrões anteriores calibram a leitura)
- [ ] 100% das peças dentro de nomenclatura receberam veredicto OU "sem decisão — amostra aberta" declarado
- [ ] Todo veredicto no formato: ID + veredicto + regra + amostra + evidência + próxima ação
- [ ] Ordem de diagnóstico de vídeo respeitada (hook → corpo → CTA/congruência → scale)
- [ ] Estáticas diagnosticadas por CTR/CPC/CPA vs mediana do lote (mediana limpa — MET-005)
- [ ] Empates mantidos mais 1 ciclo, declarados no placar como "sem decisão"
- [ ] Hook-bank atualizado com Gustavo: status + métrica que julgou + peças, na mesma sessão
- [ ] Hooks vencedores registrados para o `STATE.json` (`hook_bank.vencedores`, `rodadas[].vencedores`) via Capitão
- [ ] Append datado em `output/aprendizados.md` (decisões + evidências + padrões de hook do Gustavo)
- [ ] Leitura de exaustão feita contra os 5 sinais da tabela — presente no output mesmo quando negativa
- [ ] Recomendação para o C5 com UMA rota + justificativa numérica + escopo podado sugerido
