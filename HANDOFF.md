# Atualização 22/12: time único no chat lateral, pela máquina 24h (NO AR)

- **No ar e testado:** mensagem no chat lateral → tarefa `chat_time` (prio 200, pista rápida, Sonnet) → a máquina
  responde como o time em ~20 s (teste 17:08: o Rafa listou a fila real). Migrações aplicadas: `time_unificado_chat_na_maquina`,
  `maquina_chat_time_pista_rapida` (backup do script em `render_maquina_script_backup_22_12_chat`),
  `maquina_tarefas_tipo_chat_time`. Instruções do chat em `app_config.time_chat_instrucoes` (editáveis sem deploy).
- **Time:** `time_agentes` = Rafa + Time de ofertas (mesmas chaves e nomes, nada sobrescrito) + os seis da frota com
  chaves próprias (gestor_trafego=Cleber, copywriter=Ana, revisor=Claudio, editor=Marcio, publicador=Diego, gestao=Gabi),
  que cuidam do produto que já existe (Creative Lab), revisão, publicação e fila. Na tela: Agentes > Time de ofertas >
  "Pelo chat, na máquina 24h". Nada usa API paga; números de tráfego não vão no pacote (o Cleber consulta na hora).
- **Corrente:** tarefa aberta pelo chat avisa na conversa quando termina e dispara o `depois` (ainda não exercitado
  numa tarefa real).
- **Desligado:** cron `agente-relogio-minuto` (frota antiga na API sem crédito); religar em
  `app_config.frota_antiga_relogio_desligado`. **Corrigido:** time de ofertas não perde vida nem é demitido com a fila de IA pausada.
- **Produção do front:** projeto Vercel `tgtracker-novo`, a partir do branch `paulorievrs/feat-saas-multitenant-isolation`
  (o `main` está velho). O código do chat já está lá.
- **Chat único com resposta imediata (no ar):** sem fileira de agentes; `chat_time_rapido` responde na hora, direto do
  banco, perguntas de fila/números/spy/Creative Lab; trabalho vai para a máquina. Aviso de "Terminei" traz o resumo.
- **Agentes > Rotinas (no ar, testada):** tabela `rotinas` + cron `rotinas-tique` (5 min). Espelha copy diária SDA (21h07),
  mineração de spy (7h23) e performance (7h41); novas: "Minerar hooks novos SDA" (seg/qua/sex 10h, 10) e "Lapidar os ads
  que vendem SDA" (seg-sex 14h, 3), DESLIGADAS. "Rodar agora" do minerar hooks testado em 22/12 (Téo trouxe 8 ganchos,
  4 validados, e avisou no chat).
- **Mesmo processo de copy do chat na máquina (22/12):** skill copy-senior publicada em criativos-sda
  `skills/compradas/copy-senior` (main, a máquina instala sozinha); `copy_diaria_instrucoes_redator` e `_revisor` passam a
  mandar a Ana e o Claudio usarem a copy-senior além da TG Copy (backups `*_backup_22_12`). Rotinas novas LIGADAS pelo
  Igor; "Lapidar" rodou em 22/12 17h05 (AD279/AD324/AD317), Claudio aprovou 2/6 e devolveu para a rodada 2.
- **Chat rápido com Gemini (22/12, no ar, falta o 1º teste do Igor):** edge function `chat-time` (verify_jwt): dado →
  banco na hora; conversa/pedido → Gemini Flash (chaves GOOGLE_API_KEY/GEMINI_API_KEY do ambiente) responde como o time e
  abre tarefas (`time_chat_aplicar`); sem Gemini ou "na_maquina" → `chat_time_para_maquina`. Instruções extras em
  `app_config.time_chat_instrucoes_rapido`. `conversa_mensagens` entrou no supabase_realtime; a tela assina as inserções.
  Antes cada resposta levava 65 a 75 s (tudo na máquina).
- **Revisão do AD753 (R62, rotina Lapidar, 22/12):** nota 7 minha (tela branca no H1 aos 10 s; H2 sem a sentada no
  quadro 0; tela de bloqueio "domingo, 22 de dezembro"; faixa de CTA fixa ~45 s). O Igor mandou parar e ajustar: o render final V1 já
  tinha terminado (pode estar no Drive da R62); card em "refazer" com os 4 pedidos, tarefa de ajuste 3b641785 (volta
  para a prévia) rodando. A régua da `copy_diaria_instrucoes_revisor_previa` ganhou esses 4 itens (backup
  `_backup_22_12`).
- **Rotina DanceGo (22/12):** DGO na copy diária, 5 bodies novos por dia às 21h07 (regras do DGO em
  `ofertas_time_config.copy_diaria.produtos[DGO].instrucoes`, passadas pela `copy_diaria_agenda`). `lab_produtos` DGO
  renomeado de "Zumba Fit" para "DanceGo". Liga/desliga da copy diária agora é por produto.
- **Aprendizado do time (22/12, no ar):** Agentes > Aprendizado. `skill_sugestoes` (322 sugestões da máquina, gatilho
  grava as novas; Igor aprova/recusa; as aprovadas precisam ser aplicadas no criativos-sda pelo terminal). Rotina
  "Aprender com os resultados" (Otto, 6h30, SDA e DGO, tipo `aprender_resultados`) escreve `produto_manual` e lições
  (`ofertas_time_eventos` licao/copy); o gatilho `copy_diaria_manual_no_pedido` põe o manual na copy diária e na
  revisão. 1ª rodada 22/12: SDA 8 lições, DGO 7 (DGO: conta parada, só empata com CPA ≤ R$30).
- **Ofertas novas "pronta" (23/12 de manhã):** as 4 passaram por todas as etapas da esteira durante a noite. Produtos no
  Creative Lab (2 usuários, 10 abas, pasta no Drive ao lado do ZUM-BR): PLB Plato Lobo 21 Días (Dr. Douglas), EST Estreno
  Sorpresa (Crie Seu Video), TNH Tráiler de Nuestra Historia (AnimaVida), CSN Canta Su Nombre (Una Canción). O criar_produto
  automático falha com a planilha desligada (creative-lab registrar recusa lab_produtos): cadastrar direto no banco.
  plano.tipo = 'pagina' nas 4 (Igor: "nada vai ser x1, é tudo página") e producao.ligado = true em 23/12 08:30.
  A sessão reiniciou de madrugada e as rondas pararam ~10 h: não depender de uma sessão só para tocar a esteira.
- **Esteira das ofertas novas (noite de 22/12, meta do Igor: acordar com as ofertas prontas para subir):** time de ofertas
  liberado (4 simultâneas, meta 4/dia, 0h–24h, todos os dias). Dossiê lê a dissecação no formato novo
  (`dossie_da_dissecacao`); funil da oferta bloco a bloco (`oferta_funil_mapear` + `maquina_tarefa_funil_oferta`, botão
  "Ver bloco a bloco" na tela); régua: Apify voltou (Igor pôs crédito; US$ 70/mês, ~US$ 9 livres) e
  `app_config.regua_pela_maquina` = 'nao'; o ranking por impressões da máquina (top 10 da página, `regua_modo`
  ranking_da_pagina) entrou no dossiê e a etapa "anuncios" foi refeita com ele; regua-calibrar v39 aceita `cards_maquina`
  (consulta combinada no navegador NÃO funciona: a Biblioteca ignora page_ids[]). Voz do público: coleta pela máquina
  quando a Apify falha (`esteira_voz_pela_maquina`), buscas em espanhol para as 3 de presente. Pedidos do dono para os
  cargos (≤ 280 caracteres, senão cortam): pet → infoproduto; presente = página, nunca X1; tudo para o cliente em
  ESPANHOL, preço em USD. Ronda: send_later de 40 em 40 min.
- **Ofertas novas por link (22/12):** pet (Dr. Douglas Bon…, 1 link do IG) e músicas de IA para casais/família (3 links do
  IG), para remodelar no GLOBAL EM ESPANHOL. Tarefa do Téo 2837f4c0 (mapear_spy, `oferta_por_link`) acha a página;
  gatilho `maquina_tarefa_oferta_por_link` grava em lab_ofertas (na_fila) → dissecação + esteira "escolhida".
  `fila_ia_nasce_pausada` agora pausa só estudos diários; ofertas andam. Resultado: Dr. Douglas Bonavito (Bone Broth,
  produto físico) + Nutri My Pet (mesma oferta, duplicada), Crie Seu Video e AnimaVida (filme/trailer personalizado do casal)
  entraram em Ofertas/esteira. Igor: presente = 2 ofertas (FILME: Crie Seu Video/AnimaVida; MÚSICA: Una Canción para
  Recordar MX 1257552387448862, ref. MX 113552195092373). Spy Library gravada por mim (Téo não gravou). Pet do link do Igor
  é @cachorroforteoficial: tarefa ae14d236 acha a página. Falta: Nutri My Pet duplicada (perguntar), "espanhol" na esteira.
- **Ciclo da semana (22/12):** rotina `plano_semana` (seg 7h, SDA e DGO): Otto+Cleber relatório da semana (raiox 7d/30d,
  edições, CPA/CPM/CTR/gancho), Rafa plano com cotas (refinar/ângulo/avatar/formato) e distribui tarefas (Téo, Ravi, Nina,
  Kauã). Fica em `planos_semana`, entra no pedido da copy diária/revisão (gatilho `plano_semana_no_pedido`) e aparece em
  Agentes > Aprendizado. Primeira rodada disparada em 22/12.
- **Raio-x com prefixos (22/12):** `copy_diaria_raiox` lê `app_config.produto_nichos.<COD>.prefixos` (DGO roda como
  "ZUMBA FIT"/"ZUM"/"FLASH"). Antes o Otto via R$ 725 do DGO e dizia "conta parada"; manual do DGO refeito.
- **Triagem das sugestões (22/12):** 328 conferidas no código: 42 já aplicadas, 229 faltam, 57 não se aplicam (com evidência).
  Corrigido 22/12: subir da seção RENDER do `render_maquina_prompt` manda `"etapa"` ($ETAPA, padrão "tarefa"; backup
  `render_maquina_prompt_backup_22_12_subir`), 16 sugestões marcadas aplicadas. Nome do DGO decidido pelo Igor
  em 22/12: DanceGo no sistema, "Zumba Fit"/"Zumba" na copy (skill tg-copy estava certa; corrigida a rotina do DGO e o CLAUDE.md).
- **Estudos no pedido (22/12):** gatilho `conhecimento_no_pedido` (antes de inserir tarefa) leva às tarefas copy_diaria/
  revisar_copy as lições de `ofertas_conhecimento` (copy/criativos, nicho do produto, filtradas) + voz do público + dissecações
  do nicho, e às produzir_criativo/revisar_previa as lições de edição + ficha do formato. Nichos em
  `app_config.produto_nichos`. Pedidos em 22/12: voz do público SDA e DGO (lab_voz_pedir) e 3 dissecações para o SDA (Energia Masculina, Dri Martini, Mía Huichaqueo; nicho "Sexualidade / Relacionamento").
- A Gabi antiga (gestão da fila) virou **Gisele** em 22/12, para não confundir com a Gabi do mecanismo.

# Ponto de partida para a próxima sessão (atualizado 01/12, ~14h de Brasília)

Leia junto com o CLAUDE.md (as regras do Igor estão lá). Aqui fica só o estado do trabalho.

## Como o sistema roda
- **Este terminal (Claude na nuvem):** conversa com o Igor e mexe no Supabase `ahliaembcalfrpmauwpk` (owner
  `26e09d73-5c69-4cc9-84bf-2af95633f073`), no tgtracker e nas skills. Mudança de skill só vale depois de publicada e
  levada para a máquina 24h.
- **Máquina 24h (VPS AWS t3.medium, 2 vCPU, 3,7 GB):** pega tarefas de `maquina_tarefas` (2 por vez, RENDER_SLOTS=2).
  - Script em `app_config.render_maquina_script`: se atualiza sozinho e roda `claude --chrome --add-dir ~/entregas ~/trabalho`.
  - Regras em `app_config.render_maquina_prompt` (~44 mil letras; bloco "REGRAS DA MÁQUINA" com os pontos 1 a 16).
  - Tipos leves (minerar, organizar, revisar, preparar_criativo etc.) rodam no Sonnet.
  - Backups: `backup_01_12:render_maquina_prompt`, `backup_01_12b:render_maquina_script`.
- **Render:** Remotion Lambda (sa-east-1, `--nuvem` / `--paralelo`). Funciona: o AD001 renderizou em 42 s por US$ 0,01.
  A chave fica em `~/.claude/skills/criativos-sda/chaves/aws.txt` na máquina. A skill instalada não é git (veio do pacote).
- **Revisão de vídeo:** tarefa `revisar_criativo` gera folhas 4x4 (2 qps), sobe pelo render-maquina (URL pública em
  creative-lab/tarefas/<id>/...); eu baixo com curl e vejo as imagens.
- **Entrega no Drive:** o upload pelo Chrome só aceita até uns 10 MB. Arquivo maior vai pelo upload_lote do Apps Script
  na subpasta R1 `1DBICnhFbq7AbahEWZeNj4zIkflOBWxiK` (ZUM-BR - ANÚNCIOS/R1). A R1 "oficial" em Anuncios Editados é
  `12Q6PYdLblhr4wmu6s8U9QqZQOaJIEfkW`, com REPROVADOS em `15q4XnfqP5UJFBlfzf9LbeR7IwdiCsSlM`.
- **Fila de IA (estudos):** PAUSADA a pedido do Igor. `app_config.fila_ia_pausada='sim'`: o trigger
  `maquina_fila_ia_nasce_pausada` faz tarefa nova de fila_ia nascer pausada. Para voltar: valor 'nao' e reativar as pausadas.

## Trabalho em andamento: DanceGo R1 (reedição da antiga R9, AD001 a AD008)
- **Documento da remessa:** `1cKgqTgWqW1Z05cCMVcucdQbyKk1oXNiEADtPOVUAXJI` (copy literal; o Igor mandou seguir com a
  copy como está, sem as sugestões 1 a 21).
- **Revisão da R9:** `1G2WqQW_8b_VuJfZ6cuFaRMl9lbT_zJjQbx-NALuouI8`.
- **Planos de takes aprovados (6 anúncios):** `fontes-temp/dgo-r1-planos-aprovados-01-12.json` (URL em
  `pedido.planos_url` das tarefas).
- **Formato novo do AD001**, porque o Igor reprovou o H1 V2 ("app demais, 2D fraco, legenda em cima e embaixo"):
  - gancho em tela dividida: problema real (barriga/pneuzinho/culote) em cima, passo real (body roll/torção/agachadinho)
    embaixo;
  - sem 2D;
  - app só no CTA (~3 s);
  - legenda fixa;
  - ritmo com punch-in, whoosh e trilha a ~18%.
  - Está no campo `pedido.refazer_formato` da tarefa `72cca790-fa41-402e-8dd7-68633eee411c`; o par 1 de cima usa o TK 120.

| Tarefa | id | Estado em 01/12 ~14h |
|---|---|---|
| AD001 H1 V3 (formato novo) | 72cca790 | aguardando, prio 108; depende da mineração de barriga (prio 109) |
| AD002 H1 | 10770d16 | fazendo |
| AD003 novela | 60bbdccf | pausado até os 3 lotes de cenas Veo ("AD003 novela: cenas Veo lote 1/2/3") |
| AD005 H1 | ef49fff1 | pausado: faltam takes reais (jeans, espelho, marido); TikTok travado no captcha da busca |
| AD006 H1 | acc5f55e | fazendo |
| AD008 H1 V2 | 06f697c8 | pronto (82 s, sem revisão); tarefa "Revisão: DGO AD008 H1 V2" gera folhas e sobe no Drive |
| AD004 | 75a61a5f | pausado (Flow acusou "atividade incomum" em 30/11) |
| Limpar o Chrome | — | aguardando, prio 120 (fechar os grupos "Claude" que sobraram) |

- **Takes:** os 35 minerados em 01/12 (TK 214 a 248) foram para `lab_takes_minerados`, pendentes da aprovação do Igor
  em Creative Lab > DanceGo > Takes > Minerados, e saíram do banco (`removido_em`). A partir de agora, todo minerado
  passa por lá antes de ir para o banco (regra 15 da máquina).
- **Revisão:** feita por mim, comparando lado a lado com o concorrente e os validados. O H1 V2 do AD001 levou nota 8 por
  engano e o Igor reprovou; não repetir. Abaixo de 8 não vai para o Igor.
- **Nomes:** "DGO AD00X Hn V2.mp4" (V3 na próxima rodada). Reprovados vão para REPROVADOS.

## Pendências
1. Enxugar `render_maquina_prompt` (~44 mil para ~12 mil letras), sem tirar regra, só repetição. O Igor aprovou. Fazer
   backup antes.
2. Montar a tela "Esteira de criativos" no tgtracker (Agentes): cartão por anúncio com etapa, skill, modelo, horários e
   bloqueio, usando `maquina_tarefas`. São 7 etapas com portão: copy, plano, takes, geração de IA, montagem H1 + Lambda,
   revisão, H2/H3 + entrega. Proposto; o Igor ainda não confirmou.
3. Revisar o AD008, o AD006 e o AD002 quando saírem as folhas; depois o AD001 V3.
4. O Igor precisa:
   - resolver o captcha da busca do TikTok na máquina, pelo Chrome Remote Desktop;
   - trocar a chave do ElevenLabs, que foi impressa num log da máquina;
   - mandar o antes e depois e o print reais da aluna do AD006 e a gravação do quiz para 40+.
5. Máquina: considerar a m6i.large (8 GB, ~US$ 110/mês) com 3 ou 4 tarefas por vez. O Igor disse "depois vejo".
6. Dashboard SDA BR (rate limit da Meta): fica para depois, conforme o Igor.

## Para economizar
- Sessões curtas por assunto, partindo deste arquivo.
- Trabalho braçal em assistentes no Sonnet.
- Checagem da máquina só quando a tarefa termina.
