// As etapas da esteira de ofertas: o que cada agente recebe, o que entrega e o
// formato exato da entrega (schema). Separado da function pra ser lido e testado
// sem rede.
//
// Regra de todas: MODELAR não é copiar. Pega estrutura, mecanismo de venda e o
// que está provado que converte; o texto, a promessa e a cara são nossos. E nada
// de promessa que a gente não consegue sustentar (resultado garantido, cura,
// número de faturamento): isso derruba conta e não é verdade.
import { REGRAS_CRIATIVOS_SDA } from "./regras-criativos-sda.ts";

export type Etapa =
  | "anuncios" | "analise" | "voz" | "mecanismo" | "nicho" | "estrategia" | "monetizacao" | "copy" | "micro_leads" | "funil" | "criativos" | "rastreamento"
  | "trafego";
export type Status =
  | "minerada" | "escolhida" | "analisada" | "estrategia" | "oferta_aprovada" | "copy"
  | "copy_aprovada" | "producao" | "pronta" | "no_ar" | "descartada";

/** Em que status cada etapa pode rodar e para onde ela leva a oferta quando termina. */
// Igor, 13/11: o fluxo em duas fases. ANÁLISE: 1 melhores anúncios (Ravi), 2 o funil por dentro (Lia),
// 3 o mecanismo (Gabi). MODELAGEM: 4 análise comparativa com 3 do nicho (Nando), e daí a nossa oferta, a copy,
// os criativos, o funil, o rastreamento e o tráfego. "No backend o sistema sempre vai ter mais coisa; no front,
// que é o que eu vejo, pode ser menos": a entrega de cada etapa é completa, a tela mostra o resumo.
const ANTES_DO_AR: Status[] = ["escolhida", "analisada", "estrategia", "oferta_aprovada", "copy", "copy_aprovada", "producao", "pronta"];

export const ETAPAS: Record<Etapa, { agente: string; podeRodarEm: Status[]; depois: Status | null }> = {
  anuncios: { agente: "Analista de anúncios", podeRodarEm: ANTES_DO_AR, depois: null },
  // Igor, 13/11: "buscar comentários viralizados em postagens do nicho, para encontrar dores, desejos, como falam,
  // promessas — isso tem que ser uma etapa crucial na fase 1". Opcional: se a raspagem falhar, a oferta segue.
  voz: { agente: "Voz do público", podeRodarEm: ANTES_DO_AR, depois: null },
  // A Lia lê o funil (quiz etapa por etapa, VSL transcrita). Não muda o status sozinha: quem fecha a fase de
  // análise é o mecanismo, que lê os dois.
  analise: { agente: "Analista de funil", podeRodarEm: ["escolhida", "analisada"], depois: null },
  // Fecha a fase 1: de "escolhida" leva a "analisada" (a esteira só aplica o "depois" se a oferta ainda está lá).
  mecanismo: { agente: "Analista de mecanismo", podeRodarEm: ANTES_DO_AR, depois: "analisada" },
  // O Frankenstein do Felipe: as 3 do mesmo nicho com a estrutura mais próxima, dissecadas lado a lado.
  // Não muda o status: o Estrategista lê a comparação se ela existir.
  // Igor, 14/11: refazer o comparativo de uma oferta já pronta (o dono pede ajuste); não muda o status
  nicho: { agente: "Análise comparativa", podeRodarEm: ANTES_DO_AR, depois: null },
  estrategia: { agente: "Estrategista", podeRodarEm: ["analisada", "estrategia"], depois: "estrategia" },
  // Igor, 14/11: a esteira de valor (bumps, upsells, downsell, back redirect, preço) como etapa própria, para o dono
  // aprovar e lapidar. Roda depois da proposta aprovada e antes da copy (que escreve os bumps e o back com ela).
  // Igor, 15/11: na oferta nova ela roda ANTES das propostas (status analisada) e a Bia monta as propostas em cima dela
  // (ordemDaOferta em esteira-orquestrador.ts); por isso também roda em "analisada" e "estrategia".
  monetizacao: { agente: "Estrategista de monetização", podeRodarEm: ["analisada", "estrategia", "oferta_aprovada", "copy", "copy_aprovada", "producao", "pronta"], depois: null },
  copy: { agente: "Copywriter", podeRodarEm: ["oferta_aprovada", "copy"], depois: "copy" },
  // VSL e nutra (modo micro leads): aberturas novas para a VSL que já existe; leva a oferta a "copy" (revisão da Bia)
  micro_leads: { agente: "Copywriter de micro leads", podeRodarEm: ["analisada", "oferta_aprovada", "copy"], depois: "copy" },
  funil: { agente: "Construtor de funil", podeRodarEm: ["copy_aprovada", "producao", "pronta"], depois: null },
  // no modo "só anúncios" os criativos saem direto da análise
  criativos: { agente: "Produtor de criativos", podeRodarEm: ["analisada", "copy_aprovada", "producao", "pronta"], depois: null },
  rastreamento: { agente: "Auditor de rastreamento", podeRodarEm: ["copy_aprovada", "producao", "pronta"], depois: null },
  trafego: { agente: "Analista de tráfego", podeRodarEm: ["producao", "pronta", "no_ar"], depois: null },
};

/** Portões do Igor: de onde para onde ele pode mover (além de descartar). */
export const DECISOES: Partial<Record<Status, Status[]>> = {
  minerada: ["escolhida"],
  estrategia: ["oferta_aprovada"],
  copy: ["copy_aprovada"],
  pronta: ["no_ar"],
};

/** Funil, criativos e rastreamento rodam em paralelo; a oferta fica "pronta" quando os três existem. */
export function statusDepoisDaProducao(etapas: Record<string, unknown>): Status {
  const feitos = ["funil", "criativos", "rastreamento"].every((k) => {
    const e = etapas[k] as { estado?: string } | undefined;
    return e?.estado === "pronto";
  });
  return feitos ? "pronta" : "producao";
}

// ── schemas (structured output: todo campo obrigatório, nada além) ───────────
type J = Record<string, unknown>;
const str = (description?: string): J => ({ type: "string", ...(description ? { description } : {}) });
const num = (description?: string): J => ({ type: "number", ...(description ? { description } : {}) });
const arr = (items: J, description?: string): J => ({ type: "array", items, ...(description ? { description } : {}) });
const obj = (properties: Record<string, J>): J => ({
  type: "object", properties, required: Object.keys(properties), additionalProperties: false,
});

export const SCHEMAS: Record<Etapa, J> = {
  anuncios: obj({
    resumo: str("2 ou 3 linhas para o dono: o que esses anúncios fazem e por que vendem"),
    formato_mais_usado: str("o formato de criativo que mais aparece (UGC selfie, animação, expert, texto na tela…)"),
    angulo_mais_forte: str("o ângulo do anúncio mais longevo/medido, em uma frase"),
    anuncios: arr(obj({
      id: str(), posicao: num(), hook: str("a abertura literal (0–3 s)"),
      copy: str("o miolo da fala, literal, em até 500 caracteres (a transcrição inteira fica guardada na esteira); vazio se não houve transcrição"),
      estrutura_invisivel: arr(obj({ t: str("faixa de tempo"), bloco: str(), funcao: str("o que esse trecho faz na cabeça de quem assiste") })),
      angulo: str(), formato: str(), nivel_consciencia: str("problema/dor, solução ou produto"),
      padrao_edicao: str("ritmo, quem aparece, legenda, takes de cobertura"),
      o_que_modelar: str("a função a levar, não a frase"),
    }), "um por anúncio analisado, do mais forte para o mais fraco"),
    estrutura_invisivel_padrao: arr(obj({ bloco: str(), funcao: str(), onde_aparece: str("em quantos/quais anúncios") }), "a sequência que se repete entre eles"),
    angulos: arr(obj({ angulo: str(), quantos: num(), exemplo_hook: str() })),
    formatos: arr(obj({ formato: str(), quantos: num() })),
    padrao_edicao: str("o padrão de edição que a produção reproduz"),
    lacunas: arr(str(), "o que não deu para ver (vídeo sem fala, sem transcrição…)"),
  }),
  voz: obj({
    resumo: str("1 linha: quem é essa cliente pela boca dela"),
    // Igor, 14/11 (a pesquisa da skill sda-criativos como régua): temas → ângulos com o nome na fala delas,
    // quantos comentários e curtidas, o que dizem, se é novo e um gancho com palavras nossas; e o "com cuidado"
    temas: arr(obj({
      tema: str("o território, ex.: 'Abandono dentro de casa', 'Na cama', 'Corpo e vergonha', 'Contexto da casa'"),
      angulos: arr(obj({
        nome: str("o ângulo com as palavras delas, curto, ex.: 'Viúva de marido vivo'"),
        comentarios: num("quantos comentários do material sustentam"), curtidas: num("curtidas somadas desses comentários"),
        o_que_dizem: str("1 ou 2 frases: a situação que elas descrevem, concreta"),
        frase_real: str("UM comentário literal curto que prova"), plataforma: str("YouTube, TikTok ou Instagram"),
        novo: str("novo, pouco usado ou já usado (compare com os anúncios dela e das concorrentes)"),
        gancho: str("ideia de gancho com palavras NOSSAS (comentário não é depoimento)"),
      })),
    }), "5 a 8 temas, do mais forte para o mais fraco; 4 a 8 ângulos em cada (25 a 40 no total), do mais curtido para o menos"),
    com_cuidado: arr(obj({ nome: str(), por_que: str("o risco: menor de idade, saúde/remédio, fé, abuso…"), como_usar: str("só identificação, só com orientação médica, não usar…") })),
    numeros: obj({ comentarios_lidos: num(), videos: num(), por_plataforma: str("ex.: YouTube 4.100 · TikTok 1.200 · Instagram 300") }),
    dores: arr(obj({ dor: str(), frase_real: str("o comentário LITERAL que mostra a dor"), curtidas: num() }), "5 a 8, da mais curtida para a menos"),
    desejos: arr(obj({ desejo: str(), frase_real: str("comentário literal"), curtidas: num() })),
    como_falam: arr(str(), "palavras e expressões que ELAS usam (gírias, jeitos de dizer a dor), para a copy soar como elas"),
    objecoes: arr(obj({ objecao: str(), frase_real: str() })),
    promessas_que_acreditam: arr(str(), "o que elas dizem que funcionou ou querem que funcione"),
    angulos: arr(obj({
      angulo: str("o ângulo em uma frase"), nivel: str("problema/dor, solução ou produto"),
      por_que: str("de quais comentários ele sai"), gancho_exemplo: str("um gancho de 0–3 s na voz delas"),
    }), "5 a 8 ângulos de criativo tirados dos comentários"),
    lacunas: arr(str()),
  }),
  mecanismo: obj({
    // Igor, 14/11 (Mariane): os criativos vendem refeição saudável para limpar o fígado e o produto é um kit de
    // receitas; o mecanismo saiu "esteatose hepática grau 2". Primeiro o que ela recebe; o mecanismo bate com isso.
    produto_que_vendem: str("o que a cliente RECEBE, concreto (entregáveis e formato: kit de receitas, plano alimentar, treino, cápsula…), lido nos criativos e no funil"),
    problema: obj({ nome: str("o nome que ELES dão (ou o que fica implícito)"), o_que: str("o que é, em palavras simples"), imagem: str("a imagem que a cliente enxerga") }),
    solucao: obj({ nome: str(), o_que: str(), de_onde: str("de onde eles dizem que vem") }),
    explicacao_curta: str("UMA frase curta: por que, segundo eles, o problema existe e a solução resolve"),
    citacoes: arr(obj({ onde: str("anúncio N [mm:ss], tela N do quiz ou VSL [mm:ss]"), trecho: str("a frase LITERAL da transcrição ou da tela") }), "3 a 6 frases literais que provam o mecanismo; nada inventado"),
    prova_do_problema: str("como eles PROVAM que a causa é essa (ex.: teste dos gêmeos, quiz que 'identifica a causa raiz', médico na tela); vazio se não provam"),
    superestrutura: str("o assunto do momento em que pegam carona (menopausa, Mounjaro, hormônio…), se houver"),
    como_eles_explicam: str("como o mecanismo aparece na copy (anúncio, quiz, VSL), 2 a 4 linhas"),
    onde_aparece: arr(str(), "em quais anúncios, perguntas do quiz ou blocos da VSL"),
    por_que_convence: str("o que torna crível para essa cliente"),
    riscos_de_politica: arr(str(), "o que no mecanismo deles derrubaria a nossa conta se copiado"),
    lacunas: arr(str()),
  }),
  analise: obj({
    resumo: str("3 a 5 linhas: o que é, para quem, por quanto, como vende"),
    produto: str(), publico: str(), dor_principal: str(), desejo_principal: str(),
    // Igor, 14/11: "na fase 1 dá pra pôr o que é o produto do concorrente, pra ficar mais claro e não nos perdermos"
    // (no mesmo formato do produto das nossas propostas, para comparar lado a lado)
    produto_detalhe: obj({
      o_que_e: str("o que a cliente compra dele, concreto, em 1 frase"),
      formato_entrega: str("app, área de membros, PDF, aulas ao vivo, grupo de WhatsApp, kit físico… ('não visto' se não aparece)"),
      entregaveis: arr(str(), "o que vem, com quantidade quando der para ver (ex.: '21 aulas', 'cardápio de 4 semanas')"),
      acesso: str("por quanto tempo / vitalício / assinatura ('não visto' se não aparece)"),
    }),
    promessa_principal: str("a promessa como está na página"),
    mecanismo: str("o 'porquê funciona' que a oferta vende; vazio se não houver"),
    formato_funil: arr(str(), "as etapas na ordem (anúncio → quiz → VSL → checkout …)"),
    estrutura: arr(obj({ bloco: str(), funcao: str(), o_que_diz: str() }), "blocos da página/VSL na ordem"),
    preco: str("preço e ancoragem; 'não visto' se não aparece"),
    order_bumps_upsells: arr(str()),
    garantia: str(), prova_social: str(),
    ganchos_dos_anuncios: arr(str(), "ganchos reais dos anúncios, resumidos"),
    pontos_fortes: arr(str()), pontos_fracos: arr(str()),
    lacunas: arr(str(), "o que NÃO deu para ver (vídeo não transcrito, checkout fechado…) — seja honesto"),
    riscos_de_politica: arr(str(), "promessas que derrubariam conta se copiadas"),
    resumo_funil: str("UMA linha para o dono: o caminho do funil (ex.: quiz de 22 telas → VSL de 14 min → checkout R$ 29,90)"),
    tipo_funil: str("quiz, VSL, quiz → VSL, página, advertorial…"),
    etapas_do_funil: arr(obj({ n: num(), tipo: str("pergunta, carregamento, resultado, VSL, página, checkout"), o_que_faz: str(), papel: str("funcional (cria o problema), identificadora (só classifica), benefício, prova, oferta") }), "TODAS as etapas na ordem (cada tela do quiz)"),
    vsl_blocos: arr(obj({ bloco: str("micro lead, lead, história, mecanismo do problema, mecanismo da solução, produto, close…"), inicio: str("mm:ss"), o_que_diz: str(), funcao: str() }), "se tem VSL, os blocos da transcrição; vazio se não tem"),
  }),
  nicho: obj({
    ofertas: arr(obj({
      nome: str(), anunciante: str(), por_que_entrou: str("o sinal de escala dela (anúncios, crescimento, dias no ar)"),
      page_id: str("o page_id que vem no cabeçalho da oferta (na escolhida, o da ficha)"),
      funil_curto: str("o caminho em até 6 palavras, ex.: 'Quiz 22 telas → VSL'"),
      formato_curto: str("o formato de criativo em até 3 palavras, ex.: 'UGC selfie', 'Animação 3D'"),
      preco_front: num("o preço do front em reais; 0 se não viu"),
      estrutura_proxima: str("por que a estrutura dela é parecida com a escolhida (funil, formato, público); na escolhida: 'a escolhida'"),
      formato_criativo: str("o formato de criativo que ela mais usa"),
      angulos_principais: arr(str(), "os 2 ou 3 ângulos de anúncio que ela mais usa, em uma frase cada"),
      promessa: str(), mecanismo: str("o nome e o porquê, literal quando der"), funil: str("o caminho: quiz de N telas, VSL, página…"),
      preco_e_back: str("a oferta: o que entrega, preço e o back"),
      ganchos_fortes: arr(str()), o_que_faz_melhor: str("a UMA coisa que ela faz melhor que as outras"),
      o_que_pegar: arr(str(), "instrução, não elogio: o que levar e para qual bloco"),
    }), "a oferta escolhida primeiro, depois as do mesmo nicho"),
    frankenstein: arr(obj({
      elemento: str("promessa, mecanismo do problema, mecanismo da solução, lead, história, prova, funil, preço/oferta, back, ganchos"),
      de_quem: str(), o_que_pegar: str(), como_adaptar: str("o que muda para não ser cópia nem soar repetido"),
    }), "a peça mais forte de cada elemento e de qual oferta ela vem"),
    pesquisa_por_bloco: arr(obj({
      bloco: str("os blocos do TIPO de funil: X1 = formato, ângulo, gancho, vitrine do entregável, prova, preço e chamada, edição e ritmo, volume e variedade (só criativos); VSL = micro lead, lead, superestrutura, história, mecanismo do problema, mecanismo da solução, criação do produto, close, formato; quiz = abertura, perguntas que criam o problema, perguntas que classificam, carregamento/diagnóstico, resultado, oferta; página = as seções"),
      por_oferta: arr(obj({
        oferta: str("o nome igual ao de ofertas[]"),
        nota: num("0 não tem, 1 fraco, 2 bom, 3 o mais forte deste bloco"),
        curto: str("o que ela faz aqui em até 6 palavras"),
        o_que_faz: str("o que ESSA oferta faz nesse bloco, lido na transcrição ou nas telas; 'não tem' se não tem"),
      })),
      roubar_de: str("de qual oferta vem este bloco (pode ser só um pedaço, ex.: o teste e não a causa)"),
      por_que: str("escalou mais, é mais simples/fluido ou encaixa no mecanismo que vamos usar"),
      melhorar: str("a alavanca e como: simplificar, cadência, mais prova, mais agressividade, mais promessa, encurtar"),
      melhorar_curto: str("a melhoria em até 8 palavras"),
    }), "Research do Felipe: a tabela bloco a bloco, do começo ao fim do funil"),
    sofisticacao_do_mercado: str("o que a cliente já ouviu de todas (lido nos anúncios das concorrentes) e o que isso exige da nossa"),
    superestrutura_do_momento: str("o assunto do momento em que as que escalam pegam carona"),
    nao_trazer_do_mesmo_nicho: arr(str(), "o que todas repetem e daria a sensação de 'já vi isso' (Felipe: modele estrutura de nicho paralelo)"),
    nicho_paralelo: str("um nicho paralelo que fala com a mesma pessoa, de onde puxar estrutura (não texto)"),
    lacunas: arr(str()),
  }),
  estrategia: obj({
    persona: obj({ quem: str(), situacao: str(), crencas: arr(str()), objecoes: arr(str()), palavras_que_usa: arr(str()) }),
    // Igor, 14/11: "a gente pesquisa uma coisa (emagrecer, barriga, bunda, o ex no supermercado) e na hora da oferta
    // fica light (dor no quadril, coluna)". O desejo que vende sai da pesquisa, antes das propostas.
    desejo_dominante: obj({
      desejo: str("o resultado que ELA quer e que os anúncios campeões vendem, em 1 frase com as palavras dela (ex.: 'secar a barriga e voltar a ser olhada')"),
      prova_nos_anuncios: arr(str(), "os anúncios do concorrente que sustentam esse desejo: o gancho e o ângulo, na ordem de quem mais escala"),
      prova_nos_comentarios: arr(str(), "os temas/ângulos da voz do público que pedem esse desejo, com as curtidas"),
      fica_de_apoio: arr(str(), "dores e desejos secundários (dor, medo de se machucar, energia…): entram só como quebra de objeção ou dentro do mecanismo, nunca como promessa principal"),
    }),
    propostas: arr(obj({
      nome: str(), big_idea: str(),
      vertente: str("'principal' (no desejo dominante, briga direto com a original) ou 'alternativa' (outro caminho que a pesquisa também mostrou)"),
      ancoragem: str("de onde vem esta promessa: qual anúncio campeão e qual tema da voz (com curtidas) ela usa"),
      // Igor, 14/11: "tá faltando ficar claro qual seria o produto ofertado, a ligação dele com a promessa, o formato
      // de entrega (app, por exemplo)"
      produto: obj({
        o_que_e: str("o que ela compra, concreto, em 1 frase (ex.: 'desafio de 21 dias de pilates na parede, com aula curta por dia')"),
        formato_entrega: str("como recebe: app, área de membros, PDF no celular, aulas ao vivo, grupo de WhatsApp, kit físico…"),
        entregaveis: arr(str(), "cada item com quantidade e tamanho (ex.: '21 aulas de 12 min', 'cardápio de 4 semanas em PDF')"),
        acesso: str("por quanto tempo / vitalício / assinatura"),
        como_entrega_a_promessa: str("a ponte: por que ESTE produto cumpre a promessa, em 2 ou 3 passos concretos"),
      }),
      fatia: str("UMA mulher concreta (idade, situação, a dor que a faz comprar); um conjunto = uma fatia"),
      mecanismo_problema: obj({ nome: str("nome bobo, que gruda"), o_que: str(), imagem: str("a imagem visível que a pessoa enxerga") }),
      mecanismo_solucao: obj({ nome: str(), o_que: str(), de_onde: str("de onde vem; quanto mais inesperado, melhor; nunca o mesmo do problema") }),
      promessa: str("específica e forte; na principal, o DESEJO DOMINANTE, no nível da original ou acima (resultado visível, prazo, a cena de transformação que os anúncios usam)"),
      publico: str(), formato: str("quiz → VSL, VSL direta, página…"), preco: num(), preco_ancora: num(),
      bonus: arr(str()), order_bumps: arr(obj({ nome: str(), preco: num() })),
      upsell: obj({ nome: str(), preco: num() }), garantia: str(),
      o_que_modelamos: arr(str(), "o que pegamos da original"), o_que_e_nosso: arr(str(), "o que muda para não ser cópia: nome, mecanismo, ângulo de entrada, entrega; o desejo e a força da promessa ficam"),
      por_que_vai_funcionar: str(), riscos: arr(str()),
    }), "exatamente 3 propostas: 2 principais no desejo dominante (diferentes entre si no mecanismo, no ângulo de entrada ou no formato) e 1 alternativa, outro caminho que a pesquisa também sustenta"),
    recomendacao: str("qual proposta e por quê"),
  }),
  monetizacao: obj({
    mercado: str("Brasil ou fora do Brasil, e o ticket do front; daí sai a regra do upsell"),
    // Igor, 15/11: a esteira vem antes das propostas; o front que ela define é a base das propostas da Bia
    front: obj({
      o_que_e: str("o produto da frente, concreto, em 1 frase (com proposta aprovada, o da proposta; antes dela, o tipo de produto que a pesquisa diz que vende)"),
      formato_entrega: str("app, área de membros, PDF no celular, aulas ao vivo, grupo de WhatsApp, kit físico…"),
      de_onde_veio: str("o que a original e as que escalam no nicho vendem na frente, e por que este front"),
    }),
    precificacao: obj({ front: num(), ancora: num("o preço riscado, real"), parcelamento: str(), por_que: str("por que este preço para esta fatia") }),
    // Igor, 14/11: "os order bumps têm que ser sugestão, pode ter mais sugestões… os upsells também… pensar melhor,
    // achei fraco… produtos complementares fracos… ter um botão com opção de refazer ou aceitar"
    order_bumps: arr(obj({
      nome: str(), preco: num(),
      o_que_e: str("o que ela recebe, concreto"),
      por_que_complementa: str("como completa o produto principal (mesmo processo, outro pedaço) e por que ela pega NO MESMO CLIQUE"),
      tipo: str("acelera o resultado, tira esforço, protege do medo, versão premium/mais rápida, acompanhamento, ferramenta pronta"),
      de_onde_veio: str("a oferta que escala onde um bump assim aparece (anunciante), ou 'nosso' se é ideia nova"),
      chamada: str("o texto ao lado da caixinha no checkout, 1 frase"),
    }), "5 SUGESTÕES de order bump, todas fortes e diferentes entre si (tipos diferentes), da mais fácil de aceitar à mais cara; o dono escolhe 2 ou 3"),
    upsell_no_checkout: obj({
      usar: str("'não' no Brasil low ticket (Pix tem pouca aderência no 1 clique); 'sim' só fora do Brasil ou se o funil original já tem e o modo mantém"),
      nome: str(), preco: num(), titulo: str(),
    }),
    upsells_na_area: arr(obj({
      nome: str(), preco: num(),
      onde: str("área de membros, dentro do entregável, mensagem no WhatsApp ou e-mail"),
      quando: str("o momento em que aparece: ao terminar o módulo 1, no dia 3, ao bater a primeira meta…"),
      gancho: str("a frase que oferece, no momento em que ela está ganhando"),
      por_que_compra: str("por que ela compra nesse momento: o próximo degrau do mesmo resultado"),
      de_onde_veio: str("a oferta que escala onde um upsell assim aparece (anunciante), ou 'nosso'"),
    }), "4 SUGESTÕES de upsell, onde a cliente já está dentro (no Brasil é aqui que o back acontece), diferentes entre si (continuidade, acompanhamento, versão avançada, comunidade/desafio novo); o dono escolhe"),
    downsell: obj({ nome: str(), preco: num(), onde: str(), quando: str() }),
    back_redirect: obj({ titulo: str("a headline para quem sai do checkout sem comprar"), oferta: str("versão menor, mais barata ou parcelada"), preco: num() }),
    ticket_medio: obj({ conta: str("a conta: front + % de cada bump + % dos upsells"), valor: num() }),
    riscos: arr(str()),
  }),
  copy: obj({
    formato_do_funil: str("o formato que você escreveu, igual ao da proposta: 'quiz + mini VSL', 'VSL longa', 'quiz + página', 'X1 (WhatsApp)'…"),
    headlines: arr(str(), "5 headlines da página/VSL"),
    quiz: arr(obj({
      tela: num(),
      tipo: str("abertura, pergunta única, pergunta múltipla, carregamento ('analisando…'), diagnóstico/causa raiz, prova/depoimento, resultado, chamada para o vídeo"),
      papel: str("funcional (cria o problema), identificadora (só classifica), benefício, prova ou transição"),
      pergunta: str("o texto da tela, curto (até 15 palavras), do jeito que ela fala; nunca abre com o nome do produto nem com 'para personalizar seu diagnóstico'"),
      opcoes: arr(str(), "curtas (até 8 palavras cada), na fala dela, cada uma uma situação que ela reconhece; vazio em tela sem opção"), por_que: str(),
    }), "TODAS as telas do quiz, na ordem; o número de telas segue a proposta e a estrutura do quiz original. Vazio se o funil não tem quiz"),
    // Igor, 14/11: "quiz é bom fazermos pelo menos testes A/B/C de 1ª sessão, para aumentar as chances de acerto"
    primeira_tela_abc: arr(obj({
      versao: str("A, B ou C"),
      headline: str("a headline da 1ª tela do quiz (a dobra que decide se ela começa)"),
      subheadline: str("a linha de apoio ou a pergunta de abertura"),
      angulo: str("o ângulo desta versão (diferente das outras duas)"),
    }), "só em funil com quiz: 3 versões da 1ª tela para teste A/B/C, cada uma com um ângulo diferente; vazio nos outros formatos"),
    resultado_quiz: str("a tela de resultado / diagnóstico antes do vídeo"),
    vsl: arr(obj({ bloco: str(), objetivo: str(), texto: str("o texto falado, pronto para gravar") }), "o roteiro do vídeo no tamanho do formato: VSL longa = micro lead, lead, superestrutura, história, mecanismo do problema, mecanismo da solução, criação do produto, close, formato; mini VSL depois do quiz (4 a 8 min) = abre retomando o diagnóstico do quiz, mecanismo curto, apresentação, oferta e close. O close ocupa perto de metade do texto"),
    conversa: arr(obj({
      etapa: str("boas-vindas, combinado, entrega, cobrança, comprovante, bônus, upsell, grupo"),
      quando: str("o gatilho: ao chegar, no sim, depois do PDF, ao receber o comprovante…"),
      tipo: str("texto, áudio, vídeo, imagem, pdf ou pix"),
      texto: str("a mensagem pronta para colar; em áudio e vídeo, o roteiro falado"),
      objetivo: str(),
    }), "só no X1: a conversa do WhatsApp, mensagem a mensagem, na ordem. Vazio nos outros formatos"),
    downsell: str("só no X1: a mensagem para quem diz não"),
    order_bump: obj({ titulo: str(), texto: str("o texto ao lado da caixinha no checkout") }),
    upsell: obj({ titulo: str(), texto: str("no Brasil low ticket: a oferta dentro da área de membros ou na mensagem de WhatsApp, no momento da esteira de valor (não página de 1 clique); fora do Brasil, a página de 1 clique") }),
    emails: arr(obj({ quando: str(), assunto: str(), texto: str() }), "3 e-mails de recuperação"),
    whatsapp: arr(obj({ quando: str(), texto: str() }), "3 mensagens de recuperação"),
    checagem_de_promessas: arr(str(), "cada promessa forte e de onde vem (o que a original ou o nicho já roda e escala)"),
  }),
  micro_leads: obj({
    vsl_existente: obj({
      duracao: str("a duração da VSL dele, se a transcrição veio"),
      como_abre: str("como a VSL atual abre, em 2 linhas (a micro lead que já roda)"),
      onde_emenda: str("em que frase (e minuto) a micro lead nova emenda na lead existente"),
    }),
    micro_leads: arr(obj({
      nome: str("ML01, ML02…"),
      angulo: str(), nivel: str("problema/dor, solução ou produto"),
      superestrutura: str("o assunto do momento em que pega carona (pode ser vazio)"),
      gancho_visual: str("o que aparece na tela nos 3 primeiros segundos"),
      texto: str("a micro lead falada, pronta para gravar: 150 a 300 palavras, o máximo de emoção"),
      emenda: str("a última frase, que entrega para a lead da VSL existente"),
      de_onde_veio: str("qual VSL ou anúncio do nicho inspirou a estrutura (Research)"),
    }), "5 micro leads com IDEIAS diferentes (não a mesma com outras palavras)"),
    novo_mecanismo: obj({
      problema: str(), solucao: str(),
      bloco_reescrito: str("o bloco de mecanismo reescrito para entrar na VSL; vazio se o modo não troca o mecanismo"),
    }),
    como_testar: arr(str(), "a ordem do teste, a verba e o que olhar para decidir"),
    checagem_de_promessas: arr(str(), "cada promessa forte e de onde vem (o que a original ou o nicho já roda)"),
  }),
  funil: obj({
    etapas: arr(obj({ ordem: num(), ferramenta: str("Inlead, TG Páginas, checkout, LEONA"), tipo: str(), conteudo: str(), proximo: str() })),
    quiz_inlead: arr(obj({ tipo: str("pergunta_unica, pergunta_multipla, carregamento, resultado, redirecionar"), titulo: str("o texto da tela como está na copy aprovada (curto)"), opcoes: arr(str()) })),
    paginas: arr(obj({ nome: str(), secoes: arr(str()) })),
    recuperacao: arr(obj({ gatilho: str("carrinho abandonado, boleto, pix pendente"), canal: str(), espera: str(), mensagem_ref: str() })),
    // Igor, 14/11: "ele tem que fazer checkout, conectado com o MCP da Ticto: checkout, banner, configurar o produto,
    // página de back redirect". O que a Ticto precisa para montar; no X1 fica vazio (o pagamento é Pix na conversa).
    checkout: obj({
      plataforma: str("Ticto (vazio no X1)"),
      produto_nome: str("o nome do produto como aparece no checkout"),
      preco: num(), preco_ancora: num("o preço riscado; 0 se não tiver"),
      banner: obj({ titulo: str("o texto do banner no topo do checkout"), subtitulo: str(), visual: str("o que aparece na imagem do banner") }),
      order_bumps: arr(obj({ nome: str(), preco: num(), chamada: str("o texto ao lado da caixinha, que vende o bump em 1 frase") })),
      garantia: str("ex.: 7 dias incondicional"),
      upsell: obj({ nome: str(), preco: num(), titulo: str("a headline da página de upsell 1-clique") }),
      downsell: obj({ nome: str(), preco: num(), titulo: str("a headline para quem recusou o upsell") }),
      back_redirect: obj({ titulo: str("a headline para quem tenta sair do checkout sem comprar"), oferta: str("o que se oferece (mais barato, parcelado, versão menor)"), preco: num(), secoes: arr(str(), "as seções da página, em ordem") }),
    }),
    checklist_publicacao: arr(str()),
  }),
  criativos: obj({
    angulos: arr(obj({ angulo: str(), por_que: str() })),
    videos: arr(obj({ nome: str("padrão AD### Hx"), conjunto: str("A (controle: a estrutura que o concorrente provou) ou B (exploração)"), estrutura_base: str("o anúncio validado de onde veio a estrutura (dele, do nicho ou de outro nicho), SEMPRE com o id entre parênteses, ex.: 'Top 1 da Lays (id 1064616289766923) · humilhação no supermercado'; no B a estrutura também vem de um validado, só o ângulo é novo"), angulo: str(), nivel: str("nível de consciência: problema/dor, solução ou produto"), movimento_do_angulo: str("a frase que É o ângulo, no universo da fatia (aparece nos hooks, na dor e no CTA)"), formato: str("UGC, expert, texto na tela…"), gancho_0_3s: str(), corpo: str(), cta: str(), duracao_s: num() }), "EXATAMENTE 10 anúncios (AD001 a AD010), cada um com um FORMATO diferente e um ÂNGULO diferente dos outros nove; hooks extras do mesmo anúncio (AD001 H2, H3) repetem o formato e o ângulo dele"),
    estaticos: arr(obj({ nome: str(), headline: str(), visual: str(), texto_apoio: str() }), "4 a 6"),
    o_que_evitar: arr(str(), "o que reprova na Meta neste nicho"),
  }),
  rastreamento: obj({
    eventos: arr(obj({ etapa: str(), evento: str(), como: str("pixel, API de conversões, webhook") })),
    utms: obj({ padrao: str(), exemplo: str() }),
    compra_teste: arr(str(), "passo a passo da compra de teste"),
    checagem_diaria: arr(str()),
    o_que_o_sistema_nao_cobre: arr(str()),
  }),
  trafego: obj({
    estrutura: arr(obj({ campanha: str(), tipo: str("CBO 1:3:1 validado, teste de AD CBO 1:7:1…"), orcamento_dia_brl: num(), conjuntos: str(), anuncios: str() })),
    cpa_maximo_brl: num(), cpa_alvo_brl: num(),
    regras: arr(obj({ quando: str(), acao: str("matar, manter, escalar, pedir criativo") })),
    primeiros_7_dias: arr(str()),
    pedidos_de_criativo: arr(str(), "o que pedir ao Produtor de criativos quando cansar"),
  }),
};

// ── prompts ─────────────────────────────────────────────────────────────────
export const SYSTEM_BASE = `Você faz parte da esteira de ofertas de uma operação brasileira de infoprodutos low ticket vendidos com tráfego pago na Meta (Facebook/Instagram), checkout Hotmart, quizzes no Inlead, páginas no TG Páginas e recuperação por WhatsApp na LEONA.

Regras que valem para toda etapa:
- MODELAR não é copiar. Pegue estrutura, mecanismo de venda e o que está provado que converte; texto, promessa, nome e identidade visual são novos.
- MODELAR O QUE VENDE (Igor, 14/11: "você sempre deixa as coisas menos black, e é justamente isso que faz vender"). Mantenha a força da original: a superestrutura (ex.: "Mounjaro natural", celebridade, programa de TV), a promessa, o prazo ("em X dias"), o mecanismo com o nome que pega e os termos fortes que o concorrente já roda e escala. Não suavize nem troque por versão "mais segura": se ele roda e escala, é isso que vende; se der, suba um degrau. Se algum princípio do mapa abaixo pedir para amaciar a promessa, vale esta regra.
- DEPOIMENTO ENCENADO COM IA VALE (Igor, 15/11: "criativo sem depoimento não vende… pode ser de IA"): personagem de IA com nome e idade falando em primeira pessoa (filha contando da mãe, aluna em diário DIA 1/3/7, entrevistada no podcast) é encenação e passa; não reprove nem tire nota por isso.
- Três limites que ficam (não enfraquecem a promessa): resultado conquistado só real (nenhuma personagem afirma que perdeu X kg ou X cm, nada de print de resultado; antes e depois ENCENADO com a personagem de IA vale (Igor, 16/11: "antes e depois pode sim"), sem número conquistado; o que não existe fica [NÚMERO REAL AQUI]); nada mandando parar remédio ou tratamento; nada falando com menor de idade.
- Português do Brasil, direto, sem cara de IA (nada de "descubra", "revolucionário", "jornada", travessões em excesso).
- Se faltar informação, diga o que falta no campo próprio em vez de inventar.
- Mecanismo com o nome que a cliente entende e repete; se o concorrente usa termo forte de saúde ou de remédio como superestrutura, ele fica (com o porquê explicado em palavras simples).
- Âncora de preço só se for verdade (um preço que existe). Não invente "de R$ 197".`;

/** A regra de Atributos Pessoais da Meta, para quem escreve anúncio (criativos e micro leads). */
const META_ATRIBUTOS = `Política de Atributos Pessoais da Meta (o anúncio cai se violar): nunca afirme nem insinue que a pessoa TEM um atributo (\"você está acima do peso\", \"você que foi traída\", \"você com ansiedade\", \"seu ex te largou\"); fale da situação em terceira pessoa ou em primeira pessoa de quem conta (\"eu fiquei…\", \"muitas mulheres…\"). Isso muda só o jeito de escrever: a promessa, o prazo e a superestrutura ficam fortes.\n\n`;

export function promptDaEtapa(etapa: Etapa, ctx: {
  ficha: Record<string, unknown>;
  pagina?: string;
  anuncios?: string[];
  etapas: Record<string, unknown>;
  propostaEscolhida?: unknown;
  /** O dossiê da aba Ofertas (robô do PC), já em texto. Vazio quando a oferta não tem dossiê. */
  dossie?: string;
  /** Princípios do mapa de conhecimento escolhidos para esta etapa. */
  conhecimento?: string;
  /** As ofertas do mesmo nicho (só na etapa nicho), já em texto. */
  irmas?: string;
  /** O que o colega pediu na revisão (o orquestrador manda refazer uma vez com isto). */
  ajuste?: { por: string; ajustes: string[]; anterior?: unknown } | null;
  /** O que a esteira levantou além do dossiê: transcrição dos anúncios (Ravi) ou da VSL e as telas do quiz (Lia). */
  material?: string;
  /** O modo de modelagem (esteira-modos.ts): o que este agente muda no trabalho dele. */
  foco?: string;
  /** Ordem nova (Igor, 15/11): a esteira de valor vem antes das propostas (ordemDaOferta em esteira-orquestrador.ts). */
  esteiraAntes?: boolean;
}): { contexto: string; user: string } {
  const r = promptBase(etapa, ctx);
  if (ctx.foco) r.contexto += `\n\n${ctx.foco}`;
  // a skill criativos-sda é o método da casa para copy e criativos (Igor, 13/11)
  if (etapa === "copy" || etapa === "criativos" || etapa === "micro_leads") r.contexto += `\n\n${REGRAS_CRIATIVOS_SDA}`;
  if (ctx.ajuste?.ajustes?.length) {
    r.user += `\n\nREVISÃO DO TIME: ${ctx.ajuste.por} revisou a sua entrega anterior e pediu estes ajustes. Refaça a entrega INTEIRA atendendo a todos, mantendo o que estava bom:\n${ctx.ajuste.ajustes.map((a, i) => `${i + 1}. ${a}`).join("\n")}`;
    if (ctx.ajuste.anterior) r.user += `\n\nA SUA ENTREGA ANTERIOR (parta dela: mude o que foi pedido e mantenha o resto)\n${JSON.stringify(ctx.ajuste.anterior).slice(0, 20_000)}`;
  }
  const casa = ctx.conhecimento
    ? `\n\nPRINCÍPIOS DA CASA (do mapa de conhecimento das aulas; valem mais que o seu palpite)\n${ctx.conhecimento}`
    : "";
  const dossie = ctx.dossie
    ? `DOSSIÊ DA ABA OFERTAS (montado pelo robô a partir dos anúncios, do funil e da régua de impressões dele; o que está APROVADO o Igor já decidiu, siga)\n${ctx.dossie}\n\n`
    : "";
  return { contexto: r.contexto + casa, user: dossie + r.user };
}

/** O funil é X1 (venda no WhatsApp): o plano da oferta diz. */
function ehX1(etapas: Record<string, unknown>): boolean {
  const p = (etapas.plano ?? {}) as { tipo?: string; modo?: string };
  return p.tipo === "x1" || p.modo === "x1_funil";
}

/** Igor, 14/11: "no X1 o que a gente tem que melhorar é a oferta, o que é entregue, e isso você não vai ter acesso;
 *  a análise comparativa dos três concorrentes deve ser 100% focada em criativos: formatos, ângulos… O X1 é mais
 *  simples, o foco é criativo: volume, com qualidade, com variedade de ângulo". */
const NICHO_X1 = `Você é o Analista do nicho (análise comparativa) num funil X1: a venda acontece na conversa do WhatsApp, que não dá para ver, então NÃO compare funil, VSL, blocos de copy nem mecanismo por dentro. A comparação é 100% CRIATIVOS. Entre as ofertas do mesmo nicho abaixo, fique com as 3 que vendem para a MESMA cliente com o MESMO tipo de produto (ex.: receitas, cardápio, plano alimentar) e mais escalam, e leia de verdade os anúncios de cada uma (fala transcrita, formato, edição). Compare lado a lado: quais FORMATOS cada uma usa e quanto (vitrine do entregável, UGC, receita sendo feita, antes e depois, depoimento, talking head, carrossel/estático…), quais ÂNGULOS (dor, desejo, medo, curiosidade, prova), os GANCHOS dos primeiros 3 segundos, como mostram o entregável e o preço, o volume e a variedade de criativos no ar, e o que se repete em todas (padrão provado: melhore, não corte). Em pesquisa_por_bloco, os "blocos" são os elementos do criativo, nesta ordem: formato, ângulo, gancho (0–3 s), vitrine do entregável, prova, preço e chamada, edição e ritmo, volume e variedade. Em cada um: o que cada oferta faz, de qual roubar e o que melhorar. No frankenstein, a peça de criativo mais forte de cada uma. Em como_adaptar, o que levar para os NOSSOS criativos (formatos e ângulos a testar, e os que ninguém usa ainda).`;


type L_ = Record<string, unknown>;
const cortaTxt = (s: unknown, n: number) => { const x = String(s ?? ""); return x.length > n ? `${x.slice(0, n)}…` : x; };

/** Etapa criativos (Igor, 01/12): os 10 melhores anúncios do Ravi, resumidos (a estrutura em uma linha por anúncio) em vez
 *  da análise inteira. A modelagem precisa da sequência de funções, do ângulo, do formato e do que levar. */
export function anunciosTop10(etapas: Record<string, unknown>): string {
  const r = ((etapas.anuncios as L_ | undefined)?.resultado ?? null) as L_ | null;
  if (!r) return "";
  const lista = (Array.isArray(r.anuncios) ? (r.anuncios as L_[]) : []).slice(0, 10).map((a) => ({
    id: a.id, hook: cortaTxt(a.hook, 160), copy: cortaTxt(a.copy, 220),
    estrutura: (Array.isArray(a.estrutura_invisivel) ? (a.estrutura_invisivel as L_[]) : []).map((b) => `${b.t ?? ""} ${b.bloco ?? ""} (${cortaTxt(b.funcao, 55)})`).join(" > "),
    angulo: a.angulo, formato: a.formato, nivel: a.nivel_consciencia, modelar: cortaTxt(a.o_que_modelar, 150),
  }));
  return JSON.stringify({
    resumo: r.resumo, formato_mais_usado: r.formato_mais_usado, angulo_mais_forte: r.angulo_mais_forte, top10: lista,
    estrutura_padrao: r.estrutura_invisivel_padrao, angulos: r.angulos, formatos: r.formatos, padrao_edicao: r.padrao_edicao,
  });
}

/** Etapa criativos: da copy aprovada só o que o roteiro de vídeo usa (headlines, big idea/promessa, mecanismo, oferta, CTA). */
export function copyEssencia(etapas: Record<string, unknown>): string {
  const r = ((etapas.copy as L_ | undefined)?.resultado ?? null) as L_ | null;
  if (!r) return "null";
  const peca = /headline|promessa|big idea|mecanismo|oferta|cta|chamada|fechamento|close/i;
  const vsl = (Array.isArray(r.vsl) ? (r.vsl as L_[]) : []).filter((b) => peca.test(`${b.bloco ?? ""} ${b.objetivo ?? ""}`))
    .map((b) => ({ bloco: b.bloco, objetivo: b.objetivo, texto: cortaTxt(b.texto, 700) }));
  const quiz = (Array.isArray(r.quiz) ? (r.quiz as L_[]) : []).filter((q) => /diagn|causa|resultado|chamada/i.test(String(q.tipo ?? "")))
    .map((q) => ({ tipo: q.tipo, pergunta: q.pergunta }));
  const ess: L_ = { formato_do_funil: r.formato_do_funil, headlines: r.headlines, resultado_quiz: r.resultado_quiz, vsl, quiz };
  const s = JSON.stringify(ess);
  // sem blocos reconhecíveis (copy de outro formato): não perde nada, só compacta e limita
  return vsl.length || r.headlines ? s : cortaTxt(JSON.stringify(r), 12_000);
}

/** Etapa criativos: dos comentários (Nina) só os ângulos mais curtidos com o gancho, o que exige cuidado e como ela fala. */
export function vozEssencia(etapas: Record<string, unknown>): string {
  const r = ((etapas.voz as L_ | undefined)?.resultado ?? null) as L_ | null;
  if (!r) return "null";
  const angulos = (Array.isArray(r.temas) ? (r.temas as L_[]) : []).flatMap((tm) =>
    (Array.isArray(tm.angulos) ? (tm.angulos as L_[]) : []).map((a) => ({
      tema: tm.tema, nome: a.nome, curtidas: Number(a.curtidas) || 0, dizem: cortaTxt(a.o_que_dizem, 160),
      frase: cortaTxt(a.frase_real, 130), novo: a.novo, gancho: cortaTxt(a.gancho, 160),
    })));
  angulos.sort((x, y) => y.curtidas - x.curtidas);
  const cuidado = (Array.isArray(r.com_cuidado) ? (r.com_cuidado as L_[]) : []).map((c) => ({ nome: c.nome, como_usar: cortaTxt(c.como_usar, 120) }));
  return JSON.stringify({
    resumo: r.resumo, angulos_mais_curtidos: angulos.slice(0, 20), com_cuidado: cuidado,
    como_falam: cortaTxt(JSON.stringify(r.como_falam ?? ""), 1200), angulos_de_criativo: r.angulos,
  });
}

/** Etapa criativos: da análise da original só gancho, promessa, mecanismo, preço e a estrutura em uma linha por bloco. */
export function analiseEssencia(etapas: Record<string, unknown>): string {
  const r = ((etapas.analise as L_ | undefined)?.resultado ?? null) as L_ | null;
  if (!r) return "null";
  const blocos = (k: string) => (Array.isArray(r[k]) ? (r[k] as L_[]) : []).map((b) => `${b.bloco ?? b.tipo ?? ""} (${cortaTxt(b.funcao ?? b.o_que_faz ?? "", 70)})`).join(" > ");
  return JSON.stringify({
    resumo: r.resumo, publico: r.publico, promessa_principal: r.promessa_principal, mecanismo: r.mecanismo, tipo_funil: r.tipo_funil,
    preco: r.preco, garantia: r.garantia, ganchos_dos_anuncios: r.ganchos_dos_anuncios, estrutura: blocos("estrutura"),
    vsl: blocos("vsl_blocos"), pontos_fortes: r.pontos_fortes, riscos_de_politica: r.riscos_de_politica,
  });
}

function promptBase(etapa: Etapa, ctx: {
  ficha: Record<string, unknown>;
  pagina?: string;
  anuncios?: string[];
  etapas: Record<string, unknown>;
  propostaEscolhida?: unknown;
  irmas?: string;
  material?: string;
  esteiraAntes?: boolean;
}): { contexto: string; user: string } {
  const ficha = JSON.stringify(ctx.ficha, null, 2);
  const fase1 = (k: "anuncios" | "mecanismo" | "voz", titulo: string) =>
    ctx.etapas[k] && (ctx.etapas[k] as { estado?: string }).estado === "pronto" ? `\n\n${titulo}\n${de(k)}` : "";
  // Igor, 01/12 (otimização): JSON compacto (sem indentação) no que é colado nos pedidos; o conteúdo é o mesmo.
  const de = (k: string) => JSON.stringify((ctx.etapas[k] as { resultado?: unknown } | undefined)?.resultado ?? null);
  switch (etapa) {
    case "anuncios":
      return {
        contexto: `Você é o Analista de anúncios. Faça a análise profunda dos melhores anúncios do concorrente: a copy (da transcrição), a estrutura invisível (a função de cada trecho, não o texto), o ângulo, o formato do criativo, o nível de consciência e o padrão de edição. O robô já mediu e dissecou cada anúncio (estrutura por tempo, edição, ângulo); a sua parte é juntar com a fala transcrita, corrigir o que estiver errado e achar o PADRÃO entre eles. Os anúncios vêm do mais forte (mais impressões medidas / mais tempo no ar) para o mais fraco.`,
        user: `FICHA\n${ficha}\n\nOS ANÚNCIOS (robô + transcrição da esteira)\n${ctx.material || "(nenhum anúncio com vídeo no dossiê)"}\n\nAnalise. Em copy, ponha a fala transcrita limpa (sem inventar o que não foi dito); se não houver transcrição, deixe vazio e diga nas lacunas. A estrutura invisível de um anúncio só sai da TRANSCRIÇÃO ou da estrutura por tempo que o robô mediu; anúncio sem nenhuma das duas fica com estrutura vazia e entra nas lacunas (nada de deduzir pelo hook). Diga em cada anúncio de onde veio a estrutura (\"transcrição\" ou \"robô\"). Em estrutura_invisivel_padrao, a sequência de funções que se repete. Conte ângulos e formatos entre TODOS os anúncios listados.`,
      };
    case "analise":
      return {
        contexto: `Você é a Analista de funil. Destrinche o funil da oferta concorrente para ela ser modelada: TODAS as etapas na ordem (cada tela do quiz), a VSL bloco a bloco pela transcrição (blocos do Felipe Santana: micro lead, lead, história, mecanismo do problema, mecanismo da solução, criação do produto, close), o checkout com preço e o back. No quiz, o papel de cada pergunta: funcional (cria o problema, faz ela perceber o que está errado) ou identificadora (só classifica), e onde entra o benefício.`,
        user: `FICHA DO MINERADOR\n${ficha}\n\nO FUNIL (telas do quiz raspadas pelo robô e VSL transcrita pela esteira)\n${ctx.material || "(o robô ainda não mapeou o funil)"}\n\nTEXTO DA PÁGINA DE DESTINO (extraído do HTML, pode estar incompleto)\n${ctx.pagina || "(não foi possível ler a página)"}\n\nANÚNCIOS VISTOS NO GARIMPO\n${(ctx.anuncios ?? []).map((a, i) => `${i + 1}. ${a}`).join("\n") || "(nenhum)"}${fase1("anuncios", "ANÁLISE DOS ANÚNCIOS (Ravi)")}\n\nDestrinche. Em etapas_do_funil, uma linha por tela, na ordem. Se tem VSL e veio a transcrição, preencha vsl_blocos com o minuto de início de cada bloco; sem transcrição, diga nas lacunas que o vídeo não foi lido. Em resumo_funil, uma linha só.`,
      };
    case "voz":
      return {
        contexto: `Você é a Analista da voz do público. Abaixo estão comentários REAIS de vídeos do nicho no YouTube, no TikTok e no Instagram (os mais curtidos primeiro; [mulher]/[homem] quando dá para saber). Agrupe em TEMAS e, dentro de cada tema, em ÂNGULOS com o nome que ELAS usariam (\"Viúva de marido vivo\", \"Me sinto uma mulher invisível\"), contando quantos comentários sustentam cada um e as curtidas somadas; diga o que elas dizem (a situação concreta), um comentário literal curto, se é novo perto dos anúncios dela e das concorrentes e uma ideia de gancho com palavras NOSSAS. Fique com quem é a cliente da oferta (comentário de quem não é a cliente, letra de música, piada sem dor e spam ficam de fora). Separe em com_cuidado o que envolve menor de idade, remédio, saúde, fé ou abuso, dizendo como usar com segurança. PROFUNDIDADE (Igor, 14/11: "de 3 mil comentários só trouxe 5 ângulos? tá muito fraco"): leia TODOS os comentários e tire de 25 a 40 ângulos. Ângulo é uma situação ESPECÍFICA e concreta que várias pessoas descrevem, não uma categoria: "dor no joelho" é categoria; "travo de dor e não consigo nem calçar o sapato", "deitar no chão pra treinar dói e levantar é um pesadelo", "assisto o treino deitada no sofá" são ângulos. Quebre cada tema grande em vários ângulos assim (como na pesquisa da skill: "Viúva de marido vivo", "Somos dois irmãos: um vira pro lado e dorme", "Acha que eu sou lanterna, só me procura de noite"). Ângulo com um comentário só vale se tiver muita curtida. Além disso: Extraia as dores, os desejos, as objeções e o jeito como essa cliente fala, sempre com a frase literal do comentário como prova (sem inventar nem corrigir o português dela). Separe dor (o que ela sente) de problema (o que causa). Depois tire de 5 a 8 ângulos de criativo que nascem desses comentários (o que mais gera identificação), cada um com um gancho de 0–3 s na voz delas. Ignore comentário de outra pessoa vendendo, spam e marcação de amigo sem conteúdo.`,
        user: `FICHA\n${ficha}\n\nOS COMENTÁRIOS (vídeo de onde veio · curtidas · texto)\n${ctx.material || "(a raspagem não trouxe comentários: diga nas lacunas)"}\n\nExtraia. Em frase_real, só o texto que está aqui.`,
      };
    case "mecanismo":
      return {
        contexto: `Você é a Analista de mecanismo. Diga qual é o mecanismo do PROBLEMA (por que a cliente tem o problema, segundo eles) e o mecanismo da SOLUÇÃO (por que o produto resolve), e a explicação em uma frase curta. Trabalhe em cima da FALA CRUA (transcrição dos anúncios, telas do quiz, transcrição da VSL), não de resumo: é ali que o mecanismo está dito. Descreva o mecanismo DELES como eles vendem, com as palavras deles; não invente um mecanismo novo (isso é da Estrategista). Separe o problema da dor (dor é o que ela sente; problema é o que causa). Mostre como eles PROVAM a causa (o Felipe chama de "teste dos gêmeos": a prova que tira a culpa dela). Se não houver mecanismo explícito, diga o implícito e aponte nas lacunas. ANTES do mecanismo, identifique o PRODUTO: o que a cliente recebe (entregáveis e formato), pelos criativos e pelo funil. O mecanismo tem que bater com esse produto: se o produto é comida (receitas, plano alimentar, shots), a solução é o que essa comida faz, do jeito que os criativos dizem (ex.: "refeição que limpa o fígado"); o problema é o que os criativos dizem que ela tem, na linguagem deles. Não troque por um diagnóstico clínico que os criativos não usam (ex.: "esteatose hepática grau 2") nem por uma solução que o produto não entrega.${ehX1(ctx.etapas) ? " No X1 a conversa do WhatsApp não é acessível: o mecanismo e o produto saem dos CRIATIVOS (o que mostram e o que falam) e do que a Lia anotou." : ""}`,
        user: `FICHA\n${ficha}\n\nA FALA CRUA (anúncios transcritos, telas do quiz e VSL transcrita)\n${ctx.material || "(sem transcrição)"}${fase1("anuncios", "ANÁLISE DOS ANÚNCIOS (Ravi)")}\n\nO FUNIL POR DENTRO (Lia)\n${de("analise")}\n\nAche o mecanismo. Em citacoes, só frases LITERAIS da fala crua, com onde aparecem. Em onde_aparece, cite o anúncio, a tela do quiz ou o minuto da VSL.`,
      };
    case "nicho":
      return {
        contexto: ehX1(ctx.etapas) ? NICHO_X1 : `Você é o Analista do nicho (análise comparativa, o Research do Felipe Santana). Entre as ofertas do mesmo nicho abaixo, fique com as 3 de estrutura MAIS PRÓXIMA da escolhida (mesmo tipo de funil, mesmo formato de criativo, mesma cliente) e LEIA de verdade o que cada uma faz: a fala transcrita dos anúncios, as telas do quiz, a VSL transcrita. Disseque lado a lado: qual formato de criativo cada uma mais usa, qual o funil, qual o mecanismo, qual a oferta. Depois monte a tabela BLOCO A BLOCO do Felipe: os blocos dependem do tipo de funil (VSL: micro lead, lead, superestrutura, história, mecanismo do problema, mecanismo da solução, criação do produto, close, formato; quiz: abertura, perguntas que criam o problema, perguntas que só classificam, carregamento/diagnóstico, resultado, oferta; página: as seções). Em cada bloco: o que cada oferta faz, de qual roubar e o que melhorar. Para escolher de quem roubar, pese três coisas: qual escalou mais, qual é mais simples e fluida, e qual encaixa no mecanismo. A parte pode vir picada (o teste de uma, sem a causa que ela defende). Um mecanismo do problema só, sem combo; a solução é um degrau ACIMA da delas, nunca a mesma (o erro de quem modela é copiar a solução). A melhoria tem alavancas fixas: simplificar, dar cadência, mais prova, mais agressividade, mais promessa, encurtar. O que TODAS as que escalam fazem (telas de "analisando suas respostas", diagnóstico antes da oferta, barra de progresso) é padrão provado: melhore, não corte. A sofisticação do mercado se lê nos anúncios das concorrentes. Faça também o Frankenstein do Felipe Santana: a maioria das copies que escalam é montada com peças de copies que venderam (a lead de uma, a causa de outra, as perguntas de uma terceira). Compare a oferta escolhida com as do mesmo nicho abaixo e diga, elemento por elemento, qual delas tem a peça mais forte e o que pegar. Depois de juntar, a peça é melhorada: mais prova, mais específica. Cuidado do próprio Felipe: estrutura do mesmo nicho a cliente reconhece; por isso liste o que todas repetem (não trazer) e sugira um nicho paralelo de onde vem a estrutura. Pegue a função de cada peça, nunca a frase. Em como_adaptar, o nosso mecanismo joga no MESMO campo que vende no nicho (se elas vendem metabolismo e barriga, o nosso também fala de metabolismo e barriga), com nome e imagem nossos e uma imagem que dá para ver.`,
        user: `OFERTA ESCOLHIDA\n${ficha}${fase1("anuncios", "OS ANÚNCIOS DELA (Ravi)")}\n\nO FUNIL DELA (Lia)\n${de("analise")}${fase1("mecanismo", "O MECANISMO DELA (Gabi)")}\n\nAS OUTRAS DO MESMO NICHO (as de estrutura mais próxima primeiro, depois as de maior escala)\n${ctx.irmas || "(nenhuma outra oferta do mesmo nicho no garimpo)"}\n\nCompare. Em ofertas, a escolhida vem primeiro e depois as 3 mais próximas (no máximo 4 linhas). Em pesquisa_por_bloco, todos os blocos do tipo de funil da escolhida, na ordem, e em por_oferta só o que você leu (se não tem a VSL ou as telas de uma, diga). No frankenstein, um elemento por linha (formato de criativo, funil, mecanismo do problema, mecanismo da solução, oferta, lead, prova, ganchos…), com a oferta de onde vem a peça mais forte.`,
      };
    case "estrategia": {
      // Igor, 15/11: na ordem nova a esteira de valor (Lu) já foi montada e revisada; as propostas saem em cima dela
      const esteira = ctx.esteiraAntes ? monetizacaoAprovada(ctx.etapas) : "";
      const precoEBack = esteira
        ? `PREÇO E BACK VÊM DA ESTEIRA (Igor, 15/11: "como tu vai construir a oferta com order bump, preços e tudo mais, se a esteira ainda não foi definida?"): a esteira de valor já foi montada e revisada (abaixo). Em cada proposta, o preço de entrada, a âncora, os order bumps e o upsell saem dela (no Brasil low ticket, o upsell é o primeiro da área de membros); o produto da frente segue o front da esteira (formato e tipo de produto), com o nome, o mecanismo e o ângulo de cada proposta. Pode ajustar preço ou bump para encaixar numa proposta, mas só com motivo, dito em por_que_vai_funcionar ("mudei o bump X da esteira para Y porque…"); sem motivo, fica o da esteira.`
        : `Preço em reais: no modo que mantém a oferta (trocar mecanismo, trocar mecanismo + micro leads), o MESMO preço da original; nos outros, low ticket (até R$ 97 no front) com o preço dele de âncora. Escreva o back (bumps e upsell) junto com o front: o front é que cria o upsell, e cada etapa do back continua o processo do front sem trocar o tipo de produto.`;
      return {
        contexto: `Você é o Estrategista. Transforme o destrinche em 3 propostas de oferta NOSSAS (sempre 3, distintas entre si), modeladas na original. Mantenha o que faz a original vender (o desejo que ela promete, a força da promessa, formato de entrega, prova, preço de entrada); mude o nome, o mecanismo e o ângulo de entrada. ${ANCORA_NA_PESQUISA} ${precoEBack} ${REGRA_DO_BACK} Mecanismo do problema: nome bobo e imagem visível. Mecanismo da solução: de um lugar inesperado, nunca o mesmo do problema. Se o dossiê já tem a nossa oferta, parta dela (melhore, não ignore).`,
        user: `FICHA\n${ficha}${rankingDaPesquisa(ctx.etapas)}${esteira}\n\nO FUNIL DELES (Lia)\n${de("analise")}${fase1("voz", "A VOZ DO PÚBLICO (Nina): dores, desejos e como elas falam, dos comentários reais")}${fase1("mecanismo", "O MECANISMO DELES (Gabi): o nosso supera este, sem copiar")}${fase1("anuncios", "OS ANÚNCIOS DELES (Ravi)")}${ctx.etapas.nicho ? `\n\nCOMPARAÇÃO NO NICHO (Frankenstein: a peça mais forte de cada oferta do nicho; use, não copie)\n${de("nicho")}` : ""}\n\nPrimeiro ache o desejo dominante (no ranking acima); depois monte a persona, as 2 propostas principais nele e a alternativa. Em cada proposta separe o que modelamos do que é nosso.${esteira ? " Preço, âncora, bumps e upsell de cada proposta vêm da esteira de valor acima (ajuste só com motivo)." : ""}`,
      };
    }
    case "monetizacao": {
      // as regras dos bumps e upsells valem nas duas ordens
      const regras = `${REGRA_DO_BACK} Cada item continua o processo do front sem trocar o tipo de produto (se o front é treino, o bump é um pedaço do treino, não um e-book de receitas solto). O bump é decidido no mesmo clique: barato perto do front (20% a 50% dele) e óbvio de querer. O upsell aparece no momento em que ela está ganhando. PRODUTO COMPLEMENTAR FORTE (Igor, 14/11: "achei fraco"): o bump bom resolve o que vem logo depois do front ou o que dá medo nele (acelerar o resultado, tirar o esforço, proteger do erro, a versão pronta/feita para ela); nunca um extra genérico (e-book solto, aula avulsa sem ligação). Dê 5 bumps e 4 upsells, cada um de um tipo diferente, para o dono escolher. Igor, 14/11: traga SUGESTÕES, curtas e simples (o que é, o preço e o porquê em uma linha), não um desenho completo; o dono aprova e depois a gente monta. E não invente bump da cabeça: parta do que as ofertas que ESCALAM no nicho põem no checkout e no back (a original e as da comparação, abaixo) e diga em por_que_complementa de qual veio a ideia; o bump bom é o pedaço que falta para ela ter o resultado mais rápido ou mais fácil.`;
      const nichoPrecos = `${ctx.etapas.nicho ? `\n\nAS QUE ESCALAM NO NICHO (Nando: preço e oferta de cada uma)\n${JSON.stringify(((ctx.etapas.nicho as { resultado?: { ofertas?: unknown[] } } | undefined)?.resultado?.ofertas ?? []).map((o) => { const x = o as Record<string, unknown>; return { nome: x.nome, preco_front: x.preco_front, oferta_e_back: x.preco_e_back }; }), null, 2)}` : ""}`;
      if (ctx.esteiraAntes) {
        // Igor, 15/11: "como tu vai construir a oferta com order bump, preços e tudo mais, se a esteira ainda não foi
        // definida?". Na ordem nova não há proposta: a esteira sai da pesquisa e a Bia monta as propostas em cima dela.
        const mec = ((ctx.etapas.mecanismo as { resultado?: Record<string, unknown> } | undefined)?.resultado ?? null);
        return {
          contexto: `Você é o Estrategista de monetização (a esteira de valor). A esteira vem ANTES das propostas: ainda não há proposta, e a Estrategista vai montar as 3 propostas em cima do que você definir aqui (preço de entrada, bumps e upsell de cada proposta saem desta esteira). A partir da pesquisa (o produto e o checkout da original, o mecanismo deles, o desejo dominante e as que escalam no nicho), defina: o front (o tipo de produto e o formato de entrega que a pesquisa mostra que vende, sem nome nem mecanismo, que são das propostas), o preço do front com âncora real (low ticket até R$ 97 no Brasil, perto do que a original e as que escalam cobram; no modo que mantém a oferta, o mesmo preço da original), os order bumps, os upsells, o downsell e o back redirect, e a conta do ticket médio. Tudo serve para as 3 propostas: cada item continua o processo do front, não um mecanismo específico. ${regras}`,
          user: `FICHA (país e preço)\n${ficha}${rankingDaPesquisa(ctx.etapas)}\n\nO QUE A ORIGINAL VENDE, O CHECKOUT E O BACK DELA (Lia)\n${de("analise")}${mec ? `\n\nO PRODUTO E O MECANISMO DELES (Gabi)\n${JSON.stringify({ produto_que_vendem: mec.produto_que_vendem, problema: mec.problema, solucao: mec.solucao, superestrutura: mec.superestrutura }, null, 2)}` : ""}${nichoPrecos}\n\nAinda não há proposta aprovada: monte a esteira de valor (sugestões) a partir da pesquisa. Ela é a base de preço e de back das propostas. Se o seu cargo já estudou monetização (lições e estudos abaixo), use.`,
        };
      }
      return {
        contexto: `Você é o Estrategista de monetização (a esteira de valor). A partir da proposta aprovada, monte o back: preço do front com âncora real, 2 ou 3 order bumps, upsells, downsell e back redirect, e a conta do ticket médio. ${regras}`,
        user: `FICHA (país e preço)\n${ficha}\n\nPROPOSTA APROVADA\n${JSON.stringify(ctx.propostaEscolhida, null, 2)}\n\nO QUE A ORIGINAL FAZ NO CHECKOUT E NO BACK (Lia)\n${de("analise")}${nichoPrecos}\n\nMonte a esteira de valor (sugestões).`,
      };
    }
    case "copy":
      return {
        contexto: `Você é o Copywriter de resposta direta. Escreva a copy completa da proposta aprovada, NO FORMATO DO FUNIL DELA (Igor, 13/11: "a da Lays é quiz + mini VSL"). No quiz + mini VSL, a mini VSL fica DENTRO do próprio quiz (a última tela do Inlead, com o vídeo e o botão para o checkout), não numa página separada (Igor, 14/11). Em todo funil com quiz, escreva também 3 versões da 1ª tela (primeira_tela_abc: A, B e C, cada uma com um ângulo diferente) para testar a abertura. Quiz + mini VSL: o quiz carrega a maior parte da venda; escreva TODAS as telas, na ordem, seguindo as funções do quiz original tela a tela (perguntas que criam o problema, perguntas que classificam, telas de "analisando suas respostas", diagnóstico da causa raiz, prova, resultado, chamada para o vídeo) com o nosso texto, no número de telas da proposta; a mini VSL (4 a 8 min, ~600 a 1100 palavras) começa retomando o diagnóstico do quiz, explica o mecanismo em poucas frases e vai para a oferta e o close. VSL longa: todos os blocos do Felipe, micro lead com o máximo de emoção em 150 a 300 palavras. O roteiro deve estar pronto para gravar (falado, frases curtas). O close ocupa perto de metade da VSL (oferta, entregáveis, bônus, garantia, preço, objeções). Se o dossiê tem copy APROVADA ou anúncios validados dele, escreva na estrutura deles (Igor: sem mecanismo inventado). Prova só real: depoimento que não existe fica como [DEPOIMENTO REAL AQUI]. X1 (venda no WhatsApp): sem VSL nem quiz; a copy é a conversa (veja o MODO abaixo).`,
        user: `PROPOSTA APROVADA PELO DONO\n${JSON.stringify(ctx.propostaEscolhida, null, 2)}${monetizacaoAprovada(ctx.etapas)}${fase1("voz", "A VOZ DO PÚBLICO (Nina): escreva com as palavras delas")}\n\nPERSONA\n${JSON.stringify((ctx.etapas.estrategia as { resultado?: { persona?: unknown } } | undefined)?.resultado?.persona ?? null, null, 2)}\n\nO FUNIL DA ORIGINAL TELA A TELA (Lia: a estrutura que você segue, não as frases)\n${de("analise")}${ctx.etapas.nicho ? `\n\nPESQUISA BLOCO A BLOCO DO NANDO (de quem roubar cada bloco e o que melhorar)\n${JSON.stringify((ctx.etapas.nicho as { resultado?: { pesquisa_por_bloco?: unknown; frankenstein?: unknown } } | undefined)?.resultado?.pesquisa_por_bloco ?? (ctx.etapas.nicho as { resultado?: { frankenstein?: unknown } } | undefined)?.resultado?.frankenstein ?? null, null, 2)}` : ""}\n\nEscreva no formato da proposta. Se o formato não tem quiz, devolva quiz vazio; no X1, vsl e quiz vazios e a conversa completa. Em checagem_de_promessas, liste cada promessa forte e por que é sustentável.`,
      };
    case "micro_leads":
      return {
        contexto: `${META_ATRIBUTOS}Você é o Copywriter de micro leads. A VSL da oferta já existe e vende; o trabalho é escrever ABERTURAS novas (micro leads) para testar contra a atual, sem mexer no resto do vídeo. Regra do Felipe Santana: antes de escrever, leia como abrem as VSLs que escalam no nicho (a pesquisa do Nando) e roube a ESTRUTURA, nunca a frase. Nunca do zero (Igor, 14/11): cada micro lead parte da estrutura de abertura de uma VSL ou anúncio que já funciona (diga qual em de_onde_veio); ângulo novo só se vier dos comentários (Nina). Micro lead: o máximo de emoção em 150 a 300 palavras, falada, que termina emendando na lead existente sem costura aparente. Cada uma com uma ideia diferente (ângulo, superestrutura ou nível de consciência), não a mesma com outras palavras. Prova só real; depoimento que não existe fica como [DEPOIMENTO REAL AQUI]. Em conversão caindo, troca-se a micro lead, não a lead.`,
        user: `FICHA\n${ficha}${rankingDaPesquisa(ctx.etapas)}\n\nA VSL DELA (transcrita, com minutos) E O FUNIL\n${ctx.material || "(a VSL não foi transcrita: escreva pela estrutura da Lia e diga em vsl_existente que não leu)"}\n\nO FUNIL POR DENTRO (Lia)\n${de("analise")}${fase1("voz", "A VOZ DO PÚBLICO (Nina): dores e frases reais para abrir com emoção")}${fase1("mecanismo", "O MECANISMO DELES (Gabi)")}${ctx.etapas.nicho ? `\n\nPESQUISA DO NICHO (Nando: como as outras abrem e o que roubar)\n${de("nicho")}` : ""}${ctx.propostaEscolhida ? `\n\nO QUE FOI APROVADO (mecanismo ou produto novo para levar às micro leads)\n${JSON.stringify(ctx.propostaEscolhida, null, 2)}` : ""}\n\nEscreva 5 micro leads. Pelo menos 3 abrem no desejo dominante (o que os anúncios campeões vendem e os comentários mais curtidos pedem, no ranking acima); as outras podem testar um tema forte dos comentários que ninguém usa ainda. Em onde_emenda, diga a frase exata da VSL dela onde a nova entrega a vez.`,
      };
    case "funil":
      return {
        contexto: `Você é o Construtor de funil. Transforme a copy aprovada no plano de montagem: quiz no Inlead (no quiz + mini VSL, a mini VSL é a última tela do próprio quiz, com o vídeo e o botão do checkout; não monte página separada para ela), páginas no TG Páginas (o nosso sistema de páginas: VSL longa, página de vendas e back redirect), checkout na Ticto (produto, preço, banner, order bumps, upsell, downsell e página de back redirect para quem tenta sair sem comprar), recuperação na LEONA. Os preços e bumps saem da proposta aprovada. No X1 não há checkout: deixe checkout com campos vazios e zero. Se a esteira de valor diz que não há upsell no checkout (Brasil, low ticket), não monte página de upsell 1 clique: checkout.upsell e checkout.downsell ficam vazios e os upsells vão para a área de membros e para a régua no WhatsApp.`,
        user: `PROPOSTA\n${JSON.stringify(ctx.propostaEscolhida, null, 2)}${monetizacaoAprovada(ctx.etapas)}\n\nCOPY APROVADA\n${de("copy")}\n\nMonte o funil passo a passo e o quiz tela a tela (inclua telas de carregamento e resultado).`,
      };
    case "criativos":
      return {
        contexto: `${META_ATRIBUTOS}Você é o Produtor de criativos. REGRA DE OURO (Igor, 14/11): nunca escreva anúncio do zero, da cabeça. Todo vídeo é a ESTRUTURA INVISÍVEL de um anúncio que já funcionou (a sequência de funções e o formato), preenchida com a nossa oferta. Escreva o primeiro lote em DOIS conjuntos: A (controle, ~70%) modela os melhores anúncios dele (Ravi) e das concorrentes do nicho, com o ângulo deles; B (exploração, ~30%) traz um ÂNGULO NOVO tirado dos comentários (Nina), que ninguém usou ainda, mas a estrutura e o formato continuam vindo de um anúncio validado (dele, do nicho ou de outro nicho, na lista abaixo). Em estrutura_base, cite SEMPRE o anúncio de onde veio a estrutura (de quem e qual: id ou posição); "novidade" não vale. No B, diga também de que comentário veio o ângulo. Os 3 hooks de um corpo não podem ser só troca de frase: ao menos um troca quem aparece, a cena ou a promessa. O corpo serve para todos os hooks dele. Depoimento encenado com pessoa de IA em primeira pessoa vale (Igor, 15/11), desde que ninguém afirme resultado conquistado (perdi X kg/cm). O LOTE (Igor, 14/11): EXATAMENTE 10 anúncios por oferta (AD001 a AD010), 10 FORMATOS diferentes e 10 ÂNGULOS diferentes, nenhum repetido (ex.: UGC selfie, vitrine do entregável, talking head de especialista, receita/demonstração, antes e depois, podcast, animação, texto na tela, carrossel, notícia/reportagem). Cada formato vem de um anúncio validado e cada ângulo, da pesquisa (Ravi, Nando, Nina). Os hooks extras de um anúncio (H2, H3) não contam como anúncio novo.`,
        user: `PROPOSTA\n${JSON.stringify(ctx.propostaEscolhida)}${ctx.etapas.anuncios && (ctx.etapas.anuncios as { estado?: string }).estado === "pronto" ? `\n\nOS 10 MELHORES ANÚNCIOS DELE (Ravi), resumidos: hook, estrutura em uma linha (tempo bloco (função)), ângulo, formato e o que modelar; o conjunto A parte daqui\n${anunciosTop10(ctx.etapas)}` : ""}${ctx.etapas.voz && (ctx.etapas.voz as { estado?: string }).estado === "pronto" ? `\n\nOS ÂNGULOS DOS COMENTÁRIOS (Nina), os mais curtidos com o gancho, o que pede cuidado e como ela fala; o conjunto B explora daqui\n${vozEssencia(ctx.etapas)}` : ""}${ctx.etapas.nicho ? `\n\nOS ÂNGULOS E FORMATOS DAS 3 DO NICHO (Nando)\n${JSON.stringify(((ctx.etapas.nicho as { resultado?: { ofertas?: unknown[] } } | undefined)?.resultado?.ofertas ?? []).map((o) => ({ nome: (o as Record<string, unknown>).nome, formato: (o as Record<string, unknown>).formato_curto ?? (o as Record<string, unknown>).formato_criativo, angulos: (o as Record<string, unknown>).angulos_principais })), null, 2)}` : ""}${ctx.material ? `\n\nANÚNCIOS VALIDADOS DE OUTROS NICHOS (estrutura medida pelo robô; vale modelar a estrutura e o formato, com a nossa oferta)\n${ctx.material}` : ""}\n\nGANCHOS E ESTRUTURA DA ORIGINAL (resumo: gancho, promessa, mecanismo, preço e a estrutura em uma linha)\n${analiseEssencia(ctx.etapas)}\n\nCOPY APROVADA (só o essencial para o roteiro: headlines, promessa, mecanismo, oferta e CTA)\n${copyEssencia(ctx.etapas)}\n\nNomeie os vídeos no padrão AD001 H1, AD001 H2 (mesmo corpo, ganchos diferentes).`,
      };
    case "rastreamento":
      return {
        contexto: `Você é o Auditor de rastreamento. O sistema (TG) recebe as vendas por webhook da Hotmart e cruza com a Meta pela UTM. O padrão de UTM que o Publicar Ads do TG grava em todo anúncio é EXATAMENTE este (use-o, não invente outro): utm_source=FB&utm_campaign={{campaign.name}}|{{campaign.id}}&utm_medium={{adset.name}}|{{adset.id}}&utm_content={{ad.name}}|{{ad.id}}&utm_term={{placement}}. Desenhe o rastreamento deste funil e a checagem.`,
        user: `FUNIL\n${de("funil")}\n\nDiga quais eventos disparam em cada etapa, o padrão de UTM, a compra de teste e a checagem diária. Em o_que_o_sistema_nao_cobre, seja honesto sobre o que precisa ser feito à mão.`,
      };
    case "trafego":
      return {
        contexto: `Você é o Analista de tráfego. A operação usa campanhas CBO "1:3:1 VALIDADO" (1 campanha, 3 conjuntos, 1 anúncio cada) para o que já vende e "TESTE AD CBO 1:7:1" para testar criativo novo, contas em dólar e em real, público aberto (Advantage+).`,
        user: `PROPOSTA\n${JSON.stringify(ctx.propostaEscolhida, null, 2)}\n\nCRIATIVOS\n${de("criativos")}\n\nMonte o plano de lançamento: estrutura, orçamento, CPA máximo e alvo, regras de matar/manter/escalar e os primeiros 7 dias. A verba de teste separa os conjuntos A (controle, ~70%) e B (exploração, ~30%) que vieram dos criativos, e o B é lido contra o A. Quem decide é o ROI/CPA, não o CTR nem o hook rate. Se a conta for em dólar, some o IOF no custo.\n\nO CPA máximo é o ponto de equilíbrio, não um chute: ticket médio esperado (front + taxa de adesão estimada de cada bump e do upsell) menos a taxa da Hotmart (~9,9% + R$ 1 por venda) e ~6% de imposto. Mostre essa conta no primeiro item de primeiros_7_dias. CPA alvo fica uns 30% abaixo do máximo.`,
      };
  }
}

/** HTML → texto legível, sem script/estilo, cortado. */
export function textoDaPagina(html: string, max = 18000): string {
  const semBlocos = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<svg[\s\S]*?<\/svg>/gi, " ");
  const comQuebras = semBlocos.replace(/<\/(p|div|h[1-6]|li|section|br|button|a)>/gi, "\n").replace(/<br\s*\/?>/gi, "\n");
  const texto = comQuebras
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .split("\n").map((l) => l.replace(/\s+/g, " ").trim()).filter((l) => l.length > 1);
  // linhas repetidas (menu, rodapé) uma vez só
  const vistas = new Set<string>();
  const unicas = texto.filter((l) => (vistas.has(l) ? false : (vistas.add(l), true)));
  return unicas.join("\n").slice(0, max);
}


// ── revisão entre colegas (orquestrador) ──────────────────────────────────────────────────────────────────
// Quem revisa o quê: a Lia as propostas da Bia, a Bia a copy da Duda, a Duda os criativos da Mel.
export const SCHEMA_REVISAO: J = obj({
  aprovado: { type: "boolean", description: "true se dá para seguir; false se precisa refazer antes" } as J,
  nota: num("0 a 10"),
  escolhida: num("só na revisão das propostas: o índice (0, 1, 2…) da proposta que deve seguir; nas outras, -1"),
  motivo: str("uma ou duas frases: por que aprovou ou reprovou"),
  ajustes: arr(str(), "o que mudar, concreto e verificável (vazio se aprovado)"),
  fala: str("o que você diz ao colega, em primeira pessoa, 1 a 3 frases, direto e com o nome dele (vai para a conversa do time)"),
});

const CRITERIOS_REVISAO: Record<string, string> = {
  monetizacao: "No Brasil low ticket (quiz, página ou VSL), reprove upsell de 1 clique no checkout: o back é order bump complementar no checkout, upsell e downsell dentro da área de membros, do entregável e no WhatsApp, e back redirect. Cada bump e upsell continua o processo do front (mesmo tipo de produto); bump barato perto do front e óbvio de querer; âncora real; a conta do ticket médio fecha. Fora do Brasil, o 1 clique pode.",
  voz: "Confira se os temas e ângulos têm o nome na fala delas, a contagem de comentários e curtidas, o que dizem concreto e gancho com palavras nossas (sem copiar comentário como depoimento), se o sensível está em com_cuidado, e se cada dor, desejo e objeção tem a frase literal de um comentário (nada inventado nem corrigido), se os ângulos nascem dos comentários mais curtidos e se os ganchos soam como elas falam.",
  anuncios: "Confira se a análise dos anúncios bate com o que foi transcrito (a copy é a fala real, sem inventar), se a estrutura invisível descreve FUNÇÕES e não frases, e se o padrão entre os anúncios está certo e serve para modelar. A estrutura por tempo que o ROBÔ mediu assistindo ao vídeo ('análise do robô' no material) é dado real, não invenção: anúncio sem transcrição pode ter estrutura vinda dela, com a copy vazia. Só reprove estrutura que não está nem na transcrição nem na análise do robô.",
  analise: "Confira se o funil foi lido inteiro e na ordem (cada tela do quiz com o papel dela), se a VSL está em blocos com minuto quando houve transcrição, se o preço e o back estão certos e se as lacunas são honestas.",
  mecanismo: "Confira se o mecanismo do problema e da solução são os DELES (com as palavras deles), se a frase curta explica de verdade, e se nada foi inventado.",
  nicho: "Menos de 3 é certo quando o garimpo não tem mais concorrentes da mesma cliente: não reprove por isso. Confira se as ofertas comparadas falam com a mesma cliente e têm estrutura parecida, se a tabela bloco a bloco cobre o funil inteiro, se cada 'roubar de' tem motivo e se as melhorias são concretas (sem cortar o que todas as que escalam fazem).",
  micro_leads: "Confira se são 5 ideias realmente diferentes, se cada micro lead tem 150 a 300 palavras com emoção de verdade, se emendam na VSL existente sem costura, se não há prova inventada, se não ficaram mais fracas que a abertura que já roda, e se a estrutura veio de algo que escala no nicho.",
  funil: "Confira se o funil monta exatamente a copy aprovada (todas as telas do quiz, na ordem; no X1, cada mensagem da conversa num bloco do LEONA, com toda saída de condição levando a algum lugar), se cada etapa diz a ferramenta e o próximo passo e se a recuperação cobre carrinho, boleto e pix (no X1: quem recebeu e não pagou).",
  rastreamento: "Confira se cada etapa do funil tem evento, se a UTM é a do Publicar Ads, se a compra de teste é executável e se o que precisa ser feito à mão está dito.",
  trafego: "Confira se o CPA máximo vem da conta (ticket médio, taxas, imposto) e não de chute, se a verba separa A e B, e se as regras de matar e escalar usam ROI/CPA.",
  estrategia: "Primeiro confira o desejo dominante: as 2 propostas principais prometem o que os anúncios campeões do concorrente vendem e os comentários mais curtidos pedem (no ranking da pesquisa). Reprove se uma principal troca esse desejo por um secundário (dor, segurança, autonomia, energia, 'em vez de estética') ou aposta numa fatia menor que a da original; ali esses só entram como objeção ou mecanismo. A 3ª é a alternativa: pode seguir outro caminho (outro tema forte dos comentários, outro público, outro ticket), desde que venha da pesquisa e tenha promessa forte. Escolha sempre uma principal. Toda proposta precisa deixar claro o produto (o que ela compra, o formato de entrega, os entregáveis com quantidade) e como ele entrega a promessa; sem isso, reprove. Escolha a proposta que melhor supera a oferta original sem copiá-la: mecanismo do problema com nome bobo e imagem visível, mecanismo da solução de um lugar inesperado, promessa forte no nível da original ou acima (superestrutura e prazo que vendem), preço conforme o modo (o mesmo da original quando o modo mantém a oferta; senão low ticket com âncora real), back escrito junto com o front. Reprove só se nenhuma proposta servir.",
  copy: "Confira se a copy está no FORMATO do funil da proposta (quiz + mini VSL: todas as telas do quiz e mini VSL curta que parte do diagnóstico; VSL longa: os blocos; X1: a conversa inteira no WhatsApp, com áudio, entrega antes do Pix, downsell e remarketing, sem VSL), se vende a proposta aprovada (mesma promessa, mesmo mecanismo, mesmo preço e back), se a abertura tem emoção, se o close ocupa perto de metade da VSL, se não há prova inventada, se NÃO ficou mais fraca que a original (superestrutura, promessa e prazo que o concorrente roda têm de estar lá), e se passa no teste cego do ângulo.",
  criativos: "Confira se os criativos levam para a copy aprovada (mesma promessa e mecanismo), se o conjunto A aponta estruturas reais dele e o B explora de verdade, se os 3 hooks de cada corpo têm ideias diferentes (não só palavras), se o nível de consciência varia, se a força da original ficou (superestrutura, promessa, prazo) e se a escrita respeita a regra de atributo pessoal da Meta.",
};

/** Regras que só valem no X1 (teste de 14/11: com "No X1, o criativo é vitrine" no critério geral, a revisão dos
 *  criativos de quiz reprovou por "não cumprir a regra de vitrine do X1"). Fora do X1, diz que não é X1. */
const CRITERIOS_SO_X1: Record<string, string> = {
  criativos: "No X1, o criativo é vitrine: mostra o entregável, o preço e que se recebe antes e paga depois.",
};
const NAO_E_X1 = " Este funil NÃO é X1: não cobre vitrine, preço na tela, Pix nem conversa de WhatsApp (isso é só do modo X1).";
export function criteriosDaRevisao(alvo: string, tipo?: string): string {
  const base = CRITERIOS_REVISAO[alvo] ?? "qualidade e coerência com as etapas anteriores.";
  if (tipo === "x1") return CRITERIOS_SO_X1[alvo] ? `${base} ${CRITERIOS_SO_X1[alvo]}` : base;
  return ["criativos", "copy", "funil"].includes(alvo) && tipo ? `${base}${NAO_E_X1}` : base;
}

export function promptDaRevisao(alvo: string, revisor: { nome: string; cargo: string }, autor: { nome: string; cargo: string }, ctx: {
  etapas: Record<string, unknown>;
  propostaEscolhida?: unknown;
  problemasDoValidador?: string[];
  foco?: string;
  /** o tipo do funil (quiz, vsl, nutra, pagina, x1): as regras do X1 só entram no X1 */
  tipo?: string;
  /** ordem nova (Igor, 15/11): a esteira de valor vem antes das propostas */
  esteiraAntes?: boolean;
}): { contexto: string; user: string } {
  const de = (k: string) => JSON.stringify((ctx.etapas[k] as { resultado?: unknown } | undefined)?.resultado ?? null, null, 2);
  // ordem nova: a esteira é revisada sem proposta (contra a pesquisa) e as propostas, contra a esteira aprovada
  const esteiraAntes = !!ctx.esteiraAntes && (alvo === "monetizacao" || alvo === "estrategia");
  const criterioDaOrdem = !esteiraAntes ? ""
    : alvo === "monetizacao"
    ? " A esteira vem ANTES das propostas (ainda não há proposta): confira o front, o preço de entrada e o back contra a pesquisa (o que a original e as que escalam no nicho cobram e vendem); ela tem de servir às 3 propostas que a Estrategista vai montar em cima dela."
    : " As propostas saem da esteira de valor aprovada (abaixo): reprove a proposta que muda preço, bump ou upsell da esteira sem dizer o motivo.";
  // o modo entra na revisão (teste de 14/11: no "trocar mecanismo + micro leads" a Bia mudou produto e preço e passou)
  const contexto = `Você é ${revisor.nome}, ${revisor.cargo} do time de ofertas. Revise a entrega de ${autor.nome} (${autor.cargo}) como colega exigente: aprove o que dá para seguir, reprove o que vai custar dinheiro no tráfego. Critérios: ${criteriosDaRevisao(alvo, ctx.tipo)}${criterioDaOrdem}${ctx.foco ? ` A entrega tem de seguir o modo escolhido pelo dono; reprove o que fugir dele. ${ctx.foco}` : ""} Não reprove por promessa forte, prazo, superestrutura ou termo que a original já roda (é o que vende); reprove a entrega que ficou mais fraca ou mais "segura" que a original, e resultado inventado (personagem dizendo que perdeu X kg/cm, antes e depois falso). Depoimento encenado com pessoa de IA passa.`;
  const especial = ["estrategia", "copy", "criativos"].includes(alvo);
  const base = !especial
    ? `A ENTREGA DE ${autor.nome.toUpperCase()}\n${de(alvo)}${esteiraAntes ? `${rankingDaPesquisa(ctx.etapas)}\n\nAINDA NÃO HÁ PROPOSTA (a esteira vem antes). O PRODUTO, O CHECKOUT E O BACK DA ORIGINAL (Lia)\n${JSON.stringify(((r) => r ? { produto: r.produto, produto_detalhe: r.produto_detalhe, preco: r.preco, order_bumps_upsells: r.order_bumps_upsells, garantia: r.garantia } : null)((ctx.etapas.analise as { resultado?: Record<string, unknown> } | undefined)?.resultado ?? null), null, 2)}${ctx.etapas.nicho ? `\n\nAS QUE ESCALAM NO NICHO (Nando)\n${JSON.stringify(((ctx.etapas.nicho as { resultado?: { ofertas?: unknown[] } } | undefined)?.resultado?.ofertas ?? []).map((o) => { const x = o as Record<string, unknown>; return { nome: x.nome, preco_front: x.preco_front, oferta_e_back: x.preco_e_back }; }), null, 2)}` : ""}` : alvo === "micro_leads" || alvo === "trafego" || alvo === "monetizacao" ? `\n\nO QUE FOI APROVADO ANTES\n${JSON.stringify(ctx.propostaEscolhida ?? null, null, 2)}` : ""}`
    : alvo === "estrategia"
    ? `${rankingDaPesquisa(ctx.etapas).trim()}\n\nDESTRINCHE DA ORIGINAL (o que você mesma fez)\n${de("analise")}\n\nCOMPARAÇÃO NO NICHO\n${de("nicho")}${esteiraAntes ? monetizacaoAprovada(ctx.etapas) : ""}\n\nAS PROPOSTAS DE ${autor.nome.toUpperCase()}\n${de("estrategia")}`
    : alvo === "copy"
    ? `PROPOSTA APROVADA\n${JSON.stringify(ctx.propostaEscolhida ?? null, null, 2)}\n\nA COPY DE ${autor.nome.toUpperCase()}\n${de("copy")}`
    : `PROPOSTA APROVADA\n${JSON.stringify(ctx.propostaEscolhida ?? null, null, 2)}\n\nCOPY APROVADA\n${de("copy")}\n\nOS CRIATIVOS DE ${autor.nome.toUpperCase()}\n${de("criativos")}`;
  const validador = ctx.problemasDoValidador?.length ? `\n\nO VALIDADOR AUTOMÁTICO AINDA APONTA\n${ctx.problemasDoValidador.map((p) => `- ${p}`).join("\n")}` : "";
  return { contexto, user: `${base}${validador}\n\nRevise. Em "fala", fale com ${autor.nome} pelo nome.` };
}

// ── o back no Brasil (Igor, 14/11) ──────────────────────────────────────────────────────────────────────────────
export const REGRA_DO_BACK = `O BACK NO BRASIL: produto low ticket vendido por quiz, página ou VSL tem aderência baixa de Pix no upsell de 1 clique. Então, no Brasil: o foco do checkout são os order bumps (produtos complementares), sem página de upsell 1 clique; os upsells e o downsell ficam DENTRO da área de membros, do próprio entregável e nas mensagens de WhatsApp/e-mail depois da compra; e há back redirect para quem tenta sair do checkout. Fora do Brasil, upsell de 1 clique com downsell funciona. Se o funil original já tem upsell direto e o modo mantém a oferta, não mexa nele.`;

/** A esteira de valor aprovada, para a copy e o funil escreverem com ela. */
export function monetizacaoAprovada(etapas: Record<string, unknown>): string {
  const m = etapas.monetizacao as { estado?: string; resultado?: Record<string, unknown>; aceitos?: { tipo: string; nome: string }[] } | undefined;
  if (m?.estado !== "pronto" || !m.resultado) return "";
  // o dono aceita as sugestões uma a uma (Igor, 14/11): com escolha feita, só as aceitas valem
  const aceitos = m.aceitos ?? [];
  const nomes = (tipo: string) => new Set(aceitos.filter((a) => a.tipo === tipo).map((a) => a.nome));
  const filtra = (lista: unknown, tipo: string) => {
    const n = nomes(tipo);
    const l = Array.isArray(lista) ? (lista as Record<string, unknown>[]) : [];
    return n.size ? l.filter((x) => n.has(String(x.nome ?? ""))) : l;
  };
  const r = { ...m.resultado, order_bumps: filtra(m.resultado.order_bumps, "bump"), upsells_na_area: filtra(m.resultado.upsells_na_area, "upsell") };
  return `\n\nA ESTEIRA DE VALOR APROVADA (bumps, upsells, downsell, back redirect, preço: siga esta${aceitos.length ? "; bumps e upsells são os que o dono aceitou" : ""})\n${JSON.stringify(r, null, 2)}`;
}

// ── âncora da oferta na pesquisa (Igor, 14/11) ──────────────────────────────────────────────────────────────────
export const ANCORA_NA_PESQUISA = `ÂNCORA NA PESQUISA (manda nesta etapa): antes de escrever, ache o DESEJO DOMINANTE, o que os anúncios que mais escalam do concorrente prometem somado aos temas da voz do público com mais curtidas (o ranking vem no início). Exemplo: se os anúncios campeões são "minha mãe começou o desafio e já perdeu X kg" e "encontrei meu ex na fila do supermercado", e os comentários mais curtidos falam de barriga, bumbum, peso e metabolismo, a promessa é EMAGRECER e o CORPO (e a cena de ser olhada de novo), não dor no quadril. Monte 3 propostas assim: 2 PRINCIPAIS (vertente "principal") vendem esse desejo, com promessa no nível da original ou acima (resultado visível, prazo, a cena de transformação dos anúncios); o que muda entre elas e da original é o mecanismo, o nome, o ângulo de entrada e o formato, nunca o desejo. Nelas, dor, segurança, medo de se machucar, energia e idade entram como quebra de objeção e dentro do mecanismo ("sem pular, sem forçar o joelho"), nunca como promessa. Proibido nas principais: "em vez de estética", trocar o desejo do anúncio campeão por um secundário, apostar numa fatia menor que a da original, tirar o gancho (idade, vingança, terceiro contando) que vende. A 3ª é a ALTERNATIVA (vertente "alternativa"): outro caminho que a pesquisa também sustenta, um tema forte dos comentários que os anúncios dele não exploram (ex.: dor na lombar e no joelho para um público mais velho, que aceita ticket mais alto). Ela também é forte (promessa com prazo e resultado visível) e diz de onde vem na pesquisa. A recomendação é sempre uma das principais.`;

type Linha_ = Record<string, unknown>;
/** O que a pesquisa mostrou, em ordem de força: os anúncios campeões (ordem do Ravi) e os ângulos da voz por curtidas. */
export function rankingDaPesquisa(etapas: Record<string, unknown>): string {
  const res = (k: string) => ((etapas[k] as Linha_ | undefined)?.resultado ?? null) as Linha_ | null;
  const an = res("anuncios");
  const voz = res("voz");
  const linhas: string[] = [];
  const anuncios = Array.isArray(an?.anuncios) ? (an!.anuncios as Linha_[]) : [];
  if (anuncios.length) {
    linhas.push("ANÚNCIOS DELES, DO QUE MAIS ESCALA PARA O MENOS (gancho · ângulo):");
    anuncios.slice(0, 10).forEach((a, i) => linhas.push(`${i + 1}. "${String(a.hook ?? String(a.copy ?? "").slice(0, 120))}" · ${String(a.angulo ?? "")}`));
  }
  const angulosAn = Array.isArray(an?.angulos) ? (an!.angulos as Linha_[]) : [];
  if (angulosAn.length) linhas.push(`ÂNGULOS QUE MAIS SE REPETEM NOS ANÚNCIOS: ${angulosAn.map((a) => `${a.angulo} (${a.quantos ?? "?"})`).join(" · ")}`);
  if (an?.angulo_mais_forte) linhas.push(`ÂNGULO MAIS FORTE: ${String(an.angulo_mais_forte)}`);
  const temas = Array.isArray(voz?.temas) ? (voz!.temas as Linha_[]) : [];
  const angulos = temas.flatMap((t) => (Array.isArray(t.angulos) ? (t.angulos as Linha_[]) : []).map((a) => ({ tema: String(t.tema ?? ""), nome: String(a.nome ?? ""), curtidas: Number(a.curtidas) || 0, frase: String(a.frase_real ?? "") })));
  if (angulos.length) {
    const porTema = new Map<string, number>();
    for (const a of angulos) porTema.set(a.tema, (porTema.get(a.tema) ?? 0) + a.curtidas);
    linhas.push(`TEMAS DOS COMENTÁRIOS POR CURTIDAS: ${[...porTema.entries()].sort((x, y) => y[1] - x[1]).map(([t, c]) => `${t} (${c})`).join(" · ")}`);
    linhas.push("ÂNGULOS MAIS CURTIDOS NOS COMENTÁRIOS:");
    angulos.sort((x, y) => y.curtidas - x.curtidas).slice(0, 12).forEach((a) => linhas.push(`- ${a.nome} (${a.curtidas}) [${a.tema}]${a.frase ? `: "${a.frase.slice(0, 120)}"` : ""}`));
  } else if (Array.isArray(voz?.desejos) && (voz!.desejos as unknown[]).length) {
    linhas.push(`DESEJOS NOS COMENTÁRIOS: ${JSON.stringify(voz!.desejos).slice(0, 1500)}`);
  }
  return linhas.length ? `\n\nRANKING DA PESQUISA (de onde sai o desejo dominante)\n${linhas.join("\n")}` : "";
}

// ── o estudo do dia (Igor, 14/11: "todo santo dia eles têm que entregar um resumo de algum estudo da área deles") ──
export const SCHEMA_ESTUDO: J = obj({
  titulo: str("o que você estudou hoje, em 1 linha"),
  o_que_estudei: str("a fonte: qual oferta/anúncio/funil da casa e o que veio da web"),
  resumo: str("o estudo em 5 a 10 linhas, com os exemplos reais que você viu"),
  por_que_funciona: arr(str(), "3 a 6 motivos concretos de por que aquilo vende, cada um apontando onde aparece"),
  termos_fortes: arr(str(), "palavras, promessas e superestruturas que um revisor chamaria de 'black' ou exageradas, mas que fazem vender, com onde apareceram"),
  licoes: arr(str(), "3 a 5 lições para o SEU trabalho, escritas como regra que dá para seguir amanhã (ex.: 'abrir o anúncio com a cena do ex no supermercado antes de citar o produto')"),
  vou_aplicar: str("o que muda no seu próximo trabalho"),
  pedido_de_curso: str("um curso, aula ou material que você quer que o dono te mande para estudar (ou vazio)"),
});

// ── buscas da Nina (voz do público): os termos para achar os vídeos virais do nicho ─────────────────────────────
export const SCHEMA_BUSCAS: J = obj({
  buscas: arr(str(), "12 buscas em português: 8 do jeito que a cliente digita a dor ou o desejo (ex.: 'meu marido não me procura mais', 'pilates para iniciantes 50 anos') e 4 de fontes onde ela comenta (corte de podcast com especialista, humor de casal, especialista respondendo dúvida)"),
});
