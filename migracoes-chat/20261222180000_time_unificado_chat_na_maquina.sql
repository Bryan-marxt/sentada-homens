-- O time unificado, no chat lateral, rodando na máquina 24h.
--
-- Igor, 22/12: "temos agentes antigos (Cleber, Ana, Claudio, Marcio, Diego, Gabi) e os novos… ver o que dá pra
-- aproveitar… o chat lateral funcionar de uma forma única, que eu converso com os agentes e eles interagem… deixar o
-- sistema mais automatizado: spy, copys, editar criativos".
--
-- O que estava acontecendo:
--   * a frota antiga (agente-*, conversa-global) roda na API paga da Anthropic, que está sem crédito: 100% das
--     execuções de dezembro deram erro e o chat lateral não responde desde setembro;
--   * o que funciona é a máquina 24h (maquina_tarefas, Claude Code no plano): criativos, spy, copy diária, remessas.
--
-- Então: os nomes antigos ficam (é assim que o Igor fala com eles), mas cada um passa a responder pela máquina 24h e a
-- tocar os tipos de tarefa que já funcionam lá. Uma mensagem no chat vira uma tarefa `chat_time` (prioridade alta,
-- pista rápida da máquina, Sonnet); a máquina responde como o time (um ou vários falando, passando a bola), e pode
-- abrir tarefas de verdade (minerar spy, copy, remessa, edição, revisão) com encadeamento (`depois`). Quando uma
-- tarefa aberta pelo chat termina, quem fez avisa na mesma conversa e o próximo da corrente entra sozinho.

-- 1) O time: quem é quem e o que cada um toca na máquina --------------------------------------------------------
create table if not exists public.time_agentes (
  chave text primary key,
  nome text not null,
  cargo text not null,
  cuida text not null,
  tipos text[] not null default '{}',
  ordem int not null default 0
);
alter table public.time_agentes enable row level security;
drop policy if exists "todos leem o time" on public.time_agentes;
create policy "todos leem o time" on public.time_agentes for select to authenticated using (true);

-- Igor, 22/12: "os agentes antigos têm que ir para a tela de agentes nova… não pode sobrescrever agentes que já
-- existem". O time novo (Time de ofertas) entra com as MESMAS chaves de src/lib/agentes/time-ofertas.ts (o nome de
-- cada um vem de ofertas_time_membros, quem está ativo no cargo); os seis da frota entram com chaves próprias que
-- não colidem (gestor_trafego = Cleber, porque trafego é a Tati). Só insere: nada que já exista é sobrescrito.
-- tipos = os tipos de tarefa da máquina 24h que cada um toca (cada tipo tem um dono só).
insert into public.time_agentes (chave, nome, cargo, cuida, tipos, ordem) values
  ('head', 'Rafa', 'Coordenação', 'panorama do dia, o que travou, distribui o pedido para quem faz e cobra a corrente até o fim', '{}', 1),
  -- time de ofertas (esteira, produto novo)
  ('minerador', 'Téo', 'Minerador', 'minera a Spy Library por nicho, mapeia páginas grandes, funis e VSLs dos concorrentes (só infoproduto)', '{minerar_spy,mapear_spy,mapear_funil,transcrever_vsl}', 10),
  ('anuncios', 'Ravi', 'Analista de anúncios', 'disseca anúncios e ofertas dos concorrentes e estuda formatos de criativo', '{dissecar_produto,estudo_formato}', 11),
  ('analise', 'Lia', 'Analista de funil', 'funil, mecanismo de entrega e checkout das ofertas na esteira', '{}', 12),
  ('voz', 'Nina', 'Voz do público', 'estudo de voz do público (comentários, dores, palavras) por produto', '{voz_produto}', 13),
  ('mecanismo', 'Gabi', 'Analista de mecanismo', 'mecanismo único das ofertas na esteira', '{}', 14),
  ('nicho', 'Nando', 'Análise comparativa', 'comparativo das ofertas do nicho na esteira', '{}', 15),
  ('estrategia', 'Bia', 'Estrategista', 'estratégia e proposta de oferta na esteira', '{}', 16),
  ('monetizacao', 'Lu', 'Monetização', 'esteira de valor: order bump, upsell, downsell', '{}', 17),
  ('copy', 'Duda', 'Copywriter', 'copy das ofertas novas na esteira (VSL, página, anúncios)', '{}', 18),
  ('micro_leads', 'Leo', 'Micro leads', 'micro leads das ofertas na esteira', '{}', 19),
  ('funil', 'Vini', 'Construtor de funil', 'plano do funil das ofertas na esteira', '{}', 20),
  ('criativos', 'Mel', 'Produtora de criativos', 'roteiros e formatos dos criativos das ofertas na esteira', '{}', 21),
  ('takes', 'Kauã', 'Garimpeiro de takes', 'garimpa e minera takes (minerados vão para aprovação em Minerados)', '{minerar_takes}', 22),
  ('edicao', 'Bento', 'Editor', 'edição dos vídeos das ofertas na esteira', '{}', 23),
  ('montagem', 'Iara', 'Montadora de funil', 'monta o funil aprovado (Inlead, LEONA) como rascunho', '{}', 24),
  ('performance', 'Otto', 'Analista de performance', 'números da oferta no ar, gargalo e próximos testes', '{}', 25),
  -- os seis primeiros da frota, agora pela máquina 24h (produto que já existe, revisão, publicação, fila)
  ('gestor_trafego', 'Cleber', 'Gestor de tráfego', 'números do dia de todos os produtos: gasto, vendas, CPA, ROAS, o que escala e o que queima; passa o que funciona para a Ana', '{}', 30),
  ('copywriter', 'Ana', 'Copy dos produtos', 'copy diária e remessas no Creative Lab dos produtos que já existem, modelada dos validados do mesmo nicho', '{copy_diaria,gerar_remessa,criar_produto}', 31),
  ('revisor', 'Claudio', 'Revisor', 'revisa copy, prévia e criativo contra os validados; nota abaixo de 8 não vai para produção', '{revisar_copy,revisar_criativo,revisar_previa}', 32),
  ('editor', 'Marcio', 'Editor dos produtos', 'edita os criativos das remessas do Creative Lab pela TG Edição: plano de takes, prévia, H1 e H2/H3 no Lambda, entrega', '{produzir_criativo,preparar_criativo,organizar_remessa}', 33),
  ('publicador', 'Diego', 'Publicador', 'prepara a subida no Meta (catálogo), confere conta e orçamento; nada sobe sem o ok do Igor', '{}', 34),
  ('gestao', 'Gabi', 'Gestão da fila', 'a fila da máquina 24h: o que está rodando, o que travou e por quê, prioridade e prazos', '{}', 35)
on conflict (chave) do nothing;

-- 2) O retrato da operação que vai junto com cada mensagem -----------------------------------------------------
create or replace function public.time_contexto(p_user uuid) returns jsonb
language plpgsql stable security definer set search_path to 'public' as $$
declare r jsonb := '{}'::jsonb;
begin
  r := r || jsonb_build_object('agora_brasilia', to_char(now() at time zone 'America/Sao_Paulo', 'DD/MM/YYYY HH24:MI'));

  -- o nome de quem está ativo no cargo do time de ofertas (as gerações mudam o nome); os da frota têm nome fixo
  r := r || jsonb_build_object('time', (select coalesce(jsonb_agg(jsonb_build_object('chave', ta.chave,
    'nome', coalesce(m.nome, ta.nome), 'cargo', ta.cargo, 'cuida', ta.cuida, 'tipos', ta.tipos) order by ta.ordem), '[]')
    from time_agentes ta left join ofertas_time_membros m on m.user_id = p_user and m.chave = ta.chave and m.ativo
     and ta.ordem between 10 and 29));

  r := r || jsonb_build_object('maquina', jsonb_build_object(
    'fazendo', (select coalesce(jsonb_agg(jsonb_build_object('id', id, 'tipo', tipo, 'titulo', titulo, 'desde', pego_em)), '[]')
                  from maquina_tarefas where user_id = p_user and estado = 'fazendo'),
    'na_fila', (select coalesce(jsonb_agg(x), '[]') from (select jsonb_build_object('id', id, 'tipo', tipo, 'titulo', titulo,
                  'prioridade', prioridade, 'estado', estado) x from maquina_tarefas
                  where user_id = p_user and estado in ('aguardando', 'pausado') and tipo <> 'chat_time'
                  order by (estado = 'aguardando') desc, prioridade desc, criado_em limit 25) s),
    'ultimas_24h', (select coalesce(jsonb_agg(x), '[]') from (select jsonb_build_object('id', id, 'tipo', tipo, 'titulo', titulo,
                  'estado', estado, 'em', atualizado_em, 'erro', left(erro, 200)) x from maquina_tarefas
                  where user_id = p_user and estado in ('pronto', 'erro') and tipo <> 'chat_time'
                    and atualizado_em > now() - interval '24 hours'
                  order by atualizado_em desc limit 25) s)));

  r := r || jsonb_build_object('creative_lab_edicoes', (select coalesce(jsonb_agg(x), '[]') from (
    select jsonb_build_object('produto', produto, 'anuncio', anuncio, 'etapa', etapa, 'status', status,
           'nota', left(nota, 160), 'em', atualizado_em) x
      from lab_edicoes where user_id = p_user and removido_em is null and atualizado_em > now() - interval '3 days'
     order by atualizado_em desc limit 30) s));

  r := r || jsonb_build_object('produtos', (select coalesce(jsonb_agg(distinct codigo), '[]')
    from lab_produtos where user_id = p_user and removido_em is null and coalesce(codigo, '') <> ''));

  r := r || jsonb_build_object('config_automatica', (select jsonb_build_object(
      'copy_diaria', copy_diaria,
      'mineracao_spy', jsonb_build_object('ligado', mineracao->'ligado', 'por_dia', mineracao->'por_dia',
        'nichos', (select coalesce(jsonb_agg(x->>'nome'), '[]') from jsonb_array_elements(coalesce(mineracao->'nichos', '[]')) x
                    where coalesce((x->>'ativo')::boolean, true))))
    from ofertas_time_config where user_id = p_user));

  r := r || jsonb_build_object('spy_ultimas_48h', (select coalesce(jsonb_agg(x), '[]') from (
    select jsonb_build_object('nicho', coalesce(nicho, '(sem nicho)'), 'achados', count(*),
           'top', (array_agg(coalesce(anunciante, '?') || ' (' || coalesce(ativos, 0) || ' ativos)' order by ativos desc nulls last))[1:3]) x
      from lab_spy_achados where user_id = p_user and removido_em is null and criado_em > now() - interval '48 hours'
     group by coalesce(nicho, '(sem nicho)') order by count(*) desc limit 12) s));

  r := r || jsonb_build_object('esteira_ofertas', (select coalesce(jsonb_agg(jsonb_build_object('id', id, 'nome', nome,
    'nicho', nicho, 'status', status)), '[]') from esteira_ofertas where user_id = p_user and status <> 'descartada'));

  -- números de tráfego e faturamento NÃO vão no pacote da tarefa (dado sensível): o Cleber consulta na hora, pela TG Base.
  r := r || jsonb_build_object('regras_do_dono', (select coalesce(jsonb_agg(x), '[]') from (
    select chave || ': ' || left(texto, 300) x from ofertas_time_eventos
     where user_id = p_user and tipo = 'pedido_do_dono' order by criado_em desc limit 12) s));
  return r;
exception when others then
  return r || jsonb_build_object('erro_contexto', sqlerrm);
end $$;

-- 3) As instruções da tarefa chat_time (editáveis sem deploy) --------------------------------------------------
insert into public.app_config (chave, valor) values ('time_chat_instrucoes', $txt$
Você é o TIME da operação do Igor (infoprodutos, tráfego pago no Meta), conversando com ele no chat lateral do TG.
O time está em CONTEXTO.time (nome, cargo, o que cuida e os tipos de tarefa da máquina que cada um toca). Quem fala
é a pessoa do time, pelo nome, em português do Brasil, curto e direto, como colega de trabalho: nada de "como IA".

COMO RESPONDER
- Leia CONVERSA (as últimas mensagens; a última do Igor é a que você responde) e CONTEXTO (retrato da operação agora).
- ESCOPO: se for "geral", responde quem domina o assunto; se o pedido envolve vários, cada um fala a sua parte, na
  ordem em que o trabalho anda (ex.: Téo minera → Ana escreve → Claudio revisa → Marcio edita). Rafa abre só quando é
  panorama ou distribuição. Se o escopo for a chave de um agente, só ele responde (pode citar o colega).
- Números (gasto, vendas, CPA, ROAS) não vêm no CONTEXTO: consulte na hora pela TG Base; nunca invente. Sem o dado, diga.
- Dado que não está no CONTEXTO: você está na pasta da TG Base e pode consultar o TG pelos scripts dela (mesmo jeito
  das outras tarefas). Consulta rápida, sem Chrome, sem abrir vídeo; o chat precisa responder em 1 a 3 minutos.
- Nada de produzir aqui (não escreva copy longa, não edite, não minere neste passo): para trabalho, ABRA TAREFA.
- Quem é de onde: o time da esteira (Téo a Otto) trabalha nas ofertas de PRODUTO NOVO, pela esteira de Ofertas
  (Agentes > Esteira); produto novo nunca é produzido por fora da esteira (regra do Igor). Os da máquina (Cleber, Ana,
  Claudio, Marcio, Diego, Gabi) cuidam dos produtos que JÁ EXISTEM (Creative Lab), da revisão, da publicação e da fila.
- Tudo roda na máquina 24h: nunca use nem sugira API paga.

QUANDO ABRIR TAREFA (campo "tarefas")
- Pedido de trabalho ("minera emagrecimento", "faz 5 copys do SDA", "edita o AD012", "revisa a remessa") = tarefa na
  máquina, com o tipo de quem faz (CONTEXTO.time[].tipos). Regras do Igor (CLAUDE.md e regras_do_dono) valem: produto
  novo passa pela esteira de Ofertas; criativo de produto existente vira remessa no Creative Lab; copy modelada de
  validados do mesmo nicho; render só no Lambda; take minerado vai para Minerados.
- Atalhos que usam a automação que já funciona (prefira): {"atalho":"copy_diaria","produto":"SDA","qtd":3,
  "instrucoes":"o pedido do Igor"} (a copy diária já encadeia sozinha a revisão do Claudio e a produção do Marcio:
  não ponha "depois" nela) e {"atalho":"minerar_spy"} (próximo nicho da lista; para um nicho específico use tipo
  minerar_spy com instrucoes e pedido {"nicho","termos":[...],"paises":["BR"]}).
- Tarefa comum: {"tipo":"<tipo>","titulo":"<curto>","responsavel":"<chave>","prioridade":100-130,
  "instrucoes":"o que fazer, completo, autossuficiente (a máquina que pegar não vê este chat)", "pedido":{campos extras},
  "depois":[<próxima tarefa da corrente, mesmo formato>]}. "depois" só roda quando esta termina pronta, e recebe o
  resultado dela em pedido.anterior. Use para a corrente: minerar → copy → revisar → produzir.
- Pedido ambíguo ou caro (vários criativos, publicar, gastar crédito pago, Higgsfield): pergunte antes, sem abrir.
- Publicar no Meta, pausar campanha, mexer em orçamento: o Diego prepara e pede o ok explícito do Igor; nunca abre
  tarefa que publique sem o "pode subir" dele na CONVERSA.

AÇÕES NA FILA (campo "acoes", Gabi): {"acao":"priorizar","tarefa_id":"<id>","prioridade":130} |
{"acao":"pausar","tarefa_id":"<id>"} | {"acao":"retomar","tarefa_id":"<id>"}. Só com ids do CONTEXTO.maquina.

RESULTADO (escreva no arquivo RESULTADO, JSON válido):
{"mensagens":[{"autor":"<chave do time>","texto":"..."}], "tarefas":[...], "acoes":[...]}
Pelo menos uma mensagem. Texto sem markdown pesado (pode usar quebras de linha e • para listas).
$txt$)
on conflict (chave) do update set valor = excluded.valor;

-- 4) O Igor manda uma mensagem ------------------------------------------------------------------------------
create or replace function public.chat_time_enviar(p_escopo text, p_texto text, p_anexos jsonb default null)
returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare
  v_user uuid := auth.uid(); v_conv uuid; v_msg uuid; v_tarefa uuid; v_hist jsonb; v_escopo text;
  v_nomes jsonb;
begin
  if v_user is null then raise exception 'sem login'; end if;
  if coalesce(btrim(p_texto), '') = '' then raise exception 'mensagem vazia'; end if;
  v_escopo := case when p_escopo = 'geral' or exists (select 1 from time_agentes where chave = p_escopo) then p_escopo else 'geral' end;

  select id into v_conv from conversas where user_id = v_user and escopo = v_escopo order by created_at limit 1;
  if v_conv is null then
    insert into conversas (user_id, escopo, titulo) values (v_user, v_escopo, null) returning id into v_conv;
  end if;
  insert into conversa_mensagens (conversa_id, papel, autor_chave, texto, anexos)
  values (v_conv, 'user', null, left(p_texto, 8000), p_anexos) returning id into v_msg;
  update conversas set updated_at = now() where id = v_conv;

  select jsonb_object_agg(chave, nome) into v_nomes from time_agentes;
  select coalesce(jsonb_agg(x order by (x->>'em')), '[]') into v_hist from (
    select jsonb_build_object('quem', case when papel = 'user' then 'Igor' else coalesce(v_nomes->>autor_chave, 'Time') end,
           'texto', left(texto, 2500), 'em', created_at) x
      from conversa_mensagens where conversa_id = v_conv order by created_at desc limit 24) s;

  insert into maquina_tarefas (user_id, tipo, titulo, prioridade, pedido)
  values (v_user, 'chat_time', 'Chat: ' || left(regexp_replace(p_texto, '\s+', ' ', 'g'), 70), 200, jsonb_build_object(
    'conversa_id', v_conv, 'mensagem_id', v_msg, 'escopo', v_escopo, 'modelo', 'sonnet',
    'instrucoes', (select valor from app_config where chave = 'time_chat_instrucoes'),
    'conversa', v_hist,
    'rota', p_anexos->>'rota',
    'contexto', time_contexto(v_user)))
  returning id into v_tarefa;

  return jsonb_build_object('ok', true, 'conversa_id', v_conv, 'mensagem_id', v_msg, 'tarefa_id', v_tarefa);
end $$;
revoke all on function public.chat_time_enviar(text, text, jsonb) from public, anon;
grant execute on function public.chat_time_enviar(text, text, jsonb) to authenticated;

-- 5) Abrir uma tarefa pedida pelo time ----------------------------------------------------------------------
create or replace function public.time_abrir_tarefa(p_user uuid, p_conv uuid, t jsonb, p_anterior jsonb default null)
returns uuid language plpgsql security definer set search_path to 'public' as $$
declare
  v_tipo text := coalesce(t->>'tipo', '');
  v_resp text := coalesce(t->>'responsavel', '');
  v_id uuid;
  v_permitidos text[] := array['minerar_spy','mapear_spy','mapear_funil','transcrever_vsl','dissecar_produto','estudo_formato',
    'copy_diaria','gerar_remessa','voz_produto','criar_produto','revisar_copy','revisar_criativo','revisar_previa',
    'produzir_criativo','preparar_criativo','organizar_remessa','minerar_takes','tarefa_rapida'];
  v_marca jsonb := jsonb_build_object('origem_chat', true, 'conversa_id', p_conv);
begin
  if t->>'atalho' = 'copy_diaria' then
    v_id := copy_diaria_criar_tarefa(p_user, upper(coalesce(nullif(t->>'produto', ''), 'SDA')),
      least(greatest(coalesce((t->>'qtd')::int, 3), 1), 10), true, 1,
      jsonb_build_object('pedido_do_igor', t->>'instrucoes'));
    update maquina_tarefas set pedido = pedido || v_marca || jsonb_build_object('responsavel', 'copywriter',
      'depois', coalesce(t->'depois', '[]'),
      'instrucoes', coalesce(pedido->>'instrucoes', '') || case when coalesce(t->>'instrucoes', '') <> ''
        then E'\n\nPEDIDO DO IGOR NO CHAT (vale acima do padrão desta rodada): ' || (t->>'instrucoes') else '' end)
     where id = v_id;
    return v_id;
  elsif t->>'atalho' = 'minerar_spy' then
    v_id := minerar_spy_criar_tarefa(p_user, true);
    if v_id is not null then
      update maquina_tarefas set pedido = pedido || v_marca || jsonb_build_object('responsavel', 'minerador',
        'depois', coalesce(t->'depois', '[]')) where id = v_id;
    end if;
    return v_id;
  end if;

  if not (v_tipo = any (v_permitidos)) then
    raise warning 'time: tipo % não permitido pelo chat', v_tipo;
    return null;
  end if;
  if v_resp = '' then
    select chave into v_resp from time_agentes where v_tipo = any (tipos) limit 1;
  end if;
  insert into maquina_tarefas (user_id, tipo, titulo, prioridade, pedido)
  values (p_user, v_tipo, left(coalesce(nullif(t->>'titulo', ''), v_tipo), 160),
    least(greatest(coalesce((t->>'prioridade')::int, 110), 50), 150),
    coalesce(case when jsonb_typeof(t->'pedido') = 'object' then t->'pedido' end, '{}'::jsonb)
      || v_marca || jsonb_build_object('responsavel', v_resp, 'instrucoes', coalesce(t->>'instrucoes', ''),
         'depois', coalesce(case when jsonb_typeof(t->'depois') = 'array' then t->'depois' end, '[]'))
      || case when p_anterior is not null then jsonb_build_object('anterior', p_anterior) else '{}'::jsonb end)
  returning id into v_id;
  return v_id;
end $$;
revoke all on function public.time_abrir_tarefa(uuid, uuid, jsonb, jsonb) from public, anon, authenticated;

-- 6) A máquina respondeu / uma tarefa do chat terminou ------------------------------------------------------
create or replace function public.time_chat_postar(p_conv uuid, p_autor text, p_texto text, p_diario jsonb default null)
returns void language sql security definer set search_path to 'public' as $$
  insert into conversa_mensagens (conversa_id, papel, autor_chave, texto, diario)
  values (p_conv, 'agente', p_autor, left(p_texto, 8000), p_diario);
  update conversas set updated_at = now() where id = p_conv;
$$;

create or replace function public.time_resumo_resultado(r jsonb) returns text language sql immutable as $$
  select left(coalesce(
    nullif(r->>'resumo', ''), nullif(r->>'mensagem', ''), nullif(r->>'observacao', ''), nullif(r->>'nao_fiz', ''),
    case when jsonb_typeof(r->'notas') = 'array' then 'Notas: ' || (select string_agg(coalesce(n->>'candidato', '?') || ' ' || coalesce(n->>'nota', '?'), ' · ')
      from jsonb_array_elements(r->'notas') n) end,
    case when jsonb_typeof(r->'ads') = 'string' then 'Anúncios: ' || (r->>'ads') end,
    case when r ? 'feito' then case when (r->>'feito')::boolean then 'Feito.' else 'Terminou sem concluir tudo.' end end,
    ''), 600)
$$;

create or replace function public.maquina_tarefa_time_chat() returns trigger
language plpgsql security definer set search_path to 'public' as $$
declare
  v_conv uuid; m jsonb; t jsonb; a jsonb; v_id uuid; v_ids jsonb := '[]'; v_autor text; v_txt text; v_nome text;
begin
  if tg_op <> 'UPDATE' or new.estado is not distinct from old.estado then return new; end if;
  if not (new.estado in ('pronto', 'erro')) then return new; end if;
  v_conv := nullif(new.pedido->>'conversa_id', '')::uuid;
  if v_conv is null then return new; end if;

  begin
    if new.tipo = 'chat_time' then
      if new.estado = 'erro' then
        perform time_chat_postar(v_conv, 'head', 'Não consegui responder agora (a máquina deu erro: ' ||
          left(coalesce(new.erro, '?'), 200) || '). Manda de novo que eu tento.');
        return new;
      end if;
      -- abre as tarefas primeiro, para as mensagens poderem citar o que foi aberto
      for t in select * from jsonb_array_elements(case when jsonb_typeof(new.resultado->'tarefas') = 'array' then new.resultado->'tarefas' else '[]' end) loop
        v_id := time_abrir_tarefa(new.user_id, v_conv, t);
        if v_id is not null then v_ids := v_ids || jsonb_build_object('id', v_id, 'tipo', coalesce(t->>'tipo', t->>'atalho'), 'titulo', t->>'titulo'); end if;
      end loop;
      for a in select * from jsonb_array_elements(case when jsonb_typeof(new.resultado->'acoes') = 'array' then new.resultado->'acoes' else '[]' end) loop
        if a->>'acao' = 'priorizar' then
          update maquina_tarefas set prioridade = least(greatest(coalesce((a->>'prioridade')::int, 130), 1), 190), atualizado_em = now()
           where id = (a->>'tarefa_id')::uuid and user_id = new.user_id and estado in ('aguardando', 'pausado');
        elsif a->>'acao' = 'pausar' then
          update maquina_tarefas set estado = 'pausado', atualizado_em = now()
           where id = (a->>'tarefa_id')::uuid and user_id = new.user_id and estado = 'aguardando';
        elsif a->>'acao' = 'retomar' then
          update maquina_tarefas set estado = 'aguardando', pego_em = null, atualizado_em = now()
           where id = (a->>'tarefa_id')::uuid and user_id = new.user_id and estado = 'pausado';
        end if;
      end loop;
      for m in select * from jsonb_array_elements(case when jsonb_typeof(new.resultado->'mensagens') = 'array' then new.resultado->'mensagens' else '[]' end) loop
        v_autor := case when exists (select 1 from time_agentes where chave = m->>'autor') then m->>'autor' else 'head' end;  -- chave errada cai no Rafa
        if coalesce(btrim(m->>'texto'), '') <> '' then perform time_chat_postar(v_conv, v_autor, m->>'texto'); end if;
      end loop;
      if jsonb_array_length(v_ids) > 0 then
        perform time_chat_postar(v_conv, 'gestao', 'Na fila da máquina: ' ||
          (select string_agg(coalesce(x->>'titulo', x->>'tipo'), ' · ') from jsonb_array_elements(v_ids) x) ||
          '. Aviso aqui quando cada uma terminar.', jsonb_build_array(jsonb_build_object('ferramenta', 'abrir_tarefas', 'entrada', '{}'::jsonb, 'saida', v_ids)));
      elsif not exists (select 1 from jsonb_array_elements(case when jsonb_typeof(new.resultado->'mensagens') = 'array' then new.resultado->'mensagens' else '[]' end)) then
        perform time_chat_postar(v_conv, 'head', 'Recebi, mas a máquina não devolveu resposta. Manda de novo?');
      end if;
      return new;
    end if;

    -- tarefa de trabalho aberta pelo chat: quem fez avisa, e a corrente anda
    v_autor := coalesce(nullif(new.pedido->>'responsavel', ''), (select chave from time_agentes where new.tipo = any (tipos) limit 1), 'gestao');
    if new.estado = 'pronto' then
      v_txt := 'Terminei: ' || new.titulo;
      if time_resumo_resultado(coalesce(new.resultado, '{}')) <> '' then v_txt := v_txt || E'\n' || time_resumo_resultado(new.resultado); end if;
      for t in select * from jsonb_array_elements(case when jsonb_typeof(new.pedido->'depois') = 'array' then new.pedido->'depois' else '[]' end) loop
        v_id := time_abrir_tarefa(new.user_id, v_conv, t,
          jsonb_build_object('tarefa_id', new.id, 'tipo', new.tipo, 'titulo', new.titulo,
                             'resultado', left((new.resultado - '_raiox' - '_uso_claude' - '_uso_externo')::text, 20000)));
        if v_id is not null then
          select nome into v_nome from time_agentes where chave = coalesce(t->>'responsavel', '');
          v_txt := v_txt || E'\n→ ' || coalesce(v_nome, 'o próximo') || ', é com você: ' || coalesce(t->>'titulo', t->>'tipo', t->>'atalho');
        end if;
      end loop;
    else
      v_txt := 'Travei em: ' || new.titulo || E'\n' || left(coalesce(new.erro, 'sem detalhe'), 400) ||
        E'\nA corrente parou aqui. Me diz se refaço ou mudo o pedido.';
    end if;
    perform time_chat_postar(v_conv, v_autor, v_txt);
  exception when others then
    raise warning 'time chat (%): %', new.id, sqlerrm;
  end;
  return new;
end $$;
drop trigger if exists maquina_tarefa_time_chat on public.maquina_tarefas;
create trigger maquina_tarefa_time_chat after update of estado on public.maquina_tarefas
  for each row execute function public.maquina_tarefa_time_chat();
