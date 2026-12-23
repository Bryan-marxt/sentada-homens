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

## Motor único: chat, WhatsApp e ligação (23/12)
- Pedido do Igor: chat rápido e inteligente (relatório de tráfego), WhatsApp que faz tudo (subir campanha, otimizar,
  remessa), ligar para o time como numa reunião, e um motor só com uma fonte da verdade.
- Código no tgtracker, branch `claude/affectionate-wozniak-9f6kkl` (saiu do `paulorievrs/feat-saas-multitenant-isolation`):
  - `_shared/motor.ts`: Gemini Flash sem raciocínio longo, com ferramentas em paralelo, e tetos por canal (voz: 4 rodadas
    e 25 s; chat: 8 rodadas e 70 s; WhatsApp: 8 rodadas e 90 s). Grava a resposta e o diário em `conversa_mensagens`
    (`contexto.via = motor`), lê as últimas falas do outro canal e mede cada resposta em `motor_execucoes`.
  - `_shared/motor-ferramentas.ts`: olhos da frota (consultar, contar, números ao vivo), `relatorio_trafego` (SQL
    `motor_relatorio_trafego`), `otimizar_por_id`, `otimizar_campanha`, quadro de tarefas, `abrir_tarefa_maquina`
    (remessa, copy, edição, revisão, mineração, voz…), `mexer_na_fila`, e TODAS as ferramentas do tg-mcp e do tg-ads-mcp
    chamadas por dentro (cabeçalho `x-tg-motor` com a chave de serviço + `x-tg-user`). `publicar` só passa com o "pode
    subir" na mensagem atual.
  - Canais: `chat-time` (chat), `whats-entrada` (WhatsApp; substituiu triagem + conversa-global, que dependiam da API
    paga sem crédito), `tg-motor` (ligação, teste, `{diag:true}` mede os modelos, e repasse ao WhatsApp do que a máquina
    termina, pelo gatilho `motor_repassar_whats`).
  - Tela: botão de telefone no chat → `LigacaoComOTime` (fala em pt-BR do navegador, motor no canal voz, uma voz por
    pessoa do time; a ligação fica no histórico como "📞 Ligação").
  - Modelos em `app_config.motor_modelos` (padrão: 3.5-flash, 3.1-flash-lite, 2.5-flash) e instruções extras em
    `motor_instrucoes_extra`, editáveis sem deploy.
- Testes: `deno test --no-lock --node-modules-dir=none -A supabase/functions/_shared/motor.test.ts` (8 testes passando).
- Publicar: workflow `deploy-otimizacao-conjunto.yml`, alvo `so-motor`, ref do branch acima. Ele aplica a migração
  `20261223100000_motor_unico.sql`, publica tg-motor, tg-mcp, tg-ads-mcp, chat-time e whats-entrada, e publica a tela.
  Depois, juntar o branch no `paulorievrs/...`.
- Depois de publicar: rodar `{diag:true}` no tg-motor para escolher o modelo mais rápido e conferir os tempos em
  `motor_execucoes` (meta: chat abaixo de 5 s nas perguntas de dado e voz abaixo de 3 s).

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
