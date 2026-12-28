# Regras do Igor (valem em toda sessão)

## Produto/oferta só se faz pela esteira de Ofertas (Igor, 16/11)
"Sempre que eu te passar um produto, uma ideia, e a gente puser a mão na massa, todas as etapas lá de Ofertas têm que
ser preenchidas. Produto só pode ser feito se seguir as etapas."

- Todo produto, oferta ou ideia que vira trabalho entra PRIMEIRO na esteira de Ofertas do tgtracker
  (`esteira_ofertas` + `lab_ofertas`, Supabase `ahliaembcalfrpmauwpk`) e passa por TODAS as etapas da tela, na ordem:
  Análise (anúncios, funil, mecanismo, checkout) → Modelar (comparativo, comentários/voz do público, ângulos,
  benchmark) → Escrita (esteira de valor, oferta, copy) → No ar (funil/página/fluxo, entregável) → Produção
  (takes, edição, render, revisão).
- Nada de produzir criativo, página, fluxo ou entregável "por fora" antes da etapa correspondente ficar pronta. A
  etapa de produção usa a copy e a oferta aprovadas nas etapas anteriores, nunca um brief paralelo.
- Se algo travar (robô, fila, limite), destrave a esteira (máquina 24h, fila de IA) em vez de pular etapa.
- Se, por urgência, algo for feito fora da esteira, grave o resultado na etapa correspondente da oferta (para a tela
  mostrar) e alinhe com o que a esteira produzir depois. Isso é exceção, não caminho.
- O que a tela mostra é a verdade: oferta "pronta" = todas as etapas preenchidas e revisadas.
- Vale para PRODUTO NOVO (Igor, 30/11: "a esteira é só de novos produtos"). Criativo novo para produto que já existe
  no Creative Lab (ex.: modelar anúncios de concorrente para o DanceGo/DGO) não passa pela esteira: vira remessa nova
  no Creative Lab, com os criativos de referência mapeados na aba "<COD> Spy".
- Produto novo também nasce no Creative Lab (Igor, 16/11: "não criou o produto em creative lab também"): uma linha em
  `lab_produtos` (código de 3 letras, nome, cor, as 10 abas "<COD> Briefing… <COD> Takes", pasta no Drive "<COD>-BR -
  ANÚNCIOS" ao lado das outras) para cada usuário que tem os outros produtos, e `etapas.producao.produto_takes` da oferta
  apontando para esse código.

## Criativos: formato misto, coisa real é real, copy modelada do mesmo nicho (Igor, 17/11)
Lição da leva 2 do Sobrevivente, reprovada: "fez todos em animação, tudo imagem de IA, até os galões de água… isso tem
que ser coisa real… a copy também não ficou boa… a gente tá usando a inteligência da dissecação?"

- Formatos mistos: dos 10 vídeos, no máximo 2 ou 3 em animação, e só quando a ficha do formato pedir. "Prioridade para
  animação" quer dizer incluir algumas, não fazer todas.
- O que a copy fala de concreto (água, galão, feijão, despensa, luz apagando, mercado) aparece REAL: take filmado ou
  minerado (banco/Creative Lab), literal da fala. Imagem de IA só para persona/UGC encenado ou cena impossível de filmar.
- Cada vídeo segue o formato da ficha aprovada na etapa Criativos (b-roll real, mãos, UGC, tela do app, podcast, 3D).
  Faltou crédito ou take: pare e avise; nunca converta tudo para animação por conta própria.
- Copy: modelar gancho, estrutura e CTA de anúncios VALIDADOS DO MESMO NICHO (dias no ar, cópias ativas), lidos na base
  de dissecação da Spy Library desse nicho, de várias ofertas. Nunca estrutura de outro nicho (nutrição/fitness para
  sobrevivência). Nada genérico tipo "são 150 projetos, toca em Saiba mais".
- O render usa a copy aprovada literal: não reescrever gancho nem cortar fora da esteira. Revisão com nota abaixo de 8
  não vai para produção.
- Nome do produto: comparar com os nomes das ofertas que escalam no nicho e trazer 3 a 5 opções para o Igor escolher.
- As mesmas regras estão gravadas para os agentes (`ofertas_time_eventos` tipo `pedido_do_dono` nos cargos criativos,
  copy, estrategia, edicao, takes) e na máquina de render (`app_config.render_maquina_prompt`, "REGRA DO DONO 17/11").

## Mineração e dissecação: sobrevivência = só infoproduto (Igor, 17/11)
"Tem muita oferta de sobrevivência que foi minerada que não é infoproduto."

- Ao minerar/classificar (`lab_spy_achados`): produto físico (kit, lanterna, bateria, comida pronta) vai como
  "Produto físico"; arbitragem/advertorial como "Advertorial"; marca fora do tema (streaming, banco, ONG, imobiliária)
  fica sem nicho.
- Para modelar copy e criativos, a base de dissecação usa só infoproduto do nicho (ebook, app, curso, guia, método).
- Regra gravada para os agentes em `ofertas_time_eventos` (`pedido_do_dono`, chaves `nicho` e `analise`).

## Oferta de aplicativo é "App", nunca X1 (Igor, 30/11)
"O link de destino dela leva pro Google Play… então ele é um aplicativo… gravar isso como regra… e não descartar."

- Anúncio que leva para a Google Play, a App Store ou outra loja de app (ou "instale/baixe o app") = categoria "App"
  na Spy Library e no garimpo (`src/components/spy/funis.ts` no tgtracker), nunca X1 nem Página.
- App é infoproduto: não descartar; gravar o link da loja como destino e usar na base de dissecação do nicho.
- Gravado na skill tg-mineracao (e na cópia `app_config.skill_minerador_spy`) e para os agentes
  (`ofertas_time_eventos` `pedido_do_dono`, chaves `nicho` e `analise`).

## Criativo de produto existente sai como remessa no Creative Lab; DGO fala Zumba (Igor, 30/11)
"Vc criou a remessa no creative lab, no modelo de briefing padrão com o documento no docs? Esse é o processo, não me mandar aqui." / "Quero usar o nome ZUMBA… o que mais escalamos falava de zumba."

- Anúncio novo para produto que já existe = remessa no Creative Lab pela TG Copy (enviar_documento.py: Google Doc da
  remessa + linhas em Criativos IA / Remessas IA), feita pela máquina 24h (tarefa `gerar_remessa`). Rascunho no chat
  ou em doc à parte é só para revisão, nunca a entrega.
- DanceGo (DGO): usar "Zumba" nos criativos ("Desafio de Zumba de 28 Dias do DanceGo").
- O produto se chama DanceGo (Igor, 01/12: "o nome do app é DanceGo, zumba é só mecanismo"), nunca "Zumba Fit", no
  Creative Lab e nos criativos. Remessas novas do DGO vão em Meu Drive/BLACK/Produtos/DANCE GO/0- ESTRATEGIAS NOVAS
  DEZ 25/Anuncios Editados/R<n> e as estratégias novas recomeçam em R1/AD001 (a R9/AD871-878 virou R1/AD001-008).
- Briefing padrão da remessa (Igor, 30/11: "deixa somente ângulo, formato, avatar, cenário, instruções gerais e a copy"):
  o TEMPLATE BRIEFING ANÚNCIOS (Drive, id 1Z4o1ApzG3DvYx2gSrBq52hHnOTfV5sCBjWwMWd-4MBk) não tem mais Cluster, Fatia de
  Público nem Nível de Consciência (backup: "TEMPLATE BRIEFING ANÚNCIOS (backup antes de simplificar, 30-11)"). Vale para
  todos os produtos; o Apps Script pula campo que não acha no template.
- Tipo e Referência no briefing (Igor, 28/12): logo abaixo do título, "Tipo" (Lapidação = lapidar criativo nosso;
  Novo = copy do zero; Modelado = de concorrente ou de criativo nosso; Novos hooks; Troca formato) e "Referência"
  (nome do criativo com o link no nome; "—" no Novo). Template e R65 do SDA já têm; o gerador é o Apps Script v43 +
  scripts/tipo_criativo.py da criativos-sda. O seletor (menu suspenso) do Tipo só se cria à mão: a API do Google não cria.
- Ângulo no briefing é curto e direto, 2 a 6 palavras, sem travessão (Igor, 30/11): "top 3 passos", "marido perdeu
  tesão no casamento", "o vestido que não entrava".
- Formato no briefing é só o nome, 1 a 4 palavras, sem descrição nem duração (Igor, 30/11): "novela 3D", "UGC da
  expert", "talking head", "animação 2D". O detalhe vai nas instruções gerais.
- Instruções de edição do briefing (Igor, 30/11): simples, cada linha é o que aparece na tela, presa à fala e ao que o
  concorrente modelado faz; gancho visual de 1 a 3 linhas; instruções gerais só REFERÊNCIA + DURAÇÃO + ATENÇÃO.
  Texto das edições em Arial 11, sem negrito, fundo amarelo, centralizado, com linha em branco antes e depois.

## Geração com IA = Google (Veo 3 / Nano Banana Pro), não Higgsfield (Igor, 30/11)
"Qualquer geração de vídeo ou imagem agora pode jogar no Veo 3 ao invés do Higgsfield… lá é de graça." (e o editor
Vitor: imagem ilimitada no Nano Banana Pro)

- Vídeo de IA: Veo 3. Imagem de IA: Nano Banana Pro. No Google (Flow / Gemini) logado no Chrome da máquina 24h, sempre no
  modo "Lower priority" (ilimitado, sem crédito). Higgsfield só se o Google não fizer (ex.: lip sync), avisando o gasto.
- Gravado em `app_config.render_maquina_prompt` e para os agentes (criativos, edicao, takes).
- Copy com personagens (novela): "Mari:", "(outra noite)", "CTA DO MEIO:" e placeholders são instrução, nunca vão pro áudio.

## Voz do público no Creative Lab; oferta no dossiê cria o produto sozinha (Igor, 30/11)
"Na aba de creative lab não tem uma aba com essa pesquisa e com os ângulos extraídos… produto que entrou na aba ofertas e
foi pro dossiê cria o produto automaticamente no creative lab."

- Creative Lab → Produtos → "Voz do público": mostra o estudo de voz da esteira (oferta com `producao.produto_takes` = o
  produto) e os estudos pedidos ali (botão "Pedir estudo de voz" → `lab_voz_pedir` → tarefa `voz_produto` na máquina 24h,
  skill TG Voz; resultado em `lab_voz`). Vale para produto novo e para produto que já existe.
- Oferta em `lab_ofertas` que chega em dossie/plano_aprovado/producao sem `produto_destino`: herda o `produto_takes` da
  esteira ou abre tarefa `criar_produto` (Sistema → "Novo produto" na Biblioteca de Ângulos, `produtos.py sincronizar`,
  Briefing/Produto/Público preenchidos pelo dossiê). Trigger `lab_oferta_cria_produto`.

## Processo da edição: plano de takes, H1 primeiro, nota de quem não editou (Igor, 01/12)
Lição da R9 do DanceGo, reprovada: "não fez a conferência frame a frame… não planejou a edição com base na copy… não
buscou takes… quem era pra falar era a gordinha e falou a magra".

- Tarefa de produção da máquina segue a TG Edição inteira ("Processo obrigatório da edição"); instrução de tarefa
  nunca passa por cima dos passos da skill.
- Plano de takes antes de editar: frase por frase, o take literal da fala, QUEM fala (voz do personagem que está na
  tela) e o que aparece; frase de demonstração mostra a pessoa fazendo. O plano é aprovado antes do render.
- Banco saturado ou sem take literal: minerar takes novos antes. DanceGo (só DGO): takes de dança novos, virais de
  TikTok/Instagram, de criadoras de fora do Brasil; nossos só os que o Igor separar.
- Take minerado entra em `lab_takes_minerados` como pendente (Creative Lab > Takes > Minerados) e só vai para o banco
  depois da aprovação do Igor (Igor, 01/12: "os takes deviam estar em minerados… toda hora vc pula processos").
- H1 primeiro, conferência quadro a quadro, depois H2/H3. A nota é de quem não editou (Claude revisando ou o Igor);
  autoavaliação da máquina não conta.
- 2D por código (Motion Pro/HyperFrames), nunca 2D do Veo nem pixel art; 3D (novela) no Veo; montagem no modelo do
  Mayk.
- Legenda e texto só na montagem: Veo/Nano Banana sempre sem texto, legenda ou nomes na tela; cena com texto da IA é
  recortada ou regerada (as legendas das animações da R9 saíram todas erradas).
- Legenda em posição fixa o vídeo inteiro (faixa central-baixa do padrão do Mayk), nunca sobe/desce entre trechos; onde
  cobriria app, antes/depois ou rosto, some naquele trecho (Igor, 01/12: "legendas em cima, embaixo, todas erradas").
- App no criativo só no CTA, ~3 s no total; 2D só se o briefing pedir e com qualidade profissional (Igor, 01/12, AD001:
  "o formato todo, app demais e 2D fraco"). Revisão compara lado a lado com o concorrente modelado antes de dar nota.
- Expert atual do DGO (a dos avatares): voz da MONIQUE no ElevenLabs (clone "Monique - Zumba Fit (AD001 AD077)"),
  nunca Dani nem voz do Veo. Há outra expert para o DGO que o Igor vai passar.
- Onde roda (Igor, 01/12): a máquina 24h só toca a fila e planeja/gera/monta; o render final vai para o Remotion Lambda da
  AWS (São Paulo, concorrência 1.000, `--paralelo` da skill Criativos SDA), nunca render inteiro local na máquina.
- Gravado em skills/tg-edicao e tg-takes (gerar_skills_tg.py), `app_config.render_maquina_prompt` e
  `ofertas_time_eventos` (edicao, takes, criativos).

## Onde cada coisa roda (Igor, 01/12)
"A renderização de criativo não vai para a máquina 24 horas porque ela é fraca… tudo que é renderização vai para esse
servidor de 1000 de processamento."

- **Este terminal (Claude Code na nuvem, ligado ao GitHub e ao sistema do TG):** é onde o Igor conversa. Daqui se mexe no
  tgtracker/Supabase e nas skills. Mudança de skill feita aqui só vale quando é publicada no GitHub da skill e chega na
  máquina 24h (git pull / pacote skills_tg.json); não basta mudar aqui.
- **Máquina 24h (VPS da AWS, t3.medium, 2 vCPU, Claude instalado):** substitui o PC do Igor para o que precisa de máquina
  ligada: tocar a fila (`maquina_tarefas`), abrir o Chrome (TikTok, Instagram, Flow/Veo, Drive), minerar e baixar takes,
  planejar, gerar voz/IA e montar o JSON da edição. Não é para render.
- **Reedição = cópia exata do original + só o que o Igor apontou** (Igor, 28/12, AD287/AD317/AD279: "era pra fazer a
  exata cópia desse criativo, só inserir mais takes"): a base é o vídeo que está no ar (mesmo avatar, mesmo áudio, mesma
  edição, takes como inserts para trocar no editor). Nunca refazer do zero, trocar avatar, gerar voz ou aplicar regra nova
  que ele não pediu. Antes de criar a tarefa, confirme com ele qual vídeo é o original.
  - Na cópia exata, a legenda e os títulos estão queimados na base: todo insert recria a legenda e o título por cima, no
    mesmo estilo, senão somem (AD287/AD279, 28/12). Trecho da base em que a expert fica parada, olha pra cima, mexe no
    celular ou não gesticula é coberto por take (ou trocado por trecho bom do mesmo avatar).
  - PIII vale também na cópia exata (Igor 28/12: "todas as reedições com PIII"), medido no áudio final.
- **Erros do editor de 28/12 que não podem voltar** (Igor: "foram erros que têm que ser corrigidos"):
  - card criado à mão em `lab_edicoes` tem `anuncio` igual ao nome do roteiro (ex.: "SDA AD279 REED"); o editor agora
    acha também por `previa.roteiro_arquivo` (criativos-sda 584ebc6). Aprovar card sem "|maquina-" na chave não abria
    o render final (AD317 H9 REED, 28/12; Igor: "independente de onde eu abrir a tarefa, tem que abrir correta"): o
    gatilho `lab_edicao_decisao_maquina` vale para todo card, venha de onde vier, e acha a tarefa da prévia por
    `previa.tarefa_id`, pelo id na chave ou pelo `pedido.lab_chave`; sem tarefa, o card vai para "erro" com o aviso
    (nunca fica parado em "esperando um PC"). Card criado à mão leva `previa.tarefa_id` e `pedido.lab_chave` na tarefa;
  - número de take novo sai do maior TK da aba "<PRODUTO> Takes", e o catálogo do editor sincroniza com ela a cada
    minuto (185f135). O TK 411 repetido veio do catálogo da máquina parado no 409;
  - cópia exata montada pela máquina não pode gravar os tempos do corpo contando o hook (linha do tempo +6 s e troca no
    trecho errado). Correção pedida nas tarefas b9e19e9c / 964ad05d.
- **Correção de tarefa que a máquina já pegou** (lição de 28/12, AD317 H9 saiu com o avatar errado): editar o `pedido`
  de uma tarefa em "fazendo" não chega na máquina, porque ela lê o pedido só no início. Correção vira tarefa NOVA (ajuste no
  mesmo card) ou espera a prévia e vai como "Pedir ajuste"; nunca diga ao Igor que a correção está valendo sem isso.
- **Não publicar no main da criativos-sda com tarefa rodando na máquina** (28/12: os pushes das 18h31 e 19h02 derrubaram
  o AD287 REED duas vezes, os renders do AD350/351/352 e as prévias do ZEL, que voltaram pra fila e recomeçaram; Igor:
  "voltou pra fila meu deus"). Antes do push, `select … from maquina_tarefas where estado='fazendo'`: se tiver tarefa
  longa (prévia, render, lip sync), espere ela terminar ou combine o horário com o Igor. Mudança de código fica num branch
  até a janela livre. Causa achada (diagnóstico b32a4676): o `pgrep -f "painel_lab.py atender"` do render_maquina_script
  casava com o prompt das tarefas e mandava SIGTERM; corrigido às 19h30 UTC (padrão ancorado no python, adotado). Depois de
  publicar, conferir que nenhuma tarefa caiu com "saida 143".
- **Cor do lip sync** (28/12, AD352 desbotado): take de iPhone é HDR (HLG/bt2020) e o DreamFace apaga a marcação de cor.
  `producao.igualar_cor` (no `sincronizar` e no `lipsync_curto cortar`) recoloca a marcação da base e confere 5 quadros;
  se não bater, para. Na revisão do final, comparar a cor com a prévia aprovada.
- **Card aprovado abre a pasta de Aprovados da remessa** (Igor 28/12, R65: "toda vez eu tenho que te corrigir isso…
  grava isso"): todo card de criativo tem o link da pasta da remessa ("Pasta da remessa …"); sem ele o gatilho
  `lab_edicao_organiza_pasta` não organizava (AD350/AD351 ficaram fora de Aprovados). Agora o gatilho acha a pasta no
  resultado das tarefas do card (`pasta_remessa`/`pasta_drive`), grava o link e cria a tarefa `organizar_remessa`, que
  devolve `aprovados_url`; o gatilho `lab_organizar_link_aprovados` grava "Pasta Aprovados" nos cards aprovados dessa
  pasta, e o botão "Abrir pasta no Drive" abre ela.
- **Publicar o tgtracker daqui** (28/12): produção = projeto Vercel `tgtracker-novo` a partir do branch
  `claude/affectionate-wozniak-9f6kkl` (vários terminais publicam dele: commit em cima do último, sem force). Push e
  redeploy são cancelados pelo "Ignored Build Step"; publica com o conector da Vercel `create_deployment` (target
  production, gitSource do branch + sha) passando `projectSettings.commandForIgnoringBuildStep: "exit 1"`. Edge function:
  `gh api -X POST repos/Bryan-marxt/tgtracker/actions/workflows/deploy-esteira.yml/dispatches -f ref=<branch>
  -f 'inputs[funcoes]=creative-lab'`. Editor/prévia do Lab = bundles de criativos-sda edicao/painel em
  public/creative-lab-painel e public/creative-lab-previa (nome com data, index.html apontando).
- **Render (Remotion Lambda da AWS, São Paulo, concorrência 1.000):** todo render de criativo vai para lá
  (`edicao.py render … --nuvem` ou `--paralelo`, passo a passo em references/edicao.md da Criativos SDA). Na máquina 24h,
  só `npx remotion still` para conferir quadros. Chave em `chaves/aws.txt` da skill, nunca no GitHub.
