/* Root Strength progress avatar (RS_BODY): the member's own avatar changes shape, a little at a time, with their check-ins.
   Off until the member turns it on. Saved on this phone only, under rootStrength.body.MEMBER. It never touches the Guardian, points or tiers.
   The avatar's shape is two dials (RS_AV.dials): size -1..1 and muscle 0..1, so every in-between body can be drawn.
   What moves them, always measured against the member's own first check-in:
   - size:   body fat if it was measured, or the waist tape, or (gently) weight alone.
   - muscle: muscle weight from a scale, or arms, chest and thighs growing more than the waist, or what the member says they see.
   Weight alone never changes muscle, and never makes the avatar slimmer than a lean build.
   A gym scale: call RS_BODY.add({ kg, fat, mus }, 'scale'), or dispatch new CustomEvent('rs-scale', { detail: { kg: 80.2, fat: 24.1, mus: 34.5 } }). */
(function () {
  'use strict';
  var S = window.RS_S, FLOOR = -0.3;
  /* what can be measured: name, lowest and highest sensible value (kg, %, cm) */
  var M = { kg: ['Weight', 30, 300], fat: ['Body fat', 3, 65], mus: ['Muscle weight', 10, 120], waist: ['Waist', 40, 200], chest: ['Chest', 50, 200], arm: ['Upper arm', 15, 70], thigh: ['Thigh', 30, 110], hips: ['Hips', 50, 200] };
  var GOALS = { track: ['Just track', 0, 0], lose: ['Slim down', -0.35, 0], muscle: ['Build muscle', 0, 0.45], both: ['A bit of both', -0.25, 0.35], steady: ['Stay steady', 0, 0] };
  function key() { var m = S.me(); return 'body.' + (m ? m.id : 'guest'); }
  function load() { var b = S.read(key(), null) || {}; b.list = b.list || []; b.goal = GOALS[b.goal] ? b.goal : 'track'; return b; }
  function save(b) { S.write(key(), b); return b; }
  function clamp(v, a, z) { return Math.max(a, Math.min(z, v)); }
  function look() { return window.RS_AV.norm(S.read('avatar', null)); }
  function dialsOf(l) { return window.RS_AV.read2(window.RS_AV.mixOf(l)); }
  /* the value of k at check-in i: that day's, or the last one before it. Weight is the middle of the last three within two weeks, so one odd morning doesn't show */
  function at(list, k, i) {
    if (k === 'kg') { var t = new Date(list[i].d + 'T12:00').getTime(), w = []; for (var j = i; j >= 0 && w.length < 3; j--) if (list[j].kg && (!w.length || t - new Date(list[j].d + 'T12:00').getTime() < 14 * 864e5)) w.push(list[j].kg); w.sort(function (a, b) { return a - b; }); return w.length ? w[Math.floor((w.length - 1) / 2)] : null; }
    for (var n = i; n >= 0; n--) if (list[n][k] != null) return list[n][k]; return null;
  }
  function first(list, k) { for (var n = 0; n < list.length; n++) if (list[n][k] != null) return list[n][k]; return null; }
  function rel(list, k, i) { var a = first(list, k), b = at(list, k, i); return a && b ? (b - a) / a : null; }
  /* the shape at check-in i */
  function shape(b, i) {
    var L = b.list, s = b.start || { z: 0, m: 0.3 }; if (!L.length || i < 0) return { z: s.z, m: s.m };
    var kg = rel(L, 'kg', i), waist = rel(L, 'waist', i), z = 0, m = 0, only = false, f0 = null, f1 = null, n;
    for (n = 0; n < L.length; n++) if (L[n].fat != null && at(L, 'kg', n)) { f0 = L[n].fat / 100 * at(L, 'kg', n) / first(L, 'kg'); break; }
    if (f0 != null && n < i && at(L, 'fat', i) != null) f1 = at(L, 'fat', i) / 100 * at(L, 'kg', i) / first(L, 'kg');
    if (f1 != null) z = (f1 - f0) * 3.2; else if (waist) z = waist * 2.6; else if (kg) { z = kg * 1.6; only = true; }
    var tapes = ['arm', 'chest', 'thigh'].map(function (k) { return rel(L, k, i); }).filter(function (v) { return v; }), mus = rel(L, 'mus', i);
    if (mus) m = mus * 3; else if (tapes.length) m = (tapes.reduce(function (a, v) { return a + v; }, 0) / tapes.length - 0.5 * Math.max(0, waist || 0)) * 4; else m = [0, 0.12, 0.25][at(L, 'feel', i) || 0];
    if (m < 0 && !mus) m = Math.max(m, -0.15);
    var lo = Math.min(s.z, only ? 0 : FLOOR); return { z: clamp(s.z + z, lo, 1), m: clamp(s.m + m, 0, 1) };
  }
  function now(b) { b = b || load(); return shape(b, b.list.length - 1); }
  /* the look with a shape on it */
  function wear(l, q) { l = Object.assign({}, l); l.mix = window.RS_AV.dials(q.z, q.m); return l; }
  function push(b) { if (!b.on || !b.list.length) return; var q = now(b); b.shown = q; save(b); S.write('avatar', wear(look(), q)); S.keep(); try { window.dispatchEvent(new Event('rs-body')); } catch (e) {} }
  function clean(e) { var o = {}; Object.keys(M).forEach(function (k) { var v = parseFloat(String(e[k] == null ? '' : e[k]).replace(',', '.')); if (v >= M[k][1] && v <= M[k][2]) o[k] = Math.round(v * 10) / 10; }); if (e.feel >= 0 && e.feel <= 2 && e.feel != null && e.feel !== '') o.feel = +e.feel; return o; }
  /* one check-in a day: a second one the same day adds to the first */
  function add(e, src) {
    var b = load(); if (!b.on) return false; var o = clean(e || {}); if (!Object.keys(o).length) return false; o.d = S.day(); if (src) o.src = src;
    var last = b.list[b.list.length - 1]; if (last && last.d === o.d) Object.assign(last, o); else b.list.push(o); if (b.list.length > 400) b.list.splice(1, b.list.length - 400); save(b); push(b); return true;
  }
  window.addEventListener('rs-scale', function (e) { add(e.detail || {}, 'scale'); });
  window.RS_BODY = {
    M: M, GOALS: GOALS, load: load, shape: shape, now: now, wear: wear, add: add, look: look,
    on: function () { var b = load(); b.on = true; if (!b.start) { b.before = S.read('avatar', null); b.start = dialsOf(look()); } else if (b.list.length) b.start = shiftStart(b, dialsOf(look())); save(b); },
    off: function () { var b = load(); b.on = false; save(b); },
    goal: function (g) { var b = load(); b.goal = g; save(b); },
    aim: function (b) { var q = now(b), g = GOALS[b.goal], s = b.start || q; return { z: clamp(s.z + g[1], Math.min(s.z, FLOOR), 1), m: clamp(s.m + g[2], 0, 1) }; },
    /* the member changed their build in the avatar maker: that is their shape now, and progress carries on from it */
    edited: function () { var b = load(); if (!b.on || !b.start) return; var d = dialsOf(look()); if (!b.list.length) b.start = d; else b.start = shiftStart(b, d); b.shown = d; save(b); },
    drop: function (i) { var b = load(); b.list.splice(i, 1); save(b); push(b); },
    /* deletes every number; the avatar goes back to the shape it had */
    erase: function () { var b = load(); if (b.start) { S.write('avatar', wear(look(), b.start)); S.keep(); } S.write(key(), null); }
  };
  function shiftStart(b, d) { var q = now(b); return { z: clamp(b.start.z + d.z - q.z, -1, 1), m: clamp(b.start.m + d.m - q.m, 0, 1) }; }
})();
