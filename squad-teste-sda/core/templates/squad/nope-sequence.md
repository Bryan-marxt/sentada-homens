# Template — "Nope Sequence" (pattern interrupt de abertura)

> **Fontes:** `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]` · `[fonte: EXTRACT-ZIP-MOD-06-VSL-CLAUDE-SETUP.md]`
> **Usado por:** Vitor Vídeo 🎬 (video-scripter) — abertura do bloco HOOK em `agents/video-scripter/tasks/video-ad-modular.md` e `agents/video-scripter/tasks/scripts-ugc.md`, step-07-scripts-video. Consumidor secundário: Gustavo Gancho 🪝 (hook-master) como fórmula de abertura no hook-bank (step-05)
> **Output:** bloco de abertura de peças em `output/rodada-NN/scripts-video.md` (não é um formato próprio — é um MÓDULO de abertura)
> **ID da peça:** herda o formato base, ex. `R{rodada}-{angulo}-VAD-{hook}`

---

## Para que serve

Abrir vídeo-ads com o padrão **"Nope Sequence"**: negar 3 crenças comuns do avatar em sequência antes de revelar a verdade. Padrão usado em TODOS os video ads curtos do case Blood Sugar. Prende atenção nos primeiros 15 segundos negando crenças do avatar `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`.

É uma das duas opções oficiais de abertura do bloco HOOK (0:00-0:15) do 3-Min Video Ad: "pattern interrupt statement + Nope sequence OU credibility teaser" `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`.

## Quando usar

| Dimensão | Indicação |
|----------|-----------|
| **Posição** | SEMPRE abertura — os primeiros 15 segundos da peça `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`. Plugin do slot HOOK do corpo modular (`core/templates/squad/video-ad-modular-template.md`) |
| **Formato base** | Vídeo-ads curtos (2-3 min) `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`; funciona também como myth busting dentro do 3-7 min ("Lemon water detoxes your liver, right? Nope.") `[fonte: EXTRACT-ZIP-MOD-06-VSL-CLAUDE-SETUP.md]` |
| **Awareness** | Problem Aware / Solution Aware com sofisticação alta — o avatar precisa TER as crenças que serão negadas |
| **Plataforma** | Meta in-feed, TikTok. Mute-proof: cada "Nope" vira card on-screen |

**Quando NÃO usar:** avatar Unaware (não há crença formada para negar); mercado onde as 3 crenças não são verificáveis no recon (crença inventada = sequência que não ressoa); peças de 15s (a sequência consome o vídeo inteiro — no `RTE` usar hook direto).

---

## A fórmula (oficial, com placeholders)

Fórmula verbatim `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`:

```
"[Hook statement] /
 You think [belief 1], right? / Nope. /
 What about [belief 2]? / Nope. /
 How about [belief 3]? / Still nope. /
 Here's what's really [happening/truth]..."
```

Em pt-BR, mantendo a estrutura exata:

```
0:00-0:03  {HOOK_STATEMENT — H{NN} do bank, afirmação que para o scroll}
0:03-0:06  "Você acha que é {CRENCA_1}, né?" — "Não."
0:06-0:09  "Então é {CRENCA_2}?" — "Também não."
0:09-0:12  "{CRENCA_3}, então?" — "Ainda não."
0:12-0:15  "O que tá REALMENTE acontecendo é {VERDADE — ponte para o mecanismo}..."
```

**Shot list do módulo:**

| Tempo | Vídeo | Áudio/Fala | Texto on-screen |
|-------|-------|------------|-----------------|
| 0:00-0:03 | `{PATTERN_INTERRUPT_VISUAL}` | `{HOOK_STATEMENT}` | `{HOOK_EM_CARD}` |
| 0:03-0:06 | Corte seco | "Você acha que é `{CRENCA_1}`, né?" — "Não." | "`{CRENCA_1}`? ❌" |
| 0:06-0:09 | Corte seco | "Então é `{CRENCA_2}`?" — "Também não." | "`{CRENCA_2}`? ❌" |
| 0:09-0:12 | Corte seco | "`{CRENCA_3}`, então?" — "Ainda não." | "`{CRENCA_3}`? ❌" |
| 0:12-0:15 | Vira para a lente / zoom | "O que tá REALMENTE acontecendo é..." | "`{A_VERDADE}` →" |

## Regras de construção

1. **As 3 crenças vêm do recon, não da cabeça.** Fonte: `output/fundacao/avatar-verbatim.md` (o que o avatar diz que acredita) + objeções mineradas pela Rita. Negar crença que o avatar não tem = sequência morta.
2. **Exatamente 3 negações.** A fórmula é belief 1 / belief 2 / belief 3 — a escada "Nope / Nope / Still nope" tem 3 degraus `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`.
3. **Ordem crescente de convicção:** da crença mais óbvia (1) à mais defendida (3) — a terceira negação ("Still nope") é a que quebra o padrão de vez.
4. **A "verdade" NÃO revela o produto** — revela o mecanismo/causa raiz e emenda na Problem Agitation ou Revelation do corpo (modo tease) `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`.
5. **Cada negação é um card on-screen** — a sequência funciona no mute como lista visual de ❌.
6. **A verdade precisa ser a MESMA do destino** (GA-06): mecanismo de `output/fundacao/destino-do-clique.md`.

## Exemplo preenchido

Âncoras reais do case Blood Sugar; montagem ilustrativa da sequência (a base documenta a fórmula e os materiais do case, não uma sequência transcrita) — hook real V1 `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`, verdade = mecanismo real do case `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`:

```
0:00-0:03  HOOK: "Stop drinking coffee until you see what it's really
           doing to your blood sugar..."
           [fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md — hook V1 real]

0:03-0:06  "Você acha que o problema é açúcar demais, né?" — "Não."
0:06-0:09  "Então é falta de exercício?" — "Também não."
0:09-0:12  "Genética, então?" — "Ainda não."
           (ilustrativo — crenças devem sair do avatar-verbatim.md)

0:12-0:15  "O que tá realmente acontecendo é nas 'portas' microscópicas
           das suas células — e é por isso que remédio que mexe na
           'chave' não resolve..."
           [fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md — mecanismo GLUT4:
           insulina = chave, receptores = fechadura, GLUT4 = porta]
```

Variação de 1 degrau (myth busting embutido, real): "Lemon water detoxes your liver, right? Nope." — elemento 4 do Framework 6 (3-7 min in-feed) `[fonte: EXTRACT-ZIP-MOD-06-VSL-CLAUDE-SETUP.md]`.

## Erros comuns

1. **Crenças de palha** — negar o que ninguém acredita ("você acha que é bruxaria, né?") desperdiça os 15 segundos; crença real do recon ou nada.
2. **Mais de 3 negações** — a quarta negação vira ladainha; a fórmula fecha em "Still nope" `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`.
3. **Revelar a verdade completa (ou o produto) no segundo 15** — a verdade é ponte de curiosidade para o corpo, não a aula inteira; em modo tease o produto nunca aparece.
4. **Negar sem pagar** — terminar a sequência sem o "Here's what's really happening..." deixa o viewer irritado, não curioso.
5. **Sequência sem cards** — no mute, sem os ❌ on-screen, a peça abre com 12 segundos de nada.
6. **Verdade diferente do destino** — se a página de destino atribui o problema a outro mecanismo, a peça reprova no GA-06.

## Checklist antes de entregar

- [ ] Hook statement com número H{NN} do `output/hook-bank.md`
- [ ] Exatamente 3 crenças, todas rastreáveis ao avatar-verbatim.md
- [ ] Escada de negação completa: "Nope / Nope / Still nope" `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`
- [ ] Fecha com "Here's what's really [happening/truth]..." emendando no corpo `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`
- [ ] Módulo cabe nos primeiros 15 segundos `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`
- [ ] Cards on-screen por negação (mute-proof)
- [ ] Verdade = mecanismo do destino (GA-06); produto não revelado em modo tease
- [ ] Zero termos da `pipeline/data/anti-ia-blacklist.yaml` (GA-04)
