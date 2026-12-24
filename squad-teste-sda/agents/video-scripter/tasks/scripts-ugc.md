---
task: "Scripts UGC/Selfie"
order: 1
input: |
 - hook-bank: output/hook-bank.md (hooks aprovados no C3, com números)
 - brief-de-criativos: output/fundacao/brief-de-criativos.md (matriz: quantas peças UGC, ângulos, plataformas)
 - avatar-verbatim: output/fundacao/avatar-verbatim.md (linguagem literal do avatar)
 - destino-do-clique: output/fundacao/destino-do-clique.md (modo de CTA: tease vs direto)
 - voz-do-expert: output/fundacao/voz-do-expert.md (CONDICIONAL — só existe se pessoa real grava)
output: |
 - Seção "SCRIPTS UGC" em output/rodada-NN/scripts-video.md — cada peça com ID, duração alvo, shot list e ≥3 hooks alternativos
---

# Scripts UGC/Selfie

Escreve scripts de vídeo estilo UGC/selfie: pessoa real (ou avatar IA) falando para a câmera, tom caseiro, conversacional e **imperfeito de propósito** — homemade > professional no Facebook `[fonte: EXTRACT-1000-BUYERS.md]`. Vídeo selfie de cliente real contando a própria história é um dos formatos que mais escalam (case Prostagenix) `[fonte: EXTRACT-1000-BUYERS.md]`.

## Processo

### Passo 1: Resolver a voz (OBRIGATÓRIO antes de escrever)
```
output/fundacao/voz-do-expert.md existe?
 SIM → aplicar Voice DNA (vocabulário, ritmo, bordões, jeito de contar história)
        de quem vai gravar — protocolo pipeline/protocols/voice-instillation-lite.md
 NÃO → voz vem do PÚBLICO: vocabulário verbatim de avatar-verbatim.md
        + pipeline/data/tone-of-voice.md (caso avatar IA narre)
```

### Passo 2: Selecionar hooks do bank
- Filtrar `output/hook-bank.md` pelos hooks marcados como favoritos no C3 e compatíveis com o ângulo da peça (brief da Helena).
- **≥3 hooks alternativos por vídeo** sobre o mesmo corpo (GA-03) `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`.
- Se nascer variação nova de hook durante a escrita: registrar no `output/hook-bank.md` com número ANTES de usar.

### Passo 3: Escolher a estrutura do corpo
| Situação | Estrutura |
|----------|-----------|
| Vídeo 1-4 min | NÃO é UGC (faixa do formato UGC: 30-60s) → usar task `video-ad-modular.md`, formato VAD (Framework 7) |
| UGC narrativo (história pessoal) | Story → Secret → Story (7 passos A-G) `[fonte: EXTRACT-EVALDO-S12-14.md]` |
| UGC curto 30-60s | Estrutura enxuta: hook 2-4s → 1 dor → 1 virada → CTA (benchmark standard video ads 30-60s `[fonte: EXTRACT-MOD-09-13.md]`) |
| UGC demo (produto demonstrável) | Se ≤60s: estrutura enxuta com bloco de demo; se 90s (roteiro 5/10/40/20/15s de knowledge/prompts.md §3): a peça sai com código VAD (formato vídeo-ad, execução selfie) — a execução caseira não muda o código de formato |

### Passo 4: Escrever a fala — imperfeita de propósito
- Frases curtas, linguagem falada, hesitações naturais ("olha...", "gente...", correção no meio da frase).
- Tom casual e conversacional — modelo: "Cat parents, pause the scroll..." `[fonte: EXTRACT-ZIP-MOD-06-VSL-CLAUDE-SETUP.md]`.
- Zero termos da `pipeline/data/anti-ia-blacklist.yaml` (GA-04).
- CTA conforme o destino: tease ("assiste o vídeo completo") ou direto (oferta/desconto) — congruência com destino-do-clique.md (GA-06).

### Passo 5: Montar a shot list (gravável com um celular e um dia)
- Cada linha com faixa de tempo exata + o que aparece + o que é dito + texto on-screen.
- **Assumir MUTE: primeiros 6 segundos precisam funcionar sem som, captions hardcoded** `[fonte: EXTRACT-MOD-14-16.md]`.
- Checar a pergunta 5 do briefing (capacidade de produção): a shot list respeita o que o comandante consegue gravar.

### Passo 6: Specs e par safe/intrigante
- Consultar `pipeline/data/formatos-plataforma.yaml`: aspect ratio, safe zones, duração máxima do placement.
- Toda peça intrigante nasce pareada com versão safe `[fonte: EXTRACT-EVALDO-S09-11.md]`.

## Formato de Output (por peça)

```markdown
### [R{rodada}-{angulo}-UGC-{hook}] — {título de trabalho}
- **Formato:** UGC/selfie | **Plataforma/placement:** {de formatos-plataforma.yaml}
- **Duração alvo:** {ex.: 45s} | **Modo de CTA:** {tease | direto}
- **Hook usado:** H{NN} — "{texto do hook}" (hooks alternativos: H{NN}, H{NN})
- **Voz:** {voz-do-expert.md | avatar-verbatim + tone-of-voice}
- **Par:** {safe | intrigante} de [ID da peça par]

| Tempo | Vídeo (o que aparece) | Áudio/Fala | Texto on-screen |
|-------|----------------------|------------|-----------------|
| 0:00-0:04 | ... | ... | ... |
| ... | ... | ... | ... |

**Variações de hook (mesmo corpo):**
| ID | Hook | Fala dos primeiros segundos | Texto on-screen |
|----|------|----------------------------|-----------------|
| R{r}-{ang}-UGC-H{a} | ... | ... | ... |
| R{r}-{ang}-UGC-H{b} | ... | ... | ... |
```

## Quality Checklist

- [ ] Voz resolvida no Passo 1 (voz-do-expert OU avatar-verbatim — nunca genérica)
- [ ] Hook nos primeiros 2-4 segundos `[fonte: EXTRACT-1000-BUYERS.md]`
- [ ] Primeiros 6s funcionam no mute (texto on-screen carrega) `[fonte: EXTRACT-MOD-14-16.md]`
- [ ] ≥3 hooks alternativos sobre o mesmo corpo, todos com número do bank (GA-03)
- [ ] Shot list gravável com celular + 1 dia (ou justificado pelo briefing)
- [ ] Fala soa natural lida em voz alta — imperfeita de propósito, sem cara de teleprompter
- [ ] CTA congruente com destino-do-clique.md (GA-06)
- [ ] ID no padrão R{rodada}-{angulo}-UGC-{hook} (GA-07)
- [ ] Zero termos da anti-ia-blacklist (GA-04)
