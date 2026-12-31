/* The app's own address (app.rootstrength.ca).
   - Files come from dist/ (made by build.py). This code only runs for what is not a file.
   - /_srv/members, /_srv/door and /_srv/foods hand a request on to the same servers the app has always used. Those servers only listen to the app's first
     address, so it is passed along as that; they are not changed at all. The gym computer never comes through here, and its own channel (/g/) is refused.
   - /_move carries what is saved on a phone from the old app to this one. The phone locks it first (AES-GCM), so what is kept here cannot be read, and it is gone within the hour.
   - /_xp saves what a member did, for their XP (xp.js). /_card keeps how their level, coin and Guardian or avatar look, for the member page (card.js, member.html). */
import { xp } from './xp.js';
import { card } from './card.js';
const FIRST = 'https://dynamicjustin.github.io', HOUR = 36e5, MAX = 6e6, PART = 9e5;
const say = (o, s, h) => new Response(JSON.stringify(o), { status: s || 200, headers: Object.assign({ 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }, h) });
async function pass(req, env, u) {
  const m = /^\/_srv\/(members|door|foods)(\/.*)$/.exec(u.pathname), from = req.headers.get('Origin');
  if (!m || /^\/g(\/|$)/i.test(decodeURIComponent(m[2]).replace(/\/{2,}/g, '/'))) return say({ error: 'Not here.' }, 404);
  if (!['GET', 'POST'].includes(req.method) || (from && from !== u.origin) || (!from && req.method === 'POST')) return say({ error: 'Not allowed.' }, 403);
  const h = new Headers(req.headers); h.set('Origin', FIRST); h.delete('Cookie'); h.delete('Referer');
  const r = await env[m[1].toUpperCase()].fetch(new Request('https://' + m[1] + '.internal' + m[2] + u.search, { method: req.method, headers: h, body: req.method === 'POST' ? await req.arrayBuffer() : undefined, redirect: 'manual' }));
  const o = new Headers(r.headers); ['Access-Control-Allow-Origin', 'Set-Cookie'].forEach((k) => o.delete(k)); return new Response(r.body, { status: r.status, headers: o });
}
let ready;
async function move(req, env, u) {
  const from = req.headers.get('Origin') || '', okay = from === FIRST || from === u.origin, H = okay ? { 'Access-Control-Allow-Origin': from, Vary: 'Origin' } : {};
  if (!okay) return say({ error: 'Not allowed.' }, 403);
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: Object.assign(H, { 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '600' }) });
  if (req.method !== 'POST') return say({ error: 'Not allowed.' }, 405, H);
  const db = env.MOVE, now = Date.now();
  await (ready = ready || db.batch([db.prepare('CREATE TABLE IF NOT EXISTS part (id TEXT, i INTEGER, d TEXT, z INTEGER, PRIMARY KEY (id, i))'), db.prepare('CREATE TABLE IF NOT EXISTS lim (k TEXT PRIMARY KEY, n INTEGER, z INTEGER)')]).catch((e) => { ready = null; throw e; }));
  await db.batch([db.prepare('DELETE FROM part WHERE z < ?').bind(now), db.prepare('DELETE FROM lim WHERE z < ?').bind(now)]);
  const ip = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('mv|' + req.headers.get('CF-Connecting-IP'))))].slice(0, 12).map((x) => x.toString(16).padStart(2, '0')).join('');
  const n = await db.prepare('INSERT INTO lim VALUES (?1, 1, ?2) ON CONFLICT(k) DO UPDATE SET n = n + 1 RETURNING n').bind(ip, now + HOUR).first(); if (n.n > 30) return say({ error: 'Too many tries. Wait an hour, then try again.' }, 429, H);
  if (+(req.headers.get('Content-Length') || 0) > MAX) return say({ error: 'That is too big to send.' }, 413, H);
  const b = await req.json().catch(() => null), id = b && String(b.id || ''); if (!b || !/^[0-9a-f]{64}$/.test(id)) return say({ error: 'That code is not right.' }, 400, H);
  if (b.do === 'put' && from === FIRST) {
    const d = String(b.d || ''); if (!d || d.length > MAX || !/^[A-Za-z0-9+/=]+$/.test(d)) return say({ error: 'Nothing to send.' }, 400, H);
    const q = [db.prepare('DELETE FROM part WHERE id = ?').bind(id)]; for (let i = 0; i * PART < d.length; i++) q.push(db.prepare('INSERT INTO part VALUES (?, ?, ?, ?)').bind(id, i, d.slice(i * PART, (i + 1) * PART), now + HOUR)); await db.batch(q); return say({ ok: 1, until: now + HOUR }, 200, H);
  }
  if (b.do === 'get' && from === u.origin) { const r = (await db.prepare('SELECT d FROM part WHERE id = ? ORDER BY i').bind(id).all()).results; return r.length ? say({ d: r.map((x) => x.d).join('') }, 200, H) : say({ error: 'That code did not work. Check it, or make a new one in the old app. Codes last one hour.' }, 404, H); }
  if (b.do === 'done' && from === u.origin) { await db.prepare('DELETE FROM part WHERE id = ?').bind(id).run(); return say({ ok: 1 }, 200, H); }
  return say({ error: 'Not allowed.' }, 403, H);
}
/* iPhones only play a video when they can ask for it in pieces, and the file store always sends the whole thing. So the piece is cut here. */
export async function clip(req, env) {
  const q = new Headers(req.headers), want = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get('Range') || ''); q.delete('Range'); if (want) ['If-None-Match', 'If-Modified-Since'].forEach((k) => q.delete(k));
  const r = await env.ASSETS.fetch(new Request(req.url, { method: req.method, headers: q })), h = new Headers(r.headers); h.set('Accept-Ranges', 'bytes'); if (r.status !== 200 || req.method !== 'GET' || !want || !want[1] && !want[2]) return new Response(r.body, { status: r.status, headers: h });
  const b = await r.arrayBuffer(), n = b.byteLength, a = want[1] ? +want[1] : Math.max(0, n - +want[2]), z = want[1] && want[2] ? Math.min(+want[2], n - 1) : n - 1;
  if (a >= n || a > z) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + n } });
  h.set('Content-Range', 'bytes ' + a + '-' + z + '/' + n); h.set('Content-Length', String(z - a + 1)); h.delete('ETag'); return new Response(b.slice(a, z + 1), { status: 206, headers: h });
}
export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    try {
      if (u.pathname.startsWith('/_srv/')) return await pass(req, env, u);
      if (u.pathname === '/_move') return await move(req, env, u);
      if (u.pathname === '/_xp') return await xp(req, env, u);
      if (u.pathname === '/_stripe' && req.method === 'POST' && !req.headers.get('Origin')) { const b = await req.arrayBuffer(); if (b.byteLength > 300000) return say({ error: 'Too big.' }, 413); return await env.MEMBERS.fetch(new Request('https://members.internal/stripe', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Stripe-Signature': req.headers.get('Stripe-Signature') || '', 'CF-Connecting-IP': req.headers.get('CF-Connecting-IP') || '' }, body: b })); }
      if (u.pathname === '/_card') return await card(req, env, u);
    } catch (e) { console.error(u.pathname, e && e.message); return say({ error: 'Something went wrong. Try again.' }, 500); }
    if (/\.mp4$/i.test(u.pathname)) return clip(req, env);
    if (u.pathname === '/pay' && (req.method === 'GET' || req.method === 'HEAD')) { u.pathname = '/pay.html'; return env.ASSETS.fetch(new Request(u, req)); }
    if (/^\/member\/?$/.test(u.pathname) && (req.method === 'GET' || req.method === 'HEAD')) { u.pathname = '/member.html'; return env.ASSETS.fetch(new Request(u, req)); }
    if ((req.method === 'GET' || req.method === 'HEAD') && u.pathname.endsWith('/')) { u.pathname += 'index.html'; return env.ASSETS.fetch(new Request(u, req)); }
    return new Response('Not found', { status: 404 });
  }
};
