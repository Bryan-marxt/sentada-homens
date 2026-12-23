// Repassador Cakto -> entregável + TG Tracker.
// Recebe o webhook da Cakto (POST {secret, event, data}) e, nas vendas aprovadas
// das 4 ofertas desta página:
//   1. libera o acesso ao entregável gravando o e-mail do comprador;
//   2. encaminha a venda ao TG Tracker (painel PROSPERIDADE) no mesmo formato das
//      vendas da Stripe, com UTMs e o nome da oferta marcado "(Cakto)".
// Segredos em variáveis de ambiente da Vercel: RELAY_KEY (vai no ?k= da URL),
// CAKTO_WEBHOOK_SECRET (opcional, valida o campo secret / a assinatura),
// PROSP_CHAVE_COMPRA e TG_WEBHOOK_URL.
const crypto = require('crypto');

const OFERTAS = {
  tqrxuoi: { valor: 7, nome: 'Guion Divino US$7 (Cakto)' },
  aj9doss: { valor: 17, nome: 'Guion Divino US$17 (Cakto)' },
  '3dg84qr': { valor: 27, nome: 'Guion Divino US$27 (Cakto)' },
  kxa6n42: { valor: 47, nome: 'Guion Divino US$47 (Cakto)' },
};
const ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdxZndxdnVmaHJ2Zml0c292ZnF4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQ3MDkyMzcsImV4cCI6MjExMDI4NTIzN30.PjbkOj0soaqx6zj9tqvf0uTarwKIcrFH1x95LdKgOgg'; // chave pública

async function rawBody(req) {
  const chunks = [];
  for await (const ch of req) chunks.push(typeof ch === 'string' ? Buffer.from(ch) : ch);
  return Buffer.concat(chunks).toString('utf8');
}
function igual(a, b) {
  a = Buffer.from(String(a || '')); b = Buffer.from(String(b || ''));
  return a.length > 0 && a.length === b.length && crypto.timingSafeEqual(a, b);
}
function ofertaDe(d) {
  const ids = [d.offer && d.offer.id, d.checkoutUrl && String(d.checkoutUrl).split('/').pop().split('?')[0]];
  for (const id of ids) if (id && OFERTAS[id]) return OFERTAS[id];
  return null;
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  const raw = await rawBody(req);
  let ev;
  try { ev = JSON.parse(raw); } catch (e) { return res.status(400).json({ error: 'json' }); }

  // Origem: chave na URL (?k=RELAY_KEY) ou, se configurado, o secret da Cakto.
  const q = req.query || {};
  const segredo = process.env.CAKTO_WEBHOOK_SECRET || '';
  let ok = igual(q.k, process.env.RELAY_KEY);
  if (segredo) {
    const ts = req.headers['x-cakto-timestamp'], sig = req.headers['x-cakto-signature'];
    const assinado = ts && sig && Math.abs(Date.now() / 1000 - Number(ts)) < 600 &&
      igual(sig, 'v1=' + crypto.createHmac('sha256', segredo).update(`${ts}.${raw}`).digest('hex'));
    ok = ok && (assinado || igual(ev.secret, segredo));
  }
  if (!ok) return res.status(401).json({ error: 'nao_autorizado' });

  const lista = Array.isArray(ev.data) ? ev.data : [ev.data];
  const resultado = [];
  for (const d of lista) {
    if (!d || ev.event !== 'purchase_approved') { resultado.push({ ignorado: 'evento', evento: ev.event }); continue; }
    if (d.status !== 'paid') { resultado.push({ ignorado: 'nao_pago', status: d.status }); continue; }
    const oferta = ofertaDe(d);
    if (!oferta) { resultado.push({ ignorado: 'outra_oferta', oferta: d.offer && d.offer.id }); continue; }

    const c = d.customer || {};
    const email = String(c.email || '').trim().toLowerCase();
    const pago = Number(d.amount != null ? d.amount : (d.offer && d.offer.price) || oferta.valor);
    const utms = {};
    for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']) if (d[k]) utms[k] = String(d[k]);
    const item = { oferta: oferta.nome, email: !!email, valor: pago };

    if (q.dry === '1') { resultado.push(Object.assign({ dry_run: true, utms }, item)); continue; }

    // 1. Acesso ao entregável
    if (email) {
      const rr = await fetch('https://gqfwqvufhrvfitsovfqx.supabase.co/rest/v1/rpc/prosp_registrar_compra', {
        method: 'POST',
        headers: { apikey: ANON, Authorization: `Bearer ${ANON}`, 'content-type': 'application/json' },
        body: JSON.stringify({ p_chave: process.env.PROSP_CHAVE_COMPRA || '', p_email: email, p_origem: oferta.nome, p_valor: pago, p_sessao: 'cakto_' + d.id }),
      }).catch(() => null);
      if (!rr || !rr.ok) return res.status(502).json({ error: 'acesso', status: rr && rr.status });
      item.acesso = 'liberado';
    }

    // 2. TG Tracker, no formato de venda da Stripe que o painel já lê
    const destino = process.env.TG_WEBHOOK_URL;
    if (!destino) return res.status(500).json({ error: 'destino' });
    const corpo = {
      id: 'evt_cakto_' + d.id,
      type: 'checkout.session.completed',
      data: { object: {
        id: 'cakto_' + (d.refId || d.id),
        object: 'checkout.session',
        livemode: true,
        payment_status: 'paid',
        amount_total: Math.round(pago * 100),
        amount_subtotal: Math.round(pago * 100),
        currency: String(d.currency || 'USD').toLowerCase(),
        payment_method_types: [d.paymentMethod === 'credit_card' ? 'card' : (d.paymentMethod || 'card')],
        customer_details: { name: c.name || '', email, phone: c.phone || '' },
        metadata: Object.assign({}, utms, { product_name: oferta.nome, price_amount: String(pago), oferta: `US$${oferta.valor}`, origem: 'cakto', cakto_order: d.refId || d.id }),
      } },
    };
    const r = await fetch(destino, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(corpo) }).catch(() => null);
    if (!r || !r.ok) return res.status(502).json({ error: 'tg', status: r && r.status });
    item.tg = 'encaminhado';
    resultado.push(item);
  }
  return res.status(200).json({ ok: true, resultado });
};
