/* Stripe. The only file that knows which payment company is used. worker.js decides the price, and hands over what was bought.
   One secret in Cloudflare turns it on: STRIPE_KEY. A key that starts with sk_test_ (Stripe's sandbox) is for owners to practise with: pretend cards, nothing in the books.
   A key that starts with sk_live_ takes real money from everybody. Card numbers are typed on Stripe's own page and never come here. */
const API = 'https://api.stripe.com/v1/', EVENTS = ['checkout.session.completed', 'checkout.session.async_payment_succeeded', 'checkout.session.async_payment_failed'];
export const mode = (env) => { const k = String(env.STRIPE_KEY || '').trim(); return /^(sk|rk)_test_\w{8,}$/.test(k) ? 'test' : /^(sk|rk)_live_\w{8,}$/.test(k) ? 'live' : k ? 'bad' : 'none'; };
export async function ask(env, path, body, once) {
  const h = { Authorization: 'Bearer ' + String(env.STRIPE_KEY).trim(), 'Stripe-Version': '2026-09-30.endive' }; // this exact set of Stripe's rules, so a later change there can't break us
  if (body) h['Content-Type'] = 'application/x-www-form-urlencoded'; if (once) h['Idempotency-Key'] = once;
  const r = await fetch(API + path, { method: body ? 'POST' : 'GET', headers: h, body: body ? new URLSearchParams(body).toString() : undefined, signal: AbortSignal.timeout(15000) }), j = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error((j.error && j.error.message) || 'Stripe ' + r.status); e.status = r.status; e.sure = r.status >= 400 && r.status < 500 && r.status !== 409 && r.status !== 429; e.declined = r.status === 402; throw e; } return j;
}
/* a page on Stripe where the person pays exactly this order. home: the app's address */
export async function startPay(env, o, email, home, auto) { // auto: { cus } when the card is kept for the months to come
  const b = { mode: 'payment', client_reference_id: o.id, 'metadata[order]': o.id, 'payment_intent_data[metadata][order]': o.id, 'payment_intent_data[description]': o.name, success_url: home + '/pay?order=' + o.id, cancel_url: home + '/pay?order=' + o.id + '&back=1', 'adaptive_pricing[enabled]': 'false' }; if (auto) { b['allowed_payment_method_types[0]'] = 'card'; b['payment_intent_data[setup_future_usage]'] = 'off_session'; if (auto.cus) b.customer = auto.cus; else b.customer_creation = 'always'; } if (email && !(auto && auto.cus)) b.customer_email = email;
  [[o.name, o.sub], ['GST (5%)', o.gst], ['PST (7%)', o.pst]].filter((l) => l[1] > 0).forEach(([n, c], i) => { b['line_items[' + i + '][quantity]'] = '1'; b['line_items[' + i + '][price_data][currency]'] = 'cad'; b['line_items[' + i + '][price_data][unit_amount]'] = String(c); b['line_items[' + i + '][price_data][product_data][name]'] = n; });
  const s = await ask(env, 'checkout/sessions', b, 'order-' + o.id); return { ref: s.id, url: s.url };
}
export const lookPay = (env, ref) => ask(env, 'checkout/sessions/' + encodeURIComponent(ref));
/* is this checkout really this order, for this much, all paid? '' when it is not ours at all */
export function verdict(s, o) {
  if (!s || s.object !== 'checkout.session' || s.client_reference_id !== o.id || s.id !== o.ref || !!s.livemode === !!o.test) return ''; if (s.currency !== 'cad' || s.amount_total !== o.sub + o.gst + o.pst) return 'wrong';
  return s.payment_status === 'paid' ? 'paid' : s.status === 'complete' ? 'wait' : s.status === 'expired' ? 'off' : 'open';
}
/* Stripe calls us when money arrives, even if the person closed the page. Set up by itself the first time, and again when the key changes. kept: { get, set } */
export async function listen(env, home, kept) {
  const m = mode(env), tag = String(env.STRIPE_KEY).trim().slice(-6), had = await kept.get(); if (had && had.m === m && had.tag === tag && had.url === home) return;
  const b = { url: home + '/_stripe', description: 'Root Strength app' }; EVENTS.forEach((e, i) => { b['enabled_events[' + i + ']'] = e; }); const w = await ask(env, 'webhook_endpoints', b); await kept.set({ m, tag, url: home, id: w.id, secret: w.secret });
}
/* only Stripe knows the secret, so a made-up call is turned away. Old calls too */
export async function heard(raw, header, secret, now) {
  const p = String(header || '').split(',').map((x) => x.split('=')), t = (p.find((x) => x[0] === 't') || [])[1], sigs = p.filter((x) => x[0] === 'v1').map((x) => x[1]); if (!secret || !/^\d{9,12}$/.test(t) || Math.abs(now / 1000 - t) > 300) return null;
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']), body = new TextEncoder().encode(t + '.' + raw); let good = false;
  for (const s of sigs) if (/^[0-9a-f]{64}$/.test(s) && await crypto.subtle.verify('HMAC', k, new Uint8Array(s.match(/../g).map((x) => parseInt(x, 16))), body)) good = true;
  if (!good) return null; try { const e = JSON.parse(raw); return EVENTS.includes(e.type) ? e : { type: 'other' }; } catch (e) { return null; }
}

/* ---- keeping a card for monthly payments. Only Stripe has the card. We keep its name there, and "Visa 4242" to show ---- */
const label = (c) => c ? String(c.brand || 'card').replace(/^./, (x) => x.toUpperCase()) + ' ' + String(c.last4 || '') : 'card';
export async function cardOf(env, pi) { const x = await ask(env, 'payment_intents/' + encodeURIComponent(pi) + '?expand[]=payment_method'), m = x.payment_method; if (!x.customer || !m || !m.id) throw new Error('no card kept'); return { cus: String(x.customer.id || x.customer), pm: m.id, card: label(m.card) }; }
/* a page on Stripe to type a new card. Nothing is charged there */
export async function newCard(env, cus, home) { const s = await ask(env, 'checkout/sessions', { mode: 'setup', currency: 'cad', customer: cus, 'allowed_payment_method_types[0]': 'card', success_url: home + '/member?card=1#account', cancel_url: home + '/member#account' }); return { ref: s.id, url: s.url }; }
export async function gotCard(env, ref) { const s = await ask(env, 'checkout/sessions/' + encodeURIComponent(ref)); if (s.status !== 'complete' || !s.setup_intent) return null; const x = await ask(env, 'setup_intents/' + encodeURIComponent(s.setup_intent) + '?expand[]=payment_method'), m = x.payment_method; return m && m.id ? { pm: m.id, card: label(m.card) } : null; }
/* one month from the kept card. once: the same words every time for the same try, so it can never be charged twice. Throws with .sure when Stripe definitely said no */
export async function charge(env, o, a, once) { const x = await ask(env, 'payment_intents', { amount: String(o.sub + o.gst + o.pst), currency: 'cad', customer: a.cus, payment_method: a.pm, off_session: 'true', confirm: 'true', description: o.name, 'metadata[order]': o.id }, once); return { id: x.id, paid: x.status === 'succeeded', wait: x.status === 'processing' }; }
/* money back to the card it came from */
export const giveBack = (env, pi, cents, once) => ask(env, 'refunds', { payment_intent: pi, amount: String(cents), reason: 'requested_by_customer' }, once);

/* practice mode only: walks the whole road with Stripe's own pretend cards and says how each step went */
export async function rehearse(env, home, o) {
  if (mode(env) !== 'test') return {}; const said = {}, step = async (k, f) => { try { said[k] = String(await f() || 'ok'); } catch (e) { said[k] = 'NO: ' + String(e && e.message).slice(0, 250); } }, mail = 'practice@rootstrength.ca'; let cus, pm, bad, pi;
  await step('one month', async () => (await startPay(env, o(), mail, home, null)).url.slice(0, 28)); await step('monthly', async () => (await startPay(env, o(), mail, home, { cus: '' })).url.slice(0, 28));
  await step('customer', async () => { cus = (await ask(env, 'customers', { email: mail, name: 'Practice check' })).id; pm = (await ask(env, 'payment_methods/pm_card_visa/attach', { customer: cus })).id; bad = (await ask(env, 'payment_methods/pm_card_chargeCustomerFail/attach', { customer: cus })).id; });
  const q = o(); await step('renewal', async () => { const r = await charge(env, q, { cus, pm }, 'renew-' + q.id); pi = r.id; return r.paid ? 'paid' : 'not paid'; }); await step('asked twice', async () => (await charge(env, q, { cus, pm }, 'renew-' + q.id)).id === pi ? 'same payment' : 'NO: a second payment');
  await step('kept card', async () => (await cardOf(env, pi)).card); await step('declined card', async () => { const d = o(); try { await charge(env, d, { cus, pm: bad }, 'renew-' + d.id); return 'NO: it went through'; } catch (e) { return (e.declined ? 'declined: ' : 'NO: ') + e.message; } });
  await step('refund', async () => (await giveBack(env, pi, 5000, 'refund-' + q.id)).status); await step('change card', async () => (await newCard(env, cus, home)).url.slice(0, 28)); await step('monthly again', async () => (await startPay(env, o(), mail, home, { cus })).url.slice(0, 28)); return said;
}
