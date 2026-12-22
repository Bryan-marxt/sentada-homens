-- Igor, 22/12: "tem vários ads da SDA em Editados (aprovar) que já rodaram e não atualizaram para No ar".
-- A rotina diária (cron lab-edicoes-no-ar) só olhava cards em Aprovados e só achava o anúncio na Meta se o nome
-- COMEÇASSE com o nome do card ("AD279"), mas na Meta é "SDA BR R53 AD279 AD060_FASE". Agora: cards em Editados ou
-- Aprovados; casa pelo produto no começo do nome (SDA, SDABR…) + o PRIMEIRO número de AD do nome (o segundo é o
-- modelado, ex.: AD060), com zeros à esquerda ignorados (SDS AD0119 = SDS AD119).
create or replace function public.lab_edicoes_conferir_no_ar()
 returns integer language plpgsql security definer set search_path to 'public' as $function$
declare v record; n int := 0; m record; prod text; num int;
begin
  for v in select id, anuncio, produto, criado_em from lab_edicoes
           where status in ('editado', 'aprovado') and removido_em is null and coalesce(anuncio,'') <> '' loop
    prod := upper(coalesce(nullif(trim(v.produto), ''), substring(v.anuncio from '^\s*([A-Za-z]+)\s')));
    num := substring(upper(v.anuncio) from 'AD0*([0-9]+)')::int;
    continue when prod is null or num is null;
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
                                   'gasto', round(m.gasto, 2), 'impressoes', m.impressoes, 'por', 'automático (Meta)', 'conferido_em', now())
       where id = v.id;
      n := n + 1;
    end if;
  end loop;
  return n;
end $function$;
