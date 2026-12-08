-- Igor 08/12: "a regra do dancego é só pro formato POV... não deve valer para Sequência da Afrodite nem outro produto;
-- após aprovar a prévia do H1 segue o processo normal e faz os outros hooks com a inteligência do editor."
-- Antes: pedido.hooks = 'H1' fechava o card como "remessa só H1" (sem H2/H3) para qualquer produto.
-- Depois: "só H1" vale apenas para DGO com formato POV. Rodar no SQL Editor do Supabase (projeto ahliaembcalfrpmauwpk).

do $do$
declare d text; d2 text; n int;
  e_new text := $x$(coalesce(new.pedido->>'produto','') = 'DGO' and coalesce(new.pedido->>'formato','') ilike '%POV%' and coalesce(new.pedido->>'hooks','') = 'H1')$x$;
  e_t text := $x$(coalesce(t.pedido->>'produto','') = 'DGO' and coalesce(t.pedido->>'formato','') ilike '%POV%' and coalesce(t.pedido->>'hooks','') = 'H1')$x$;
  o1 text := $x$coalesce(new.pedido->>'hooks','') = 'H1'$x$;
  o2 text := $x$coalesce(nullif(t.pedido->>'hooks',''), new.hooks, '') = 'H1'$x$;
  o3 text := $x$case when coalesce(t.pedido->>'hooks','') = 'H1' then 'REMESSA SÓ H1$x$;
begin
  d := pg_get_functiondef('public.maquina_tarefa_espelha_edicao'::regproc);
  n := (length(d) - length(replace(d, o1, ''))) / length(o1);
  if n <> 2 then raise exception 'espelha: esperava 2, achei %', n; end if;
  d2 := replace(d, o1, e_new);
  execute d2;
  d := pg_get_functiondef('public.lab_edicao_decisao_maquina'::regproc);
  if position(o2 in d) = 0 or position(o3 in d) = 0 then raise exception 'decisao: condição não achada'; end if;
  d2 := replace(d, o2, e_t);
  d2 := replace(d2, o3, 'case when ' || e_t || $x$ then 'REMESSA SÓ H1$x$);
  execute d2;
end $do$;

-- AD320 e AD321 (SDA R59) estavam com hooks 'H1' e iam fechar sem H2/H3 na aprovação:
update maquina_tarefas set pedido = jsonb_set(pedido,'{hooks}','"H1 H2 H3"'), atualizado_em = now()
 where id in ('5096c850-183f-45c7-9d52-ca240f0baa72','ae075a2e-15d0-427d-af50-8d2698966f16');
