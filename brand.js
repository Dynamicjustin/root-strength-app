/* Holiday logos. The normal logo is always the base and is never changed: a holiday one is a video of that exact logo, laid over the same spot.
   The gym's server says which one is on, separately for the app and the website (Admin, Holiday and Promotions).
   The website loads this same file with data-site on the script tag. To add a holiday: put its picture and video in brand/ and add a line to LIST.
   The video is two pictures tall: the logo on top, and below it the same shapes in white where they are solid. */
(function () {
  var tag = document.currentScript, site = !!(tag && tag.hasAttribute('data-site')), base = site ? tag.src.replace(/brand\.js.*$/, '') : '', where = site ? 'site' : 'app', KEY = 'rs-brand';
  var API = window.RS_MEMBERS || 'https://root-strength-members.dynamicjustin.workers.dev';
  /* box: how the holiday art sits on the normal logo, as parts of the normal logo's width (left, top, size) */
  var BOX = [-0.0943, -0.2083, 1.19], RISE = 0.15;
  /* My Logo Base (flow): the same moving flames the app's own front page draws inside the logo, for the website too. The website's Normal stays as it is.
     Ring of Fire (ring): the logo picture stays still and the fire is drawn round its ring. Neither one is a video */
  var LIST = { base: { n: 'My Logo Base', f: 'base2', flow: 'base1_logo.webp', nat: 1, alt: 'Root Strength logo with red, white and blue fire flowing up through its flames' },
    ringfire: { n: 'Ring of Fire', f: 'base1', ring: 'base1_logo.webp', nat: 1, alt: 'Root Strength logo, perfectly still, with red and blue fire moving around its ring' },
    christmas: { n: 'Christmas', f: 'christmas3', snd: 11.689, alt: 'Root Strength logo burning slowly, wearing a Santa hat in falling snow' },
    halloween: { n: 'Halloween', f: 'halloween2', snd: 35.067, alt: 'Root Strength logo burning slowly, wearing a witch hat, with a full moon, bats and pumpkins' },
    valentine: { n: 'Valentine\'s Day', f: 'valentine1', snd: 15, sync: 1, then: { f: 'valentine1b', s: 'christmas3', snd: 11.689, vol: 0.8 }, alt: 'Root Strength logo burning in front of a glowing heart, a Seedling in a rose and a Seedling Cupid with blossoms' } };
  var now = { app: 'normal', site: 'normal' };
  try { now = Object.assign(now, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  function set(j) { if (!j || !j.app || !j.site) return; var was = now[where]; now = { app: j.app, site: j.site }; try { localStorage.setItem(KEY, JSON.stringify(now)); } catch (e) {} if (was !== now[where]) window.dispatchEvent(new Event('rs-brand')); }
  function refresh() { if (window.RS_DEMO || !window.fetch) return Promise.resolve(); return fetch(API + '/brand', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(set).catch(function () {}); }
  /* an Owner can try a holiday logo on this phone only, before turning it on for everyone */
  var MINE = 'rs-brand-mine', mine = ''; try { mine = localStorage.getItem(MINE) || ''; } catch (e) {}
  function tryOn(k) { mine = LIST[k] ? k : ''; try { if (mine) localStorage.setItem(MINE, mine); else localStorage.removeItem(MINE); } catch (e) {} window.dispatchEvent(new Event('rs-brand')); }
  function on(w) { w = w || where; if (w === 'app' && !site && LIST[mine]) return mine; return LIST[now[w]] ? now[w] : ''; }
  /* a slow, calm fire, round and round (snd is how long one round is, in seconds; sync: the sound follows the picture).
     then: a story that plays once each time the page is opened; after it this second video keeps burning round and round, with its own sound s. Phones only allow sound after a touch, so it fades in at the first one. The small speaker button turns it off, and that is remembered */
  var ac = null, bufs = {}, QUIET = 'rs-crackle';
  function crackle(el, v, h, alive) {
    var f = h.f, nm = h.say || 'fire sound';
    var want = true, node = null, vol = null, t0 = 0, D = h.snd, SY = h.sync, V = h.vol || 1, fix = 0; try { want = localStorage.getItem(QUIET) !== '0'; } catch (e) {}
    var b = document.createElement('button'); b.type = 'button'; b.style.cssText = 'position:absolute;right:' + (site ? 10 : 3) + '%;top:47%;width:44px;height:44px;padding:0;border:0;background:transparent;pointer-events:auto;cursor:pointer;display:flex;align-items:center;justify-content:center;-webkit-tap-highlight-color:transparent';
    var face = function () { b.setAttribute('aria-label', 'Turn the ' + nm + (want ? ' off' : ' on')); b.innerHTML = '<span aria-hidden="true" style="width:32px;height:32px;border-radius:50%;background:#0b0c10b3;border:1px solid #ffffff40;display:flex;align-items:center;justify-content:center"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="#fff"/>' + (want ? '<path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>' : '<path d="m16 9.5 5 5M21 9.5l-5 5"/>') + '</svg></span>'; };
    var stop = function () { if (!node) return; var n = node, g = vol; node = null; try { g.gain.setTargetAtTime(0, ac.currentTime, 0.08); n.stop(ac.currentTime + 0.4); } catch (e) {} };
    var start = function () {
      if (node || !want || !ac || ac.state !== 'running' || v.paused || !alive()) return;
      if (!bufs[f]) { bufs[f] = 1; fetch(base + 'brand/' + f + '.mp3').then(function (q) { if (!q.ok) throw 0; return q.arrayBuffer(); }).then(function (q) { return new Promise(function (y, n) { ac.decodeAudioData(q, y, n); }); }).then(function (q) { bufs[f] = q; start(); }).catch(function () { bufs[f] = 0; }); return; } if (bufs[f] === 1) return;
      node = ac.createBufferSource(); node.buffer = bufs[f]; node.loop = !(SY && h.then); node.loopStart = 0.4; node.loopEnd = 0.4 + D; vol = ac.createGain(); vol.gain.value = 0; vol.gain.setTargetAtTime(V, ac.currentTime, SY ? 0.15 : 1.2); node.connect(vol); vol.connect(ac.destination); var at = SY ? (v.currentTime + (ac.outputLatency || ac.baseLatency || 0)) % D : h.top ? 0 : Math.random() * 8; node.start(0, 0.4 + at); t0 = ac.currentTime - at;
    };
    var wake = function () { if (!alive()) return off(); if (!want) return; try { if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } if (ac.state === 'running') start(); else ac.resume().then(start, function () {}); } catch (e) {} };
    var EV = ['touchend', 'click', 'keydown'], off = function () { EV.forEach(function (n) { document.removeEventListener(n, wake); }); clearInterval(tick); stop(); };
    EV.forEach(function (n) { document.addEventListener(n, wake, { passive: true }); });
    b.addEventListener('click', function (e) { e.stopPropagation(); want = !want; try { localStorage.setItem(QUIET, want ? '1' : '0'); } catch (x) {} face(); if (want) wake(); else stop(); });
    var tick = setInterval(function () { if (!alive()) return off(); if (v.paused || document.hidden) return stop(); if (SY && node) { var o = Math.abs((ac.currentTime - t0 - (ac.outputLatency || ac.baseLatency || 0)) % D - v.currentTime % D); if (Math.min(o, D - o) > (fix < 3 ? 0.09 : 0.3)) { fix++; stop(); } } start(); }, 500);
    el.__rest = function (w) { var th = h.then; stop(); v = w; f = th.s; D = th.snd; SY = 0; V = th.vol; start(); }; // the story is over: on with the quiet fire
    face(); el.appendChild(b); start();
  }
  /* the flames of the logo itself, flowing. This is the app's own front page drawing (tools/src/Main.dc.html, rsBuildFlame and drawFlame): keep the two the same */
  function flow(el, k, h, still, css, loud) {
    var mk = function (w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }, cv = document.createElement('canvas'), img = new Image(), F = null, T = 0, last = 0, raf = 0, seen = true, ready = false;
    cv.setAttribute('aria-hidden', 'true'); cv.style.cssText = css + 'opacity:0;left:' + -BOX[0] / BOX[2] * 100 + '%;top:' + -BOX[1] / BOX[2] * 100 + '%;width:' + 100 / BOX[2] + '%;height:auto;animation:' + (site ? 'glow' : 'rsLogoGlow') + ' 9s ease-in-out infinite'; el.appendChild(cv);
    var build = function () { // the app draws it 320 wide at double sharpness: d keeps the waves the same size on the logo at any width
      var W = Math.max(320, Math.min(700, cv.offsetWidth || 320)), w = Math.round(W * Math.min(2, Math.max(1, window.devicePixelRatio || 1))); w = Math.max(640, Math.min(860, w)); if (F && Math.abs(F.w - w) < 40) return; var hh = Math.round(w * img.naturalHeight / img.naturalWidth), src = mk(w, hh), s = src.getContext('2d', { willReadFrequently: true }); s.drawImage(img, 0, 0, w, hh); var mask = null;
      try { var id = s.getImageData(0, 0, w, hh), m = mk(w, hh), mc = m.getContext('2d'), od = mc.createImageData(w, hh), a = id.data, o = od.data; for (var i = 0; i < a.length; i += 4) { var l = Math.max(a[i], a[i + 1], a[i + 2]), v = (l - 50) / 90; v = v < 0 ? 0 : v > 1 ? 1 : v; o[i] = o[i + 1] = o[i + 2] = 255; o[i + 3] = v * a[i + 3]; } mc.putImageData(od, 0, 0); mask = m; } catch (e) { mask = null; }
      var K = [{ c: [255, 60, 25], bx: 0.36, dir: 1 }, { c: [255, 150, 45], bx: 0.42, dir: 1 }, { c: [255, 248, 236], bx: 0.52, dir: 0 }, { c: [50, 145, 255], bx: 0.64, dir: -1 }, { c: [150, 215, 255], bx: 0.6, dir: -1 }], bl = [];
      for (var n = 0; n < 18; n++) bl.push({ k: K[n % K.length], P: 2200 + Math.random() * 2200, ph: Math.random(), r: (0.07 + Math.random() * 0.08) * w, wob: Math.random() * 6.283 });
      F = { w: w, h: hh, d: w / 320, src: src, mask: mask, bl: bl, a: mk(w, hh), b: mk(w, hh), c: mk(w, hh) }; cv.width = w; cv.height = hh;
    };
    var paint = function (t) {
      var w = F.w, h = F.h, d = F.d, cx = 0.506 * w, cy = 0.371 * h, R = 0.238 * w, top = 0.02 * h, bot = cy + R, A = F.a.getContext('2d'), B = F.b.getContext('2d'), step = Math.max(2, Math.round(2 * d));
      A.globalCompositeOperation = 'source-over'; A.globalAlpha = 1; A.clearRect(0, 0, w, h); B.clearRect(0, 0, w, h);
      for (var y = Math.floor(top); y < bot; y += step) { var q = 1 - (y - top) / (bot - top), amp = (0.6 + 2.6 * q) * d, dx = Math.sin(y * 0.045 / d - t * 0.0042) * amp + Math.sin(y * 0.11 / d + t * 0.0027) * amp * 0.4, sy = y + Math.sin(t * 0.003 + y * 0.03 / d) * 1.2 * d * q; A.drawImage(F.src, 0, sy, w, step, dx, y, w, step); if (F.mask) B.drawImage(F.mask, 0, sy, w, step, dx, y, w, step); }
      if (F.mask) {
        var c = F.c.getContext('2d'), Hh = bot - top; c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, w, h); c.globalCompositeOperation = 'lighter';
        F.bl.forEach(function (b) { var z = ((t / b.P) + b.ph) % 1, y = bot - z * Hh * 1.15, prog = Math.min(1, (bot - y) / Hh), x0 = (b.k.bx + b.k.dir * 0.12 * prog) * w + Math.sin(t * 0.0016 + b.wob) * 0.04 * w, al = Math.sin(Math.min(1, z * 1.15) * Math.PI) * 0.9, col = b.k.c.join(','), g = c.createRadialGradient(x0, y, 0, x0, y, b.r); g.addColorStop(0, 'rgba(' + col + ',' + Math.max(0, al) + ')'); g.addColorStop(1, 'rgba(' + col + ',0)'); c.fillStyle = g; c.beginPath(); c.arc(x0, y, b.r, 0, 6.283); c.fill(); });
        c.globalCompositeOperation = 'destination-in'; c.drawImage(F.b, 0, 0); c.globalCompositeOperation = 'source-over';
        A.globalCompositeOperation = 'source-atop'; A.globalAlpha = 0.65; A.drawImage(F.c, 0, 0); A.globalCompositeOperation = 'lighter'; A.globalAlpha = Math.max(0, 0.18 + 0.08 * Math.sin(t * 0.011) + 0.05 * Math.sin(t * 0.027)); A.drawImage(F.c, 0, 0); A.globalAlpha = 1; A.globalCompositeOperation = 'source-over';
      }
      var x = cv.getContext('2d'); x.clearRect(0, 0, w, h); x.drawImage(F.src, 0, 0); x.save(); x.beginPath(); x.arc(cx, cy, R, 0, 6.283); x.rect(0.44 * w, top, 0.17 * w, cy - top); x.clip(); x.clearRect(0, 0, w, h); x.drawImage(F.a, 0, 0); x.restore();
    };
    var io = window.IntersectionObserver ? new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; go(); }) : null; if (io) io.observe(el);
    var gone = function () { return el.__k !== k || !el.isConnected; }, stop = function () { cancelAnimationFrame(raf); raf = 0; if (io) io.disconnect(); document.removeEventListener('visibilitychange', go); window.removeEventListener('resize', size); }, size = function () { if (ready && !gone() && cv.offsetWidth) build(); };
    var go = function () { if (!raf && ready && seen && !document.hidden) { last = 0; raf = requestAnimationFrame(draw); } };
    var draw = function (now) { raf = 0; if (gone()) return stop(); if (!seen || document.hidden) return; raf = requestAnimationFrame(draw); if (last && now - last < 15) return; T += last ? Math.min(50, now - last) : 16; last = now; paint(T); if (cv.style.opacity !== '1') { cv.style.opacity = 1; still.style.opacity = 0; } };
    if (loud && site && (window.AudioContext || window.webkitAudioContext)) crackle(el, { get paused() { return !seen; }, currentTime: 0 }, NATURE, function () { return !gone(); });
    if (site) img.crossOrigin = 'anonymous'; img.onload = function () { ready = true; build(); go(); }; img.src = base + 'brand/' + h.flow + (site ? '?c=1' : ''); document.addEventListener('visibilitychange', go); window.addEventListener('resize', size);
  }
  /* fire that licks outward and up all the way round the ring: red on the left, blue on the right, like the ring itself. The still logo lies on top of it */
  var FIRE = 'precision highp float;varying vec2 v;uniform float t;' +
    'float h(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}' +
    'float n(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}' +
    'float fb(vec3 p){return n(p)*.52+n(p*2.03+7.1)*.27+n(p*4.1+3.7)*.14+n(p*8.3+1.9)*.07;}' +
    'void main(){vec2 p=(v-vec2(.503,.478))/.2263;p.y=-p.y;float d=length(p)-1.;if(d<-.06||d>1.05){gl_FragColor=vec4(0.);return;}float o=max(d,0.);' +
    'vec2 b=normalize(p-vec2(0.,o*.75));float up=smoothstep(-1.,1.,b.y),H=mix(.21,.62,up*sqrt(up));' +                      // b: where on the ring this flame started; H: how tall it may grow there
    'vec3 q=vec3(b*2.6+20.,o*1.7-t*.62+20.);vec2 w=vec2(n(q*1.3+4.),n(q*1.3+9.))-.5;float f=fb(vec3(b*4.6+w*(.5+o*1.6)+20.,o*1.75-t*1.05+20.)),r=1.-abs(2.*n(vec3(b*7.+w*1.4+30.,o*2.1-t*1.35+30.))-1.);f=mix(f,f*(.55+.75*r),smoothstep(.0,.28,o));' +
    'float a=(f*2.05-.28)-o/H*1.02;float k=n(vec3(b*11.+w*2.2+50.,o*3.4-t*1.9+50.)),g0=a;a=smoothstep(.0,.95,a);a=pow(a,.8)*(.42+.58*smoothstep(.12,.72,r*.65+k*.45))*smoothstep(-.06,-.005,d);float c=clamp(smoothstep(.1,1.25,g0)*(.30+.62*r+.42*k)-o*.30,0.,1.);' +
    'vec3 R=mix(mix(vec3(.55,.02,.0),vec3(1.,.25,.02),smoothstep(.02,.42,c)),vec3(1.,.82,.40),smoothstep(.40,.95,c));' +
    'vec3 B=mix(mix(vec3(.0,.07,.55),vec3(.05,.42,1.),smoothstep(.02,.42,c)),vec3(.70,.95,1.),smoothstep(.40,.95,c));' +
    'float s=smoothstep(-.22,.30,b.x+(w.x)*.35);vec3 col=mix(R,B,s);' +
    'float sp=0.;for(int i=0;i<2;i++){vec3 g=vec3(b*(9.+float(i)*4.)+40.,o*7.-t*(1.1+float(i)*.5)+40.);vec3 j=floor(g);float e=h(j+3.);if(e>.90){vec2 z=fract(vec2(atan(b.y,b.x)*8.,g.z))-.5;sp+=smoothstep(.16,.0,length(z))*(e-.9)*10.*smoothstep(.95,.15,o)*smoothstep(.02,.12,o);}}' + // a few sparks
    'float m=clamp(a+sp*.8*up,0.,1.);vec2 E=smoothstep(0.,.07,v)*smoothstep(0.,.07,1.-v);m*=E.x*E.y;gl_FragColor=vec4((col*m+mix(vec3(1.,.6,.25),vec3(.5,.85,1.),s)*sp*.5*up*E.x*E.y),m*.72);}';
  function ring(el, k, h, still, css, loud) {
    var c = document.createElement('canvas'), gl, logo = new Image(), S = 560; c.width = c.height = S; c.setAttribute('aria-hidden', 'true'); c.style.cssText = css + 'opacity:0';
    try { gl = c.getContext('webgl', { premultipliedAlpha: true, antialias: false }); } catch (e) {} if (!gl) return;
    var P = gl.createProgram(), ok = 1; [[gl.VERTEX_SHADER, 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'], [gl.FRAGMENT_SHADER, FIRE]].forEach(function (q) { var x = gl.createShader(q[0]); gl.shaderSource(x, q[1]); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) { ok = 0; if (window.console) console.warn('brand fire', gl.getShaderInfoLog(x)); } gl.attachShader(P, x); });
    gl.linkProgram(P); if (!ok || !gl.getProgramParameter(P, gl.LINK_STATUS)) return; gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); var at = gl.getAttribLocation(P, 'a'), ut = gl.getUniformLocation(P, 't'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    logo.alt = ''; logo.style.cssText = css + 'opacity:0;height:auto;left:' + -BOX[0] / BOX[2] * 100 + '%;top:' + -BOX[1] / BOX[2] * 100 + '%;width:' + 100 / BOX[2] + '%'; el.appendChild(c); el.appendChild(logo);
    var seen = true, last = 0, T = 0, raf = 0, ready = false, io = window.IntersectionObserver ? new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; go(); }) : null; if (io) io.observe(el);
    var gone = function () { return el.__k !== k || !el.isConnected; }, stop = function () { cancelAnimationFrame(raf); raf = 0; if (io) io.disconnect(); document.removeEventListener('visibilitychange', go); var x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); };
    var go = function () { if (!raf && ready && seen && !document.hidden) { last = 0; raf = requestAnimationFrame(draw); } };
    var draw = function (now) { raf = 0; if (gone()) return stop(); if (!seen || document.hidden) return; raf = requestAnimationFrame(draw); if (last && now - last < 30) return; T += last ? Math.min(0.1, (now - last) / 1000) : 0; last = now; gl.uniform1f(ut, T % 3600); gl.drawArrays(gl.TRIANGLES, 0, 3); if (c.style.opacity !== '1') { c.style.opacity = logo.style.opacity = 1; still.style.opacity = 0; } };
    c.addEventListener('webglcontextlost', function () { cancelAnimationFrame(raf); raf = 0; ready = false; c.style.opacity = logo.style.opacity = 0; still.style.opacity = 1; });
    // the app's front page already plays the forest and fire sound beside this logo. The website asks for it here (loud)
    if (loud && site && (window.AudioContext || window.webkitAudioContext)) crackle(el, { get paused() { return !seen; }, currentTime: 0 }, NATURE, function () { return !gone(); });
    logo.onload = function () { ready = true; go(); }; logo.src = base + 'brand/' + h.ring; document.addEventListener('visibilitychange', go);
  }
  /* fills an empty box with the holiday art: the still picture first, then the moving one when the phone lets it play */
  function fill(el, k, loud) {
    k = k === undefined ? on() : k; if (!el || el.__k === k) return; el.__k = k; el.__rest = null; el.__keep = true; el.textContent = ''; // __keep: the app must not tidy this box away when it redraws the page
    var h = LIST[k]; if (!h) return;
    var css = 'position:absolute;left:0;top:0;width:100%;height:100%;max-width:none;margin:0;display:block;border:0;filter:none;animation:none;pointer-events:none;', i = new Image(); i.alt = h.alt; i.src = base + 'brand/' + h.f + '.webp'; i.style.cssText = css; el.appendChild(i);
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (h.flow) return flow(el, k, h, i, css, loud);
    if (h.ring) return ring(el, k, h, i, css, loud);
    var c = document.createElement('canvas'), v = document.createElement('video'), gl; c.width = c.height = 960; c.setAttribute('aria-hidden', 'true'); c.style.cssText = css + 'opacity:0'; try { gl = c.getContext('webgl', { premultipliedAlpha: true, antialias: false }); } catch (e) {} if (!gl) return;
    var P = gl.createProgram();
    [[gl.VERTEX_SHADER, 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'], [gl.FRAGMENT_SHADER, 'precision mediump float;varying vec2 v;uniform sampler2D T;void main(){float y=clamp(v.y,.002,.998)*.5,a=texture2D(T,vec2(v.x,y+.5)).g;a=a<.02?0.:a;gl_FragColor=vec4(min(texture2D(T,vec2(v.x,y)).rgb,vec3(a)),a);}']].forEach(function (q) { var x = gl.createShader(q[0]); gl.shaderSource(x, q[1]); gl.compileShader(x); gl.attachShader(P, x); });
    gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) return; gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); var at = gl.getAttribLocation(P, 'a'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    var tex = function (u) { gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(function (q) { gl.texParameteri(gl.TEXTURE_2D, q[0], q[1]); }); }; tex(0);
    v.crossOrigin = 'anonymous'; v.muted = true; v.defaultMuted = true; v.loop = !h.then; v.playsInline = true; ['muted', 'playsinline'].concat(h.then ? [] : ['loop']).forEach(function (a) { v.setAttribute(a, ''); }); v.setAttribute('aria-hidden', 'true'); v.preload = 'auto'; v.style.cssText = 'position:absolute;left:0;top:0;width:2px;height:2px;opacity:.01;pointer-events:none'; v.src = base + 'brand/' + h.f + '.mp4'; el.appendChild(v); el.appendChild(c);
    var w = null; if (h.then) { // fetched while the story plays, takes over at its end
      var more = function () { if (w || gone()) return; w = v.cloneNode(false); w.crossOrigin = 'anonymous'; w.muted = w.defaultMuted = w.loop = w.playsInline = true; w.setAttribute('loop', ''); w.preload = 'auto'; w.src = base + 'brand/' + h.then.f + '.mp4'; el.appendChild(w); w.load(); };
      v.addEventListener('timeupdate', function () { if (v.currentTime > 2) more(); });
      v.addEventListener('ended', function () { if (gone()) return; more(); v = w; t0 = -1; go(); if (el.__rest) el.__rest(w); });
    }
    var seen = true, t0 = -1, io = window.IntersectionObserver ? new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; go(); }) : null; if (io) io.observe(el);
    var gone = function () { return el.__k !== k || !el.isConnected; }, stop = function () { [v, w].forEach(function (q) { if (q) { q.pause(); q.removeAttribute('src'); q.load(); } }); if (io) io.disconnect(); document.removeEventListener('visibilitychange', go); var x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); };
    var go = function () { if (gone()) return stop(); if (document.hidden || !seen) return v.pause(); if (v.paused) { var p = v.play(); if (p) p.catch(function () {}); } };
    var draw = function () { if (gone()) return stop(); if (v.readyState >= 2 && v.currentTime !== t0) { t0 = v.currentTime; try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, v); gl.drawArrays(gl.TRIANGLES, 0, 3); if (c.style.opacity !== '1') { c.style.opacity = 1; i.style.opacity = 0; } } catch (e) { return stop(); } } requestAnimationFrame(draw); };
    c.addEventListener('webglcontextlost', function () { c.style.opacity = 0; i.style.opacity = 1; }); go(); document.addEventListener('visibilitychange', go); requestAnimationFrame(draw); if (loud && h.snd && (window.AudioContext || window.webkitAudioContext)) crackle(el, v, h, function () { return !gone(); });
  }
  /* the normal logo on the app's front page: a forest with the fire rising and simmering down, 96 s round and round (real recordings, all public domain).
     A holiday logo has its own sound, so this one rests while a holiday is on */
  var NATURE = { f: 'nature2', snd: 96, vol: 0.55, top: 1, say: 'forest and fire sound' };
  function nature(el) { if (!el || el.__nat || !(window.AudioContext || window.webkitAudioContext)) return; el.__nat = el.__keep = true; crackle(el, { paused: false, currentTime: 0 }, NATURE, function () { return el.isConnected && (!on() || LIST[on()].nat); }); }
  window.RS_BRAND = { nature: nature, LIST: LIST, BOX: BOX, RISE: RISE, on: on, now: function () { return { app: now.app, site: now.site }; }, set: set, refresh: refresh, fill: fill, tryOn: tryOn, mine: function () { return mine; } };
  document.addEventListener('visibilitychange', function () { if (!document.hidden) refresh(); });
  setInterval(function () { if (!document.hidden) refresh(); }, 300000);
  if (site) { // the website's front page
    var start = function () {
      var wrap = document.querySelector('.logo'), img = wrap && wrap.querySelector('img'); if (!img) return;
      var box = document.createElement('div'); box.style.cssText = 'position:absolute;z-index:2;pointer-events:none'; wrap.insertBefore(box, img.nextSibling);
      var fit = function () { var k = on(), W = img.offsetWidth; if (!W) return; document.documentElement.style.overflowAnchor = k ? 'none' : ''; img.style.opacity = k ? 0 : ''; wrap.style.paddingTop = k && !LIST[k].flow ? Math.round(W * RISE) + 'px' : ''; box.style.left = img.offsetLeft + W * BOX[0] + 'px'; box.style.top = img.offsetTop + W * BOX[1] + 'px'; box.style.width = box.style.height = W * BOX[2] + 'px'; };
      var show = function () { var k = on(); box.style.display = k ? '' : 'none'; box.style.zIndex = k && LIST[k].flow ? 1 : 2; fill(box, k, true); fit(); };
      show(); window.addEventListener('rs-brand', show); window.addEventListener('resize', fit); img.addEventListener('load', fit); if (window.ResizeObserver) new ResizeObserver(fit).observe(img);
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  }
  refresh();
})();
