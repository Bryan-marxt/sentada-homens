-- A máquina 24h responde o chat do time (tarefa chat_time, criada por chat_time_enviar).
-- O script da máquina (app_config.render_maquina_script) se atualiza sozinho a cada ciclo de 2 min. Duas mudanças:
--   1) chat_time entra na PISTA RÁPIDA (até 3 ao mesmo tempo, mesmo com os slots de edição cheios) — o Igor não pode
--      esperar um criativo de 40 min terminar para ter resposta no chat;
--   2) chat_time roda como tarefa LEVE (Sonnet + só as regras gerais), como a mineração e a organização de remessa.
-- Com slot livre, ela também sai primeiro pelo caminho normal: prioridade 200, acima de tudo na fila.

insert into public.app_config (chave, valor)
select 'render_maquina_script_backup_22_12_chat', valor from public.app_config where chave = 'render_maquina_script'
on conflict (chave) do update set valor = excluded.valor;

update public.app_config
   set valor = replace(
                 replace(valor,
                   '\"tipos\":[\"organizar_remessa\",\"tarefa_rapida\"]',
                   '\"tipos\":[\"organizar_remessa\",\"tarefa_rapida\",\"chat_time\"]'),
                 '  minerar_takes|organizar_remessa|mapear_spy|',
                 '  chat_time|minerar_takes|organizar_remessa|mapear_spy|')
 where chave = 'render_maquina_script'
   and strpos(valor, '\"tipos\":[\"organizar_remessa\",\"tarefa_rapida\"]') > 0   -- strpos, não LIKE: no LIKE a \ é escape
   and strpos(valor, '  minerar_takes|organizar_remessa|mapear_spy|') > 0;
