-- Correções do Creative Lab › Edições (Igor, 07/12, SDA AD316/AD317 da R59). Aplicar no Supabase ahliaembcalfrpmauwpk.

-- 1) UM CARD POR ANÚNCIO ("não pode duplicar o card.. tem que aparecer no mesmo e seguir o processo").
-- O programa do editor (pc "Nuvem", chave "<anuncio>|<hooks>|<data>") abria card próprio enquanto a tarefa da máquina
-- (chave "...|maquina-<id>") já tinha card em andamento. Agora o passo dele vai para o card da tarefa e o card extra
-- nasce escondido (a linha existe, para o programa não quebrar). Sem card da máquina ativo, nada muda.
create or replace function public.lab_edicoes_um_card_por_anuncio() returns trigger
language plpgsql security definer set search_path to 'public' as $$
declare v_id uuid;
begin
  if new.chave like '%|maquina-%' or new.anuncio is null or new.removido_em is not null then return new; end if;
  select id into v_id from lab_edicoes
   where user_id = new.user_id and anuncio = new.anuncio and chave like '%|maquina-%'
     and removido_em is null and status in ('fila','editando')
   order by atualizado_em desc limit 1;
  if v_id is null then return new; end if;
  update lab_edicoes set etapa = coalesce(nullif(new.etapa, ''), etapa), atualizado_em = now() where id = v_id;
  new.removido_em := now();
  return new;
exception when others then
  raise warning 'um card por anuncio: %', sqlerrm;
  return new;
end $$;

drop trigger if exists lab_edicoes_um_card_por_anuncio on public.lab_edicoes;
create trigger lab_edicoes_um_card_por_anuncio before insert or update on public.lab_edicoes
for each row execute function public.lab_edicoes_um_card_por_anuncio();

-- duplicado do SDA AD316 que já apareceu
update public.lab_edicoes set removido_em = now()
 where id = '32aeaf8d-01e1-4d4c-a862-375e57ca9aba' and chave = 'SDA AD316|H1|2026-12-07' and removido_em is null;


-- 2) PLANO "FRASE A FRASE" LEGÍVEL NA TELA.
-- A máquina gravou fala/de_s/ate_s/take/legenda/o_que_aparece; a tela lê frase/tempo/na_tela/fonte/texto_na_tela
-- (formato dos planos do DGO). Traduz os itens dos arrays de previa.plano_completo, só preenchendo o que falta.
create or replace function public.lab_plano_item_normaliza(it jsonb) returns jsonb
language plpgsql immutable as $$
declare r jsonb := it; fmt text;
begin
  if jsonb_typeof(it) <> 'object' then return it; end if;
  if not (it ? 'fala' or it ? 'de_s' or it ? 'take' or it ? 'o_que_aparece') then return it; end if;
  if not r ? 'frase' and it ? 'fala' then r := r || jsonb_build_object('frase', it->'fala'); end if;
  if not r ? 'tempo' and it ? 'de_s' then
    fmt := replace(to_char((it->>'de_s')::numeric, 'FM990.00'), '.', ',')
        || case when it ? 'ate_s' then '–' || replace(to_char((it->>'ate_s')::numeric, 'FM990.00'), '.', ',') else '' end || ' s';
    r := r || jsonb_build_object('tempo', fmt);
  end if;
  if not r ? 'na_tela' then
    r := r || jsonb_build_object('na_tela', coalesce(it->'o_que_aparece', it->'o_que', it->'imagem', it->'take'));
  end if;
  if not r ? 'fonte' and it ? 'take' then
    r := r || jsonb_build_object('fonte', it->>'take'
      || case when coalesce(it->>'obs','') <> '' then ' · ' || (it->>'obs') else '' end);
  end if;
  if not r ? 'texto_na_tela' then
    r := r || jsonb_build_object('texto_na_tela',
      coalesce(case when jsonb_typeof(it->'legenda') = 'string' then it->'legenda' end, it->'tela', it->'overlay'));
  end if;
  return jsonb_strip_nulls(r);
exception when others then return it;
end $$;

create or replace function public.lab_edicoes_normaliza_plano() returns trigger
language plpgsql as $$
declare p jsonb; k text; v jsonb;
begin
  p := new.previa->'plano_completo';
  if p is null or jsonb_typeof(p) <> 'object' then return new; end if;
  for k, v in select * from jsonb_each(p) loop
    if jsonb_typeof(v) = 'array' then
      p := jsonb_set(p, array[k], coalesce((select jsonb_agg(public.lab_plano_item_normaliza(x) order by n)
                                            from jsonb_array_elements(v) with ordinality t(x, n)), '[]'::jsonb));
    end if;
  end loop;
  new.previa := jsonb_set(new.previa, '{plano_completo}', p);
  return new;
exception when others then
  raise warning 'normaliza plano: %', sqlerrm;
  return new;
end $$;

drop trigger if exists lab_edicoes_normaliza_plano on public.lab_edicoes;
create trigger lab_edicoes_normaliza_plano before insert or update of previa on public.lab_edicoes
for each row execute function public.lab_edicoes_normaliza_plano();

-- aplica nos cards que já estão lá
update public.lab_edicoes set previa = previa
 where jsonb_typeof(previa->'plano_completo') = 'object' and removido_em is null
   and previa::text ~ '"(fala|de_s)"';
