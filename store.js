/* Root Strength data: members, points, tokens, workouts, custom programs and the admin tools.
   IMPORTANT: everything here is saved on this phone or computer only (localStorage). To share members between phones and to open
   real doors, replace read()/write() and unlockDoor() with calls to a server that checks who is signed in as an admin. */
(function () {
  'use strict';
  var P = 'rootStrength.', KEY = P + 'members';
  function read(k, d) { try { var v = JSON.parse(localStorage.getItem(P + k)); return v == null ? d : v; } catch (e) { return d; } }
  function write(k, v) { try { if (v == null) localStorage.removeItem(P + k); else localStorage.setItem(P + k, JSON.stringify(v)); } catch (e) {} }
  function day(t) { var d = t ? new Date(t) : new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function ping() { try { window.dispatchEvent(new Event('rs-guardian')); } catch (e) {} }

  /* ---- tree tiers: the same points as the website's Rewards page ---- */
  var CYCLE = 7800;
  var TIERS = [
    ['Birch', 'Foundation', 0, '92f57202e879caad7db2e852a98bcdf1', '#E8E2B0'], ['Poplar', 'Growth', 250, 'fa84c33879bde65c6a029dc8d9857b0a', '#F2C14E'],
    ['Willow', 'Discipline', 650, '81ba67ae6c69c9cb5b2f3f4f6b5b2c8e', '#9BE04A'], ['Spruce', 'Consistency', 1200, '1136786e99955c21362c02776992450b', '#6FCBFF'],
    ['Ash', 'Performance', 2000, '0fb1c5f840b3bd7a58cd55229226851a', '#B6EA5A'], ['Maple', 'Resilience', 3000, '351aec00c050f8ee0fbaab49bca1d42d', '#FF6A45'],
    ['Oak', 'Mastery', 4300, '7aca924c3b0ca9e3963071843a53cc46', '#E9A84A'], ['Cedar', 'Elite', 5900, 'd664a9e6ef0dae024e6b87be4638ab31', '#B38CFF']
  ].map(function (t, i) { return { i: i, name: t[0], word: t[1], min: t[2], src: 'assets/' + t[3] + '.webp', c: t[4], r: ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'][i] }; });
  /* A level is one filled tier: 8 tiers x 8 cycles = 64. */
  function info(pts) {
    pts = Math.max(0, pts | 0);
    var cyc = Math.min(8, Math.floor(pts / CYCLE)), done = cyc >= 8, inC = done ? CYCLE : pts - cyc * CYCLE, ti = 7;
    if (!done) while (ti > 0 && TIERS[ti].min > inC) ti--;
    var t = TIERS[ti], end = ti < 7 ? TIERS[ti + 1].min : CYCLE;
    return { pts: pts, lvl: done ? 64 : cyc * 8 + ti, prestige: cyc, cycle: Math.min(8, cyc + 1), inCycle: inC, t: t, ti: ti, end: end, left: Math.max(0, end - inC), pct: done ? 1 : (inC - t.min) / (end - t.min), next: done ? 'the Boreal Crown' : ti < 7 ? TIERS[ti + 1].name : 'Prestige ' + (cyc + 1), crown: done };
  }

  /* ---- members ---- */
  function members() { return read('members', []); }
  function saveAll(a) { write('members', a); }
  function get(id) { return members().filter(function (m) { return m.id === id; })[0] || null; }
  function put(m) { var a = members(), i = a.findIndex(function (x) { return x.id === m.id; }); if (i < 0) a.push(m); else a[i] = m; saveAll(a); return m; }
  function patch(id, f) { var m = get(id); if (!m) return null; f(m); return put(m); }
  function blank(first, last, user) {
    return { id: 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), first: first, last: last || '', user: user, joined: new Date().toISOString(), path: null, points: 0, tokens: 0, passes: 0,
      paid: null, plan: '', days: [day()], embers: 0, log: [], hist: {}, workouts: 0, access: false, guardian: null, avatar: null };
  }
  function suggestUser(first, last) { return ((first || '') + (last ? '.' + last : '')).toLowerCase().replace(/[^a-z0-9.]/g, '').replace(/^\.+|\.+$/g, ''); }
  function byUser(u) { u = (u || '').trim().toLowerCase(); return members().filter(function (m) { return m.user === u; })[0] || null; }
  /* the signed-in member. Older saved profiles are turned into members the first time. */
  function me() {
    var p = read('profile', null); if (!p || !p.first) return null;
    var m = p.id && get(p.id);
    if (!m) {
      var u = p.user || suggestUser(p.first, p.last) || 'member', b = u, n = 2; while (byUser(u)) u = b + n++;
      m = blank(p.first, p.last, u); if (p.joined) m.joined = p.joined;
      m.path = p.path || (read('guardian', null) ? 'guardian' : null);
      m.guardian = read('guardian', null); m.avatar = read('avatar', null); put(m);
      p.id = m.id; p.user = m.user; write('profile', p);
    }
    return m;
  }
  function seen() { var m = me(); if (m && m.days.indexOf(day()) < 0) patch(m.id, function (x) { x.days.push(day()); }); return m; }
  function join(first, last, user) { var m = put(blank(first, last, user.trim().toLowerCase())); signIn(m.id); return m; }
  function signIn(id) {
    keep(); var m = get(id); if (!m) return;
    write('profile', { id: m.id, first: m.first, last: m.last, user: m.user, since: new Date(m.joined).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) });
    write('guardian', m.guardian); write('avatar', m.avatar); write('session', null); ping();
  }
  /* copies the open Guardian and avatar onto the member record */
  function keep() { var p = read('profile', null); if (!p || !p.id) return; patch(p.id, function (m) { m.guardian = read('guardian', null); m.avatar = read('avatar', null); }); }
  function signOut() { keep(); ['profile', 'guardian', 'avatar', 'session'].forEach(function (k) { write(k, null); }); }
  function setPath(p) { var m = me(); if (m) patch(m.id, function (x) { x.path = p; }); ping(); }
  function setFocus(k) { var m = me(); if (m) patch(m.id, function (x) { x.focus = k; }); ping(); } // the training an avatar earns its extra 25% on, named by the matching tree
  function path() { var m = me(); return m && m.path; }

  /* ---- points, tokens and passes ---- */
  var KINDS = { points: ['Points', 'point', 'points'], tokens: ['Sauna tokens', 'sauna token', 'sauna tokens'], passes: ['Free drop-ins', 'free drop-in', 'free drop-ins'], embers: ['Embers', 'ember', 'embers'] };
  function say(kind, n) { return n.toLocaleString('en-US') + ' ' + KINDS[kind][Math.abs(n) === 1 ? 1 : 2]; }
  function syncGuardian() {} // Guardian levels come from the Eight Paths now (realm.js); points only move the coins
  function give(id, kind, n, why, by) {
    n = Math.round(Number(n) || 0); if (!n || !KINDS[kind]) return null;
    var r = patch(id, function (m) {
      var was = m[kind] || 0, now = Math.max(0, was + n); m[kind] = now;
      m.log.unshift({ t: Date.now(), kind: kind, n: now - was, why: why || '', by: by || 'app', seen: by !== 'admin' }); m.log = m.log.slice(0, 300); syncGuardian(m);
    }); ping(); return r;
  }
  function undo(id, t) { var m = get(id), e = m && m.log.filter(function (x) { return x.t === t && !x.undone; })[0]; if (!e) return; patch(id, function (x) { x[e.kind] = Math.max(0, x[e.kind] - e.n); x.log.forEach(function (l) { if (l.t === t) { l.undone = true; l.seen = true; } }); syncGuardian(x); }); ping(); }
  function gifts() { var m = me(); return m ? m.log.filter(function (l) { return !l.seen && !l.undone; }) : []; }
  function giftsSeen() { var m = me(); if (m) patch(m.id, function (x) { x.log.forEach(function (l) { l.seen = true; }); }); }

  /* ---- workouts ---- */
  function unit() { return read('unit', 'lb'); }
  function setUnit(u) { write('unit', u); }
  function dist() { return read('dist', 'km'); }
  function setDist(u) { write('dist', u); }
  function toLb(w, u) { return u === 'kg' ? w * 2.20462 : w; }
  function show(lb, u) { return u === 'kg' ? Math.round(lb / 2.20462 * 2) / 2 : Math.round(lb * 2) / 2; }
  function last(ex) { var m = me(), h = m && m.hist[ex]; return h && h.length ? h[h.length - 1] : null; }
  function best(ex) { var m = me(), b = 0; ((m && m.hist[ex]) || []).forEach(function (h) { h.sets.forEach(function (s) { if (s.r > 0 && s.w > b) b = s.w; }); }); return b; }
  function prev(ex, i) { var h = last(ex); return h ? h.sets[Math.min(i, h.sets.length - 1)] : null; }
  function start(name, items, prog) {
    var s = { name: name, prog: prog || null, start: Date.now(), ex: items.map(function (d) { return { id: d.id, rest: d.rest, goal: d.reps, sets: Array.apply(null, Array(Math.max(1, d.sets))).map(function () { return { w: '', r: '', done: false }; }) }; }) };
    write('session', s); return s;
  }
  function finish(s) {
    var m = me(); if (!m) return null;
    var u = unit(), before = info(m.points), done = 0, vol = 0, pbs = [], logs = {};
    s.ex.forEach(function (e) {
      var x = window.RS_X.get(e.id), sets = e.sets.filter(function (q) { return q.done; }).map(function (q) { 
        var o = { w: toLb(parseFloat(q.w) || 0, u), r: x.t === 'min' ? window.RS_X.mins(q.r) : parseFloat(q.r) || 0 };
        (x.ln || '').split('').forEach(function (k) { var v = parseFloat(q[k]) || 0; if (v) o[k] = k === 'd' && dist() === 'mi' ? v * 1.609344 : v; }); return o; });
      if (!sets.length) return; done += sets.length;
      var b = best(e.id), top = 0; sets.forEach(function (q) { if (!x.t) { vol += q.w * q.r; if (q.r > 0) top = Math.max(top, q.w); } });
      if (!x.t && b > 0 && top > b + 0.01 && pbs.indexOf(e.id) < 0) pbs.push(e.id);
      logs[e.id] = (logs[e.id] || []).concat(sets);
    });
    var isNew = Object.keys(logs).filter(function (k) { return !(m.hist[k] && m.hist[k].length); });
    if (!done) return null;
    var g = m.path === 'guardian' && read('guardian', null), tr = g && window.RS_G ? window.RS_G.SPECIES[g.sp].k : m.path === 'avatar' ? m.focus || '' : '', B = window.RS_G ? window.RS_G.BONUS : 0.25, lines = [], mon = day().slice(0, 7);
    var today = m.log.some(function (l) { return l.why === 'Workout logged' && !l.undone && day(l.t) === day(); });
    if (!today) lines.push(['Workout logged', 10]); else lines.push(['Workout logged (counts once a day)', 0]);
    var used = m.log.filter(function (l) { return l.why.indexOf('Personal best') === 0 && !l.undone && day(l.t).slice(0, 7) === mon; }).length;
    pbs.forEach(function (id) { if (used++ < 4) lines.push(['Personal best: ' + window.RS_X.get(id).name, 25]); });
    var base = lines.reduce(function (a, l) { return a + l[1]; }, 0);
    // Oak earns extra on lifting and personal bests, Spruce on every logged workout. An avatar earns the same on the training focus the member picked
    var bonus = tr === 'oak' ? Math.round(base * B) : tr === 'spruce' && !today ? Math.round(10 * B) : 0;
    patch(m.id, function (x) { Object.keys(logs).forEach(function (k) { x.hist[k] = (x.hist[k] || []).concat([{ d: day(), sets: logs[k] }]).slice(-30); }); x.workouts++; if (x.days.indexOf(day()) < 0) x.days.push(day()); if (s.prog) { x.next = x.next || {}; x.next[s.prog.id] = s.prog.day + 1; } });
    lines.forEach(function (l) { if (l[1]) give(m.id, 'points', l[1], l[0], 'app'); });
    if (bonus) { var bn = window.RS_G.SPECIES.filter(function (q) { return q.k === tr; })[0].tr + (g ? ' Guardian bonus' : ' focus bonus'); lines.push([bn, bonus]); give(m.id, 'points', bonus, bn, 'app'); }
    var win = { name: s.name, mins: Math.max(1, Math.round((Date.now() - s.start) / 60000)), sets: done, vol: Math.round(show(vol, u)), unit: u, pbs: pbs, lines: lines, total: base + bonus, before: before.pts, after: before.pts + base + bonus };
    win.xp = window.RS_R ? window.RS_R.workout(s, logs, pbs, isNew) : [];
    write('win', win); write('session', null); return win;
  }

  /* ---- custom programs ---- */
  function customs() { var m = me(); return (m && m.programs) || []; }
  function saveCustom(p) { var m = me(); if (!m) return; patch(m.id, function (x) { x.programs = (x.programs || []).filter(function (q) { return q.id !== p.id; }).concat([p]); }); }
  function dropCustom(id) { var m = me(); if (m) patch(m.id, function (x) { x.programs = (x.programs || []).filter(function (q) { return q.id !== id; }); if (x.program === id) x.program = null; }); }
  function program(id) { return window.RS_X.PROGRAMS.concat(customs()).filter(function (p) { return p.id === id; })[0] || null; }
  function setProgram(id) { var m = me(); if (m) patch(m.id, function (x) { x.program = id; }); }
  function current() { var m = me(), p = m && m.program && program(m.program); if (!p) return null; return { p: p, day: ((m.next && m.next[p.id]) || 0) % p.days.length }; }

  /* ---- admin ---- */
  function hash(pin) { var salt = read('adminSalt', null); if (!salt) { salt = Array.from(crypto.getRandomValues(new Uint8Array(12))).join('.'); write('adminSalt', salt); } return crypto.subtle.digest('SHA-256', new TextEncoder().encode(salt + '|' + pin)).then(function (b) { return Array.from(new Uint8Array(b)).map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join(''); }); }
  var admin = { hasPin: function () { return !!read('adminPin', null); }, setPin: function (p) { return hash(p).then(function (h) { write('adminPin', h); }); }, check: function (p) { return hash(p).then(function (h) { return h === read('adminPin', null); }); }, open: false };
  /* staff changes: every one is written on the member's record, so it shows under Activity in Admin */
  function staff(id, what, f) { var r = patch(id, function (m) { f && f(m); m.staff = [{ t: Date.now(), what: what }].concat(m.staff || []).slice(0, 100); }); ping(); return r; }
  /* changes a member's Guardian. The signed-in member's Guardian also has its own saved copy, so both are changed. */
  function guardian(id, what, f) { var p = read('profile', null), live = p && p.id === id && read('guardian', null); if (live) { f(live); write('guardian', live); } return staff(id, what, function (m) { if (live) m.guardian = live; else if (m.guardian) f(m.guardian); }); }
  /* Restricting only blocks Scan in inside this app. A real key fob keeps working until UniFi Access is connected. */
  function restrict(id, why) { return staff(id, why ? 'Access restricted: ' + why : 'Access given back', function (m) { m.hold = why ? { t: Date.now(), why: why } : null; }); }
  /* No door system is connected yet. This records the request and says so; it never claims that a door opened. */
  function unlockDoor(id, door) { var h = get(id); if (h && h.hold) return { ok: false, connected: false, held: true }; patch(id, function (m) { m.doorLog = [{ t: Date.now(), door: door, ok: false }].concat(m.doorLog || []).slice(0, 50); }); return { ok: false, connected: false }; }
  function addSamples() {
    [['Sample', 'Oakley', 'guardian', 0, 740, 2, true], ['Sample', 'Riley', 'avatar', null, 2480, 5, true], ['Sample', 'Frost', 'guardian', 4, 1310, 0, false]].forEach(function (s, i) {
      if (byUser('sample' + (i + 1))) return; var m = blank(s[0], s[1], 'sample' + (i + 1)); m.sample = true; m.path = s[2]; m.points = s[4]; m.tokens = s[5]; m.paid = s[6]; m.plan = 'Sample plan'; m.workouts = 6 + i * 5; m.joined = new Date(Date.now() - (20 + i * 31) * 864e5).toISOString();
      m.days = Array.apply(null, Array(8 + i * 6)).map(function (_, k) { return day(Date.now() - k * 2 * 864e5); }); if (s[3] != null) m.guardian = { v: 3, sp: s[3], name: s[1], lvl: 0, form: 0, auto: 1 };
      if (s[2] === 'avatar') m.avatar = { v: 2, g: 'f', face: 'face3', skin: '#DDB088', eye: '#5A3520', hair: 'ponytail', hairC: '#3B2416', build: 'athletic', top: 'tank', topC: '#E0361C', bot: 'leggings', botC: '#1E1F24', shoe: 'runner', shoeC: '#F2F0EC', lips: 'smile' };
      put(m);
    });
  }
  function remove(id) { saveAll(members().filter(function (m) { return m.id !== id; })); write('food.' + id, null); }

  /* ---- sound ---- */
  var ac = null;
  function ctx() { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch (e) {} return ac; }
  function tone(f, at, len, vol, type) { var a = ctx(); if (!a) return; var o = a.createOscillator(), g = a.createGain(), t = a.currentTime + at; o.type = type || 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + len + 0.05); }
  var sound = {
    on: function () { return read('sound', true); }, set: function (v) { write('sound', v); }, wake: ctx,
    chime: function () { if (!sound.on()) return; [[880, 0], [1318.5, 0.09], [1760, 0.18]].forEach(function (n) { tone(n[0], n[1], 0.7, 0.16); tone(n[0] * 2.01, n[1], 0.35, 0.04); }); },
    alarm: function () { try { navigator.vibrate && navigator.vibrate([250, 120, 250, 120, 400]); } catch (e) {} if (!sound.on()) return; for (var i = 0; i < 3; i++) { tone(988, i * 0.42, 0.16, 0.22, 'triangle'); tone(1318.5, i * 0.42 + 0.16, 0.2, 0.22, 'triangle'); } },
    tick: function () { if (sound.on()) tone(740, 0, 0.08, 0.08, 'triangle'); },
    rumble: function () { var a = ctx(); if (!a || !sound.on()) return; var o = a.createOscillator(), g = a.createGain(), t = a.currentTime; o.type = 'sawtooth'; o.frequency.setValueAtTime(42, t); o.frequency.exponentialRampToValueAtTime(150, t + 1.8); var f = a.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 320; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.22, t + 1.7); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.95); o.connect(f); f.connect(g); g.connect(a.destination); o.start(t); o.stop(t + 2); },
    fanfare: function () { if (!sound.on()) return; [[523.25, 0], [659.25, 0.12], [783.99, 0.24], [1046.5, 0.38], [1318.5, 0.38], [1568, 0.52]].forEach(function (n) { tone(n[0], n[1], 1.3, 0.13, 'triangle'); tone(n[0] * 2, n[1], 0.9, 0.04); }); }
  };
  /* in-app question box. no is optional: leave it out for a plain message. */
  function ask(text, yes, cb, no, noCb) {
    var o = document.createElement('div'), prev = document.activeElement; o.setAttribute('role', 'alertdialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', text);
    o.style.cssText = 'position:fixed;inset:0;z-index:99;background:rgba(4,5,7,.78);display:flex;align-items:center;justify-content:center;padding:24px;font:16px/1.45 Inter,system-ui,sans-serif;color:#F2F3F5';
    var b = document.createElement('div'); b.style.cssText = 'width:100%;max-width:330px;box-sizing:border-box;background:#16171B;border:1px solid #3A3C44;border-radius:22px;padding:22px 20px 18px;box-shadow:0 20px 60px #000;display:flex;flex-direction:column;gap:18px'; var p = document.createElement('p'); p.style.margin = '0'; p.textContent = text; b.appendChild(p);
    var r = document.createElement('div'); r.style.cssText = 'display:flex;gap:10px'; b.appendChild(r);
    function btn(t, css, fn) { var q = document.createElement('button'); q.type = 'button'; q.textContent = t; q.style.cssText = 'flex:1;min-height:48px;border-radius:24px;font:700 15px Inter,system-ui,sans-serif;cursor:pointer;' + css; q.onclick = function () { o.remove(); prev && prev.focus && prev.focus(); fn && fn(); }; r.appendChild(q); return q; }
    if (cb) btn(no || 'Cancel', 'border:1px solid #3A3C44;background:transparent;color:#F2F3F5', noCb); var y = btn(yes || 'OK', 'border:0;background:#E0361C;color:#fff', cb); o.appendChild(b); o.onkeydown = function (e) { if (e.key === 'Escape') { o.remove(); } }; document.body.appendChild(o); y.focus(); return o;
  }
  window.RS_S = { ask: ask, read: read, write: write, day: day, CYCLE: CYCLE, TIERS: TIERS, info: info, members: members, get: get, patch: patch, me: me, seen: seen, join: join, byUser: byUser, suggestUser: suggestUser, signIn: signIn, signOut: signOut, keep: keep, setPath: setPath, setFocus: setFocus, path: path,
    KINDS: KINDS, say: say, give: give, undo: undo, gifts: gifts, giftsSeen: giftsSeen, unit: unit, setUnit: setUnit, dist: dist, setDist: setDist, show: show, toLb: toLb, last: last, best: best, prev: prev, start: start, finish: finish,
    customs: customs, saveCustom: saveCustom, dropCustom: dropCustom, program: program, setProgram: setProgram, current: current, admin: admin, staff: staff, guardian: guardian, restrict: restrict, unlockDoor: unlockDoor, addSamples: addSamples, remove: remove, sound: sound,
    nav: function (k, v) { try { if (v === undefined) return sessionStorage.getItem('rs.' + k); sessionStorage.setItem('rs.' + k, v); } catch (e) { return null; } } };
  if (me()) { seen(); var m0 = me(), g0 = read('guardian', null); if (g0) { syncGuardian(m0); keep(); } }
})();
