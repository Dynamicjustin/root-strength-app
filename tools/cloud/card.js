/* What a member's level, coin, attributes and Guardian or avatar look like right now, so the member page can show them on any computer.
   The app sends it (account.js, card()), the member page reads it. A member can only ever send and read their own: the members server is asked who they are.
   Kept: numbers and the look. Never workouts, food, body, names or emails. */
const FIRST = 'https://dynamicjustin.github.io';
const say = (o, s) => new Response(JSON.stringify(o), { status: s || 200, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
const num = (v, top) => Math.max(0, Math.min(top, Number.isFinite(+v) ? +v : 0)), word = (v, n) => String(v == null ? '' : v).replace(/[<>"'&\\\u0000-\u001f]/g, '').slice(0, n), obj = (v) => v && typeof v === 'object' && !Array.isArray(v);
/* a look is a small list of simple choices. Anything else is thrown away */
function look(v, deep) { if (!obj(v)) return null; const o = {}; for (const k of Object.keys(v).slice(0, 60)) { if (!/^[A-Za-z]\w{0,20}$/.test(k)) continue; const x = v[k]; if (typeof x === 'string') { if (/^[\w#. -]{0,40}$/.test(x)) o[k] = x; } else if (typeof x === 'number' && Number.isFinite(x) || typeof x === 'boolean' || x === null) o[k] = x; else if (Array.isArray(x)) { if (x.length < 40 && x.every((n) => typeof n === 'number' && Number.isFinite(n))) o[k] = x; } else if (!deep) o[k] = look(x, 1); } return o; }
export function tidy(c) {
  if (!obj(c)) return null; const L = obj(c.lvl) ? c.lvl : {}, X = obj(c.nx) ? c.nx : null, st = (l, top) => (Array.isArray(l) ? l : []).slice(0, 8).map((a) => ({ n: word(a && a.n, 20), l: Math.round(num(a && a.l, top)), p: num(a && a.p, 1) })), g = obj(c.g) ? c.g : null, load = {}; if (g && obj(g.load)) for (const k of Object.keys(g.load).slice(0, 12)) if (/^[a-z]{1,12}$/.test(k) && /^[a-z]{1,12}_[a-z]{1,12}$/.test(String(g.load[k]))) load[k] = g.load[k];
  return { pts: Math.round(num(c.pts, 1e7)), xp: Math.round(num(c.xp, 1e9)), lvl: { lvl: Math.round(num(L.lvl, 100)), into: Math.round(num(L.into, 1e9)), need: Math.round(num(L.need, 1e9)), pct: num(L.pct, 1) }, st: st(c.st, 100),
    nx: X ? { lvl: Math.round(num(X.lvl, 100)), tree: word(X.tree, 12), pre: Math.round(num(X.pre, 8)), into: Math.round(num(X.into, 1e9)), need: Math.round(num(X.need, 1e9)), pct: num(X.pct, 1), total: Math.round(num(X.total, 1e9)), st: st(X.st, 1000) } : null,
    embers: Math.round(num(c.embers, 1e8)), work: Math.round(num(c.work, 1e5)), path: ['guardian', 'avatar'].includes(c.path) ? c.path : '', g: g ? { name: word(g.name, 30), sp: Math.round(num(g.sp, 7)), form: Math.round(num(g.form, 3)), load } : null, av: look(c.av) };
}
let ready;
export async function card(req, env, u) {
  if (req.method !== 'POST' || req.headers.get('Origin') !== u.origin) return say({ error: 'Not allowed.' }, 403);
  const key = req.headers.get('Authorization') || ''; if (!/^Bearer [0-9a-f]{64}$/.test(key)) return say({ error: 'Sign in first.' }, 401);
  const text = await req.text(); if (text.length > 12000) return say({ error: 'That is too much at once.' }, 413);
  let b; try { b = JSON.parse(text); } catch (e) { b = null; } if (!obj(b) || !['put', 'get'].includes(b.do)) return say({ error: 'Not understood.' }, 400);
  const r = await env.MEMBERS.fetch(new Request('https://members.internal/me', { headers: { Origin: FIRST, Authorization: key, 'CF-Connecting-IP': req.headers.get('CF-Connecting-IP') || '' } }));
  if (r.status === 401 || r.status === 403) return say({ error: 'Sign in first.' }, 401); const who = r.ok && await r.json().catch(() => null), m = who && who.me && who.me.id; if (!m) return say({ error: 'No answer. Try again.' }, 503);
  const db = env.XP; await (ready = ready || db.batch([db.prepare('CREATE TABLE IF NOT EXISTS card (m TEXT PRIMARY KEY, dev TEXT NOT NULL, n INTEGER NOT NULL, j TEXT NOT NULL, t INTEGER NOT NULL) WITHOUT ROWID')]).catch((e) => { ready = null; throw e; }));
  if (b.do === 'get') { const q = await db.prepare('SELECT j, t FROM card WHERE m = ?').bind(m).first(); return say({ ok: 1, who: m, card: q ? JSON.parse(q.j) : null, t: q ? q.t : 0 }); }
  if (b.as !== m) return say({ error: 'Not you.' }, 409);
  const c = tidy(b.card), dev = word(b.dev, 40); if (!c || !/^[0-9a-f]{16}$/.test(dev)) return say({ error: 'Not understood.' }, 400);
  /* a brand new phone starts at nothing. It never replaces what a member already has: only the same phone, or one that is just as far along, may. After 30 quiet days any phone of theirs may */
  await db.prepare('INSERT INTO card VALUES (?1, ?2, ?3, ?4, ?5) ON CONFLICT (m) DO UPDATE SET dev = excluded.dev, n = excluded.n, j = excluded.j, t = excluded.t WHERE card.dev = excluded.dev OR excluded.n >= card.n OR card.t < excluded.t - 2592000000').bind(m, dev, c.pts + c.xp + (c.nx ? c.nx.total : 0), JSON.stringify(c), Date.now()).run();
  return say({ ok: 1 });
}
