# SDA AD050 H1 AD VANESSA: oxigenação (hooks novos, cenas de IA, body reeditado, formatos)

RASCUNHO para o Igor aprovar. Nada foi gravado no Supabase, no Drive nem na fila. Sem commit.

---

## 1. Skill usada e arquivos abertos

**Skill:** Criativos SDA (`/home/user/criativos-sda`), nos modos "Só hooks novos pra um anúncio que já existe",
"Lapidar" (regra da emenda) e "Adaptar uma copy validada pra um formato novo".

Arquivos lidos:
- `SKILL.md` (seções Lapidar, Adaptar formato, Editar, Outros pedidos)
- `references/lapidar.md`, `references/adaptar-formato.md`, `references/modelos-de-formato.md`, `references/voz-e-regras.md`,
  `references/regras-de-edicao.md`, `references/angulos-na-copy.md`, `references/voz-publico.md` (banco de alavancas)
- `references/modelos-formato/` (listei: exemplo-expert-aluna, exemplo-faca-isso; são do DGO, nenhum modelo pronto serve ao SDA)
- `references/produtos/SDA/indice.md`, `validados/d7c2994b-sda-ad050-h1-ad-vanessa.md`,
  `dissecagens/f86e9546-sda-ad050-h1/dissecagem.md` (linha do tempo quadro a quadro do vídeo validado),
  dissecagens Spy 2, 4, 5 e 8 (orgânicos do nicho), `avatares.md`
- `references/base/estruturas.md` (copy original + estrutura invisível de 75 funções), `formatos.md`, `hooks-visuais.md`,
  `formatos-novos.md` (índice + Tela dividida, Fala e Faz, Top 5, Tela verde, Corte de Podcast, ASMR)
- `skills/tg-copy/SKILL.md` e `skills/tg-edicao/SKILL.md` (só os tópicos de hook, revisão e processo)
- `historico/2026-10-22_1930_SDA_R55_AD279-AD302.json` e os outros lotes que citam o AD050 (checagem de repetição)
- Supabase `ahliaembcalfrpmauwpk` (só leitura): `lab_validados` do AD050 (estrutura: copy_original de 3.859 caracteres,
  confere com a planilha; hook; formato) e `lab_spy_conteudos` produto SDA, `comentarios_top`
- Material de apoio: `sda-plano-copyos.md` (5.4, P16 a P20 e flags) e `sda-plano-copy-senior.md` (5.4)

---

## 2. Leitura do AD050

### Por que ele vendeu
1. **Gancho visual que para o dedo:** nos primeiros 5 s a Vanessa faz 3 sentadas na cama, sozinha, de camisola branca,
   em cortes secos de ~1,5 s (0,2 / 1,6 / 3,37 / 5,07 s). É o único validado que abre com a própria expert demonstrando.
   Corpo em movimento + rosto conhecido + roupa "tampada" = chamativo sem ser reprovável.
2. **Promessa em lista com autoridade real:** "três posições" (número fechado, dá pra contar) + "garotas de programa"
   (tabu + autoridade emprestada). E a autoridade não é emprestada: a Vanessa foi garota de programa. O público sente.
3. **Loop aberto que nunca fecha no anúncio:** ela fala da 1ª, da 2ª, anuncia a 3ª ("nem 10% das mulheres usam"),
   adia a 3ª ("antes que eu te ensine...", "a última posição que eu vou te mostrar...") e a 3ª só existe na aula.
   O vídeo inteiro é uma dívida de curiosidade; o clique é o pagamento.
4. **Três CTAs no meio** (126 s, 188 s e o fim) + quebra de objeção de corpo em linguagem de amiga ("celulitinha",
   "celulitão", "pijaminha velho") + fecho black ("derrubada", "as pessoas denunciam", "quente demais").
5. **Formato orgânico:** quarto real, câmera parada, jump cut, legenda branca palavra a palavra no terço inferior,
   sem música. Parece post, não anúncio.

Observação: a ficha diz ~4min41 (703 palavras a 150 ppm), mas o vídeo real tem **252,9 s (4min13)** pela dissecagem.

### O que é intocável
- A copy de "Essa aqui é pra você, tá?" até "Toca no botão agora!", palavra por palavra (regra do dono e da lapidação).
- O loop da 3ª posição: **nunca mostrar a 3ª posição** em insert nenhum. Mostrar mata a curiosidade que vende a aula.
- Os elementos da oferta como estão (gratuita, sem filtro, explícita, derrubada, denunciam).
- O nível de ousadia: o teto é o da copy validada; no visual, "sensual, não pornográfico", ela sozinha e vestida.

### Onde dá para oxigenar
- **Os primeiros ~9 s** (hook visual + a primeira frase falada). É o que cansa primeiro. Truque de produção: o vídeo
  validado tem um corte seco exatamente em **9,00 s**, onde começa "Essa aqui é pra você, tá?". Todo hook novo emenda
  ali e o resto do vídeo é o arquivo validado, sem regravar nada.
- **O visual do body:** inserts curtos de IA nas frases que apontam para imagem ("por cima", "essa outra aqui", "essa
  posição aqui", "o ângulo e o olhar", "pijaminha velho") e quebra do take de 31,9 s (140,5 a 172,4 s).
- **O cenário do body** (regravação em outros cômodos), **o tamanho** (versão cortada) e **o formato**.

### Já testado com essa copy (não repetir)
O R55 (22/10) já trocou o AD050 para 8 formatos: demonstração com atriz (AD287), arrume-se comigo (AD288), Top 3
(AD289), fundo verde (AD290), B-roll em off (AD291), caixinha + fundo verde (AD292), tela dividida (AD293) e narrador
(AD294), com 24 hooks. Os hooks e formatos abaixo foram conferidos contra esses (o `cobertura.py` não roda neste
ambiente: "produto SDA não configurado"; a checagem foi feita à mão no histórico).

### Crítica do material de apoio
- **Aproveitável:** P17 ("a única aula que você vai assistir até o fim", do comentário "única aula q eu presto atenção",
  3.462 curtidas) e o H1 da copy-senior ("Achava que arrasava na cama?") ficam como reserva. Não usei literal para não
  duplicar o que as outras skills já entregaram.
- **Fere a regra deste brief:** P19 e os bodies B1/B2 da copy-senior **reescrevem o body** validado. Aqui o body é literal.
- **Promessa que o body não sustenta:** P16 e P19 mudam a promessa para o prazer dela ("Ele que lute pra acompanhar",
  "ele só chega depois de você"). O body do AD050 é sobre ele ficar maluco e ela dominar; a entrada promete uma coisa
  e o vídeo entrega outra.
- **Pendências (não usei como fato novo):** "sentada que cansa menos" (o comentário "FICAMOS TODA DOLORIDA NAS
  COXAS", 9.217 curtidas, é a alavanca mais forte do banco, mas só vira hook se o Igor confirmar que a aula ensina isso)
  e "a aula já foi derrubada" (fica só onde já está na copy; nenhum hook diz que ESTE vídeo foi derrubado).

---

## 3. Banco de cenas de IA da Vanessa (hook e inserts)

Regras de geração para todas as cenas:
- **Rosto:** imagem de referência = quadro limpo da Vanessa de frente dos avatares (TAKE 009, robe vermelho de renda,
  ou TAKE 012). Rabo de cavalo alto, batom vermelho, como no validado.
- **Fluxo:** Nano Banana Pro (4 variações por cena, escolhe 1) → Veo 3.1 com a imagem como quadro inicial (8 s,
  4 saídas) → do vídeo de 8 s saem 1 ou 2 cortes de 1,2 a 1,8 s. Flow em "Lower priority".
- **Sempre:** ela sozinha, vestida, 1 cenário, 1 movimento. Sem pernas para o alto (deu erro de posição no teste de
  04/12). Folha a 4 quadros/s em cada cena para pegar cabeça girando ou mão deformada.
- **Fim de todo prompt:** `No captions, no subtitles, no on-screen text, no names, no logos.`

Prefixo de imagem (vale para todas): *"Same woman as the reference photo (same face, high ponytail, red lipstick).
Photorealistic, vertical 9:16, smartphone UGC look, real Brazilian home, warm lamp light, solo, fully clothed."*

| # | Cenário | Roupa | Movimento / posição (1 linha) | Enquadramento | Prompt de imagem (Nano Banana Pro) | Prompt de movimento (Veo) |
|---|---|---|---|---|---|---|
| C01 | Cama de casal, travesseiro (homenagem ao validado) | camisola de cetim branca até a coxa, alça larga | ajoelhada montada no travesseiro, quadril vai e volta devagar | plano médio, 3/4 lateral, câmera na altura da cama | *Kneeling astride a white pillow on a double bed, white satin knee-length slip dress, hands on her thighs, looking at camera.* | *She slowly rocks her hips forward and back over the pillow, steady rhythm, confident smile, static camera. Sensual, not explicit.* |
| C02 | Beira da cama | vestido vermelho curto de malha | sentada na beira, sobe e desce o quadril devagar, mãos nos joelhos | plano americano frontal | *Sitting on the edge of the bed, short red knit dress, hands on her knees, leaning slightly forward.* | *She lifts and lowers her hips in a slow bounce on the mattress edge, eyes on camera, static camera.* |
| C03 | Cadeira de madeira sem braço, sala | body preto de manga longa + short preto de cintura alta | montada na cadeira de frente para o encosto, rebolado em círculo | perfil, plano médio | *Straddling a wooden chair facing the backrest, black long-sleeve bodysuit and high-waisted black shorts, forearms on the backrest.* | *She circles her hips slowly on the chair, turns her face to the camera and raises an eyebrow, static camera.* |
| C04 | Sofá da sala | legging preta + top de academia vinho | ajoelhada sobre a almofada do sofá, movimento de "oito" com o quadril | 3/4, câmera baixa | *Kneeling on a sofa cushion, black leggings and burgundy sports top, hands on the sofa back.* | *She draws a slow figure eight with her hips, looks over her shoulder at the camera, static low camera.* |
| C05 | Chão do quarto, tapete | conjunto canelado vermelho (calça + top) | de cócoras, mãos no chão, impulso de quadril para trás e para frente (estilo viral do Spy 4) | câmera no chão, frontal | *Squatting low on a bedroom rug, red ribbed lounge set, both palms on the floor, looking up at camera.* | *She pushes her hips back and forward in a short rhythmic motion, playful smile, camera on the floor, static.* |
| C06 | Cama, mãos na cabeceira | pijama de cetim vinho (camisa + short) | ajoelhada no travesseiro, mãos na cabeceira, rebolada lenta, vira o rosto e pisca | de costas 3/4, rosto aparecendo | *Kneeling on a pillow facing the headboard, burgundy satin pajama shirt and shorts, hands on the headboard.* | *She sways her hips slowly side to side, turns her face back to the camera and winks, static camera.* |
| C07 | Penteadeira com espelho | robe preto amarrado | sentada na banqueta, quadril em círculo pequeno, olha para o reflexo e depois para a câmera | por trás, rosto no espelho | *Sitting on a vanity stool in front of a mirror, black tied robe, her face visible in the mirror.* | *Small slow hip circles on the stool, she meets her own eyes in the mirror, then looks at the camera, static.* |
| C08 | Sala, bola de pilates | legging + regata preta | sentada na bola, quiques curtos e círculos | plano médio frontal | *Sitting on a large pilates ball in a living room, black leggings and black tank top, hands on her knees.* | *She bounces lightly on the ball, then rolls her hips in circles, laughing, static camera.* |
| C09 | Detalhe na cama (insert) | camisola branca (a mesma do C01) | close das mãos apertando o travesseiro, tecido se movendo no ritmo | close, sem rosto | *Close-up of a woman's hands gripping a white pillow on the bed, red nails, white satin fabric at the edge of frame.* | *Her fingers tighten and release on the pillow in a slow rhythm, fabric moving slightly, static macro shot.* |
| C10 | Cama, visto de baixo (olhar na hora H) | robe vermelho de renda (TAKE 009) | close do rosto dela por cima, olhando de cima para a câmera, morde o lábio | close, câmera baixa (ponto de vista dele) | *Close-up from below of her face looking down at the camera, red lace robe, ceiling lamp behind her.* | *She holds eye contact, slowly tilts her head and bites her lower lip, very subtle movement, static camera.* |
| C11 | Cozinha comum | camiseta larga cinza + short de algodão | sentada na cadeira da cozinha, rebolado curto, ri | plano médio frontal | *Sitting on a kitchen chair, oversized grey t-shirt and cotton shorts, simple Brazilian kitchen behind her.* | *She does a short hip roll on the chair and laughs at the camera, relaxed, static camera.* |
| C12 | Beira da cama (detalhe dos pés) | salto preto, vestido vermelho do C02 | pés apoiados no chão, calcanhares sobem e descem no ritmo da sentada | close das pernas, do joelho para baixo | *Close-up of her legs from the knee down, black heels on a wooden floor, red dress hem at the top.* | *Her heels lift and lower in a steady rhythm as if she were moving on the bed, static camera.* |

Prioridade de geração (as 6 que mais rendem): C01, C02, C03, C05, C06, C08. C09 a C12 são inserts.

---

## 4. Hooks novos

Como funciona cada hook (vale para todos):
- **Áudio:** a Vanessa grava só a frase nova (selfie de áudio, ~1 min para todos os hooks) no tom do validado, firme
  e debochado. Plano B: voz clonada dela na ElevenLabs (preset `sda`). Nunca voz do Veo.
- **Vídeo:** 0 a ~8 s = cenas de IA em cortes de 1,2 a 1,8 s (primeiro corte até 1,5 s), legenda branca palavra a
  palavra na faixa fixa central-baixa, como no validado. Em ~8 s: flash curto e entra o **validado a partir de 9,00 s**
  ("Essa aqui é pra você, tá?"), inteiro até o fim, com o CTA dele.
- **A emenda:** o hook troca só "As três posições mais usadas por garotas de programa que deixam os homens
  completamente maluco por elas." A última palavra do hook + "Essa aqui é pra você, tá?" foram lidas juntas, em voz alta.
- **Ângulo (briefing):** posições de garota de programa. **Formato:** talking head.

### HK1 · família pergunta · nota 9,0
**Falado:** "Sabe por que o homem paga caro por uma hora com uma garota de programa? Por causa de três posições que
quase nenhuma mulher faz em casa."
**Visual:** C02 (vestido vermelho, sobe e desce) em "Sabe por que" → C03 (cadeira) em "garota de programa" → corte na
contagem: C01, C06, C05, um por palavra em "três posições" e "quase nenhuma" → C09 em "em casa" → flash → validado 9,00 s.
**Por que 9,0:** pergunta que a mulher responde sozinha e não gosta da resposta; tom black sem ofender (a culpa não é
dela, é o que ela ainda não sabe); "quase nenhuma" está ancorado no "nem 10%" da própria copy; o hook se entende sem
contexto e entrega a vez para "Essa aqui é pra você" sem tropeço.

### HK2 · família lista (contagem sincronizada) · nota 8,8
**Falado:** "Primeira, segunda, terceira: são essas as três sentadas que as garotas de programa usam, e é por isso que
homem nenhum esquece uma garota de programa."
**Visual:** "Primeira" = C05 (cócoras, chão) · "segunda" = C08 (bola) · "terceira" = C03 (cadeira), cada palavra num
corte seco de ~1 s → C01 (travesseiro) e C10 (olhar de cima) no resto da frase → flash → validado 9,00 s.
**Por que 8,8:** é a mecânica do validado (lista de 3 com 3 cortes) levada ao limite: a fala conta e a tela mostra, o
que segura os 3 primeiros segundos. Perde um pouco porque a "terceira" aparece na tela; a cadeira é só um aperitivo,
nunca a 3ª posição do body (ver regra do loop).

### HK3 · família segredo (autoridade real) · nota 8,7
**Falado:** "Agora eu posso contar: as três posições que eu usava quando era garota de programa e que deixavam
qualquer homem gemendo o meu nome."
**Visual:** C07 (penteadeira, olhar no espelho) em "Agora eu posso contar" → C01, C06, C02 em cortes de 1,3 s na lista
→ C10 em "gemendo o meu nome" → flash → validado 9,00 s.
**Por que 8,7:** usa o ativo que nenhum concorrente tem (ela foi garota de programa, está no material); "gemendo o meu
nome" vem da alavanca "elas pedem pros homens gemerem" (1.600 curtidas) e fica no teto de ousadia dos validados.
Diferente do AD287 H2 ("Na época que eu era garota de programa..."): aqui o motor é o segredo liberado, não a memória.

### HK4 · família proibido · nota 8,8
**Falado:** "Essas três posições as garotas de programa nunca ensinam pra esposa de ninguém, porque são elas que
fazem o homem voltar."
**Visual:** C06 (pijama, de costas, pisca) em "Essas três posições" → C04 (sofá, oito) → C01 (travesseiro) em "nunca
ensinam" → C12 (pés, salto) em "fazem o homem voltar" → flash → validado 9,00 s.
**Por que 8,8:** proibido + rival sem culpar a mulher (a disputa é de poder, como manda o banco de alavancas);
"esposa de ninguém" é frase de amiga que conta fofoca. O pijama na abertura casa com o "pijaminha velho" do body.

### HK5 · família desafio · nota 8,6
**Falado:** "Faz uma dessas três posições de garota de programa hoje à noite, e amanhã me conta se ele ainda
conseguiu dormir virado pro lado."
**Visual:** C02 (beira da cama) em "Faz uma" → C01, C08, C03 em cortes de 1,2 s → C11 (cozinha, ri) em "amanhã me
conta" → flash → validado 9,00 s.
**Por que 8,6:** alavanca 1 do banco ("testa hoje e amanhã me conta"); a consequência é a dor que o body abre logo
depois ("ele dorme como se nada tivesse acontecido"), então hook e body se costuram sozinhos.

### HK6 · família comparação · nota 8,3
**Falado:** "Você faz papai e mamãe e reza pra ele não dormir. A garota de programa faz essas três posições, e ele é
que implora pra ficar."
**Visual:** C11 (cozinha, camiseta larga, ri sem graça) em "Você faz papai e mamãe" → corte seco para C02, C06, C05 em
"a garota de programa faz essas três posições" → C10 em "implora pra ficar" → flash → validado 9,00 s.
**Por que 8,3:** contraste visual imediato (a mulher comum x a sentada) e black na medida. Perde ponto porque o "Você
faz papai e mamãe" afirma algo sobre ela; tem gente que se ofende e rola.

### HK7 · família aviso · nota 8,2
**Falado:** "Coloca o fone, porque eu vou mostrar as três posições que as garotas de programa usam pra deixar homem
maluco, e não é pra sua sogra ouvir."
**Visual:** C10 (close, dedo nos lábios pedindo silêncio; variação do prompt: *she raises a finger to her lips*) em
"Coloca o fone" → C01, C03, C06 em cortes de 1,3 s → flash → validado 9,00 s.
**Por que 8,2:** vem de comentário real ("tava na frente da minha mãe com o volume no máximo", 767; "cadê as meninas
de fone?", 6.700) e cria cumplicidade. Para o dedo um pouco menos que os de cima porque o "coloca o fone" atrasa a
promessa para o 2º segundo; o visual tem que carregar.

### Cortados (abaixo de 8, não entregar)
- "As garotas de programa usam três posições que a esposa quase nunca usa. É por isso que ele paga por uma e dorme do
  lado da outra." · 7,5 · black demais: sugere que o marido dela sai com garota de programa e põe a culpa na conta dela.
- "Quantas vezes ele te olhou do jeito que olha uma garota de programa? Nenhuma? Então aprende as três posições que
  elas usam." · 7,4 · "Nenhuma?" é presunção e a emenda com "Essa aqui é pra você" fica redundante.

---

## 5. Body reeditado (mesma copy, palavra por palavra)

Tempos da dissecagem do vídeo validado. Insert de IA = no máximo 1,5 s, a voz dela continua, legenda fixa não se mexe.
**Regra do loop: nada de insert em "essa terceira posição" (85 a 99 s) nem em "a última posição que eu vou te mostrar"
(129,6 a 140,5 s).** Ali fica a Vanessa falando.

### Versão B1 · "mesmo vídeo, inserts novos" (zero regravação, a mais barata)
O validado inteiro; só entram inserts por cima.

| Tempo | Fala (literal) | Na tela |
|---|---|---|
| 23,9 s | "Porque quando você está por cima, com controle..." | C01 em "por cima" (1,5 s), volta Vanessa |
| 42,4 s | "E olha só, essa outra aqui é pra você se sentir muito poderosa" | C03 em "essa outra aqui" (1,5 s) |
| 67,6 s | "Então você usa essa posição aqui, que essa posição vira o jogo." | C06 em "essa posição aqui" (1,5 s) |
| 73,3 s | "E quando você muda também o ângulo e o olhar" | C07 (espelho) em "o ângulo e o olhar" (1,5 s) |
| 85 a 140 s | terceira posição, oferta, técnica de controle, CTA 1, "última posição" | só Vanessa (loop aberto) |
| ~155 s | "Esquece isso, porque não é sobre corpo." | C11 (cozinha, camiseta larga) 1,5 s: quebra o take de 31,9 s |
| ~160 s | "É sobre a forma como você usa o prazer a seu favor." | C08 (bola) 1,5 s |
| 204,3 s | "Sabe aquele pijaminha velho que você gosta de usar?" | C06 já usado: gerar variação C06b (mesmo pijama, sentada na beira da cama, rindo) |
| 212,9 s | "ativar o olhar na hora H, pra esse homem te obedecer" | C10 em "olhar na hora H" (1,5 s) |
| 235,4 s | "E nesse pacote de truques que eu ensino em cima da cama" | C09 (mãos no travesseiro) em "em cima da cama" |
| 242,9 s até o fim | urgência e CTA | só Vanessa, como está |

### Versão B2 · "passeio pela casa" (Vanessa regrava o body, um cômodo por bloco)
Uma tarde de gravação, teleprompter com a copy literal, mesmo robe vermelho de renda nos 4 cômodos (só o cenário
muda), câmera fixa no tripé, jump cut como no validado.

| Bloco (funções da estrutura) | Fala do começo ao fim do bloco | Onde | Inserts |
|---|---|---|---|
| Dor + posições 1 e 2 (3 a 25) | "Essa aqui é pra você, tá?" até "mais conectado a você, mais entregue, mais viciado." | Quarto, beira da cama (o validado) | C01 em "por cima", C03 em "essa outra aqui" |
| Raridade + oferta + controle + CTA 1 (26 a 37) | "E antes que eu te ensine essa terceira posição" até "enquanto essa técnica ainda está disponível." | Sala, no sofá, sentada de lado | nenhum (loop) |
| Última posição + objeção de corpo + CTA 2 (38 a 55) | "Aproveita a aula" até "enquanto essa aula está disponível." | Cozinha, encostada na bancada | C11 em "não é sobre corpo" |
| Celulite, pijama, olhar, truques, urgência (56 a 75) | "E além dessas posições suas lindas" até "Toca no botão agora!" | De volta ao quarto, de joelhos na cama | C06b em "pijaminha velho", C10 em "olhar na hora H", C09 em "em cima da cama" |

Por que pode render: cada troca de cômodo é um "reset" de atenção no ponto onde o validado desacelera (o take de
31,9 s), e o "em cima da cama" do fim volta para a cama, fechando o círculo.
Atenção na regravação: dizer a frase inteira, inclusive o tropeço "E além dessas posições suas lindas, e além dessa
posição sua linda" (é copy aprovada literal); se o Igor quiser limpar, decide ele.

### Versão cortada · ~3min20 (de 4min13), sem reescrever nada
Cortes de frases inteiras, emenda em jump cut (o formato já é todo em jump cut, o corte não aparece):
- **Corte A:** de "E essas três posições são só o começo." até "...e assiste enquanto essa aula está disponível."
  (funções 48 a 55; fim do take longo, ~169 s, até 193,4 s; conferir o ponto exato na forma de onda).
- **Corte B:** de "E além dessas posições suas lindas..." até "...pra esse homem te obedecer, amiga." (56 a 63;
  193,4 a 222,2 s).
- Emenda: "...É sobre a forma como você usa o prazer a seu favor." → "E olha só, chega de você transar só pra agradar,
  né amiga?". Lida em voz alta, soa como uma fala só.

O que se perde e por que dá: sai o CTA do meio nº 2 (fica o CTA 1 aos 126 s e o fecho completo), sai a repetição da
promessa ("muda a vida de qualquer mulher") e sai o tropeço "suas lindas / sua linda". A objeção de corpo continua
(funções 44 a 47) e fica o "chega de transar só pra agradar", que conversa com o comentário mais curtido do banco
("não sei pra que se esforçar tanto pra agradar homem", 7.436). Perde o "pijaminha velho": se a versão cortada ganhar,
testar depois uma cortada que troca o Corte B pelo bloco 64 a 68.

---

## 6. Formatos novos (nenhum repete os 8 do R55)

### F1 · Fala e Faz (formato 21 da aba): a Vanessa fala e demonstra
- **Como é:** a copy inteira em talking head, mas nas frases que apontam para imagem ("essa primeira posição", "essa
  outra aqui", "essa posição aqui", "o ângulo e o olhar") ela mesma faz o movimento na hora, vestida, numa cadeira ou
  na bola de pilates, e volta a falar. Parecido com os orgânicos do nicho (Spy 4 e 5: mulher falando para a câmera e
  fazendo o movimento no mesmo plano).
- **Por quê:** é o formato em que a copy do AD050 finalmente "cumpre" o que diz ("essa aqui", "essa posição aqui") sem
  atriz e sem IA. É o mais nativo e o mais simples de produzir com a expert.
- **O que muda na produção:** 1 cenário (sala com cadeira de madeira ou bola), 1 roupa (body preto + short, como C03),
  regravação da copy inteira com teleprompter, ~95% da copy mantida (só entra "ó" ou "assim" onde ela demonstra). A 3ª
  posição continua sem demonstração (loop). Hooks: H1 = hook original com ela fazendo as 3 sentadas reais; H2 e H3 =
  HK2 e HK5 deste documento, com cenas reais no lugar da IA.
- **Briefing:** Formato "fala e faz" · Ângulo "posições de garota de programa".

### F2 · Corte de podcast com headline fixa (ainda não testado com o AD050)
- **Como é:** a Vanessa como convidada, microfone na frente, câmera 3/4 olhando para o "apresentador" fora de quadro;
  headline fixa: "QUAIS POSIÇÕES AS GAROTAS DE PROGRAMA USAM?". Corte para câmera frontal quando ela fala com "a mulher
  que tá ouvindo". Inserts de IA (C01, C03, C06, C10) nas frases que apontam para imagem.
- **Por quê:** a própria skill indica podcast para copy longa tipo AD050; o tema "ex-garota de programa conta" tem cara
  de corte viral de podcast, o que justifica 4 minutos de atenção.
- **O que muda na fala (adaptar-formato.md, só onde a situação pede):** os CTAs viram "vou pedir pro pessoal deixar o
  link aqui embaixo, tem uma aula que eu gravei, gratuita, sem filtro..."; "Essa aqui é pra você, tá?" vira "E essa
  aqui é pra mulher que tá ouvindo a gente, tá?". O resto fica igual. Meta da skill: 70 a 95% mantido.
- **Produção:** 1 diária, 2 câmeras paradas (ou 1 câmera e duas tomadas), microfone de mesa de cenário.

### F3 · ASMR sussurrado (formato 40), na versão cortada
- **Como é:** close do rosto, microfone de lapela visível perto da boca, quarto à meia-luz; a Vanessa fala a copy
  cortada (~3min20) em sussurro, olhando para a câmera, com inserts de IA lentos (C09, C10, C01).
- **Por quê:** o banco de comentários mostra que elas assistem escondidas ("cadê as meninas de fone?", 6.700; "volume
  no máximo na frente da minha mãe", 767). O sussurro transforma o anúncio em segredo e combina com o HK7 ("Coloca o
  fone"). É o mais diferente visualmente de tudo que já rodou.
- **O que muda:** só a interpretação (sussurro) e o enquadramento; copy da versão cortada literal. Risco: retenção em
  sussurro longo é incerta; por isso só na versão cortada e na 2ª leva.

---

## 7. Plano de teste: as 5 primeiras variações

Primeira leva sem regravar nada (só hook novo + cenas de IA + validado a partir de 9,00 s), para subir em dias e não
em semanas. O AD050 H1 original continua no ar como controle.

| # | Variação | Por que primeiro |
|---|---|---|
| 1 | HK1 (pergunta "paga caro") + validado inteiro | maior nota; testa se o problema é o hook cansado |
| 2 | HK2 (contagem "primeira, segunda, terceira") + validado | o mais visual; testa se o banco de cenas de IA segura o 3 s melhor que o hook gravado |
| 3 | HK4 (proibido "esposa de ninguém") + validado | família e emoção diferentes das duas primeiras (rival/proibido) |
| 4 | HK1 + versão cortada (~3min20) | isola a variável tamanho com o mesmo hook da variação 1 |
| 5 | HK3 (segredo "gemendo o meu nome") + Body B1 (inserts novos) | testa autoridade real + body com inserts, que ainda não teve teste |

Leitura: hook rate (3 s), retenção aos 15 s e aos 60 s, CTR do botão e custo por lead/compra contra o AD050 original.
Hook que ganhar no 3 s vai para o Body B2 e para o formato F1 (2ª leva, com regravação); se a cortada empatar ou
ganhar em custo, F3 entra na 2ª leva.

---

## 8. Notas (resumo)

| Hook | Família | Nota | Entrega |
|---|---|---|---|
| HK1 · "Sabe por que o homem paga caro..." | pergunta | 9,0 | sim |
| HK2 · "Primeira, segunda, terceira..." | lista | 8,8 | sim |
| HK4 · "...nunca ensinam pra esposa de ninguém..." | proibido | 8,8 | sim |
| HK3 · "Agora eu posso contar..." | segredo | 8,7 | sim |
| HK5 · "Faz uma dessas três posições hoje à noite..." | desafio | 8,6 | sim |
| HK6 · "Você faz papai e mamãe e reza..." | comparação | 8,3 | sim |
| HK7 · "Coloca o fone..." | aviso | 8,2 | sim |
| "...ele paga por uma e dorme do lado da outra." | proibido | 7,5 | não |
| "Quantas vezes ele te olhou..." | pergunta | 7,4 | não |

Notas de quem escreveu (autoavaliação): valem como indicação; a nota que conta é a do Igor ou de um revisor que não
escreveu.

---

## O que não deu para fazer
- Não assisti ao vídeo validado (link do Drive); trabalhei pela dissecagem quadro a quadro (tempos e falas) e pela copy
  do banco. O ponto de emenda de 9,00 s e o fim do take longo (~169 s) precisam ser conferidos no arquivo.
- `scripts/cobertura.py` não roda aqui ("produto SDA não configurado"); a checagem de repetição foi feita à mão no
  `historico/` (R42, R48, R53, R55).
- Não gerei nenhuma cena (nada de Flow/Veo nesta tarefa) nem testei voz; os prompts precisam do teste de 4 variações.
- A tabela `lab_spy_conteudos` do SDA tem poucos comentários do tema "posições" (o grosso é sobre camisinha e vontade);
  usei os que servem e os do banco de alavancas da skill.
- Pendente com o Igor: se a aula ensina sentada que cansa menos (liberaria um hook com o comentário das coxas
  doloridas, 9.217 curtidas) e a confirmação de que a aula "já foi derrubada".
