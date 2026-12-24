# Exemplos de Saída — Campanha de Demonstração

> **O que são:** 6 peças **APPROVE** de uma campanha de demonstração da Máquina de ADS Milionários.
> **Produto:** Colágeno Vital 40+ (colágeno com mecanismo de "colagenase acelerada" + peptídeos bioativos; destino = VSL de ~28 min; CTA sempre em modo **TEASE** — o anúncio vende o clique, nunca o produto).
> **Origem:** lote R01 gerado pelo squad e **revisado pela Vera Veredito 🛡️** contra 4 baterias (anti-IA GA-04 → compliance GA-05 → congruência GA-06 → rubrica de 10 critérios).
> **Modo:** `[CONSERVADOR]` — nicho saúde/beleza, CONS-01..10 ativas.

Estas são **saídas da própria máquina** rodando de ponta a ponta, com as notas e os comentários que a Vera aplicou na revisão. O valor de exemplo está justamente nisso: mostram o que a máquina produz quando roda de ponta a ponta e passa pelo crivo de qualidade.

---

## Contexto do lote (por que estas peças existem)

A campanha de demonstração partiu de um briefing calibrado (`output/fundacao/briefing-calibrado.md`):

- **Missão:** LANÇAR — primeira leva de criativos para campanha nova.
- **Destino do clique:** VSL existente de ~28 min. UMP = "colagenase acelerada" (a partir dos 40, a enzima que degrada colágeno dispara; cremes não alcançam a derme). CTA da página = compra do kit; **CTA dos criativos = TEASE** para a VSL.
- **Awareness:** 3 (solution-aware) com camada 2 para aquisição fria. **Sofisticação:** 4.
- **Plataformas:** Meta + TikTok.
- **Capacidade de produção:** avatar IA (vídeo) + anúncios de imagem. **Sem** UGC real, **sem** expert gravando, **sem** loja física.
- **Compliance:** saúde/beleza → **modo conservador ativo** (zero cura, zero before/after em Meta, claims sempre ancorados nas provas da página).

**Resultado da revisão do lote R01:** as peças aprovadas ficam validadas e as 6 abaixo são a nata das APPROVE. A taxa anti-IA ficou dentro do teto e o compliance saiu limpo.

---

## As 6 peças selecionadas

### Vídeos (VAD) — avatar IA declarada, shot list com timestamps

| Arquivo | ID | Ângulo | Score Vera | Por que entrou |
|---------|----|--------|-----------|----------------|
| [`video-ad-H16-melhor-peca.md`](./video-ad-H16-melhor-peca.md) | R01-HIS-VAD-H16 | HIS (identificação) | **8.3** | **Melhor peça do lote** segundo a Vera: *"Comentário real de usuária rotulado ('me sinto enganada'); melhor peça do lote"*. Compliance limpo (C10=8), verbatim de nota 9. |
| [`video-ad-H78.md`](./video-ad-H78.md) | R01-HIS-VAD-H78 | HIS (identificação) | **8.3** | *"Momento-espelho com comentário real de usuária; empatia sem autodepreciação (META-P02 ok)"*. Empata com H16 na nota; entra por mérito próprio. |
| [`video-ad-H14-nope-sequence.md`](./video-ad-H14-nope-sequence.md) | R01-VIO-VAD-H14 | VIO (quebra de crença) | **8.2** | 3ª peça, escolhida por **maior nota entre as opções + ângulo diferente** (cobre VIO, já que H16 e H78 são HIS). Vera: *"Nope-seq com verbatim de comentário real ('organismo acostuma'); respostas variadas = ritmo humano"*. Hook 9, C2 8. |

> As 3 obrigatórias/candidatas cobrem 2 dos 3 ângulos (HIS ×2 + VIO ×1). A curiosidade pura (CUR) está representada pelo lado imagem abaixo.

### Imagens (IMG) — headline + primary text + prompt de geração

| Arquivo | ID | Moldura | Score Vera | Por que entrou |
|---------|----|---------|-----------|----------------|
| [`imagem-H28-melhor-cta.md`](./imagem-H28-melhor-cta.md) | R01-CUR-IMG-H28 | POST SOCIAL | **8.3** | *"Ritual do rótulo reconhecível; 'Assista antes do próximo pote' = **melhor CTA do lote**"*. Maior nota do lado imagem, C9=9, C10=9. |
| [`imagem-H28-V2-editorial.md`](./imagem-H28-V2-editorial.md) | R01-CUR-IMG-H28-V2 | EDITORIAL SÓBRIO | **8.2** | *"Moldura editorial com 'PUBLICIDADE' explícito (GER-D01/META-D01); byline omitida ✓ (CONS-10)"*. Mesmo conceito de H28, moldura advertorial — mostra o par EIX-06 (1 fator por comparação). |
| [`imagem-H62.md`](./imagem-H62.md) | R01-CUR-IMG-H62 | POST SOCIAL | **7.8** | *"Anti-urgência coerente ('o vídeo continua no ar'); headline formal anotada, sem hit"*. Terceira imagem: demonstra o ângulo de **custo do adiamento sem escassez fabricada** — a leitura de urgência mais limpa do lote. |

---

## O que NÃO entrou nesta campanha (e por quê)

O briefing da demonstração limitou a capacidade de produção a **avatar IA + imagem**, em **modo conservador**. Isso tirou da matriz alguns formatos que a máquina sabe produzir, mas que dependiam de insumos que a campanha não tinha:

- **UGC real** — exigia pessoa real gravando (P5 = NÃO). Demonstrado pelo template `../ugc-script-template.md`.
- **Reply-video** — não fazia parte da matriz R01 (o anexo de reply-videos foi marcado como pré-produção da R02, fora do lote pontuado). Demonstrado pelo template `../reply-video-template.md`.
- **Retail-expose** — exigia loja física (P5 = NÃO). Demonstrado pelo template `../retail-expose-template.md`.

Ou seja: os exemplos deste diretório mostram **o que a máquina entregou neste briefing específico**; os templates em `core/templates/squad/` mostram **tudo o que a máquina sabe fazer** quando o briefing libera esses formatos.

---

## Como usar estes exemplos

1. **Calibrar expectativa:** é este o nível de acabamento que a máquina entrega (shot list com timestamps, prompt de geração com negative prompt, compliance by design).
2. **Ver a rubrica em ação:** cada arquivo traz o score da Vera e o comentário — dá pra entender por que uma peça é 8.3 e outra é 7.8.
3. **Reaproveitar padrões, não copiar copy:** a copy é específica do Colágeno Vital 40+. O que se reaproveita são as **estruturas** (5 blocos modulares no vídeo, EIX-06 no par de imagens, comentário real de usuária rotulado no hook HIS).

---

*Peças, notas e comentários gerados pela própria máquina na campanha de demonstração. O valor do exemplo é ser saída autêntica revisada.*
