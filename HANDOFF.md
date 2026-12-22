# Atualização 22/12: time unificado no chat lateral, pela máquina 24h

**Diagnóstico (22/12):**
- Frota antiga (Rafa, Cleber, Ana, Claudio, Marcio, Diego, Gabi: `agentes`, `agente-*`, `conversa-global`) roda na
  API paga da Anthropic, que está sem crédito: 100% das execuções de dezembro deram erro ("credit balance too low") e o
  chat lateral não responde desde setembro. O relógio (`cron agente-relogio-minuto`) segue acordando eles à toa.
- O que funciona é a máquina 24h (`maquina_tarefas`): produzir_criativo (486 em 3 semanas), minerar/mapear spy, copy
  diária → revisar_copy → produção, gerar_remessa.
- Time de ofertas (`ofertas_time_membros`): com a fila de IA pausada ninguém consegue estudar, e a esteira-dissecar
  tirava 1 vida de cada cargo todo dia às 03:08 → o time inteiro era "demitido" a cada 5 dias (gerações 8 a 12).
  **Corrigido no banco** (gatilhos `time_eventos_guarda_pausa` e `time_membros_guarda_pausa`): com
  `fila_ia_pausada='sim'` não grava sem_estudo, não tira vida, não demite.

**Feito no tgtracker, branch `claude/upbeat-goodall-ez7tdq` (a partir de `paulorievrs/feat-saas-multitenant-isolation`,
que é o branch mais atual; o `main` está 1.198 commits atrás):**
- `supabase/migrations/20261222180000_time_unificado_chat_na_maquina.sql`: `time_agentes` (nomes antigos + Téo/spy, cada
  um com os tipos da máquina), `time_contexto` (retrato da operação), `chat_time_enviar` (mensagem → tarefa `chat_time`
  prio 200), `maquina_tarefa_time_chat` (publica resposta, abre tarefas, atalhos copy_diaria/minerar_spy, ações na fila,
  avisa no chat quando tarefa aberta pelo chat termina e encadeia `depois`). Instruções em `app_config.time_chat_instrucoes`.
- `supabase/migrations/20261222181000_maquina_chat_time_pista_rapida.sql`: `chat_time` na pista rápida e no Sonnet
  (backup do script em `render_maquina_script_backup_22_12_chat`).
- Front: `use-chat-global.ts` envia pela RPC; indicador enquanto a máquina responde; painel aberto confere a cada 20 s.

**Pendente (precisa do ok do Igor):** aplicar as duas migrações no Supabase (o modo automático barrou), desligar o cron
`agente-relogio-minuto` e publicar o front (merge do branch no que vai para produção).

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
