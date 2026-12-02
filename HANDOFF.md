# Ponto de partida para a próxima sessão (atualizado 01/12, ~14h de Brasília)

Leia junto com o CLAUDE.md (as regras do Igor estão lá). Aqui fica só o estado do trabalho.

## Como o sistema roda
- **Este terminal (Claude na nuvem):** conversa com o Igor e mexe no Supabase `ahliaembcalfrpmauwpk` (owner
  `26e09d73-5c69-4cc9-84bf-2af95633f073`), no tgtracker e nas skills. Mudança de skill só vale depois de publicada e
  levada para a máquina 24h.
- **Máquina 24h (VPS AWS; upgrade para m6i.large, 2 vCPU, 8 GB, pedido em 01/12 ~16h):** pega tarefas de `maquina_tarefas`.
  O script decide pela memória: 7 GB+ = 4 por vez (RENDER_SLOTS_8GB), senão 2 (RENDER_SLOTS); não pega tarefa extra com
  carga acima de 3x os núcleos (backup antes: `backup_01_12e:render_maquina_script`). Depois do upgrade, conferir tarefas
  presas em "fazendo" e devolver para a fila.
  - Script em `app_config.render_maquina_script`: se atualiza sozinho e roda `claude --chrome --add-dir ~/entregas ~/trabalho`.
  - Regras em `app_config.render_maquina_prompt` (enxugado em 01/12: 46 mil → 24,5 mil letras). Seções: cabeçalho,
    "== MINERAÇÃO", "== RENDER / EDIÇÃO", "== TAREFA" (um item por tipo), "== ANIMAÇÃO POR CÓDIGO" e "REGRAS DA MÁQUINA"
    (numeração antiga mantida; valem para toda tarefa; a 19 é economia de tela: ler texto da página em vez de print).
  - O script corta o prompt por tarefa: edição/render ~21 mil letras; fila_ia, estudo, dissecação, mineração ~9 mil;
    leves ~8 mil (antes todas recebiam as 46 mil). Para acrescentar regra: geral vai em REGRAS DA MÁQUINA; de um tipo
    de tarefa vai no item dele em "== TAREFA" (linha começando com "- <tipo>"); não escreva "REGRAS DA MÁQUINA" antes do
    marcador. O texto aparece em Agentes > Prompts (bloco render_maquina_prompt).
  - Tipos leves (minerar, organizar, revisar, preparar_criativo etc.) rodam no Sonnet.
  - Backups antes do enxugamento: `backup_01_12c:render_maquina_prompt` (46 mil) e `backup_01_12c:render_maquina_script`.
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

## GitHub na máquina (01/12, em andamento)
- O Igor criou um token fine-grained SÓ LEITURA (Contents + Metadata) para Bryan-marxt/criativos-sda e
  Bryan-marxt/tgtracker; está em ~/.github-token na máquina (testado: lê os dois). Nunca imprimir.
- Hoje as skills chegam pelo pacote `agentes-globais/skills/skills_tg.json` (storage privado, gerado por
  tgtracker/scripts/gerar_skills_tg.py, que só existe no ramo `claude/relaxed-rubin-oe6x72` e tem caminhos fixos
  /home/user/...). A criativos-sda instalada na máquina não é git.
- 01/12 ~15h: tudo da fila foi PAUSADO (pedido do Igor: "corrija isso primeiro"); só a comparação está liberada
  (e a tarefa "Reiniciar o Chrome e abrir só o TikTok", criada por outra sessão para o captcha).
- Junção pronta no ramo `claude/focused-carson-k6l8yd` da criativos-sda: `skills/` (tg-* e compradas) e
  `scripts/skills_tg/` (gerador e empacotador com caminhos relativos). O pacote gerado do GitHub tem 4.590.629 bytes; o
  do storage, 4.594.877: ~4 KB existem só no pacote da máquina (provável "Processo obrigatório da edição").
- Comparação feita (tarefas `8e71b560` e `714e1ef5`): na máquina, tg-copy, tg-edicao, tg-mineracao e tg-takes eram
  mais novas que o GitHub; já foram levadas, idênticas (md5), para o ramo `claude/focused-carson-k6l8yd` da
  criativos-sda (commit 3f436e4). A skill mãe da máquina é de 16/11 (a do GitHub é a nova). Compradas iguais.
- 01/12 ~15h15: ramo levado para o main da criativos-sda (3f436e4) com o ok do Igor; bloco do GitHub ligado no
  render_maquina_script (backup antes: `backup_01_12d:render_maquina_script`). Conferido pela tarefa `52428f30` às
  15h21: log "skills atualizadas do GitHub: 3f436e4" (15h16), tg-edicao com o Processo obrigatório, edicao.md com a
  Lambda, chaves/aws.txt e ~/.criativos-sda/local.json presentes, DGO próxima remessa 2 / próximo AD 9. Regra 20 da
  máquina: não editar skill lá, devolver `sugestao_skill`.
- Depois de conferido: despausar a fila (as tarefas pausadas às 14h53, com o AD002/AD006 sendo refeitos do ponto
  em que estavam em ~/render-jobs).

## PRÓXIMA SESSÃO: otimização (o Igor aprovou: "pode aplicar tudo, se não diminuir performance; quero editar mais rápido")
Regra do Igor (01/12): a esteira de ofertas e o terminal usam AS MESMAS skills; a regra de como fazer mora na skill, não
no prompt da máquina. Feito hoje: prompt da máquina enxuto e cortado por tarefa; regra 19 (prints); navegador econômico
na TG Base + lembrete em cada TG (criativos-sda afbe050).
1. ~~Passar as regras de edição do prompt da máquina para a skill~~ **FEITO em 01/12 (noite)**: criativos-sda main `8c929b3`
   (references/regras-de-edicao.md, references/animacao-por-codigo.md, tg-edicao, tg-takes, tg-copy, tg-modelagem,
   tg-mineracao). `render_maquina_prompt` agora tem ~10,6 mil letras (só operação + "siga a skill"; backups
   `backup_01_12h:render_maquina_prompt` 25,3 mil, `backup_01_12c` 46 mil). Corte por tarefa: edição ~7,8 mil, tarefa/
   mineração ~6 mil, leves ~4,5 mil. O marcador "REGRAS DA MÁQUINA" aparece UMA vez (antes havia ocorrência na seção
   MINERAÇÃO, que quebrava o corte). Numeração das regras da máquina mantida (1,2,3,4,5,8,11,12,15,16,18,19,20; as
   outras foram para as skills). Regras dos cargos (`ofertas_time_eventos` pedido_do_dono): 31 linhas viraram "SIGA A
   SKILL X", original em `dados.texto_original`. Falta conferir na primeira tarefa de cada tipo se a máquina pegou a
   skill nova (`~/.claude/skills/.github-versao` = 8c929b3) e o corte (claude.log).
**Andamento (01/12 noite):** 1 medição de prints no script (metricas.jsonl) FEITO, falta ver rodar; 2 Drive sem Chrome
FEITO (drive_enviar.py, regra 12), falta testar envio real; 3 tarefa de mineração grande DGO na fila (1383ec39, prio 125);
4 esteira: patch pronto em fontes-temp/esteira-otimizada-01-12/ (criativos 171,6→69,4 mil), NÃO implantado (precisa publicar
o ramo relaxed-rubin com testes); 5 Sonnet em estudo_formato/dissecar_produto FEITO e gancho aprovado antes do H1 na skill.
Pista rápida no script da máquina (backup_01_12k): organizar_remessa/tarefa_rapida não esperam slot. Drive do DGO R1: tarefa 15eac558 arruma (reprovados em REPROVADOS, V3 na raiz da R1 12Q6…). Troca para a máquina nova (Hostinger): tarefas de verificação 69b5f105 e 41a03a3d.
Espelho: DGO exportado; função espelho-skill NO AR e testada (fila espelho_fila + gatilhos + cron). Falta só os prompts
da esteira/máquina mandarem 'leia o índice e só os arquivos X e Y' (hoje ainda colam o material). Mineração DGO: 4 tarefas
(1383ec39 TikTok grande, bc6461d5 Instagram A, 87bc9230 Instagram B, bad9764e TikTok 2). Função espelho-diag aposentada
(stub 410): pode ser apagada no painel.
Trocar o x-fleet-secret (aparece em texto puro em cron.job 71 e 72).
2. **Medir os prints**: no script, depois de cada tarefa, contar no transcript do Claude (~/.claude/projects/*.jsonl da
   tarefa) quantos screenshot / read_page / find / clique e gravar em ~/render-jobs/metricas.jsonl + linha no log.
3. **Tirar o Chrome do Drive**: upload/mover/pasta por Apps Script (upload_lote) ou rclone autorizado pelo Igor.
4. **Mineração grande uma vez** (na Hostinger, logada no TikTok/Instagram): banco DGO de barriga, pneuzinho, culote,
   jeans, espelho, casal, dança gringa viral → lab_takes_minerados → Igor aprova → edições só escolhem do banco.
5. **Esteira (antes de religar a fila de IA)**: as funções esteira-ofertas/esteira-producao no ar são de 15/11 (o código
   no GitHub tgtracker é de 30/11, nunca publicado). Cortar o que não é da etapa: edição sem regras de copy/dissecação;
   criativos 228 mil → ~60 mil (top 10 resumido em vez dos 82 mil do Ravi, copy só big idea/mecanismo/oferta/CTA);
   revisões só a parte conferida; estudos de 15/dia para semanal; fila_ia só com as regras da máquina que importam.
6. Sonnet em estudo/dissecação/revisão de folhas; aprovar gancho (folha) antes do render inteiro para cortar retrabalho.

## Pendências
1. Continuar a otimização da máquina (o Igor aprovou "otimizar o que der sem perder qualidade"):
   - levar as regras de edição da seção "== RENDER" para a skill TG Edição (a do GitHub tem só 4,7 mil letras e não tem
     quase nada delas), publicar e levar para a máquina; depois o prompt fica só com "siga a TG Edição" + regras do dono;
   - testar Sonnet em estudo_formato e dissecar_produto;
   - conferir na primeira tarefa de cada tipo se o corte por tipo funcionou (claude.log da tarefa).
   - estado em 01/12 noite: prompt em ~25,3 mil letras; backups `backup_01_12c` (46 mil) e `backup_01_12g` (25,4 mil).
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

## Estado dos criativos DGO R1 (02/12, madrugada) — leia antes de editar
- Raiz da R1 (Drive 12Q6PYdLblhr4wmu6s8U9QqZQOaJIEfkW): AD001 H1 V5, AD005 H1 V4, AD006 H1 V4, AD008 H1 V4 (+ AD008 V3 e AD001 V4/AD005 V3/AD006 V3 antigos até o Igor decidir REPROVADOS). Folhas de revisão em ATIVOS.
- Regra-mãe nova (Igor, 01/12 noite): VER a referência quadro a quadro antes de modelar (`scripts/ver_video.py` na skill, grátis); padrão
  de edição da casa para expert = AD008 (`references/produtos/DGO/padroes/ad008-expert-aluna-takes/`), com cenários brasileiros variados e aluna que varia;
  2D de personagem no Veo 3 (não por código). Tudo gravado em references/regras-de-edicao.md §16 (itens 10 a 15) e no CLAUDE.md.
- AD001 V5: boneca via Veo, ilustrações rosa tracejadas iguais à referência; falta boneca maior/horizontal, cumbia sem girar 360°, takes 40+ variados (banco tem uma senhora só), logo.
- AD005 V4 (47 s): padrão AD008 ok (expert + aluna nova na sala, ceia de vestido vermelho, app em tela cheia, CTA); falhas: texto queimado dos takes minerados borrado (manchas), 1 fala da expert virou TTS (Flow travou em 99%), sem cartões de aluna real.
- AD006 V4 (177 s): padrão AD008 ok (academia/sala, expert+Marta, takes literais, cartões da Mariane, app, CTA); atenção: cartão "10 KG EM 30 DIAS" na Mariane (confirmar se é dado real), 177 s (copy literal falada mais rápido), takes de terceiros/stock, Marta antes/depois como foto com zoom.
- Pendente do Igor: aprovar takes TK 214-248 em Minerados (usados provisoriamente); decidir versões antigas para REPROVADOS; Flow da conta do Julio barrou 1x ('atividade incomum') quando 3 tarefas geravam juntas: espaçar gerações.
- Migração AWS->Hostinger CONCLUÍDA: Hostinger (srv2226961, 8 vCPU/31 GB) pega todos os tipos com 8 slots; AWS só tarefa leve (MAQUINA_TIPOS) e fica ligada de reserva; chave SSH temporária removida.
- Esteira nova (funções esteira-dissecar/producao/ofertas) publicada pelo workflow deploy-esteira no tgtracker (pedido de criativos 171,6 mil -> 69,4 mil letras); fila de IA continua PAUSADA.
- Espelho: função espelho-skill no ar (arquivos de dissecação/estudo/voz vão para a skill sozinhos); exportação inicial feita para DGO e outros produtos.

## Dissecagem em padrão único e processo de edição (02/12)
- Skill (criativos-sda main): references/dissecagem.md (17 campos), references/processo-edicao.md, scripts/ver_video.py (cortes + esqueleto),
  scripts/dissecagem.py (envia para o TG), scripts/cronometro.py; editável na subpasta "CAPCUT e PREMIERE".
- TG: tabela dissecagens, função dissecagem (x-lab-token), espelho-skill v3 trata dissecagens; tela: aba Spy (modal) e Biblioteca
  (aba "Dissecagens de criativo" + comparativo). Deploy da tela pela Vercel MCP (o VERCEL_TOKEN do Actions está inválido).
- Primeira dissecagem: DGO Spy 1 PilatesJoy (id 3d818d96…), doc https://claude.ai/artifact/D4JepiJ8tVuJMBkpemLUmJ.
  Comparativo antes/agora: https://claude.ai/artifact/K9LGtpWVBDNLgp5Ntp4uAq. Aguardando aprovação do Igor para refazer as outras.
