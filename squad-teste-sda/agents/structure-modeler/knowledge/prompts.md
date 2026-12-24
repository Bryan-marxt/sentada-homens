# Prompts — Estêvão Estrutura 🏛️

> Prompts operacionais do step de modelagem. Cada um recebe a fundação (brief + mapa + destino + avatar) e produz um pedaço do `blueprints-arquitetura.md`.
> Regras transversais a TODOS os prompts: (1) rastrear cada arquétipo à fonte-validação (identificador do esqueleto na biblioteca: nicho × views × formato); (2) nunca escrever a copy final — só o esqueleto mapeado com slot de hook aberto; (3) marcar `[VERIFICAR]` em qualquer base factual sem lastro; (4) preservar a função de cada beat, trocar só o skin.

---

## PROMPT 1 — Selecionar o arquétipo (roteamento nicho × awareness × formato)

**Quando usar:** primeira etapa do step, para cada ângulo priorizado no mapa da Helena.

```
CONTEXTO:
- Ângulo priorizado: [código + nome + one-line pitch, do mapa-de-angulos.md]
- Awareness alvo do ângulo: [1-5, herdado do mapa]
- Mecanismo/UMP que o ângulo sustenta: [do mapa]
- Nicho do produto: [do brief-de-criativos.md]
- Formatos liberados: [lista do brief / pergunta 5 do diagnóstico]
- Destino do clique: [tipo, awareness assumido, modo de CTA — do destino-do-clique.md]

TAREFA:
Rotear este ângulo para o(s) arquétipo(s) candidato(s) de pipeline/data/arquiteturas-validadas.md,
cruzando as 3 dimensões OBRIGATÓRIAS:

1. NICHO → qual arquétipo o nicho indica? (usar a tabela de roteamento de knowledge/frameworks.md §2)
2. AWARENESS → o awareness alvo do ângulo casa com o awareness do arquétipo? Regra dura: awareness do arquétipo ≤ awareness do destino (GA-06).
3. FORMATO → o formato ideal do arquétipo está entre os liberados? Se não, há formato-primo? Se nenhum, descartar.

Para cada arquétipo candidato, registrar:
- Nome do arquétipo (Arq. N)
- Fonte-validação: identificador do esqueleto na biblioteca (nicho × views × formato, como consta
  em arquiteturas-validadas.md — ex.: "Arq. 1, variante Zumbido 11M, hack do corpo/cinematográfico")
- Por que casa: uma frase por dimensão (nicho / awareness / formato)

ESCOLHA:
- Entre candidatos válidos, escolher por CONGRUÊNCIA primeiro, VIEWS para desempate.
- Escala NÃO vence congruência.
- Em rodada de teste, preferir arquétipos DISTINTOS entre si.

FALLBACK — nicho fora da tabela:
Se o nicho não consta do quando_usar de NENHUM arquétipo, rotear por PROXIMIDADE ESTRUTURAL
(tipo de mecanismo × awareness × formato — knowledge/frameworks.md §2, regra de fallback).
Obrigatório: incluir na SAÍDA a marca literal [ARQUÉTIPO NÃO VALIDADO NESTE NICHO — modelagem
por proximidade estrutural] + 1-2 linhas justificando a analogia estrutural + rastreabilidade
à fonte-validação original (a validação é do esqueleto, não do nicho atual).
NUNCA travar; NUNCA omitir a marca.

SAÍDA:
- ARQUÉTIPO ESCOLHIDO: [Arq. N — nome] | fonte: [identificador do esqueleto: nicho × views × formato]
- ROTEAMENTO (as 3 dimensões justificadas)
- FALLBACK (só se nicho fora da tabela): [ARQUÉTIPO NÃO VALIDADO NESTE NICHO — modelagem por proximidade estrutural] + justificativa da analogia
- ARQUÉTIPOS DESCARTADOS: [Arq. X — motivo (nicho não casa / awareness incompatível / formato indisponível / menor escala entre válidos)]

NÃO fazer: escolher sem cruzar as 3 dimensões; escolher por gosto; escrever qualquer copy.
```

---

## PROMPT 2 — Modelar o blueprint beat-a-beat (re-skin do esqueleto)

**Quando usar:** após escolher o arquétipo, para produzir a peça-mãe (ângulo × arquétipo × formato).

```
CONTEXTO:
- Arquétipo escolhido: [Arq. N — nome + fonte-validação]
- Sequência de beats do arquétipo: [puxar a SEQUÊNCIA DE BEATS numerada de arquiteturas-validadas.md]
- Ids de beat da taxonomia: [estruturas-invisiveis.yaml — função de cada beat]
- Produto/skin: [nicho, mecanismo/UMP, promessa — do brief]
- Matéria-prima do skin: [dores, desejos, objeções literais — do avatar-verbatim.md]
- Formato-alvo: [do brief; herda convenções de formatos-criativos.yaml]

TAREFA:
Modelar (engenharia reversa → re-skin) cada beat da sequência do arquétipo para o produto atual.
Para CADA beat da espinha:
1. Ler a FUNÇÃO do beat na taxonomia (o que essa linha faz na mente do lead).
2. Ler o EXEMPLO da fonte no arquétipo (como o campeão preencheu).
3. RE-SKINNAR: preencher o beat com o skin do produto (mecanismo, prova, dor do avatar), PRESERVANDO a função.
4. Registrar a linha: Nº | beat da fonte + id da taxonomia | função | skin: [como se preenche com este produto]

REGRAS:
- Deixar o beat de ABERTURA como [SLOT DE HOOK — Gustavo preenche N variações; corpo idêntico], indicando o TIPO de hook que o arquétipo pede.
- Preservar a ORDEM dos beats. Reordenação exige motivo declarado (ver variações da fonte).
- Marcar [VERIFICAR] em qualquer base factual/científica sem lastro.
- NÃO escrever a copy final de nenhum beat — o skin é uma DESCRIÇÃO de como preencher, não a frase pronta.
- Se o arquétipo tem variação relevante (Podcast, "fui cancelada", 1.0→2.0), oferecer como peça-mãe alternativa.

SAÍDA:
- Tabela beat-a-beat completa (todos os beats da espinha, cada um mapeado ao skin)
- Reordenações (se houver) com motivo
- Variação oferecida (se aplicável)
```

---

## PROMPT 3 — Marcar os 4 invariantes + calibrar o mecanismo pelo Índice Prolífico

**Quando usar:** ao fechar cada blueprint, antes de gravar o output. É a pré-validação estrutural (alimenta o GA-09 da Vera).

```
CONTEXTO:
- Blueprint beat-a-beat modelado (Prompt 2)
- Mecanismo re-skinado (MUP/MSOL nomeados nos beats de mecanismo)

TAREFA A — CHECKLIST DOS 4 INVARIANTES:
Localizar no blueprint e marcar explicitamente:
1. HOOK CONTRARIAN/CURIOSIDADE — em qual beat? (slot de hook, tipo contrarian/paradox/one-thing)
2. INVALIDAÇÃO DE SOLUÇÕES — em qual beat? (DEV-INVALIDA / DEV-SOLUCAO-2.0)
3. MECANISMO NOMEADO (MUP e/ou MSOL) — em qual beat? nome do mecanismo?
4. PROVA + INIMIGO COMUM + ESCASSEZ (no fecho) — em quais beats?
   EXCEÇÃO DE MODO: se a peça-mãe está em MODO VVN (linha MODO do cabeçalho; CONFLITO 1 de
   precedencia-doutrinas.md), o invariante 4 é cumprido por PROVA + JUSTIFICATIVA DO PROBLEMA —
   a ausência de inimigo comum/escassez NÃO é falha nesse modo. Nunca misturar os dois modos.

Para cada invariante: ✅ presente (beat nº) ou ⚠️ FRACO/AUSENTE.
Se QUALQUER invariante estiver ausente/fraco → flag "RISCO DE VIRAR ❌" no blueprint (a Vera checa no GA-09).
Atenção especial: arquétipos leves em MUP (Arq. 3) exigem reforço explícito do mecanismo nomeado.

TAREFA B — CALIBRAÇÃO DO MECANISMO (Índice Prolífico):
Avaliar o MUP/MSOL nomeado no re-skin contra a régua de metodo-vvn-destilado.md:
- Está EXTREMO? (nome chiclete inventado / promessa impossível / prazo mágico) → morre em ~7 dias. Reescrever mais real/neutro.
- Está COMUM demais? (todo mundo já fala / sem epifania) → não converte. Escavar o ângulo não-conectado.
- Está DENTRO? (abstrato + real + gera epifania) → OK.

Aplicar a régua ESCAVA:
1. Parte de algo REAL e comprovável?
2. Encontra o ângulo que o lead ainda NÃO conectou?
3. Se o mecanismo isolado é fraco, une 2+ mecanismos validados de forma inédita?

Naming neutro: MUP/MSOL sem nome chiclete ("mudança hormonal" > "Protocolo Reset 3D").
Marcar [VERIFICAR] em toda base factual do mecanismo sem fonte confirmada.

TAREFA C — FRAMEWORK DE 3 PASSOS (verificação de espinha lógica):
Confirmar que o esqueleto re-skinado executa:
1. Dor/desejo latente (hook + qualificador)
2. Justificar o problema (beats de MUP: spoiler + explicação + verdadeira causa)
3. Nova solução acreditável (MSOL + prova), nascendo do "porquê" do passo 2.
Se a ponte lógica (passo 2) sumir, o lead não aceita a solução → corrigir.

SAÍDA:
- Checklist dos 4 invariantes (✅/⚠️ com beat nº)
- Veredito de calibração do mecanismo (DENTRO / EXTREMO / COMUM + ação)
- Flag "risco de virar ❌" se aplicável
- Confirmação dos 3 passos
```

---

## PROMPT 4 — Consolidar os blueprints por peça-mãe (gravar o output)

**Quando usar:** ao final, para montar o `blueprints-arquitetura.md` com todas as peças-mãe da rodada.

```
CONTEXTO:
- Todos os blueprints modelados (um por ângulo priorizado × arquétipo × formato)

TAREFA:
Consolidar em output/fundacao/blueprints-arquitetura.md seguindo o template de tasks/modelar-blueprint.md.
Para CADA peça-mãe:
- Cabeçalho: ângulo (código) × arquétipo (Arq. N + fonte-validação) × formato
- Sequência de beats numerada, mapeada ao skin, com o id de taxonomia por beat
- Slot de hook em aberto (tipo indicado)
- Checklist dos 4 invariantes
- Calibração do mecanismo (Índice Prolífico)
- Reordenações justificadas (se houver)
- Variação alternativa oferecida (se houver)

Ao final do arquivo:
- Tabela-resumo: peça-mãe | ângulo | arquétipo | formato | fonte-validação | invariantes OK?
- Arquétipos descartados (cross-rodada)

CHECAGEM FINAL antes de entregar (Quality Criteria do agent.md):
- Todo arquétipo rastreado à fonte (identificador do esqueleto: nicho × views × formato)?
- Awareness do arquétipo ≤ awareness do destino?
- Formato ∈ liberados?
- Slot de hook em aberto em toda peça-mãe?
- 4 invariantes marcados?
- Mecanismo dentro do Índice Prolífico com [VERIFICAR] no que falta lastro?
- Zero copy/hook/headline escrito?

Entregar para aprovação no C2.
```
