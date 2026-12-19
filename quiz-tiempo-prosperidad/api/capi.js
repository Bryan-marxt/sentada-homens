// API de Conversões do Meta: recebe o evento do navegador e repassa ao Meta com IP e user agent.
// O token fica na variável de ambiente FB_CAPI_TOKEN da Vercel (nunca no código).
const PIXEL_ID = '1151600007582237';
const PERMITIDOS = new Set(['PageView', 'ViewContent', 'InitiateCheckout', 'Purchase']);

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  let b = req.body;
  try { if (typeof b === 'string') b = JSON.parse(b); } catch (e) { return res.status(400).json({ error: 'json' }); }
  b = b || {};
  if (!PERMITIDOS.has(b.event_name) || !b.event_id) return res.status(400).json({ error: 'evento' });
  const token = process.env.FB_CAPI_TOKEN;
  if (!token) return res.status(500).json({ error: 'token' });
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || undefined;
  const user_data = { client_ip_address: ip, client_user_agent: req.headers['user-agent'] };
  if (b.fbp) user_data.fbp = String(b.fbp);
  if (b.fbc) user_data.fbc = String(b.fbc);
  const ev = {
    event_name: b.event_name,
    event_time: Math.floor(Date.now() / 1000),
    event_id: String(b.event_id),
    action_source: 'website',
    event_source_url: b.url ? String(b.url) : undefined,
    user_data,
  };
  if (b.custom_data && typeof b.custom_data === 'object') ev.custom_data = b.custom_data;
  const body = { data: [ev] };
  if (b.test_event_code) body.test_event_code = String(b.test_event_code);
  try {
    const r = await fetch(`https://graph.facebook.com/v24.0/${PIXEL_ID}/events?access_token=${encodeURIComponent(token)}`, {
      method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body),
    });
    const j = await r.json();
    return res.status(r.status).json({ events_received: j.events_received, error: j.error && j.error.message });
  } catch (e) {
    return res.status(502).json({ error: 'meta' });
  }
};
