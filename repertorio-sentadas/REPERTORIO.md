# Repertório de sentadas (SDA) para geração com IA

Objetivo: cada posição tem uma ficha fixa (geometria do corpo, movimento, câmera e prompt), para a IA reproduzir
sempre igual e não inventar. Tudo encenado e com roupa, no nível dos takes que a Vanessa já grava.

## Como a IA usa isso (para ela não viajar)

1. **Imagem primeiro.** Gerar o quadro inicial da posição com Qwen-Image (rosto da Vanessa pelo Qwen-Image-Edit), usando o
   boneco `controle/<id>_manequim.mp4` como guia de layout. A imagem trava a posição.
2. **Depois o vídeo.** Animar esse quadro no H3 (imagem para vídeo) com o prompt de movimento da ficha. A IA só precisa
   mexer o quadril no ritmo descrito, e a posição já está pronta.
3. **Se a IA desviar:** usar o esqueleto `controle/<id>.mp4` (padrão OpenPose) como vídeo de controle no Wan VACE / Fun
   Control do WanGP, junto da imagem da Vanessa. Ela passa a seguir o esqueleto quadro a quadro.

Arquivos: `poses.py` gera tudo (`python3 poses.py controle`). Para cada posição há um `<id>.mp4` (esqueleto, fundo
preto, para a IA) e um `<id>_manequim.mp4` (boneco rosa = ela, azul = ele, para gente ver). A grade com todas as
posições fica em `controle/repertorio_preview.mp4`. Vídeos em 480x832, 24 fps, 5 s, vista de lado.

## Fichas

Padrão de roupa e cenário em todas: ela de shorts curto e top (ou lingerie com robe); ele de bermuda e camiseta. Quarto
claro, cama de casal com lençol branco. A câmera de lado ou na diagonal mostra o movimento sem nada explícito.

| # | Posição | Nome que aparece em guias / Kama Sutra | Corpo | Movimento | Câmera |
|---|---|---|---|---|---|
| 1 | Clássica de frente | "Amazona", "cowgirl" | Ele deitado de barriga pra cima. Ela ajoelhada por cima, de frente pra ele, tronco reto | Sobe e desce | Lateral, altura da cama |
| 2 | De costas | "Amazona invertida", "reverse cowgirl" | Ela de costas pra ele, olhando pros pés dele, mãos nas coxas dele | Sobe e desce, tronco um pouco inclinado | Lateral ou por trás dela (de costas) |
| 3 | Agachada | "Rã", "cócoras" | Ela de cócoras, com os pés apoiados na cama dos lados dele e as mãos nos joelhos | Sobe e desce amplo | Lateral |
| 4 | Inclinada pra frente | "Amazona deitada" | Ela com o peito perto do dele e as mãos na cama ao lado dos ombros dele | Vai e vem do quadril | Lateral, um pouco de cima |
| 5 | Inclinada pra trás | "Amazona reclinada" | Ele com os joelhos dobrados. Ela inclina o tronco pra trás e apoia as mãos nos joelhos dele | Balanço curto | Lateral |
| 6 | Rebolado em círculo | "Sentada da Afrodite" (movimento do produto) | Como a clássica, com as mãos no cabelo | Quadril desenha um círculo | Lateral / diagonal |
| 7 | Lótus | "Lótus", "Yab-Yum" (Kama Sutra) | Ele sentado de pernas cruzadas. Ela no colo, de frente, com as pernas em volta dele, abraçados | Balanço lento, rosto colado | Lateral, plano médio |
| 8 | Na cadeira, de frente | "Cadeira", "trono" | Ele sentado na cadeira ou no sofá. Ela no colo de frente, com os pés no chão e as mãos nos ombros dele | Sobe e desce | Lateral / diagonal |
| 9 | Na cadeira, de costas | "Cadeira invertida" | Ele sentado. Ela de costas no colo, com as mãos nos joelhos dele | Sobe e desce, rebolado | Frontal pra ela ou lateral |

## Prompts (base para H3 / Qwen-Image)

Modelo (trocar o trecho de posição pela coluna "Corpo" e o de movimento pela coluna "Movimento"):

- **Imagem (Qwen-Image):** `foto realista vertical 9:16, quarto claro com cama de casal e lençol branco, casal encenando
  uma posição de sentada, vestidos: ela de shorts curto e top, ele de bermuda e camiseta. [CORPO]. Vista lateral na
  altura da cama, luz natural da janela, estilo vídeo de celular UGC, sem texto na imagem.`
- **Vídeo (H3, integrated_multimodal_description):** `Mantém exatamente a posição da imagem. [MOVIMENTO] em ritmo
  constante, durante todo o vídeo, sem trocar de posição. Ela olha pra câmera e dá um sorriso no fim. Câmera parada,
  celular no tripé.`
- **Som (overall_soundscape):** `rangido de cama de madeira no ritmo do movimento, lençol se mexendo, respiração dos
  dois, ambiente de quarto silencioso`. Precisa vir descrito explícito: no primeiro teste o H3 saiu mudo.
- Sem música, legenda ou texto da IA. Texto e legenda entram só na montagem (regra da edição).

## Pendente

- Posições com nome de meme ("canguru perneta", "borboleta paraguaia" etc.): não são de guias conhecidos, então
  não dá pra adivinhar a geometria. É preciso descrever ou mandar referência de cada uma, e aí entra uma ficha e um boneco novos aqui.
- Validar cada ficha gerando 1 vídeo de teste no H3 antes de usar em remessa.
