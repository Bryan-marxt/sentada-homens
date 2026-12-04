# Plano de edição R58 (AD313–AD315)

Nesta remessa não há takes. Cada cena é uma imagem aprovada no briefing, animada no H3 (4,5 s, cortada no tempo da cena), sem fala e sem texto gerado pela IA. Texto, música e cortes entram só na montagem; o render vai para a Lambda.

## O que as referências fazem (vistas quadro a quadro, 4 q/s)

| | Spy 7 (→ AD313) | Spy 8 (→ AD314) | Spy 9 (→ AD315) |
|---|---|---|---|
| Duração | 5,9 s | 5,1 s | 4,1 s |
| Gancho | close ~1 s, título serifado grande no terço de cima ("Pra assistir Netflix / 5 poses", com 1 palavra em vermelho) | título serifado branco fixo o vídeo inteiro ("Parte 2 / 5 poses / Que as mulheres amam") | título serifado no centro só no 1º corte ("3 alongamentos na beira da cama") |
| Corpo | 1 pose por corte (~1 s), corte seco; dica em caixinha preta com emoji ("apoie o cotovelo no sofá!") | cortes de 0,75 a 1,25 s, corte seco; dica em caixinha preta ("Põe o pé em cima! 😏") | número em caixinha preta arredondada no centro (1, 2, 3); "Tem pose extra mó!" em serifa; 4 |
| Final | "Me segue pra aprender mt mais 💝" em serifa branca | — (acaba no corte) | "Me segue p aprender mt mais 💝" |
| Transição | corte seco no tempo da música | corte seco | corte seco |
| Som | música em alta, sem voz | música, sem voz | música, sem voz |

## Nosso padrão (igual ao das referências)

- Corte seco no tempo da música, sem transição de efeito. No máximo um "flash" de 2 quadros na entrada do CTA.
- Título do gancho em serifa (tipo Playfair/DM Serif), branco com sombra leve; 1 palavra-chave em vermelho no AD313.
- Texto de cada sentada em caixinha preta arredondada, letra branca, numa posição fixa na faixa central-baixa durante todo o vídeo. Some no trecho em que cobriria o rosto.
- CTA: o texto do briefing em serifa branca, em 2 a 3 linhas, com tempo de leitura (~3 s).
- Música instrumental sensual em alta, sem locução (as 3 referências não têm voz).
- Aviso pequeno "conteúdo gerado por IA" no canto o vídeo inteiro (exigido pela licença do H3).
- 1080x1920, 30 fps.

## AD313 (Spy 7), ~8 s

| Tempo | Cena (imagem animada) | Texto na tela |
|---|---|---|
| 0,0–1,2 | H1: colo de frente no sofá, biquinho pra câmera (ad313_g1) | título: "Pra assistir **Netflix**: 3 sentadas" |
| 1,2–2,5 | de frente, mãos nos ombros (ad313_b1) | caixinha: "1. de frente, mãos nos ombros dele" |
| 2,5–3,8 | de costas, mãos nos joelhos (ad313_b2) | caixinha: "2. de costas, apoia nos joelhos dele" |
| 3,8–5,1 | rebolando em círculo, mãos no cabelo (ad313_b3) | caixinha: "3. rebola em círculo, devagar" |
| 5,1–8,1 | CTA: ela aponta pra baixo (ad313_cta) | "Clica aqui em Saiba mais que eu vou te mostrar todas na prática, e a 4ª: a Sentada da Afrodite" |

H2 troca 0,0–1,2 por ad313_g2 + "Ele escolhe o filme. Você escolhe a sentada."; H3 por ad313_g3 + "3 sentadas no sofá pra ele esquecer o filme".

## AD314 (Spy 8), ~8 s, título fixo o vídeo inteiro

| Tempo | Cena | Texto |
|---|---|---|
| 0,0–1,0 | H1: deitada no peito dele, biquinho + joinha (ad314_g1) | título fixo: "5 sentadas que os homens amam" / "parte 2" |
| 1,0–1,8 | clássica de frente (ad314_b1) | caixinha: "1. tronco reto, sobe devagar" |
| 1,8–2,6 | agachada (ad314_b2) | "2. põe os pés em cima da cama" |
| 2,6–3,4 | inclinada pra frente (ad314_b3) | "3. peito colado, vai e vem" |
| 3,4–4,2 | inclinada pra trás (ad314_b4) | "4. mãos nos joelhos dele" |
| 4,2–5,0 | de costas (ad314_b5) | "5. de costas, olha pra trás pra ele" |
| 5,0–8,0 | CTA (ad314_cta) | "Clica aqui em Saiba mais que eu vou te mostrar todas na prática, e a parte 3" |

No H2 e no H3 o título fixo vira o texto do hook ("Salva pra hoje à noite: 5 sentadas que deixam ele louco" / "Ele nunca te pediu, mas ama essas 5").

## AD315 (Spy 9), ~7,5 s

| Tempo | Cena | Texto |
|---|---|---|
| 0,0–1,2 | H1: pernas pra cima, ele segurando (ad315_g1) | título no centro: "Sentada 1… e a 3 ele não aguenta" |
| 1,2–2,0 | lótus abraçados (ad315_b1) | número em caixinha: "1" |
| 2,0–2,8 | inclinada pra trás (ad315_b2) | "3" |
| 2,8–3,6 | continua a 3 | "tem sentada extra" (serifa) |
| 3,6–4,6 | rebolado em círculo (ad315_b3) | "extra: a Sentada da Afrodite" |
| 4,6–7,6 | CTA (ad315_cta) | "Clica aqui em Saiba mais que eu vou te mostrar todas na prática, a 2 e a extra" |

## Ordem do processo

1. Animar as cenas do H1 dos 3 ADs (o AD313 já está na fila).
2. Conferir cada clipe quadro a quadro (posição, rosto, mãos e pernas, sem texto da IA). Clipe ruim: regerar.
3. Montar e renderizar só os H1 na Lambda; revisar lado a lado com a referência e dar nota (quem dá a nota não é quem editou).
4. Com nota ≥ 8 e ok do Igor: animar os ganchos 2 e 3 e renderizar H2/H3.
