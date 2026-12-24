---
execution: inline
agent: capitao
checkpoint: C2
inputFile:
  - output/fundacao/recon-criativos.md
  - output/fundacao/avatar-verbatim.md
  - output/fundacao/destino-do-clique.md
  - output/fundacao/mapa-de-angulos.md
  - output/fundacao/blueprints-arquitetura.md
  - output/fundacao/brief-de-criativos.md
outputFile: STATE.json         # pipeline.checkpoints_approved += C2
---

# Step 04: Aprovar Estratégia [C2] — Research + Ângulos + Arquiteturas + Matriz JUNTOS

O Capitão apresenta a fundação COMPLETA para aprovação em bloco: recon da Rita, mapa de ângulos da Helena, arquiteturas modeladas pelo Estêvão e matriz dimensionada. As 4 camadas são aprovadas JUNTAS — ângulos, arquiteturas e matriz travam a rodada; mudar depois custa lote. Aprovado o C2, o Gustavo inicia o hook bank (step-05) e a fundação não é mais tocada até sinal de exaustão de ângulo.

> Aprovação do CONJUNTO: recon + ângulos + arquiteturas + matriz. Nenhuma camada é aprovada isolada.

## Context Loading

Carregar ANTES de executar:

- Os 6 inputs da fundação (frontmatter) — o Capitão lê os outputs REAIS, não resumos de memória (inclui `blueprints-arquitetura.md` do Estêvão)
- `STATE.json` — posição, `pipeline.gates_log` (GA-01 verificações A e B), `checkpoints_approved`
- `agents/capitao/knowledge/checkpoints.md` — C2: o que apresenta, o que pergunta, critérios de aprovação, tratamento de revisão POR CAMADA
- `agents/capitao/tasks/conduzir-checkpoint.md` — template verbatim da apresentação do C2
- `agents/capitao/tasks/handoff-entre-agentes.md` + `agents/capitao/knowledge/delegation.md` — handoff de 7 campos para o Gustavo (pós-aprovação)
- `pipeline/protocols/gates.md` — confirmação dos gates pré-requisito
- `pipeline/pipeline.yaml` — próximo step (step-05-hook-bank) e gate seguinte (GA-02)

## Execução

### 1. Preparar a apresentação (antes de falar com o comandante)

Conferir os pré-requisitos — qualquer um reprovado significa que o C2 NÃO abre:

| Pré-requisito | Onde conferir |
|---------------|---------------|
| GA-01 verificação B PASS | `pipeline.gates_log` + `destino-do-clique.md` com os 5 campos |
| ≥3 ângulos distintos priorizados (pré-condição do GA-03) | `mapa-de-angulos.md` → "Ângulos Priorizados" |
| Tabela "Códigos de Ângulo" registrada, sem colisão (pré-condição do GA-07) | `mapa-de-angulos.md` → seção canônica |
| `blueprints-arquitetura.md` presente com ≥1 arquétipo (esqueleto) por ângulo priorizado + 4 invariantes marcados | `blueprints-arquitetura.md` → blueprints por peça-mãe |
| Modo (VVN ou arquétipo clássico) declarado por peça-mãe | `blueprints-arquitetura.md` / `brief-de-criativos.md` |
| Matriz cabe no budget (células ≤ teto; cliques/célula ≥ 800) OU exceção registrada | `brief-de-criativos.md` → seção 12 (conta por extenso) |
| Brief com as 12 seções preenchidas | `brief-de-criativos.md` |

Extrair os números reais para os bullets: quotes verbatim coletadas, criativos concorrentes mapeados, objeções mineradas, ângulos + códigos, arquétipos-esqueleto selecionados (por ângulo, com views-fonte) + views de validação, peças por formato, pares safe/intrigante, e a conta (budget ÷ CPC = cliques → teto de decisões).

### 2. Apresentar as 4 camadas em bloco (template verbatim da task `conduzir-checkpoint.md`)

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
• Modos declarados: [n] peças-mãe VVN / [n] arquétipo clássico — zero híbridos (arbitragem do CONFLITO 1, pipeline/data/precedencia-doutrinas.md)
• Matriz de teste: ângulo × arquétipo (esqueleto) × formato × hook — arquétipo mapeado por coluna a cada ID
• Conta: R$[budget] ÷ R$[CPC] = [n] cliques → teto de [n] decisões (células de teste)

3 opções:
1. ✅ APROVAR TUDO — Gustavo inicia o hook bank (step-05)
2. 🔄 REVISAR CAMADA — qual? (recon / ângulos / arquiteturas / matriz)
3. ❌ REFAZER — voltar pro step-02

Ângulos, arquiteturas e matriz travam a rodada. Aguardando ordens.
```

Se a matriz carrega exceção (budget não banca 30 peças), o Capitão a apresenta EXPLICITAMENTE com o risco e as alternativas registradas pela Helena — o comandante decide de olhos abertos.

### 3. Tratar a resposta

- **✅ APROVAR TUDO** → atualizar `STATE.json` na MESMA ação (`checkpoints_approved += C2`, `pipeline.current_step = step-05-hook-bank`); handoff de 7 campos para o Gustavo (QUEM/O QUÊ/POR QUÊ/COM O QUÊ/QUANDO/COMO/ENTREGA) com log em `output/handoffs/handoff-step-04-to-05.md`.
- **🔄 REVISAR CAMADA** — revisão é POR CAMADA, com delta específico (nunca "melhore isso"):
  - Recon insuficiente → Rita refaz a frente específica (step-02 parcial)
  - Ângulo fraco/repetido → Helena substitui no mapa
  - Arquitetura frágil (arquétipo mal roteado / invariante ausente) → Estêvão re-seleciona ou re-modela o blueprint (step-03b parcial)
  - Matriz grande demais → Helena redimensiona (nunca reduz a régua de 800 cliques)
  - Após a correção, as 4 camadas são reapresentadas JUNTAS de novo — aprovação é do CONJUNTO.
- **❌ REFAZER** → confirmar o destino (voltar ao step-02 / refundação de `output/fundacao/`) e registrar em `STATE.json`.
- **Silêncio ou resposta ambígua** → NÃO avança. Pergunta de novo, mais específico. O Capitão nunca avança no silêncio.

### 4. Regras de conduta do Capitão neste checkpoint

3ª pessoa, "comandante", números reais em todo bullet (nunca adjetivos), zero opinião sobre conteúdo — o Capitão apresenta, não recomenda. Fechamento sempre com "Aguardando ordens." ou "Ordens?".

## Veto Conditions

Rejeitar e não completar o step se QUALQUER uma for verdadeira:

1. C2 aberto sem GA-01 verificação B PASS registrada em `pipeline.gates_log`
2. C2 aberto com <3 ângulos priorizados, sem tabela de códigos, sem `blueprints-arquitetura.md` (≥1 arquétipo por ângulo + 4 invariantes marcados), ou com matriz que estoura o teto SEM exceção registrada
3. Camadas apresentadas separadas ou aprovadas parcialmente — a aprovação do C2 é do CONJUNTO (recon + ângulos + arquiteturas + matriz)
4. Avanço para o step-05 sem aprovação explícita do comandante (silêncio interpretado como "sim")
5. Exceção de matriz (lote <30 peças) omitida ou minimizada na apresentação
6. Revisão devolvida sem delta específico ("melhore isso" é proibido)
7. `STATE.json` não atualizado na mesma ação da aprovação (`checkpoints_approved` sem registro = aprovação que não existiu)
8. Capitão opinando sobre qualidade de ângulo, quote ou matriz — conteúdo é dos especialistas

## Quality Criteria

- [ ] Pré-requisitos conferidos ANTES de abrir o checkpoint (GA-01 B, ≥3 ângulos, códigos, blueprints-arquitetura com ≥1 arquétipo por ângulo + 4 invariantes, matriz ≤ teto, brief completo)
- [ ] Os 6 arquivos da fundação lidos de verdade (números extraídos dos outputs, não estimados)
- [ ] Apresentação no template verbatim com as 4 camadas em bloco (recon + ângulos + arquitetura + matriz) e números reais em todo bullet
- [ ] A conta da matriz apresentada por extenso (budget ÷ CPC = cliques → teto de decisões)
- [ ] Exceções (se houver) apresentadas explicitamente com risco e alternativas
- [ ] 3 opções claras oferecidas (APROVAR TUDO / REVISAR CAMADA / REFAZER); revisão de camada cobre recon / ângulos / arquiteturas / matriz
- [ ] Aprovação explícita obtida — nunca no silêncio
- [ ] Revisão (se pedida) roteada por camada com delta específico (recon → Rita, ângulo → Helena, arquitetura → Estêvão, matriz → Helena); conjunto reapresentado após correção
- [ ] `STATE.json` atualizado na mesma ação (`checkpoints_approved += C2`, `current_step`)
- [ ] Handoff de 7 campos executado para o Gustavo com log em `output/handoffs/handoff-step-04-to-05.md`
- [ ] Voz do Capitão preservada (3ª pessoa, "comandante", sem opinião de conteúdo)
