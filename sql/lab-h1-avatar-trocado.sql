-- Aba Avatar do editor (Igor, 07/12): se o Igor trocou o avatar na prévia, o H1 corta a base inteira desse avatar
do $$
declare d text; velho text := 'Mantenha as escolhas do Igor (avatar e takes aprovados);';
begin
  d := pg_get_functiondef('public.lab_edicao_decisao_maquina'::regproc);
  if strpos(d, 'AVATAR TROCADO NO EDITOR') > 0 then return; end if;
  if strpos(d, velho) = 0 then raise exception 'trecho não achado'; end if;
  d := replace(d, velho, 'AVATAR TROCADO NO EDITOR: se o roteiro tiver o campo "avatar" (aba Avatar), a prévia usou só 20 s dele; corte a base inteira de cada trecho com esse avatar (video_id do banco ou url enviada; producao.py base) no lugar da base antiga, ANTES do DreamFace, e faça o lip sync com ele. ' || velho);
  execute d;
end $$;
