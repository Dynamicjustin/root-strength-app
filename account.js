/* Root Strength accounts: talks to the members server (tools/members/worker.js).
   Off until the server is ready for everybody. Opening the app once with ?server=1 turns it on for that phone only, ?server=0 turns it off.
   The password never leaves the phone: it is stretched here (PBKDF2, 600,000 rounds) and only the result is sent. */
(function () {
  'use strict';
  var API = window.RS_MEMBERS || 'https://root-strength-members.dynamicjustin.workers.dev', S = window.RS_S, q = /[?&]server=([01])/.exec(location.search);
  if (q) S.write('serverTest', q[1] === '1' ? 1 : null);
  var on = !!(window.RS_PAGE || S.read('serverTest', null) || window.RS_NEW && S.read('acct', null)), data = S.read('acctData', null), staff = null, skew = data ? data.skew || 0 : 0, busy = null, state = '';
  function token() { return S.read('acct', null); }
  function ping() { try { window.dispatchEvent(new Event('rs-account')); } catch (e) {} }
  function call(path, body) {
    var h = { 'Content-Type': 'application/json' }, t = token(); if (t) h.Authorization = 'Bearer ' + t;
    return fetch(API + path, { method: body === undefined ? 'GET' : 'POST', headers: h, body: body === undefined ? undefined : JSON.stringify(body), cache: 'no-store' }).then(function (r) {
      return r.json().then(function (j) { j.status = r.status; if (r.status === 401 && t) forget(); return j; });
    }).catch(function () { return { err: 'No answer. Check your internet and try again.', offline: true }; }).then(function (j) { if (j.error) j.err = j.error; return j; });
  }
  function forget() { free = false; window.RS_SVC = null; S.write('acct', null); S.write('acctData', null); data = null; staff = null; ping(); }
  function sync() {
    if (!on || !token()) return Promise.resolve(null); if (busy) return busy;
    busy = call('/me').then(function (j) {
      state = j.offline ? 'offline' : ''; if (!j.me) return null; skew = j.now - Date.now(); j.skew = skew; data = j; S.write('acctData', j);
      if (!window.RS_PAGE && linked()) { inbox(j); if (j.perks && j.perks.gear) peakGear(); paidGear(j.gear); report(); } var R = window.RS_R; if (R && JSON.stringify(S.read('realmCfg', null)) !== JSON.stringify(j.realm || null)) R.setCfg(j.realm || null); return can('bookings') ? call('/a/book').then(function (b) { if (b.bookings) staff = b.bookings; }) : null;
    }).then(function () { busy = null; ping(); cardSoon(); return data; }); return busy;
  }
  /* every change asks the server, then looks again, so the screen always shows what the server says */
  function post(path, body) { return call(path, body).then(function (j) { busy = null; return sync().then(function () { return j; }); }); }
  function hex(b) { return Array.from(new Uint8Array(b)).map(function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }
  function stretch(email, pass) {
    var e = new TextEncoder();
    return crypto.subtle.importKey('raw', e.encode(pass.normalize('NFKC')), 'PBKDF2', false, ['deriveBits']).then(function (k) { return crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: e.encode('root-strength|' + email.trim().toLowerCase()), iterations: 600000 }, k, 256); }).then(hex);
  }
  /* after signing in, open that person's own player on this phone if they have one here */
  function mine(fresh) {
    if (window.RS_PAGE || !data || !data.me) return; var low = function (t) { return String(t || '').trim().toLowerCase(); }, d = data.me, c = S.me(), first = function (x) { return low(x.first) === low(d.first); }, all = S.members().filter(function (x) { return !x.sample; });
    var pick = function (f) { return all.filter(f)[0]; }, t = pick(function (x) { return x.acct === d.id && first(x); });
    /* a brand new account: a player here with that same name is them, even if it was tied to someone else's account by mistake */
    if (!t) t = c && first(c) && (!c.acct || fresh) ? c : pick(function (x) { return first(x) && low(x.last) === low(d.last) && (!x.acct || fresh); }) || pick(function (x) { return x.acct === d.id; });
    if (!t) { if (c && fresh) S.signOut(); return; }
    if (t.acct !== d.id) S.patch(t.id, function (x) { x.acct = d.id; }); if (!c || c.id !== t.id) S.signIn(t.id);
  }
  function enter(path, f) { return stretch(f.email, f.pass).then(function (k) { var b = { email: f.email, key: k }; ['first', 'last', 'plan', 'tier', 'owner', 'code'].forEach(function (x) { if (f[x]) b[x] = f[x]; }); return call(path, b); }).then(function (j) { if (!j.token) return j; if (window.RS_PAGE) { data = null; S.write('acctData', null); S.write('serverTest', 1); } S.write('acct', j.token); return sync().then(function () { mine(path === '/join' && !f.owner); }).then(function () { return j; }); }); }
  /* the member in the shape the booking screens use */
  function me() { var m = data && data.me; return m ? { id: m.id, first: m.first, last: m.last, email: m.email, role: m.role, status: m.status, plan: m.plan, monthly: m.plan === 'month', tier: m.tier || '', sauna: m.sauna, gym: m.gym != null ? m.gym : m.plan === 'month', passes: m.passes, tokens: m.tokens, hold: m.status === 'hold', since: m.since } : null; }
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
  /* Evening Peak members get all ten pieces of gear for the Guardian they have, once. It goes straight on wherever the slot is empty. A new phone gets it again by itself */
  function peakGear() {
    var m = S.me(), g = S.read('guardian', null), R = window.RS_R, G = window.RS_G; if (!m || !g || !R || !G || !G.SPECIES[g.sp] || R.of(m).peakSet) return; var k = G.SPECIES[g.sp].k;
    R.edit(function (r) { r.peakSet = k; R.GEAR.forEach(function (it) { if (it.id.indexOf(k + '_') || it.soon) return; if (r.owned.indexOf(it.id) < 0) r.owned.push(it.id); if (!r.load[it.slot]) r.load[it.slot] = it.id; }); });
    try { window.dispatchEvent(new Event('rs-guardian')); } catch (e) {} S.ask(g.name + ' just got a full set of ' + G.SPECIES[g.sp].n + ' gear. All ten pieces are yours to keep.', 'Nice!');
  }
  /* gear they paid for, unlocked by the gym team. Kept with the account: a new phone gets it back, and gear the team took back goes away again */
  function paidGear(list) {
    var m = S.me(), g = S.read('guardian', null), R = window.RS_R, G = window.RS_G; if (!m || !g || !R || !G || !Array.isArray(list)) return; var want = [], r = R.of(m), had = r.paid || [];
    list.forEach(function (x) { R.SLOTS.forEach(function (q, i) { var sp = G.SPECIES[x.kind === 'set' ? x.n : Math.floor(x.n / 10)]; if (sp && (x.kind === 'set' || x.n % 10 === i) && want.indexOf(sp.k + '_' + q[0]) < 0) want.push(sp.k + '_' + q[0]); }); });
    var add = want.filter(function (id) { return R.get(id) && had.indexOf(id) < 0; }), gone = had.filter(function (id) { return want.indexOf(id) < 0 && (!r.peakSet || id.indexOf(r.peakSet + '_')) && !(r.buys || []).some(function (b) { return b.id === id; }); }); if (!add.length && !gone.length) return;
    R.edit(function (r) { r.paid = want; add.forEach(function (id) { var s = R.get(id).slot; if (r.owned.indexOf(id) < 0) r.owned.push(id); if (!r.load[s]) r.load[s] = id; }); r.owned = r.owned.filter(function (id) { return gone.indexOf(id) < 0; }); Object.keys(r.load).forEach(function (s) { if (gone.indexOf(r.load[s]) >= 0) delete r.load[s]; }); });
    try { window.dispatchEvent(new Event('rs-guardian')); } catch (e) {} if (add.length) S.ask(add.length === 1 ? R.get(add[0]).name + ' is unlocked. Find it under My gear.' : add.length + ' new pieces of gear are unlocked. Find them under My gear.', 'Nice!');
  }
  /* Points and levels are kept on this phone, the account is online. The two are tied together once, so somebody else signing in on this phone never gets this member's things.
     Same first name: tied by itself. A different name: the phone asks, once. */
  var asking = false;
  /* playing as one person while signed in online as another: say so, and sort it out */
  function mixed(m, theirs) {
    if (asking || window.RS_PAGE || !S.ask || !data || !document.body) return; asking = true; var n = data.me.first;
    S.ask('You\'re playing as ' + m.first + ', but this phone is still signed in online as ' + n + '.', 'Sign ' + n + ' out', function () { window.RS_A.signOut().then(function () { asking = false; window.location.hash = 'Account'; }); },
      theirs ? 'Go back to ' + theirs.first : 'Not now', function () { if (!theirs) return; asking = false; S.signIn(theirs.id); window.location.hash = 'Main'; window.location.reload(); });
  }
  function linked() {
    var m = S.me(); if (!m || !data || !data.me) return false; if (m.acct === data.me.id) return true;
    var theirs = S.members().filter(function (x) { return x.acct === data.me.id; })[0]; if (m.acct || theirs) { mixed(m, theirs); return false; }
    var tie = function () { S.patch(m.id, function (x) { x.acct = data.me.id; }); }, low = function (t) { return String(t || '').trim().toLowerCase(); };
    if (low(m.first) === low(data.me.first)) { tie(); return true; }
    var no = 'notMe.' + m.id + '.' + data.me.id; if (!asking && !S.read(no, null) && S.ask) { asking = true; var id = data.me.id; S.ask('This phone has points saved for ' + m.first + '. You are signed in as ' + data.me.first + '. Are you the same person?', 'Yes, that\'s me', function () { if (data && data.me.id === id) { tie(); sync(); } asking = false; }, 'No, sign ' + data.me.first + ' out', function () { S.write(no, 1); asking = false; if (data && data.me.id === id) window.RS_A.signOut(); }); }
    return false;
  }
  /* what the member page on the website shows: level, coin, the eight attributes, and the Guardian or avatar. Only numbers and the look, never workouts, food or body */
  var cardT = 0;
  function card() {
    if (!window.RS_NEW || window.RS_PAGE || window.RS_DEMO || !on || !token() || !linked()) return; var m = S.me(), R = window.RS_R, G = window.RS_G; if (!R || !G) return;
    var L = R.level(m), g = S.read('guardian', null), c = { pts: m.points || 0, xp: R.total(R.of(m)), lvl: { lvl: L.lvl, into: L.into, need: L.need, pct: Math.round(L.pct * 1000) / 1000 }, st: R.attrs(m).map(function (a) { return { n: a.n, l: a.lvl, p: Math.round(a.pct * 1000) / 1000 }; }), embers: m.embers || 0, work: m.workouts || 0, path: m.path || '',
      g: g ? { name: g.name, sp: g.sp, form: Math.min(g.form | 0, G.unlocked(L.lvl)), load: R.of(m).load || {} } : null, av: S.read('avatar', null) };
    /* the new XP, for whoever sees it in the app */
    var N = window.RS_XN; if (N && N.on()) { var r = N.now(), k2 = r.card.coins; c.nx = { lvl: r.card.level, tree: k2.crown ? 'Pine' : k2.tree, pre: k2.prestige, into: k2.crown ? 0 : k2.into, need: k2.crown ? 0 : k2.need, pct: k2.crown ? r.card.pine.pct : k2.pct, total: r.total, st: window.RS_XP.ATTR.map(function (a) { return { n: a[0].toUpperCase() + a.slice(1), l: Math.floor(r.card.stats[a]), p: r.card.stats[a] / 1000 }; }) }; }
    var k = data.me.id + JSON.stringify(c); if (S.read('cardSent', '') === k) return; var dev = S.read('dev', null); if (!dev) { dev = hex(crypto.getRandomValues(new Uint8Array(8))); S.write('dev', dev); }
    fetch('/_card', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token() }, body: JSON.stringify({ do: 'put', as: data.me.id, dev: dev, card: c }), cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) { if (j.ok) S.write('cardSent', k); }).catch(function () {});
  }
  function cardSoon() { clearTimeout(cardT); cardT = setTimeout(card, 2500); }
  /* a short summary for the team's page: points, level and Guardian. Nothing about food, body or workouts beyond a count. */
  function report() {
    var m = S.me(); if (!m) return; var i = S.info(m.points), g = m.path === 'guardian' && m.guardian, G = window.RS_G, R = window.RS_R, dev = S.read('dev', null); if (!dev) { dev = hex(crypto.getRandomValues(new Uint8Array(8))); S.write('dev', dev); }
    var o = { dev: dev, pts: m.points || 0, tier: i.t.name, lvl: i.lvl, work: m.workouts || 0, days: (m.days || []).length, embers: m.embers || 0, g: g && G && R ? { name: g.name, sp: G.SPECIES[g.sp].n, form: Math.min(g.form | 0, G.unlocked(R.level(m).lvl)), lvl: R.level(m).lvl, auto: g.auto === 0 ? 0 : 1 } : null }, k = JSON.stringify(o);
    if (S.read('snapSent', '') !== k) call('/snap', o).then(function (x) { if (x.ok) S.write('snapSent', k); });
  }
  function nav(on) { return [['Members', 'People', 'people approve fobs pay'], ['Refunds', 'Refunds', 'refund'], ['Doors', 'Doors', 'doors fobs'], ['Service', 'Service', 'service'], ['Bookings', 'Bookings', 'bookings hours'], ['Money', 'Money', 'taxes'], ['Promos', 'Holiday and Promotions', ''], ['Checkin', 'Check-in test', ''], ['Team', 'Team', '']].filter(function (n) { return n[0] === 'Refunds' ? can('refund') && can('people') : n[2] ? n[2].split(' ').some(can) : data && data.me.role === 'owner'; }).map(function (n) { return { n: n[1], href: n[0] + '.dc.html', on: n[0] === on ? 'page' : 'false', bg: n[0] === on ? '#2B1D07' : '#16171B', bd: n[0] === on ? '#F5C451' : '#2A2C33', fg: n[0] === on ? '#F5C451' : '#F2F3F5' }; }); }
  /* the hidden way in: hold the logo on the home screen, then the PIN. A phone signs in once, after that it only asks for the PIN.
     The server checks the PIN. It locks again on the home screen, after 5 minutes away, and when the app closes. */
  var free = false, away = 0, padEl = null;
  function isStaff() { return !!(data && data.can && data.can.length); }
  function lock() { free = false; window.RS_SVC = null; }
  function leave() { if (padEl) { padEl.remove(); padEl = null; } }
  function goTeam() { free = true; var n = nav('')[0]; window.location.hash = n ? n.href.replace('.dc.html', '') : 'Main'; }
  /* one round of 4 digits. go(pin) answers with a promise of an error message, or nothing when it is done */
  function pad(title, sub, go, forgot) {
    leave(); var pin = '', wait = false, o = document.createElement('div'); padEl = o; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', title); o.tabIndex = -1;
    o.style.cssText = 'position:fixed;inset:0;z-index:98;background:rgba(6,7,9,.96);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:24px;outline:none;font:15px/1.45 Inter,system-ui,sans-serif;color:#F2F3F5;text-align:center;touch-action:manipulation;-webkit-user-select:none;user-select:none';
    function el(tag, css, text) { var x = document.createElement(tag); x.style.cssText = css; if (text) x.textContent = text; return x; }
    o.appendChild(el('h2', "margin:0;font:800 30px/1 'Saira Condensed',sans-serif", title)); var p = el('p', 'margin:0;min-height:44px;max-width:290px;color:#C4C8D0', sub); p.setAttribute('role', 'status'); o.appendChild(p);
    var row = el('div', 'display:flex;gap:18px;padding:4px 0 8px'), dots = [0, 1, 2, 3].map(function () { var d = el('span', 'width:16px;height:16px;border-radius:8px;border:2px solid #F5C451;box-sizing:border-box'); row.appendChild(d); return d; }); o.appendChild(row);
    function draw() { dots.forEach(function (d, i) { d.style.background = i < pin.length ? '#F5C451' : 'transparent'; }); }
    function add(n) { if (wait || pin.length > 3) return; pin += n; draw(); if (pin.length < 4) return; wait = true; Promise.resolve(go(pin)).then(function (err) { if (padEl !== o) return; pin = ''; wait = false; draw(); if (err) { p.textContent = err; p.style.color = '#FFC2AC'; } }); }
    function back() { if (!wait) { pin = pin.slice(0, -1); draw(); } }
    var g = el('div', 'display:grid;grid-template-columns:repeat(3,76px);gap:14px 20px'); ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'Cancel', '0', 'Delete'].forEach(function (n) { var num = n.length === 1, b = el('button', num ? 'height:76px;border-radius:38px;border:1px solid #2A2C33;background:#16171B;color:#F2F3F5;font:600 28px Inter,system-ui,sans-serif;cursor:pointer' : 'height:76px;border:0;background:transparent;color:#C4C8D0;font:600 15px Inter,system-ui,sans-serif;cursor:pointer', n); b.type = 'button'; b.onclick = num ? function () { add(n); } : n === 'Cancel' ? leave : back; g.appendChild(b); }); o.appendChild(g);
    if (forgot) { var f = el('button', 'min-height:44px;border:0;background:transparent;color:#8ED2FF;font:600 14px Inter,system-ui,sans-serif;cursor:pointer', 'I forgot the PIN'); f.type = 'button'; f.onclick = function () { forgot(p); }; o.appendChild(f); }
    o.onkeydown = function (e) { if (/^[0-9]$/.test(e.key)) add(e.key); else if (e.key === 'Backspace') back(); else if (e.key === 'Escape') leave(); }; document.body.appendChild(o); o.focus();
  }
  /* pick a PIN: type it twice. old is the PIN it replaces, when there is one */
  function choose(role, old, done, msg) {
    var who = role === 'owner' ? 'Owner' : 'Admin'; pad('New ' + who + ' PIN', msg || (role === 'owner' ? 'Pick 4 numbers. All Owners use the same PIN.' : 'Pick 4 numbers to give to your Admin.'), function (a) {
      pad('Type it again', 'The same 4 numbers, to be sure.', function (b) { if (a !== b) return choose(role, old, done, 'Those didn\'t match. Pick 4 numbers.'); var x = { role: role, pin: a }; if (old !== undefined) x.old = old; return call('/a/pinset', x).then(function (r) { if (r.ok) { leave(); S.write('pinNew', null); if (data && data.me.role === role) data.pin = true; done(); } else choose(role, old, done, r.err || 'That didn\'t work. Try again.'); }); });
    });
  }
  function newPin(role, has, done) { if (role === 'admin' || !has) return choose(role, undefined, done); pad('Owner PIN now', 'Type the PIN you use today first.', function (p) { return call('/a/pin', { pin: p }).then(function (r) { if (r.ok) choose(role, p, done); else return r.err || 'That didn\'t work. Try again.'; }); }); }
  function setUp() { S.write('teamLink', 1); window.location.hash = 'Account'; if (!on) { S.write('serverTest', 1); window.location.reload(); } }
  function knock() {
    if (padEl) return; if (!on || !token()) return S.ask('Gym team only. Set up this phone? You only do this once.', 'Set up', setUp, 'Not now');
    if (!data) return sync().then(function () { if (data) knock(); else S.ask('No answer. Check your internet and try again.', 'OK'); }); if (!isStaff()) return S.ask('This part is for the gym team.', 'OK');
    var boss = data.me.role === 'owner'; if (boss && (!data.pin || S.read('pinNew', null))) return choose('owner', undefined, goTeam);
    pad(boss ? 'Owner PIN' : 'Admin PIN', 'Type your 4 numbers.', function (p) { return call('/a/pin', { pin: p }).then(function (r) { if (r.ok) { leave(); return sync().then(goTeam); } if (r.none) { if (boss) return choose('owner', undefined, goTeam); return 'There is no Admin PIN yet. An Owner sets it on the Team page.'; } return r.err || 'That didn\'t work. Try again.'; }); },
      function (p) { if (!boss) { p.textContent = 'Ask an Owner to set a new Admin PIN on the Team page.'; return; } leave(); S.ask('Sign in with your email and password, then pick a new PIN.', 'Sign in', function () { S.write('pinNew', 1); S.write('teamLink', 1); call('/exit', {}).then(forget).then(function () { window.location.hash = 'Account'; }); }, 'Not now'); });
  }
  function now() { return Date.now() + skew; }
  function real(d, at) { return Date.parse(d + 'T00:00:00Z') + at * 6e4 + ((data && data.behind) || 18e6); }
  function today() { return new Date(now() - ((data && data.behind) || 18e6)).toISOString().slice(0, 10); }
  /* the plans, for showing. What they really cost and allow is decided on the server (TIERS in tools/members/worker.js) */
  var PLANS = { dayf: { n: 'Day Foundation', p: 60, s: 0 }, dayg: { n: 'Day Growth', p: 80, s: 2 }, dayp: { n: 'Day Peak', p: 100, s: 8 }, evef: { n: 'Evening Foundation', p: 80, s: 0 }, eveg: { n: 'Evening Growth', p: 100, s: 2 }, evep: { n: 'Evening Peak', p: 149, s: 8 }, sauna: { n: 'Sauna Foundation', p: 99, s: 4 }, saunag: { n: 'Sauna Growth', p: 135, s: 8 }, saunap: { n: 'Sauna Peak', p: 175, s: 12 }, foundation: { n: 'Foundation', p: 70, s: 0, old: 1 }, growth: { n: 'Growth', p: 100, s: 2, old: 1 }, peak: { n: 'Peak', p: 120, s: 8, old: 1 } };
  function planName(k) { return (PLANS[k] || PLANS.dayf).n; }
  /* the "My plan" box: what they have, and one button to change it */
  function plan() {
    var m = token() && me(), a = data && data.auto, day = function (d) { return new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric' }); }; if (!m || m.role === 'owner' || m.status !== 'ok') return { planOn: false };
    return { planOn: true, planName: m.monthly ? planName(m.tier) : 'Pay as you go', planHref: a && !(a.ends) ? '/member#account' : '/pay',
      planBtn: a && a.why ? 'Change my card' : a && !a.ends ? 'Manage my membership' : m.monthly ? 'Pay or change my plan' : 'Go monthly',
      planText: !m.monthly ? 'You pay each time you book. Monthly plans start at $60.' : a && a.why ? 'Your card was declined.' : a && a.ends ? 'Ends ' + (a.next ? day(a.next) : 'when the month is up') + '.' : a ? 'Renews ' + (a.next ? day(a.next) : 'every month') + ' with your ' + a.card + '.' : data.paid ? 'Paid until ' + day(data.paid) + '.' : 'Not paid yet.' };
  }
  window.RS_A = { PLANS: PLANS, planName: planName, plan: plan, can: can, staff: isStaff, unlocked: function () { return free; }, lock: lock, knock: knock, newPin: newPin, owner: function () { return !!(data && data.me && data.me.role === 'owner'); }, paid: function () { return data && data.paid; }, dues: function () { return data && data.dues || null; }, auto: function () { return data && data.auto || null; }, rules: function () { return data && data.rules || null; }, nav: nav, on: on, token: token, sync: sync, post: post, call: call, open: open, doors: function () { return (data && data.doors) || {}; }, me: me, bookings: bookings, now: now, real: real, today: today, offline: function () { return state === 'offline'; },
    cfg: function () { return data && data.cfg; }, saveCfg: function (c) { if (data && c) data.cfg = c; return post('/a/cfg', { cfg: c }); },
    join: function (f) { return enter('/join', f); }, signIn: function (f) { return enter('/in', f); }, reset: function (f) { return enter('/reset', f); }, signOut: function () { return call('/exit', {}).then(forget); } };
  ['rs-guardian', 'rs-body', 'hashchange'].forEach(function (n) { window.addEventListener(n, cardSoon); });
  if (!window.RS_PAGE) setInterval(function () { if (document.visibilityState === 'visible') card(); }, 10000); // new gear or a new look shows on the member page within half a minute
  if (on) { sync(); document.addEventListener('visibilitychange', function () { if (document.visibilityState !== 'visible') { away = Date.now(); return; } if (free && away && Date.now() - away > 3e5) { lock(); if (/^#(Members|Person|Refunds|Doors|Bookings|Money|Team|Service)/.test(window.location.hash)) window.location.hash = 'Main'; } sync(); }); }
})();
