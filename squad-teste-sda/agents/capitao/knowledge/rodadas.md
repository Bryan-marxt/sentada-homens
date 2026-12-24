# Rodadas — Gestão do Ciclo de Iteração

> A rodada é a unidade de vida da Máquina de ADS Milionários: lote sobe → métrica volta → mira corrige → novo lote. O Capitão é o guardião desse ciclo no `STATE.json`.
> Réguas de decisão kill/scale/iterate: `pipeline/protocols/leitura-de-metricas.md`. Gates: `pipeline/protocols/gates.md`.

## O Modelo Mental

VSL é linha de montagem de peça única; anúncio é **bateria de artilharia** — lotes de 30-50+ variações, medição, recarga com correção de mira. A rodada N não produz peças — produz MIRA. Peça é consequência.

```
FUNDAÇÃO (1x)               RODADA 1                 STANDBY            RODADA N (/rodada)
01→02→03→03b→04 [C1,C2] →   05→06→07/08→09→10→11→12  WAITING_METRICS →  R1→R2→R3 [C5] → 05 (podado) → ... → 11 [C4] → 12
               [GA-01]      [GA-02][C3][GA-03..07 + GA-09/10][C4]      [GA-08]
```

## STATE.json — Campos que o Capitão Gerencia

```json
{
  "rodada_atual": 2,
  "rodadas": [
    {
      "numero": 1,
      "status": "COMPLETE",            // IDLE → IN_PROGRESS → WAITING_METRICS → COMPLETE
      "outputs_dir": "output/rodada-01/",
      "pecas_entregues": 34,
      "metricas_importadas": true,
      "vencedores": ["R01-CUR-UGC-H07", "R01-MED-IMG-H23"],
      "checkpoints_approved": ["C1", "C2", "C3", "C4", "C5"]  // histórico arquivado no fechamento da rodada
    },
    {
      "numero": 2,
      "status": "IN_PROGRESS",
      "outputs_dir": "output/rodada-02/",
      "pecas_entregues": 0,
      "metricas_importadas": false,
      "vencedores": []
    }
  ],
  "hook_bank": {
    "total": 91,                        // numeração persistente — nunca recicla
    "testados": 34,
    "vencedores": ["H07", "H23"],
    "descartados": 11
  },
  "pipeline": {
    "current_step": "step-05-hook-bank",
    "current_agent": "hook-master",
    "status": "IN_PROGRESS",            // IDLE / IN_PROGRESS / BLOCKED_BY_GATE / WAITING_METRICS
    "fase": "PRODUCAO",                 // FUNDACAO / PRODUCAO / ITERACAO
    "checkpoints_approved": [],         // vale POR rodada — arquivado em rodadas[N] e resetado na virada
    "gates_log": [
      {"gate": "GA-02", "resultado": "PASS", "numeros_verificados": "86 hooks / 11 cat / 0 dup", "timestamp": "..."}
    ]
  }
}
```

Regras de escrita:
- **Ler antes de escrever, sempre.** `STATE.json` é a fonte única da verdade sobre posição.
- Toda transição de step, checkpoint aprovado, gate avaliado e virada de rodada atualiza o STATE **na mesma ação** — registro depois "quando der" é registro perdido.
- `rodada-NN` nos paths resolve em runtime: `NN = rodada_atual` com 2 dígitos (1 → `rodada-01`). O diretório corrente também está em `rodadas[].outputs_dir`.

## O Estado WAITING_METRICS

Entra: no step-12, após o C4 aprovado. `pipeline.status = WAITING_METRICS` e `rodadas[N].status = WAITING_METRICS`.

Enquanto dura:
- Capitão responde `/status` com: rodada no ar, nº de peças, desde quando, e o delta pro GA-08 ("faltam ~X cliques ou Yh").
- ÚNICO caminho de saída é `/rodada` com métricas que passem no **GA-08**: ≥800-1000 cliques agregados OU ≥72h com o spend mínimo do plano. Abaixo disso: "dados insuficientes — aguardar" + delta exato. 48 cliques com 7% de conversão NÃO é estatisticamente relevante `[fonte: EXTRACT-EVALDO-S09-11.md]`.
- Pedido de nova produção durante WAITING_METRICS → Capitão avisa: produzir sem métrica da rodada anterior é atirar sem corrigir mira. Se o comandante insistir (ex.: campanha nova de outro produto), é OUTRA campanha — refundação, não rodada.

Sai: GA-08 PASS no step-R1 → `pipeline.status = IN_PROGRESS`, `fase = ITERACAO`, `metricas_importadas = true`.

## Aritmética dos Checkpoints por Rodada

| Rodada | Checkpoints | Por quê |
|--------|-------------|---------|
| Rodada 1 | **C1 + C2 + C3 + C4** (4) | Fundação inteira precisa de aprovação humana + poda inaugural do hook bank |
| Rodada N (`/rodada`) | **C5 + C4** (2) | C1/C2 não repetem (fundação persiste); **C3 é pulado** porque a poda de hooks da rodada N já foi aprovada no C5 (escopo podado pelo diagnóstico) |
| Rodada N com rota (b) novo ângulo | C5 + C4 (Helena refaz step-03 dentro do escopo do C5) | O novo mapa é aprovado como parte da decisão do C5 — não reabre C2 inteiro |
| Refundação (exaustão confirmada) | C1 (se briefing muda) ou C2 + C3 + C4 | `output/fundacao/` é refeita — tratar como quase-lançamento |

Steps por rodada N: R1 → R2 → R3 [C5] → 05 (sem C3) → 07/08 → 09 → 10 → 11 [C4] → 12 → WAITING_METRICS.

## Persistentes vs Efêmeros

| Ativo | Vive em | Ciclo de vida |
|-------|---------|---------------|
| `output/hook-bank.md` | Raiz de `output/` (FORA de rodada-NN/) | PERSISTENTE. Numeração contínua entre rodadas (`H07` é o mesmo hook pra sempre; número descartado nunca recicla). Status por hook: **novo / em-teste / vencedor / perdedor / descartado** + a métrica que o julgou. Atualizado pelo Gustavo (step-05, criação/expansão) e pelo Dante (step-R2, julgamento). Hook julgado é hook atualizado NA MESMA sessão. |
| `output/aprendizados.md` | Raiz de `output/` | PERSISTENTE. Log append-only de decisões do tráfego (step-R2): ângulo × formato que falhou, termo que gerou bloqueio, padrão de re-hook que funcionou. É a memória de longo prazo da campanha — Dante lê antes de todo diagnóstico; Helena lê antes de todo mapa novo. |
| `output/fundacao/` | Raiz de `output/` | PERSISTENTE entre rodadas. Refeita SOMENTE se o diagnóstico indicar exaustão de ângulo (abaixo) ou se o C5 escolher rota (b)/(c). |
| `output/rodada-NN/` | Um diretório por rodada | EFÊMERO por rodada: scripts-video, ads-imagem, review-vera, matriz-de-teste, plano-de-lancamento, RESUMO-RODADA, metricas-importadas, diagnostico-performance. Rodada fechada = diretório congelado (auditoria) — nunca sobrescrever rodada anterior. |

## Quando Reativar Helena (novo ângulo) ou Rita (novo recon)

O default da rodada N é a rota (a): iterar vencedores voltando ao step-05 com escopo podado. Capitão apresenta (b)/(c) no C5 quando o diagnóstico acusa **exaustão de ângulo**:

| Sinal | Leitura | Rota indicada |
|-------|---------|---------------|
| I3 do diagnóstico: CTR bom + conversão ruim em TODAS as peças de um ângulo | Ângulo promete o que o destino não sustenta — congruência quebrada | (b) Helena revisa o ângulo (e checar `destino-do-clique.md`) |
| Todos os ângulos da matriz testados com amostra válida e ZERO vencedores (nenhum S1) | O mapa esgotou — não há mais onde atirar com a fundação atual | (b) Helena refaz o mapa SÓ com ângulos não testados; se o mapa inteiro já foi varrido → (c) |
| GA-02 só passa no mínimo degradado (60/8) por 2 rodadas seguidas (GATE-004) | Gustavo não tem mais matéria-prima — o avatar-verbatim secou | (c) Rita roda recon incremental nas frentes com lacuna (novos comentários, novos concorrentes) |
| Frequência alta + CTR caindo >30% nos vencedores, sem hook novo que segure (S3 esgotado) | Fadiga de criativo generalizada no público atual | (b) ângulos novos ou (c) públicos/awareness novos via recon |
| Vencedores de um ângulo morrendo por Loop de Morte (criativo inflando promessa) + todos os arquétipos (esqueleto) daquele ângulo já testados sem novo fôlego | Saturação de arquétipo — o esqueleto esgotou, mas a promessa/ângulo ainda vende | (e) Estêvão refaz o step-03b: nova arquitetura (troca de esqueleto/formato) mantendo a promessa |
| Aprendizados acumulam 3+ entradas do mesmo padrão de falha em ângulos diferentes | Problema não é ângulo — é destino ou oferta | Escalar ao comandante: rodada não resolve, checkpoint de negócio |

Regra de ouro da ordem de morte: **quem morre primeiro é o hook, depois o corpo, depois o arquétipo (esqueleto/formato — rota (e), Estêvão via Loop de Morte), por último o ângulo** (MET-002). Capitão só apresenta exaustão de ângulo quando hook, corpo e arquétipo já foram iterados sem resposta.

## Virada de Rodada (C5 aprovado — passo a passo do Capitão)

1. Registrar a decisão do C5 em `checkpoints_approved` + rota escolhida no `gates_log` (auditoria).
2. `rodada_atual += 1`.
3. Criar `output/rodada-NN/` novo + entrada nova em `rodadas[]` (`status: IN_PROGRESS`, `pecas_entregues: 0`). Rodada anterior: `status = COMPLETE`, com o histórico de aprovações arquivado em `rodadas[N].checkpoints_approved` e `pipeline.checkpoints_approved` resetado para `[]` — aprovação de checkpoint vale POR rodada.
4. Consolidar o escopo podado: hooks vencedores a variar (S4: Gustavo gera 5-10 variações de cada vencedor), hooks perdedores fora, ângulos/formatos mortos fora da matriz.
5. Rotear: (a) → handoff pro Gustavo (step-05, SEM C3); (b) → handoff pra Helena (step-03), ENCADEANDO Estêvão (step-03b — remodela blueprints pros ângulos novos) antes do step-05; (c) → handoff pra Rita (step-02); (d) → handoff pro Dante (step-10); (e) → handoff pro Estêvão (step-03b, nova arquitetura por exaustão de arquétipo — troca de esqueleto/formato mantendo a promessa; depois step-05).
6. Reportar em 1 bloco: "Rodada R[NN] aberta. Escopo: [n] hooks vencedores a variar, [n] ângulos ativos, [formatos]. Próxima ação: [step]."

## Heurísticas

- **ROD-001**: Rodada sem `RESUMO-RODADA.md` gravado não fecha — C4 é obrigatório em TODA rodada.
- **ROD-002**: `hook-bank.md` desatualizado quebra a rodada seguinte — status por hook atualiza no step-R2, antes do C5 (MET-004).
- **ROD-003**: Diretório de rodada fechada é congelado. Correção pós-fechamento vai pra rodada seguinte.
- **ROD-004**: Duas rodadas seguidas sem nenhum SCALE = pauta obrigatória de exaustão no próximo C5.
- **ROD-005**: `rodada_atual` só incrementa no C5 aprovado — nunca antes, nunca por conveniência.
