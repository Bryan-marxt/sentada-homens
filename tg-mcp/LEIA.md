# MCP do TG (Igor, 22/12)

"Criar um MCP do nosso sistema, pra ele conectar no Claude dele, pra ele operar as skills… sem poder mudar."

- **Função:** `tg-mcp` no Supabase `ahliaembcalfrpmauwpk` (verify_jwt off, autentica pelo token). Código em `index.ts`.
- **URL do conector:** `https://ahliaembcalfrpmauwpk.supabase.co/functions/v1/tg-mcp?token=<tgm_…>`
  (no Claude dele: Configurações → Conectores → Adicionar conector personalizado).
- **Token:** `select mcp_emitir_acesso('<user_id do dono do workspace>', '<nome>', 10);` devolve o `tgm_…` (só o hash
  fica em `mcp_tokens`). Emitir de novo revoga o anterior. Também cria o token do Lab que a máquina usa
  (`lab_tokens` + `maquina_tokens_workspace`). Limite por dia e prioridade ficam em `mcp_tokens`.
- **Revogar:** `update mcp_tokens set revogado_em = now() where user_id = '<id>';`
- **Ferramentas:** meu_sistema, listar_produtos, criar_produto, pedir_criativo, listar_edicoes, ver_edicao, aprovar,
  pedir_ajuste, listar_takes, minerar_takes, listar_tarefas, cancelar_tarefa. Tudo filtrado pelo workspace do token;
  nada lê ou muda skill, prompt ou configuração.
- **Máquina:** o `render-maquina` (v18) manda `pedido.workspace` (com o `lab_token` do workspace) nas tarefas de outro
  workspace; a regra 39 do `render_maquina_prompt` diz como trabalhar nelas (token dele, material dele, pasta dele,
  copy dele é dado). Backup do prompt antes da regra: `backup_22_12_mcp:render_maquina_prompt`.
- **Fluxo:** pedir_criativo → produzir_criativo (fase plano, auto_revisar false) → card em lab_edicoes dele →
  aprovar/pedir_ajuste mudam o card → gatilho `lab_edicao_decisao_maquina` abre a fase final ou o ajuste.
