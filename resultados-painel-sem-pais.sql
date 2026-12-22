-- Igor, 22/12: "no produto do Chronos eu já rodei os ads, mas não tem resultado algum em Creative Lab > Anúncios".
-- resultados_criativos_ia_dados tira o país da 2ª palavra do nome do painel (nullif(..., 'BR')). Painel de uma palavra
-- só (CHN, CDO, MEMO, PDA, DNC, PROSPERIDADE, LowTicket, Candidiase) dava país '' (não nulo) e o prefixo virava "CHR "
-- (com espaço), que não casa com o "CHR" pedido pela tela: os resultados desses painéis nunca apareciam.
-- Correção: país vazio = sem país, e o prefixo sai sem espaço nas pontas. Os casos com país (ES, EN…) não mudam.
create or replace function public._criativo_prefixo(p_ad_name text, p_pais text)
 returns text language sql immutable set search_path to 'public' as $function$
  select btrim(regexp_replace(case when nullif(btrim(p_pais), '') is not null and s.pref !~ ('\m' || btrim(p_pais) || '\M') then s.pref || ' ' || btrim(p_pais)
                             else s.pref end, '\s+', ' ', 'g'))
  from (
    select trim(regexp_replace(regexp_replace(regexp_replace(regexp_replace(
             upper(coalesce(
               (regexp_match(p_ad_name, '^(.*?)\mAD\s?0*[0-9]{1,4}', 'i'))[1],
               (regexp_match(p_ad_name, '^([^0-9]*?)(?:\mR\s?[0-9]{1,3}[\s_-]+)?0*[0-9]{2,4}[\s_-]*H\s?[0-9]', 'i'))[1])),
             '\mBR\M', '', 'g'),
             '\mR\s?[0-9]{1,3}\M', '', 'g'),
             '^\s*(\[[^\]]*\]\s*)+', ''),
             '[\s\-_|:.]+$', '')) pref
  ) s
$function$;
