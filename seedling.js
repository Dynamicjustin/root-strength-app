/* Root Strength: the seedling that pops up on the Sauna page (shivers, robe and hat on, asks for sauna tokens)
   and on the Guardians pages (sprouts and waves). A different one of the eight each visit; no repeats until all have had a turn.
   A third one, 'protein', comes up with its shaker when somebody reaches the day's protein goal (nutrition.js sends 'rs-protein').
   Clips are seedlings/NAME_sauna.mp4, NAME_wave.mp4 and NAME_protein.mp4: colour in the top half, see-through mask in the bottom half. NAME_*.webp is the last frame. */
(function () {
  'use strict';
  const SITE = window.RS_SEED_SITE || null; // set on the website: { buy: 'id of the token bundles', button, sauna: 'page', wave: 'page' }
  const NAMES = ['ash', 'birch', 'cedar', 'maple', 'oak', 'poplar', 'spruce', 'willow'];
  const LINES = {
    cold: ['Brrr! I\'m f-f-freezing!', 'So c-c-cold out here!', 'Brrr! My leaves are f-f-frosty!'],
    ask: ['All dressed up! All I need is a sauna token. Pretty please?', 'Robe? Check. Hat? Check. Token? That part\'s up to you!', 'I\'m sauna ready! Could we get some tokens? Please, please?'],
    bye: ['Okay... I\'ll keep my robe on, just in case.', 'No rush. I\'ll just be here... shivering.', 'Next time, then? I\'ll save you a seat!'],
    yay: ['Yes! Right here!', 'Yay! Sauna time!'],
    hi: ['Hi! I just sprouted!', 'Hello up there!', 'Hi! Come watch us grow!']
  };
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const still = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const mem = {};
  function next(kind) { // shuffled turns, remembered on this phone
    const k = 'rootStrength.seedlings.' + kind; let s = mem[k];
    try { s = JSON.parse(localStorage.getItem(k)) || s; } catch (e) {}
    if (!s || !Array.isArray(s.bag)) s = { bag: [], last: '' };
    s.bag = s.bag.filter((n) => NAMES.includes(n));
    if (!s.bag.length) { s.bag = NAMES.slice(); for (let i = 7; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [s.bag[i], s.bag[j]] = [s.bag[j], s.bag[i]]; } if (s.bag[7] === s.last) s.bag.reverse(); }
    s.last = s.bag.pop(); mem[k] = s;
    try { localStorage.setItem(k, JSON.stringify(s)); } catch (e) {}
    return s.last;
  }

  const css = document.createElement('style');
  css.textContent = `
.rsd{position:fixed;z-index:40;left:50%;width:min(480px,100%);transform:translateX(-50%);bottom:calc(84px + env(safe-area-inset-bottom));height:0;pointer-events:none;font-family:Inter,system-ui,sans-serif}
.rsd-clip{position:absolute;right:0;bottom:0;width:216px;height:236px;overflow:hidden}
.rsd-up{position:absolute;right:4px;bottom:-6px;width:208px;height:208px;transform:translateY(112%);transition:transform .55s cubic-bezier(.2,1.35,.4,1)}
.rsd.in .rsd-up{transform:none}
.rsd.out .rsd-up{transform:translateY(112%);transition:transform .45s cubic-bezier(.6,0,.9,.4)}
.rsd-glow{position:absolute;left:4%;right:4%;bottom:-8%;height:62%;border-radius:50%;background:radial-gradient(closest-side,var(--g),rgba(0,0,0,0));opacity:0;transition:opacity .8s}
.rsd.in .rsd-glow{opacity:1}
.rsd-fig{position:absolute;inset:0}
.rsd-fig>*{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 5px 9px rgba(0,0,0,.55))}
.rsd-fig video{width:2px;height:2px;inset:auto;left:50%;bottom:20%;opacity:.01;filter:none}
.rsd.shiver .rsd-fig{animation:rsdShiver .11s linear infinite}
.rsd.hop .rsd-fig{animation:rsdHop .5s ease-in-out 4}
@keyframes rsdShiver{0%,100%{transform:translateX(-1.6px) rotate(-.7deg)}50%{transform:translateX(1.6px) rotate(.7deg)}}
@keyframes rsdHop{0%,100%{transform:none}40%{transform:translateY(-16px) scale(.98,1.03)}85%{transform:scale(1.04,.96)}}
.rsd-bit{position:absolute;pointer-events:none;border-radius:50%;opacity:0}
.rsd-snow{width:5px;height:5px;background:#DDF1FF;box-shadow:0 0 6px #9FD6FF;animation:rsdSnow 1.7s linear forwards}
.rsd-steam{width:30px;height:30px;background:radial-gradient(closest-side,rgba(255,255,255,.42),rgba(255,255,255,0));animation:rsdSteam 2.4s ease-out forwards}
@keyframes rsdSnow{0%{opacity:0;transform:none}15%{opacity:.95}80%{opacity:.8}100%{opacity:0;transform:translate(-14px,150px)}}
@keyframes rsdSteam{0%{opacity:0;transform:scale(.5)}25%{opacity:.9}100%{opacity:0;transform:translate(8px,-110px) scale(2.3)}}
.rsd-say{position:absolute;right:186px;bottom:58px;left:14px;display:flex;justify-content:flex-end;opacity:0;transform:scale(.85);transform-origin:100% 70%;transition:opacity .22s,transform .32s cubic-bezier(.2,1.5,.4,1);pointer-events:none}
.rsd.talk .rsd-say{opacity:1;transform:none}
.rsd.joy .rsd-say{bottom:134px}.rsd.joy .rsd-bub:after{bottom:6px}
.rsd-bub{position:relative;max-width:226px;box-sizing:border-box;padding:12px 14px;border-radius:18px;background:#FFF8EC;color:#22160E;font-size:15px;line-height:1.35;font-weight:600;box-shadow:0 8px 26px rgba(0,0,0,.5);text-wrap:balance}
.rsd-bub:after{content:"";position:absolute;right:-9px;bottom:20px;border:8px solid transparent;border-left-color:#FFF8EC;border-right:0}
.rsd.talk .rsd-bub{pointer-events:auto}
.rsd-go{display:block;width:100%;margin-top:10px;min-height:46px;padding:0 12px;border:0;border-radius:23px;background:#C8290F;color:#fff;font:700 15px Inter,system-ui,sans-serif;cursor:pointer}
.rsd-x{position:absolute;right:6px;bottom:196px;width:44px;height:44px;border:0;background:none;color:#F2F3F5;cursor:pointer;opacity:0;padding:0;transition:opacity .3s;display:flex;align-items:center;justify-content:center}
.rsd-x span{width:26px;height:26px;border-radius:13px;background:rgba(8,9,11,.78);border:1px solid #3A3D46;display:flex;align-items:center;justify-content:center;font:500 17px/1 Inter,system-ui,sans-serif}
.rsd.in .rsd-x{opacity:1;pointer-events:auto}.rsd.out .rsd-x{opacity:0;pointer-events:none}
.rsd-go:focus-visible,.rsd-x:focus-visible span{outline:3px solid #4CB8FF;outline-offset:2px}
.rsd-mark{animation:rsdMark 1s ease-in-out 5}
@keyframes rsdMark{0%,100%{box-shadow:0 0 0 0 rgba(255,138,42,0)}50%{box-shadow:0 0 0 4px #FF8A2A,0 0 28px 6px rgba(255,106,42,.6)}}

.rsd.prot .rsd-clip{width:220px;height:326px}.rsd.prot .rsd-up{width:212px;height:318px;right:2px;bottom:-14px}.rsd.prot .rsd-x{bottom:282px}.rsd.prot .rsd-fig>*{filter:none}
.rsd.prot .rsd-say{right:196px;bottom:150px}.rsd.prot .rsd-bub{font:800 25px/1.05 'Saira Condensed',Inter,sans-serif;padding:13px 16px}.rsd.prot .rsd-bub small{display:block;margin-top:6px;font:600 13px/1.35 Inter,system-ui,sans-serif}
.rsd.site{left:auto;right:max(0px,calc(50vw - 640px));transform:none;font-family:Saira,system-ui,sans-serif}.rsd.site .rsd-go{font-family:inherit}.rsd.site .rsd-x{bottom:200px}
@media (max-width:359px){.rsd.prot .rsd-clip{width:176px;height:262px}.rsd.prot .rsd-up{width:170px;height:255px}.rsd.prot .rsd-say{right:158px;bottom:120px}.rsd.prot .rsd-x{bottom:222px}.rsd.prot .rsd-bub{font-size:21px;padding:11px 12px}.rsd-clip{width:176px}.rsd-up{width:170px;height:170px}.rsd-say{right:150px}.rsd-x{bottom:160px}}
@media (prefers-reduced-motion:reduce){.rsd *{animation:none!important;transition:none!important}.rsd-mark{animation:none;box-shadow:0 0 0 4px #FF8A2A}}`;
  document.head.appendChild(css);

  /* plays a packed clip on a see-through canvas */
  function player(src, w, h) {
    const cv = document.createElement('canvas'), v = document.createElement('video'); cv.width = w || 600; cv.height = h || 600; cv.setAttribute('aria-hidden', 'true');
    v.muted = true; v.defaultMuted = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1; v.preload = 'auto'; v.src = src;
    const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false }); let raf = 0, dead = false, tex;
    if (gl) {
      const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }, p = gl.createProgram();
      gl.attachShader(p, sh(gl.VERTEX_SHADER, 'attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'));
      gl.attachShader(p, sh(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec2 u;uniform sampler2D t;void main(){float y=clamp(u.y,.002,.998)*.5;float m=smoothstep(.03,.97,texture2D(t,vec2(u.x,y+.5)).r);gl_FragColor=vec4(texture2D(t,vec2(u.x,y)).rgb*m,m);}'));
      gl.linkProgram(p); gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const a = gl.getAttribLocation(p, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
      tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(([k, q]) => gl.texParameteri(gl.TEXTURE_2D, k, q));
    }
    const draw = () => { if (dead) return; if (v.readyState >= 2) { try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, v); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } catch (e) {} } raf = requestAnimationFrame(draw); };
    return {
      cv, v,
      ready: new Promise((ok, no) => { if (!gl) return no(new Error('no webgl')); v.addEventListener('error', no); const t = setTimeout(() => no(new Error('slow')), 9000);
        v.addEventListener('playing', () => { v.pause(); try { v.currentTime = 0; } catch (e) {} clearTimeout(t); draw(); ok(); }, { once: true }); }), // a first play wakes the video up on iPhones
      wake() { const p = v.play(); return p && p.catch ? p : Promise.resolve(); },
      stop() { dead = true; cancelAnimationFrame(raf); v.pause(); v.removeAttribute('src'); v.load(); if (gl) { const x = gl.getExtension('WEBGL_lose_context'); x && x.loseContext(); } }
    };
  }

  let live = null;
  function close(now) { const L = live; if (!L) return; if (now) { L.end(); return; } L.leave(); }
  function pop(kind) {
    close(true);
    const name = next(kind), base = 'seedlings/' + name + '_' + kind, calm = still(), sauna = kind === 'sauna', protein = kind === 'protein', el = document.createElement('div'), timers = []; let done = false, P = null, asked = false, leaving = false;
    const wait = (ms) => new Promise((r) => timers.push(setTimeout(() => { if (!done) r(); }, ms)));
    el.className = (SITE ? 'rsd site' : 'rsd') + (protein ? ' prot' : ''); el.style.setProperty('--g', sauna ? 'rgba(120,190,255,.34)' : protein ? 'rgba(0,0,0,0)' : 'rgba(61,220,132,.32)');
    el.innerHTML = '<div class="rsd-clip"><div class="rsd-glow"></div><div class="rsd-up"><div class="rsd-fig"></div></div></div><div class="rsd-say"><div class="rsd-bub"><span role="status"></span></div></div><button type="button" class="rsd-x" aria-label="Close the seedling"><span aria-hidden="true">&times;</span></button>';
    const fig = el.querySelector('.rsd-fig'), clip = el.querySelector('.rsd-clip'), text = el.querySelector('[role=status]'), bub = el.querySelector('.rsd-bub');
    const say = (t) => { el.classList.remove('talk'); timers.push(setTimeout(() => { if (done || leaving && !t) return; text.textContent = t; if (t) el.classList.add('talk'); }, text.textContent ? 170 : 0)); };
    const bit = (cls, x, y) => { if (calm) return; const b = document.createElement('i'); b.className = 'rsd-bit ' + cls; b.style.left = x + 'px'; b.style.top = y + 'px'; clip.appendChild(b); b.addEventListener('animationend', () => b.remove()); };
    const tile = () => document.getElementById(SITE ? SITE.buy : 'sauna-tokens');
    const L = live = {
      end() { if (done) return; done = true; timers.forEach(clearTimeout); P && P.stop(); document.removeEventListener('click', onTile, true); el.remove(); if (live === L) live = null; },
      leave() { if (leaving || done) return; leaving = true; say(''); el.classList.remove('shiver', 'hop'); el.classList.add('out'); timers.push(setTimeout(() => L.end(), calm ? 0 : 480)); }
    };
    const joy = async () => { if (asked) return; asked = true; bub.querySelector('.rsd-go') && bub.querySelector('.rsd-go').remove(); el.classList.remove('talk'); el.classList.add('hop', 'joy'); say(pick(LINES.yay)); await wait(3400); L.leave(); };
    const onTile = (e) => { const t = tile(); if (sauna && t && t.contains(e.target)) joy(); };
    document.addEventListener('click', onTile, true);
    el.querySelector('.rsd-x').addEventListener('click', () => L.leave());
    const button = () => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'rsd-go'; b.textContent = SITE ? SITE.button : 'Get sauna tokens';
      b.addEventListener('click', () => { const t = tile(); if (t) { t.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' }); const g = SITE ? [...t.children] : [t]; g.forEach((q) => { q.classList.remove('rsd-mark'); void q.offsetWidth; q.classList.add('rsd-mark'); setTimeout(() => q.classList.remove('rsd-mark'), 5200); }); (t.matches('button') ? t : t.querySelector('button') || t).focus({ preventScroll: true }); } joy(); });
      bub.appendChild(b);
    };
    const ask = async () => { if (asked) return; say(pick(LINES.ask)); await wait(180); if (!asked) button(); };
    const seat = () => { // stand on the tab bar, or on the install bar when that is showing
      const nav = document.querySelector('#app nav[aria-label="Main"]'), bar = document.getElementById('rs-install'); let y = nav ? window.innerHeight - nav.getBoundingClientRect().top : SITE ? 0 : 84;
      if (bar && !bar.hidden && !bar.classList.contains('top')) y = Math.max(y, window.innerHeight - bar.getBoundingClientRect().top + 4); el.style.bottom = Math.round(y) + 'px'; };
    const run = async () => {
      let moving = !calm;
      if (moving) { P = protein ? player(base + '.mp4', 480, 720) : player(base + '.mp4'); fig.append(P.v, P.cv); document.body.appendChild(el); try { await Promise.all([P.wake().catch((e) => { if (e.name !== 'AbortError') throw e; }), P.ready]); } catch (e) { moving = false; } if (done) return; }
      if (!moving) { P && P.stop(); P = null; const im = new Image(); im.alt = ''; im.src = base + '.webp'; try { await im.decode(); } catch (e) { return L.end(); } if (done) return; fig.replaceChildren(im); document.body.appendChild(el); }
      seat(); timers.push(setInterval(seat, 400)); void el.offsetWidth; el.classList.add('in');
      const upTo = async (s) => { while (!done && P.v.currentTime < s && !P.v.ended) await wait(40); };
      if (sauna) {
        if (moving) {
          el.classList.add('shiver'); for (let i = 0; i < 16; i++) timers.push(setTimeout(() => bit('rsd-snow', 20 + Math.random() * 180, 10 + Math.random() * 60), i * 150));
          await wait(420); say(pick(LINES.cold)); await wait(1700); P.v.play().catch(() => {});
          await upTo(1.15); el.classList.remove('shiver'); say('Robe on...'); await upTo(2.45); say('Hat on...');
          await upTo(3.15); el.style.setProperty('--g', 'rgba(255,106,42,.42)'); for (let i = 0; i < 12; i++) timers.push(setTimeout(() => bit('rsd-steam', 40 + Math.random() * 110, 90 + Math.random() * 80), i * 420));
        } else await wait(300);
        await ask(); await wait(8500); if (asked) return; if (el.contains(document.activeElement)) await wait(6000); if (asked) return;
        asked = true; const g = bub.querySelector('.rsd-go'); g && g.remove(); say(pick(LINES.bye)); await wait(2600); L.leave();
      } else if (protein) { // the whole clip, then off he goes
        if (moving) P.v.play().catch(() => {}); await wait(500); say('Way to Go!!!'); const b = document.createElement('small'); b.textContent = 'You hit your protein goal today.'; await wait(180); text.after(b);
        if (moving) { const t0 = Date.now(); while (!done && !P.v.ended && Date.now() - t0 < 16000) await wait(60); await wait(700); } else await wait(6000);
        L.leave();
      } else {
        if (moving) { P.v.play().catch(() => {}); await upTo(2.2); say(pick(LINES.hi)); await upTo(4.95); await wait(900); } else { say(pick(LINES.hi)); await wait(4500); }
        L.leave();
      }
    };
    run();
  }

  const kindOf = (h) => { const p = (h || '').replace(/^#\/?/, '').split(/[?&/]/)[0]; if (SITE) return p === SITE.sauna ? 'sauna' : p === SITE.wave ? 'wave' : ''; return p === 'Sauna' ? 'sauna' : p === 'Guardian' || p === 'Guardians' ? 'wave' : ''; };
  let cur = '', t = 0, io = null;
  function route() {
    const k = kindOf(location.hash); if (k === cur) return; cur = k; clearTimeout(t); io && io.disconnect(); io = null; close(true); if (!k) return;
    const go = (ms) => { t = setTimeout(() => { if (cur === k) pop(k); }, ms); }, buy = SITE && k === 'sauna' && document.getElementById(SITE.buy);
    if (buy && window.IntersectionObserver) { io = new IntersectionObserver((e) => { if (!e.some((q) => q.isIntersecting)) return; io.disconnect(); io = null; go(500); }, { threshold: 0.35 }); io.observe(buy); } // on the website he waits for the bundles to scroll into view
    else go(k === 'sauna' ? 900 : 700);
  }
  window.addEventListener('hashchange', route);
  window.addEventListener('rs-protein', () => { clearTimeout(t); t = setTimeout(() => { if (!document.hidden) pop('protein'); }, 900); }); // after the diary page has opened
  document.addEventListener('visibilitychange', () => { if (document.hidden) close(true); });
  window.RS_SEED = { pop, close };
  route();
})();
