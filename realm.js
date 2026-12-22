/* Root Strength: The Boreal Realm.
   The gear, the Eight Paths (attributes), Guardian levels 0-100, Guardian Power, embers and the shop.
   The Guardian pictures are never changed: accessories are separate pictures drawn over (or behind) them.
   IMPORTANT: like store.js, everything is saved on this phone or computer only. Awards, purchases and rankings need checking on a server
   before they are used for real money or shared leaderboards. */
(function () {
  'use strict';
  var S = window.RS_S, G = window.RS_G, D = window.RS_RD, SP = G.SPECIES;
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  /* ---------- settings (all can be changed on the Admin screen) ---------- */
  var PATHS = [
    { k: 'strength', n: 'Strength', sp: 0, share: 0.41 }, { k: 'endurance', n: 'Endurance', sp: 1, share: 0.10 },
    { k: 'consistency', n: 'Consistency', sp: 2, share: 0.19 }, { k: 'recovery', n: 'Recovery', sp: 3, share: 0.075 },
    { k: 'discipline', n: 'Discipline', sp: 4, share: 0.105 }, { k: 'balance', n: 'Balance', sp: 5, share: 0.05 },
    { k: 'adaptability', n: 'Adaptability', sp: 6, share: 0.025 }, { k: 'growth', n: 'Growth', sp: 7, share: 0.045 }];
  PATHS.forEach(function (p) { p.c = SP[p.sp].c; p.tree = SP[p.sp].n; });
  var PI = {}; PATHS.forEach(function (p, i) { PI[p.k] = i; });
  /* what each finished activity is worth: [label, path, XP, most per day, most per week, most per month] */
  var ACTS = {
    strength: ['Strength workout', 'strength', 240, 1, 5, 0], cardio: ['Cardio session', 'endurance', 160, 1, 4, 0], recovery: ['Sauna or recovery', 'recovery', 120, 1, 4, 0],
    attendance: ['Trained 3 days this week', 'consistency', 200, 1, 1, 0], month: ['12 training days this month', 'consistency', 500, 1, 1, 1],
    plan: ['Workout logged and finished', 'discipline', 60, 1, 5, 0], mobility: ['Mobility session', 'balance', 80, 1, 3, 0], balanced: ['Balanced week', 'balance', 80, 1, 1, 0],
    newex: ['Tried something new', 'adaptability', 40, 3, 3, 0], pb: ['Personal record', 'growth', 300, 1, 2, 4], anniversary: ['Membership anniversary', 'consistency', 1000, 1, 1, 1], challenge: ['Challenge completed', 'growth', 300, 2, 3, 0], community: ['Community spirit', null, 50, 2, 4, 0]
  };
  var DEF = { weekCap: 2800, selfPct: 100, emberPer: 4, starter: 600, prices: { Common: 300, Rare: 650, Epic: 1300, Legendary: 2600 }, week: 1610, gearCap: 5, acts: {} };
  Object.keys(ACTS).forEach(function (k) { DEF.acts[k] = ACTS[k][2]; });
  function cfg() { var c = S.read('realmCfg', null) || {}; return Object.assign({}, DEF, c, { prices: Object.assign({}, DEF.prices, c.prices), acts: Object.assign({}, DEF.acts, c.acts) }); }
  function setCfg(c) { S.write('realmCfg', c); cumCache = null; }

  /* ---------- levels 0-100 ----------
     Weeks of regular training each level takes. Regular training reaches level 20 in about 5 months, 45 in 12, 75 in 30 and 100 in 60.
     The weekly limit means even the most dedicated member needs about 36 months. */
  var AT = G.AT, cumCache = null;
  function cum() {
    if (cumCache) return cumCache;
    var w = cfg().week, a = [0], c = 0;
    for (var l = 0; l < 100; l++) { c += l < 20 ? 0.9 + 0.35 * l / 19 : l < 45 ? 1.2 + 0.03 * (l - 20) / 24 : l < 75 ? 1.3 + 2.6 * (l - 45) / 29 : 3.9 + 2.6 * (l - 75) / 24; a.push(Math.round(c * w / 10) * 10); }
    return (cumCache = a);
  }
  function levelOf(xp, share) {
    var a = cum(), s = share || 1, l = 0; while (l < 100 && xp >= a[l + 1] * s) l++;
    var lo = a[l] * s, hi = l < 100 ? a[l + 1] * s : lo;
    return { lvl: l, into: Math.round(xp - lo), need: Math.round(hi - lo), pct: l >= 100 ? 1 : clamp((xp - lo) / (hi - lo || 1), 0, 1), next: Math.round(hi) };
  }
  var fromOld = G.fromOld;

  /* ---------- each member's realm record ---------- */
  function fresh(m) {
    var old = S.info(m.points || 0).lvl, base = cum()[fromOld(old)] || 0, r = { v: 1, xp: {}, com: 0, log: [], owned: [], load: {}, ach: {}, pub: false, chal: [], mute: [] };
    PATHS.forEach(function (p) { r.xp[p.k] = base ? Math.ceil(base * p.share) + 1 : 0; });
    var g = m.guardian || (cur(m) && S.read('guardian', null));
    m.embers = (m.embers || 0) + cfg().starter + Math.round((m.points || 0) / 2);
    if (g && g.sp < 7) r.owned.push(SP[g.sp].k + '_greaves');
    return r;
  }
  function cur(m) { var p = S.read('profile', null); return !!(p && m && p.id === m.id); }
  function of(m) { if (!m) return null; if (!m.realm) { S.patch(m.id, function (x) { x.realm = fresh(x); m.embers = x.embers; m.realm = x.realm; }); } return m.realm; }
  function mine() { var m = S.me(); return m && of(m); }
  function edit(f, id) { var m = id ? S.get(id) : S.me(); if (!m) return null; of(m); return S.patch(m.id, function (x) { f(x.realm, x); }); }
  function total(r) { return PATHS.reduce(function (a, p) { return a + (r.xp[p.k] || 0); }, r.com || 0); }
  function level(m) { var r = of(m); return levelOf(total(r)); }

  /* ---------- awards: once per real thing, with day, week and month limits ---------- */
  function wk(t) { var d = new Date(t || Date.now()); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return S.day(d); }
  function award(id, act, o) {
    o = o || {}; var A = ACTS[act], c = cfg(), res = null, now = Date.now(); if (!A) return null;
    edit(function (r, m) {
      var L = r.log, w = wk(), d = S.day(), mo = d.slice(0, 7), same = L.filter(function (l) { return l.a === act; });
      if (o.ref && same.some(function (l) { return l.ref === o.ref; })) return;
      if (same.filter(function (l) { return S.day(l.t) === d; }).length >= A[3] || (A[4] && same.filter(function (l) { return wk(l.t) === w; }).length >= A[4]) || (A[5] && same.filter(function (l) { return S.day(l.t).slice(0, 7) === mo; }).length >= A[5])) return;
      var path = o.path || A[1], xp = o.xp != null ? o.xp : c.acts[act];
      if (o.self) xp = Math.round(xp * c.selfPct / 100);
      var used = L.reduce(function (s, l) { return s + (wk(l.t) === w ? l.n : 0); }, 0); xp = act === 'anniversary' ? xp : Math.min(xp, Math.max(0, c.weekCap - used));
      var was = levelOf(total(r)).lvl;
      if (path) r.xp[path] = (r.xp[path] || 0) + xp; else r.com = (r.com || 0) + xp;
      var em = Math.round(xp / c.emberPer * (1 + (path ? bonus(r)[path] : 0) / 100)); m.embers = (m.embers || 0) + em;
      var e = { t: now, a: act, p: path, n: xp, w: o.why || A[0], ref: o.ref || '', s: o.self ? 1 : 0, em: em }; L.unshift(e); r.log = L.slice(0, 600);
      res = { label: e.w, path: path, n: xp, embers: em, was: was, lvl: levelOf(total(r)).lvl, capped: xp < c.acts[act] && !o.self && o.xp == null };
    }, id);
    if (res) sync(id);
    return res;
  }
  /* weekly and monthly awards, worked out from finished activities (never from bookings or opening the app) */
  function rollup(id) {
    var m = id ? S.get(id) : S.me(); if (!m) return []; var r = of(m), w = wk(), mo = S.day().slice(0, 7), out = [], add = function (x) { if (x) out.push(x); };
    var real = r.log.filter(function (l) { return /^(strength|cardio|recovery|mobility)$/.test(l.a); }), inW = real.filter(function (l) { return wk(l.t) === w; });
    var days = function (a) { var o = {}; a.forEach(function (l) { o[S.day(l.t)] = 1; }); return Object.keys(o).length; }, has = function (k) { return inW.some(function (l) { return l.a === k; }); };
    if (days(inW) >= 3) add(award(m.id, 'attendance', { ref: w }));
    if (has('strength') && has('cardio') && (has('recovery') || has('mobility'))) add(award(m.id, 'balanced', { ref: w }));
    if (days(real.filter(function (l) { return S.day(l.t).slice(0, 7) === mo; })) >= 12) add(award(m.id, 'month', { ref: mo }));
    var yrs = Math.floor((Date.now() - new Date(m.joined)) / 31557600000); if (yrs > 0) add(award(m.id, 'anniversary', { ref: 'y' + yrs }));
    return out;
  }
  /* called when a workout is finished in the app */
  function workout(s, logs, pbs, isNew) {
    var m = S.me(); if (!m) return []; var X = window.RS_X, g = {}, out = [], add = function (x) { if (x) out.push(x); };
    Object.keys(logs).forEach(function (id) { var x = X.get(id), k = x && x.g === 'Cardio' ? 'cardio' : x && x.g === 'Recovery' ? 'mobility' : 'strength'; g[k] = 1; });
    var ref = 'w' + s.start; Object.keys(g).forEach(function (k) { add(award(m.id, k, { ref: ref })); });
    add(award(m.id, 'plan', { ref: ref, why: s.prog ? 'Program day finished' : null }));
    isNew.slice(0, 3).forEach(function (id) { add(award(m.id, 'newex', { ref: 'x' + id, why: 'First time: ' + X.get(id).name })); });
    pbs.slice(0, 1).forEach(function (id) { add(award(m.id, 'pb', { ref: ref + id, why: 'Personal record: ' + X.get(id).name })); });
    out = out.concat(rollup(m.id)); badges(m.id); return out;
  }
  /* sauna, cardio or stretching done away from the workout logger: the member says it happened, so it is marked self-logged */
  function selfLog(act) { var m = S.me(), a = award(m.id, act, { self: true, ref: act + S.day() }), out = a ? [a] : []; if (a) out = out.concat(rollup(m.id)); badges(m.id); return out; }
  function sync(id) { // keeps the saved Guardian's level the same as the member's level
    var m = id ? S.get(id) : S.me(); if (!m) return; var L = level(m).lvl;
    S.patch(m.id, function (x) { if (x.guardian) { x.guardian.lvl = L; x.guardian.v = 3; } });
    if (cur(m)) { var g = S.read('guardian', null); if (g && (g.lvl !== L || g.v !== 3)) { if (g.v !== 3) g.form = g.form | 0; g.lvl = L; g.v = 3; S.write('guardian', g); } }
  }

  /* ---------- the gear ---------- */
  var SLOTS = [['crown', 'Crown', 'Legendary', 5, null], ['armour', 'Armour', 'Legendary', 5, 'discipline'], ['gauntlets', 'Gauntlets', 'Common', 2, 'strength'], ['greaves', 'Greaves', 'Common', 2, 'endurance'], ['shield', 'Shield', 'Epic', 4, 'balance'],
    ['amulet', 'Amulet', 'Rare', 3, 'recovery'], ['ring', 'Ring', 'Rare', 2, 'consistency'], ['cloak', 'Cloak', 'Epic', 3, 'adaptability'], ['blade', 'Blade', 'Epic', 4, 'strength'], ['lantern', 'Relic', 'Rare', 3, 'growth']];
  var SN = {}; SLOTS.forEach(function (s, i) { SN[s[0]] = i; });
  var RARE = { Common: '#C4C8D0', Rare: '#4CB8FF', Epic: '#C58BFF', Legendary: '#F5C451' };
  var GEAR = [], BY = {};
  SP.forEach(function (s, i) {
    SLOTS.forEach(function (q) {
      var id = s.k + '_' + q[0], d = D.G[id], b = {}, p = PATHS[i].k; b[p] = q[3]; if (q[4] && q[4] !== p) b[q[4]] = 1;
      var it = { id: id, sp: i, slot: q[0], slotN: q[1], rare: q[2], rc: RARE[q[2]], name: d ? d[0] : 'Maple ' + q[1], lore: d ? d[1] : 'Still being forged. The Maple collection is on its way.', b: b, soon: !d, c: s.c, need: q[2] === 'Legendary' ? 10 : q[2] === 'Epic' ? 5 : 0, img: 'gear/' + id + '.webp', thumb: 'gear/t_' + id + '.webp' };
      GEAR.push(it); BY[id] = it;
    });
  });
  function price(it) { return cfg().prices[it.rare]; }
  function sets(r) { var n = {}; Object.keys(r.load).forEach(function (s) { var it = BY[r.load[s]]; if (it) n[it.sp] = (n[it.sp] || 0) + 1; }); return Object.keys(n).map(function (k) { var c = n[k]; return { sp: +k, n: c, b: c >= 10 ? 5 : c >= 6 ? 3 : c >= 3 ? 2 : 0 }; }).sort(function (a, b) { return b.n - a.n; }); }
  function bonus(r) { // percent added by gear, shown separately from what was earned
    var o = {}; PATHS.forEach(function (p) { o[p.k] = 0; });
    Object.keys(r.load || {}).forEach(function (s) { var it = BY[r.load[s]]; if (it) Object.keys(it.b).forEach(function (k) { o[k] += it.b[k]; }); });
    sets({ load: r.load || {} }).forEach(function (q) { o[PATHS[q.sp].k] += q.b; }); return o;
  }
  function owns(id, r) { return (r || mine() || { owned: [] }).owned.indexOf(id) >= 0; }
  function canBuy(id) { var m = S.me(), it = BY[id]; if (!m || !it || it.soon) return { ok: false, why: 'Coming soon' }; if (owns(id)) return { ok: false, why: 'Owned' }; var L = level(m).lvl; if (L < it.need) return { ok: false, why: 'Unlocks at level ' + it.need, lock: true }; if ((m.embers || 0) < price(it)) return { ok: false, why: (price(it) - (m.embers || 0)).toLocaleString('en-US') + ' more embers needed' }; return { ok: true }; }
  function buy(id) { var q = canBuy(id); if (!q.ok) return q; edit(function (r, m) { m.embers -= price(BY[id]); r.owned.push(id); r.buys = (r.buys || []).concat([{ t: Date.now(), id: id, p: price(BY[id]) }]).slice(-200); }); badges(); ping(); return { ok: true }; }
  function equip(id) { var it = BY[id]; if (!it || !owns(id)) return false; edit(function (r) { r.load[it.slot] = id; }); badges(); ping(); return true; }
  function remove(slot) { edit(function (r) { delete r.load[slot]; }); ping(); }
  function ping() { try { window.dispatchEvent(new Event('rs-guardian')); } catch (e) {} }

  /* ---------- Guardian Power: mostly real-life progress. Gear can add only a few percent. ---------- */
  function attrs(m) { var r = of(m), b = bonus(r); return PATHS.map(function (p) { var L = levelOf(r.xp[p.k] || 0, p.share); return { p: p, k: p.k, n: p.n, tree: p.tree, c: p.c, lvl: L.lvl, xp: r.xp[p.k] || 0, pct: L.pct, need: L.need, into: L.into, bonus: b[p.k] }; }); }
  function power(m) { var r = of(m), L = level(m).lvl, A = attrs(m), sum = 0, plus = 0; A.forEach(function (a) { sum += a.lvl; plus += a.lvl * a.bonus / 100; }); var base = 100 + L * 12 + sum * 2 + G.unlocked(L) * 60 + Object.keys(r.ach).length * 10, gear = Math.min(base * cfg().gearCap / 100, plus * 2 + Object.keys(r.load).length * 2); return { all: Math.round(base + gear), base: Math.round(base), gear: Math.round(gear) }; }

  /* ---------- badges ---------- */
  var BADGES = [['first', 'First Root', 'Finish your first workout', 100, function (r, m) { return m.workouts > 0; }], ['ten', 'Ten Rings', 'Finish 10 workouts', 200, function (r, m) { return m.workouts >= 10; }], ['fifty', 'Heartwood', 'Finish 50 workouts', 600, function (r, m) { return m.workouts >= 50; }],
    ['steady', 'Steady Grower', 'Train 3 days a week, 4 times', 300, function (r) { return cnt(r, 'attendance') >= 4; }], ['pr', 'New Height', 'Set a personal record', 150, function (r) { return cnt(r, 'pb') > 0; }], ['rest', 'Rest Is Work', 'Log 5 recovery sessions', 150, function (r) { return cnt(r, 'recovery') >= 5; }],
    ['eight', 'All Eight Paths', 'Reach level 5 on every path', 400, function (r) { return PATHS.every(function (p) { return levelOf(r.xp[p.k] || 0, p.share).lvl >= 5; }); }], ['set3', 'Kindred', 'Wear 3 pieces from one tree', 100, function (r) { return sets(r).some(function (s) { return s.n >= 3; }); }],
    ['full', 'Fully Rooted', 'Fill all ten gear slots', 300, function (r) { return Object.keys(r.load).length >= 10; }], ['chal10', 'Challenger', 'Complete 10 challenges', 400, function (r) { return cnt(r, 'challenge') >= 10; }], ['sap', 'Sapling', 'Reach level 20', 300, function (r) { return lv(r) >= 20; }], ['anc', 'Ancient', 'Reach level 45', 600, function (r) { return lv(r) >= 45; }], ['mys', 'Mystic', 'Reach level 75', 1200, function (r) { return lv(r) >= 75; }], ['mas', 'Master of the Boreal Realm', 'Reach level 100', 5000, function (r) { return lv(r) >= 100; }]];
  function lv(r) { return levelOf(total(r)).lvl; }
  function cnt(r, a) { return r.log.filter(function (l) { return l.a === a; }).length; }
  function badges(id) { var got = []; edit(function (r, m) { BADGES.forEach(function (b) { if (!r.ach[b[0]] && b[4](r, m)) { r.ach[b[0]] = Date.now(); m.embers = (m.embers || 0) + b[3]; got.push({ id: b[0], n: b[1], embers: b[3] }); } }); }, id); return got; }

  /* ================= drawing the gear on the Guardian ================= */
  var MG = { l: 0.09, r: 0.15, t: 0.27, b: 0.05 }; // room around the picture for tall crowns and raised blades (share of the height)
  var IM = {};
  function pic(src) { return IM[src] || (IM[src] = new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { delete IM[src]; no(new Error('Could not load ' + src)); }; i.src = src; })); }
  function mat(p, q) { // image point triple -> canvas point triple
    var x0 = p[0][0], y0 = p[0][1], x1 = p[1][0], y1 = p[1][1], x2 = p[2][0], y2 = p[2][1], d = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0), o = [];
    for (var i = 0; i < 2; i++) { var u = q[1][i] - q[0][i], v = q[2][i] - q[0][i], a = (u * (y2 - y0) - v * (y1 - y0)) / d, b = (v * (x1 - x0) - u * (x2 - x0)) / d; o.push([a, b, q[0][i] - a * x0 - b * y0]); }
    return [o[0][0], o[1][0], o[0][1], o[1][1], o[0][2], o[1][2]];
  }
  function sim(w, h, s0, s1, d0, d1, wf, flip) {
    var fx = function (s) { return [flip ? w - s[0] * w : s[0] * w, s[1] * h]; }, a = [s0[0] * w, s0[1] * h], b = [s1[0] * w, s1[1] * h];
    if (flip) { a[0] = w - a[0]; b[0] = w - b[0]; }
    // work out the turn in "as drawn" space, then mirror back if the art is flipped
    var A2 = flip ? [w - s0[0] * w, a[1]] : a, B2 = flip ? [w - s1[0] * w, b[1]] : b; A2 = flip ? fx(s0) : a; B2 = flip ? fx(s1) : b;
    var v = [B2[0] - A2[0], B2[1] - A2[1]], n = [-v[1], v[0]], V = [d1[0] - d0[0], d1[1] - d0[1]], N = [-V[1] * wf, V[0] * wf], C2 = [A2[0] + n[0], A2[1] + n[1]];
    var un = function (p) { return flip ? [w - p[0], p[1]] : p; };
    return mat([un(A2), un(B2), un(C2)], [d0, d1, [d0[0] + N[0], d0[1] + N[1]]]);
  }
  var ORDER = ['cloak', 'blade', 'greaves', 'armour', 'amulet', 'face', 'lantern', 'gauntlets', 'ring', 'shield', 'crown'];
  function key(g, i) { return SP[g.sp].k + '_' + G.STAGES[g.form] + '_a' + i; }
  function anchors(k) { return D.A[k] || D.A[k.replace(/^[a-z]+_/, '')]; }
  function files(id) { var it = BY[id]; return it.slot === 'gauntlets' || it.slot === 'greaves' ? ['gear/f_' + id + '_L.webp', 'gear/f_' + id + '_R.webp'] : ['gear/f_' + id + '.webp']; }
  /* ---- bends, turns and lights one accessory so that it sits on the body ---- */
  var GLW = (function () {
    var cv, gl, P, U = {}, B, I, TX = {}, seen = new Map(), ok = null;
    var VS = '#version 300 es\nin vec2 p;in vec2 t;in float c;uniform vec2 S;uniform vec2 O;out vec2 uv;out vec2 q;out float cc;void main(){uv=t;cc=c;q=p/S;vec2 z=(p-O)/S*2.-1.;gl_Position=vec4(z.x,-z.y,0.,1.);}';
    var FS = '#version 300 es\nprecision highp float;in vec2 uv;in vec2 q;in float cc;uniform sampler2D A;uniform sampler2D E;uniform sampler2D Y;uniform vec4 K;uniform vec2 R;uniform float M;out vec4 o;float L(vec3 c){return dot(c,vec3(.3,.59,.11));}'
      + 'void main(){if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.){o=vec4(0.);return;}vec4 a=texture(A,uv,K.x);if(a.a<.004){o=vec4(0.);return;}vec3 c=a.rgb/a.a;'
      + 'vec3 amb=texture(E,q).rgb+.02;vec3 tint=amb/max(L(amb),.06);tint=mix(vec3(1.),clamp(tint,.45,1.9),K.y);c*=tint;' // the colour of the scene falls on the metal
      + 'float b=L(texture(Y,q).rgb)/max(M,.05);c*=mix(1.,clamp(b,.35,1.5),K.z);' // folds and shadows of the body underneath
      + 'float u=clamp(abs(cc),0.,1.15);c*=1.-K.w*pow(u,2.4);' // rounds it off at the sides
      + 'vec2 dx=dFdx(uv),dy=dFdy(uv);float r=R.x;float e1=1.-texture(A,uv+dx*r-dy*r*.35,1.).a,e2=1.-texture(A,uv-dx*r-dy*r*.35,1.).a;vec3 l1=texture(E,q+vec2(.05,0.)).rgb,l2=texture(E,q-vec2(.05,0.)).rgb;c+=(l1*l1*e1+l2*l2*e2)*R.y*smoothstep(.55,.95,a.a);' // light from the scene catches the edges
      + 'c=clamp(c,0.,1.);c=mix(c,c*c*(3.-2.*c),.35);o=vec4(clamp(c,0.,1.)*a.a,a.a);}';
    function sh(t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; }
    function init() {
      if (ok !== null) return ok; ok = false;
      try { cv = document.createElement('canvas'); gl = cv.getContext('webgl2', { premultipliedAlpha: true, alpha: true, antialias: false, preserveDrawingBuffer: true }); if (!gl) return false; P = gl.createProgram(); gl.attachShader(P, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FS)); ['p', 't', 'c'].forEach(function (n, i) { gl.bindAttribLocation(P, i, n); }); gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) return false;
        ['S', 'O', 'A', 'E', 'Y', 'K', 'R', 'M'].forEach(function (n) { U[n] = gl.getUniformLocation(P, n); }); B = gl.createBuffer(); I = gl.createBuffer(); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); cv.addEventListener('webglcontextlost', function () { ok = null; seen = new Map(); TX = {}; }); ok = true; } catch (e) { console.error(e); ok = false; }
      return ok;
    }
    function tex(im, mip) { var t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); if (mip) gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); return t; }
    function scene(base, W, H, F) { // two soft copies of the picture: its light, and the shading of the body
      if (!init()) return null; var mk1 = function (n, bl) { var a = document.createElement('canvas'), k = n / W; a.width = n; a.height = Math.max(2, Math.round(H * k)); var c = a.getContext('2d'); c.fillStyle = '#0a0b0e'; c.fillRect(0, 0, a.width, a.height); c.imageSmoothingQuality = 'high'; c.drawImage(base, F.x * k, F.y * k, F.w * k, F.h * k); return a; };
      var step = function (im, n) { while (im.width > n * 2) { var a = document.createElement('canvas'); a.width = im.width >> 1; a.height = Math.max(2, im.height >> 1); a.getContext('2d').drawImage(im, 0, 0, a.width, a.height); im = a; } return im; };
      var big = mk1(400), lo = step(big, 14), mid = step(big, 60), d = mid.getContext('2d').getImageData(0, 0, mid.width, mid.height).data, s = 0, n = 0; for (var i = 0; i < d.length; i += 4) { var v = (d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11) / 255; if (v > 0.12) { s += v; n++; } }
      return { E: tex(lo), Y: tex(mid), M: n ? s / n : 0.3, W: W, H: H, free: function () { gl.deleteTexture(this.E); gl.deleteTexture(this.Y); } };
    }
    /* map(x, y) -> [canvas x, canvas y, how far across the limb]. x, y are fractions of the art */
    function warp(im, map, sc, o) {
      var N = 34, v = [], x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, i, j; for (j = 0; j <= N; j++) for (i = 0; i <= N; i++) { var q = map(i / N, j / N); v.push(q[0], q[1], i / N, j / N, q[2] || 0); if (q[0] < x0) x0 = q[0]; if (q[0] > x1) x1 = q[0]; if (q[1] < y0) y0 = q[1]; if (q[1] > y1) y1 = q[1]; }
      x0 = Math.floor(Math.max(-sc.W * 0.3, x0)); y0 = Math.floor(Math.max(-sc.H * 0.3, y0)); x1 = Math.ceil(Math.min(sc.W * 1.3, x1)); y1 = Math.ceil(Math.min(sc.H * 1.3, y1)); var w = Math.max(2, x1 - x0), h = Math.max(2, y1 - y0), t = seen.get(im);
      if (!t) { t = tex(im, true); seen.set(im, t); if (seen.size > 40) { var k0 = seen.keys().next().value; gl.deleteTexture(seen.get(k0)); seen.delete(k0); } }
      cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.useProgram(P);
      var id = []; for (j = 0; j < N; j++) for (i = 0; i < N; i++) { var a = j * (N + 1) + i; id.push(a, a + 1, a + N + 1, a + 1, a + N + 2, a + N + 1); }
      gl.bindBuffer(gl.ARRAY_BUFFER, B); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.DYNAMIC_DRAW); [2, 2, 1].forEach(function (n, k) { gl.enableVertexAttribArray(k); gl.vertexAttribPointer(k, n, gl.FLOAT, false, 20, [0, 8, 16][k]); }); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, I); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(id), gl.DYNAMIC_DRAW);
      // q must be the place on the whole picture, so positions go in whole and the origin is taken off in the shader
      [[im, t, 'A'], [0, sc.E, 'E'], [0, sc.Y, 'Y']].forEach(function (z, k) { gl.activeTexture(gl.TEXTURE0 + k); gl.bindTexture(gl.TEXTURE_2D, z[1]); gl.uniform1i(U[z[2]], k); });
      o = o || {}; gl.uniform2f(U.S, w, h); gl.uniform2f(U.O, x0, y0); gl.uniform4f(U.K, o.soft == null ? 0.35 : o.soft, o.tint == null ? 0.32 : o.tint, o.fold == null ? 0.35 : o.fold, o.round == null ? 0.5 : o.round); gl.uniform2f(U.R, Math.max(2, sc.H * 0.006), o.rim == null ? 1.5 : o.rim); gl.uniform1f(U.M, sc.M);
      gl.uniform2f(gl.getUniformLocation(P, 'Z'), sc.W, sc.H); gl.disable(gl.CULL_FACE); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.drawElements(gl.TRIANGLES, id.length, gl.UNSIGNED_SHORT, 0);
      var out = document.createElement('canvas'); out.width = w; out.height = h; out.getContext('2d').drawImage(cv, 0, 0); return { im: out, x: x0, y: y0 };
    }
    VS = VS.replace('uniform vec2 O;', 'uniform vec2 O;uniform vec2 Z;').replace('q=p/S;', 'q=p/Z;');
    return { init: init, scene: scene, warp: warp };
  })();
  /* a chain of two bones (upper arm end - wrist - fingertips, or shin - ankle - toes) */
  function limb(im, art, to, k, mirror, half, curl) {
    var w = im.naturalWidth, h = im.naturalHeight, a = art.map(function (p) { return [(mirror ? 1 - p[0] : p[0]) * w, p[1] * h]; }), len = function (p, q) { return Math.hypot(q[0] - p[0], q[1] - p[1]); };
    var s = (len(to[0], to[1]) + len(to[1], to[2])) / (len(a[0], a[1]) + len(a[1], a[2])) * k, un = function (p, q) { var l = len(p, q) || 1; return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; }, d = [un(a[0], a[1]), un(a[1], a[2])], D = [un(to[0], to[1]), un(to[1], to[2])], ls = [len(to[0], to[1]) / len(a[0], a[1]), len(to[1], to[2]) / len(a[1], a[2])], bx = un([0, 0], [d[0][0] + d[1][0], d[0][1] + d[1][1]]), soft = 0.13 * h;
    return function (x, y) {
      var p = [(mirror ? 1 - x : x) * w, y * h], q = (p[0] - a[1][0]) * bx[0] + (p[1] - a[1][1]) * bx[1], z = clamp((q / soft + 1) / 2, 0, 1); z = z * z * (3 - 2 * z); var o = [0, 0], cr = 0;
      for (var i = 0; i < 2; i++) { var v = i ? z : 1 - z; var al = (p[0] - a[i][0]) * d[i][0] + (p[1] - a[i][1]) * d[i][1], pe = -(p[0] - a[i][0]) * d[i][1] + (p[1] - a[i][1]) * d[i][0], L = len(a[i], a[i + 1]), t = al < 0 ? al * s : al > L ? L * ls[i] + (al - L) * s : al * ls[i]; if (curl && i && al > 0) { var u = Math.min(1, al / L); t = L * ls[i] * (0.45 * u + 0.55 * Math.sin(u * 1.5708)) + Math.max(0, al - L) * ls[i] * 0.4; } o[0] += v * (to[i][0] + D[i][0] * t - D[i][1] * pe * s); o[1] += v * (to[i][1] + D[i][1] * t + D[i][0] * pe * s); cr += v * pe / (half * w); }
      return [o[0], o[1], cr];
    };
  }
  /* a smooth sheet through any number of points (thin-plate spline) */
  function sheet(im, src, dst, cx) {
    var n = src.length, w = im.naturalWidth, h = im.naturalHeight, S0 = src.map(function (p) { return [p[0], p[1] * h / w]; }), U = function (r2) { return r2 < 1e-9 ? 0 : r2 * Math.log(r2); }, M = [], i, j, N = n + 3;
    for (i = 0; i < N; i++) { M.push([]); for (j = 0; j < N + 2; j++) M[i].push(0); }
    for (i = 0; i < n; i++) { for (j = 0; j < n; j++) M[i][j] = U(Math.pow(S0[i][0] - S0[j][0], 2) + Math.pow(S0[i][1] - S0[j][1], 2)) + (i === j ? 0.002 : 0); M[i][n] = M[n][i] = 1; M[i][n + 1] = M[n + 1][i] = S0[i][0]; M[i][n + 2] = M[n + 2][i] = S0[i][1]; M[i][N] = dst[i][0]; M[i][N + 1] = dst[i][1]; }
    for (i = 0; i < N; i++) { var b = i; for (j = i + 1; j < N; j++) if (Math.abs(M[j][i]) > Math.abs(M[b][i])) b = j; var t = M[i]; M[i] = M[b]; M[b] = t; for (j = 0; j < N; j++) if (j !== i) { var f = M[j][i] / M[i][i]; for (var k = i; k < N + 2; k++) M[j][k] -= f * M[i][k]; } }
    var W = M.map(function (r, i) { return [r[N] / r[i], r[N + 1] / r[i]]; });
    return function (x, y) { var Y = y * h / w, o = [W[n][0] + W[n + 1][0] * x + W[n + 2][0] * Y, W[n][1] + W[n + 1][1] * x + W[n + 2][1] * Y]; for (var i = 0; i < n; i++) { var u = U(Math.pow(x - S0[i][0], 2) + Math.pow(Y - S0[i][1], 2)); o[0] += W[i][0] * u; o[1] += W[i][1] * u; } o.push(cx ? cx(x, y) : 0); return o; };
  }
  /* where one accessory goes on this pose. Returns the finished, bent and lit pieces: { im, M, c: centre, w, h } */
  var BOOT = [[0.42, 0.05], [0.41, 0.68], [0.84, 0.88]], GLOVE = { // the centre line of each gauntlet picture (left one; the right one is its mirror)
    oak: [[0.51, 0.07], [0.52, 0.5], [0.55, 0.96]], poplar: [[0.47, 0.07], [0.49, 0.5], [0.64, 0.96]], cedar: [[0.55, 0.07], [0.57, 0.48], [0.7, 0.96]], ash: [[0.51, 0.07], [0.57, 0.5], [0.72, 0.96]],
    spruce: [[0.6, 0.07], [0.6, 0.5], [0.74, 0.96]], birch: [[0.56, 0.07], [0.6, 0.5], [0.74, 0.96]], willow: [[0.57, 0.07], [0.61, 0.5], [0.77, 0.96]] };
  function place(slot, ims, t, F, sc) {
    if (slot === 'gauntlets') t = Object.assign({}, t, { __id: ims.id });
    var Q = function (p) { return [F.x + p[0] / 100 * F.w, F.y + p[1] / 100 * F.h]; }, U = F.h / 100, out = [], im = ims[0], a, W = im.naturalWidth, H = im.naturalHeight;
    var add = function (im, map, o, extra) { var q = GLW.warp(im, map, sc, o); var p = Object.assign({ im: q.im, M: [1, 0, 0, 1, q.x, q.y], w: q.im.width, h: q.im.height, c: [q.x + q.im.width / 2, q.y + q.im.height / 2] }, extra); out.push(p); };
    var pair = function (s0, s1, d0, d1, wf, cx) { var v = [(s1[0] - s0[0]) * W, (s1[1] - s0[1]) * H], L = v[0] * v[0] + v[1] * v[1], D = [d1[0] - d0[0], d1[1] - d0[1]]; return function (x, y) { var p = [(x - s0[0]) * W, (y - s0[1]) * H], al = (p[0] * v[0] + p[1] * v[1]) / L, pe = (-p[0] * v[1] + p[1] * v[0]) / L * wf; return [d0[0] + D[0] * al - D[1] * pe, d0[1] + D[1] * al + D[0] * pe, cx ? cx(x, y) : 0]; }; };
    if (slot === 'greaves') ['L1', 'L2'].forEach(function (k, j) { // seated: the shin guard wraps the folded leg, knee to ankle
      a = t[k]; if (!a) return; var K = Q(a), N = Q(a.slice(2)), dx = N[0] - K[0], dy = N[1] - K[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, sg = j ? -1 : 1;
      add(ims[0], function (x, y) { var v = Math.min(y, 0.67) / 0.67, u = (x - 0.53) / 0.66, w = (a[4] + (a[5] - a[4]) * v) * U, al = v + 0.16 * u * u * (1 - v * 0.5) - 0.02; return [K[0] + dx * al + nx * u * w * sg, K[1] + dy * al + ny * u * w * sg, u * 1.75]; }, { round: 0.5, fold: 0.25, tint: 0.3 }, {}); });
    if (slot === 'greaves') ['F1', 'F2'].forEach(function (k) { a = t[k]; if (!a) return; var q = [Q(a), Q(a.slice(2)), Q(a.slice(4))], cr = (q[1][0] - q[0][0]) * (q[2][1] - q[1][1]) - (q[1][1] - q[0][1]) * (q[2][0] - q[1][0]); add(ims[0], limb(ims[0], BOOT, q, a[6] || 1, a[7] != null ? !!a[7] : cr > 0, 0.27), { round: 0.42 }, { sole: q[2], ank: q[1] }); });
    if (slot === 'gauntlets') ['G1', 'G2'].forEach(function (k) { a = t[k]; if (!a) return; var gi = ims[a[7] ? 1 : 0], ax = GLOVE[SP[BY[t.__id].sp].k]; if (a[7]) ax = ax.map(function (p) { return [1 - p[0], p[1]]; }); add(gi, limb(gi, ax, [Q(a), Q(a.slice(2)), Q(a.slice(4))], a[6] || 1, false, 0.34, a[8]), { round: 0.34, fold: 0.12, tint: 0.18, rim: 1.8 }); });
    if (slot === 'armour') { a = t.AR; add(im, sheet(im, [[0.5, 0.12], [0.235, 0.2], [0.765, 0.2], [0.31, 0.7], [0.69, 0.7], [0.5, 0.97], [0.05, 0.42], [0.95, 0.42]], a.map(Q), function (x) { return (x - (t.turn || 0.5)) / 0.5; }), { round: 0.42, fold: 0.42 }); }
    if (slot === 'crown') { a = t.CR; add(im, sheet(im, [[0.05, 0.78], [0.5, 0.9], [0.95, 0.78], [0.5, 0.04], [0.06, 0.36], [0.94, 0.36], [0.28, 0.765], [0.72, 0.765]], a.map(Q), function (x) { return (x - (t.cx || 0.5)) / 0.5; }), { round: 0.34, fold: 0, tint: 0.2 }); }
    if (slot === 'cloak') { a = t.CK; add(im, sheet(im, [[0.5, 0.1], [0.2, 0.08], [0.8, 0.08], [0.06, 0.82], [0.5, 0.96], [0.94, 0.82]], a.map(Q)), { round: 0, fold: 0 }); out[0].top = Q(a[0]); }
    if (slot === 'shield') { a = t.SH; var r = (a[3] || 0) * Math.PI / 180, c = Q(a), hh = a[2] * U / 2, dn = [-Math.sin(r) * hh, Math.cos(r) * hh]; add(im, pair([0.5, 0], [0.5, 1], [c[0] - dn[0], c[1] - dn[1]], [c[0] + dn[0], c[1] + dn[1]], a[4] || 0.9, function (x) { return (x - 0.4) * 1.1; }), { round: 0.2, fold: 0 }, t.SG ? { ground: [c[0] + dn[0], c[1] + dn[1], hh] } : null); }
    if (slot === 'blade') { a = t.bl; add(im, pair([0.87, 0.14], [0.01, 0.97], Q(a), Q(a.slice(2)), 1), { round: 0, fold: 0 }); }
    if (slot === 'amulet') { a = t.nk; add(im, pair([0.5, 0.02], [0.5, 0.66], Q(a), Q(a.slice(2)), t.aw || 0.9), { round: 0 }); }
    if (slot === 'lantern') { a = t.ln; add(im, pair([0.5, 0], [0.5, 1], Q([a[0], a[1] - a[2] * 0.1]), Q([a[0], a[1] + a[2] * 0.9]), 1), { round: 0.2, fold: 0 }, { ground: [Q(a)[0], Q([0, a[1] + a[2] * 0.9])[1], a[2] * U * 0.5] }); }
    if (slot === 'ring') { a = t.rg; add(im, pair([0.5, 0], [0.5, 1], Q([a[0], a[1] - 1.7]), Q([a[0], a[1] + 1.7]), 1), { round: 0.2, fold: 0.1 }); }
    return out;
  }
  function mk(w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }
  /* One figure on one canvas. set(pose, loadout) draws it; wear(item) and take(slot) play the animations. */
  function Figure(cv, opt) {
    opt = opt || {}; var me = { cv: cv, load: {}, k: '', busy: false }, x = cv.getContext('2d'), F = null, base = null, mask = null, tmp = null, sc = null, stamp = 0, raf = 0, dead = false, stop = null, glintT = 0, gearL = null;
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function frame(im) {
      var W = im.naturalWidth, H = im.naturalHeight, tw = W + H * (MG.l + MG.r), k = Math.min(1, (opt.max || 1250) / tw); F = { w: W * k, h: H * k, x: H * MG.l * k, y: H * MG.t * k }; F.W = Math.round(tw * k); F.H = Math.round(H * (1 + MG.t + MG.b) * k);
      if (cv.width !== F.W || cv.height !== F.H) { cv.width = F.W; cv.height = F.H; } cv.naturalWidth = F.W; cv.naturalHeight = F.H; cv.__in = [F.x / F.W, F.y / F.H, F.w / F.W, F.h / F.H];
      tmp = mk(F.W, F.H); if (sc) sc.free(); sc = GLW.scene(im, F.W, F.H, F); if (!sc) throw new Error('This phone cannot draw the gear');
    }
    function clearT() { var c = tmp.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetY = 0; c.clearRect(0, 0, F.W, F.H); return c; }
    function put(c, p) { c.setTransform(p.M[0], p.M[1], p.M[2], p.M[3], p.M[4], p.M[5]); c.imageSmoothingQuality = 'high'; c.drawImage(p.im, 0, 0); c.setTransform(1, 0, 0, 1, 0, 0); }
    function layer(o, slot, ps) { // draws one accessory with the contact shadow it throws on the body
      var c;
      if (slot === 'cloak') { c = clearT(); ps.forEach(function (p) { put(c, p); }); c.globalCompositeOperation = 'destination-out'; c.drawImage(mask, F.x, F.y, F.w, F.h); c.globalAlpha = 0.8; c.drawImage(mask, F.x, F.y, F.w, F.h); o.drawImage(tmp, 0, 0); return; }
      if (slot === 'greaves') ps.forEach(function (p) { if (!p.sole) return; o.save(); var mx = (p.sole[0] + p.ank[0]) / 2, my = Math.max(p.sole[1], p.ank[1]) + F.h * 0.022, r = F.h * 0.11; o.translate(mx, my); o.scale(1, 0.2); var g = o.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, 'rgba(0,0,0,.75)'); g.addColorStop(1, 'rgba(0,0,0,0)'); o.fillStyle = g; o.fillRect(-r, -r, r * 2, r * 2); o.restore(); });
      if (slot === 'shield' || slot === 'lantern') ps.forEach(function (p) { if (!p.ground) return; var r = p.ground[2] * 0.95; o.save(); o.translate(p.ground[0] + r * 0.12, p.ground[1] - r * 0.02); o.scale(1, 0.2); var g = o.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, 'rgba(0,0,0,.85)'); g.addColorStop(0.45, 'rgba(0,0,0,.5)'); g.addColorStop(1, 'rgba(0,0,0,0)'); o.fillStyle = g; o.fillRect(-r, -r, r * 2, r * 2); o.restore(); });
      ps.forEach(function (p) {
        if (slot !== 'ring') [[0.03, 0.012, 0.55], [0.009, 0.004, 0.75]].forEach(function (q) { c = clearT(); c.shadowColor = 'rgba(0,0,0,1)'; c.shadowBlur = F.h * q[0]; c.shadowOffsetY = F.h * q[1]; put(c, p); c.shadowColor = 'transparent'; c.globalCompositeOperation = 'destination-in'; c.drawImage(mask, F.x, F.y, F.w, F.h); o.globalAlpha = slot === 'blade' ? 0.3 : q[2]; o.drawImage(tmp, 0, 0); o.globalAlpha = 1; });
        put(o, p);
      });
    }
    function face(o, t, e) { var a = e || t.hd; if (!a) return; var c = clearT(), px = F.x + a[0] / 100 * F.w, py = F.y + a[1] / 100 * F.h, rx = a[2] / 100 * F.w, ry = a[3] / 100 * F.h; c.save(); c.translate(px, py); c.scale(rx, ry); var g = c.createRadialGradient(0, 0, 0, 0, 0, 1.18); g.addColorStop(0, '#000'); g.addColorStop(0.7, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(-1.2, -1.2, 2.4, 2.4); c.restore(); c.globalCompositeOperation = 'source-in'; c.drawImage(base, F.x, F.y, F.w, F.h); c.globalCompositeOperation = 'destination-in'; c.drawImage(mask, F.x, F.y, F.w, F.h); o.drawImage(tmp, 0, 0); }
    function parts(load) { var ids = Object.keys(load).filter(function (s) { return BY[load[s]] && !BY[load[s]].soon; }); return Promise.all(ids.map(function (s) { return Promise.all(files(load[s]).map(pic)).then(function (ims) { ims.id = load[s]; return [s, ims]; }); })).then(function (a) { var o = {}; a.forEach(function (q) { o[q[0]] = q[1]; }); return o; }); }
    function render(ims, only) { // full picture, or only the gear
      var c = mk(F.W, F.H), o = c.getContext('2d'), t = anchors(me.k); if (!only) o.drawImage(base, F.x, F.y, F.w, F.h);
      ORDER.forEach(function (s) { if (s === 'face') { if (!only && (ims.armour || ims.amulet)) face(o, t); if (only && (ims.armour || ims.amulet) && t.hd) { o.save(); o.globalCompositeOperation = 'destination-out'; face(o, t); o.restore(); } return; } if (ims[s]) { var ps = place(s, ims[s], t, F, sc); if (only) { if (s === 'cloak') layer(o, s, ps); else ps.forEach(function (p) { put(o, p); }); } else { layer(o, s, ps); if (s === 'blade' && !ims.gauntlets && t.G1) face(o, t, t.hn || [t.G1[4] * 0.6 + t.G1[2] * 0.4, t.G1[5] * 0.6 + t.G1[3] * 0.4, 5.5, 6]); } } });
      return c;
    }
    function show(c) { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, F.W, F.H); x.drawImage(c, 0, 0); }
    me.set = function (k, load) {
      var my = ++stamp; if (stop) { stop(); stop = null; } me.busy = false;
      return Promise.all([pic('guardians/gp_' + k + '.webp'), pic('guardians/gm_' + k + '.webp'), parts(load || {})]).then(function (a) {
        if (dead || my !== stamp) return false; me.k = k; me.load = Object.assign({}, load); base = a[0]; mask = a[1]; frame(base); me.now = render(a[2]); gearL = Object.keys(a[2]).length ? render(a[2], true) : null; show(me.now); loop(); return true;
      });
    };
    /* a slow gleam that runs over the gear every few seconds */
    function gleam(c, cover, k, col, a) { var g = clearT(), p = -0.3 + 1.6 * k, lg = g.createLinearGradient(F.W * (p - 0.16), 0, F.W * (p + 0.16), F.H * 0.25); g.drawImage(cover, 0, 0); g.globalCompositeOperation = 'source-in'; lg.addColorStop(0, 'rgba(255,255,255,0)'); lg.addColorStop(0.5, col || 'rgba(255,250,225,.75)'); lg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = lg; g.fillRect(0, 0, F.W, F.H); c.globalCompositeOperation = 'lighter'; c.globalAlpha = a; c.drawImage(tmp, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; }
    function loop() { clearTimeout(glintT); if (still || opt.quiet || !gearL) return; glintT = setTimeout(function () { if (dead || me.busy || !gearL || !cv.isConnected) return loop(); var t0 = 0, L = gearL, my = stamp; (function f(ts) { if (dead || me.busy || my !== stamp) return; if (!t0) t0 = ts || performance.now(); var k = ((ts || t0) - t0) / 1100; show(me.now); if (k < 1) { gleam(x, L, k, null, 0.55); requestAnimationFrame(f); } else loop(); })(0); }, 4200); }
    var ez = { out: function (k) { return 1 - Math.pow(1 - k, 3); }, inn: function (k) { return k * k * k; }, io: function (k) { return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; } };
    var ENTER = { crown: [0, -0.55, 1.5, -0.12], armour: [0, -0.06, 1.75, 0], gauntlets: [0.42, 0.1, 1.5, 0.5], greaves: [0.4, -0.05, 1.5, 0.4], shield: [0.55, -0.1, 1.7, 0.7], amulet: [0, -0.35, 2.4, 0.2], ring: [-0.1, -0.25, 6, 2.5], cloak: [0, 0, 1, 0], blade: [-0.42, -0.4, 1.35, 3.6], lantern: [-0.4, -0.25, 2, -0.5] };
    /* the accessory appears, flies to the Guardian and locks on */
    me.wear = function (id, o) {
      o = o || {}; var it = BY[id]; if (!it || it.soon) return Promise.resolve(false); var slot = it.slot, before = Object.assign({}, me.load), after = Object.assign({}, me.load); delete before[slot]; after[slot] = id;
      var my = ++stamp; if (stop) { stop(); stop = null; } clearTimeout(glintT); me.busy = true;
      return Promise.all([parts(before), parts(after)]).then(function (a) {
        if (dead || my !== stamp) return false; var A = render(a[0]), B = render(a[1]), ps = place(slot, a[1][slot], anchors(me.k), F, sc), solo = {}; solo[slot] = a[1][slot]; var cover = render(solo, true); me.load = after; me.now = B; gearL = render(a[1], true);
        if (still || !ps.length) { show(B); me.busy = false; loop(); return true; }
        return play(A, B, ps, cover, it, slot, o.fast ? 0.55 : 1, o.hit);
      });
    };
    function rgbOf(h) { return [1, 3, 5].map(function (i) { return parseInt(h.slice(i, i + 2), 16); }); }
    function play(A, B, ps, cover, it, slot, sp, onHit) {
      return new Promise(function (ok) {
        var E = ENTER[slot], c = rgbOf(it.c), cs = c.join(','), P = [], t0 = 0, lastT = 0, hit = false, T1 = 620 * sp, T2 = 640 * sp, T3 = 900 * sp, U = F.h, mid = [F.x + F.w * 0.5, F.y + F.h * 0.46], my = stamp;
        stop = function () { cancelAnimationFrame(raf); cv.style.scale = ''; cv.style.filter = ''; ok(false); };
        function glow(px, py, r, a) { if (r <= 0 || a <= 0) return; var g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, 'rgba(255,255,255,' + a + ')'); g.addColorStop(0.25, 'rgba(' + cs + ',' + a * 0.75 + ')'); g.addColorStop(1, 'rgba(' + cs + ',0)'); x.fillStyle = g; x.fillRect(px - r, py - r, r * 2, r * 2); }
        function spark(px, py, v, n, up) { for (var i = 0; i < n; i++) { var an = Math.random() * 6.283, q = v * (0.3 + Math.random()); P.push({ x: px, y: py, vx: Math.cos(an) * q, vy: Math.sin(an) * q - (up || 0), l: 0, m: 350 + Math.random() * 650, s: U * (0.0018 + Math.random() * 0.0035), leaf: Math.random() < 0.3, r: Math.random() * 6 }); } }
        function item(p, i, dx, dy, rot, sc, al) { var s = p.c, M = p.M, co = Math.cos(rot) * sc, si = Math.sin(rot) * sc, X = s[0] + dx, Y = s[1] + dy; x.globalAlpha = al; x.setTransform(co, si, -si, co, X - co * s[0] + si * s[1], Y - si * s[0] - co * s[1]); x.transform(M[0], M[1], M[2], M[3], M[4], M[5]); x.shadowColor = 'rgba(' + cs + ',.95)'; x.shadowBlur = U * 0.05; x.imageSmoothingQuality = 'high'; x.drawImage(p.im, 0, 0); x.shadowBlur = 0; x.shadowColor = 'transparent'; x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; }
        function f(ts) {
          if (dead || my !== stamp) return; if (!t0) { t0 = lastT = ts; } var t = ts - t0, dt = Math.min(50, ts - lastT); lastT = ts;
          show(t < T1 + T2 ? A : B); x.globalCompositeOperation = 'source-over';
          if (t < T1 + T2) {
            var k1 = clamp(t / T1, 0, 1), k2 = clamp((t - T1) / T2, 0, 1), dim = 0.42 * ez.out(k1) * (1 - k2 * k2);
            // the scene dims a little so the accessory is the star
            x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(4,5,8,' + dim + ')'; x.fillRect(0, 0, F.W, F.H); x.globalCompositeOperation = 'source-over';
            if (slot === 'cloak') { // unfurls from the shoulders, behind the body
              var p = ps[0], u = ez.out(clamp((t - T1 * 0.35) / (T2 + T1 * 0.65), 0, 1)), wv = Math.sin(t / 70) * 0.07 * (1 - u), g = clearT(), tp = p.top; g.save(); g.translate(tp[0], tp[1]); g.transform(0.22 + 0.78 * u, 0, wv, 0.12 + 0.88 * u, 0, 0); g.translate(-tp[0], -tp[1]); g.globalAlpha = Math.min(1, u * 2.5); g.transform(p.M[0], p.M[1], p.M[2], p.M[3], p.M[4], p.M[5]); g.drawImage(p.im, 0, 0); g.restore(); g.globalCompositeOperation = 'destination-out'; g.drawImage(mask, F.x, F.y, F.w, F.h); g.drawImage(mask, F.x, F.y, F.w, F.h);
              x.globalCompositeOperation = 'lighter'; glow(tp[0], tp[1], U * 0.35 * (1 - u * 0.6), 0.55 * (1 - u)); x.globalCompositeOperation = 'source-over'; x.drawImage(tmp, 0, 0); if (Math.random() < 0.7) spark(tp[0] + (Math.random() - 0.5) * p.w * u, tp[1] + Math.random() * p.h * u * 0.8, U * 0.0001, 2);
            } else ps.forEach(function (p, i) {
              var side = ps.length > 1 ? (i ? 1 : -1) : (E[0] < 0 ? -1 : 1), ox = Math.abs(E[0]) * side * U, oy = E[1] * U, e1 = ez.out(k1), e2 = ez.inn(k2), max = U * 0.62 / Math.max(p.h, p.w), S0 = Math.min(E[2] * 1.05, Math.max(1.02, max));
              // first it hangs large in the light, then it drives home
              var hx = clamp(p.c[0] + ox * 0.55, U * 0.12, F.W - U * 0.12) - p.c[0], hy = clamp(p.c[1] + oy, p.h * S0 * 0.42, F.H) - p.c[1], bob = Math.sin(t / 160 + i) * U * 0.008 * (1 - k2), arc = Math.sin(k2 * 3.1416) * U * -0.05;
              var X = hx * (1 - e2), Y = hy * (1 - e2) + bob + arc + (1 - e1) * U * 0.1, rot = E[3] * side * (1 - ez.io(k2)) * (0.55 + 0.45 * e1) + (slot === 'blade' ? (1 - e1) * -2.2 : 0), sc = (0.35 + 0.65 * e1) * (S0 + (1 - S0) * e2);
              x.globalCompositeOperation = 'lighter'; glow(p.c[0] + X, p.c[1] + Y, U * (0.42 * (1 - k1 * 0.35)) * (1 - e2 * 0.5), 0.6 * (1 - k1 * 0.45) + 0.12); x.globalCompositeOperation = 'source-over';
              if (k2 > 0.25) for (var q = 3; q > 0; q--) { var kk = clamp(k2 - q * 0.05, 0, 1), ee = ez.inn(kk); item(p, i, hx * (1 - ee), hy * (1 - ee) + Math.sin(kk * 3.1416) * U * -0.05, E[3] * side * (1 - ez.io(kk)), S0 + (1 - S0) * ee, 0.13 * (4 - q) * k2); }
              item(p, i, X, Y, rot, sc, Math.min(1, k1 * 2.2)); if (Math.random() < 0.55) spark(p.c[0] + X + (Math.random() - 0.5) * p.w * sc * 0.7, p.c[1] + Y + (Math.random() - 0.5) * p.h * sc * 0.7, U * 0.00012, 1, U * 0.00004);
            });
          } else {
            if (!hit) { hit = true; ps.forEach(function (p) { spark(slot === 'cloak' ? p.top[0] : p.c[0], slot === 'cloak' ? p.top[1] : p.c[1], U * 0.00075, ps.length > 1 ? 34 : 60, U * 0.0002); }); onHit && onHit(); }
            var k = clamp((t - T1 - T2) / T3, 0, 1), fl = 1 - ez.out(clamp(k * 2.2, 0, 1)); x.globalCompositeOperation = 'lighter';
            x.globalAlpha = fl * 0.95; x.drawImage(cover, 0, 0); x.globalAlpha = 1; // the metal is white-hot, then cools
            ps.forEach(function (p) { var q = slot === 'cloak' ? p.top : p.c; glow(q[0], q[1], U * (0.18 + 0.45 * ez.out(k)), 0.85 * fl); var r = U * (0.06 + 0.5 * ez.out(k)); x.lineWidth = U * 0.012 * (1 - k); x.strokeStyle = 'rgba(' + cs + ',' + 0.9 * (1 - k) + ')'; x.beginPath(); x.ellipse(q[0], q[1], r, r * 0.92, 0, 0, 6.283); x.stroke(); });
            if (k > 0.18) gleam(x, cover, (k - 0.18) / 0.82, null, 0.95); var b = Math.sin(clamp(k * 2.4, 0, 1) * 3.1416) * 0.018; cv.style.scale = String(1 + b);
          }
          x.globalCompositeOperation = 'lighter';
          for (var i = P.length - 1; i >= 0; i--) { var z = P[i]; z.l += dt; if (z.l > z.m) { P.splice(i, 1); continue; } z.x += z.vx * dt; z.y += z.vy * dt; z.vy += U * 0.0000006 * dt; z.vx *= 0.985; var al = 1 - z.l / z.m; if (z.leaf) { x.save(); x.translate(z.x, z.y); x.rotate(z.r + z.l / 200); x.fillStyle = 'rgba(' + cs + ',' + al + ')'; x.beginPath(); x.ellipse(0, 0, z.s * 3, z.s * 1.2, 0, 0, 6.283); x.fill(); x.restore(); } else { x.fillStyle = 'rgba(' + cs + ',' + al * 0.35 + ')'; x.beginPath(); x.arc(z.x, z.y, z.s * 3, 0, 6.283); x.fill(); x.fillStyle = 'rgba(255,245,215,' + al + ')'; x.beginPath(); x.arc(z.x, z.y, z.s, 0, 6.283); x.fill(); } }
          x.globalCompositeOperation = 'destination-out'; [[0, 1], [F.W, -1]].forEach(function (z) { var g = x.createLinearGradient(z[0], 0, z[0] + z[1] * F.W * 0.03, 0); g.addColorStop(0, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(z[1] > 0 ? 0 : F.W * 0.97, 0, F.W * 0.03, F.H); });
          x.globalCompositeOperation = 'source-over';
          if (t < T1 + T2 + T3) raf = requestAnimationFrame(f); else { cv.style.scale = ''; show(B); me.busy = false; stop = null; loop(); ok(true); }
        }
        raf = requestAnimationFrame(f); me.step = f;
      });
    }
    me.take = function (slot) { // lifts off and scatters into light
      var id = me.load[slot], it = BY[id]; if (!it) return Promise.resolve(false); var before = Object.assign({}, me.load); delete before[slot]; var my = ++stamp; if (stop) { stop(); stop = null; } me.busy = true;
      return Promise.all([parts(before), parts(me.load)]).then(function (a) {
        if (dead || my !== stamp) return false; var A = render(a[0]), ps = place(slot, a[1][slot], anchors(me.k), F, sc), solo = {}; solo[slot] = a[1][slot]; var cover = render(solo, true); me.load = before; me.now = A; gearL = Object.keys(a[0]).length ? render(a[0], true) : null;
        if (still) { show(A); me.busy = false; return true; }
        return new Promise(function (ok) { var t0 = 0; stop = function () { cancelAnimationFrame(raf); ok(false); }; (function f(ts) { if (dead || my !== stamp) return; if (ts && !t0) t0 = ts; var k = t0 ? clamp((ts - t0) / 520, 0, 1) : 0; show(A); x.globalAlpha = 1 - k; x.drawImage(cover, 0, -F.h * 0.07 * k); x.globalCompositeOperation = 'lighter'; x.globalAlpha = Math.sin(k * 3.14) * 0.7; x.drawImage(cover, 0, -F.h * 0.07 * k); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; if (k < 1) raf = requestAnimationFrame(f); else { me.busy = false; stop = null; loop(); ok(true); } })(0); });
      });
    };
    me.kill = function () { dead = true; if (stop) stop(); cancelAnimationFrame(raf); clearTimeout(glintT); };
    return me;
  }
  /* a still picture of any Guardian in its gear, for lists and thumbnails */
  function still(cv, g, load, i, max) { var f = Figure(cv, { quiet: true, max: max || 420 }); return f.set(key(g, i || 0), load || {}).then(function () { return f; }, function () { return f; }); }

  window.RS_R = { PATHS: PATHS, PI: PI, ACTS: ACTS, DEF: DEF, cfg: cfg, setCfg: setCfg, SLOTS: SLOTS, GEAR: GEAR, get: function (id) { return BY[id]; }, RARE: RARE, price: price, of: of, mine: mine, edit: edit, total: total, level: level, levelOf: levelOf, cum: cum, award: award, rollup: rollup, workout: workout, selfLog: selfLog, sync: sync,
    attrs: attrs, power: power, bonus: bonus, sets: sets, owns: owns, canBuy: canBuy, buy: buy, equip: equip, remove: remove, BADGES: BADGES, badges: badges, wk: wk, Figure: Figure, still: still, key: key, embers: function () { var m = S.me(); return m ? (of(m), S.me().embers || 0) : 0; } };
  if (S.me()) { of(S.me()); sync(); rollup(); badges(); S.keep(); }
})();
