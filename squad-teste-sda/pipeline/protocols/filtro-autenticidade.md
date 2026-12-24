# Protocolo: Filtro de Autenticidade

> Propósito: Bloquear copy que soa "feita por IA" antes de qualquer peça do lote chegar ao plano de lançamento.
> Aplicado em: Vera Veredito (step-09-review-lote — review por lote, gate GA-04)
> Escopo: 100% das peças do lote — headlines, primary text, texto na arte, scripts de vídeo-ad (falado + on-screen)
> Output: verdict por peça (APPROVE / FIX / KILL) + taxa de falha do lote
> Princípio: "Se parece IA, não passa. Sem exceção."

---

## Quando Aplicar

| Momento | Quem | O quê |
|---------|------|-------|
| **step-09-review-lote** | Vera Veredito | Aplica o filtro em **100% das peças** do lote da rodada N — vídeos (Vitor) e imagens (Sofia) — ANTES da rubrica de 10 critérios de `pipeline/data/quality-criteria-ads.md` |

**Regras do gate GA-04 (bloqueante):**

1. Peça com ≥1 falha → verdict **FIX** (Vera especifica os trechos marcados)
2. **>20% do lote** com falha (peças com ≥1 falha ÷ total de peças do lote) → **lote inteiro devolvido ao autor** (Vitor Vídeo para scripts, Sofia Estática para imagens). Não adianta corrigir peça a peça: falha sistêmica = problema no processo de escrita, não na peça.
3. Nenhuma peça entra em `output/rodada-NN/matriz-de-teste.md` sem passar pelo filtro.

---

## Por Que Existe

97% da copy feita com IA tem "cara de IA" — mesmo seguindo a fórmula certa de hook. Em anúncio isso é fatal em dobro: o usuário decide em **3 segundos** se desliza ou para. Headline genérica, primary text com cheiro de robô ou script UGC que nenhuma pessoa real falaria = scroll. O Filtro de Autenticidade é o último gate de linguagem antes da entrega — três perguntas bloqueantes que matam qualquer peça que pareça gerada.

---

## As 3 Perguntas Bloqueantes

### Pergunta 1: TESTE DO BOTECO
**"Se eu lesse esta headline / este script em voz alta num boteco, alguém aceitaria como uma pessoa real falando?"**

Critério: Naturalidade verbal. Frases que NINGUÉM diria em conversa real são banidas.

Exemplos que FALHAM:
- ❌ Headline: "Descubra como otimizar seus resultados no cenário atual do mercado"
- ❌ Primary text: "Vale ressaltar que este método foi estruturado de forma a maximizar a sua performance..."
- ❌ Script de vídeo (fala): "Neste sentido, é importante destacar que a solução que apresento hoje..."

Exemplos que PASSAM:
- ✅ Headline: "Para de jogar dinheiro fora com anúncio que ninguém assiste"
- ✅ Primary text: "Te falo a real: 9 em cada 10 criativos morrem nos primeiros 3 segundos."
- ✅ Script de vídeo (fala): "Olha isso aqui. Eu não acreditei quando vi o resultado."

### Pergunta 2: TESTE DO ESPELHO
**"Se eu mostrasse este script para um seguidor do expert (ou para quem conhece o creator), ele reconheceria a voz de quem grava?"**

Critério: a voz de quem aparece na peça é real, não um clone genérico.

**Modo A — expert/UGC creator real grava** (diagnóstico, pergunta 5): o padrão de comparação é `output/fundacao/voz-do-expert.md` (protocolo `pipeline/protocols/voice-instillation-lite.md`).
**Modo B — avatar IA ou peça só de imagem** (voice-instillation-lite NÃO APLICÁVEL): o padrão de comparação é `pipeline/data/tone-of-voice.md` + o vocabulário verbatim do público em `output/fundacao/avatar-verbatim.md`. A pergunta vira: "o público-alvo fala assim?"

Exemplos que FALHAM:
- ❌ Script UGC com vocabulário corporativo ("proporcionar", "agregar valor") quando o creator fala gíria
- ❌ Script formal e didático quando o expert é provocativo e direto
- ❌ Headline com jargão de agência ("solução completa e integrada") quando o avatar usa termos como "tô perdida", "não sobra nada no fim do mês"

Exemplos que PASSAM:
- ✅ Script de vídeo com 1-2 bordões verbatim do expert (do voz-do-expert.md)
- ✅ Headline que repete palavra por palavra uma dor coletada nos comentários (avatar-verbatim.md)
- ✅ Script UGC com ritmo de fala compatível com como o creator realmente fala

### Pergunta 3: TESTE DO CHATGPT
**"Esta peça poderia ter saído de um prompt genérico no ChatGPT?"**

Critério: Estrutura única. Padrões que ChatGPT ama (paralelismo de 3, listas perfeitas, transições genéricas) são banidos.

Padrões que FALHAM:
- ❌ Headline com paralelismo de 3 forçado ("Mais rápido. Mais barato. Mais inteligente.")
- ❌ Hook de vídeo "Imagine que você está..." ou "Você já se perguntou por que...?"
- ❌ Primary text com bullets perfeitamente paralelos (mesmo número de palavras)
- ❌ Transições genéricas no script ("Dito isso," "Por outro lado," "Em suma,")
- ❌ Emojis em sequência decorativa no primary text (🚀 ✨ 💡)
- ❌ CTA "E se eu te dissesse que..."

Padrões que PASSAM:
- ✅ Frases assimétricas no primary text (uma curta, uma longa, uma média)
- ✅ Hook com tensão real (objeção implícita, contradição, número surpreendente)
- ✅ Quebra de ritmo intencional no script (frase de 3 palavras entre duas longas)
- ✅ Imperfeições naturais na fala ("tipo," "olha," "eita," vírgula opcional)

---

## Processo de Aplicação

```
1. Vera lê o LOTE inteiro, peça por peça:
   • Imagem: headline + primary text + texto na arte
   • Vídeo: fala completa + texto on-screen + CTA
2. Para cada peça, aplica as 3 perguntas
3. Marca trechos suspeitos com tag:
   [BOTECO_FAIL]  — não soa como pessoa real
   [ESPELHO_FAIL] — não reflete a voz de quem grava / do avatar
   [CHATGPT_FAIL] — padrão de IA detectado
4. Calcula score POR PEÇA:
   • 0 falhas  → APPROVE
   • 1-3 falhas → FIX (correções pontuais — especifica trechos)
   • 4-7 falhas → FIX (reescrita major da peça pelo autor)
   • 8+ falhas → KILL (refazer a peça do zero; se script falado, reforçar voice-instillation-lite)
5. Calcula taxa do LOTE: peças com ≥1 falha ÷ total de peças
   • ≤20% → segue: FIXes pontuais peça a peça
   • >20% → GA-04 dispara: LOTE INTEIRO devolvido ao autor (Vitor ou Sofia)
```

---

## Banco de Padrões PROIBIDOS

(Consultar `pipeline/data/anti-ia-blacklist.yaml` — 131 termos com alternativas humanas — para a lista completa)

### Top 20 padrões que matam autenticidade:

1. "no cenário atual"
2. "vale ressaltar / vale destacar"
3. "é importante destacar / é importante notar"
4. "neste sentido"
5. "dito isso"
6. "em suma"
7. "por outro lado"
8. "convém destacar"
9. "fato é que"
10. "imagine que você..."
11. "no fim das contas"
12. "trata-se de"
13. "a saber"
14. "sobretudo"
15. "deveras"
16. Hook com 3 perguntas em sequência
17. Lista de 3 itens com mesmo número de palavras
18. Bullets com estrutura idêntica (Verbo + Substantivo + Adjetivo)
19. Transições "Mas espera. Tem mais."
20. "Isso significa que..."

### Tells de IA estrutural (em anúncios):

- Vídeo-ad que abre com "Oi, meu nome é..." antes de qualquer gancho
- Hook que abre com pergunta retórica genérica ("Você está cansado de...?")
- Script que anuncia a própria estrutura ("Hoje vou te mostrar 3 coisas:")
- Hook que termina com promessa explícita "...vai mudar sua vida"
- Primary text que abre com emoji + pergunta retórica + emoji
- Headline "Descubra o segredo que [nicho] não quer que você saiba"
- CTA "E se eu te dissesse que..."
- Texto on-screen repetindo literalmente a fala palavra por palavra (sem síntese)

---

## O Que Fazer Quando REPROVA

### Caso 1: peça com 1-3 falhas pontuais
- Vera marca os trechos específicos com as tags
- Verdict FIX. Devolve para o autor (Vitor ou Sofia) com instrução: "Reescreva os trechos X, Y, Z. Específico: [explicar o que está IA]"
- Re-revisão da peça corrigida no mesmo step-09

### Caso 2: peça com 4-7 falhas
- Verdict FIX com Relatório de Revisão Major da peça
- Devolve para o autor com sugestões de reescrita trecho a trecho
- Re-revisão completa da peça

### Caso 3: peça com 8+ falhas
- Verdict KILL — a peça é refeita do zero
- Se for script falado: a voz não foi instilada. Reforçar `pipeline/protocols/voice-instillation-lite.md` — Rita coleta mais material verbatim do expert/creator e atualiza `output/fundacao/voz-do-expert.md` antes da reescrita
- Se for imagem: Sofia reescreve partindo do vocabulário verbatim de `output/fundacao/avatar-verbatim.md`

### Caso 4: >20% do lote com falha (GA-04)
- Lote inteiro devolvido ao autor — sem exceção
- Vera entrega diagnóstico do padrão sistêmico (quais tags dominam, quais categorias da blacklist mais apareceram)
- O autor reescreve o lote e reenvia para novo review completo

---

## Heurísticas

**FA-001**: Cara de IA é não-negociável. Não há "um pouquinho de IA está ok" — nem numa headline de 8 palavras.
**FA-002**: O Filtro vem ANTES da rubrica de 10 critérios de `pipeline/data/quality-criteria-ads.md`. Se a peça falha aqui, não chega na pontuação.
**FA-003**: a peça individual com Filtro reprovado morre no 2º FIX consecutivo sem resolver (KILL — regra geral de ciclos). 3 ciclos do MESMO padrão de falha anti-IA no LOTE (peças diferentes, mesma causa) = Capitão escala ao comandante; provavelmente o problema é voz (voice-instillation-lite insuficiente ou avatar-verbatim raso).
**FA-004**: Vera DEVE ler em voz alta os trechos suspeitos — obrigatório em script de vídeo, que será literalmente falado. Se travar a leitura, é IA.
**FA-005**: O Filtro evolui — toda nova "tell de IA" descoberta em review de lote vai para `pipeline/data/anti-ia-blacklist.yaml`.

---

*Cara de IA = morte do criativo em 3 segundos. Filtro é o último gate.*
