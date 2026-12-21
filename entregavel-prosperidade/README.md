# Entregável Prosperidad (Ritual Matutino)

Clone do app de membros (original no Lovable), servido como site estático na Vercel.

- Banco e login: Supabase `app-estilo` (gqfwqvufhrvfitsovfqx), tabelas do entregável no schema public.
- Login: função `prosperidade-login`. Só entra quem comprou (tabela `prosperidade_compradores`,
  preenchida pelo repassador Stripe em tuoracionsagrada.online/api/stripe-webhook) e os e-mails de admin
  (`prosperidade_config.admins`).
- `rt.js`: ponte que troca as funções de servidor do Lovable por funções do Supabase
  (`prosp_*`) e fala a Oração da Prosperidade com o nome pela voz do aparelho.
