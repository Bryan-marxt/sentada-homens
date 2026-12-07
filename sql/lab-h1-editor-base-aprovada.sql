-- Aplicado em 07/12 (migration lab_h1_editor_e_base_aprovada_nao_video_final), com aprovação do Igor.
-- Igor 07/12: a prévia do editor é "só uma prévia da prévia" (aprovar avatar e takes). No H1, a TG Edição entra
-- inteira em cima do roteiro aprovado; antes a regra mandava "renderize o MESMO roteiro (não monte de novo)".
-- O caso DGO R3 POV na TV (reaproveitar_previa = true) continua só renderizando.
do $mig$
declare d text;
  v_old text := $o$renderize o MESMO roteiro historico/edicao/' || (new.previa->>'roteiro_arquivo') || ' com o que o editor deixou nele (não monte o roteiro de novo). '$o$;
  v_new text := $n$use como BASE APROVADA o roteiro historico/edicao/' || (new.previa->>'roteiro_arquivo') || ' com o que o Igor escolheu e trocou nele (avatar, takes, música, legenda, ordem). Ele NÃO é o vídeo final: a prévia foi montada rápida, sem lip sync, só para aprovar avatar e takes. Agora a TG Edição entra inteira em cima dele: áudio final (piii só se o briefing pedir), DreamFace/lip sync do avatar, takes finais na melhor versão (trocar take fraco por um melhor com o mesmo sentido, recorte, punch-in, ritmo e efeitos do modelo do Mayk), legenda fixa, conferência quadro a quadro e comparação lado a lado com a referência. Mantenha as escolhas do Igor; o que mudar, diga no resultado. '$n$;
begin
  d := pg_get_functiondef('public.lab_edicao_decisao_maquina'::regproc);
  if position(v_old in d) = 0 then raise exception 'trecho antigo não encontrado'; end if;
  execute replace(d, v_old, v_new);
end $mig$;

-- Segunda parte (migration lab_h1_editor_nivel_do_h1_de_antes), Igor 07/12: "essa prévia tá horrível... não tem
-- transição, não tem efeito... tu vai usar a inteligência de como era antes".
do $mig$
declare d text;
  v_old text := $o$Mantenha as escolhas do Igor; o que mudar, diga no resultado. '$o$;
  v_new text := $n$Mantenha as escolhas do Igor (avatar e takes aprovados); o que mudar, diga no resultado. A PRÉVIA É CRUA DE PROPÓSITO (sem transição, sem efeito, sem acabamento): o H1 tem que sair no nível dos H1 que a máquina entregava ANTES da tela de prévia, editado com toda a inteligência da TG Edição e do modelo do Mayk: transições, film burn/flash na virada, whoosh e SFX, punch-in e zoom, ritmo de cortes da referência, música mixada, legenda fixa. É PROIBIDO entregar o H1 igual à prévia ou só renderizar o roteiro da prévia. '$n$;
begin
  d := pg_get_functiondef('public.lab_edicao_decisao_maquina'::regproc);
  if position(v_old in d) = 0 then raise exception 'trecho não encontrado'; end if;
  execute replace(d, v_old, v_new);
end $mig$;
