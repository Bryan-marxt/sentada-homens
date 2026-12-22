-- Igor, 22/12: os AD001, AD002 e AD003 que rodaram em 21/12 no painel CHN, sem "CHR" no nome, são do Chronos ("se é a
-- mesma nomenclatura, são os mesmos ads"). Anúncio sem produto no nome herda o produto padrão do painel.
create table if not exists public.lab_painel_prefixo (
  dashboard_id uuid primary key references public.realtime_dashboards(id) on delete cascade,
  prefixo text not null,
  criado_em timestamptz not null default now()
);
alter table public.lab_painel_prefixo enable row level security;
insert into public.lab_painel_prefixo (dashboard_id, prefixo)
select id, 'CHR' from public.realtime_dashboards where name = 'CHN'
on conflict (dashboard_id) do update set prefixo = excluded.prefixo;

-- resultados_criativos_ia_dados: _res_dash ganha "padrao" e os 3 cálculos de prefixo usam
-- coalesce(nullif(_criativo_prefixo(nome, pais), ''), padrao). Feito por replace no texto da função, conferindo cada
-- trecho (precisa existir exatamente o número de vezes esperado).
do $$
declare d text := pg_get_functiondef('public.resultados_criativos_ia_dados'::regproc); n int;
  procura text[] := array[
    'pais text) on commit drop',
    'nullif(upper(split_part(d.name, '' '', 2)), ''BR'')',
    '_criativo_prefixo(c.ad_name, ds.pais)',
    '_criativo_prefixo(a->>''ad_name'', ds.pais)'];
  troca text[] := array[
    'pais text, padrao text) on commit drop',
    'nullif(upper(split_part(d.name, '' '', 2)), ''BR''), (select pp.prefixo from public.lab_painel_prefixo pp where pp.dashboard_id = d.id)',
    'coalesce(nullif(_criativo_prefixo(c.ad_name, ds.pais), ''''), ds.padrao)',
    'coalesce(nullif(_criativo_prefixo(a->>''ad_name'', ds.pais), ''''), ds.padrao)'];
  esperado int[] := array[1, 1, 2, 1];
begin
  for i in 1..4 loop
    n := (length(d) - length(replace(d, procura[i], ''))) / length(procura[i]);
    if n <> esperado[i] then raise exception 'trecho % apareceu % vezes (esperado %)', i, n, esperado[i]; end if;
    d := replace(d, procura[i], troca[i]);
  end loop;
  insert into public.app_config (chave, valor)
  values ('backup_22_12_painel_prefixo:resultados_criativos_ia_dados', pg_get_functiondef('public.resultados_criativos_ia_dados'::regproc))
  on conflict (chave) do update set valor = excluded.valor;
  execute d;
end $$;
