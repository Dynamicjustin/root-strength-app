/* The new XP inside the app. It only listens to what the app already records, so the old points keep working while this is tried out.
   Who sees it: an owner who is signed in. ?xp=1 turns it on for one phone, ?xp=0 turns it off. To open it for everybody, set ALL to true. */
(function () {
  'use strict';
  var ALL = false, S = window.RS_S, X = window.RS_XP, q = /[?&]xp=([01])/.exec(location.search); if (!S || !X || !window.RS_SAVE) return; if (q) S.write('xpTest', +q[1]);
  function on() { if (window.RS_DEMO || !S.me()) return false; var t = S.read('xpTest', null); return t === 0 ? false : !!(ALL || t || window.RS_A && window.RS_A.owner()); }
  var P = window.RS_SAVE.make({ read: S.read, write: S.write, day: function () { return S.day(); }, rules: X, post: function (b) {
    var t = window.RS_A && window.RS_A.token(); if (!window.RS_NEW || !t) return Promise.reject(new Error('not signed in'));
    return fetch('/_xp', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t }, body: JSON.stringify(b), cache: 'no-store' }).then(function (r) { return r.json(); }); } });
  var state = '', last = null, spot = null;
  function send() { if (!on()) return; P.sync().then(function (r) { state = r && r.ok ? 'ok' : 'wait'; draw(); }); }
  /* what a finished workout was made of */
  function workout(s, logs) {
    var was = P.now(), n = was.log.length;
    Object.keys(logs).forEach(function (id) {
      var x = window.RS_X.get(id), l = logs[id], top = function (k) { return l.reduce(function (a, o) { return Math.max(a, +o[k] || 0); }, 0); }, sum = function (k) { return l.reduce(function (a, o) { return a + (+o[k] || 0); }, 0); }; if (!x) return;
      if (x.a === 'endurance') return P.log('cardio', { id: id, min: Math.min(600, sum('r')), dist: Math.min(500, sum('d') + sum('m') / 1000), walk: /walk/.test(id) ? 1 : 0 });
      if (x.a === 'mobility') return P.log('mobility', { id: id, v: Math.min(1000, top('r')) });
      var w = top('w'), r = l.reduce(function (a, o) { return (+o.w || 0) === w ? Math.max(a, +o.r || 0) : a; }, 0); P.log('strength', { id: id, sets: Math.min(50, l.length), w: Math.min(2000, Math.round(w * 10) / 10), r: Math.min(1000, r) });
    });
    if (s.prog) P.log('plan'); send(); return gained(was, n);
  }
  /* what this just added, by kind of training */
  function gained(was) { var now = P.now(); return X.ATTR.map(function (a) { return [a, now.xp[a] - was.xp[a]]; }).filter(function (v) { return v[1] > 0; }); }
  /* the levels everybody has today get Nutrition too: two meals logged is a food day */
  function fed() { var m = S.me(), F = window.RS_F, R = window.RS_R; if (!m || !F || !R) return; var y = F.day(S.day()); if (['b', 'l', 's', 'x'].filter(function (q) { return (y[q] || []).length; }).length >= 2) R.award(m.id, 'food', { ref: 'f' + S.day() }); }
  window.addEventListener('hashchange', fed);
  /* food days with two meals, and bookings the gym saw them come to. Each is counted once */
  function scan() {
    if (!on()) return; var m = S.me(), k = 'xpSeen.' + m.id, seen = S.read(k, null), first = !seen, add = 0, F = window.RS_F; seen = seen || {};
    if (F) [0, -1, -2, -3].forEach(function (i) { var d = F.shift(S.day(), i), y = F.day(d), n = ['b', 'l', 's', 'x'].filter(function (q) { return (y[q] || []).length; }).length; if (n >= 2 && !seen['f' + d]) { seen['f' + d] = 1; if (!first || i === 0) { P.log('food', { day: d }); add++; } } });
    var A = window.RS_A, me = A && A.me(); if (me) A.bookings().forEach(function (b) { if (b.m !== me.id || !b.came || seen['b' + b.id]) return; seen['b' + b.id] = 1; if (first && b.d !== S.day()) return; P.log('booking', { day: b.d }); if (b.room === 'sauna') P.log('sauna', { day: b.d }); add++; });
    var ks = Object.keys(seen); if (ks.length > 400) ks.slice(0, ks.length - 300).forEach(function (q) { delete seen[q]; });
    if (add || first) S.write(k, seen); if (add) { send(); draw(); }
  }
  var R = window.RS_R; if (R) {
    var w0 = R.workout; R.workout = function (s, logs, pbs, isNew) { var out = w0.apply(this, arguments); if (!on()) return out; try { return workout(s, logs).map(function (v) { return { label: cap(v[0]), n: v[1], xp2: 1 }; }); } catch (e) { return out; } };
    var t0 = R.treated; R.treated = function () { var out = t0.apply(this, arguments); if (out && on()) { P.log('treat'); send(); } return out; };
    var l0 = R.selfLog; R.selfLog = function (a) { var out = l0.apply(this, arguments); if (out.length && on()) { if (a === 'recovery') P.log('sauna'); else if (a === 'mobility') P.log('mobility', { id: 'self' }); send(); } return out; }; // cardio needs its minutes, so that is logged on the Me page
  }
  var N = function (n) { return Math.round(n).toLocaleString('en-CA'); }, cap = function (s) { return s[0].toUpperCase() + s.slice(1); }, C = ['#F2C14E', '#9BE04A', '#3BE07F', '#FF8A1F', '#6FCBFF', '#43E0C4', '#E3EF6A', '#FF4A2A']; // the matching Guardian's colour
  var CSS = '.xn{margin:0 20px 18px;padding:16px;border-radius:20px;background:#121317;border:1px solid #5A4415;flex-shrink:0;color:#F2F3F5;font:15px/1.45 Inter,system-ui,sans-serif}.xn h2,.xn h3,.xn b.n,.xr h2,.xr h3{font-family:"Saira Condensed",sans-serif;font-weight:800;line-height:1;margin:0}.xn p,.xr p{margin:0;color:#C4C8D0}.xt{display:grid;grid-template-columns:104px minmax(0,1fr) 44px;gap:12px;align-items:center}.xc{width:104px;height:104px;border-radius:50%;padding:6px;box-sizing:border-box;background:conic-gradient(#F5C451 calc(var(--v)*1%),#2A2C33 0)}.xc img{display:block;width:100%;height:100%;object-fit:contain;border-radius:50%;background:#121317}.xt h2{font-size:34px}.xt p{font-size:14px}'
    + '.xq{width:44px;height:44px;border-radius:50%;border:2px solid #F5C451;background:#2a2110;color:#F5C451;font:800 25px/1 "Saira Condensed",sans-serif;cursor:pointer;padding:0;align-self:end}.xs{display:grid;grid-template-columns:96px minmax(0,1fr) 40px;gap:10px;align-items:center;margin-top:8px}.xs i{height:11px;border-radius:6px;background:#2A2C33;overflow:hidden;display:block}.xs i::before{content:"";display:block;height:100%;width:var(--w);min-width:var(--z);background:var(--c);border-radius:6px}.xs b{text-align:right;font:800 20px/1 "Saira Condensed",sans-serif}.xw{height:12px;border-radius:6px;background:#2A2C33;overflow:hidden;margin:6px 0 4px}.xw i{display:block;height:100%;background:linear-gradient(90deg,#E0361C,#fff,#2F8FFF)}'
    + '.xl{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin-top:8px}.xl button,.xu,.xr button{min-height:46px;border-radius:12px;border:1px solid #3A3C44;background:#1A1B20;color:#F2F3F5;font:600 14px/1.2 Inter,system-ui,sans-serif;cursor:pointer;padding:6px}.xu{padding:0 14px}.xm{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:10px;padding:8px 8px 8px 14px;border-radius:14px;background:#0F2418;border:1px solid #1F4A31}.xm span{color:#BFE9D0;font-weight:600}.xn h3{font-size:21px;margin:18px 0 4px}'
    + '.xr{width:min(456px,calc(100% - 24px));max-height:calc(100dvh - 40px);padding:0;border:0;border-radius:18px;background:#121317;color:#F2F3F5;font:15px/1.45 Inter,system-ui,sans-serif;box-shadow:0 0 0 1px #4a5268}.xr::backdrop{background:#000c}.xr[open]{display:flex;flex-direction:column}.xh{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 18px;border-bottom:1px solid #2A2C33}.xh h2{font-size:29px}.xr .xh button{padding:0 16px}.xb{overflow-y:auto;padding:14px 18px calc(24px + env(safe-area-inset-bottom))}.xb section{padding:14px 0;border-bottom:1px solid #23252B}.xb h3{font-size:23px;color:var(--c)}.xb div{display:flex;justify-content:space-between;gap:16px;padding:3px 0;align-items:baseline}.xb div b{flex:none;font:800 19px/1.2 "Saira Condensed",sans-serif}.xb div span{color:#C4C8D0;font-size:14px}.xb p{font-size:14px;margin-top:5px}.xn button:focus-visible,.xr button:focus-visible{outline:3px solid #F5C451;outline-offset:2px}';
  /* every number comes from the XP rules, so this page can never disagree with what is paid */
  function rules() {
    var c = X.CFG, r = P.now(), d = S.day(), w = X.week(d), sum = function (a, all) { return r.log.filter(function (l) { return l.a === a && (all ? X.week(l.day) === w : l.day === d); }).reduce(function (t, l) { return t + l.n; }, 0); };
    var T = { strength: [[['Each exercise you finish, ' + c.minSets + ' sets or more', c.step]], 'Counts ' + c.days.strength + ' days a week.'],
      endurance: [c.cardio.map(function (v) { return [v[0] + ' minutes of cardio in a day', v[1]]; }), 'These are totals for the day, so 30 minutes pays 100 in all. Running, biking, rowing and walking count, ' + c.days.endurance + ' days a week.'],
      consistency: [[['Train that day', c.train], ['Finish a program day or keep a booking', c.keep], ['Train 3 days in a week', c.threeDays]], 'Counts ' + c.days.consistency + ' days a week.'],
      recovery: [[['Sauna visit', c.sauna], ['Bonus once a week: scan the card at a massage, chiropractic, acupuncture or physio visit', c.treat]], 'Sauna counts ' + c.days.recovery + ' days a week. It pays per visit, never by the minute, so staying in longer earns nothing extra.'],
      nutrition: [[['Log 2 meals or more in a day', c.step], ['Do it all 7 days in a week', c.foodAll]], 'The first ' + c.foodDays + ' days pay ' + c.step + ' each. It\'s for logging, never for what or how much you eat.'],
      mobility: [[['Each stretch or mobility move', c.step], ['Do it 3 days in a week', c.mobAll]], 'Counts ' + c.days.mobility + ' days a week. A walk counts as one move.'],
      balance: [[['Each different kind of training in a week, first 4', c.step], ['All five in one week', c.balAll]], 'The five are Strength, Endurance, Recovery, Nutrition and Mobility.'],
      growth: [[['More weight or reps than last time, per exercise', c.step], ['Farther or longer cardio than last time', c.further], ['A mobility move you held longer', c.step]], 'You have to beat your best of the last ' + c.look + ' times. The first time sets your mark. Counts ' + c.days.growth + ' days a week. Losing or gaining weight never pays.'] };
    var o = document.createElement('dialog'), was = document.activeElement; o.className = 'xr'; o.setAttribute('aria-label', 'How XP is awarded');
    o.innerHTML = '<div class="xh"><h2>How XP is awarded</h2><button type="button">Close</button></div><div class="xb" tabindex="0"><p>You can earn up to ' + c.day + ' a day in most kinds of training, and ' + N(c.weekCap) + ' a week in total. So far this week you have ' + N(week(r)) + '.</p>' + X.ATTR.map(function (a, i) { var k = a === 'nutrition' || a === 'balance'; return '<section style="--c:' + C[i] + '"><div><h3>' + cap(a) + '</h3><span>' + (k ? sum(a, 1) + ' of ' + c.weekMost[a] + ' this week' : sum(a) + ' earned today') + '</span></div>' + T[a][0].map(function (v) { return '<div>' + v[0] + '<b>+' + v[1] + '</b></div>'; }).join('') + '<p>' + T[a][1] + '</p></section>'; }).join('') + '<p style="margin-top:14px">The same XP raises that stat, raises your level from 0 to 100, and fills your tree coin. Fill all 8 tree coins to prestige. Level 100 with all 8 prestiges brings you to the Corrupted Pine.</p></div>';
    var shut = function () { o.close(); }; o.querySelector('button').onclick = shut; o.onclick = function (e) { if (e.target === o) shut(); }; o.onclose = function () { o.remove(); if (was && was.isConnected) was.focus(); else { var b = document.querySelector('.xq'); b && b.focus(); } }; document.body.appendChild(o); o.showModal();
  }
  function week(r) { var l = r.log.length ? r.log[r.log.length - 1].day : ''; return l && X.week(l) === X.week(S.day()) ? r.week : 0; }
  var ACT = [['Sauna visit', 'sauna'], ['A stretch', 'mobility', { id: 'self' }], ['Walk 10 min', 'cardio', { id: 'walk', min: 10, walk: 1 }], ['Cardio 10 min', 'cardio', { id: 'self', min: 10 }], ['Cardio 20 min', 'cardio', { id: 'self', min: 20 }], ['Cardio 30 min', 'cardio', { id: 'self', min: 30 }]];
  function draw() {
    if (!spot || !spot.isConnected) return; var yes = on(), old = spot.parentNode.querySelector('section[aria-label="My level"]'); if (old) old.style.display = yes ? 'none' : 'flex'; if (!yes) { spot.innerHTML = ''; return; }
    if (!document.getElementById('xnCss')) { var st = document.createElement('style'); st.id = 'xnCss'; st.textContent = CSS; document.head.appendChild(st); }
    var r = P.now(), c = r.card, k = c.coins, t = k.crown ? { src: 'realm/coin_pine.webp', name: 'Pine' } : S.TIERS[X.TREES.indexOf(k.tree)], pv = k.crown ? c.pine.pct : k.pct, wn = week(r), wt = P.waiting(), signed = window.RS_A && window.RS_A.token();
    spot.innerHTML = '<section class="xn" aria-label="My XP"><p style="margin-bottom:10px;font-size:13px;color:#F5C451;font-weight:600">New XP. Only gym owners see this while it is being tested.</p><div class="xt"><div class="xc" style="--v:' + pv * 100 + '"><img src="' + t.src + '" alt="' + t.name + ' coin"></div><div><h2>Level ' + c.level + '</h2><p>' + (k.crown ? 'Pine coin<br>' + N(pv * X.CFG.pine) + ' of ' + N(X.CFG.pine) + ' XP' : k.tree + ' coin, prestige ' + k.prestige + '<br>' + N(k.into) + ' of ' + N(k.need) + ' XP') + '</p><p>Power ' + N(c.power) + ', total XP ' + N(r.total) + '</p></div><button type="button" class="xq" data-x="how" aria-label="How XP is awarded" aria-haspopup="dialog">?</button></div>'
      + '<div style="margin-top:14px">' + X.ATTR.map(function (a, i) { return '<div class="xs"><span>' + cap(a) + '</span><i style="--w:' + c.stats[a] / 10 + '%;--z:' + (r.xp[a] ? '6px' : '0') + ';--c:' + C[i] + '"></i><b>' + Math.floor(c.stats[a]) + '</b></div>'; }).join('') + '</div>'
      + '<h3>This week</h3><div class="xw"><i style="width:' + Math.min(100, wn / X.CFG.weekCap * 100) + '%"></i></div><p>' + N(wn) + ' of ' + N(X.CFG.weekCap) + ' XP' + (wn >= X.CFG.weekCap ? '. Week filled, time to rest.' : '') + '</p>'
      + '<h3>Did it outside the workout logger?</h3><div class="xl">' + ACT.map(function (a, i) { return '<button type="button" data-x="' + i + '">' + a[0] + '</button>'; }).join('') + '</div><div role="status">' + (last ? '<div class="xm"><span>' + last.t + '</span>' + (last.id ? '<button type="button" class="xu" data-x="undo">Undo</button>' : '') + '</div>' : '') + '</div>'
      + '<p style="margin-top:12px;font-size:13px">' + (!signed ? 'Kept on this phone only. Sign in to save it online.' : wt ? 'Waiting to save online: ' + wt + '. It sends by itself when there is signal.' : state === 'ok' ? 'Saved online.' : 'Checking with the online copy.') + '</p></section>';
  }
  function tap(e) {
    var b = e.target.closest('[data-x]'), x = b && b.getAttribute('data-x'); if (!b) return; if (x === 'how') return rules();
    if (x === 'undo') { P.undo(last.id); last = { t: 'Taken off.' }; } else { var a = ACT[+x], was = P.now(), id = P.log(a[1], a[2]), g = gained(was); last = { id: id, t: g.length ? g.map(function (v) { return '+' + v[1] + ' ' + cap(v[0]); }).join(', ') : 'Logged. You already have today\'s XP for that.' }; }
    draw(); var f = spot.querySelector('[data-x="' + x + '"]') || spot.querySelector('.xu'); f && f.focus({ preventScroll: true }); send();
  }
  function wake() { scan(); send(); }
  window.addEventListener('rs-account', function () { scan(); draw(); }); window.addEventListener('hashchange', function () { last = null; scan(); }); window.addEventListener('online', send);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') wake(); }); setTimeout(wake, 1500);
  window.RS_XN = { on: on, mount: function (el) { if (!el || el === spot && el.__xn) { draw(); return; } spot = el; if (!el.__xn) { el.__xn = 1; el.addEventListener('click', tap); } draw(); send(); }, now: function () { return P.now(); }, save: P };
})();
