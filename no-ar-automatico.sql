-- Igor, 22/12: "tem vários ads da SDA em Editados (aprovar) que já rodaram e não atualizaram para No ar" e "tem vários na
-- etapa com erro também, que já foram pro ar". A rotina diária (cron lab-edicoes-no-ar, 9h17) agora:
--  - olha cards em Editados, Aprovados, Erro e os "aprovados esperando PC" (renderizar sem tarefa da máquina);
--  - acha o anúncio na Meta pelo prefixo do nome do card (FLASH, SDA…; sem prefixo, o produto) + o PRIMEIRO número de AD
--    do nome na Meta ("SDA BR R53 AD279 AD060_FASE" = AD279; o segundo é o modelado), zeros à esquerda ignorados;
--  - card em Erro de um anúncio que já tem outro card em No ar é tentativa que sobrou: sai do quadro (removido_em,
--    reversível pelo Desfazer/histórico), em vez de virar um segundo card em No ar.
create or replace function public.lab_edicoes_conferir_no_ar()
 returns integer language plpgsql security definer set search_path to 'public' as $function$
declare v record; n int := 0; m record; prod text; num int;
begin
  for v in select id, anuncio, produto, status, criado_em from lab_edicoes
           where removido_em is null and coalesce(anuncio,'') <> ''
             and (status in ('editado', 'aprovado', 'erro')
                  or (status = 'renderizar' and coalesce(previa->>'tarefa_id', '') = '' and coalesce(previa->>'proxima_tarefa', '') = ''))
           order by criado_em desc loop
    prod := upper(coalesce(substring(v.anuncio from '^\s*([A-Za-z]+)\s+(?:[A-Za-z0-9+]+\s+)*AD'), nullif(trim(v.produto), '')));
    num := substring(upper(v.anuncio) from 'AD0*([0-9]+)')::int;
    continue when prod is null or num is null;
    if v.status = 'erro' and exists (
         select 1 from lab_edicoes o
          where o.removido_em is null and o.status = 'no_ar' and o.id <> v.id
            and substring(upper(o.anuncio) from 'AD0*([0-9]+)')::int = num
            and upper(coalesce(substring(o.anuncio from '^\s*([A-Za-z]+)\s+(?:[A-Za-z0-9+]+\s+)*AD'), nullif(trim(o.produto), ''))) = prod) then
      update lab_edicoes set removido_em = now(), atualizado_em = now(),
        mensagem = left(coalesce(mensagem, '') || ' | Tirado do quadro (automático): o anúncio já está em No ar por outro card.', 1000)
       where id = v.id;
      n := n + 1;
      continue;
    end if;
    select string_agg(distinct ad_name, ' | ') nomes, min(date) primeiro, max(date) ultimo, sum(spend) gasto,
           sum(impressions) impressoes
      into m
      from meta_ads_daily
     where upper(substring(ad_name from '^\s*([A-Za-z]+)')) like prod || '%'
       and substring(upper(ad_name) from 'AD0*([0-9]+)')::int = num
       and date >= (v.criado_em - interval '1 day')::date
       and coalesce(spend, 0) > 0;
    if m.primeiro is not null then
      update lab_edicoes set status = 'no_ar', no_ar_em = m.primeiro::timestamptz, atualizado_em = now(),
        etapa = 'no ar desde ' || to_char(m.primeiro, 'DD/MM'),
        no_ar = jsonb_build_object('anuncios', left(m.nomes, 1000), 'primeiro_dia', m.primeiro, 'ultimo_dia', m.ultimo,
                                   'gasto', round(m.gasto, 2), 'impressoes', m.impressoes, 'por', 'automático (Meta)',
                                   'conferido_em', now(), 'veio_de', v.status)
       where id = v.id;
      n := n + 1;
    end if;
  end loop;
  return n;
end $function$;
