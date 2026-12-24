# Template — Script UGC/Selfie (formato `UGC`)

> **Fontes:** `[fonte: EXTRACT-1000-BUYERS.md]` · `[fonte: EXTRACT-ZIP-MOD-06-VSL-CLAUDE-SETUP.md]` · `[fonte: EXTRACT-EVALDO-S12-14.md]` · `[fonte: EXTRACT-MOD-14-16.md]`
> **Usado por:** Vitor Vídeo 🎬 (video-scripter) — task `agents/video-scripter/tasks/scripts-ugc.md`, step-07-scripts-video
> **Output:** seção "SCRIPTS UGC" de `output/rodada-NN/scripts-video.md`
> **ID da peça:** `R{rodada}-{angulo}-UGC-{hook}` (`pipeline/protocols/nomenclatura.md`)

---

## Para que serve

Roteirizar anúncios em vídeo estilo UGC/selfie: pessoa real (ou avatar IA) falando para a câmera, com cara de conteúdo caseiro — não de anúncio. É o formato nº 1 do cardápio dos ads que escalam: **homemade > professional no Facebook** `[fonte: EXTRACT-1000-BUYERS.md]`. Case canônico: Prostagenix — vídeo selfie de cliente REAL contando a própria história `[fonte: EXTRACT-1000-BUYERS.md]`.

O script é do copywriter, não do time de vídeo: o time de vídeo não pensa em hook nos primeiros 2-4 segundos `[fonte: EXTRACT-1000-BUYERS.md]`.

## Quando usar

| Dimensão | Indicação |
|----------|-----------|
| **Formato** | Vídeo vertical, gravável com 1 celular e 1 dia. Duração: 30-60s (curto) ou 1-4 min (Framework 7) |
| **Awareness** | Problem Aware a Product Aware. Marca com brand equity alto → UGC-style video é o criativo default `[fonte: EXTRACT-ZIP-MOD-13-FUNNEL-FACTORS.md]` |
| **Plataforma** | Facebook/Instagram feed e Reels, TikTok. Specs em `pipeline/data/formatos-plataforma.yaml` |
| **Capacidade** | Exige resposta "UGC real" ou "avatar IA" na pergunta 5 do briefing (`output/fundacao/briefing-calibrado.md`) |

**Quando NÃO usar:** produto que exige demonstração física que o gravador não tem em mãos; briefing que declara só imagem (`modo imagem_only`); marca desconhecida + prova social escassa → priorizar criativo de autoridade antes de UGC `[fonte: EXTRACT-ZIP-MOD-13-FUNNEL-FACTORS.md]`.

## Regras de ouro do formato

1. **Hook nos primeiros 2-4 segundos** — obrigatório `[fonte: EXTRACT-1000-BUYERS.md]`. Hook vem do `output/hook-bank.md` com número H{NN}; hook sem ID não existe.
2. **Primeiros 6-10 segundos decidem tudo — assuma MUTE.** "Starting 6s must be juicy, assume mute — captions hardcoded" `[fonte: EXTRACT-MOD-14-16.md]`. Todo o vídeo com texto on-screen.
3. **Imperfeição proposital.** Tom casual e conversacional — modelo real: "Cat parents, pause the scroll..." `[fonte: EXTRACT-ZIP-MOD-06-VSL-CLAUDE-SETUP.md]`. Hesitações ("olha...", "gente..."), correção no meio da frase, frases curtas, vocabulário do avatar (`output/fundacao/avatar-verbatim.md`). Se soa decorado, reescrever.
4. **Voz de quem grava manda.** Se `output/fundacao/voz-do-expert.md` existir, aplicar o Voice DNA (`pipeline/protocols/voice-instillation-lite.md`).
5. **CTA congruente com o destino** (GA-06): tease ("assiste o vídeo completo") ou direto (oferta/desconto), conforme `output/fundacao/destino-do-clique.md`.
6. **≥3 hooks alternativos sobre o mesmo corpo** (GA-03) e par safe/intrigante no lote.

---

## Estrutura A — UGC padrão 1-4 min (Framework 7, 5 blocos)

Estrutura em 5 blocos cronometrados `[fonte: EXTRACT-ZIP-MOD-06-VSL-CLAUDE-SETUP.md]`:

| Bloco | Tempo | O que escrever | Placeholder |
|-------|-------|----------------|-------------|
| 1. Problem hook | 2-3s imediatos | Dor na cara, direto ("If your toe pain is driving you nuts...") | `{HOOK_H_NN_DO_BANK}` |
| 2. Explanation | 30-60s | Root cause em linguagem simples, 1-2 parágrafos NO MÁXIMO | `{CAUSA_RAIZ_EM_LINGUAGEM_DE_AVATAR}` |
| 3. Solution | 30-45s | Ingredientes ou método + benefícios rápidos | `{SOLUCAO_OU_MECANISMO}` + `{3_BENEFICIOS_RAPIDOS}` |
| 4. Social proof (opcional) | 15-30s | 1-3 testimonials curtos — só provas reais do recon, com fonte (GA-05) | `{TESTEMUNHO_REAL_COM_FONTE}` |
| 5. CTA direto | 10-15s | "Click the link below" + urgência simples | `{CTA_TEASE_OU_DIRETO}` + `{URGENCIA_SIMPLES}` |

## Estrutura B — UGC narrativo (Story → Secret → Story, 7 passos A-G)

Para história pessoal/depoimento `[fonte: EXTRACT-EVALDO-S12-14.md]`:

```
A) Story in media res — {HEROI_NO_PROBLEMA_AGORA}
B) Empatia + detalhes sensoriais — {DETALHE_SENSORIAL_CONCRETO}
C) Cliffhanger/tensão — {MOMENTO_DE_QUASE_DESISTENCIA}
D) Transição IMEDIATA: "O que eu descobri foi..." — {SEGREDO_MECANISMO}
E) Explicação curta do mecanismo — {MECANISMO_EM_1_FRASE}
F) Case/testemunho imediato mostrando o mecanismo em ação — {PROVA_EM_ACAO}
G) Reforço: resultado + próxima ação — {RESULTADO} + {CTA}
```

## Estrutura C — UGC curto 30-60s

Benchmark de standard video ads: 30-60s `[fonte: EXTRACT-MOD-09-13.md]`.

```
0:00-0:04  {HOOK_H_NN_DO_BANK}          (hook 2-4s, funciona no mute)
0:04-0:20  {UMA_DOR_SO}                  (uma dor, não três)
0:20-0:45  {UMA_VIRADA_SO}               (descoberta/mecanismo, sem revelar produto se tease)
0:45-0:60  {CTA}                         (tease ou direto + urgência)
```

## Shot list obrigatória (toda peça)

| Tempo | Vídeo | Áudio/Fala | Texto on-screen |
|-------|-------|------------|-----------------|
| `{0:00-0:04}` | `{ENQUADRAMENTO_SELFIE_ONDE}` | `{FALA_DO_HOOK}` | `{CAPTION_MAX_6_8_PALAVRAS}` |
| ... | ... | ... | ... |

Regras da shot list: gravável com um celular; captions hardcoded em 100% do vídeo; texto on-screen legível em 1 segundo.

---

## Exemplo preenchido (Estrutura A)

Âncoras reais da base; preenchimento ilustrativo marcado com *(ilustrativo)*:

| Bloco | Tempo | Conteúdo |
|-------|-------|----------|
| 1. Problem hook | 0:00-0:03 | "Cat parents, pause the scroll..." `[fonte: EXTRACT-ZIP-MOD-06-VSL-CLAUDE-SETUP.md]` — pessoa real falando para a câmera, tom casual |
| 2. Explanation | 0:03-0:50 | *(ilustrativo)* "Eu jurava que era frescura do meu gato... até descobrir que o problema não era a ração — era {CAUSA_RAIZ}." Root cause em linguagem simples, 1-2 parágrafos no máximo `[fonte: EXTRACT-ZIP-MOD-06-VSL-CLAUDE-SETUP.md]` |
| 3. Solution | 0:50-1:30 | *(ilustrativo)* "Aí eu comecei a fazer {METODO} — e olha, em {PRAZO_REAL_COM_FONTE}..." — método + benefícios rápidos |
| 4. Social proof | 1:30-1:55 | Modelo real de copy de depoimento UGC: "Weird, but effective at dealing with swollen and painful feet." `[fonte: EXTRACT-ZIP-MOD-12-ADS.md]` — usar depoimento REAL do recon |
| 5. CTA | 1:55-2:10 | *(ilustrativo, modo tease)* "Eu deixei o vídeo que me explicou isso aqui embaixo. Assiste antes que tirem do ar." |

## Erros comuns

1. **Produção hollywoodiana** — drone, estúdio, 3 atores. UGC selfie real supera produção profissional `[fonte: EXTRACT-1000-BUYERS.md]`; a shot list respeita a pergunta 5 do briefing.
2. **Hook depois do segundo 4** — abertura com contexto ("oi gente, deixa eu me apresentar") mata a peça `[fonte: EXTRACT-1000-BUYERS.md]`.
3. **Sem texto on-screen** — autoplay roda mudo; peça sem captions hardcoded perde a maioria dos viewers `[fonte: EXTRACT-MOD-14-16.md]`.
4. **Fala de locutor** — texto perfeito demais = cara de anúncio. A imperfeição é proposital; ler em voz alta antes de entregar.
5. **Revelar o produto em destino tease** — quando o funil é ad → VSL/advertorial, o produto NÃO aparece no ad `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`.
6. **Termos da blacklist** — zero termos de `pipeline/data/anti-ia-blacklist.yaml` (GA-04).
7. **Explanation de 3 parágrafos** — o limite é 1-2 parágrafos `[fonte: EXTRACT-ZIP-MOD-06-VSL-CLAUDE-SETUP.md]`.

## Checklist antes de entregar

- [ ] Hook H{NN} do bank nos primeiros 2-4s `[fonte: EXTRACT-1000-BUYERS.md]`
- [ ] Primeiros 6s funcionam no MUTE `[fonte: EXTRACT-MOD-14-16.md]`
- [ ] Shot list completa: tempo | vídeo | áudio/fala | texto on-screen
- [ ] Tom conversacional + imperfeição proposital (lido em voz alta)
- [ ] Voice DNA aplicado se `output/fundacao/voz-do-expert.md` existe
- [ ] ≥3 hooks alternativos sobre o mesmo corpo (GA-03) + par safe/intrigante
- [ ] CTA congruente com `output/fundacao/destino-do-clique.md` (GA-06)
- [ ] ID `R{rodada}-{angulo}-UGC-{hook}` no heading da peça (GA-07)
