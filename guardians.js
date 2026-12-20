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
  var AT = [0, 21, 42, 64];            // the level each form unlocks at: a new Guardian starts at 0; 64 is the Boreal Crown
  var AURA = [0.32, 0.55, 0.78, 1];     // aura strength per form
  var BONUS = 0.25;                     // species bonus on matching work (placeholder until launch)
  var TIERS = ['Birch', 'Poplar', 'Willow', 'Spruce', 'Ash', 'Maple', 'Oak', 'Cedar'];
  var ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
  var VIEWS = [['front', 0, 'Front'], ['q', 0, '3/4'], ['side', 0, 'Side'], ['back', 0, 'Back'], ['side', 1, 'Side'], ['q', 1, '3/4']];
  /* Poses cut from each species' pose sheets: a = action, v = relaxed poses, e = face close-ups (moods). */
  var POSES = {"oak_seedling":{"a":["Ready","Lift","Power strike","Endurance","Victory"],"e":["Neutral","Focused","Determined","Happy","Surprised","Fierce"],"v":["Sitting / rest","Thinking","Stretching","Growing"]},"oak_sapling":{"a":["Ready","Recover","Rise","Adapt","Victory"],"e":["Neutral","Focused","Determined","Calm","Surprised","Fierce"],"v":["Sitting / rest","Thinking","Stretching","Growing"]},"oak_ancient":{"a":["Ready","Recover","Power burst","Charge","Victory"],"e":["Neutral","Focused","Determined","Calm","Surprised","Fierce"],"v":["Sitting / rest","Thinking","Stretching","Grounding"]},"oak_mystic":{"a":["Ready","Recover","Power burst","Flow","Victory"],"e":["Neutral","Focused","Determined","Calm","Surprised","Fierce"],"v":["Sitting / rest","Thinking","Stretching","Grounding"]},"poplar_seedling":{"a":["Ready","Lunge","Power burst","Sprint","Victory"],"e":["Neutral","Focused","Determined","Happy","Surprised","Fierce"],"v":["Sitting / rest","Thinking","Stretching","Grounding"]},"poplar_sapling":{"a":["Ready","Recover","Rise","Adapt","Victory"],"e":["Neutral","Focused","Determined","Calm","Surprised","Fierce"],"v":["Sitting / rest","Thinking","Stretching","Growing"]},"poplar_ancient":{"a":["Ready","Recover","Power burst","Drive","Victory"],"e":["Neutral","Focused","Determined","Calm","Surprised","Fierce"],"v":["Sitting / rest","Thinking","Stretching","Grounding"]},"poplar_mystic":{"a":["Ready","Recover","Power burst","Flow","Victory"],"e":["Neutral","Focused","Determined","Calm","Surprised","Fierce"],"v":["Sitting / rest","Thinking","Stretching","Grounding"]},"cedar_seedling":{"a":["Ready","Focus","Power strike","Drive","Victory"],"e":["Neutral","Focused","Determined","Calm","Surprised","Fierce"],"v":["Sitting / rest","Thinking","Stretching","Grounding"]},"cedar_sapling":{"a":["Ready","Recover","Power strike","Flow","Victory"],"e":["Neutral","Focused","Determined","Calm","Surprised","Fierce"],"v":["Sitting / rest","Thinking","Stretching","Grounding"]},"cedar_ancient":{"a":["Ready","Recover","Power burst","Flow","Victory"],"e":["Neutral","Focused","Determined","Calm","Surprised","Fierce"],"v":["Sitting / rest","Thinking","Stretching","Grounding"]},"cedar_mystic":{"a":["Ready","Recover","Power burst","Anchor","Victory"],"e":["Neutral","Focused","Determined","Calm","Surprised","Fierce"],"v":["Sitting / rest","Thinking","Stretching","Grounding"]},"ash_seedling":{"a":["Ready","Recover","Rise","Adapt","Victory"],"e":["Neutral","Focused","Determined","Calm","Surprised","Fierce"],"v":["Sitting / rest","Thinking","Stretching","Growing"]},"ash_sapling":{"a":["Ready","Recover","Power burst","Adapt","Victory"],"e":["Neutral","Focused","Determined","Calm","Surprised","Fierce"],"v":["Sitting / rest","Thinking","Stretching","Grounding"]},"ash_ancient":{"a":["Ready","Recover","Power burst","Adapt","Victory"],"e":["Neutral","Focused","Determined","Calm","Surprised","Fierce"],"v":["Sitting / rest","Thinking","Stretching","Grounding"]},"ash_mystic":{"a":["Ready","Recover","Power burst","Surge","Victory"],"e":["Neutral","Focused","Determined","Calm","Surprised","Fierce"],"v":["Sitting / rest","Thinking","Stretching","Grounding"]},"spruce_seedling":{"a":["Ready","Focus","Power strike","Drive","Victory"],"e":["Neutral","Focused","Determined","Calm","Surprised","Fierce"],"v":["Sitting / rest","Thinking","Stretching","Grounding"]},"spruce_sapling":{"a":["Ready","Focus","Power burst","Drive","Victory"],"e":["Neutral","Focused","Determined","Calm","Surprised","Fierce"],"v":["Sitting / rest","Thinking","Stretching","Grounding"]},"spruce_ancient":{"a":["Ready","Recover","Power burst","Focus","Victory"],"e":["Neutral","Focused","Determined","Calm","Surprised","Fierce"],"v":["Sitting / rest","Thinking","Stretching","Grounding"]},"spruce_mystic":{"a":["Ready","Recover","Power burst","Flow","Victory"],"e":["Neutral","Focused","Determined","Calm","Surprised","Fierce"],"v":["Sitting / rest","Thinking","Stretching","Grounding"]},"birch_seedling":{"a":["Ready","Balance","Power strike","Flow","Victory"],"e":["Neutral","Focused","Determined","Calm","Surprised","Fierce"],"v":["Sitting / rest","Thinking","Stretching","Grounding"]},"birch_sapling":{"a":["Ready","Recover","Rise","Flow","Victory"],"e":["Neutral","Focused","Determined","Calm","Surprised","Fierce"],"v":["Sitting / rest","Thinking","Stretching","Growing"]},"birch_ancient":{"a":["Ready","Recover","Power burst","Adapt","Victory"],"e":["Neutral","Focused","Determined","Calm","Surprised","Fierce"],"v":["Sitting / rest","Thinking","Stretching","Grounding"]},"birch_mystic":{"a":["Ready","Recover","Power burst","Flow","Victory"],"e":["Neutral","Focused","Determined","Calm","Surprised","Fierce"],"v":["Sitting / rest","Thinking","Stretching","Grounding"]},"willow_seedling":{"a":["Ready","Flow","Power burst","Adapt","Victory"],"e":["Neutral","Focused","Determined","Calm","Surprised","Fierce"],"v":["Sitting / rest","Thinking","Stretching","Grounding"]},"willow_sapling":{"a":["Ready","Recover","Flow","Adapt","Victory"],"e":["Neutral","Focused","Determined","Calm","Surprised","Fierce"],"v":["Sitting / rest","Thinking","Stretching","Grounding"]},"willow_ancient":{"a":["Ready","Recover","Power burst","Flow","Victory"],"e":["Neutral","Focused","Determined","Calm","Surprised","Fierce"],"v":["Sitting / rest","Thinking","Stretching","Grounding"]},"willow_mystic":{"a":["Ready","Recover","Power burst","Flow","Victory"],"e":["Neutral","Focused","Determined","Calm","Surprised","Fierce"],"v":["Sitting / rest","Thinking","Stretching","Grounding"]},"maple_seedling":{"a":["Ready","Grow","Power burst","Flow","Victory"],"e":["Neutral","Focused","Determined","Calm","Surprised","Fierce"],"v":["Sitting / rest","Thinking","Stretching","Growing"]},"maple_sapling":{"a":["Ready","Recover","Power burst","Grow","Victory"],"e":["Neutral","Focused","Determined","Calm","Surprised","Fierce"],"v":["Sitting / rest","Thinking","Stretching","Grounding"]},"maple_ancient":{"a":["Ready","Recover","Power burst","Grow","Victory"],"e":["Neutral","Focused","Determined","Calm","Surprised","Fierce"],"v":["Sitting / rest","Thinking","Stretching","Grounding"]},"maple_mystic":{"a":["Ready","Recover","Power burst","Grow","Victory"],"e":["Neutral","Focused","Determined","Calm","Surprised","Fierce"],"v":["Sitting / rest","Thinking","Stretching","Grounding"]}};
  var POSE_SETS = [['turn', 'Turn around'], ['a', 'Action'], ['v', 'Relax'], ['e', 'Moods']];
  var KEY = 'rootStrength.guardian';

  function unlocked(lvl) { return lvl >= 64 ? 3 : lvl >= 42 ? 2 : lvl >= 21 ? 1 : 0; }
  function load() {
    var g = null;
    try { g = JSON.parse(window.localStorage.getItem(KEY) || 'null'); } catch (e) { g = null; }
    if (!g || g.sp == null || !SPECIES[g.sp]) return null;
    g.lvl = Math.max(0, Math.min(64, g.lvl | 0));
    g.auto = g.auto === 0 ? 0 : 1;
    g.form = Math.max(0, Math.min(g.form | 0, unlocked(g.lvl)));
    if (!g.name) g.name = SPECIES[g.sp].nm;
    return g;
  }
  function save(g) { try { window.localStorage.setItem(KEY, JSON.stringify(g)); } catch (e) {} try { window.dispatchEvent(new Event('rs-guardian')); } catch (e) {} }
  function create(sp, name) { var g = { sp: sp, name: (name || '').trim() || SPECIES[sp].nm, lvl: 0, auto: 1, form: 0, since: new Date().toISOString() }; save(g); return g; }
  function clear() { try { window.localStorage.removeItem(KEY); } catch (e) {} }
  function img(sp, form, view) { return 'guardians/g_' + SPECIES[sp].k + '_' + STAGES[form] + '_' + (view || 'front') + '.webp'; }
  function poseList(g, t) {
    if (t === 'turn') return VIEWS.map(function (v, i) { return { t: 'turn', i: i, label: v[2] + (v[1] ? ' (far side)' : ''), src: img(g.sp, g.form, v[0]), flip: !!v[1] }; });
    var key = SPECIES[g.sp].k + '_' + STAGES[g.form], labels = (POSES[key] || {})[t] || [];
    return labels.map(function (l, i) { return { t: t, i: i, label: l, src: 'guardians/p_' + key + '_' + t + i + '.webp', flip: false }; });
  }
  function profilePose(g) {
    var p = g && g.pose, list = p ? poseList(g, p.t) : null;
    return (list && list[p.i]) || poseList(g, 'turn')[0];
  }
  function color(g) { return g && g.form === 3 ? '#F5C451' : (g ? SPECIES[g.sp].c : '#F5C451'); }
  function where(lvl) {
    if (lvl >= 64) return 'Boreal Crown earned';
    if (lvl < 1) return 'Just planted · Cycle 1';
    var ti = (lvl - 1) % 8;
    return 'Cycle ' + Math.ceil(lvl / 8) + ' · Tier ' + ROMAN[ti] + ' ' + TIERS[ti];
  }
  function next(lvl) { for (var i = 1; i < AT.length; i++) if (AT[i] > lvl) return { at: AT[i], form: i, left: AT[i] - lvl }; return null; }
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

  /* The legend banner: a glow radiating from each of the eight Ancients in its species' colour. */
  function rsLegendGlow(cv){
   var A=[['#F2C14E',.146,.284],['#9BE04A',.252,.357],['#3BE07F',.356,.369],['#FF8A1F',.464,.348],['#6FCBFF',.548,.342],['#E3EF6A',.66,.369],['#43E0C4',.76,.357],['#FF4A2A',.855,.325]];
   var x=cv.getContext('2d'),W=0,H=0,T=0,last=0,raf=0,dead=false,P=[],vis=true;
   var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
   var rgb=function(h){return [1,3,5].map(function(i){return parseInt(h.slice(i,i+2),16)})};
   A=A.map(function(a,i){return {c:rgb(a[0]),x:a[1],y:a[2],ph:i*0.83}});
   function size(){var d=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;if(!W)return;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0)}
   function draw(dt){x.clearRect(0,0,W,H);if(!W)return;x.globalCompositeOperation='lighter';
    A.forEach(function(a){var px=a.x*W,py=a.y*H,p=.5+.5*Math.sin(T/1300+a.ph),c=a.c,g;
     // body aura radiating around the whole Ancient
     x.save();x.translate(px,py+H*.13);x.scale(1,3.4);
     g=x.createRadialGradient(0,0,0,0,0,W*.075);g.addColorStop(0,'rgba('+c+','+(.16+.12*p)+')');g.addColorStop(.6,'rgba('+c+','+(.07+.05*p)+')');g.addColorStop(1,'rgba('+c+',0)');
     x.fillStyle=g;x.beginPath();x.arc(0,0,W*.075,0,6.283);x.fill();x.restore();
     // rays from the chest emblem
     var n=10,L=W*(.05+.025*p);x.lineCap='round';
     for(var k=0;k<n;k++){var an=k/n*6.283+T/9000*(a.ph%2?1:-1),l=L*(.6+.4*Math.sin(T/700+k*1.7+a.ph));
      var lg=x.createLinearGradient(px,py,px+Math.cos(an)*l,py+Math.sin(an)*l);lg.addColorStop(0,'rgba('+c+','+(.5*p+.2)+')');lg.addColorStop(1,'rgba('+c+',0)');
      x.strokeStyle=lg;x.lineWidth=Math.max(1,W*.0022);x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(an)*l,py+Math.sin(an)*l);x.stroke()}
     // bright core on the emblem
     g=x.createRadialGradient(px,py,0,px,py,W*.03);g.addColorStop(0,'rgba(255,255,255,'+(.35+.35*p)+')');g.addColorStop(.25,'rgba('+c+','+(.55+.3*p)+')');g.addColorStop(1,'rgba('+c+',0)');
     x.fillStyle=g;x.beginPath();x.arc(px,py,W*.03,0,6.283);x.fill();
     if(!still&&Math.random()<dt*.012&&P.length<220){P.push({x:px+(Math.random()-.5)*W*.08,y:py+H*(.05+Math.random()*.35),vy:-(.01+Math.random()*.025)*W/900,l:0,m:1800+Math.random()*1800,s:(.6+Math.random()*1.4)*W/900,c:c})}
    });
    for(var i=P.length-1;i>=0;i--){var q=P[i];q.l+=dt;var k2=q.l/q.m;if(k2>=1){P.splice(i,1);continue}q.y+=q.vy*dt;q.x+=Math.sin(T/500+i)*.2;var al=k2<.2?k2/.2:1-(k2-.2)/.8;
     x.fillStyle='rgba('+q.c+','+al*.3+')';x.beginPath();x.arc(q.x,q.y,q.s*3,0,6.283);x.fill();x.fillStyle='rgba(255,255,255,'+al*.8+')';x.beginPath();x.arc(q.x,q.y,q.s,0,6.283);x.fill()}
    x.globalCompositeOperation='source-over'}
   function frame(ts){raf=0;if(dead||!vis)return;var dt=last?Math.min(50,ts-last):16;last=ts;T+=dt;draw(dt);raf=requestAnimationFrame(frame)}
   var ro=window.ResizeObserver?new ResizeObserver(function(){size();if(still)draw(0)}):null;if(ro)ro.observe(cv);size();
   var io=window.IntersectionObserver?new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis&&!raf&&!still){last=0;raf=requestAnimationFrame(frame)}}):null;if(io)io.observe(cv);
   if(still){T=600;setTimeout(function(){size();draw(0)},60)}else raf=requestAnimationFrame(frame);
   return function(){dead=true;cancelAnimationFrame(raf);ro&&ro.disconnect();io&&io.disconnect()};
  }
  
  window.RS_G = { SPECIES: SPECIES, STAGES: STAGES, STAGE_NAMES: STAGE_NAMES, AT: AT, AURA: AURA, BONUS: BONUS, VIEWS: VIEWS,
    unlocked: unlocked, load: load, save: save, create: create, clear: clear, img: img, color: color, where: where, next: next, title: title, pct: function (lvl) { return (lvl / 64 * 100) + '%'; }, aura: aura, POSE_SETS: POSE_SETS, poseList: poseList, profilePose: profilePose, legendGlow: rsLegendGlow };
})();
