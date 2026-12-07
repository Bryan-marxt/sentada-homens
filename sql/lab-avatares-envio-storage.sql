-- Editor "Ajustar os takes" (aba Avatar, Igor 07/12): avatar enviado do computador sobe pra creative-lab/avatares-envio/
create policy "creative-lab avatares envio upload" on storage.objects for insert to authenticated
with check (bucket_id = 'creative-lab' and name like 'avatares-envio/%' and exists (select 1 from lab_config c where has_data_access(c.user_id)));
