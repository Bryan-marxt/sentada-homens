---
id: step-07-scripts-video
execution: inline
agent: video-scripter
parallel_with: step-08-ads-imagem
skip_in_modes: [imagem_only]
gates: [GA-03, GA-09]   # GA-03 sobre o lote combinado (07+08); GA-09 (congruência estrutural / 4 invariantes) é medido no step-09 sobre o que este step produz a partir do blueprint
inputFile:
  - output/fundacao/blueprints-arquitetura.md   # CONDICIONAL: esqueleto beat-a-beat do Estêvão (step-03b) — quando existe, o script PREENCHE os beats na ordem (não monta do zero); referência do GA-09
  - output/hook-bank.md
  - output/fundacao/brief-de-criativos.md
  - output/fundacao/avatar-verbatim.md
  - output/fundacao/destino-do-clique.md
outputFile: output/rodada-NN/scripts-video.md
---

# Step 07: Scripts de Vídeo (Vitor Vídeo 🎬)

Vitor transforma o **blueprint beat-a-beat do Estêvão** (`output/fundacao/blueprints-arquitetura.md`, quando existe) + o hook-bank aprovado no C3 + a matriz do brief em scripts de vídeo prontos para gravar: UGC/selfie, Reply Video 32-42s, Retail-Expose 15s, Reaction Ads (PiP, 5 ângulos), Vídeo-Ad 1-4 min modular e Slideshow 2-3 min. Quando o blueprint do Estêvão existe, o script PREENCHE a sequência de beats na ordem, preservando os 4 invariantes — não monta o esqueleto do zero. Todo script sai com shot list cronometrada e texto on-screen — assumir MUTE sempre `[fonte: EXTRACT-MOD-14-16.md]`.

> **PARALELISMO**: este step roda EM PARALELO com o `step-08-ads-imagem` (Sofia). O Capitão dispara os dois juntos após o C3, DEPOIS de rodar o ram-check (`agents/capitao/knowledge/ram-check.md`) — o modo (TURBO/REDUZIDO/SAFE/LINEAR) decide se a execução é simultânea ou sequencial. O gate GA-03 é avaliado sobre o LOTE COMBINADO (07+08) quando os dois terminam. Em modo `imagem_only`, este step é pulado e o GA-03 avalia só o lote de imagem.

> **RESOLUÇÃO DE `rodada-NN`**: antes de escrever, ler `STATE.json → rodada_atual` e formatar com 2 dígitos (1 → `rodada-01`). O output vai em `output/rodada-NN/scripts-video.md`; o diretório corrente também está em `rodadas[].outputs_dir`. Nunca gravar em `rodada-NN` literal.

## Context Loading

- `output/fundacao/blueprints-arquitetura.md` — **CONDICIONAL: consultar SE existir.** Esqueleto beat-a-beat modelado pelo Estêvão (step-03b). Existe → o script PREENCHE a sequência de beats na ordem validada (não monta do zero), preservando os 4 invariantes; é a referência do GA-09 avaliado no step-09. Não existe → arquitetura montada do brief + frameworks do Vitor
- `output/hook-bank.md` — hooks aprovados no C3 (favoritos ⭐ primeiro — favoritos = lista `FAVORITOS DO C3` no rodapé do hook-bank; hooks `descartado (podado no C3)` NÃO são usados)
- `output/fundacao/brief-de-criativos.md` — matriz da rodada (quantas peças de vídeo, quais formatos, quais ângulos), promessa, claims-map
- `output/fundacao/avatar-verbatim.md` — linguagem literal do avatar + objeções mineradas pela Rita (matéria dos reply videos)
- `output/fundacao/destino-do-clique.md` — modo de CTA: tease vs direto (congruência GA-06)
- `output/fundacao/recon-criativos.md` — provas reais (prints/dashboards) para RTE e RCT — a PROVA do Reaction e o preço de loja do Retail-Expose vêm daqui, nunca fabricados
- `output/fundacao/voz-do-expert.md` — **CONDICIONAL: consultar SE existir** (quando expert/UGC real grava). Existe → aplicar Voice DNA via `pipeline/protocols/voice-instillation-lite.md`. Não existe → voz vem do avatar-verbatim + `pipeline/data/tone-of-voice.md`
- `pipeline/data/formatos-plataforma.yaml` — durações, aspect ratios, safe zones e limites por plataforma
- `pipeline/data/formatos-criativos.yaml` — convenções de produção por formato-alvo + spec completa de Reaction Ads (PiP, 5 ângulos, direção de arte)
- `pipeline/data/objections-playbook.yaml` — objeções catalogadas (base dos reply videos)
- `pipeline/data/anti-ia-blacklist.yaml` — autocorreção antes da entrega (GA-04 é da Vera, mas devolver lote é desperdício de rodada)
- `pipeline/protocols/nomenclatura.md` — componentes do ID `R{rodada}-{angulo}-{formato}-{hook}` (códigos de formato: UGC, RPL, RTE, RCT, VAD, SLS)
- `STATE.json` — `rodada_atual` (resolve NN), `campanha.plataformas`, `campanha.formatos_disponiveis`

## Execução

1. **Resolver a rodada**: `STATE.json → rodada_atual` → `output/rodada-NN/`. Confirmar quota de vídeo da matriz do C2 (quantas peças, quais formatos, quais ângulos).
2. **Resolver a voz (OBRIGATÓRIO antes de escrever)**: checar se `output/fundacao/voz-do-expert.md` existe. SIM → Voice DNA de quem grava (vocabulário, ritmo, bordões). NÃO → vocabulário verbatim do avatar + tone-of-voice.
3. **Executar as tasks por formato**, conforme a matriz do brief:
   - `agents/video-scripter/tasks/scripts-ugc.md` — UGC/selfie (celular, tom caseiro, imperfeito de propósito)
   - `agents/video-scripter/tasks/reply-videos.md` — RPL 32-42s com sticker de comentário/objeção (objeções do avatar-verbatim + objections-playbook)
   - `agents/video-scripter/tasks/retail-expose.md` — RTE 15s (preço de loja vs oferta própria)
   - `agents/video-scripter/tasks/reaction-ads.md` — RCT 15-60s (operador reage a prova real em PiP; requer prova verificável no recon)
   - `agents/video-scripter/tasks/video-ad-modular.md` — VAD 1-4 min (corpo fixo × N hooks) e SLS slideshow
4. **Preencher o esqueleto do Estêvão (quando existe)**: se `output/fundacao/blueprints-arquitetura.md` existe, cada beat da sequência campeã (nº | beat | função | skin) vira uma linha da shot list, na MESMA ordem, com a MESMA função — o script PREENCHE, não recria. Preservar os 4 invariantes (hook contrarian / invalidação de soluções / mecanismo nomeado MUP-MSOL / prova+inimigo+escassez); reordenar beats ou remover invariante sem motivo declarado vira flag "risco de virar ❌" no GA-09 (step-09). Sem blueprint, montar a arquitetura do brief + frameworks do Vitor.
4.1. **Arquitetura modular em TODO vídeo**: cada hook novo muda APENAS as 2 primeiras seções (Hook 0:00-0:15 + agitação); Revelation/Proof/CTA ficam idênticos — 1 corpo × 5 hooks = 5 anúncios testáveis `[fonte: EXTRACT-ZIP-MOD-07-VSL-EXAMPLES.md]`.
5. **≥3 hooks alternativos por corpo (GA-03)**: todo corpo de vídeo nasce com no mínimo 3 hooks alternativos do banco, referenciados por número (`H07`, `H23`...). Hook/variação novo nascido durante a escrita: Vitor PROPÕE (texto + categoria + ângulo) e o registro numerado no `output/hook-bank.md` é do Gustavo (dono único do bank); a peça só referencia o hook após receber o `H{NN}` — hook sem número não existe. Se o Gustavo não estiver no loop da rodada, o Capitão autoriza registro provisório pelo Vitor com flag `[registro-provisorio]` para o Gustavo normalizar no fim do step. EXCEÇÃO RPL: em Reply Videos o GA-03 se aplica por SÉRIE — 1 vídeo por objeção; ≥3 variações de hook apenas nas objeções `severity: critical` (regra da task `reply-videos.md` Passo 4).
6. **Parear intrigante com safe**: cada conceito intrigante nasce com versão safe (benefício direto) no mesmo lote, par registrado na peça `[fonte: EXTRACT-EVALDO-S09-11.md]`.
7. **Shot list cronometrada em TODA peça**: tabela `tempo | vídeo | áudio/fala | texto on-screen`, timestamps exatos (0:00-0:03, não "uns 3s"), texto on-screen máx. 6-8 palavras por card, hook nos primeiros 2-4 segundos `[fonte: EXTRACT-1000-BUYERS.md]`.
8. **Autocorreção pré-entrega**: passar toda fala e todo texto on-screen pela `anti-ia-blacklist.yaml`; ler a fala em voz alta (soa decorado → reescrever); conferir CTA vs modo do destino (tease = "assiste/clica pra ver"; direto = oferta); conferir duração vs faixa do formato.
9. **Nomear com ID provisório** `R{rodada}-{angulo}-{formato}-{hook}` desde o rascunho (Dante oficializa no step-10 — GA-07).
10. **Reportar ao Capitão** com contagens: peças por formato, hooks usados por ID, pares safe/intrigante, ângulos cobertos. O Capitão confere o GA-03 sobre o lote combinado (07+08) contra a matriz do C2. PASS → o Capitão registra em `STATE.json → pipeline.gates_log`: `{gate: GA-03, resultado: PASS, numeros_verificados: {pecas, angulos, hooks_por_corpo, pares_safe}, timestamp}` ANTES de liberar o step-09 (pré-condição de entrada da Vera). FAIL → devolve ao autor do formato deficitário com o delta exato (gates.md §GA-03).

## Output Format

```markdown
# SCRIPTS DE VÍDEO — Rodada R[NN]

> Autor: Vitor Vídeo 🎬 | Data: [data] | Voz: [expert (voz-do-expert.md) / avatar-verbatim]
> Lote: [n] corpos × hooks = [n] peças | Formatos: UGC [n] · RPL [n] · RTE [n] · RCT [n] · VAD [n] · SLS [n]

## R01-CUR-UGC-H07 — [título de trabalho]
**Formato:** UGC | **Duração alvo:** 0:45 | **Plataforma:** [Meta 4:5 / TikTok 9:16] | **Ângulo:** CUR
**Hooks alternativos (mesmo corpo):** H07 (este) · H12 · H31 | **PAR:** R01-CUR-UGC-H12 (safe)
**CTA:** [tease/direto — congruente com destino-do-clique.md]

| Tempo | Vídeo | Áudio/Fala | Texto on-screen |
|-------|-------|-----------|-----------------|
| 0:00-0:03 | [enquadramento/ação] | [fala verbatim] | [máx. 6-8 palavras] |
| 0:03-0:15 | [...] | [...] | [...] |

[...demais peças, uma seção por ID...]

---
# CONTAGEM DO LOTE (lado vídeo do GA-03)
Peças: [n] | Corpos: [n] (todos com ≥3 hooks) | Ângulos: [lista de códigos]
Pares safe/intrigante: [n] | Hooks usados: H[..], H[..] | Favoritos ⭐ cobertos: [n]/[n]
```

## Veto Conditions

1. Corpo de vídeo com menos de 3 hooks alternativos (viola GA-03) — exceto RPL, onde a régua é por SÉRIE conforme `reply-videos.md`
2. Hook usado sem número no `output/hook-bank.md` (hook órfão quebra GA-07 e o aprendizado da rodada N)
3. Hook usado de categoria podada no C3
4. Script sem shot list cronometrada ou com timestamps vagos ("uns 15s")
5. Peça sem texto on-screen (autoplay roda mudo — peça inassistível no MUTE)
6. Produto revelado nos primeiros segundos de anúncio frio para destino tease `[fonte: EXTRACT-MOD-04-08.md]`
7. Peça intrigante sem par safe registrado no lote
8. Shot list que exige produção acima da capacidade declarada na Pergunta 5 do briefing (drone/estúdio quando o briefing diz celular)
9. Duração fora da faixa do formato (RTE 15s, RPL 32-42s, UGC 30-60s, RCT 15-60s conforme plataforma, VAD 1-4 min, SLS 2-3 min)
10. `voz-do-expert.md` existe e o Voice DNA não foi aplicado nos scripts UGC/expert
11. `blueprints-arquitetura.md` existe e o script não segue a sequência de beats na ordem OU perdeu um dos 4 invariantes sem motivo declarado (risco de reprovar no GA-09 do step-09)
12. Output gravado fora de `output/rodada-NN/` resolvido via STATE.json
13. Peça Reaction sem prova real verificável no recon (nunca fabricar dashboard/print — GA-05)

## Quality Criteria

- [ ] Quando `output/fundacao/blueprints-arquitetura.md` existe: script segue a sequência de beats do blueprint, na ordem, com os 4 invariantes preservados (referência do GA-09 no step-09) `[fonte: pipeline/data/arquiteturas-validadas.md §SÍNTESE]`
- [ ] Hook nos primeiros 2-4 segundos de TODA peça `[fonte: EXTRACT-1000-BUYERS.md]`
- [ ] Primeiros 6 segundos funcionam no MUTE (on-screen carrega a mensagem) `[fonte: EXTRACT-MOD-14-16.md]`
- [ ] Toda peça com shot list completa: tempo | vídeo | áudio/fala | texto on-screen
- [ ] Todo corpo com ≥3 hooks alternativos referenciados por `Hnn` (GA-03) — em RPL, régua por SÉRIE (≥3 variações só nas objeções critical)
- [ ] Toda peça intrigante com par safe registrado (campo PAR)
- [ ] Quota e mix da matriz do C2 cumpridos (lado vídeo)
- [ ] Zero hooks órfãos (todos numerados no banco); favoritos ⭐ priorizados
- [ ] CTA congruente com o destino — tease vs direto (GA-06)
- [ ] Durações e specs por plataforma conforme `formatos-plataforma.yaml`
- [ ] Copy limpa na `anti-ia-blacklist.yaml` (autocorreção pré-Vera)
- [ ] Voice DNA aplicado quando `voz-do-expert.md` existir
- [ ] Toda peça com ID provisório `R{rodada}-{angulo}-{formato}-{hook}` no heading
- [ ] Contagem do lote impressa no rodapé (insumo do GA-03 combinado)
- [ ] Formato-alvo declarado por peça com convenções herdadas de `pipeline/data/formatos-criativos.yaml`
- [ ] Peça RCT/corte: bloco DIREÇÃO DE ARTE (REAÇÃO) presente e preenchido pela Sofia antes de fechar; se ausente, peça fica aberta + Capitão sinalizado
