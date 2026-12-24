---
task: "Atualizar Hook Bank (curadoria pós-métricas, rodada N)"
order: 3
input: |
 - metricas-importadas: output/rodada-NN/metricas-importadas.md (métricas parseadas pelo Dante no step-R1, com IDs de peça)
 - diagnostico: output/rodada-NN/diagnostico-performance.md (verdicts KILL/SCALE/ITERATE por peça, do Dante no step-R2)
 - matriz-de-teste: output/rodada-NN/matriz-de-teste.md (mapa peça → hook → ângulo → formato)
 - hook-bank: output/hook-bank.md (banco atual)
output: |
 - hook-bank: output/hook-bank.md atualizado — status + métrica + peças de cada hook testado
---

# Atualizar Hook Bank

Curadoria pós-métricas: executa no step-R2, junto com o diagnóstico do Dante. O ID `R{rodada}-{angulo}-{formato}-{hook}` é o fio que liga produção → lançamento → métrica → aprendizado — sem esta task, "o hook-bank nunca aprende qual hook venceu" (`pipeline/protocols/nomenclatura.md`). A métrica julga; o Gustavo registra a sentença.

## Process

1. **Mapear peça → hook** — de cada linha de `metricas-importadas.md`, extrair o componente `{hook}` do ID da peça (ex.: `R01-CUR-UGC-H07` → `H07`). Um hook pode ter rodado em várias peças/formatos — agregar.
2. **Aplicar o verdict do Dante a cada hook testado**:

   | Situação nas peças do hook | Novo status | Registro na coluna Métrica |
   |----------------------------|-------------|----------------------------|
   | ≥1 peça SCALE | `vencedor` | Métrica decisiva + valor (ex.: "hook rate 46%; CPA R$14") |
   | Só ITERATE (nenhum SCALE, nenhum KILL dominante) | `em-teste` | Melhor métrica até agora + o que falta provar |
   | Todas as peças KILL por K1/K3 (amostra válida) | `perdedor` | Métrica que matou + valor (ex.: "hook rate 11%; 3s view 8%") |
   | Peças mortas por K2 (kill do CORPO) | `em-teste` | Nota: "corpo morto; hook pode servir a outro corpo" (`leitura-de-metricas.md`, K2) |
   | KILL por causa alheia ao hook (arte, compliance, destino) | mantém status anterior | Nota: "peça morta por [causa]; hook não julgado" |

   Regra de atribuição: hook rate / retenção 3s julgam o HOOK; CTR julga hook+arte; CPA julga o conjunto. Queda acentuada de watch time nos primeiros segundos = hook ruim `[fonte: EXTRACT-MOD-09-13.md]`. Na dúvida entre hook e arte, alinhar leitura com o Dante antes de sentenciar.
3. **Preencher a coluna Peças** — anexar os IDs de todas as peças em que o hook rodou nesta rodada (histórico acumulativo, não substituir).
4. **Decidir descartes** — promover `perdedor` → `descartado` quando: (a) perdeu em ≥2 peças/formatos diferentes, OU (b) sua categoria inteira foi podada pelo comandante. Descartado NUNCA sai do arquivo — vira memória: linha permanece com métrica e motivo.
5. **Extrair padrões para o log persistente** — 2-4 linhas de aprendizado agregado por categoria/ângulo/awareness (ex.: "CAT-06 + número específico: 3 de 4 venceram em awareness 2; CAT-10 morreu inteira no frio"). Entregar ao Dante para o append em `output/aprendizados.md` (o arquivo é dele; o insight de hook é do Gustavo).
6. **Atualizar o cabeçalho e o resumo do banco** — data, rodada, contadores de status. Verificar consistência com `STATE.json` → `hook_bank{total,testados,vencedores,descartados}` (quem grava o STATE é o Capitão; o Gustavo reporta os números).
7. **Preparar o terreno da próxima rodada** — marcar no registro de curadoria quais vencedores são núcleo de expansão e quais categorias chegam podadas ao C5.

## Output Format

Mesma tabela de `output/hook-bank.md`, com o bloco de curadoria adicionado antes da auto-checagem:

```markdown
## Curadoria — Rodada [N] ([data])

| Contador | Antes | Depois |
|----------|-------|--------|
| Total no banco | [N] | [N] |
| novo | [N] | [N] |
| em-teste | [N] | [N] |
| vencedor | [N] | [N] |
| perdedor | [N] | [N] |
| descartado | [N] | [N] |

Vencedores da rodada: [H07 ("hook rate 46%"), H23 ("CPA R$14")...]
Queimados na rodada: [H12 ("hook rate 11%"), H31 ("3s view 8%")...]
Não julgados (causa alheia ao hook): [H44 (arte reprovada)...]

Padrões extraídos (→ aprendizados.md via Dante):
- [padrão 1]
- [padrão 2]

Núcleo de expansão sugerido para a próxima rodada: [H07, H23...]
Categorias em risco de exaustão: [CAT-nn — motivo]
```

## Regras absolutas

- NUNCA julgar hook sem métrica: sem dado (GA-08 reprovado), status não muda.
- NUNCA apagar linha do banco — descarte é status, não deleção. Histórico é o ativo mais caro da campanha.
- NUNCA reciclar ID de hook descartado — a sequência `Hnn` só cresce.
- Todo julgamento carrega a métrica E o valor na coluna Métrica — "perdeu" sem número não é curadoria, é opinião.
- Hook `vencedor` não é intocável: se em rodada futura perder em 2+ peças, volta a `em-teste` com nota explicando o contexto (fadiga de criativo é real — registrar quando a métrica decair).
