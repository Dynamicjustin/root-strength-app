/* Root Strength Guardians: the eight tree species, their four forms, the member's saved Guardian, and the aura.
   Shared by the Species, Guardian, Home and Me screens. */
(function () {
  'use strict';
  var SPECIES = [
    { k: 'oak', n: 'Oak', t: 'The Colossus', tr: 'Strength', c: '#F2C14E', nm: 'Oakley', on: 'strength work: logged lifting sessions and new personal bests', ex: ['New personal best', 25] },
    { k: 'poplar', n: 'Poplar', t: 'The Skyreach', tr: 'Endurance', c: '#9BE04A', nm: 'Pip', on: 'endurance work: every run and cardio session you log', ex: ['5 km run logged', 15] },
    { k: 'cedar', n: 'Cedar', t: 'The Everguard', tr: 'Consistency', c: '#3BE07F', nm: 'Cedric', on: 'showing up: weekly visit bonuses and training streaks', ex: ['4+ visits this week', 60] },
    { k: 'ash', n: 'Ash', t: 'The Reborn', tr: 'Recovery', c: '#FF8A1F', nm: 'Ember', on: 'recovery: sauna sessions and train-plus-sauna days', ex: ['Train + sauna, same day', 15] },
    { k: 'spruce', n: 'Spruce', t: 'The Frostborn', tr: 'Discipline', c: '#6FCBFF', nm: 'Frost', on: 'discipline: logging every workout and keeping every booking', ex: ['Log your workout', 10] },
    { k: 'birch', n: 'Birch', t: 'The Harmonic', tr: 'Balance', c: '#E3EF6A', nm: 'Bramble', on: 'balance: weeks that mix the gym, cardio and the sauna', ex: ['Balanced week bonus', 40] },
    { k: 'willow', n: 'Willow', t: 'The Flowing Mind', tr: 'Adaptability', c: '#43E0C4', nm: 'Willa', on: 'adapting: monthly challenges and comebacks after a missed week', ex: ['Monthly challenge', 150] },
    { k: 'maple', n: 'Maple', t: 'The Ascendant', tr: 'Growth', c: '#FF4A2A', nm: 'Rowan', on: 'growth: monthly progress check-ins and bringing friends along', ex: ['Monthly check-in', 30] }
  ];
  var STAGES = ['seedling', 'sapling', 'ancient', 'mystic'];
  var STAGE_NAMES = ['Seedling', 'Sapling', 'Ancient', 'Mystic'];
  var AT = [1, 21, 42, 64];            // the level each form unlocks at; 64 is the Boreal Crown
  var AURA = [0.32, 0.55, 0.78, 1];     // aura strength per form
  var BONUS = 0.25;                     // species bonus on matching work (placeholder until launch)
  var TIERS = ['Elm', 'Poplar', 'Pine', 'Spruce', 'Ash', 'Maple', 'Oak', 'Cedar'];
  var ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
  var VIEWS = [['front', 0, 'Front'], ['q', 0, '3/4'], ['side', 0, 'Side'], ['back', 0, 'Back'], ['side', 1, 'Side'], ['q', 1, '3/4']];
  var KEY = 'rootStrength.guardian';

  function unlocked(lvl) { return lvl >= 64 ? 3 : lvl >= 42 ? 2 : lvl >= 21 ? 1 : 0; }
  function load() {
    var g = null;
    try { g = JSON.parse(window.localStorage.getItem(KEY) || 'null'); } catch (e) { g = null; }
    if (!g || g.sp == null || !SPECIES[g.sp]) return null;
    g.lvl = Math.max(1, Math.min(64, g.lvl | 0 || 1));
    g.auto = g.auto === 0 ? 0 : 1;
    g.form = Math.max(0, Math.min(g.form | 0, unlocked(g.lvl)));
    if (!g.name) g.name = SPECIES[g.sp].nm;
    return g;
  }
  function save(g) { try { window.localStorage.setItem(KEY, JSON.stringify(g)); } catch (e) {} try { window.dispatchEvent(new Event('rs-guardian')); } catch (e) {} }
  function create(sp, name) { var g = { sp: sp, name: (name || '').trim() || SPECIES[sp].nm, lvl: 1, auto: 1, form: 0, since: new Date().toISOString() }; save(g); return g; }
  function clear() { try { window.localStorage.removeItem(KEY); } catch (e) {} }
  function img(sp, form, view) { return 'guardians/g_' + SPECIES[sp].k + '_' + STAGES[form] + '_' + (view || 'front') + '.webp'; }
  function color(g) { return g && g.form === 3 ? '#F5C451' : (g ? SPECIES[g.sp].c : '#F5C451'); }
  function where(lvl) {
    if (lvl >= 64) return 'Boreal Crown earned';
    var ti = (lvl - 1) % 8;
    return 'Cycle ' + Math.ceil(lvl / 8) + ' · Tier ' + ROMAN[ti] + ' ' + TIERS[ti];
  }
  function next(lvl) { for (var i = 0; i < AT.length; i++) if (AT[i] > lvl) return { at: AT[i], form: i, left: AT[i] - lvl }; return null; }
  function title(g) { var s = SPECIES[g.sp]; return 'The ' + s.tr + ' ' + STAGE_NAMES[g.form]; }

  /* The aura: a soft ring of the species' colour with rising sparks. Faint for a Seedling, strongest (and gold) for a Mystic.
     get() returns { form, color, burst } each frame. Returns a function that stops it. */
  function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.slice(i, i + 2), 16); }); }
  function aura(cv, get, opts) {
    opts = opts || {};
    var x = cv.getContext('2d'), P = [], T = 0, last = 0, acc = 0, raf = 0, dead = false, W = 0, H = 0;
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function size() { var d = Math.min(2, window.devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; if (!W || !H) return; cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); }
    var ro = window.ResizeObserver ? new ResizeObserver(size) : null; if (ro) ro.observe(cv); size();
    function draw(dt) {
      x.clearRect(0, 0, W, H); if (!W) return;
      var s = get(), I = AURA[s.form] * (opts.scale || 1), c = rgb(s.color), cx = W / 2, cy = H * (opts.cy || 0.54), rx = W * (opts.rx || 0.4), ry = H * (opts.ry || 0.46), pu = 0.5 + 0.5 * Math.sin(T / 900), b = s.burst || 0;
      x.save(); x.translate(cx, cy); x.scale(1, ry / rx);
      var a = (0.22 + 0.16 * pu) * I + b * 0.6, g = x.createRadialGradient(0, 0, rx * 0.55, 0, 0, rx * 1.08);
      g.addColorStop(0, 'rgba(' + c + ',0)'); g.addColorStop(0.62, 'rgba(' + c + ',' + a * 0.55 + ')'); g.addColorStop(0.82, 'rgba(' + c + ',' + a + ')'); g.addColorStop(1, 'rgba(' + c + ',0)');
      x.fillStyle = g; x.beginPath(); x.arc(0, 0, rx * 1.08, 0, 6.283); x.fill(); x.restore();
      var fl = x.createRadialGradient(cx, H * 0.94, 0, cx, H * 0.94, W * 0.42);
      fl.addColorStop(0, 'rgba(' + c + ',' + (0.3 * I + b * 0.4) + ')'); fl.addColorStop(1, 'rgba(' + c + ',0)'); x.fillStyle = fl; x.fillRect(0, H * 0.7, W, H * 0.3);
      if (!still) {
        acc += dt * (0.004 + 0.032 * I * I) + b * 3;
        while (acc > 1 && P.length < 300) {
          acc--; var an = Math.random() * 6.283;
          P.push({ x: cx + Math.cos(an) * rx * (0.75 + Math.random() * 0.35), y: cy + Math.sin(an) * ry * (0.8 + Math.random() * 0.3), vy: -(0.012 + Math.random() * 0.03) * (0.6 + I), vx: (Math.random() - 0.5) * 0.01, l: 0, m: 1500 + Math.random() * 2200, s: (0.6 + Math.random() * 1.6) * (0.7 + I * 0.6), g: s.form === 3 && Math.random() < 0.45 });
        }
      }
      for (var i = P.length - 1; i >= 0; i--) {
        var p = P[i]; p.l += dt; var k = p.l / p.m; if (k >= 1) { P.splice(i, 1); continue; }
        p.x += p.vx * dt + Math.sin(T / 600 + i) * 0.15; p.y += p.vy * dt;
        var al = k < 0.15 ? k / 0.15 : 1 - (k - 0.15) / 0.85, cc = p.g ? [255, 214, 120] : c;
        x.fillStyle = 'rgba(' + cc + ',' + al * 0.25 + ')'; x.beginPath(); x.arc(p.x, p.y, p.s * 3, 0, 6.283); x.fill();
        x.fillStyle = 'rgba(' + cc.map(function (v) { return Math.min(255, v + 60); }) + ',' + al + ')'; x.beginPath(); x.arc(p.x, p.y, p.s, 0, 6.283); x.fill();
      }
    }
    function frame(ts) { if (dead) return; var dt = last ? Math.min(50, ts - last) : 16; last = ts; T += dt; draw(dt); raf = requestAnimationFrame(frame); }
    if (still) setTimeout(function () { size(); draw(0); }, 50); else raf = requestAnimationFrame(frame);
    return function () { dead = true; cancelAnimationFrame(raf); if (ro) ro.disconnect(); };
  }

  window.RS_G = { SPECIES: SPECIES, STAGES: STAGES, STAGE_NAMES: STAGE_NAMES, AT: AT, AURA: AURA, BONUS: BONUS, VIEWS: VIEWS,
    unlocked: unlocked, load: load, save: save, create: create, clear: clear, img: img, color: color, where: where, next: next, title: title, aura: aura };
})();
