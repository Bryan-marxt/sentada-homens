# Protocolo: Gates Automáticos (GA-01..GA-10)

> Propósito: Formalizar os 10 gates automáticos onde o pipeline NÃO avança sem critério objetivo cumprido.
> Aplicado em: Fundação (GA-01), produção em lote (GA-02, GA-03), review (GA-04, GA-05, GA-06, GA-09, GA-10) e iteração (GA-07, GA-08).
> Princípio: "Gate não passa = pipeline pausa. Sem exceção."

---

## Por Que Existe

Produção de anúncios é artilharia em lote: 30-50+ peças por rodada. Um erro que passa de um step contamina o lote INTEIRO — 30 peças com claim proibido, 30 peças incongruentes com o destino, 30 peças sem ID rastreável. Gates automáticos matam o erro no step em que ele nasce, antes de multiplicar.

Diferença entre checkpoint e gate neste squad:
- **Checkpoint (C1-C5)**: aprovação HUMANA do comandante, conduzida pelo Capitão (protocolo próprio em `agents/capitao/knowledge/checkpoints.md`).
- **Gate (GA-01..GA-10)**: verificação AUTOMÁTICA com critério objetivo. Quem verifica é um agente do squad; o comandante não é consultado — ou o critério fecha, ou o pipeline pausa.

---

## Os 10 Gates

### GA-01 — DESTINO CARACTERIZADO 🔒

**Onde dispara**: transição step-01 → step-02, em duas verificações:
- Verificação A (saída do step-01): a Pergunta 2 do diagnóstico foi respondida com link OU material do destino.
- Verificação B (saída do step-02): `output/fundacao/destino-do-clique.md` existe e está completo.

**Regra de material para destino VSL/vídeo (Verificação A)**: quando o destino do clique é VSL ou vídeo, o material aceito deve ser a transcrição OU o roteiro COMPLETO — resumo NÃO satisfaz o critério. Se só houver resumo, o gate emite ALERTA (não bloqueia) e `destino-do-clique.md` deve declarar a limitação: as promessas do criativo sobre o conteúdo do vídeo ficam não-verificáveis (GA-06) até a transcrição/roteiro real existir.

**Critério objetivo**: `destino-do-clique.md` contém os 5 campos preenchidos:
1. URL/material do destino
2. Mecanismo (o que o destino promete resolver e como)
3. Promessa central do destino
4. Awareness assumido pela página (1-5)
5. Modo de CTA (tease vs direto)

**O que bloqueia**: Verificação A reprovada → Rita NÃO inicia o step-02. Verificação B reprovada → Helena NÃO inicia o step-03.
**Ação em caso de falha**: A → Capitão pede link/material ao comandante e pausa. B → devolver a task `caracterizar-destino` à Rita com a lista dos campos ausentes.
**Quem corrige**: comandante (fase A) / Rita (fase B).
**Verificador**: Capitão.

### GA-02 — VOLUME DE HOOKS 🔒

**Onde dispara**: saída do step-05 (`output/hook-bank.md`), antes do checkpoint C3.

**Critério objetivo** (todos simultâneos):
1. ≥ 80 hooks no total
2. ≥ 10 categorias psicológicas
3. ≥ 5 hooks por categoria
4. 0 duplicatas semânticas (mesma ideia com palavras trocadas conta como 1)
5. ≥ 3 hooks por nível de awareness alvo do briefing
6. Nenhuma categoria psicológica com mais de 20% do banco
7. ≥ 3 hooks por SLOT DE HOOK de cada peça-mãe ativa de `output/fundacao/blueprints-arquitetura.md`, com beat compatível com o TIPO indicado no slot

**Mínimo degradado**: 60 hooks / 8 categorias, PERMITIDO apenas com justificativa registrada em `STATE.json` → `pipeline.gates_log` (ex.: nicho estreito comprovado no recon). Abaixo de 60/8 não existe passagem.
**O que bloqueia**: sem GA-02, o C3 não abre e Vitor/Sofia NÃO iniciam os steps 07-08.
**Ação em caso de falha**: devolver a task `gerar-hook-bank` ao Gustavo com o delta exato (ex.: "faltam 12 hooks, 2 categorias, 1 hook de awareness 2").
**Quem corrige**: Gustavo.
**Verificador**: Capitão (contagem literal no arquivo).

### GA-03 — VARIAÇÃO DO LOTE 🔒

**Onde dispara**: saída dos steps 07-08 (`output/rodada-NN/scripts-video.md` + `output/rodada-NN/ads-imagem.md`), antes do step-09.

**Critério objetivo** — o lote cumpre a matriz aprovada no C2:
1. ≥ 30 peças (ou o número dimensionado no C2, se diferente)
2. ≥ 3 ângulos distintos representados
3. Cada peça de vídeo com ≥ 3 hooks alternativos sobre o MESMO corpo
4. Cada peça "intrigante" pareada com uma versão "safe" (par registrado na peça)

**Exceção — modo conservador**: quando `modo_conservador=true` (CONS-05: R01 = 100% versões safe), a regra de pares safe/intrigante é SUSPENSA — o lote é 100% safe e o critério 4 NÃO se aplica. A diversidade do lote é garantida pelos critérios 2 e 3 (ângulos e hooks distintos), não por pares.

**Verificação pós-review (lote lançável)**: após o review da Vera (step-09), o GA-03 re-verifica se as peças com verdict APPROVE ≥ piso da matriz aprovada no C2. Se APPROVE < piso, o Capitão leva a decisão ao C4: (a) aguardar um ciclo de FIX e re-submeter, OU (b) lançar o lote reduzido com o piso ajustado registrado em `STATE.json` → `pipeline.gates_log`.

**O que bloqueia**: Vera NÃO inicia o review de lote (step-09) com lote incompleto — review de meia matriz é retrabalho garantido.
**Ação em caso de falha**: devolver ao autor do formato deficitário com o delta (ex.: "faltam 6 peças IMG e o par safe de 3 vídeos"). Se a falha for de ângulo (menos de 3 distintos), escalar para Helena revisar o brief.
**Quem corrige**: Vitor (vídeo) / Sofia (imagem) / Helena (déficit de ângulo).
**Verificador**: Capitão (confere lote × matriz do C2, na produção e pós-review).

### GA-04 — ANTI-IA 🔒

**Onde dispara**: durante o step-09 (review da Vera), primeira bateria da rubrica.

**Critério objetivo**:
1. Filtro anti-IA aplicado em 100% das peças do lote (`pipeline/data/anti-ia-blacklist.yaml` + `pipeline/protocols/filtro-autenticidade.md`)
2. Peça com falha → verdict FIX (não passa como APPROVE)
3. > 20% do lote com falha → o lote INTEIRO volta ao autor (falha sistêmica de escrita, não caso isolado)

**O que bloqueia**: peças FIX não entram na matriz do Dante (step-10); lote devolvido não avança nada.
**Ação em caso de falha**: ≤ 20% → lista de FIX por peça com o termo/padrão exato apontado. > 20% → devolução integral com diagnóstico do padrão recorrente.
**Quem corrige**: autor da peça (Vitor/Sofia).
**Verificador**: Vera.

### GA-05 — COMPLIANCE / CLAIMS 🔒

**Onde dispara**: durante o step-09 (review da Vera), segunda bateria da rubrica.

**Critério objetivo**:
1. Todo claim numérico ou de resultado tem fonte no claims-map da peça
2. Zero termos proibidos conforme `pipeline/data/compliance-claims.yaml` (por plataforma × nicho do briefing)
3. Para Meta: before/after e atributos pessoais checados peça a peça
4. Modo conservador (ativado pela Pergunta 8 do briefing): blocklist estendida + zero before/after + claim sem fonte é CORTADO

**O que bloqueia**: peça com violação de compliance recebe FIX ou KILL — nunca entra no plano de lançamento. Anúncio bloqueado queima a conta do comandante.
**Ação em caso de falha**: claim sem fonte → Rita busca fonte no recon; sem fonte encontrada → claim cortado da peça. Termo proibido → autor reescreve com o substituto sugerido pela Vera.
**Quem corrige**: autor da peça, com apoio da Rita (fontes).
**Verificador**: Vera.

### GA-06 — CONGRUÊNCIA CRIATIVO → DESTINO 🔒 [GATE PRIMÁRIO ESTRUTURANTE]

> **Elevação (Teoria do Ecossistema, `pipeline/data/metodologia-copy10x.md` §1.1):** este NÃO é "mais um" dos critérios da rubrica — é o eixo estruturante da review. O anúncio é uma PONTE: se o criativo promete o que o destino não entrega, a conversão é nula "independentemente da qualidade visual". Por isso GA-06 tem poder de VETO: uma peça visualmente perfeita, com nota alta na rubrica de 10 critérios, mas incongruente com o destino, REPROVA — a nota da rubrica não a salva.

**Onde dispara**: durante o step-09 (review da Vera), terceira bateria da rubrica, com `output/fundacao/destino-do-clique.md` aberto ao lado.

**Critério objetivo** (por peça):
1. Mesmo mecanismo e mesma promessa do destino (sem prometer o que a página não entrega)
2. Awareness do criativo ≤ awareness da página de destino
3. CTA da peça compatível com o modo do destino (tease vs direto — vender o clique vs vender a solução, casado ao destino)

**O que bloqueia**: peça incongruente não entra na matriz — clique caro que não converte é o vazamento mais silencioso da campanha. **Como gate primário, a reprovação por GA-06 é INDEPENDENTE da nota da rubrica**: peça bonita e bem escrita mas incongruente com o destino não recebe APPROVE, ponto.
**Ação em caso de falha**: incongruência pontual → FIX ao autor. Incongruência sistêmica (vários ângulos prometendo o que o destino não sustenta) → escalar para Helena revisar o mapa de ângulos.
**Quem corrige**: autor da peça / Helena (sistêmico).
**Verificador**: Vera.

### GA-07 — NOMENCLATURA 🔒

**Onde dispara**: step-10, antes de Dante fechar `output/rodada-NN/matriz-de-teste.md` e `output/rodada-NN/plano-de-lancamento.md`.

**Critério objetivo**:
1. Toda peça aprovada tem ID único no padrão `R{rodada}-{angulo}-{formato}-{hook}` (regras em `pipeline/protocols/nomenclatura.md`)
2. Zero colisões de ID no lote
3. **Peça sem ID não entra no plano de lançamento** — sem exceção

**O que bloqueia**: o step-11 (entrega, C4) não abre com matriz contendo peça sem ID ou ID duplicado. Sem ID, a leitura de métricas da rodada N fica cega (GA-08 depende do casamento nome-do-anúncio → ID).
**Ação em caso de falha**: Dante gera/corrige os IDs e reconcilia matriz + plano.
**Quem corrige**: Dante.
**Verificador**: Dante (auto-verificação com contagem: nº de peças aprovadas = nº de IDs únicos).

### GA-08 — DADOS MÍNIMOS 🔒

**Onde dispara**: step-R1 (importar métricas), no início do modo `/rodada`.

**Critério objetivo** (pelo menos um):
1. ≥ 800-1000 cliques agregados na rodada `[fonte: EXTRACT-EVALDO-S09-11.md]`, OU
2. ≥ 72h de veiculação com o spend mínimo definido no plano de lançamento

**O que bloqueia**: sem dados mínimos, Dante NÃO executa o diagnóstico de performance (step-R2). Decisão com amostra pequena é ruído — 48 cliques com 7% de conversão NÃO é estatisticamente relevante `[fonte: EXTRACT-EVALDO-S09-11.md]`.
**Ação em caso de falha**: responder "dados insuficientes — aguardar", registrar em `pipeline.gates_log`, manter `STATE.json` em `WAITING_METRICS` e informar ao comandante exatamente o que falta (ex.: "faltam 340 cliques ou 31h de veiculação").
**Quem corrige**: comandante (deixa rodar / aumenta spend) — não há correção interna possível.
**Verificador**: Dante.

### GA-09 — CONGRUÊNCIA ESTRUTURAL (4 INVARIANTES) 🔒

**Onde dispara**: durante o step-09 (review da Vera), na bateria de review estrutural, com `pipeline/data/arquiteturas-validadas.md` (seção "SÍNTESE — OS 4 INVARIANTES DOS CAMPEÕES") aberto ao lado.

**Critério objetivo** (por peça — o script/corpo contém os 4 INVARIANTES presentes em TODOS os campeões ✅):
1. **Hook contrarian/curiosidade que quebra crença/expectativa nos 3s** — abertura que quebra uma crença ou expectativa do lead nos primeiros 3 segundos.
2. **Invalidação de soluções anteriores** — mata o que o lead já tentou ANTES de apresentar a própria solução (remove o contra-argumento "já tentei tudo").
3. **Mecanismo nomeado** — MUP (Mecanismo Único do Problema, a causa raiz com nome próprio) e/ou MSOL (Mecanismo Único da Solução) explicitamente nomeado.
4. **Prova + inimigo comum + escassez** — o tripé de acreditabilidade empilhado no fecho, terminando em CTA de baixa fricção.

**Regra de contagem** (objetiva, sem subjetividade):
- Ausência de QUALQUER 1 invariante → verdict FIX + FLAG "risco de virar ❌" na peça (peça sem espinha campeã).
- Ausência de 2 OU MAIS invariantes → provável KILL (monólogo emocional sem esqueleto — o modo de falha comum a todos os anti-padrões ❌ da fonte). A Vera registra quais invariantes faltam.

**O que bloqueia**: peça com FLAG não entra na matriz como APPROVE (step-10); peça KILL sai do lote. Anúncio sem os 4 invariantes é estruturalmente um ❌ — desperdício de budget garantido.
**Ação em caso de falha**: FIX → devolver ao autor com a lista EXATA de invariantes ausentes (ex.: "falta invariante 2 — nenhuma solução concorrente é invalidada; falta invariante 3 — o mecanismo não tem nome próprio"). Falha sistêmica (vários scripts sem o mesmo invariante) → escalar para Estêvão revisar o blueprint de arquitetura e/ou Helena o ângulo.
**Quem corrige**: autor da peça (Vitor/Sofia) / Estêvão (blueprint) / Helena (sistêmico de ângulo).
**Verificador**: Vera.

### GA-10 — ESSENCIAIS MAKEPEACE (4 CRITÉRIOS) 🔒

**Onde dispara**: durante o step-09 (review da Vera), na bateria de review estrutural, com `pipeline/data/makepeace-killer-e-falhas.md` (seção "OS 4 CRITÉRIOS ESSENCIAIS") aberto ao lado. Roda na mesma passada do GA-09, mas falha independentemente.

**Critério objetivo** (por peça — cumpre os 4 essenciais que Makepeace exige de todo anúncio que vende):
1. **Desejo** — a peça fala a uma emoção dominante do prospect e cria/intensifica o desejo pelos benefícios TANGÍVEIS do tipo de produto.
2. **USP / promessa única** — deixa claro por que ESTA solução é a única a considerar (benefício-chave único, inatingível no concorrente).
3. **Urgência** — o prospect sente que é urgente agir agora (ou muito em breve).
4. **Ação** — CTA claro e caminho de compra/próximo passo (tem tudo que precisa para agir).

**Regra de reprovação**: peça que falha em QUALQUER UM dos 4 essenciais é REPROVADA — não recebe APPROVE (verdict FIX; se o buraco for na proposta inteira, KILL). Anúncio que falha em 1 dos 4 é, por definição de Makepeace, um dos "90% que não vendem".
**O que bloqueia**: peça reprovada não entra na matriz de teste (step-10). Complementa GA-09: uma peça pode ter os 4 invariantes de estrutura (GA-09) e ainda faltar urgência ou USP (GA-10).
**Ação em caso de falha**: devolver ao autor apontando QUAL essencial falta (ex.: "falta essencial 3 — nenhuma urgência/escassez; falta essencial 2 — não diz por que ESTA solução e não o concorrente"). Claim/benefício genérico que enfraquece o Desejo → cruzar com GA-05 (fonte) e com a regra de especificidade.
**Quem corrige**: autor da peça (Vitor/Sofia) / Helena (se o déficit for de ângulo/USP sistêmico).
**Verificador**: Vera.

---

## O Que Acontece em Cada Gate

```
SE GATE PASSA:
 → STATE.json: pipeline.gates_log += {gate, resultado: PASS, numeros_verificados, timestamp}
 → Pipeline avança para o próximo step
 → Capitão reporta a passagem em 1 linha no chat (gate + números)

SE GATE FALHA:
 → STATE.json: pipeline.status = BLOCKED_BY_GATE / pipeline.gates_log += {gate, resultado: FAIL, delta, timestamp}
 → Pipeline PAUSA no step atual
 → Quem corrige recebe o DELTA EXATO (números faltantes, peças afetadas, termos violados)
 → Após correção, o MESMO gate re-executa — não há avanço "provisório"
```

---

## Mapa Rápido

| Gate | Onde | Critério-resumo | Bloqueia | Corrige |
|------|------|-----------------|----------|---------|
| GA-01 | 01→02 | destino-do-clique.md com 5 campos | Rita (A) / Helena (B) | Comandante / Rita |
| GA-02 | 05 | ≥80 hooks, ≥10 cat., ≥5/cat., ≤20%/cat., 0 dup., ≥3/awareness, ≥3/slot | C3 e steps 07-08 | Gustavo |
| GA-03 | 07-08 | ≥30 peças, ≥3 ângulos, ≥3 hooks/vídeo, par safe | Step-09 (Vera) | Vitor/Sofia/Helena |
| GA-04 | 09 | Anti-IA em 100%; >20% falhas = lote devolvido | Matriz (step-10) | Autor da peça |
| GA-05 | 09 | Claims com fonte; zero termos proibidos | Plano de lançamento | Autor + Rita |
| GA-06 ⭐ | 09 | **[PRIMÁRIO]** Mecanismo/promessa/awareness/CTA congruentes com o destino (poder de veto sobre a rubrica) | Matriz (step-10) | Autor / Helena |
| GA-07 | 10 | 100% das peças com ID único; sem ID não lança | Step-11 (C4) | Dante |
| GA-08 | R1 | ≥800-1000 cliques OU ≥72h com spend mínimo | Step-R2 (diagnóstico) | Comandante |
| GA-09 | 09 | 4 invariantes (hook contrarian + invalidação + mecanismo nomeado + prova/inimigo/escassez); falta 1 = FLAG/FIX, 2+ = KILL | Matriz (step-10) | Autor / Estêvão / Helena |
| GA-10 | 09 | 4 essenciais Makepeace (desejo + USP + urgência + ação); falha em qualquer um = não APPROVE | Matriz (step-10) | Autor / Helena |

---

## Quando Pular um Gate

NUNCA. Gate existe porque o erro nele é caro e multiplicado pelo tamanho do lote.

Se o comandante insistir em pular, o Capitão registra em `STATE.json`:

```json
"gate_skipped": {
  "gate_id": "GA-XX",
  "reason": "[motivo dado pelo comandante]",
  "timestamp": "[data]",
  "consequences_warned": true
}
```

E AVISA explicitamente a consequência (ex.: pular GA-08 = decisões de kill/scale sobre ruído estatístico).

---

## Heurísticas

**GATE-001**: Gate falha = pipeline pausa. Não é exceção, é regra.
**GATE-002**: Toda passagem/falha de gate registra números reais em `pipeline.gates_log` — "passou" sem contagem não é passagem.
**GATE-003**: Devolução por gate sempre carrega o DELTA EXATO; devolver com "melhore isso" é proibido.
**GATE-004**: O mínimo degradado do GA-02 (60/8) exige justificativa gravada; usá-lo 2 rodadas seguidas = sinal de exaustão de ângulo → acionar Helena.
**GATE-005**: GA-04, GA-05, GA-06, GA-09 e GA-10 rodam na MESMA passada da Vera (step-09), mas falham independentemente — peça pode passar no anti-IA e cair na congruência, ou ter os 4 invariantes (GA-09) e faltar urgência (GA-10).
**GATE-006**: GA-06 é gate PRIMÁRIO estruturante (Teoria do Ecossistema) — reprova por incongruência criativo→destino tem poder de veto e é INDEPENDENTE da nota da rubrica; peça linda mas incongruente não passa.
**GATE-007**: GA-09 mede ESTRUTURA (a espinha de beats campeã existe?); GA-10 mede PERSUASÃO (a peça faz desejar/diferenciar/urgir/agir?). Passar num não implica passar no outro — são eixos ortogonais.

---

*Gate é onde o erro morre. Pula gate, erro roda com budget.*
