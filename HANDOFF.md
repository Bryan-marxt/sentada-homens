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

## Criativos diários prontos às 8h (ligado 21/12, só SDA)
- Fonte: `copy-diaria.sql` (aplicado). Liga/desliga por produto em `ofertas_time_config.copy_diaria`.
- 21:07 BRT `copy-diaria-noite` → `copy_diaria` (Otto lê `copy_diaria_raiox` da Meta + Duda escreve 6) → `revisar_copy`
  (outra sessão, nota ≥ 8, publica a remessa pelo enviar_documento.py; < 3 aprovados = rodada 2 uma vez) →
  `produzir_criativo` com `auto_revisar` → `revisar_previa` (outra sessão) decide o card (renderizar/refazer, até 3x) →
  render final na Lambda → Editados. 07:57 `copy-diaria-resumo-8h` avisa no sino.
- Textos das etapas em `app_config.copy_diaria_instrucoes_redator|revisor|revisor_previa`. Trigger `zz_copy_diaria_encadear`.
- Primeira rodada: R60, AD739–741 (21/12). Voz da Vanessa saiu em XTTS (ruim) → regra 36; refazer a voz quando o plano pagar.
- Missão do Igor 22/12 (10 bodies diferentes x 3 hooks): R61, AD742–751, 30 vídeos prontos às 3h28 em Editados (revisor
  automático 8 a 8,5; 5 prévias reprovadas e refeitas antes). Formatos sem a voz da Vanessa; atriz do AD075 vestida no
  Higgsfield (Kling 3.0 Motion Control, o modo que o Igor usou).
- Conferência final independente (revisar_criativo, 22/12 ~4h30): aprovados V1 AD742/743/745*/746/747/748/749/750*
  (*corrigidos: trilha cantada/clipando) e V2 com take novo AD744 (perfil), AD746 (sofá 3/4), AD748 (selfie no espelho),
  AD750 (bola de pilates) = 36 vídeos. NÃO usar AD744 V1 (cabelo muda) nem AD751 V1 (quadro fantasma); AD751 V4 parado em
  Conferir para o Igor (revisor quer 1 pijama só; a troca vermelho/azul é o recurso "Ele diz × Tradução").
- Fechamento 22/12 ~5h20: conjunto recomendado para subir (1 por body, todos com conferência final ok e tiras a 8 qps
  vistas pelo Claude nos takes novos): AD742, AD743, AD744 V2, AD745 (corrigido), AD746 V3 (1 sofá), AD747, AD748 V2, AD749,
  AD750 V2, AD751 V2 (1 pijama, de lado na cama). Às 6h: AD742 V2 (varanda, 3/4 de frente) e AD745 V2 (quiz em 3 cenários) também
  aprovados (8,3) e entram no lugar dos V1 = nenhum take de costas na cadeira no conjunto recomendado. Alternativas aprovadas:
  AD742 V1, AD745 V1, AD746 V1, AD748 V1, AD750 V1 (corrigido).
  Descartar: AD744 V1, AD751 V1 e a prévia V4 do AD751 (parada em Conferir).
- Regras novas: 37 do render_maquina_prompt (trilha instrumental, -16 LUFS), continuidade/áudio/motion control no
  app_config.copy_diaria_instrucoes_revisor_previa; contador de reprovações por card no trigger.
- ElevenLabs gestorigormaia2 = plano Free: sem clone (o VANESSA_PODCAST O3MVHTm95qj4biYmO3fb existe e volta a funcionar no
  Starter) e a cota grátis acabou em 22/12. Amostras limpas da voz: creative-lab/vozes/SDA/vanessa_amostra_1|2.mp3.

## Ajustar os takes em todas as etapas (22/12: tudo no ar)
- tgtracker `claude/ajustar-takes-todas-etapas` (45811a0, feito em cima de `claude/whatsapp-avisos` a240b49, que é o que
  está em produção no Vercel `tgtracker-novo`): botão "Ajustar os takes" no player de Editados/Aprovados/No ar; editor
  com "Renderizar de novo com os ajustes" (conferir → renderizar) e "Pedir ajuste". Publicado em produção 22/12
  (dpl_Gs85uWoBRT1hwTwnFR97TJ4JFFdx). O projeto tem Ignored Build Step que pula todo build por git: o deploy
  foi pela API com projectSettings.commandForIgnoringBuildStep = "exit 1" só nesse deploy.
- Relatório da revisão de movimento (Claude Docs): https://claude.ai/artifact/36MANdgwdSmXbbpRGhXSwx
- tgtracker: juntado também na `paulorievrs/feat-saas-multitenant-isolation` (e45855f), a pedido do Igor.
- criativos-sda main (63d5054): `painel_lab.py servico` sobe `atender --lote` em blocos de 45 (até 180) para os cards
  depois da prévia (10 dias), achando o card pelo arquivo do roteiro. Conferido 22/12 13h20: 49 de 49 atendidos.
- `app_config.render_maquina_script` (backup `backup_22_12_painel:render_maquina_script`): se o painel_lab.py da skill
  é mais novo que o processo `servico`, mata o serviço velho e o cron sobe o novo (antes ficava com código velho).
- Também pendente: gatilho `anexa_medidor_movimento` (manda o medidor junto na revisão da prévia) não aplicado — o
  Supabase pediu confirmação e ninguém respondeu.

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

## No ar automático (22/12)
- `lab_edicoes_conferir_no_ar()` (cron `lab-edicoes-no-ar`, 9h17 BRT), fonte em `no-ar-automatico.sql`, backups
  `backup_22_12_no_ar*` no app_config. Olha Editados, Aprovados, Erro e "renderizar sem tarefa" (aprovado esperando
  PC); casa prefixo do card (FLASH, SDA…; sem prefixo, o produto) + 1º AD do nome na Meta. Card em Erro de anúncio que
  já tem card em No ar sai do quadro (removido_em).
- Rodadas de 22/12: 24 + 31 cards (inclui AD294, que estava "aprovado esperando PC" com prévia feita no terminal, sem
  tarefa da máquina; foi ao ar com o arquivo da prévia, SDA_AD294_PREVIA_V2). Sobraram 30 em Erro sem gasto na Meta.
- Produtos não somem mais pela planilha (22/12): gatilho `lab_produto_nao_some_pela_planilha` em lab_produtos ignora
  removido_em vindo do espelho (aba PRODUTOS). Tirar produto de propósito: `set local lab.remover_produto = 'sim'` na
  mesma transação. CHR (Chronos) e SOB (Plano 72 Horas) restaurados.
  Fonte: `produtos-nao-somem.sql`.
- Chronos (22/12): o histórico nunca entrou no Lab (só a aba "CHR Takes" sincronizou; Briefing/Remessas/Anúncios/Copys
  não). Refeito em lab_anuncios, aba própria "Creative Lab (CHR)" (o espelho da planilha não mexe nela), AD001–AD010
  R51 com status das edições + Meta (AD001/AD003 No ar; 002/004/005/006/008/009 Aprovado; 007/010 Editado), sem ângulo
  e copy. Os cards AD005 V6 e AD007 que o Vitor tirou do quadro em 17/12 voltaram (produto = CHR).
- Resultados em Creative Lab › Anúncios (22/12): `_criativo_prefixo` não põe mais espaço quando o painel tem nome de
  uma palavra (CHN, CDO, MEMO, PDA, DNC, PROSPERIDADE, LowTicket, Candidiase: antes nenhum número desses painéis
  aparecia). Tabela `lab_painel_prefixo` (painel → produto padrão; CHN = CHR): anúncio sem produto no nome ("AD002")
  herda o produto do painel em `resultados_criativos_ia_dados`. Backups `backup_22_12_prefixo` e
  `backup_22_12_painel_prefixo`. CHR AD002 passou a No ar (rodou em 21/12 no CHN como "AD002").
- Chronos, revisão funda (22/12):
  - Os "AD001/AD002/AD003" sem prefixo do painel CHN eram do ORACIÓN (campanhas "ORACION … R1 - ADxxx"), não do
    Chronos: a ligação CHN = CHR em `lab_painel_prefixo` foi DESFEITA e o CHR AD002 voltou para Aprovado.
  - Meta (BM GRINGA 01, campanha CHR EUA 10.12 R51): AD002 H1/H2/H3, AD001 H1, AD004 H2/H3 e AD005 H1/H3 REPROVADOS.
    Gasto real do Chronos nas cópias do tgtracker: R$ 421,62 (11 e 17/12). Promodenguinho não está liberada no conector
    da Meta; a cópia dela tem buracos (12-14 e 18/12) e as contas do Chronos nunca passaram pela fila de histórico.
    Pedido em `account_sync_queue` (prioridade 1) de 01/12 a 22/12 para 990477679667193 e 1282145060246677.
  - Card "CHR AD005 diagnóstico" tirado do quadro.
  - Regra nova `lab_edicao_cria_anuncio`: card em Editados/Aprovados/No ar cria a linha em lab_anuncios (aba
    "Creative Lab (<COD>)") se não existir; a planilha trazendo o anúncio tira a automática. 33 criadas (CTQ 13, CDO EN 10,
    CAT 5, NEF 5). Fonte `anuncio-nasce-da-edicao.sql`.
- Chronos "rodou mais na Promodenguinho" (22/12): a releitura pela fila (01-22/12) achou só R$ 419,62 do Chronos.
  Suspeita: o worker `sync-meta-historical` pede só `spend > 0` no nível de anúncio, e a Meta não devolve gasto de
  anúncio APAGADO/ARQUIVADO sem filtro de `ad.effective_status`. Correção pronta na branch do tgtracker
  `claude/meta-historico-apagados` (21ca6eeb): worker com todos os status + função `meta-reler-com-apagados`
  (x-cron-secret; chamar com `select public.invoke_edge_function('meta-reler-com-apagados',
  '{"account_ids":["990477679667193","1282145060246677"],"since":"2026-12-01","until":"2026-12-22"}')`).
  O deploy foi bloqueado pelo modo automático: espera o OK do Igor.
  - 22/12 (OK do Igor): `meta-reler-com-apagados` publicada e rodada (filtro de status ACEITO pela Meta, inclui
    apagados/arquivados). Resultado final: Chronos na Promodenguinho = R$ 61,36 (11/12) + R$ 220,88 (17/12); na BM
    GRINGA 01 = R$ 137,38 (11/12). Não há mais gasto do Chronos nessas contas. Worker do dia a dia continua sem a mudança
    (branch `claude/meta-historico-apagados`).
