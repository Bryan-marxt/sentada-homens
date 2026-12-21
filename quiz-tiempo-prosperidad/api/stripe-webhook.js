// Repassador Stripe -> TG Tracker.
// Recebe o webhook do Stripe, confere a assinatura e encaminha ao TG Tracker
// SOMENTE as vendas pagas dos 4 links desta oferta, com UTMs e nome do produto.
// Segredos em variáveis de ambiente da Vercel: STRIPE_WEBHOOK_SECRET e TG_WEBHOOK_URL.
const crypto = require('crypto');

const LINKS = {
  plink_1UoBLaDgzml0WK15kBEkaWvn: { valor: 7, nome: 'Guion Divino US$7' },
  plink_1UoBLbDgzml0WK15CqpItVTC: { valor: 17, nome: 'Guion Divino US$17' },
  plink_1UoBLcDgzml0WK15ryd4E3CT: { valor: 27, nome: 'Guion Divino US$27' },
  plink_1UoBLcDgzml0WK15PnXxWLtM: { valor: 47, nome: 'Guion Divino US$47' },
};
const ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdxZndxdnVmaHJ2Zml0c292ZnF4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQ3MDkyMzcsImV4cCI6MjExMDI4NTIzN30.PjbkOj0soaqx6zj9tqvf0uTarwKIcrFH1x95LdKgOgg'; // chave pública
const UTM_KEYS = { s: 'utm_source', m: 'utm_medium', c: 'utm_campaign', n: 'utm_content', t: 'utm_term' };

async function rawBody(req) {
  const chunks = [];
  for await (const ch of req) chunks.push(typeof ch === 'string' ? Buffer.from(ch) : ch);
  return Buffer.concat(chunks).toString('utf8');
}

function assinaturaOk(raw, header, secret) {
  if (!header || !secret) return false;
  const t = Number(header.split(',').find(p => p.startsWith('t='))?.slice(2));
  const v1s = header.split(',').filter(p => p.startsWith('v1=')).map(p => p.slice(3));
  if (!t || !v1s.length) return false;
  if (Math.abs(Date.now() / 1000 - t) > 600) return false;
  const esperado = crypto.createHmac('sha256', secret).update(`${t}.${raw}`).digest('hex');
  return v1s.some(v => v.length === esperado.length && crypto.timingSafeEqual(Buffer.from(v), Buffer.from(esperado)));
}

// client_reference_id = base64url de {s,m,c,n,t} gravado pelo site no clique da oferta
function utmsDoReference(ref) {
  if (!ref) return {};
  try {
    const j = JSON.parse(Buffer.from(String(ref).replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8'));
    const out = {};
    for (const [k, campo] of Object.entries(UTM_KEYS)) if (j[k]) out[campo] = String(j[k]);
    return out;
  } catch (e) { return {}; }
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  const raw = await rawBody(req);
  // Aceita a assinatura do Stripe (STRIPE_WEBHOOK_SECRET) ou a chave secreta no endereço (?k=RELAY_KEY).
  const k = String((req.query && req.query.k) || '');
  const chave = process.env.RELAY_KEY || '';
  const chaveOk = !!chave && k.length === chave.length && crypto.timingSafeEqual(Buffer.from(k), Buffer.from(chave));
  if (!chaveOk && !assinaturaOk(raw, req.headers['stripe-signature'], process.env.STRIPE_WEBHOOK_SECRET)) {
    return res.status(400).json({ error: 'assinatura' });
  }
  let ev;
  try { ev = JSON.parse(raw); } catch (e) { return res.status(400).json({ error: 'json' }); }
  const s = ev && ev.data && ev.data.object;
  if (ev.type !== 'checkout.session.completed' || !s) return res.status(200).json({ ignorado: 'tipo', tipo: ev.type });
  const link = LINKS[s.payment_link];
  if (!link) return res.status(200).json({ ignorado: 'outro_link' });
  if (s.payment_status !== 'paid') return res.status(200).json({ ignorado: 'nao_pago', status: s.payment_status });

  // Libera o acesso ao entregável: grava o e-mail do comprador (antes de qualquer outra coisa)
  let acesso = 'sem_email';
  const emailComprador = (s.customer_details && s.customer_details.email) || s.customer_email || '';
  if (emailComprador && !(req.query && req.query.dry === '1')) {
    try {
      const rr = await fetch('https://gqfwqvufhrvfitsovfqx.supabase.co/rest/v1/rpc/prosp_registrar_compra', {
        method: 'POST',
        headers: { apikey: ANON, Authorization: `Bearer ${ANON}`, 'content-type': 'application/json' },
        body: JSON.stringify({ p_chave: process.env.PROSP_CHAVE_COMPRA || '', p_email: emailComprador, p_origem: link.nome, p_valor: link.valor, p_sessao: s.id }),
      });
      acesso = rr.ok ? 'liberado' : `erro_${rr.status}`;
      if (!rr.ok) return res.status(502).json({ error: 'acesso', status: rr.status }); // Stripe tenta de novo
    } catch (e) { return res.status(502).json({ error: 'acesso_rede' }); }
  }
  const utms = utmsDoReference(s.client_reference_id);
  const corpo = JSON.parse(raw);
  corpo.data.object.metadata = Object.assign({}, s.metadata || {}, utms, { product_name: link.nome, oferta: `US$${link.valor}` });

  if (req.query && req.query.dry === '1') return res.status(200).json({ dry_run: true, encaminharia: corpo.data.object.metadata });

  const destino = process.env.TG_WEBHOOK_URL;
  if (!destino) return res.status(500).json({ error: 'destino' });
  try {
    const r = await fetch(destino, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(corpo) });
    const txt = await r.text();
    // Erro no TG Tracker devolve 502 para o Stripe tentar de novo mais tarde.
    if (!r.ok) return res.status(502).json({ error: 'tg', status: r.status, resposta: txt.slice(0, 300) });
    return res.status(200).json({ encaminhado: true, link: link.nome, acesso });
  } catch (e) {
    return res.status(502).json({ error: 'tg_rede' });
  }
};
