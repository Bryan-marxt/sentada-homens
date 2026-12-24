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
- **Render (Remotion Lambda da AWS, São Paulo, concorrência 1.000):** todo render de criativo vai para lá
  (`edicao.py render … --nuvem` ou `--paralelo`, passo a passo em references/edicao.md da Criativos SDA). Na máquina 24h,
  só `npx remotion still` para conferir quadros. Chave em `chaves/aws.txt` da skill, nunca no GitHub.

## Modelar só com a dissecação do anúncio; ângulo novo do início ao fim (Igor, 24/12)
"Não dá pra modelar sem a dissecagem do anúncio, porque você tem que copiar estrutura, ver formato, ritmo…" / "o anúncio
C, que vc usou um ângulo novo, vc tem que usar esse ângulo do início ao fim, porque isso dita o ritmo, edição."

- Modelar (concorrente, outro nicho, orgânico) exige a dissecação quadro a quadro do ANÚNCIO de referência (ID da
  Biblioteca, de maior faixa de impressões): estrutura invisível, formato, ritmo, gancho visual e o que aparece na tela.
  A dissecação da oferta e a legenda do post não servem. A dissecação é a COMPLETA, a mesma dos Validados e do Spy no
  Creative Lab (Gemini, 17 campos): sem ela, enviar o anúncio ao Spy do produto (`spy:envio:<COD>:<id>`) e seguir com o
  resto do lote.
  Cartão do Radar aprovado com `anuncio_id` dispara a dissecação sozinho (`lab_radar_disseca_aprovado`); o validador
  da TG Copy barra modelar sem `meta.referencia.anuncio_id` + `meta.referencia.dissecacao`.
- Explorar com ângulo novo: o ângulo conduz CADA bloco (abertura, dor, mecanismo, prova, oferta, CTA) no movimento que a
  Biblioteca de Ângulos define, com as nossas palavras; hook e fecho no ângulo com o meio no argumento de sempre é
  reprovado (critério 3 da revisão). Anotar em `meta.angulo_blocos`.
- Vencedor para escalar = lucro no Creative Lab (ângulo/formato do Detalhamento Anúncios + números da aba Anúncios,
  ação `resultados_produto`), nunca os rótulos do histórico da skill nem a tabela `creatives`.

## Demonstração explícita na edição; 1 take por criativo (Igor, 24/12)
"O avatar escolhido da Vanessa às vezes não tá fazendo esses movimentos… tem que inserir isso como take no criativo ou
pedir à máquina pra gerar, deixar isso explícito." / "Pode ser só 1… o take 091 do AD075 não dá pra usar daquele jeito,
é muito black, só se for usar de referência pra IA gerar um outro."

- Fala de demonstração ("você senta assim", "faz assim", "essa sentada…") leva na edição a fonte do movimento: take do
  banco (código TK, status pronto, nunca "NÃO USAR") ou GERAR COM IA (Nano Banana Pro / Veo 3, sem texto na imagem, no
  nível do Meta). Nunca fica por conta do take da expert.
- Avatar: 1 take por criativo. Take validado explícito demais (ex.: TAKE 091) entra só como referência para a IA.
- Antes de mostrar copy no chat, rodar o validar_payload.py (sobreposição com o validado, aspas, tamanho, avatar),
  não só a revisão independente.
- Take do hook ≠ take do corpo quando o formato pede: take de demonstração (ex.: Vanessa na cadeira, TAKE 075) fica nos
  hooks com as cenas de IA, e o body vai com a expert de frente para a câmera, no mesmo cenário ou num talking head que
  case (Igor, 24/12).
- Formato orgânico (story, selfie, carro, UGC nativo): edição mínima, só a expert, legenda e o que é nativo do formato;
  sem takes de apoio, efeitos ou música, a não ser que a referência tenha (Igor, 24/12).
- Briefing com só os apontamentos de produção que precisam (Igor, 24/12): o editor lê a copy e escolhe os takes; o
  briefing aponta só o que ele não resolveria sozinho (ex.: gerar a cena da Vanessa fazendo o movimento, no Higgsfield).
  O foco é escrever melhor.

## SDA: a Vanessa grava a voz; aba "ÁUDIOS GRAVADOS" na remessa (Igor, 24/12)
"Vou começar a passar grande parte das demandas da SDA para a Vanessa gravar os áudios... quando ela gravar, cria uma nova
guia no documento da remessa com áudios gravados... quando eu mandar para editar, usa esses áudios para fazer o DreamFace,
ao invés de gerar um áudio no ElevenLabs."

- Remessa pronta + "manda pra Vanessa gravar": cada anúncio vira uma linha em `gravacoes_audio` (Ferramentas › Gravar
  áudio, link da expert) com Hook 1/2/3, Body e CTA do texto aprovado e SEMPRE `produto`, `remessa`, `anuncio` e
  `doc_url`.
- Quando ela grava (status gravado), o gatilho `gravacao_audio_para_remessa` põe na fila uma tarefa que salva o áudio na
  subpasta AUDIOS da remessa e cria/atualiza a aba "ÁUDIOS GRAVADOS" no doc, com "VOZ: gravada pela expert" na edição.
- Na edição: doc com a aba "ÁUDIOS GRAVADOS" = voz dela (`audios.py preparar`) no DreamFace; nada de ElevenLabs.
