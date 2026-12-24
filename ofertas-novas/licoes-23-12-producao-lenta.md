# Lições de 23/12: por que a produção dos anúncios das 4 ofertas foi tão lenta

Pedido do Igor (23/12, ~20h): "a edição desses ads dessas ofertas tá rodando desde ontem de madrugada e não finalizamos
nada, quero que você anote cada erro que fez com que o processo hoje ficasse muito lento pra isso não se repetir".

Resultado do dia: 40 anúncios entraram em produção, 1 chegou a ficar pronto (TNH AD007) e voltou para ajuste por
causa da copy. Abaixo, cada erro, o custo e a regra que evita repetir. Vários são erros meus (do Claude que coordenou).

## 1. Ferramentas quebradas descobertas só depois de soltar o lote
- **O que houve:** de manhã as prévias falharam em série. A chave do ElevenLabs estava no plano grátis e sem cota,
  o Flow pedia consentimento/login, o HeyGen estava deslogado e a Vast desligada. Cada anúncio tentou 3 vezes e voltou
  sem vídeo; as revisões deram nota 0 "sem prévia".
- **Custo:** a manhã inteira perdida, mais revisões inúteis.
- **Regra:** antes de soltar qualquer lote de produção, rodar um "pré-voo" de 2 min na máquina: saldo do ElevenLabs
  (chave da skill), Flow aberto em Lower priority nas contas Ultra, HeyGen logado, espaço em disco. Se algo falhar,
  avisar o Igor e NÃO soltar o lote.

## 2. Instrução errada sobre as contas do Flow (erro meu)
- **O que houve:** escrevi "perfil do Chrome Julio / Novo Acesso", mas são contas adicionais no MESMO perfil
  (flow.google.com/u/1 e /u/2). A máquina não achou os "perfis", caiu na conta gestorigormaia sem Lower priority
  (70 créditos do Flow) e, como eu só tinha travado o Higgsfield, achou o Veo e o Nano Banana vendidos pelo ElevenLabs.
- **Custo:** ~574 mil créditos do ElevenLabs em vídeo/imagem e mais de 700 créditos do Higgsfield com 2 recargas
  automáticas, além de horas de vídeo que não podia ser gerado.
- **Regra:** proibir por lista o que é pago (ElevenLabs só voz; Higgsfield parado; créditos do Flow nunca) e dizer
  o caminho certo com o endereço exato. Se o caminho grátis falhar, a tarefa PARA e avisa; nunca procura alternativa
  paga. Conferir a regra com um diagnóstico na máquina antes de confiar nela.

## 3. Máquina antiga da AWS pegando tarefas da fila
- **O que houve:** a EC2 antiga continuava consultando a fila, pegava tarefas, marcava "fazendo" e não dava conta.
  O sistema só devolve tarefa presa depois de 3 h.
- **Custo:** revisões e edições paradas por horas.
- **Regra:** fila só na Hostinger (trava no script por hostname, em produção desde 23/12). Máquina desligada de vez
  quando substituída.

## 4. Devolução das revisões estourando o tempo do banco (o maior travamento)
- **O que houve:** cada revisão terminava em 2–3 min, mas ao gravar o resultado o gatilho copy_diaria_encadear levava
  9,5 s (contagem de reprovações comparando id como texto, sem índice) e o banco cancelava em 8 s (erro 500). O
  resultado se perdia e a tarefa ficava "fazendo" para sempre.
- **Custo:** nenhuma revisão foi gravada por horas; parecia "revisão travada".
- **Erro meu junto:** em vez de olhar o log de erros logo, eu fiquei devolvendo as tarefas para a fila depois de
  40–60 min, o que matava revisões que estavam rodando e gerava revisão repetida.
- **Regra:** quando algo fica "fazendo" sem andar, olhar PRIMEIRO os logs (edge function 500, statement timeout) e
  medir o gatilho com EXPLAIN ANALYZE dentro de BEGIN/ROLLBACK. Gatilho em maquina_tarefas nunca pode fazer varredura
  sem índice (id sempre como uuid). Corrigido em 23/12 (9,5 s → 0,08 s).

## 5. Revisões esperando atrás das edições
- **O que houve:** a pista rápida só era usada quando os 8 slots normais estavam cheios; as revisões (leves) ficavam
  na fila atrás das edições (pesadas). A tela também mostrava "3 de 3" com número fixo.
- **Regra:** revisão de prévia, chat e remessa vão PRIMEIRO na pista rápida (6 slots); slots normais não pegam esses
  tipos (em produção desde 23/12).

## 6. Skill da máquina desatualizada sem ninguém ver
- **O que houve:** a cópia da skill do GitHub falhava a cada ciclo (erro do tar) e a máquina rodava a versão velha.
- **Regra:** conferir no log da máquina "skills atualizadas do GitHub" depois de cada mudança de skill. Corrigido
  (tar --overwrite).

## 7. Copy prometendo o que o funil não entrega (prévia antes de pagar)
- **O que houve:** 28 anúncios prometiam "lees la letra / apruebas el guion antes de pagar", mas não existe prévia.
  Descoberto só à noite; anúncios já aprovados voltaram para ajuste.
- **Regra:** antes de produzir, conferir cada promessa da copy contra o que o funil e o produto entregam de verdade
  (etapa de copy + revisão de funil). Promessa sem entrega = copy reprovada.

## 8. Placeholders e dados que não existem chegando na produção
- **O que houve:** "[NÚMERO REAL AQUÍ]", "[DEPOIMENTO REAL AQUÍ]" e similares entraram nas tarefas de edição.
- **Regra:** a copy só vai para produção sem placeholder: número com fonte ou frase sem número; depoimento só real
  (ou bloco rotulado "recreado/ilustrativo" na página, nunca no anúncio como real).

## 9. Qualidade na primeira entrega muito baixa (retrabalho)
- **O que houve:** 0 de ~29 prévias passou na primeira revisão (notas 6,4–7,8). Erros repetidos: personagem mudando
  entre cortes, defeitos do Veo, take que não bate com a fala, take em baixa resolução, legenda em cima do rosto, voz
  pulando palavra. As reprovações não viravam lição; a edição não se conferia antes de entregar; o ajuste refazia
  quase tudo.
- **Regra (em produção desde 23/12):** lições de edição a partir das reprovações (e aprendizado automático a cada 10
  reprovações), autorrevisão com a lista do revisor antes de entregar, ajuste cirúrgico só nos trechos apontados.

## 10. Editor "Ajustar os takes" quebrando
- **O que houve:** gancho só com narração em off deixava a lista de palavras vazia e o editor dava "list index out of
  range"; depois da correção, editores abertos continuaram com o código velho em memória.
- **Regra:** depois de corrigir o código do editor, reiniciar os "atender" antigos. Corrigido no GitHub (f18a691).

## 11. Fila disputada e prioridade
- **O que houve:** as ofertas novas dividiram a máquina com NTM, SDA e CHR, e o Plato Lobo ocupava slots até ser
  pausado.
- **Regra:** quando o Igor quiser um prazo, decidir a prioridade logo no começo (pausar o que não é foco) em vez de
  descobrir no meio do dia.

## 12. Coordenação e publicação
- **O que houve:** a sessão reiniciou várias vezes (subagentes perdidos), e a tela do TG só publica pela CLI da Vercel
  na outra sessão; as tentativas pelo Git foram canceladas.
- **Regra:** mudança de tela vai direto para a sessão que publica, com o commit pronto; ronda agendada sempre ativa
  para não depender da sessão ficar viva.

## 13. Máquina sobrecarregada com whisper (carga 46 em 8 núcleos)
- **O que houve:** várias tarefas rodando faster-whisper ao mesmo tempo (~70% de CPU cada), mais ffmpeg; a máquina
  recusou tarefa nova 86 vezes em 20 min por carga alta. A autorrevisão que eu criei (whisper em cada hook) piorou.
- **Regra (em produção desde 23/12 20h):** voz do ElevenLabs usa o alinhamento que já vem com o áudio (sem whisper);
  whisper só quando não há alinhamento, um por vez (`flock /tmp/whisper.lock nice -n 15`, 2 threads, modelo small) e
  só no trecho necessário; ffmpeg de conferência com nice e 2 threads. Toda regra nova que adiciona processamento
  precisa medir a carga da máquina depois.

## 14. Modelagem sobre 1 transcrição (24/12)
- **O que aconteceu:** a esteira modelou a copy do Tráiler a partir da fala de 1 anúncio só por concorrente: os outros 10
  do top não tinham vídeo baixado. A estrutura dos nossos criativos saiu diferente da dos concorrentes.
- **Regra:** análise de anúncios só com a dissecação completa dos 10 melhores por impressões (ver CLAUDE.md). R2 do
  Tráiler (AD011–AD020) refeita assim em 24/12: 20 dissecações (AnimaVida + Crie Seu Video) na aba TNH Spy.

## 15. Render automático e pausas que viram status errado (24/12)
- **O que aconteceu:** o revisor automático aprovava e o card ia direto para o render sem o Igor ver. Ao pausar os
  renders, os cards ficaram "pausado: esperando o Igor" e o editor não abria.
- **Regra:** aprovação do revisor não renderiza (fica em Conferir). Para segurar um render, cancelar a tarefa e voltar o
  card para Conferir com a etapa certa, nunca deixar tarefa "pausado" ligada ao card.
