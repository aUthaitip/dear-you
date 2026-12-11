import { promptpayMinimum, minimumMessage, prices, normalize, priceOf } from '../lib/catalog.mjs';

export const site = 'https://dear-you-loveletter-th-7284.coppersquid6.chatgpt.site';
const pagesStore = 'https://dearyougift.pages.dev';
const pages = new URL('https://authaitip.github.io/dear-you/');
const allowedOrigins = new Set([site, pages.origin, pagesStore]);
const uuid = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i;

function reply(data, status = 200) {
  return Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
}

function liveKey(env) {
  return /^(sk|rk)_live_[A-Za-z0-9]+$/.test(env.STRIPE_SECRET_KEY || '');
}

async function stripe(key, path, params, id) {
  const headers = { Authorization: 'Bearer ' + key };
  if (params) headers['Idempotency-Key'] = id;
  const response = await fetch('https://api.stripe.com/v1/checkout/sessions' + path, {
    method: params ? 'POST' : 'GET', headers, body: params, signal: AbortSignal.timeout(12000)
  });
  if (!response.ok) throw Error('Stripe unavailable');
  return response.json();
}

async function read(bucket, name) {
  const result = await bucket.get(name);
  return result ? result.json() : null;
}

async function body(request, limit = 1500000) {
  const reader = request.body?.getReader();
  if (!reader) throw Error();
  const chunks = [];
  let bytes = 0;
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    bytes += value.length;
    if (bytes > limit) { await reader.cancel(); throw Error(); }
    chunks.push(value);
  }
  return JSON.parse(await new Blob(chunks).text());
}

async function freeLetter(request, env) {
  let card;
  try {
    card = normalize(await body(request, 8192));
    if (priceOf(card) !== 0) throw Error();
  } catch { return reply({}, 400); }
  const bytes = crypto.getRandomValues(new Uint8Array(12));
  const id = btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_');
  const stored = await env.BUCKET.put('gifts/' + id, JSON.stringify(card), {
    onlyIf: { etagDoesNotMatch: '*' }
  });
  return stored ? reply({ id }, 201) : reply({}, 503);
}

async function checkout(request, env) {
  if (!liveKey(env)) return reply({ error: 'ร้านยังไม่ได้เปิดรับชำระเงิน' }, 503);
  let card, id;
  try {
    const data = await body(request);
    if (!uuid.test(data.id)) throw Error();
    id = data.id;
    card = normalize(data);
  } catch { return reply({ error: 'กรุณาตรวจสอบรูปและข้อความให้ครบ' }, 400); }
  const amount = priceOf(card);
  if (!amount) return reply({ error: 'จดหมายฟรีสร้างได้ทันที' }, 400);
  if(amount<promptpayMinimum)return reply({error:minimumMessage},400);
  const bucket = env.BUCKET;
  const payload = JSON.stringify(card);
  const orderKey = 'orders/' + id;
  const storefrontOrigin = request.headers.get('Origin') === pagesStore ? pagesStore : site;
  const draft = { card, amount, gift: crypto.randomUUID(), storefrontOrigin };
  const inserted = await bucket.put(orderKey, JSON.stringify(draft), { onlyIf: { etagDoesNotMatch: '*' } });
  const order = inserted ? draft : await read(bucket, orderKey);
  if (!order || JSON.stringify(order.card) !== payload) return reply({ error: 'สร้างรายการใหม่หลังแก้ไขการ์ด' }, 409);
  const savedSession = await read(bucket, 'sessions/' + id);
  const params = new URLSearchParams({
    mode: 'payment', locale: card.lang, client_reference_id: id,
    'allowed_payment_method_types[0]': 'promptpay',
    success_url: (order.storefrontOrigin || site) + '/' + '?order=' + id + '&lang=' + card.lang,
    cancel_url: (order.storefrontOrigin || site) + '/' + '?cancel=1&lang=' + card.lang,
    'line_items[0][price_data][currency]': 'thb',
    'line_items[0][price_data][unit_amount]': String(amount),
    'line_items[0][price_data][product_data][name]': card.lang === 'en' ? 'Dear You · Digital gift' : 'Dear You · ของขวัญดิจิทัล',
    'line_items[0][quantity]': '1'
  });
  const session = savedSession ? await stripe(env.STRIPE_SECRET_KEY, '/' + savedSession) : await stripe(env.STRIPE_SECRET_KEY, '', params, id);
  if (!session.livemode || session.client_reference_id !== id || session.amount_total !== amount || session.currency !== 'thb') throw Error();
  if (!savedSession) await bucket.put('sessions/' + id, JSON.stringify(session.id));
  if (session.status === 'expired') return reply({ error: 'รายการหมดอายุ กรุณาสร้างรายการใหม่' }, 410);
  return reply({ url: session.url || params.get('success_url') });
}

async function receipt(id, env) {
  const order = await read(env.BUCKET, 'orders/' + id);
  if (!order) return reply({}, 404);
  const giftKey = 'gifts/' + order.gift;
  if (!await env.BUCKET.head(giftKey)) {
    const sid = await read(env.BUCKET, 'sessions/' + id);
    if (!sid || !liveKey(env)) return reply({}, 503);
    const s = await stripe(env.STRIPE_SECRET_KEY, '/' + sid);
    if (s.id !== sid || s.livemode !== true || s.client_reference_id !== id || s.currency !== 'thb' || s.amount_total !== order.amount) throw Error();
    if (s.payment_status !== 'paid') return reply({ state: s.status === 'expired' ? 'expired' : 'pending' });
    await env.BUCKET.put(giftKey, JSON.stringify(order.card), { onlyIf: { etagDoesNotMatch: '*' } });
  }
  return reply({ state: 'paid', link: (order.storefrontOrigin || site) + '/' + '?card=' + order.gift });
}

async function storefront(request, path) {
  if (!['GET', 'HEAD'].includes(request.method)) return new Response(null, { status: 405 });
  let asset;
  if (path === '/' || path === '/dear-you/') asset = 'index.html';
  else if (path === '/dear-you/dear-you.svg') asset = 'dear-you.svg';
  else if (/^\/dear-you\/_next\/static\/[\w./-]+$/.test(path)) asset = path.slice('/dear-you/'.length);
  else return new Response(null, { status: 404 });
  if (!Object.hasOwn(assets, asset)) return new Response(null, {status:404});
  const type = asset.endsWith('.svg') ? 'image/svg+xml' : asset.endsWith('.js') ? 'text/javascript' : asset.endsWith('.css') ? 'text/css' : 'text/html';
  return new Response(request.method === 'HEAD' ? null : assets[asset], {
    headers: {
      'Content-Type': type + '; charset=utf-8',
      'Cache-Control': asset === 'index.html' ? 'no-cache' : 'public, max-age=31536000, immutable',
      'Referrer-Policy': 'no-referrer'
    }
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith('/api/')) return storefront(request, url.pathname);
    const origin = request.headers.get('Origin');
    if (origin && !allowedOrigins.has(origin)) return reply({}, 403);
    const route = url.pathname.split('/');
    let response;
    try {
      if (request.method === 'OPTIONS') response = new Response(null, { status: 204 });
      else if (request.method === 'GET' && url.pathname === '/api/config') {
        await env.BUCKET.head('health');
        response = reply({ enabled: liveKey(env), prices });
      } else if (request.method === 'POST' && url.pathname === '/api/letter' && allowedOrigins.has(origin)) response = await freeLetter(request, env);
      else if (request.method === 'POST' && url.pathname === '/api/checkout' && allowedOrigins.has(origin)) response = await checkout(request, env);
      else if (request.method === 'GET' && route.length === 4 && uuid.test(route[3]) && route[2] === 'order') response = await receipt(route[3], env);
      else if (request.method === 'GET' && route.length === 4 && (uuid.test(route[3]) || /^[A-Za-z0-9_-]{16}$/.test(route[3])) && route[2] === 'card') {
        const card = await read(env.BUCKET, 'gifts/' + route[3]);
        response = reply(card || {}, card ? 200 : 404);
      } else response = reply({}, 404);
    } catch { response = reply({ error: 'ติดต่อระบบชำระเงินไม่สำเร็จ กรุณาลองอีกครั้ง' }, 502); }
    if (origin) response.headers.set('Access-Control-Allow-Origin', origin);
    response.headers.set('Vary', 'Origin');
    response.headers.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    response.headers.set('Access-Control-Allow-Headers', 'Content-Type');
    return response;
  }
};
