-- Igor, 22/12 (Chronos): "não sei o que rolou que sumiu os dados do Chronos… isso não pode rolar de novo".
-- Causa: a lista de anúncios (lab_anuncios) só existia no Lab se estivesse na planilha. O Chronos nunca entrou na
-- planilha "Detalhamento Anúncios" e o Lab ficou sem os anúncios dele (33 de outros produtos estavam iguais).
-- Agora: card de edição em Editados/Aprovados/No ar cria a linha do anúncio no Lab (aba própria "Creative Lab (<COD>)",
-- que o espelho da planilha não toca). Quando a planilha trouxer o mesmo anúncio, a linha automática sai (a da
-- planilha vale), para não duplicar.

create or replace function public.lab_anuncio_da_edicao_inserir(p_user uuid, p_produto text, p_anuncio text, p_status text, p_criado timestamptz)
returns boolean language plpgsql security definer set search_path = public as $$
declare v_status text; v_num int; v_data text;
begin
  if p_produto is null or coalesce(btrim(p_anuncio), '') = ''
     or p_anuncio !~* '^[A-Z][A-Z0-9-]*( [A-Z]{2})?\s+AD\s?0*[0-9]{1,4}$' then return false; end if;
  if exists (select 1 from lab_anuncios a where a.user_id = p_user and a.removido_em is null
               and upper(btrim(a.anuncio)) = upper(btrim(p_anuncio))) then return false; end if;
  v_status := case p_status when 'no_ar' then 'No ar' when 'aprovado' then 'Aprovado' when 'editado' then 'Editado' end;
  if v_status is null then return false; end if;
  v_num := substring(upper(p_anuncio) from 'AD\s?0*([0-9]{1,4})')::int;
  v_data := to_char(p_criado at time zone 'America/Sao_Paulo', 'DD/MM/YYYY');
  insert into lab_anuncios (user_id, chave, aba, produto, anuncio, numero, data, tipo, status, campos, celulas, ordem)
  values (p_user, 'anuncio:' || btrim(p_anuncio) || ':lab', 'Creative Lab (' || p_produto || ')', p_produto, btrim(p_anuncio),
          v_num, v_data, 'Novos Anuncios', v_status,
          jsonb_build_object('ANÚNCIO', btrim(p_anuncio), 'PRODUTO', p_produto, 'DATA', v_data, 'TIPO', 'Novos Anuncios',
                             'STATUS', v_status, 'OBS', 'Criado automaticamente a partir da edição (não estava na planilha)'),
          '{}'::jsonb, 9000 + v_num)
  on conflict do nothing;
  return true;
end $$;

create or replace function public.lab_edicao_cria_anuncio() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.removido_em is null and new.status in ('editado', 'aprovado', 'no_ar') then
    begin
      perform public.lab_anuncio_da_edicao_inserir(new.user_id, new.produto, new.anuncio, new.status, coalesce(new.criado_em, now()));
    exception when others then raise warning 'anúncio da edição %: %', new.anuncio, sqlerrm;
    end;
  end if;
  return new;
end $$;
drop trigger if exists lab_edicao_cria_anuncio on public.lab_edicoes;
create trigger lab_edicao_cria_anuncio after insert or update of status, removido_em on public.lab_edicoes
  for each row execute function public.lab_edicao_cria_anuncio();

-- a planilha trouxe o anúncio: a linha automática sai (a da planilha vale)
create or replace function public.lab_anuncio_planilha_substitui_automatico() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.removido_em is null and coalesce(new.aba, '') not like 'Creative Lab (%' then
    update lab_anuncios set removido_em = now(), atualizado_em = now()
     where user_id = new.user_id and removido_em is null and aba like 'Creative Lab (%'
       and upper(btrim(anuncio)) = upper(btrim(new.anuncio)) and id <> new.id;
  end if;
  return new;
end $$;
drop trigger if exists lab_anuncio_planilha_substitui_automatico on public.lab_anuncios;
create trigger lab_anuncio_planilha_substitui_automatico after insert or update of removido_em on public.lab_anuncios
  for each row execute function public.lab_anuncio_planilha_substitui_automatico();

-- os que já faltam hoje (33 em 22/12: CTQ, CDO EN, CAT, NEF)
select count(*) filter (where public.lab_anuncio_da_edicao_inserir(e.user_id, e.produto, e.anuncio, e.status, e.criado_em)) criados
from (select distinct on (upper(btrim(anuncio))) user_id, produto, anuncio, status, criado_em
        from lab_edicoes
       where removido_em is null and status in ('editado','aprovado','no_ar') and produto is not null
       order by upper(btrim(anuncio)), criado_em desc) e;
