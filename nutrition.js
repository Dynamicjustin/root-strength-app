/* Root Strength nutrition: food diary, goals, food search and the barcode scanner.
   Diaries are saved on this phone only, under rootStrength.food.<member id>.
   Where food numbers come from (each list is asked on its own and never merged into one database):
   - foods/cnf.json: Canadian Nutrient File 2026, Health Canada (Open Government Licence - Canada). Works offline.
   - Open Food Facts (Open Database License) for barcodes and brands. Needs internet.
   - foods/usda/: about 427,000 American products from USDA FoodData Central, October 2026 (public domain), split into small files that are
     fetched one at a time. Needs internet, no key. Built by tools/foods/usda_pull.py and usda_build.py.
   Amounts are per 100 g (or 100 ml) in this order: */
(function () {
  'use strict';
  var NUT = [['Calories', '', 0], ['Protein', 'g', 0], ['Carbohydrate', 'g', 0], ['Fat', 'g', 0], ['Fibre', 'g', 28], ['Sugars', 'g', 100], ['Saturated fat', 'g', 20], ['Trans fat', 'g', 0], ['Cholesterol', 'mg', 300], ['Sodium', 'mg', 2300], ['Potassium', 'mg', 3400], ['Calcium', 'mg', 1300], ['Iron', 'mg', 18]];
  var MEALS = [['b', 'Breakfast'], ['l', 'Lunch'], ['s', 'Supper'], ['x', 'Snacks']];
  var S = window.RS_S;
  /* Address of the shared label scans (tools/foodshare/). Empty means the feature is off and nothing about it shows. */
  var SHARE = window.RS_DEMO ? '' : 'https://root-strength-foods.dynamicjustin.workers.dev'; // off in the website's try-it demo, so sample members never add foods

  /* ---- saved data ---- */
  var C = null, cid = null;
  function who() { var m = S.me(); return m ? m.id : 'guest'; }
  function db() { var id = who(); if (!C || cid !== id) { cid = id; C = S.read('food.' + id, null) || {}; ['days', 'mine', 'fav', 'rec'].forEach(function (k) { C[k] = C[k] || (k === 'days' || k === 'mine' ? {} : []); }); } return C; }
  /* The diary keeps every day. After 60 days an entry drops its spare detail (it can be rebuilt); if the phone's space gets tight,
     the oldest days shrink to one total per meal, which is about 100 letters a day, so many years fit. */
  function tidy(d) {
    var k = Object.keys(d.days).sort(), old = shift(S.day(), -60), x = d.days[S.day()], g = d.goals && target(S.day()); if (x && g) x.t = [g.k, g.p, g.c, g.f];
    k.forEach(function (q) { var y = d.days[q]; if (q < old && !y.z) { y.z = 1; MEALS.forEach(function (m) { (y[m[0]] || []).forEach(function (e) { delete e.f; }); }); } });
    if (k.length > 90) for (var i = 0; JSON.stringify(d.days).length > ROOM && i < k.length - 60; i += 30) k.slice(i, i + 30).forEach(function (q) { squash(d.days[q]); });
  }
  var ROOM = 1700000;
  function squash(y) { if (y.z === 2) return; y.z = 2; MEALS.forEach(function (m) { var l = y[m[0]] || []; if (l.length > 1) y[m[0]] = [{ id: 'q', n: m[1] + ', ' + l.length + ' foods', q: 1, u: '', g: 0, v: sum(l).map(r2) }]; }); }
  function whole(e) { return e.f || (e.g > 0 && e.id !== 'q' ? { id: e.id, n: e.n, br: e.br, v: e.v.map(function (n) { return n == null ? null : r2(n * 100 / e.g); }), m: e.u && !/^m?[gl]$/.test(e.u) ? [[e.u, e.g / (e.q || 1)]] : [], ml: e.u === 'ml' ? 1 : 0, src: 'Your diary' } : null); }
  function save() {
    var d = db(), ok = function () { try { return JSON.parse(localStorage.getItem('rootStrength.food.' + cid)).n === d.n; } catch (e) { return false; } }; tidy(d); d.n = (d.n || 0) + 1;
    S.write('food.' + cid, d); if (ok()) return true; // S.write is silent when the phone is full, so check that it was kept
    Object.keys(d.days).sort().slice(0, -30).forEach(function (q) { squash(d.days[q]); }); S.write('food.' + cid, d); return ok();
  }
  /* the first time a day's food reaches the protein goal, a seedling pops up to cheer (seedling.js). Once a day. */
  function cheer(d) { var x = db().days[d], g = target(d); if (d !== S.day() || !x || x.ch || !g || !(g.p > 0) || total(d)[1] < g.p - 0.5) return; x.ch = 1; save(); try { window.dispatchEvent(new Event('rs-protein')); } catch (e) {} }
  function pref(k, v) { var a = db(); a.pref = a.pref || {}; if (v !== undefined) { a.pref[k] = v; save(); } return a.pref[k]; }
  function has(d) { var x = db().days[d]; return !!x && MEALS.some(function (m) { return (x[m[0]] || []).length; }); }
  function first() { return Object.keys(db().days).filter(has).sort()[0] || ''; }
  function streak() { var d = S.day(), n = 0; if (!has(d)) d = shift(d, -1); while (has(d)) { n++; d = shift(d, -1); } return n; }
  /* the goal as it was on that day, so looking back stays fair after goals change */
  function aim(d) { var x = db().days[d]; return x && x.t && d < S.day() ? { k: x.t[0], p: x.t[1], c: x.t[2], f: x.t[3], up: false, more: 0 } : target(d); }
  function shift(d, n) { var p = d.split('-'); return S.day(new Date(+p[0], p[1] - 1, +p[2] + n, 12).getTime()); }
  function day(d) { var x = db().days[d]; if (!x) return { b: [], l: [], s: [], x: [], w: 0 }; MEALS.forEach(function (m) { x[m[0]] = x[m[0]] || []; }); return x; }
  function open(d) { var a = db(); if (!a.days[d]) a.days[d] = { b: [], l: [], s: [], x: [], w: 0 }; if (a.days[d].z === 1) a.days[d].z = 0; return day(d); }
  function vals(food, g) { return food.v.map(function (n) { return n == null ? null : Math.round(n * g) / 100; }); }
  function sum(list) { return NUT.map(function (_, i) { return list.reduce(function (a, e) { return a + (e.v[i] || 0); }, 0); }); }
  function total(d) { var x = day(d); return sum(x.b.concat(x.l, x.s, x.x)); }
  function slim(f) { var o = { id: f.id, n: f.n, v: f.v, m: f.m, src: f.src }; if (f.br) o.br = f.br; if (f.ml) o.ml = 1; if (f.warn) o.warn = 1; if (f.sub) o.sub = f.sub; if (f.sh) o.sh = 1; if (f.uncf) o.uncf = 1; return o; }
  function touch(f, q, u) { var a = db(); a.rec = [Object.assign(slim(f), { q: q, u: u })].concat(a.rec.filter(function (r) { return r.id !== f.id; })).slice(0, 60); }
  function add(d, meal, f, g, q, u) { open(d)[meal].push({ id: f.id, n: f.n, br: f.br, g: g, q: q, u: u, v: vals(f, g), f: slim(f) }); touch(f, q, u); var ok = save(); cheer(d); return ok; }
  function change(d, meal, i, to, f, g, q, u) { var x = open(d), e = { id: f.id, n: f.n, br: f.br, g: g, q: q, u: u, v: vals(f, g), f: slim(f) }; if (to === meal) x[meal][i] = e; else { x[meal].splice(i, 1); x[to].push(e); } touch(f, q, u); var ok = save(); cheer(d); return ok; }
  function drop(d, meal, i) { var e = open(d)[meal].splice(i, 1)[0]; save(); return e; }
  function back(d, meal, i, e) { open(d)[meal].splice(i, 0, e); save(); }
  function quick(d, meal, n, v) { open(d)[meal].push({ id: 'q', n: n || 'Quick add', q: 1, u: '', g: 0, v: v }); var ok = save(); cheer(d); return ok; }
  function copy(from, to, meal) { var a = day(from)[meal]; open(to)[meal] = day(to)[meal].concat(JSON.parse(JSON.stringify(a))); save(); cheer(to); return a.length; }
  function water(d, n) { open(d).w = Math.max(0, Math.min(30, n)); save(); }
  function isFav(id) { return db().fav.some(function (f) { return f.id === id; }); }
  function fav(f) { var a = db(), on = isFav(f.id); a.fav = on ? a.fav.filter(function (x) { return x.id !== f.id; }) : [slim(f)].concat(a.fav); save(); return !on; }
  function keepMine(f) { db().mine[f.id] = slim(f); return save(); }
  function dropMine(id) { delete db().mine[id]; save(); }
  function mine() { var a = db().mine; return Object.keys(a).map(function (k) { return a[k]; }).filter(function (f) { return f.src === 'You'; }).reverse(); }

  /* ---- goals ---- */
  var ACT = [['Mostly sitting', 1.3], ['On my feet some of the day', 1.45], ['On my feet most of the day', 1.6], ['Hard physical work', 1.75]];
  /* Resting energy by Mifflin-St Jeor, then everyday movement. Nobody is given a target under their own resting needs. */
  function calc(p) {
    var h = p.cm / 100, bmi = p.kg / (h * h), rest = 10 * p.kg + 6.25 * p.cm - 5 * p.age + (p.sex === 'm' ? 5 : -161), burn = rest * ACT[p.act][1], aim = p.aim, note = '';
    if (aim === 'lose' && bmi < 20) { aim = 'keep'; note = "Your weight is already on the lower side, so this is set to keep it steady. A doctor or dietitian can help if you'd like to change it."; }
    var k = aim === 'lose' ? Math.max(burn * 0.85, rest * 1.1, p.sex === 'm' ? 1600 : 1400) : aim === 'gain' ? burn * 1.1 : burn; k = Math.round(k / 10) * 10;
    var ref = Math.min(p.kg, 27 * h * h), pr = Math.round(Math.min(ref * (aim === 'lose' ? 1.8 : 1.6), k * 0.35 / 4) / 5) * 5, ft = Math.round(k * 0.28 / 9), cb = Math.round((k - pr * 4 - ft * 9) / 4);
    return { k: k, p: pr, c: cb, f: ft, note: note };
  }
  function goals() { return db().goals || null; }
  function setGoals(g) { db().goals = g; save(); }
  function trained(d) { var m = S.me(); if (!m) return false; return Object.keys(m.hist || {}).some(function (k) { return m.hist[k].some(function (h) { return h.d === d; }); }); }
  /* Training days: a bit more to eat, nearly all of it carbs, once that day's workout is saved in Train. */
  function target(d) { var g = goals(); if (!g) return null; var up = g.up !== false && trained(d), more = up ? Math.round(g.k * 0.08 / 10) * 10 : 0; return { k: g.k + more, p: g.p, c: g.c + Math.round(more / 4), f: g.f, up: up, more: more }; }

  /* ---- the Canadian list ---- */
  var L = null, wait = null;
  var SY = { yogurt: ['yogurt', 'yogourt'], cooked: ['cook', 'boil', 'bake', 'roast', 'broil', 'fried', 'prepar', 'heat', 'steam', 'braise'], grilled: ['grill', 'broil', 'cook'], bbq: ['bbq', 'barbec'], fries: ['fries', 'french fried'], fry: ['fry', 'fried', 'fries'], timbit: ['doughnut hole', 'doughnut'], soda: ['soda', 'carbonated'], buffalo: ['buffalo', 'bison'], venison: ['venison', 'deer'], donut: ['donut', 'doughnut'], hamburger: ['hamburger', 'cheeseburger', 'burger'], egg: ['egg'], chip: ['chip', 'crisp'], fiber: ['fibre', 'fiber'], burger: ['hamburger', 'cheeseburger', 'burger'], pickerel: ['pickerel', 'walleye'], perogy: ['perog', 'pierog'], pierogy: ['perog', 'pierog'] };
  function norm(s) { return (' ' + String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/['\u2019]/g, '').replace(/[^a-z0-9%.]+/g, ' ')).replace(/\s+/g, ' '); }
  function stem(w) { return w.length > 4 && /ies$/.test(w) ? w.slice(0, -3) + 'y' : w.length > 4 && /oes$/.test(w) ? w.slice(0, -2) : w.length > 3 && /[^s]s$/.test(w) ? w.slice(0, -1) : w; }
  function load() {
    if (L) return Promise.resolve(L); if (wait) return wait;
    return (wait = fetch('foods/cnf.json?v=' + (window.RS_VERSION || 1)).then(function (r) { if (!r.ok) throw new Error('list'); return r.json(); }).then(function (j) {
      var pop = {}; j.pop.forEach(function (p, i) { pop[p[0]] = [p[1], p[2] || '', i]; });
      L = j.f.map(function (a) { var p = pop[a[0]], o = { id: 'c' + a[0], n: p ? p[0] : a[1], sub: p ? a[1] : '', v: a[4], src: 'Health Canada', m: [], pop: p ? 1 : 0 };
        for (var i = 0; i < a[5].length; i += 2) o.m.push([j.m[a[5][i]], a[5][i + 1]]); o.nm = norm(o.n); o.tx = norm((p ? p[0] + ' ' + p[1] + ' ' : '') + a[1] + ' ' + a[2]);
        o.lo = /babyfood|infant|dehydrated|dry mix|unprepared|powder|imitation|freeze-dried|condensed|flour\b|unheated|not heated/i.test(a[1]) ? 30 : /^fast foods, (?!pizza)/i.test(a[1]) ? 7 : 0; return o; });
      return L; }).catch(function (e) { wait = null; throw e; }));
  }
  function hit(tx, ws) { for (var i = 0; i < ws.length; i++) if (tx.indexOf(' ' + ws[i]) >= 0) return true; return false; }
  function search(q) {
    if (!L) return []; var words = norm(q).trim().split(' ').filter(Boolean); if (!words.length) return [];
    var toks = words.map(function (w, i) { var s = stem(w); return i < words.length - 1 || w.length > 3 ? (SY[w] || SY[s] || [s]) : [w]; }), first = toks[0], out = [], full = norm(q).trim();
    var own = {}; mine().concat(db().rec, db().fav).forEach(function (f) { if (own[f.id]) return; own[f.id] = 1; var tx = norm(f.n + ' ' + (f.br || '') + ' ' + (f.sub || '')); if (toks.every(function (t) { return hit(tx, t); })) out.push([120 - f.n.length * 0.2, f]); });
    L.forEach(function (f) {
      if (own[f.id]) return; for (var i = 0; i < toks.length; i++) if (!hit(f.tx, toks[i])) return;
      var lw = words[words.length - 1]; if (lw.length < 4 && f.tx.indexOf(' ' + lw + ' ') < 0 && f.tx.indexOf(' ' + lw + 's ') < 0 && !SY[lw] && f.nm.indexOf(' ' + lw) !== 0 && words.length === 1) return; // three letters only count at the start of a name
      var s = -f.n.length * 0.18 - f.lo; if (toks.every(function (t) { return hit(f.nm, t); })) s += f.pop ? 60 : 15; else if (f.pop) s += 18; if (first.some(function (w) { return f.nm.indexOf(' ' + w) === 0; })) s += 22; if (f.nm.trim().indexOf(full) === 0) s += 12;
      words.forEach(function (w, i) { var t = ' ' + f.tx.trim().replace(/[.%]/g, '') + ' ', b = toks[i][0]; if (!SY[w] && !SY[stem(w)] && w.length < 5 && t.indexOf(' ' + w + ' ') < 0 && t.indexOf(' ' + b + ' ') < 0 && t.indexOf(' ' + b + 's ') < 0) s -= 25; }); // "pho" is not phosphate
      out.push([s, f]);
    });
    return out.sort(function (a, b) { return b[0] - a[0]; }).slice(0, 40).map(function (x) { return x[1]; });
  }

  /* Restaurant names people type -> the plain version of that food in the Canadian list (food codes). These are look-alikes, never the
     restaurant's own numbers, and the screen says so. Do not copy a restaurant's or another app's food list in here. */
  var SIM = [
    [/big ?mac|big xtra/, [6247, 4622, 6242]], [/quarter ?pounder|baconator/, [6245, 6243, 4624]], [/whopper/, [6237, 6244, 6236]], [/junior chicken|mc ?chicken|zinger|crispy chicken (sandwich|burger)/, [6339, 4629]],
    [/(teen|mozza|bacon) ?burger/, [4624, 6244]], [/(mama|papa|grandpa|uncle|dave s|daves) ?(burger|single|double)/, [6239, 4669, 4627]], [/mc ?double|double cheese ?burger/, [6242, 4620]], [/filet ?o ?fish|fish (burger|sandwich)/, [4633, 4632]],
    [/mc ?muffin|english muffin sandwich|breakfast sandwich/, [4551, 4552, 4550, 4537, 6249]], [/mc ?griddle/, [6422, 6423, 6537]], [/hash ?browns?/, [4556]], [/mc ?nugget|chicken nugget|tim ?nugget/, [5864, 7035]], [/chicken (strip|tender|finger)s?/, [6248, 5864]],
    [/snack ?wrap|chicken (caesar |ranch )?wrap/, [7641, 7642, 6754]], [/kfc|fried chicken|popeyes|mary brown/, [6798, 6804, 6801, 6808]], [/mc ?flurry|blizzard/, [6341, 6340]], [/sundae/, [4562, 4561, 4563]], [/soft ?serve|(ice cream|dairy queen|dq) cone/, [4557, 4158]], [/milk ?shake|frosty/, [2905, 2906, 2932]],
    [/tim ?bits?|(donut|doughnut) holes?/, [3897, 3891]], [/chai (tea )?latte/, [6703]], [/latte|cappuccino|flat white/, [6704]], [/french cruller/, [3895]], [/boston cream/, [3896]],
    [/footlong|6 ?inch|(^| )subs?( |$)|subway|submarine/, [6756, 7636, 7637, 7635, 7638, 7639, 4650, 4652, 7633, 6757]], [/shawarma|gyros?( |$)|donair|doner/, [6758]], [/(california|dynamite|maki|tuna|salmon) roll|sushi/, [6764, 6763]], [/quesadilla/, [7102]], [/crunch ?wrap|taco bell|hard taco/, [4609, 7098, 7100]], [/burrito/, [4591, 4590, 4587, 7643]], [/nachos?/, [4605, 4607]],
    [/onion rings?/, [4656]], [/(^| )fries|french fry/, [4664]], [/pepperoni pizza|pizza pepperoni/, [6429, 6430, 7096]], [/pizza ?(hut|73|pizza)|domino|little caesar|papa john|pizza slice|slice of pizza/, [6425, 6429, 6781, 7092]], [/corn ?dog|pogo/, [4646]], [/coleslaw/, [4653]], [/mashed potato/, [4665]]
  ], CHAIN = /(^| )(mc ?donalds?|tim hortons?|tims|burger king|wendys?|a ?& ?w|a w|subway|harveys?|dairy queen|dq|starbucks|kfc|popeyes|mary browns?|taco bell|pizza hut|dominos?|little caesars?|boston pizza|swiss chalet|sals?|salisbury house|robins( donuts?)?|second cup|mr sub|quiznos|five guys|arbys?|panago|pizza pizza)(?= |$)/;
  function alike(q) {
    if (!L) return []; var t = norm(q).trim(), ids = [], out = []; if (t.length < 3) return [];
    SIM.forEach(function (x) { if (x[0].test(t)) x[1].forEach(function (c) { if (ids.indexOf('c' + c) < 0) ids.push('c' + c); }); });
    if (!BY) { BY = {}; L.forEach(function (f) { BY[f.id] = f; }); } ids.forEach(function (i) { if (BY[i]) out.push(BY[i]); });
    if (!out.length && CHAIN.test(t)) { t = t.replace(CHAIN, ' ').trim(); if (t) out = search(t); }
    return out.slice(0, 8);
  }
  var BY = null;

  /* ---- amounts ---- */
  var CUP = { '5 ml': '1 tsp (5 ml)', '15 ml': '1 tbsp (15 ml)', '30 ml': '2 tbsp (30 ml)', '60 ml': '\u00bc cup (60 ml)', '125 ml': '\u00bd cup (125 ml)', '175 ml': '\u00be cup (175 ml)', '250 ml': '1 cup (250 ml)' };
  function plain(l) { var m = /^(5|15|30|60|125|175|250) ml(.*)$/.exec(l); return m ? CUP[m[1] + ' ml'] + m[2].replace(/^,/, '') : l; }
  function units(f) {
    var a = (f.m || []).map(function (m) { return { l: plain(m[0]), g: m[1], raw: m[0] }; }), has = function (r) { return a.some(function (u) { return r.test(u.raw); }); };
    if (has(/^(125|250) ml/)) a = a.filter(function (u) { return !/^100 ml/.test(u.raw); });
    if (a.length > 9) a = a.filter(function (u) { return !/^(100|125|60) ml|extra|pee wee|strip|ice cube/.test(u.raw); }).slice(0, 9);
    a.push({ l: f.ml ? 'ml' : 'g', g: 1, raw: 'g', w: 1 }); return a;
  }
  function start(f) { // the serving most people mean
    var a = units(f), T = [/serving size|^serving/i, /^amount to make/, /^1 large egg\b/, /^1 medium/, /^1 slice(?! raw)/, /^1 (bottle|can)\b(?!.*drained)/, /^1 (?!small|mini|extra|pee|thin|round|oyster|saltine|packet|pat\b|wedge|leaf|ring|floweret|spear|cherry|ice|creamer|stick|bunch|head|breast)/, /^75 g serving/, /^15 ml/, /^175 ml/, /^250 ml/, /^125 ml/];
    if (f.v[3] > 60 || f.v[9] > 1500) T = [/serving/i, /^15 ml/, /^1 /]; else if (/milk|juice|coffee|tea,|water|soup/i.test(f.n)) T.unshift(/^250 ml/);
    for (var i = 0; i < T.length; i++) for (var k = 0; k < a.length; k++) if (T[i].test(a[k].raw)) return { q: 1, i: k };
    return { q: 100, i: a.length - 1 };
  }

  /* ---- online lists ---- */
  function get(url) { var c = window.AbortController ? new AbortController() : null, t = setTimeout(function () { if (c) c.abort(); }, 12000); return fetch(url, c ? { signal: c.signal } : {}).then(function (r) { clearTimeout(t); if (r.status === 404) return null; if (!r.ok) throw new Error('http ' + r.status); return r.json(); }, function (e) { clearTimeout(t); throw e; }); }
  function num(x) { if (x === '' || x == null) return null; x = Number(x); return isFinite(x) && x >= 0 ? x : null; }
  function r2(x) { return x == null ? null : Math.round(x * 100) / 100; }
  function check(f) { var v = f.v, k = v[0], e = (v[1] || 0) * 4 + (v[2] || 0) * 4 + (v[3] || 0) * 9, fb = (v[4] || 0) * 4; if (k > 950 || v[1] > 100 || v[2] > 100 || v[3] > 100 || (v[1] || 0) + (v[2] || 0) + (v[3] || 0) > 108 || (v[1] != null && v[2] != null && v[3] != null && (k - e > Math.max(45, k * 0.35) || e - fb - k > Math.max(45, k * 0.35)))) f.warn = 1; return f; }
  function caps(s) { s = String(s || '').trim(); return s && s === s.toUpperCase() ? s.toLowerCase().replace(/(^|[\s,(\/-])([a-z])/g, function (_, a, b) { return a + b.toUpperCase(); }) : s; }
  var OF = 'code,product_name,product_name_en,generic_name,brands,quantity,serving_size,serving_quantity,serving_quantity_unit,nutriments';
  function fromOFF(p) {
    if (!p) return null; var n = p.nutriments || {}, g = function (k) { return num(n[k + '_100g']); }, mg = function (k) { var x = g(k); return x == null ? null : r2(x * 1000); }, kc = g('energy-kcal'); if (kc == null && g('energy') != null) kc = Math.round(g('energy') / 4.184);
    var name = caps(p.product_name_en || p.product_name || p.generic_name), sq = num(p.serving_quantity), ss = String(p.serving_size || ''), ml = /\d\s*(ml|cl|l)\b/i.test(ss) || (!ss && /\d\s*(ml|cl|l)\b/i.test(p.quantity || '')) || p.serving_quantity_unit === 'ml';
    var f = { id: 'b' + clean(p.code), n: name, br: caps(String([].concat(p.brands || '')[0]).replace(/^[a-z]{2}:/, '').split(',')[0].replace(/^[^A-Z]+$/, function (x) { return x.replace(/-/g, ' ').toUpperCase(); })), src: 'Open Food Facts', m: sq ? [[(ss ? '1 serving: ' + ss.trim() : '1 serving (' + sq + (ml ? ' ml)' : ' g)')), sq]] : [], v: [kc, g('proteins'), g('carbohydrates'), g('fat'), g('fiber'), g('sugars'), g('saturated-fat'), g('trans-fat'), mg('cholesterol'), mg('sodium'), mg('potassium'), mg('calcium'), mg('iron')].map(r2) };
    if (ml) f.ml = 1; f.ok = !!name && kc != null; return check(f);
  }
  /* the USDA list, hosted with the app. p/: products, b/: barcode to product, t/: search word to products */
  var UD = {}, UV = '?v=2610';
  function uget(f) { return UD[f] || (UD[f] = get('foods/usda/' + f + '.json' + UV).catch(function (e) { delete UD[f]; throw e; })); }
  function fromUSDA(a) {
    if (!a) return null; var n = a[2].split(','), sq = a[4], u = a[5] ? ' ml' : ' g', f = { id: 'b' + a[6], n: a[0], br: a[1], src: 'USDA', m: sq ? [['1 serving' + (a[3] ? ': ' + a[3] : '') + ' (' + sq + u + ')', sq]] : [], v: NUT.map(function (_, i) { return n[i] ? +n[i] : null; }) };
    if (a[5]) f.ml = 1; f.ok = f.v[0] != null; return check(f);
  }
  function uitem(i, ab) { return uget('p/' + Math.floor(i / ab.ch)).then(function (l) { return fromUSDA(l && l[i % ab.ch]); }); }
  function ucode(k) { return uget('about').then(function (ab) { return uget('b/' + (+k % ab.nb)).then(function (b) { return b && b[k] != null ? uitem(b[k], ab) : null; }); }); }
  var DULL = / (with|and|of|in|the|an|or|for|to|on|from|by) /g;
  function usearch(q) {
    var w = (' ' + String(q).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'\u2019]/g, '').replace(/[^a-z0-9]+/g, '  ') + ' ').replace(DULL, ' ').trim().split(/\s+/).filter(function (x) { return x.length > 1; }).map(stem); if (!w.length) return Promise.resolve([]);
    return uget('about').then(function (ab) {
      return Promise.all(w.map(function (x) { var k = x.slice(0, 2); if (ab.t.indexOf(k) < 0) return new Map(); return uget('t/' + k).then(function (t) { var out = new Map(); Object.keys(t).forEach(function (y) { if (y === x || x.length > 2 && y.indexOf(x) === 0) { var n = 0, far = y === x ? 0 : 1; t[y].split(' ').forEach(function (d) { n += parseInt(d, 36); if (!far || !out.has(n)) out.set(n, far); }); } }); return out; }); })).then(function (sets) {
        sets.sort(function (a, b) { return a.size - b.size; }); var far = function (i) { return sets.reduce(function (a, z) { return a + z.get(i); }, 0); }, all = Array.from(sets[0].keys()).filter(function (i) { return sets.every(function (z) { return z.has(i); }); }).map(function (i) { return [far(i), i]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }), sure = all.filter(function (x) { return !x[0]; });
        // whole words first, then the shortest names. With plenty of whole-word matches the half matches are left out.
        return Promise.all((sure.length > 9 ? sure : all).slice(0, 60).map(function (x) { return uitem(x[1], ab); })).then(function (l) { return rank(l, q); });
      });
    });
  }
  /* products whose name holds the words as typed come first, then names with every word in them, then the rest */
  function rank(l, q) {
    var full = norm(q).trim(), w = full.split(' ').map(stem); return l.filter(Boolean).map(function (f, i) { var n = norm(f.n), t = n + norm(f.br); return [full && n.indexOf(' ' + full) >= 0 ? 0 : w.every(function (x) { return n.indexOf(' ' + x) >= 0; }) ? 1 : w.every(function (x) { return t.indexOf(' ' + x) >= 0; }) ? 2 : 3, i, f]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }).map(function (x) { return x[2]; });
  }
  function clean(c) { return String(c || '').replace(/\D/g, '').replace(/^0+/, ''); }
  function online(q) {
    var bad = 0, no = function () { bad++; return []; };
    var off = function (more, size) { return get('https://search.openfoodfacts.org/search?page_size=' + size + '&langs=en,fr&fields=code,product_name,generic_name,brands,quantity,serving_size,serving_quantity,serving_quantity_unit,nutriments&q=' + encodeURIComponent(q.trim().replace(/["():\\*?~^\[\]{}\/]/g, ' ') + more)).then(function (j) { return ((j && j.hits) || []).map(function (p) { ['product_name', 'generic_name'].forEach(function (k) { var x = p[k]; if (x && typeof x === 'object') p[k] = x.en || x.main || x.fr || x[Object.keys(x)[0]]; }); var f = fromOFF(p); if (f && f.n) { f.ok = true; f.more = 1; } return f; }).filter(function (f) { return f && f.ok; }); }); };
    // one question for Canada. Only when it finds few, a second one for every country (Open Food Facts allows about 10 a minute).
    var a = off(' countries:"en:canada"', 24).then(function (l) { return l.length > 11 ? [l, []] : off('', 40).then(function (w) { return [l, rank(w, q)]; }, function () { return [l, []]; }); }).catch(function () { bad++; return [[], []]; });
    var b = usearch(q).catch(no);
    return Promise.all([a, b]).then(function (r) { var seen = {}; return { bad: bad, list: r[0][0].concat(r[1].slice(0, 30), r[0][1], r[1].slice(30)).filter(function (f) { if (!f || !f.ok) return false; var k = f.id, n = norm(f.n + ' ' + f.br) + Math.round((f.v[0] || 0) / 5); if (seen[k] || seen[n]) return false; seen[k] = seen[n] = 1; return true; }).slice(0, 60) }; }); // the same product in several pack sizes shows once
  }
  /* barcode numbers: check digit, and the short UPC-E form written out in full */
  function valid(c) { if (!/^\d{8}$|^\d{12,14}$/.test(c)) return false; var s = 0; for (var i = c.length - 2, k = 3; i >= 0; i--, k = 4 - k) s += c[i] * k; return (10 - s % 10) % 10 === +c[c.length - 1]; }
  function upce(c) { var d = c.slice(1, 7), l = d[5], b = l < 3 ? d.slice(0, 2) + l + '0000' + d.slice(2, 5) : l === '3' ? d.slice(0, 3) + '00000' + d.slice(3, 5) : l === '4' ? d.slice(0, 4) + '00000' + d[4] : d.slice(0, 5) + '0000' + l; return c[0] + b + c[7]; }
  function byCode(code) {
    var k = clean(code), id = 'b' + k, a = db(), had = a.mine[id]; if (had) return Promise.resolve({ food: had });
    var full = ('0000000000000' + k).slice(-13), down = 0, part = null;
    return get('https://world.openfoodfacts.org/api/v2/product/' + (k.length <= 8 ? ('00000000' + k).slice(-8) : full) + '.json?fields=' + OF).then(function (j) { var f = j && j.product ? fromOFF(j.product) : null; if (f) f.id = id; if (f && !f.ok) { part = f; f = null; } return f; }).catch(function () { down++; return null; }).then(function (f) {
      if (f && !f.warn) return f;
      return ucode(k).then(function (u) { return u && u.ok && !u.warn ? u : f; }).catch(function () { down++; return f; });
    }).then(function (f) { return f && !f.warn ? f : shared(k).then(function (m) { return m || f; }, function () { return f; }); }).then(function (f) { if (f && f.uncf) return { food: f }; if (f) { a.mine[id] = slim(f); var ks = Object.keys(a.mine).filter(function (x) { return a.mine[x].src !== 'You'; }); if (ks.length > 300) delete a.mine[ks[0]]; save(); return { food: f }; } return { none: true, down: down === 2, code: k, part: part }; });
  }

  /* ---- label scans shared between members ----
     Only what a member read off their own package is sent: never a food that came from Open Food Facts or another list, and no name or account. */
  function phone() { var a = db(); if (!a.pid) { var r = new Uint8Array(12); crypto.getRandomValues(r); a.pid = Array.from(r).map(function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); save(); } return a.pid; }
  function shared(k) { if (!SHARE) return Promise.resolve(null); return get(SHARE + '/f/' + k).then(function (j) { if (!j || !Array.isArray(j.v) || j.v.length !== 13) return null; var f = { id: 'b' + k, n: String(j.n), br: String(j.br || ''), src: 'Members', v: j.v.map(num), m: Array.isArray(j.m) ? j.m.slice(0, 1) : [] }; if (j.ml) f.ml = 1; if (!j.ok) f.uncf = 1; f.ok = f.v[0] != null; return f.ok ? check(f) : null; }); }
  /* answers 'sent', 'later' (no internet, it stays in line) or 'no' (the list did not take it) */
  var told = {};
  function share(f) { if (!SHARE || !/^b\d/.test(f.id)) return Promise.resolve('no'); var a = db(); a.out = (a.out || []).filter(function (x) { return x.code !== f.id.slice(1); }).concat([{ code: f.id.slice(1), n: f.n, br: f.br || '', v: f.v, m: f.m, ml: f.ml ? 1 : 0 }]).slice(-40); save(); return new Promise(function (ok) { told[f.id.slice(1)] = ok; send(); }); }
  function tell(x, r) { if (told[x.code]) { told[x.code](r); delete told[x.code]; } }
  var sending = false;
  function send() { // anything saved without internet goes out the next time the food list is opened
    var a = db(), x = (a.out || [])[0]; if (!SHARE || !x || sending) return; sending = true;
    fetch(SHARE + '/f', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.assign({ by: phone() }, x)) }).then(function (r) { sending = false; if (r.ok || r.status === 422 || r.status === 413) { a.out = a.out.filter(function (y) { return y !== x; }); if (db() === a) save(); tell(x, r.ok ? 'sent' : 'no'); send(); } else Object.keys(told).forEach(function (k) { tell({ code: k }, 'later'); }); }, function () { sending = false; Object.keys(told).forEach(function (k) { tell({ code: k }, 'later'); }); });
  }

  /* ---- the camera ---- */
  var Z = null;
  function reader() { if (Z) return Z; Z = new Promise(function (ok, no) { var s = document.createElement('script'); s.src = 'scan/zxing.js?v=' + (window.RS_VERSION || 1); s.onload = function () { ok(); }; s.onerror = no; document.head.appendChild(s); }).then(function () { var X = window.ZXingWASM; return Promise.resolve(X.prepareZXingModule({ overrides: { locateFile: function (p, pre) { return /\.wasm$/.test(p) ? 'scan/' + p : pre + p; } }, fireImmediately: true })).then(function () { return X; }); }); Z.catch(function () { Z = null; }); return Z; }
  var OPT = { formats: ['EAN13', 'UPCA', 'EAN8', 'UPCE'], tryHarder: true, tryRotate: true, maxNumberOfSymbols: 1 };
  function read(X, img) { return X.readBarcodes(img, OPT).then(function (r) { var b = r && r[0]; if (!b || !b.text) return null; var t = b.text.replace(/\D/g, ''); if (/UPC-?E/i.test(b.format) && t.length === 8) t = upce(t); return valid(t) ? t : null; }); }
  /* Phones decide when to ask about the camera; a web app can't turn the question off. From the second scan on, if the phone still isn't
     set to always allow it, show where that setting is. "Got it" hides this for good. */
  function camTip(o) {
    if (pref('camTip')) return; var n = (pref('camAsk') || 0) + 1, ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), and = /Android/.test(ua); if (!ios && !and) return;
    var show = function () {
      pref('camAsk', n); if (n < 2 || !o.isConnected) return; var d = document.createElement('div'); d.setAttribute('role', 'note'); d.setAttribute('data-a', 'tip');
      d.style.cssText = 'position:absolute;left:14px;right:14px;top:calc(max(16px,env(safe-area-inset-top)) + 58px);padding:12px 14px;border-radius:18px;border:1px solid #3A3C44;background:rgba(18,19,23,.96);display:flex;gap:12px;align-items:center;font-size:14px;line-height:1.4';
      d.innerHTML = '<span style="flex:1;min-width:0"><b style="display:block">Tired of the camera question?</b>' + (ios ? 'In your iPhone Settings, tap Apps, Safari, Camera, then Allow. This allows it for every website you open in Safari.' : 'When your phone asks, pick \u201cWhile visiting the site\u201d, not \u201cOnly this time\u201d.') + '</span><button type="button" style="flex:none;min-height:44px;padding:0 16px;border:0;border-radius:22px;background:#F2F3F5;color:#0B0B0D;font:700 14px Inter,system-ui,sans-serif;cursor:pointer">Got it</button>';
      d.querySelector('button').onclick = function () { pref('camTip', 1); d.remove(); }; o.firstChild.appendChild(d);
    };
    if (navigator.permissions && navigator.permissions.query) navigator.permissions.query({ name: 'camera' }).then(function (p) { if (p.state === 'prompt') show(); }, show); else show();
  }
  function scan(done) {
    var o = document.createElement('div'), was = document.activeElement, st = null, dead = false, timer = 0, lastC = '', X = null, turn = 0, broke = 0; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', 'Scan a barcode');
    o.style.cssText = 'position:fixed;inset:0;z-index:98;background:#050608;color:#F2F3F5;font:15px/1.45 Inter,system-ui,sans-serif;display:flex;justify-content:center';
    o.innerHTML = '<div style="position:relative;width:100%;max-width:480px;overflow:hidden"><video playsinline muted autoplay style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"></video>' +
      '<div aria-hidden="true" style="position:absolute;left:8%;right:8%;top:30%;height:26%;border-radius:22px;border:2px solid #FF8A2A;box-shadow:0 0 0 200vmax rgba(5,6,8,.58),0 0 34px rgba(255,90,30,.55),inset 0 0 24px rgba(255,90,30,.25)"><i style="position:absolute;left:6%;right:6%;top:50%;height:2px;background:linear-gradient(90deg,transparent,#FFB347,#FF5A36,#FFB347,transparent);box-shadow:0 0 12px #FF5A36"></i></div>' +
      '<div style="position:absolute;left:0;right:0;top:0;padding:max(16px,env(safe-area-inset-top)) 16px 0;display:flex;align-items:center;justify-content:space-between;gap:12px"><b style="font:800 26px/1 \'Saira Condensed\',sans-serif">Scan a barcode</b><button type="button" data-a="x" aria-label="Close" style="width:46px;height:46px;border-radius:23px;border:1px solid #3A3C44;background:rgba(8,9,11,.8);color:#F2F3F5;font:400 26px/1 Inter;cursor:pointer">\u00d7</button></div>' +
      '<div style="position:absolute;left:0;right:0;bottom:0;padding:18px 18px max(22px,env(safe-area-inset-bottom));background:linear-gradient(transparent,rgba(5,6,8,.94) 26%);display:flex;flex-direction:column;gap:12px"><p role="status" data-a="s" style="margin:0;text-align:center;font-weight:600">Starting the camera\u2026</p>' +
      '<form style="display:flex;gap:8px"><input inputmode="numeric" autocomplete="off" aria-label="Barcode number" placeholder="Or type the number" style="flex:1;min-width:0;height:48px;box-sizing:border-box;border-radius:24px;border:1px solid #3A3C44;background:#121317;color:#F2F3F5;padding:0 16px;font:16px Inter,system-ui,sans-serif"><button style="height:48px;padding:0 18px;border:0;border-radius:24px;background:#E0361C;color:#fff;font:700 15px Inter,system-ui,sans-serif;cursor:pointer">Look up</button></form>' +
      '<div style="display:flex;gap:8px"><button type="button" data-a="t" hidden style="flex:1;height:46px;border-radius:23px;border:1px solid #3A3C44;background:#16171B;color:#F2F3F5;font:700 14px Inter,system-ui,sans-serif;cursor:pointer">Light on</button><label style="flex:1;height:46px;box-sizing:border-box;border-radius:23px;border:1px solid #3A3C44;background:#16171B;font:700 14px Inter,system-ui,sans-serif;display:flex;align-items:center;justify-content:center;cursor:pointer">Use a photo<input type="file" accept="image/*" style="position:absolute;width:1px;height:1px;opacity:0"></label></div></div></div>';
    var q = function (s) { return o.querySelector(s); }, say = function (t) { q('[data-a=s]').textContent = t; }, v = q('video'), cv = document.createElement('canvas'), cx = cv.getContext('2d', { willReadFrequently: true });
    function close() { if (dead) return; dead = true; clearTimeout(timer); if (st) st.getTracks().forEach(function (t) { t.stop(); }); window.removeEventListener('hashchange', close); document.removeEventListener('visibilitychange', hid); o.remove(); if (was && was.focus) was.focus(); }
    function hid() { if (document.hidden) close(); }
    function got(c) { if (dead) return; try { navigator.vibrate && navigator.vibrate(60); } catch (e) {} S.sound.chime && S.sound.chime(); close(); done(c); }
    function loop() {
      if (dead) return; var w = v.videoWidth, h = v.videoHeight; if (!w || !X) { timer = setTimeout(loop, 120); return; }
      // read only what is inside the glowing frame
      var bw = v.clientWidth, bh = v.clientHeight, k = Math.max(bw / w, bh / h), sw = Math.min(w, bw * 0.92 / k), sh = Math.min(h, bh * 0.32 / k), sx = (w - sw) / 2, sy = Math.max(0, Math.min(h - sh, (h - bh / k) / 2 + bh * 0.27 / k)), z; if (++turn % 3 === 0) { sx = sy = 0; sw = w; sh = h; } z = Math.min(1, (turn % 3 ? 1100 : 1400) / sw); cv.width = Math.round(sw * z); cv.height = Math.round(sh * z); cx.drawImage(v, sx, sy, sw, sh, 0, 0, cv.width, cv.height);
      read(X, cx.getImageData(0, 0, cv.width, cv.height)).then(function (c) { if (c && c === lastC) return got(c); lastC = c || lastC; timer = setTimeout(loop, c ? 30 : 110); }, function () { timer = setTimeout(loop, 300); });
    }
    q('[data-a=x]').onclick = close; o.onkeydown = function (e) { if (e.key === 'Escape') close(); };
    q('form').onsubmit = function (e) { e.preventDefault(); var c = q('form input').value.replace(/\D/g, ''); if (c.length === 11) c = '0' + c; if (valid(c)) got(c); else say(c.length < 8 ? 'Type all the digits under the bars, small ones at the ends too.' : "That number doesn't look right. Check each digit."); };
    q('input[type=file]').onchange = function (e) { var f = e.target.files[0]; if (!f) return; say('Reading the photo\u2026'); var im = new Image(), u = URL.createObjectURL(f); im.onload = function () { reader().then(function (x) { var tries = [1600, 900, 2400], i = 0; (function go() { if (dead) return; if (i >= tries.length) { say("Couldn't find a barcode in that photo. Try closer, flat and in good light."); return; } var z = Math.min(1, tries[i++] / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = im.width * z; c.height = im.height * z; var g = c.getContext('2d'); g.drawImage(im, 0, 0, c.width, c.height); read(x, g.getImageData(0, 0, c.width, c.height)).then(function (t) { t ? got(t) : go(); }, go); })(); }, function () { say("The scanner couldn't load. Check your internet, or type the number."); }); URL.revokeObjectURL(u); }; im.onerror = function () { say("That photo couldn't be opened."); }; im.src = u; };
    window.addEventListener('hashchange', close); document.addEventListener('visibilitychange', hid); document.body.appendChild(o); q('[data-a=x]').focus();
    reader().then(function (x) { X = x; }, function () { broke = 1; say("The scanner couldn't load. Check your internet, or type the number."); });
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) say("This browser won't share the camera. Use a photo, or type the number.");
    else camTip(o), navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } } }).then(function (s) {
      if (dead) { s.getTracks().forEach(function (t) { t.stop(); }); return; } st = s; v.srcObject = s; v.play && v.play().catch(function () {}); if (!broke) say('Hold the bars inside the frame.'); var t = s.getVideoTracks()[0], cap = t.getCapabilities ? t.getCapabilities() : {};
      if (cap.focusMode && cap.focusMode.indexOf('continuous') >= 0) t.applyConstraints({ advanced: [{ focusMode: 'continuous' }] }).catch(function () {});
      if (cap.torch) { var b = q('[data-a=t]'), on = false; b.hidden = false; b.onclick = function () { on = !on; t.applyConstraints({ advanced: [{ torch: on }] }).then(function () { b.textContent = on ? 'Light off' : 'Light on'; }, function () {}); }; }
      loop();
    }, function (e) { say(e && e.name === 'NotAllowedError' ? 'The camera is turned off for this app. Allow it in your phone settings, or type the number.' : "The camera didn't open. Use a photo, or type the number."); });
    return close;
  }

  window.RS_F = { NUT: NUT, MEALS: MEALS, ACT: ACT, day: day, shift: shift, total: total, sum: sum, vals: vals, add: add, change: change, drop: drop, back: back, quick: quick, copy: copy, water: water, fav: fav, isFav: isFav, favs: function () { return db().fav; }, recent: function () { return db().rec; }, mine: mine, keepMine: keepMine, dropMine: dropMine,
    aim: aim, whole: whole, has: has, first: first, streak: streak, pref: pref, calc: calc, goals: goals, setGoals: setGoals, target: target, load: load, ready: function () { return !!L; }, search: search, alike: alike, units: units, start: start, online: online, byCode: byCode, scan: scan, valid: valid, upce: upce, clean: clean, check: check, fromOFF: fromOFF, ucode: ucode, usearch: usearch, sharing: function () { return !!SHARE; }, share: share, send: send, read: read, reader: reader, cur: null };
})();
