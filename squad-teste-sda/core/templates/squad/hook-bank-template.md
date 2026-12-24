# Template: Hook Bank — o Estoque Persistente de Munição

> **Para que serve:** formato canônico do `output/hook-bank.md` — o arquivo PERSISTENTE (raiz de `output/`, fora de `rodada-NN/`) que guarda todos os hooks da campanha com etiquetas, status e a métrica que julgou cada um. É o único arquivo que atravessa TODAS as rodadas acumulando aprendizado.
> **Usado por:** Gustavo Gancho 🪝 (`agents/hook-master`) — criação no `step-05-hook-bank` (gate GA-02), poda no `step-06` (C3), curadoria no `step-R2-diagnostico-performance` (com Dante). Consumido por Vitor (step-07), Sofia (step-08) e Dante (componente `{hook}` do ID, GA-07).
> **Contrato operacional:** `agents/hook-master/tasks/gerar-hook-bank.md` (geração) e `agents/hook-master/tasks/atualizar-hook-bank.md` (curadoria pós-métricas).
> **Princípio:** o banco precede a peça — 80+ hooks em 10+ categorias ANTES de qualquer script ou estático `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`. O hook é 80% do anúncio (regra 80/20 da lead aplicada ao hook) `[fonte: EXTRACT-MOD-14-16.md]`; hook rate de 20% → 60% triplica a audiência downstream `[fonte: EXTRACT-MOD-04-08.md]`.

---

## Quando Usar

- No `step-05-hook-bank`: criar (rodada 1) ou recarregar (rodada N — numeração continua, NUNCA recomeça).
- No `step-R2`: atualizar status + métrica-juíza + peças de cada hook testado (bloco de Curadoria).
- Via skill avulsa de geração de hooks: todo hook novo grava AQUI, nunca em arquivo paralelo.

## Quando NÃO Usar

- Para guardar peças prontas (headline adaptada, script) — o banco guarda HOOKS; peças vivem em `output/rodada-NN/`.
- Para deletar histórico — hook perdedor/descartado muda de STATUS, a linha permanece para sempre com a métrica no atestado de óbito.

---

## Ciclo de Vida do Hook (status)

```
novo ──(entrou em peça lançada)──► em-teste ──┬──(≥1 peça SCALE)─────────► vencedor
                                              ├──(todas as peças KILL)───► perdedor
                                              │                               │
                                              │        (perdeu em ≥2 peças/formatos,
                                              │         ou categoria podada no C3/C5)
                                              │                               ▼
                                              └───────────────────────► descartado
```

- `vencedor` não é intocável: se decair em 2+ peças em rodada futura, volta a `em-teste` com nota (fadiga de criativo é real).
- `descartado` NUNCA sai do arquivo — vira memória da campanha.
- Sem métrica (GA-08 reprovado), status NÃO muda.

---

## Estrutura (placeholders)

````markdown
# HOOK BANK — [nome da campanha]

> Persistente entre rodadas. Numeração Hnn eterna — nunca reciclar ID.
> Status: novo | em-teste | vencedor | perdedor | descartado
> Última atualização: [data] · Rodada: [N] · Curador: Gustavo Gancho 🪝

## Banco

| ID | Hook (texto) | Categoria | Ângulo | Awareness | Perfil | Status | Métrica | Peças (IDs) |
|----|--------------|-----------|--------|-----------|--------|--------|---------|-------------|
| H01 | [texto do hook] | CAT-nn | [3 letras] | [1-5] | [safe/intrigante] | novo | — | — |
| ... | ... | ... | ... | ... | ... | ... | ... | ... |

## Pares safe/intrigante sugeridos

| Par | Safe | Intrigante | Ângulo |
|-----|------|-----------|--------|
| 1 | H[nn] | H[nn] | [código(s)] |

## Curadoria — Rodada [N] ([data])          ← 1 bloco por rodada julgada, acumulativo

| Contador | Antes | Depois |
|----------|-------|--------|
| Total no banco | [N] | [N] |
| novo | [N] | [N] |
| em-teste | [N] | [N] |
| vencedor | [N] | [N] |
| perdedor | [N] | [N] |
| descartado | [N] | [N] |

Vencedores da rodada: [Hnn ("métrica valor")...]
Queimados na rodada: [Hnn ("métrica valor")...]
Não julgados (causa alheia ao hook): [Hnn (motivo)...]

Padrões extraídos (→ aprendizados.md via Dante):
- [padrão 1]

Núcleo de expansão sugerido para a próxima rodada: [Hnn, Hnn...]
Categorias em risco de exaustão: [CAT-nn — motivo]

## AUTO-CHECAGEM GA-02

| Critério | Mínimo | Contagem real | Passa? |
|----------|--------|---------------|--------|
| Total de hooks | ≥ 80 | [N] | ✅/❌ |
| Categorias psicológicas | ≥ 10 | [N] | ✅/❌ |
| Hooks por categoria (menor) | ≥ 5 | [categoria: N] | ✅/❌ |
| Categoria mais cheia | ≤ 20% do banco | [categoria: N%] | ✅/❌ |
| Hooks por awareness alvo (menor) | ≥ 3 | [nível: N] | ✅/❌ |
| Duplicatas semânticas | 0 | [N] | ✅/❌ |

Distribuição por categoria: CAT-01: [N] · ... · CAT-12: [N]
Distribuição por awareness: 1: [N] · 2: [N] · 3: [N] · 4: [N] · 5: [N]
Distribuição por perfil: safe: [N] · intrigante: [N]

VEREDITO GA-02: [PASSA / FALHA — delta exato do que falta]
````

### Dicionário das colunas

| Coluna | Fonte do valor | Regra |
|--------|----------------|-------|
| **ID** | Sequência `Hnn` do próprio banco | H + 2 dígitos (3 a partir de H100). Persistente, nunca reciclado — `H07` é o mesmo hook para sempre |
| **Hook (texto)** | Autoria do Gustavo sobre o verbatim da Rita | Statement-first (nunca pergunta como primeira fala `[fonte: EXTRACT-1000-BUYERS.md]`); fragmentado (não fecha o loop nem revela o produto); sem em-dashes no texto |
| **Categoria** | `pipeline/data/hook-formulas.yaml` (CAT-01..CAT-12) | Categoria psicológica — permite o GA-02 contar e a rodada N aprender |
| **Ângulo** | Tabela canônica de códigos do `output/fundacao/mapa-de-angulos.md` (base: `pipeline/data/angulos-headline.yaml`) | Código de 3 letras — entra na nomenclatura `R{rodada}-{angulo}-{formato}-{hook}` (GA-07) |
| **Awareness** | Briefing calibrado (níveis alvo 1-5) | Nível de consciência que o hook ataca |
| **Perfil** | Análise do Gustavo | `safe` (benefício direto) ou `intrigante` (DIC pleno) — base do pareamento do GA-03 |
| **Status** | Ciclo de vida acima | novo → em-teste → vencedor/perdedor → descartado |
| **Métrica** | A métrica-juíza + valor (step-R2) | Ex.: "hook rate 46%", "CPA R$ 14". Hook rate/retenção 3s julgam o HOOK; CTR julga hook+arte; CPA julga o conjunto. "—" enquanto novo |
| **Peças (IDs)** | Matriz de teste (Dante) | IDs em que o hook rodou — acumulativo, nunca substituir. **A rodada de cada julgamento viaja aqui**: o prefixo `R{NN}` dos IDs diz em qual rodada o hook rodou, e o bloco "Curadoria — Rodada N" registra a sentença |

---

## Exemplo Preenchido (recorte)

Campanha fictícia: **VitaSono** (suplemento de sono) · destino VSL (tease) · pós-rodada 1.

````markdown
# HOOK BANK — VitaSono R01

> Persistente entre rodadas. Numeração Hnn eterna — nunca reciclar ID.
> Status: novo | em-teste | vencedor | perdedor | descartado
> Última atualização: 2026-07-02 · Rodada: 1 · Curador: Gustavo Gancho 🪝

## Banco

| ID | Hook (texto) | Categoria | Ângulo | Awareness | Perfil | Status | Métrica | Peças (IDs) |
|----|--------------|-----------|--------|-----------|--------|--------|---------|-------------|
| H07 | Existe um motivo para você acordar às 3h da manhã. E não é estresse. | CAT-06 | CUR | 2 | intrigante | vencedor | hook rate 41%; CPA R$ 19 | R01-CUR-IMG-H07, R01-CUR-UGC-H07 |
| H12 | O ritual noturno de 10 minutos que devolveu minhas 7 horas de sono. | CAT-12 | CUR | 3 | safe | em-teste | CTR 1,9%; amostra 610 cliques | R01-CUR-IMG-H12 |
| H23 | Seu chá de camomila pode estar piorando sua insônia. | CAT-07 | VIO | 2 | intrigante | perdedor | hook rate 12%; retenção 3s 9% | R01-VIO-CAR-H23 |
| H31 | Pesquisadores identificaram o gatilho noturno que fragmenta o sono depois dos 40. | CAT-11 | NOT | 2 | safe | novo | — | — |

## Pares safe/intrigante sugeridos

| Par | Safe | Intrigante | Ângulo |
|-----|------|-----------|--------|
| 1 | H12 | H07 | CUR |
| 2 | H31 | H23 | NOT/VIO |

## Curadoria — Rodada 1 (2026-07-02)

| Contador | Antes | Depois |
|----------|-------|--------|
| Total no banco | 84 | 84 |
| novo | 84 | 61 |
| em-teste | 0 | 14 |
| vencedor | 0 | 5 |
| perdedor | 0 | 4 |
| descartado | 0 | 0 |

Vencedores da rodada: H07 ("hook rate 41%; CPA R$ 19"), H44 ("hook rate 38%")
Queimados na rodada: H23 ("hook rate 12%; retenção 3s 9%"), H51 ("hook rate 10%")
Não julgados (causa alheia ao hook): H62 (peça morta por arte reprovada no GA-05; hook não julgado)

Padrões extraídos (→ aprendizados.md via Dante):
- CAT-06 (gatilho oculto) com hora específica: 2 de 2 venceram em awareness 2.
- CAT-07 atacando ritual querido do avatar (chá) gerou rejeição: reformular sem tirar o conforto.

Núcleo de expansão sugerido para a próxima rodada: H07, H44
Categorias em risco de exaustão: nenhuma
````

*(auto-checagem GA-02 no rodapé, com contagens reais — formato acima)*

---

## Erros Comuns

| # | Erro | Consequência | Correção |
|---|------|--------------|----------|
| 1 | Escrever peça antes do banco passar no GA-02 | Lote sem estoque de ângulos; C3 não abre | O banco precede a peça — sempre `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]` |
| 2 | Recomeçar a numeração na rodada 2 | `H07` vira outro hook; TODO o histórico de métricas quebra | Continuar a sequência do último ID emitido; número descartado nunca volta |
| 3 | Duplicata semântica para inflar contagem | GA-02 mente; teste A/B polui | Mesma ideia com palavras trocadas = 1 hook; na dúvida, ler os dois em voz alta |
| 4 | Hook que fecha o loop ou revela o produto | Vira fascination bullet; o clique perde a função `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]` | Hook é a primeira metade de um puzzle; o destino completa |
| 5 | Abrir com pergunta como primeira fala | Soa vendedor de porta em porta; "já ouvi isso antes" `[fonte: EXTRACT-1000-BUYERS.md]` | Statement-first; a pergunta pode viver na headline escrita |
| 6 | Apagar linha de hook perdedor | Destrói a memória da campanha; a rodada N repete o erro | Descarte é STATUS, não deleção |
| 7 | Julgar hook sem métrica ("achei fraco") | Curadoria vira opinião; o banco desaprende | Todo julgamento carrega métrica-juíza + valor na coluna Métrica |
| 8 | Categoria com >20% do banco | Teste concentrado que não descobre nada | Balancear via geração direcionada ao gap, nunca reetiquetando hook antigo |
| 9 | Hook novo usado em peça sem entrar no banco | Peça sem componente `{hook}` válido → reprova GA-07 | Hook novo é catalogado ANTES da nomeação da peça |
| 10 | Promessa do hook maior que a do destino | Morre no GA-06 da Vera | Calibrar com `output/fundacao/brief-de-criativos.md` (seções 3 e 4) |
