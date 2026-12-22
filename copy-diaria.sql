-- ============================================================================================================
-- CRIATIVOS DIÁRIOS PRONTOS ÀS 8H (Igor 21/12)
-- "o sistema já sabe o que testamos, tem as copys, o que deu bom o que deu ruim… me enviar 3 body por dia da SDA…
--  tem que passar pelas skills, pelos revisores… um trabalho bom de ponta a ponta" / "ta faltando ligar o agente de
--  performance dos dados" / "já pode me entregar os criativos prontos às 8h da manhã".
--
-- Corrente (tudo na fila da máquina 24h, maquina_tarefas; render final na Lambda como sempre):
--   21:07  copy_diaria_agenda()  -> tarefa copy_diaria (Otto lê a performance da Meta + Duda escreve 6 candidatos)
--          pronto               -> tarefa revisar_copy (OUTRA sessão: nota; >= 8 passa; publica a remessa no Creative Lab)
--            < qtd aprovados na rodada 1 -> copy_diaria rodada 2 com o feedback do revisor (uma vez)
--          publicado            -> produzir_criativo fase plano (prévia de todos os hooks), um por anúncio aprovado
--          prévia/avatares prontos -> revisar_previa (OUTRA sessão: folhas quadro a quadro x referência; nota)
--            nota >= 8 -> card do Creative Lab vai para "renderizar" -> o trigger de sempre abre o render final (Lambda)
--            nota <  8 -> "refazer" com os ajustes (no máximo 2 vezes; depois fica em Conferir para o Igor)
--   07:57  copy_diaria_resumo() -> aviso no sino do TG com o que ficou pronto em Editados (e o que travou)
--
-- Liga/desliga por produto: ofertas_time_config.copy_diaria = {"ligado": true, "produtos": [{"codigo":"SDA","qtd":3,"ativo":true}]}
-- ============================================================================================================

alter table public.ofertas_time_config add column if not exists copy_diaria jsonb not null default '{}'::jsonb;

-- os 3 tipos novos na fila da máquina (sem isso o insert falha: maquina_tarefas_tipo_check)
alter table public.maquina_tarefas drop constraint maquina_tarefas_tipo_check;
alter table public.maquina_tarefas add constraint maquina_tarefas_tipo_check check (tipo = any (array[
  'estudo_formato', 'dissecar_produto', 'fila_ia', 'coleta_voz', 'minerar_spy', 'mapear_spy', 'gerar_remessa',
  'produzir_criativo', 'voz_produto', 'criar_produto', 'revisar_criativo', 'organizar_remessa', 'minerar_takes',
  'preparar_criativo', 'mapear_funil', 'transcrever_vsl',
  'copy_diaria', 'revisar_copy', 'revisar_previa']::text[]));

-- ------------------------------------------------------------------------------------------------------------
-- 1) Raio-x de performance (o Otto ligado nos produtos que já existem, não só nos da esteira)
-- ------------------------------------------------------------------------------------------------------------
create or replace function public.copy_diaria_raiox(p_user uuid, p_prod text, p_dias int default 30)
returns jsonb language sql stable security definer set search_path = public as $$
with base as (
  select m.*, upper(substring(m.ad_name from '(?i)AD0*([0-9]{2,4})')) num,
         upper(coalesce(substring(m.ad_name from '(?i)\m(H[0-9]{1,2})\M'), 'H?')) hook
    from meta_ads_daily m
   where m.date > current_date - p_dias
     and m.ad_name ~* ('^\s*' || p_prod || '(\s|_|-)')
     and m.ad_name !~* ('^\s*' || p_prod || '[ _-]+(ES|EN|US|MX)\M')
), por_hook as (
  select 'AD' || lpad(num, 3, '0') ad, hook,
         sum(spend) gasto, sum(purchases) compras, sum(purchase_value) receita, sum(impressions) imp,
         sum(link_clicks) cliques, sum(video_views_3s) v3, sum(video_views_p75) p75, sum(initiate_checkout) ic,
         sum(spend) filter (where date > current_date - 7) gasto_7d, sum(purchases) filter (where date > current_date - 7) compras_7d,
         sum(spend) filter (where date > current_date - 3) gasto_3d,
         min(date) primeiro_dia, max(date) ultimo_dia, count(distinct ad_id) copias
    from base where num is not null group by 1, 2
), por_ad as (
  select ad, sum(gasto) gasto, sum(compras) compras, sum(receita) receita, sum(gasto_7d) gasto_7d, sum(compras_7d) compras_7d,
         sum(gasto_3d) gasto_3d, min(primeiro_dia) primeiro_dia, max(ultimo_dia) ultimo_dia,
         jsonb_agg(jsonb_build_object('hook', hook, 'gasto', round(gasto), 'compras', compras,
           'cpa', round(gasto / nullif(compras, 0), 2), 'roas', round(receita / nullif(gasto, 0), 2),
           'ctr', round(100.0 * cliques / nullif(imp, 0), 2), 'gancho_3s', round(100.0 * v3 / nullif(imp, 0), 1),
           'retencao_p75', round(100.0 * p75 / nullif(v3, 0), 1), 'ic', ic, 'copias_no_ar', copias,
           'gasto_7d', round(coalesce(gasto_7d, 0)), 'compras_7d', coalesce(compras_7d, 0)) order by gasto desc) hooks
    from por_hook group by ad
), copy as (
  select regexp_replace(upper(anuncio), '^.*\m(AD[0-9]+)\M.*$', '\1') ad, jsonb_object_agg(parte, texto) partes
    from lab_copys where user_id = p_user and removido_em is null and produto = p_prod and anuncio ~* '\mAD[0-9]+'
   group by 1
), anun as (
  select distinct on (ad) regexp_replace(upper(anuncio), '^.*\m(AD[0-9]+)\M.*$', '\1') ad, remessa, angulo, formato, status
    from lab_anuncios where user_id = p_user and removido_em is null and produto = p_prod and anuncio ~* '\mAD[0-9]+'
   order by ad, atualizado_em desc
)
select jsonb_build_object(
  'produto', p_prod, 'janela_dias', p_dias, 'gerado_em', now(),
  'leitura_do_nome', 'Nome na Meta "SDA BR AD287 AD050" = AD287 feito a partir do AD050 (o primeiro AD é o anúncio).',
  'total', (select jsonb_build_object('gasto', round(sum(gasto)), 'compras', sum(compras), 'cpa', round(sum(gasto) / nullif(sum(compras), 0), 2),
            'roas', round(sum(receita) / nullif(sum(gasto), 0), 2), 'gasto_7d', round(sum(gasto_7d)), 'compras_7d', sum(compras_7d),
            'anuncios_com_gasto_3d', count(*) filter (where gasto_3d > 0)) from por_ad),
  'anuncios', coalesce((select jsonb_agg(jsonb_build_object(
      'ad', p.ad, 'remessa', a.remessa, 'angulo', a.angulo, 'formato', a.formato,
      'gasto', round(p.gasto), 'compras', p.compras, 'cpa', round(p.gasto / nullif(p.compras, 0), 2),
      'roas', round(p.receita / nullif(p.gasto, 0), 2), 'gasto_7d', round(coalesce(p.gasto_7d, 0)), 'compras_7d', coalesce(p.compras_7d, 0),
      'no_ar_ultimos_3d', coalesce(p.gasto_3d, 0) > 0, 'primeiro_dia', p.primeiro_dia, 'ultimo_dia', p.ultimo_dia,
      'hooks', p.hooks, 'copy', c.partes, 'copy_no_lab', c.partes is not null) order by p.gasto desc)
    from (select * from por_ad where gasto >= 30 order by gasto desc limit 40) p
    left join copy c on c.ad = p.ad left join anun a on a.ad = p.ad), '[]'::jsonb),
  'ja_testados_sem_gasto_relevante', coalesce((select jsonb_agg(jsonb_build_object('ad', a.ad, 'remessa', a.remessa, 'angulo', a.angulo, 'formato', a.formato) order by a.ad desc)
    from anun a where not exists (select 1 from por_ad p where p.ad = a.ad and p.gasto >= 30) and coalesce(a.angulo, '') <> ''), '[]'::jsonb),
  'remessas', coalesce((select jsonb_agg(jsonb_build_object('remessa', remessa, 'data', data, 'ads', ads, 'doc', link_copys) order by ordem desc)
    from lab_remessas where user_id = p_user and removido_em is null and produto = p_prod and coalesce(link_copys, '') <> ''), '[]'::jsonb)
);
$$;

-- ------------------------------------------------------------------------------------------------------------
-- 2) Textos das etapas (mudam aqui, sem mexer na máquina)
-- ------------------------------------------------------------------------------------------------------------
insert into app_config (chave, valor) values ('copy_diaria_instrucoes_redator', $txt$
COPY DIÁRIA AUTOMÁTICA (Igor 21/12: "me entrega os criativos prontos às 8h"). Trabalho de madrugada: ninguém vai responder, decida e vá até o fim. Você faz dois papéis: Otto (performance) e Duda (copy). NÃO publique nada e NÃO crie remessa: devolva os candidatos. Quem aprova é o revisor, outra sessão.

1. PERFORMANCE (Otto; critérios de app_config.performance_prompt): leia PEDIDO.raiox (Meta, últimos 30 dias, por anúncio e hook, com a copy do Creative Lab quando existe). Separe ESCALANDO (gastou nos últimos 3 dias e CPA na média ou melhor), CANSANDO (gastou bem e caiu nos 7 dias), REPROVADOS (gastou 1 CPA médio sem compra ou CPA 2x a média) e SEM VERBA. Diga o padrão que separa vencedor de perdedor: ângulo, gancho (gancho_3s, CTR), formato, estrutura do body, CTA. Pouco dado = diga que é cedo, não invente. resultado.performance = {resumo, escalando[], cansando[], reprovados[], padrao_vencedor, lacunas[]}.

2. COPY LITERAL DOS VENCEDORES: para cada anúncio escalando/cansando com copy_no_lab=false, ache a remessa dele em PEDIDO.raiox.remessas (pelo número no campo ads) e abra o Doc no Chrome: copie H1..Hn, BODY e CTA literais. Nome "SDA BR AD287 AD050" = AD287 feito do AD050: leia os dois. Não achou: registre em resultado.faltou. Nunca invente a copy de um vencedor.

3. INTELIGÊNCIA: siga a TG Copy inteira: voz do público (lab_voz do SDA), base de dissecação da Spy Library do nicho (só infoproduto, validados com dias no ar e cópias ativas), Validados do SDA no Creative Lab. PEDIDO.licoes são regras e reprovações do Igor: valem mais que o seu palpite.

4. ESCREVA PEDIDO.candidatos_qtd anúncios novos. Cada um: angulo (2 a 6 palavras, sem travessão), formato (só o nome, 1 a 4 palavras), avatar, cenario, referencia (qual AD vencedor ou validado/Spy ele modela e o que pegou: gancho, estrutura, CTA), H1, H2, H3, BODY (com "CTA DO MEIO:" se a referência tiver), CTA, edicao (uma linha por frase: o que aparece na tela, preso à fala e ao que a referência faz; gancho visual de 1 a 3 linhas), instrucoes_gerais (só REFERÊNCIA + DURAÇÃO + ATENÇÃO), porque (o número do raio-x que justifica).
   Mistura: metade iterando o que está ESCALANDO (mesma estrutura e mecanismo, ângulo e gancho novos, nunca cópia), o resto ângulos novos da voz do público ou de validados do nicho, e no máximo 1 formato novo que o nicho valida. Ângulo de REPROVADOS ou ja_testados_sem_gasto_relevante só se disser o que muda. Formatos mistos (no máximo 1 animação), coisa real é real, app/produto só no CTA, nada genérico, sem cara de IA (TG Copy).
   Rodada 2 (PEDIDO.feedback_revisor existe): reescreva só os reprovados aplicando cada ponto do revisor e escreva novos até completar; PEDIDO.ja_aprovados não mudam e não contam como seus candidatos.

Devolva resultado = {performance, candidatos: [...], faltou: [...], resumo}.
$txt$) on conflict (chave) do update set valor = excluded.valor, atualizado = now();

insert into app_config (chave, valor) values ('copy_diaria_instrucoes_revisor', $txt$
REVISÃO DA COPY DIÁRIA. Você NÃO escreveu esta copy (outra sessão escreveu). O Igor recebe o criativo pronto às 8h sem ver a copy antes: você é a aprovação dele. Seja duro, como ele seria.

Para cada candidato em PEDIDO.candidatos (e PEDIDO.ja_aprovados, se houver): abra a referência que ele diz modelar (copy literal do vencedor em PEDIDO.raiox.anuncios[].copy ou no Doc da remessa em PEDIDO.raiox.remessas; validado/Spy no Creative Lab) e compare lado a lado. Nota de 0 a 10:
- gancho: para o dedo em 3 s, do mesmo nicho, diferente dos que já rodaram (peso alto);
- body: estrutura que vende (a do vencedor), ângulo novo, mecanismo e promessa coerentes com o funil da SDA, palavras do público;
- CTA e CTA do meio no padrão do vencedor;
- nada genérico, sem cara de IA, regras do Igor (PEDIDO.licoes);
- dá para produzir: formato e edição com coisa real, app só no CTA.
Abaixo de 8 reprova, com o que mudar em frases concretas.

Escolha os PEDIDO.qtd melhores com nota 8 ou mais, de ângulos diferentes.
- Aprovou PEDIDO.qtd, ou PEDIDO.rodada = 2 com pelo menos 1 aprovado: PUBLIQUE pelo processo oficial da TG Copy (enviar_documento.py): Google Doc da remessa no TEMPLATE BRIEFING ANÚNCIOS (ângulo, formato, avatar, cenário, instruções gerais e copy; edições em Arial 11, sem negrito, fundo amarelo, centralizado, linha em branco antes e depois) + linhas em Criativos IA / Remessas IA do SDA no Creative Lab. Remessa nova (a próxima depois de PEDIDO.ultima_remessa) e ADs novos (os próximos depois do maior AD do SDA no Creative Lab; confira antes, sem repetir número). Na remessa: "Copy diária <dd/mm> (revisor)".
  Devolva resultado = {publicado: true, remessa, doc_remessa, aprovados: [{anuncio: "SDA ADnnn", angulo, formato, avatar, avatar_ia (true se a pessoa que fala/aparece é gerada por IA: começa pela fase de avatares, regra 34), cenario, referencia, instrucoes_gerais, hooks: "H1 H2 H3", nota}], notas: [{candidato, nota, motivo}], nao_passou: [...], resumo}.
- Aprovou menos que PEDIDO.qtd na rodada 1: NÃO publique. Devolva {publicado: false, refazer: true, ja_aprovados: [candidatos com 8+ completos, como vieram], feedback: [{candidato, nota, o_que_mudar}], resumo}.
- Nenhum aprovado na rodada 2: {publicado: false, refazer: false, feedback, resumo}.
$txt$) on conflict (chave) do update set valor = excluded.valor, atualizado = now();

insert into app_config (chave, valor) values ('copy_diaria_instrucoes_revisor_previa', $txt$
REVISÃO DA PRÉVIA (modo automático, Igor 21/12). Você NÃO editou este criativo. Quem aprova a prévia no lugar do Igor é você; abaixo de 8 não passa.
Card PEDIDO.lab_chave, tarefa de produção PEDIDO.tarefa_id (resultado dela em PEDIDO.resultado_producao), fase PEDIDO.fase.

- Fase "avatares": veja as imagens (PEDIDO.resultado_producao.avatares). Escolha a melhor opção de cada avatar (bate com o avatar do briefing, rosto natural, sem texto na imagem, 9:16). Devolva {decisao: "renderizar", nota, escolha: "avatar X: opção N; …"}. Nenhuma serve: {decisao: "refazer", nota, ajustes: ["…"]}.
- Fase "plano" (prévia de todos os hooks): gere as folhas de quadros da prévia a partir do roteiro do editor (npx remotion still / folhas 4x4, 2 quadros por segundo, de cada hook) e confira quadro a quadro contra a copy literal (Doc PEDIDO.doc_remessa) e a referência que o anúncio modela (folha lado a lado): o take bate com a fala, quem fala é quem está na tela, coisa real é real, legenda em posição fixa e sem texto de IA, app/produto só no CTA (~3 s), gancho visual e ritmo como a referência, nada de rótulo ("H1", "CTA DO MEIO") no áudio. Nota de 0 a 10. 8 ou mais: {decisao: "renderizar", nota, resumo}. Abaixo de 8: {decisao: "refazer", nota, ajustes: ["00:03 troque o take X por Y porque…", …]} com pedidos concretos e o tempo.
Suba as folhas (acao subir) e ponha as URLs em resultado.folhas. Não mexa no card nem no roteiro: só devolva a decisão.
$txt$) on conflict (chave) do update set valor = excluded.valor, atualizado = now();

-- ------------------------------------------------------------------------------------------------------------
-- 3) Abre a tarefa do dia (uma por produto por dia)
-- ------------------------------------------------------------------------------------------------------------
create or replace function public.copy_diaria_criar_tarefa(p_user uuid, p_prod text, p_qtd int default 3, p_forcar boolean default false,
                                                          p_rodada int default 1, p_extra jsonb default '{}'::jsonb)
returns uuid language plpgsql security definer set search_path = public as $$
declare tid uuid; v_licoes jsonb; v_ult_rem text; v_pasta text; v_dia text := to_char(now() at time zone 'America/Sao_Paulo', 'DD/MM');
begin
  if p_rodada = 1 and not p_forcar then
    select id into tid from maquina_tarefas
     where user_id = p_user and tipo = 'copy_diaria' and pedido->>'produto' = p_prod and estado <> 'cancelado'
       and criado_em > now() - interval '20 hours' limit 1;
    if tid is not null then return tid; end if;
  end if;

  select coalesce(jsonb_agg(t), '[]'::jsonb) into v_licoes from (
    (select 'Regra do Igor (' || chave || '): ' || texto t from ofertas_time_eventos
      where user_id = p_user and chave in ('copy', 'criativos', 'estrategia') and tipo in ('pedido_do_dono', 'licao')
      order by criado_em desc limit 20)
    union all
    (select 'Igor reprovou/ajustou ' || coalesce(anuncio, '') || ': ' || nota t from lab_edicoes
      where user_id = p_user and produto = p_prod and removido_em is null and coalesce(btrim(nota), '') <> ''
        and coalesce(decidido_por, '') not ilike 'Revisor%'
      order by atualizado_em desc limit 15)) x;

  select remessa into v_ult_rem from lab_remessas where user_id = p_user and produto = p_prod and removido_em is null
     and remessa ~ '^R[0-9]+$' order by substring(remessa from 2)::int desc limit 1;
  select pasta_drive into v_pasta from lab_produtos where user_id = p_user and codigo = p_prod and removido_em is null limit 1;

  insert into maquina_tarefas (user_id, tipo, titulo, prioridade, pedido)
  values (p_user, 'copy_diaria',
    p_prod || ' copy diária ' || v_dia || case when p_rodada > 1 then ' (rodada ' || p_rodada || ', com o feedback do revisor)' else ': performance + ' || (p_qtd * 2) || ' candidatos' end,
    118,
    jsonb_build_object(
      'produto', p_prod, 'qtd', p_qtd, 'candidatos_qtd', p_qtd * 2, 'rodada', p_rodada, 'dia', v_dia,
      'ultima_remessa', v_ult_rem, 'pasta_drive', v_pasta,
      'raiox', copy_diaria_raiox(p_user, p_prod, 30),
      'licoes', v_licoes,
      'instrucoes', (select valor from app_config where chave = 'copy_diaria_instrucoes_redator')) || p_extra)
  returning id into tid;
  return tid;
end $$;

create or replace function public.copy_diaria_agenda()
returns integer language plpgsql security definer set search_path = public as $$
declare r record; p jsonb; n int := 0;
begin
  for r in select user_id, copy_diaria from ofertas_time_config where coalesce((copy_diaria->>'ligado')::boolean, false) loop
    for p in select * from jsonb_array_elements(coalesce(r.copy_diaria->'produtos', '[]'::jsonb)) loop
      if coalesce((p->>'ativo')::boolean, true) and coalesce(p->>'codigo', '') <> '' then
        begin
          perform copy_diaria_criar_tarefa(r.user_id, p->>'codigo', least(greatest(coalesce((p->>'qtd')::int, 3), 1), 6));
          n := n + 1;
        exception when others then raise warning 'copy_diaria %: %', p->>'codigo', sqlerrm;
        end;
      end if;
    end loop;
  end loop;
  return n;
end $$;

-- ------------------------------------------------------------------------------------------------------------
-- 4) A corrente: cada etapa pronta abre a próxima
-- ------------------------------------------------------------------------------------------------------------
create or replace function public.copy_diaria_encadear()
returns trigger language plpgsql security definer set search_path = public as $$
declare a jsonb; v_lab record; v_refeitas int; v_dec text; v_nota text; v_fase text; v_n int := 0;
begin
  if new.estado <> 'pronto' or old.estado = 'pronto' then return new; end if;

  -- redator pronto -> revisor (outra sessão)
  if new.tipo = 'copy_diaria' then
    insert into maquina_tarefas (user_id, tipo, titulo, prioridade, pedido)
    values (new.user_id, 'revisar_copy', (new.pedido->>'produto') || ' copy diária ' || (new.pedido->>'dia') || ': revisão (rodada ' || coalesce(new.pedido->>'rodada', '1') || ')', 119,
      jsonb_build_object('produto', new.pedido->>'produto', 'qtd', new.pedido->'qtd', 'rodada', coalesce((new.pedido->>'rodada')::int, 1),
        'dia', new.pedido->>'dia', 'ultima_remessa', new.pedido->>'ultima_remessa', 'pasta_drive', new.pedido->>'pasta_drive',
        'copy_diaria_id', coalesce(new.pedido->>'copy_diaria_id', new.id::text), 'redator_tarefa', new.id,
        'candidatos', coalesce(new.resultado->'candidatos', '[]'::jsonb), 'ja_aprovados', coalesce(new.pedido->'ja_aprovados', '[]'::jsonb),
        'performance', new.resultado->'performance', 'raiox', new.pedido->'raiox', 'licoes', new.pedido->'licoes',
        'instrucoes', (select valor from app_config where chave = 'copy_diaria_instrucoes_revisor')));
    -- a análise do Otto fica no histórico do time (ele compara com a anterior amanhã)
    if new.resultado ? 'performance' then
      insert into ofertas_time_eventos (user_id, chave, tipo, texto, dados)
      values (new.user_id, 'performance', 'analise_performance', left(coalesce(new.resultado->'performance'->>'resumo', ''), 2000),
              jsonb_build_object('produto', new.pedido->>'produto', 'tarefa', new.id, 'analise', new.resultado->'performance'));
    end if;
    return new;
  end if;

  -- revisor pronto -> rodada 2 ou produção
  if new.tipo = 'revisar_copy' then
    if coalesce((new.resultado->>'publicado')::boolean, false) then
      for a in select * from jsonb_array_elements(coalesce(new.resultado->'aprovados', '[]'::jsonb)) loop
        continue when coalesce(a->>'anuncio', '') = '';
        insert into maquina_tarefas (user_id, tipo, titulo, prioridade, pedido)
        values (new.user_id, 'produzir_criativo', (a->>'anuncio') || ' V1 ' || (new.pedido->>'dia') || ': prévia (copy diária, modo automático)', 116,
          jsonb_build_object('fase', case when coalesce((a->>'avatar_ia')::boolean, false) then 'avatares' else 'plano' end, 'hooks', coalesce(nullif(a->>'hooks', ''), 'H1 H2 H3'), 'versao', 'V1 ' || (new.pedido->>'dia'),
            'anuncio', a->>'anuncio', 'produto', new.pedido->>'produto', 'remessa', new.resultado->>'remessa', 'formato', a->>'formato',
            'referencia', a->>'referencia', 'doc_remessa', new.resultado->>'doc_remessa', 'pasta_drive', new.pedido->>'pasta_drive',
            'auto_revisar', true, 'origem', 'copy_diaria', 'copy_diaria_id', new.pedido->>'copy_diaria_id',
            'pedido_por', 'copy diária automática (Igor 21/12: "me entrega os criativos prontos às 8h")',
            'instrucoes', 'PRÉVIA (fase plano). ' || (new.pedido->>'produto') || ' ' || coalesce(new.resultado->>'remessa', '') || ', copy diária aprovada pelo revisor (nota ' || coalesce(a->>'nota', '?') || '). '
              || 'Copy LITERAL do Doc da remessa (PEDIDO.doc_remessa) e do Creative Lab (lab_copys ' || (a->>'anuncio') || '): todos os hooks, BODY (com CTA DO MEIO se houver) e CTA. '
              || 'Formato: ' || coalesce(a->>'formato', '') || '. Avatar: ' || coalesce(a->>'avatar', '') || '. Cenário: ' || coalesce(a->>'cenario', '') || '. '
              || 'REFERÊNCIA: ' || coalesce(a->>'referencia', '') || '. ' || coalesce(a->>'instrucoes_gerais', '') || ' '
              || 'Coisa real é real (inserts da coluna EDIÇÃO filmados ou minerados); legenda fixa; app/produto só no CTA. Plano de takes antes (TG Edição), minerar o que faltar (vai para Minerados), '
              || 'prévia completa de todos os hooks no editor do Creative Lab (projeto.py previa-maquina, fase plano). '
              || 'MODO AUTOMÁTICO: quem aprova a prévia (e os avatares, se houver) é o revisor automático, outra sessão; não pare para perguntar, decida pela skill e registre o que faltou em resultado.faltando.'));
        v_n := v_n + 1;
      end loop;
    elsif coalesce((new.resultado->>'refazer')::boolean, false) and coalesce((new.pedido->>'rodada')::int, 1) < 2 then
      perform copy_diaria_criar_tarefa(new.user_id, new.pedido->>'produto', coalesce((new.pedido->>'qtd')::int, 3), true, 2,
        jsonb_build_object('feedback_revisor', new.resultado->'feedback', 'ja_aprovados', coalesce(new.resultado->'ja_aprovados', '[]'::jsonb),
                           'copy_diaria_id', new.pedido->>'copy_diaria_id', 'performance_anterior', new.pedido->'performance'));
    end if;
    return new;
  end if;

  -- prévia ou avatares prontos no modo automático -> revisor da prévia
  if new.tipo = 'produzir_criativo' and coalesce(new.pedido->>'auto_revisar', '') = 'true'
     and coalesce(new.pedido->>'fase', '') in ('plano', 'avatares', 'ajuste', 'previa', 'prévia', 'refazer')
     and (jsonb_typeof(new.resultado->'previa_editor') = 'object' or jsonb_typeof(new.resultado->'videos') = 'array'
          or jsonb_typeof(new.resultado->'avatares') = 'array') then
    insert into maquina_tarefas (user_id, tipo, titulo, prioridade, pedido)
    values (new.user_id, 'revisar_previa', coalesce(new.pedido->>'anuncio', '?') || ': revisão automática da ' || case when new.pedido->>'fase' = 'avatares' then 'escolha de avatares' else 'prévia' end, 119,
      jsonb_build_object('tarefa_id', new.id, 'lab_chave', new.pedido->>'lab_chave', 'fase', case when new.pedido->>'fase' = 'avatares' then 'avatares' else 'plano' end,
        'anuncio', new.pedido->>'anuncio', 'produto', new.pedido->>'produto', 'doc_remessa', new.pedido->>'doc_remessa', 'referencia', new.pedido->>'referencia',
        'formato', new.pedido->>'formato', 'resultado_producao', new.resultado, 'origem', 'copy_diaria', 'copy_diaria_id', new.pedido->>'copy_diaria_id',
        'instrucoes', (select valor from app_config where chave = 'copy_diaria_instrucoes_revisor_previa')));
    return new;
  end if;

  -- revisor da prévia pronto -> decide o card (o trigger lab_edicao_decisao_maquina abre o render final ou o ajuste)
  if new.tipo = 'revisar_previa' then
    select * into v_lab from lab_edicoes
     where user_id = new.user_id and removido_em is null and previa->>'tarefa_id' = new.pedido->>'tarefa_id'
     order by atualizado_em desc limit 1;
    if not found or v_lab.status <> 'conferir' then return new; end if;   -- o Igor já mexeu, ou é coisa velha
    v_dec := lower(coalesce(new.resultado->>'decisao', ''));
    v_nota := coalesce(new.resultado->>'nota', '?');
    if v_dec = 'refazer' then
      -- conta as reprovações DESTE card (V1 e V2 do mesmo anúncio têm cards separados; corrigido 22/12)
      select count(*) into v_refeitas from maquina_tarefas r
       where r.user_id = new.user_id and r.tipo = 'revisar_previa' and r.estado = 'pronto' and r.id <> new.id
         and r.resultado->>'decisao' = 'refazer'
         and exists (select 1 from maquina_tarefas p where p.id::text = r.pedido->>'tarefa_id'
                       and (p.pedido->>'lab_chave' = v_lab.chave or v_lab.chave like '%maquina-' || p.id::text));
      if v_refeitas >= 2 then   -- reprovou 3 vezes: para e chama o Igor
        update lab_edicoes set mensagem = 'Revisor automático reprovou 3 vezes (nota ' || v_nota || '): precisa do Igor. ' || left(coalesce(new.resultado->>'resumo', ''), 400), atualizado_em = now() where id = v_lab.id;
        return new;
      end if;
    elsif v_dec <> 'renderizar' then
      return new;
    end if;
    update lab_edicoes set
      status = v_dec,
      decidido_por = 'Revisor automático (nota ' || v_nota || ')',
      decidido_em = now(),
      nota = left(coalesce(new.resultado->>'escolha', '') || case when v_dec = 'refazer' then
               coalesce((select string_agg(x, E'\n') from jsonb_array_elements_text(case when jsonb_typeof(new.resultado->'ajustes') = 'array' then new.resultado->'ajustes' else '[]'::jsonb end) x), '') else '' end, 4000),
      atualizado_em = now()
     where id = v_lab.id;
    return new;
  end if;
  return new;
exception when others then
  raise warning 'copy_diaria_encadear (%): %', new.id, sqlerrm;
  return new;
end $$;

drop trigger if exists zz_copy_diaria_encadear on public.maquina_tarefas;
create trigger zz_copy_diaria_encadear after update of estado on public.maquina_tarefas
  for each row when (new.estado = 'pronto' and old.estado is distinct from 'pronto')
  execute function public.copy_diaria_encadear();

-- ------------------------------------------------------------------------------------------------------------
-- 5) Resumo das 8h no sino do TG
-- ------------------------------------------------------------------------------------------------------------
create or replace function public.copy_diaria_resumo()
returns integer language plpgsql security definer set search_path = public as $$
declare r record; v_txt text; v_id uuid; n int := 0;
begin
  for r in select distinct user_id, pedido->>'produto' produto from maquina_tarefas
            where tipo = 'copy_diaria' and criado_em > now() - interval '14 hours' loop
    select string_agg(coalesce(e.anuncio, '?') || ': ' || coalesce(e.etapa, e.status), E'\n' order by e.anuncio), min(e.id::text)::uuid
      into v_txt, v_id
      from lab_edicoes e
      join maquina_tarefas t on t.id::text = e.previa->>'tarefa_id' or e.chave like '%maquina-' || t.id::text
     where t.user_id = r.user_id and t.tipo = 'produzir_criativo' and t.pedido->>'origem' = 'copy_diaria'
       and t.criado_em > now() - interval '14 hours' and e.removido_em is null;
    if v_txt is null then
      v_txt := 'A copy diária de hoje não chegou na produção. Veja a fila da máquina (copy_diaria / revisar_copy).';
    end if;
    if v_id is null then
      select id into v_id from maquina_tarefas where user_id = r.user_id and tipo = 'copy_diaria' and pedido->>'produto' = r.produto
       order by criado_em desc limit 1;
    end if;
    begin
      insert into task_notifications (user_id, recipient_member_id, recipient_profile_id, task_id, task_title, type, message, actor_name)
      values (r.user_id, 'dono', r.user_id, v_id, r.produto || ' · criativos do dia', 'lab_aprovar',
              v_txt || E'\nAbra Creative Lab › Edições (Editados = prontos no Drive).', 'Máquina 24h');
      n := n + 1;
    exception when others then raise warning 'resumo copy diária: %', sqlerrm;
    end;
  end loop;
  return n;
end $$;

-- ------------------------------------------------------------------------------------------------------------
-- 6) Relógio e liga a SDA (Igor 21/12: só SDA, prontos às 8h)
-- ------------------------------------------------------------------------------------------------------------
select cron.unschedule(jobid) from cron.job where jobname in ('copy-diaria-noite', 'copy-diaria-resumo-8h');
select cron.schedule('copy-diaria-noite', '7 0 * * *', 'select public.copy_diaria_agenda()');      -- 21:07 de Brasília
select cron.schedule('copy-diaria-resumo-8h', '57 10 * * *', 'select public.copy_diaria_resumo()'); -- 07:57 de Brasília

update ofertas_time_config set copy_diaria = '{"ligado": true, "produtos": [{"codigo": "SDA", "qtd": 3, "ativo": true}]}'::jsonb
 where user_id = '26e09d73-5c69-4cc9-84bf-2af95633f073';
