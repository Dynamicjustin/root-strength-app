/* Root Strength accounts: talks to the members server (tools/members/worker.js).
   Off until the server is ready for everybody. Opening the app once with ?server=1 turns it on for that phone only, ?server=0 turns it off.
   The password never leaves the phone: it is stretched here (PBKDF2, 600,000 rounds) and only the result is sent. */
(function () {
  'use strict';
  var API = window.RS_MEMBERS || 'https://root-strength-members.dynamicjustin.workers.dev', S = window.RS_S, q = /[?&]server=([01])/.exec(location.search);
  if (q) S.write('serverTest', q[1] === '1' ? 1 : null);
  var on = !!S.read('serverTest', null), data = S.read('acctData', null), staff = null, skew = data ? data.skew || 0 : 0, busy = null, state = '';
  function token() { return S.read('acct', null); }
  function ping() { try { window.dispatchEvent(new Event('rs-account')); } catch (e) {} }
  function call(path, body) {
    var h = { 'Content-Type': 'application/json' }, t = token(); if (t) h.Authorization = 'Bearer ' + t;
    return fetch(API + path, { method: body === undefined ? 'GET' : 'POST', headers: h, body: body === undefined ? undefined : JSON.stringify(body), cache: 'no-store' }).then(function (r) {
      return r.json().then(function (j) { j.status = r.status; if (r.status === 401 && t) forget(); return j; });
    }).catch(function () { return { err: 'No answer. Check your internet and try again.', offline: true }; }).then(function (j) { if (j.error) j.err = j.error; return j; });
  }
  function forget() { S.write('acct', null); S.write('acctData', null); data = null; staff = null; ping(); }
  function sync() {
    if (!on || !token()) return Promise.resolve(null); if (busy) return busy;
    busy = call('/me').then(function (j) {
      state = j.offline ? 'offline' : ''; if (!j.me) return null; skew = j.now - Date.now(); j.skew = skew; data = j; S.write('acctData', j);
      inbox(j); report(); var R = window.RS_R; if (R && JSON.stringify(S.read('realmCfg', null)) !== JSON.stringify(j.realm || null)) R.setCfg(j.realm || null); return can('bookings') ? call('/a/book').then(function (b) { if (b.bookings) staff = b.bookings; }) : null;
    }).then(function () { busy = null; ping(); return data; }); return busy;
  }
  /* every change asks the server, then looks again, so the screen always shows what the server says */
  function post(path, body) { return call(path, body).then(function (j) { busy = null; return sync().then(function () { return j; }); }); }
  function hex(b) { return Array.from(new Uint8Array(b)).map(function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }
  function stretch(email, pass) {
    var e = new TextEncoder();
    return crypto.subtle.importKey('raw', e.encode(pass.normalize('NFKC')), 'PBKDF2', false, ['deriveBits']).then(function (k) { return crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: e.encode('root-strength|' + email.trim().toLowerCase()), iterations: 600000 }, k, 256); }).then(hex);
  }
  function enter(path, f) { return stretch(f.email, f.pass).then(function (k) { var b = { email: f.email, key: k }; ['first', 'last', 'plan', 'owner', 'code'].forEach(function (x) { if (f[x]) b[x] = f[x]; }); return call(path, b); }).then(function (j) { if (!j.token) return j; S.write('acct', j.token); return sync().then(function () { return j; }); }); }
  /* the member in the shape the booking screens use */
  function me() { var m = data && data.me; return m ? { id: m.id, first: m.first, last: m.last, email: m.email, role: m.role, status: m.status, plan: m.plan, monthly: m.plan === 'month', passes: m.passes, tokens: m.tokens, hold: m.status === 'hold', since: m.since } : null; }
  /* the owner's phone sees everybody. Everyone else sees their own, plus which times are taken with no names. */
  function bookings() {
    if (!data) return []; if (staff && can('bookings')) return staff.map(function (b) { var x = data.mine.filter(function (y) { return y.id === b.id; })[0]; return x ? Object.assign({}, b, x) : b; });
    return data.mine.concat(data.busy.map(function (b, i) { return { id: 'x' + i, m: null, room: b.room, d: b.d, at: b.at, len: b.len }; }));
  }
  /* where the phone is, only when the gym has turned the location check on and only while a door button is pressed. It is not kept. */
  function here() { return new Promise(function (done) { if (!data || !data.doors || !data.doors.place || !navigator.geolocation) return done({}); navigator.geolocation.getCurrentPosition(function (p) { done({ lat: p.coords.latitude, lon: p.coords.longitude, acc: p.coords.accuracy }); }, function () { done({}); }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 15000 }); }); }
  /* asks for a door and waits for the answer from the real door. Resolves { ok } or { err } */
  function open(door) {
    return here().then(function (at) { at.door = door; return call('/open', at); }).then(function (j) {
      if (!j.id) return { err: j.err || 'That didn\'t work. Try again.' }; var tries = 0;
      return new Promise(function (done) { (function look() { setTimeout(function () { call('/me').then(function (m) { var l = m.doors && m.doors.last; if (l && l.id === j.id && l.st === 'done') { sync(); return done({ ok: 1 }); } if (l && l.id === j.id && l.st === 'fail' || ++tries > 20) return done({ err: 'The door didn\'t open. Try again, or use your fob.' }); look(); }); }, 1000); })(); });
    });
  }
  function can(k) { return !!(data && data.can && data.can.indexOf(k) >= 0); }
  /* gifts from the gym team: points, embers and Guardian changes are put on this phone's member once, then ticked off on the server */
  function inbox(j) {
    var m = S.me(), did = S.read('giftsDone', []); if (!m || !j.todo || !j.todo.length) return;
    j.todo.forEach(function (g) {
      if (did.indexOf(g.id) >= 0) return; did.push(g.id); S.write('giftsDone', did.slice(-300));
      if (g.kind === 'points' || g.kind === 'embers') S.give(m.id, g.kind, g.n, g.why, 'admin');
      else if (m.guardian) S.guardian(m.id, g.why, function (x) { if (g.kind === 'auto') x.auto = g.n; else { if (g.n < (x.form | 0)) x.auto = 0; x.form = g.n; delete x.pose; } });
    });
    call('/did', { ids: j.todo.map(function (g) { return g.id; }) });
  }
  /* a short summary for the team's page: points, level and Guardian. Nothing about food, body or workouts beyond a count. */
  function report() {
    var m = S.me(); if (!m) return; var i = S.info(m.points), g = m.path === 'guardian' && m.guardian, G = window.RS_G, R = window.RS_R, dev = S.read('dev', null); if (!dev) { dev = hex(crypto.getRandomValues(new Uint8Array(8))); S.write('dev', dev); }
    var o = { dev: dev, pts: m.points || 0, tier: i.t.name, lvl: i.lvl, work: m.workouts || 0, days: (m.days || []).length, embers: m.embers || 0, g: g && G && R ? { name: g.name, sp: G.SPECIES[g.sp].n, form: Math.min(g.form | 0, G.unlocked(R.level(m).lvl)), lvl: R.level(m).lvl, auto: g.auto === 0 ? 0 : 1 } : null }, k = JSON.stringify(o);
    if (S.read('snapSent', '') !== k) call('/snap', o).then(function (x) { if (x.ok) S.write('snapSent', k); });
  }
  function nav(on) { return [['Members', 'People', 'people approve fobs pay'], ['Doors', 'Doors', 'doors fobs'], ['Bookings', 'Bookings', 'bookings hours'], ['Game', 'Guardians', 'points'], ['Money', 'Money', 'taxes'], ['Team', 'Team', '']].filter(function (n) { return n[2] ? n[2].split(' ').some(can) : data && data.me.role === 'owner'; }).map(function (n) { return { n: n[1], href: n[0] + '.dc.html', on: n[0] === on ? 'page' : 'false', bg: n[0] === on ? '#2B1D07' : '#16171B', bd: n[0] === on ? '#F5C451' : '#2A2C33', fg: n[0] === on ? '#F5C451' : '#F2F3F5' }; }); }
  function now() { return Date.now() + skew; }
  function real(d, at) { return Date.parse(d + 'T00:00:00Z') + at * 6e4 + ((data && data.behind) || 18e6); }
  function today() { return new Date(now() - ((data && data.behind) || 18e6)).toISOString().slice(0, 10); }
  window.RS_A = { can: can, staff: function () { return !!(data && data.can && data.can.length); }, owner: function () { return !!(data && data.me && data.me.role === 'owner'); }, paid: function () { return data && data.paid; }, nav: nav, on: on, token: token, sync: sync, post: post, call: call, open: open, doors: function () { return (data && data.doors) || {}; }, me: me, bookings: bookings, now: now, real: real, today: today, offline: function () { return state === 'offline'; },
    cfg: function () { return data && data.cfg; }, saveCfg: function (c) { if (data && c) data.cfg = c; return post('/a/cfg', { cfg: c }); },
    join: function (f) { return enter('/join', f); }, signIn: function (f) { return enter('/in', f); }, reset: function (f) { return enter('/reset', f); }, signOut: function () { return call('/exit', {}).then(forget); } };
  if (on) { sync(); document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') sync(); }); }
})();
