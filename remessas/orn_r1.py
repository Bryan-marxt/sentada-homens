# ORN R1 (Oración / "Tiempo de Prosperidad"): 10 anúncios em espanhol, CTA para o quiz.
# Fonte única: gera orn-r1.md (leitura do Igor) e orn-r1.json (pedido da tarefa gerar_remessa).
import json, pathlib
from orn_r1_v2 import ES as ES2, PT, EDICAO_CTA_MEIO

REGRAS = [
    "O anúncio leva ao teste dos portais (quiz). Preço e semente (US$ 7/17/27) só na VSL, nunca no anúncio.",
    "Não prometer valor, prazo de dinheiro nem 'dinheiro garantido'. Falar de caminho, portal e semente.",
    "Nunca escrever nem dizer 'Jesús IA', 'diezmo' ou 'dar para recibir' (objeções de 692, 1.400 e 4.500 curtidas).",
    "Coisa real é real: caderno, contas, geladeira, terço, bíblia, celular aparecem em take filmado ou minerado.",
    "IA (Veo 3 / Nano Banana Pro, Lower priority) só para a figura de Jesus no céu e as personas de UGC encenado; sempre sem texto na tela.",
    "Legenda só na montagem, posição fixa; voz em ElevenLabs espanhol latino neutro.",
    "Menores: sem rosto de criança (mostrar sapatinhos, mochila, mãos).",
]

ADS = [
 dict(n=1, angulo="não é falta de fé", formato="Jesus no céu", modelo="ORN VAL01",
  avatar="Jesus de IA, túnica branca, voz masculina calma e firme (ElevenLabs ES)",
  cenario="Céu com mar de nuvens e sol; abertura em plano aberto, depois close fixo",
  instrucoes="REFERÊNCIA: ORN VAL01 (Jesus inteiro com chuva de notas e pombas, 1 corte para close, legenda palavra a palavra amarela com zoom).\nDURAÇÃO: 55 a 65 s.\nATENÇÃO: não chamar de Jesús IA; o único insert real é o das mãos plantando a semente.",
  H=["Si rezas, pides y lloras en la madrugada desde hace años y tu dinero sigue exactamente igual, mira esto antes de seguir pidiendo.",
     "¿Cuántas noches más vas a rezar por la misma deuda? Escucha esto antes de cerrar los ojos hoy.",
     "Rezas todos los días y las cuentas siguen llegando. No es que Dios no te escuche."],
  HE=["Jesus de corpo inteiro sobre as nuvens, braços abrindo\nChuva de notas e moedas, pombas passando",
      "Mesmo plano aberto, Jesus olhando para a câmera\nPombas pousando",
      "Mesmo plano aberto\nLuz do sol atrás de Jesus"],
  BODY="No es que Dios te haya olvidado. Y tampoco te falta fe. Tu fe es grande: se nota en cada amén que dijiste con el corazón apretado. Lo que nadie te explicó es esto: pediste la cosecha, pero nunca plantaste la semilla que confirma tu pedido. Hay una diferencia enorme entre suplicar de rodillas cada noche y sembrar con propósito. El campesino no le ruega a la tierra. Siembra, y espera con fe. Por eso preparé un test corto, de un minuto, que muestra cuál de tus portales de prosperidad está bloqueado hoy: el del dinero, el de la casa, el del trabajo o el de la familia. Y cuál es tu siguiente paso de fe para abrirlo.",
  BE="Em \"No es que Dios te haya olvidado\": corte para close de Jesus, peito para cima, até o fim\n\nEm \"El campesino no le ruega a la tierra\": 2 s de mãos reais plantando semente na terra (minerado), volta ao close\n\nEm \"el del dinero, el de la casa, el del trabajo o el de la familia\": cada palavra-chave pula na legenda",
  CTA="Toca el botón de abajo ahora y haz el test. Descubre qué portal está cerrado en tu vida antes de rezar otra vez esta noche.",
  CE="Close de Jesus apontando para baixo\n\nFaixa \"TOCA EL BOTÓN\" + seta para o botão até o fim"),

 dict(n=2, angulo="o prazo da dívida chegou", formato="Jesus no céu", modelo="ORN VAL03",
  avatar="Jesus de IA, voz masculina firme, tom de anúncio (\"presta mucha atención\")",
  cenario="Céu com nuvens e sol; inserts reais de contas na mesa e celular",
  instrucoes="REFERÊNCIA: ORN VAL03 (pergunta + resposta no gancho, 1 corte para close, legenda 2 a 3 palavras branca com palavra-chave em caixa roxa).\nDURAÇÃO: 60 a 70 s.\nATENÇÃO: não prometer valor nem prazo de dinheiro; contas e celular são reais.",
  H=["¿El plazo ya llegó y no tienes cómo pagar? Antes de rezar otra vez esta noche, mira esto.",
     "¿Le pediste a Dios una salida porque la deuda vence esta semana? Escucha con atención.",
     "Si el aviso de cobro llegó otra vez y no sabes de dónde va a salir, este mensaje es para ti."],
  HE=["Jesus de corpo inteiro nas nuvens, chuva de notas\nNo \"no tienes cómo pagar\": 1 s de conta real com carimbo VENCIDO na mesa",
      "Plano aberto de Jesus\nNo \"vence esta semana\": 1 s de calendário real com data circulada",
      "Mãos reais abrindo envelope de cobrança na mesa da cozinha\nCorte para Jesus nas nuvens"],
  BODY="Presta mucha atención. Basta de esconderte cada vez que suena el teléfono. Basta de hacer cuentas en la madrugada para ver si alcanza para la luz, el agua y la comida. Tú no le pides lujos a Dios. Le pides tranquilidad. Y Él escucha eso. Pero mira lo que pasa: el sacrificio sin dirección solo trae más cansancio. Trabajas más, rezas más, y el mes siguiente es igual. Salir de las deudas no exige más sufrimiento. Exige que des el paso que faltaba: plantar la semilla que confirma tu pedido. Preparé una prueba sagrada de un minuto que revela cuál portal de prosperidad está trabado en tu vida y cómo empezar a abrirlo hoy.",
  BE="Em \"Presta mucha atención\": corte para close de Jesus\n\nEm \"suena el teléfono\": 1,5 s de celular real vibrando na mesa, tela sem nome legível\n\nEm \"la luz, el agua y la comida\": mãos reais contando moedas ao lado das contas\n\nEm \"Trabajas más, rezas más\": volta ao close até o fim",
  CTA="Toca el botón de abajo, haz la prueba y descubre tu portal de prosperidad. Que el plazo de hoy no sea el final de tu historia.",
  CE="Close de Jesus\n\nFaixa \"TOCA EL BOTÓN\" + seta até o fim"),

 dict(n=3, angulo="justo hoje esta mensagem", formato="Jesus no céu", modelo="ORN VAL02",
  avatar="Jesus de IA, voz masculina pausada, fala como quem traz um recado (\"escúchame bien\")",
  cenario="Céu com mar de nuvens e sol, pombas; take único de close depois do gancho",
  instrucoes="REFERÊNCIA: ORN VAL02 (gancho de sinal, 1 corte em ~5 s, close fixo, legenda 2 a 3 palavras branca com palavra-chave em caixa vermelha).\nDURAÇÃO: 60 a 75 s.\nATENÇÃO: mensagem, não milagre da tela; sem inserts, igual ao validado.",
  H=["No pases este video. Justo hoy, cuando sentías que le habías fallado a Dios, este mensaje llegó a tu pantalla.",
     "No es casualidad que estés viendo esto hoy. Quédate un minuto.",
     "Si anoche le dijiste a Dios \"ya no puedo más\", esto es para ti."],
  HE=["Jesus de corpo inteiro nas nuvens, pombas pousando nos braços",
      "Mesmo plano, Jesus estende a mão para a câmera",
      "Mesmo plano, Jesus inclina a cabeça e sorri"],
  BODY="Escúchame bien. Lo que pediste en silencio fue escuchado. Cada lágrima escondida en el baño para que tus hijos no te vieran. Cada \"Señor, te lo suplico\" antes de dormir. Nada de eso se perdió. Tú sientes que te alejaste, que fallaste, que ya no mereces. Pero la puerta nunca se cerró de este lado. De este lado ya hay una llave puesta. Lo único que falta es tu paso: un acto de fe que confirme lo que pediste. Por eso este mensaje llegó hoy. Hay dos caminos ahora. Si cierras este video, todo sigue igual mañana. Si das el paso, empiezas a ver qué portal de tu vida está listo para abrirse.",
  BE="Em \"Escúchame bien\": corte para close de Jesus, take único até o fim\n\nPalavras-chave em caixa vermelha: ESCUCHADO, LLAVE, TU PASO, DOS CAMINOS",
  CTA="Toca el botón de abajo y haz la prueba sagrada. En un minuto descubres el mensaje que fue preparado para ti.",
  CE="Close de Jesus\n\nFaixa \"TOCA EL BOTÓN\" + seta até o fim"),

 dict(n=4, angulo="Natal sozinho com contas", formato="Jesus no céu", modelo="ORN VAL02",
  avatar="Jesus de IA, voz masculina acolhedora",
  cenario="Céu com nuvens ao entardecer; inserts reais de mesa de Natal simples e luzinhas",
  instrucoes="REFERÊNCIA: ORN VAL02 (gancho de sinal, close fixo, legenda branca com palavra-chave em caixa vermelha).\nDURAÇÃO: 55 a 65 s.\nATENÇÃO: sazonal, subir até 24/12; depois de 26/12 trocar os ganchos para Año Nuevo (H3 já serve).",
  H=["Si esta Navidad la pasas solo y con las cuentas encima, este mensaje es para ti.",
     "Mientras todos celebran, tú haces cuentas para ver si alcanza. Escúchame un minuto.",
     "No pases este video. Antes de que termine el año, tienes que escuchar esto."],
  HE=["1,5 s real: mesa simples com um prato só e luzinhas de Natal piscando\nCorte para Jesus de corpo inteiro nas nuvens",
      "1,5 s real: mãos com calculadora e contas ao lado de um pinheirinho\nCorte para Jesus nas nuvens",
      "Jesus de corpo inteiro nas nuvens ao entardecer"],
  BODY="Sé que este año pesó. Sé que vas a sonreír en la mesa para que nadie note la preocupación. Y que en la noche vas a volver a pedir lo mismo: \"Señor, que el próximo año sea diferente\". Escúchame bien: no estás solo. Tu pedido fue escuchado. Pero un año nuevo no cambia solo porque cambia el calendario. Cambia cuando das el paso de fe que faltaba. Muchas personas pasan el año entero pidiendo la cosecha sin plantar la semilla. Esta semana es el momento de sembrar, antes de que el año termine. Preparé una prueba sagrada que te muestra cuál portal de prosperidad necesitas abrir para el año que viene.",
  BE="Em \"Sé que este año pesó\": close de Jesus até o fim\n\nEm \"cambia el calendario\": 1 s real de calendário virando para janeiro\n\nPalavras-chave em caixa vermelha: NO ESTÁS SOLO, SEMBRAR, ESTA SEMANA",
  CTA="Toca el botón de abajo antes de que termine el año. Haz la prueba y descubre tu portal de prosperidad para el año nuevo.",
  CE="Close de Jesus\n\nFaixa \"TOCA EL BOTÓN\" + seta até o fim"),

 dict(n=5, angulo="dívida em caneta vermelha", formato="mãos escrevendo", modelo="ORN VAL01 (estrutura) + Spy conteúdo @daly.salermo",
  avatar="Sem rosto; narradora mulher 40+, voz calma latina (ElevenLabs ES)",
  cenario="Mesa de madeira da cozinha, luz de abajur à noite, caderno, caneta vermelha, bíblia ao lado",
  instrucoes="REFERÊNCIA: ritual do comentário de 205 curtidas (\"cogí un cuaderno y un lapicero rojo\") com a estrutura do ORN VAL01.\nDURAÇÃO: 50 a 60 s.\nATENÇÃO: tudo filmado de verdade, nada de IA; números escritos genéricos e legíveis.",
  H=["Toma un cuaderno y escribe tu deuda con lapicero rojo. Lo que viene después nadie te lo enseñó.",
     "Escribí todas mis deudas en un cuaderno, una por una, con lapicero rojo. Y le hablé a Dios así.",
     "Si tienes una deuda que no te deja dormir, busca un papel y un lapicero rojo ahora."],
  HE=["Close real: mão abre o caderno e começa a escrever em vermelho \"LUZ $850\"",
      "Close real: página já cheia de dívidas em vermelho, mão passando o dedo linha a linha",
      "Close real: mão pega a caneta vermelha ao lado da bíblia"],
  BODY="Escribe cada deuda. El nombre, el monto, la fecha. Sin vergüenza: Dios ya conoce cada número. Ahora pon la mano sobre la hoja y di: \"Señor, esto ya no lo cargo sola\". Mucha gente hace este ritual y se queda aquí. Escribe, llora, cierra el cuaderno… y al mes siguiente, las mismas cuentas. Porque falta una parte. Un pedido escrito todavía no es un pedido sellado. La semilla es lo que confirma lo que escribiste. Hay un test de un minuto que te muestra cuál portal está bloqueado detrás de esas deudas y cuál es tu siguiente paso.",
  BE="Em \"El nombre, el monto, la fecha\": mão escreve \"RENTA\", \"$3.200\", \"30/12\"\n\nEm \"pon la mano sobre la hoja\": mão aberta sobre a página\n\nEm \"cierra el cuaderno\": mão fecha o caderno devagar\n\nEm \"falta una parte\": close na página com espaço em branco no fim da lista",
  CTA="Antes de cerrar el cuaderno, toca el botón de abajo y haz el test. Descubre tu portal de prosperidad.",
  CE="Mão sublinha a lista em vermelho\n\nFaixa \"TOCA EL BOTÓN\" + seta até o fim"),

 dict(n=6, angulo="seis meses sem emprego", formato="UGC testemunho", modelo="ORN VAL03",
  avatar="Persona de IA: mulher latina 40 anos, simples, selfie na cozinha (Veo 3), voz ElevenLabs ES feminina",
  cenario="Cozinha simples de casa latina, luz de janela; inserts reais de currículos e celular",
  instrucoes="REFERÊNCIA: estrutura do ORN VAL03 contada em 1ª pessoa como UGC.\nDURAÇÃO: 55 a 70 s.\nATENÇÃO: é história encenada, não depoimento de cliente; persona sem texto na tela; manter a frase \"no te digo que va a ser igual para ti\" (não cortar).",
  H=["Seis meses de puertas cerradas. Y un día, la llamada: \"el empleo es tuyo\".",
     "Mandé más de cien hojas de vida en seis meses. Nadie me llamaba.",
     "Seis meses sin trabajo y mis hijos preguntando qué íbamos a comer."],
  HE=["Persona em selfie na cozinha, olhos marejados, celular na outra mão",
      "1,5 s real: pilha de currículos impressos na mesa\nCorte para a persona em selfie",
      "Persona em selfie, voz baixa, olhando para o lado"],
  BODY="Yo rezaba todos los días. Hacía la cadena de oración por el santo empleo, decía amén en cada video. Y nada. Filas, entrevistas, \"nosotros te llamamos\". Llegaba a casa y fingía que todo estaba bien. Un día escuché algo que me dolió: \"tú pides la cosecha, pero nunca sembraste\". Y era verdad. Yo pedía y pedía, pero nunca había dado mi paso de fe. Hice un test corto que me mostró cuál portal estaba cerrado en mi vida. Ese mismo mes sembré mi semilla. Y semanas después sonó el teléfono. No te digo que va a ser igual para ti. Te digo que yo dejé de solo pedir.",
  BE="Em \"Filas, entrevistas\": 2 s reais de fila de emprego (minerado, sem rosto em close)\n\nEm \"fingía que todo estaba bien\": persona sorri forçado para a câmera\n\nEm \"sonó el teléfono\": 1,5 s real de celular tocando na mesa\n\nVolta para a persona até o CTA",
  CTA="Toca el botón de abajo y haz el test. Descubre qué portal te falta abrir.",
  CE="Persona aponta para baixo\n\nFaixa \"TOCA EL BOTÓN\" + seta até o fim"),

 dict(n=7, angulo="mãe sozinha com quatro filhos", formato="UGC da mãe", modelo="ORN VAL03",
  avatar="Persona de IA: mãe latina 35 a 45 anos, cabeza de hogar (Veo 3), voz ElevenLabs ES feminina",
  cenario="Casa simples à noite; inserts reais de geladeira quase vazia e sapatinhos de criança",
  instrucoes="REFERÊNCIA: estrutura do ORN VAL03 (dor social, quebra de crença, causa nova) em UGC.\nDURAÇÃO: 55 a 65 s.\nATENÇÃO: geladeira e sapatos reais; nenhum rosto de criança.",
  H=["Cuatro hijos, dos meses sin empleo y una sola cosa que no dejé de hacer cada noche.",
     "Abrí la nevera y solo había agua y medio cartón de huevos. Mis hijos me miraban.",
     "Soy madre sola de cuatro y llegué al día en que no sabía qué poner en la mesa."],
  HE=["1,5 s real: quatro pares de sapatinhos na porta\nCorte para a persona em selfie na sala",
      "Real: mão abre a geladeira quase vazia, luz da geladeira no escuro",
      "Persona em selfie sentada na mesa da cozinha vazia"],
  BODY="Cada noche, cuando los niños dormían, me arrodillaba al lado de la cama y le pedía a Dios lo mismo: que no les faltara nada. Veía a otros salir adelante y me preguntaba qué estaba haciendo mal. Trabajaba en lo que salía, me sacrificaba, y seguía igual. Hasta que entendí que el sacrificio sin dirección solo trae más cansancio. No me faltaba fe. Me faltaba sembrar. Hice una prueba de un minuto que me mostró cuál portal de prosperidad estaba cerrado para mi familia. Hoy sé cuál es mi paso. Si tú también eres cabeza de hogar, no tienes que hacerlo sola.",
  BE="Em \"me arrodillaba al lado de la cama\": real, mãos juntas apoiadas num colchão\n\nEm \"Veía a otros salir adelante\": persona olha para o lado\n\nEm \"No me faltaba fe. Me faltaba sembrar\": 1,5 s real de mãos plantando semente num vaso\n\nVolta para a persona até o CTA",
  CTA="Toca el botón de abajo y haz la prueba. Descubre el portal que protege a tu familia.",
  CE="Persona aponta para baixo\n\nFaixa \"TOCA EL BOTÓN\" + seta até o fim"),

 dict(n=8, angulo="a oração da minha mãe", formato="talking head", modelo="ORN VAL01",
  avatar="Persona de IA: mulher latina 50+, gentil, terço na mão (Veo 3), voz ElevenLabs ES feminina madura",
  cenario="Sala com luz de janela, bíblia antiga e terço; inserts reais do papel da oração",
  instrucoes="REFERÊNCIA: estrutura do ORN VAL01 (dor, quebra de culpa, causa nova, ponte) contada como herança de fé.\nDURAÇÃO: 55 a 65 s.\nATENÇÃO: papel, terço e bíblia reais; nada de \"manos vacías\" nem \"dar para recibir\".",
  H=["Mi madre me dio esta oración. Durante años la hice igual. Hasta que entendí lo que le faltaba.",
     "Esta oración la rezaba mi abuela, después mi madre y después yo. Y ninguna salió de la escasez.",
     "Tengo guardado el papelito con la oración que me dejó mi madre. Mira lo que descubrí."],
  HE=["Real: mãos tiram um papel amarelado dobrado de dentro de uma bíblia antiga",
      "Real: terço antigo escorrendo entre os dedos\nCorte para a persona",
      "Real: mãos desdobram o papel com a oração escrita à mão"],
  BODY="Mi madre la rezaba cada mañana con su rosario. Me la dio cuando me fui de casa: \"Hija, con esto nunca te va a faltar\". Yo la recé cuatro años, todos los días. Y siempre faltaba. Mi mamá también pasó la vida rezando y contando monedas. Un día entendí que la oración estaba bien. Lo que faltaba era el compromiso. Quien pide la cosecha, primero siembra. Mi madre nunca sembró, y yo tampoco. Hice un test corto que me dio mi propio guion de oración, con mi pedido y el paso que faltaba. Hoy sigo rezando la oración de mi madre. Pero ahora sé sembrar lo que pido.",
  BE="Em \"Mi madre la rezaba\": persona falando para a câmera\n\nEm \"contando monedas\": 1,5 s real de mãos idosas contando moedas\n\nEm \"Quien pide la cosecha, primero siembra\": 1,5 s real de mãos plantando semente\n\nVolta para a persona até o CTA",
  CTA="Toca el botón de abajo y recibe tu guion de oración personalizado. Toma un minuto.",
  CE="Persona segura o papel da oração e aponta para baixo\n\nFaixa \"TOCA EL BOTÓN\" + seta até o fim"),

 dict(n=9, angulo="sem pastor e sem dízimo", formato="talking head", modelo="ORN VAL03 (estrutura) + voz do público (ceticismo)",
  avatar="Persona de IA: mulher latina 45 anos, roupa simples (Veo 3), voz ElevenLabs ES feminina",
  cenario="Sala simples de casa, sem luxo e sem chuva de dinheiro; insert minerado de cesta de oferta passando",
  instrucoes="REFERÊNCIA: estrutura do ORN VAL03 virada para a objeção de golpe de pastor (1.800 e 4.500 curtidas).\nDURAÇÃO: 50 a 60 s.\nATENÇÃO: público quente e remarketing; nenhum pastor nem igreja identificável; sem estética de luxo.",
  H=["Esto no es otro pastor pidiéndote dinero. Aquí no hay iglesia ni ofrenda en el altar. Tú decides.",
     "A mí también me engañaron. Di la ofrenda y el pastor estrenó camioneta.",
     "Si ya te pidieron dinero en nombre de Dios, escucha esto antes de pasar el video."],
  HE=["Persona em casa olhando direto para a câmera, braços cruzados",
      "1,5 s minerado: cesta de oferta passando entre bancos de igreja, sem rosto\nCorte para a persona",
      "Persona em casa, balança a cabeça em negativa"],
  BODY="Con la palabra de Dios no se juega. Yo sé lo que es dar lo poco que tienes y ver al pastor con reloj caro. Por eso me alejé. Pero no me alejé de Dios. Seguí rezando sola, en mi casa. Y aprendí algo que ningún pastor me explicó: la semilla no es para un hombre. Es tu acto de fe, tu compromiso con lo que pides. Nadie te obliga y nadie te mira. Tú decides si siembras. Es entre tú y Dios. Hay un test de un minuto, gratis, que te muestra cuál portal de prosperidad está cerrado en tu vida. Sin pastor, sin iglesia, sin obligación.",
  BE="Em \"Con la palabra de Dios no se juega\": persona séria, take fixo\n\nEm \"Seguí rezando sola, en mi casa\": 1,5 s real de mãos juntas com terço numa mesa de casa\n\nEm \"Sin pastor, sin iglesia, sin obligación\": cada termo entra na legenda em caixa\n\nVolta para a persona até o CTA",
  CTA="Toca el botón de abajo y haz el test. Es gratis y es entre tú y Dios.",
  CE="Persona aponta para baixo\n\nFaixa \"TOCA EL BOTÓN\" + seta até o fim"),

 dict(n=10, angulo="oração de 18 segundos", formato="oração narrada", modelo="Spy conteúdo @promesascristianas15 (7,4 mi views) + ORN VAL01 (ponte e CTA)",
  avatar="Sem rosto; narradora mulher 40+, voz suave de oração (ElevenLabs ES)",
  cenario="B-roll real: vela acendendo, mãos em oração, bíblia aberta com luz da manhã, terço",
  instrucoes="REFERÊNCIA: formato orgânico \"oración de 18 segundos\" do ORN Spy conteúdo (@promesascristianas15) com a ponte e o CTA do ORN VAL01.\nDURAÇÃO: 45 a 55 s.\nATENÇÃO: b-roll todo real; o texto da oração entra linha a linha na montagem.",
  H=["Esta oración dura 18 segundos. Hazla conmigo antes de cerrar este video.",
     "Cuando recibas tu próximo pago, antes de gastarlo, dile esto a Dios.",
     "Guarda esta oración de 18 segundos y repítela cada mañana."],
  HE=["Real: fósforo acendendo uma vela no escuro\nContador \"18 s\" no canto",
      "Real: mão recebendo notas no balcão e guardando na carteira",
      "Real: bíblia aberta com luz da manhã entrando pela janela"],
  BODY="Cierra los ojos y repite conmigo. \"Padre celestial, hoy no vengo solo a pedir. Vengo a sembrar. Pongo en tus manos mis deudas, mi casa y mi familia. Lo que siembro hoy, Tú lo haces crecer a tu tiempo. Amén.\" Si dijiste amén, escribe \"lo recibo\" en los comentarios. Ahora presta atención: esta oración abre el camino, pero cada persona tiene un portal distinto bloqueado. El de una es el trabajo. El de otra, la casa. El de otra, las deudas. Hay un test de un minuto que te muestra cuál es el tuyo y te da tu guion de oración personal.",
  BE="Durante a oração: mãos juntas, vela, terço, cada frase da oração entra na tela linha a linha, contador de 18 s rodando\n\nEm \"escribe lo recibo\": 1,5 s de mão digitando \"lo recibo\" num celular (gravação de tela real)\n\nEm \"El de una es el trabajo... la casa... las deudas\": 1 s real de cada (crachá, chaves de casa, contas)",
  CTA="Toca el botón de abajo, haz el test y recibe tu guion de oración personalizado.",
  CE="Vela acesa em close\n\nFaixa \"TOCA EL BOTÓN\" + seta até o fim"),
]

# v2 (Igor 21/12): mais black + CTA duplo. Substitui ganchos, BODY e CTA; a edição do BODY ganha a faixa do CTA do meio.
for _a in ADS:
    _e = ES2[_a["n"]]
    _a["H"], _a["BODY"], _a["CTA"] = _e[:3], _e[3], _e[4]
    for _o, _n in [('Em "El campesino no le ruega a la tierra":', 'Em "Pediste la cosecha sin plantar la semilla":'),
                   ("NO ESTÁS SOLO, SEMBRAR, ESTA SEMANA", "SIN SELLAR, DOCE MESES, ESTA SEMANA"),
                   ('Em "falta una parte":', 'Em "un pedido escrito todavía no es un pedido sellado":'),
                   ('Em "Sin pastor, sin iglesia, sin obligación":', 'Em "sin pastor, sin iglesia y sin nadie en medio":')]:
        _a["BE"] = _a["BE"].replace(_o, _n)
    _a["BE"] = _a["BE"] + "\n\n" + EDICAO_CTA_MEIO
    import re as _re
    _a["instrucoes"] = _re.sub(r"DURAÇÃO: [^.]*\.", "DURAÇÃO: 65 a 80 s.", _a["instrucoes"]).replace('; manter a frase "no te digo que va a ser igual para ti" (não cortar)', "")

def ad_nome(a): return f"AD{a['n']:03d}"

def md():
    out = ["# ORN R1: Oración (\"Tiempo de Prosperidad\"), AD001 a AD010", "",
           "Espanhol, público hispano. Destino: quiz tuoracionsagrada.online. Copy modelada nos validados ORN VAL01 a VAL03,",
           "na voz do público (lab_voz c11ced59) e nos Spy conteúdos do ORN.", "", "## Regras da remessa", ""]
    out += [f"- {r}" for r in REGRAS]
    for a in ADS:
        out += ["", f"## {ad_nome(a)}: {a['angulo']}", "",
                f"- **Ângulo:** {a['angulo']}", f"- **Formato:** {a['formato']}", f"- **Modelo:** {a['modelo']}",
                f"- **Avatar:** {a['avatar']}", f"- **Cenário:** {a['cenario']}",
                "- **Instruções gerais:** " + a['instrucoes'].replace("\n", " "), ""]
        es = a['H'] + [a['BODY'], a['CTA']]; ed = a['HE'] + [a['BE'], a['CE']]
        out += ["| Parte | Español (vai no anúncio) | Português (revisão) | Edição |", "|---|---|---|---|"]
        for nome, t, pt, e in zip(["H1", "H2", "H3", "BODY", "CTA"], es, PT[a['n']], ed):
            cel = lambda x: x.replace("|", "/").replace("\n\n", " / ").replace("\n", " / ")
            out.append(f"| **{nome}** | {cel(t)} | {cel(pt)} | {cel(e)} |")
    return "\n".join(out) + "\n"

def payload():
    return {"produto": "ORN", "remessa": "R1", "idioma": "ES", "regras": REGRAS, "anuncios": [
        {"anuncio": ad_nome(a), "angulo": a["angulo"], "formato": a["formato"], "referencia": a["modelo"],
         "avatar": a["avatar"], "cenario": a["cenario"], "instrucoes_gerais": a["instrucoes"],
         "partes": [{"parte": nm, "texto": t, "texto_pt": pt, "edicao": e} for nm, t, pt, e in
                    zip(["H1", "H2", "H3", "BODY", "CTA"], a["H"] + [a["BODY"], a["CTA"]], PT[a["n"]], a["HE"] + [a["BE"], a["CE"]])]}
        for a in ADS]}

if __name__ == "__main__":
    d = pathlib.Path(__file__).parent
    (d / "orn-r1.md").write_text(md())
    (d / "orn-r1.json").write_text(json.dumps(payload(), ensure_ascii=False, indent=1))
    for a in ADS:
        words = len((a["H"][0] + " " + a["BODY"] + " " + a["CTA"]).split())
        print(ad_nome(a), words, "palavras ~", round(words / 2.6), "s")
