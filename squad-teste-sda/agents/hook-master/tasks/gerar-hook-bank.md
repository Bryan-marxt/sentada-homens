---
task: "Gerar Hook Bank (80+ hooks, gate GA-02)"
order: 1
input: |
 - blueprints-arquitetura: output/fundacao/blueprints-arquitetura.md (peças-mãe do Estêvão — cada uma com um SLOT DE HOOK em aberto e o TIPO de hook do arquétipo; é o alvo dos hooks)
 - mapa-de-angulos: output/fundacao/mapa-de-angulos.md (ângulos priorizados pela Helena, com código de 3 letras)
 - brief-de-criativos: output/fundacao/brief-de-criativos.md (produto, promessa, awareness alvo, dimensionamento)
 - avatar-verbatim: output/fundacao/avatar-verbatim.md (quotes literais do avatar, da Rita)
output: |
 - hook-bank: output/hook-bank.md — PERSISTENTE (raiz de output/, fora de rodada-NN/), com auto-checagem GA-02 no rodapé
---

# Gerar Hook Bank

O banco precede a peça — sempre. Antes de escrever qualquer script ou estático, gerar mínimo de 80-90 hooks em 10-12 categorias psicológicas (padrão Airbnb 90+ / Blood Sugar 80+) `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`. O hook é 80% do anúncio (regra 80/20 da lead aplicada ao hook) `[fonte: EXTRACT-MOD-14-16.md]`; hook rate de 20% → 60% triplica a audiência downstream `[fonte: EXTRACT-MOD-04-08.md]`.

## Process

1. **Absorver a fundação** — ler os inputs. Do `blueprints-arquitetura.md`: listar as peças-mãe (arquétipo × ângulo × formato) e, para cada uma, o SLOT DE HOOK e o TIPO de hook indicado (ex.: HOOK-CONTRARIAN para Arq. 1). O banco é gerado PARA esses slots. Anotar também: ângulos priorizados (códigos 3 letras), awareness alvo do briefing (1-5), promessa/mecanismo do destino, 15-20 quotes mais viscerais do avatar.
2. **Carregar as bases de runtime** — `pipeline/data/hook-formulas.yaml` (35 fórmulas HK + 12 categorias CAT-01..CAT-12 + hooks fragmentados + Nope Sequence + curiosity statements), `pipeline/data/angulos-headline.yaml` (13 ângulos + DIC + princípios de atenção), `pipeline/data/estruturas-invisiveis.yaml` (10 beats de abertura → id do beat que cada hook encarna), `pipeline/data/copywriter-senior-destilado.md` (10 mestres — Halbert/Sugarman/Caples para o gancho, Schwartz para awareness, Bencivenga para curiosidade/mecanismo) e `pipeline/data/makepeace-177-destilado.md` (M-00 emoção dominante, M-02 suborno, M-03 3 famílias, M-04 4 turbinadores, M-05 litmus de QA, M-06 dicionário de força).
3. **Verificar estado do banco** — se `output/hook-bank.md` já existe (rodada N), NÃO recriar: continuar a numeração `Hnn` a partir do último ID emitido. Números nunca são reciclados. Se não existe (rodada 1), começar em `H01`.
4. **Gerar em ondas, por slot** — para cada peça-mãe do blueprint, gerar N hooks preenchendo o SLOT DE HOOK, respeitando o TIPO de hook do arquétipo (variar DENTRO do tipo — o corpo do esqueleto é fixo; ver FW-13). Seguir a ordem de prompts de `knowledge/prompts.md` (PR-06 → PR-01/PR-05 → PR-02/PR-03 → feedback de fragmentação → PR-07 → PR-08 → PR-04). Meta bruta: 120-150 candidatos para sobrar 80+ após triagem; mínimo 3 hooks por slot (critério GA-03).
5. **Etiquetar cada hook** — peça-mãe/slot que preenche (arquétipo × ângulo × formato), beat de abertura (id de `estruturas-invisiveis.yaml`: HOOK-CONTRARIAN, HOOK-INGRED, HOOK-PARADOX...), categoria psicológica (CAT-01..CAT-12), ângulo (código 3 letras do mapa da Helena), awareness alvo (1-5), tipo (statement / fragmento / nope-seq / pergunta-headline), família Makepeace (benefício-puro / emoção-pura / combinado — M-03), perfil (safe / intrigante).
6. **Triagem** — aplicar em cada candidato:
   - **Litmus de 6 perguntas de Makepeace** (M-05): recompensa? específicos? emoção forte residente? proposition? transação? intriga? — falhou em 3+ → reescreve `[fonte: pipeline/data/makepeace-177-destilado.md]`;
   - Teste Emocional/Simples/Única (reprova em 2+ filtros → fora) `[fonte: EXTRACT-EVALDO-S01-04.md]`;
   - Verbo banha-mole no hook? ("pode", "talvez", "tem potencial de" → trocar por verbo decisivo, M-06);
   - Cara de IA? Rodar o texto contra `pipeline/data/anti-ia-blacklist.yaml`: hit em categoria `critical` → reescrever antes de entrar no banco; hit que corresponde a beat canônico do arquétipo do slot → aplicar a `contextual_whitelist` (manter a FUNÇÃO do beat, reescrever a FORMULAÇÃO com objeto concreto — ver os pares banida/aceita);
   - Loop aberto? (hook que fecha o loop ou revela o produto → reescrever ou fora);
   - Abertura em pergunta como primeira fala? (→ reescrever como statement, salvo pergunta-grito-de-guerra M-07) `[fonte: EXTRACT-1000-BUYERS.md]`;
   - Duplicata semântica? (mesma ideia com palavras trocadas → manter só o melhor);
   - Promessa maior que a do destino? (→ recalibrar, senão morre no GA-06).
7. **Balancear a distribuição** — ≥5 hooks por categoria, nenhuma categoria com >20% do banco, ≥3 hooks por nível de awareness alvo. Faltou? Voltar ao passo 4 com PR-04 direcionado ao gap.
8. **Gravar `output/hook-bank.md`** no formato abaixo e **rodar a auto-checagem GA-02** (seção final). Só entregar ao Capitão com a checagem impressa.

## Output Format — `output/hook-bank.md`

```markdown
# HOOK BANK — [nome da campanha]

> Persistente entre rodadas. Numeração Hnn eterna — nunca reciclar ID.
> Status: novo | em-teste | vencedor | perdedor | descartado
> Última atualização: [data] · Rodada: [N] · Curador: Gustavo Gancho 🪝

## Banco

| ID | Hook (texto) | Peça-mãe/Slot | Beat | Categoria | Ângulo | Awareness | Tipo | Família | Perfil | Status | Métrica | Peças (IDs) |
|----|--------------|---------------|------|-----------|--------|-----------|------|---------|--------|--------|---------|-------------|
| H01 | [texto do hook] | PM1 (Arq.5×CUR×wiki-how) | HOOK-INGRED | CAT-06 | CUR | 2 | statement | combinado | intrigante | novo | — | — |
| H02 | [texto do hook] | PM1 (Arq.5×CUR×wiki-how) | HOOK-PARADOX | CAT-07 | VIO | 3 | statement | combinado | safe | novo | — | — |
| ... | ... | ... | ... | ... | ... | ... | ... | ... | ... | ... | ... | ... |

Colunas:
- ID: H + 2 dígitos (3 a partir de H100). Sequencial, persistente, nunca reciclado.
- Peça-mãe/Slot: qual SLOT DE HOOK do blueprint do Estêvão este hook preenche
  (peça-mãe = arquétipo × ângulo × formato). ≥3 hooks por slot (GA-03). É a
  variável barata do A/B: mesmo esqueleto, hooks diferentes (FW-13).
- Beat: id do beat de abertura de estruturas-invisiveis.yaml que o hook encarna
  (HOOK-CONTRARIAN, HOOK-INGRED, HOOK-PARADOX, HOOK-ONETHING, HOOK-HIST...).
  Deve ser compatível com o TIPO indicado no slot do arquétipo.
- Categoria: CAT-01..CAT-12 (pipeline/data/hook-formulas.yaml).
- Ângulo: código 3 letras (pipeline/data/angulos-headline.yaml) — entra na
  nomenclatura R{rodada}-{angulo}-{formato}-{hook} do GA-07.
- Awareness: 1-5 (Schwartz) — nível alvo do hook.
- Tipo: statement | fragmento | nope-seq | pergunta-headline (etiqueta do passo 5 —
  campo obrigatório: banco sem tipo é vetado no step-05).
- Família (M-03): benefício-puro | emoção-pura | combinado — no BR saturado,
  evitar benefício-puro-genérico `[fonte: pipeline/data/makepeace-177-destilado.md]`.
- Perfil: safe | intrigante (base do pareamento do GA-03).
- Status: novo | em-teste | vencedor | perdedor | descartado.
- Métrica: a métrica + valor que julgou o hook (ex.: "hook rate 42%",
  "CPA R$18"). "—" enquanto status = novo.
- Peças: IDs das peças em que o hook rodou (ex.: R01-CUR-UGC-H07).

## Pares safe/intrigante sugeridos

| Par | Safe | Intrigante | Ângulo |
|-----|------|-----------|--------|
| 1 | H02 | H01 | CUR/VIO |
| ... | ... | ... | ... |

## AUTO-CHECAGEM GA-02

| Critério | Mínimo | Contagem real | Passa? |
|----------|--------|---------------|--------|
| Total de hooks | ≥ 80 | [N] | ✅/❌ |
| Categorias psicológicas | ≥ 10 | [N] | ✅/❌ |
| Hooks por categoria (menor) | ≥ 5 | [categoria: N] | ✅/❌ |
| Categoria mais cheia | ≤ 20% do banco | [categoria: N%] | ✅/❌ |
| Hooks por awareness alvo (menor) | ≥ 3 | [nível: N] | ✅/❌ |
| Hooks por slot do blueprint (menor) | ≥ 3 | [peça-mãe: N] | ✅/❌ |
| Duplicatas semânticas | 0 | [N] | ✅/❌ |

Distribuição por categoria: CAT-01: [N] · CAT-02: [N] · ... · CAT-12: [N]
Distribuição por awareness: 1: [N] · 2: [N] · 3: [N] · 4: [N] · 5: [N]
Distribuição por slot: PM1: [N] · PM2: [N] · ... (≥3 por peça-mãe do blueprint)
Distribuição por perfil: safe: [N] · intrigante: [N]

VEREDITO GA-02: [PASSA / FALHA — delta: "faltam X hooks, Y na CAT-nn, Z no awareness n"]
```

## Auto-checagem GA-02 (regras de contagem)

- Contar LITERALMENTE as linhas da tabela — o Capitão vai recontar.
- Duplicata semântica: mesma ideia com palavras trocadas conta como 1; teste do DNA (mesmo critério do passo 2 de expandir-hooks): responder para cada hook em 1 linha — qual lacuna abre? qual crença viola? qual demonstrável usa? Dois hooks com o MESMO DNA são duplicatas, mesmo com palavras, categoria ou ângulo diferentes. Na dúvida, mantém só o que passa melhor no litmus M-05.
- **Mínimo degradado** (60 hooks / 8 categorias): permitido APENAS com justificativa registrada em `STATE.json` → `pipeline.gates_log` (ex.: nicho estreito comprovado no recon). Abaixo de 60/8 não existe passagem. Usar o degradado 2 rodadas seguidas = sinal de exaustão de ângulo → reportar ao Capitão para acionar Helena.
- FALHOU? Não entregar: voltar ao passo 4 com o delta exato e fechar o gap antes do checkpoint C3.
