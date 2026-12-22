-- Igor, 22/12: "cadê o produto do Chronos? sumiu do Creative Lab… já tiramos da planilha". O espelho da planilha
-- (edge creative-lab, aba PRODUTOS) marcava removido_em em todo produto que saía da planilha. Produto agora só sai do
-- Creative Lab de propósito: com `set local lab.remover_produto = 'sim'` na mesma transação.
create or replace function public.lab_produto_nao_some_pela_planilha() returns trigger
language plpgsql set search_path = public as $$
begin
  if new.removido_em is not null and old.removido_em is null
     and coalesce(current_setting('lab.remover_produto', true), '') <> 'sim' then
    new.removido_em := null;
  end if;
  return new;
end $$;
drop trigger if exists lab_produto_nao_some_pela_planilha on public.lab_produtos;
create trigger lab_produto_nao_some_pela_planilha before update of removido_em on public.lab_produtos
  for each row execute function public.lab_produto_nao_some_pela_planilha();
update public.lab_produtos set removido_em = null, atualizado_em = now()
 where user_id = '26e09d73-5c69-4cc9-84bf-2af95633f073' and codigo = 'CHR' and removido_em is not null;
