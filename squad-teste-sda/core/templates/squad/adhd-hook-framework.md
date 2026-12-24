# Template — ADHD Super-Hook Framework (estrutura hook-heavy para vídeo-ads)

> **Fontes:** `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`
> **Usado por:** Vitor Vídeo 🎬 (video-scripter) — tasks `agents/video-scripter/tasks/video-ad-modular.md` e `agents/video-scripter/tasks/scripts-ugc.md`, step-07-scripts-video. Consumidor secundário: Gustavo Gancho 🪝 (hook-master) na geração de hooks fragmentados (step-05)
> **Output:** peças em `output/rodada-NN/scripts-video.md` (o framework se aplica SOBRE um formato — VAD, UGC — não é um formato próprio)
> **ID da peça:** herda o formato base, ex. `R{rodada}-{angulo}-VAD-{hook}`

---

## Para que serve

Aplicar o **ADHD Super-Hook Framework**: framework para ads de Meta hook-heavy em vídeo, com inúmeros hooks ao longo do script e ritmo fragmentado `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`. É a gramática de escrita que transforma um vídeo-ad comum em uma teia de curiosidade que o viewer não consegue largar. Exemplo canônico: o ad VShred `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`.

## Os 4 elementos do framework (a ordem importa)

Princípios oficiais `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`:

| # | Elemento | Regra |
|---|----------|-------|
| (a) | **INÚMEROS hooks ao longo de todo o script** | Vários já no início — não é 1 hook + corpo, é hooks distribuídos do primeiro ao último segundo |
| (b) | **Primeiros 30 segundos "pulam"** | Alternância entre speakers e temas — sem desenvolvimento linear na abertura |
| (c) | **Curiosity driven statements** | Afirmações que geram curiosidade, não necessariamente perguntas. Hook = pergunta ("Did you know sleeping on your stomach causes wrinkles?"); statement = afirmação ("The KEY isn't collagen loss... it's something 99% of skincare experts won't tell you about.") — usar os dois abundantemente `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]` |
| (d) | **Hooks FRAGMENTADOS** | Não precisam ser closed-loop — podem ser "a primeira metade de um puzzle". Speaker 1 diz algo, Speaker 2 muda de assunto, Speaker 3 volta com outra coisa — a teia de curiosidade prende o viewer `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]` |

**Regra crítica:** NÃO falar do produto no ad (a menos que pedido) — tease de breakthrough/solução/ritual e CTA "you need to watch this" / "check out this video". O objetivo é **"selling the click"** para a VSL `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`.

## Quando usar

| Dimensão | Indicação |
|----------|-----------|
| **Formato base** | Vídeo-ad 1-3 min (o setup original pede "ads de 1 a 3 minutos" `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`); taxonomia: ADHD Hook Video Ads 3-7 min com hooks agressivos `[fonte: EXTRACT-MOD-01-03.md]` |
| **Awareness** | Unaware / Problem Aware em tráfego frio — o ritmo fragmentado existe para segurar quem não pediu para ver o ad |
| **Plataforma** | Meta (nasceu como framework de Meta ads) `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]` |
| **Funil** | 2 passos (ad → VSL/apresentação). CTA sempre tease |
| **Capacidade** | Ideal com múltiplos speakers/b-roll (pergunta 5 do briefing); com 1 só gravador, fragmentar por settings e props em vez de speakers |

**Quando NÃO usar:** retargeting warm (a audiência já conhece — usar reply video); destino de compra direta com CTA de desconto; peças de 15-42s (não há tempo para a teia; usar o hook fragmentado isolado, não o framework inteiro).

---

## Estrutura em 2 partes (com timing)

### PART I — Opening Hooks and Attention Grabbers (≈ 0:00-0:30+)

Múltiplos speakers rápidos (AI narrator, UGC, doctor, celebrity), cada um dizendo algo curioso/provocativo, pattern interrupts visuais constantes `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`.

```
0:00-0:04  {SPEAKER_1 — ex. AI narrator} : {HOOK_H_NN — fragmento, não fecha}
           + {VISUAL_CURIOSO}
0:04-0:08  {SPEAKER_2 — ex. UGC person}  : {HOOK_H_NN — MUDA de assunto}
0:08-0:13  {SPEAKER_3 — ex. doctor}      : {CURIOSITY_STATEMENT + PATTERN_INTERRUPT}
0:13-0:18  {SPEAKER_4 — ex. celebrity}   : {HOOK_H_NN — volta com outra coisa}
0:18-0:25  {SPEAKER_2 ou 3}              : {FRAGMENTO_QUE_REABRE_O_PRIMEIRO_PUZZLE}
0:25-0:30  {TRANSICAO — ex. "vou te ensinar em 60 segundos" + countdown timer}
```

Regras do Part I:
- Todo hook vem do `output/hook-bank.md` com número H{NN} (GA-02 garante o estoque; hooks fragmentados são gerados pelo Gustavo).
- Nenhum hook fecha o loop no Part I — cada um é a primeira metade de um puzzle `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`.
- 1 pattern interrupt visual por troca de speaker (checklist abaixo).

### PART II — Root of Ad (≈ 0:30 → fim)

Corpo mais educacional mas ainda fragmentado, com hooks; **múltiplos Part I podem alimentar o mesmo Part II** `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]` — mesma lógica do corpo modular (`core/templates/squad/video-ad-modular-template.md`).

```
0:30-...   {EDUCACAO_FRAGMENTADA — mecanismo em pedaços, intercalado com
            curiosity statements e trocas de setting}
...        {TEASE_DE_BREAKTHROUGH_SOLUCAO_RITUAL — sem revelar produto}
final      {CTA_TEASE — "you need to watch this" / "check out this video"}
```

### Pattern interrupts visuais (checklist estilo VShred)

Alternar entre 3-4 settings diferentes (podcast, cozinha, academia, outdoor); split-screen e triple-panel; props físicos inusitados (isqueiro vs maçarico, cera amarela como gordura); countdown timers on-screen; jump-cuts agressivos `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`. Registrar cada interrupt na coluna "Vídeo" da shot list.

---

## Exemplo real — breakdown do ad VShred

`[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`:

**Part I — Opening Hooks:** AI Narrator Voice com visual curioso; "out of shape guy" com declaração provocativa; doctor spokesperson com pattern interrupt; female celebrity endorser; doctor para no meio da esteira e fala direto pra câmera; "vou te ensinar em 60 segundos" com countdown timer visual.

**Part II — Root of Ad:** doctor alterna entre settings (podcast, cozinha, academia); mostra "metabolism killers" segurando potes SEM mostrar labels (curiosidade); alternância constante entre doctor e fit influencer; props visuais (pedaços de cera amarela = gordura visceral, modelo anatômico, isqueiro vs maçarico = metabolismo); pattern interrupts (pular na piscina, comer repolho cru).

**Técnicas visuais:** split-screen constante, triple-panel layouts, b-roll em micro-segmentos, props físicos, countdown timers, gráficos de DNA/moléculas, before/after em smartphone.

**Exemplo de hooks fragmentados entre speakers** (skincare, real) `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`:
- Speaker 1: "This is how often you should really be washing your face"
- Speaker 2: "What about sunscreen?"
- Speaker 3: "Is your pillowcase accelerating your wrinkles?"

Frases injetáveis em diferentes ads, open-ended, "a primeira metade de um puzzle mas não o puzzle completo" `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`.

## Erros comuns

1. **Hooks closed-loop** — fascination bullets fechados matam o ritmo; o hook fragmentado NÃO se resolve na mesma fala `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`.
2. **Abertura linear** — 30 segundos com 1 speaker desenvolvendo 1 ideia é o oposto do framework; a abertura PULA entre speakers e temas `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`.
3. **Falar do produto** — o framework vende o CLIQUE; produto revelado = clique desnecessário `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`.
4. **Só perguntas** — curiosity driven statements tipicamente NÃO são perguntas `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`; alternar pergunta e afirmação.
5. **Fragmentação sem estoque** — o ritmo consome muitos hooks por peça; sem hook-bank de 80+ (GA-02) o script recicla os mesmos 5 e cansa.
6. **Pattern interrupt só no roteiro de fala** — o VShred fragmenta o VISUAL (settings, props, split-screen); shot list sem coluna de interrupts não implementa o framework.
7. **Puzzles abertos demais** — abrir 10 loops e não pagar nenhum destrói a confiança; o Part II educa e o destino paga os principais.

## Checklist antes de entregar

- [ ] Vários hooks já nos primeiros segundos; hooks distribuídos no script INTEIRO `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`
- [ ] Primeiros 30s pulam entre ≥2 speakers (ou settings, se 1 gravador) `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`
- [ ] Mix de perguntas + curiosity driven statements `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`
- [ ] Todo hook fragmentado = primeira metade de um puzzle (nenhum fecha na hora) `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`
- [ ] Produto NÃO aparece; CTA tease ("you need to watch this") `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`
- [ ] ≥1 pattern interrupt visual por troca de speaker (checklist VShred na shot list)
- [ ] Todos os hooks com número H{NN} do `output/hook-bank.md`
- [ ] Primeiros 6s funcionam no mute `[fonte: EXTRACT-MOD-14-16.md]`
- [ ] Congruência com destino tease (GA-06) + ID do formato base (GA-07)
