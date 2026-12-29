/* Holiday logos. The normal logo is always the base and is never changed: a holiday one is laid over exactly the same spot.
   The gym's server says which one is on, separately for the app and the website (Admin, Holiday and Promotions).
   The website loads this same file with data-site on the script tag. To add a holiday: put its picture and video in brand/ and add a line to LIST.
   The art is on black. Black is made see-through, except where the m.png picture is white (the ball and the hat). */
(function () {
  var tag = document.currentScript, site = !!(tag && tag.hasAttribute('data-site')), base = site ? tag.src.replace(/brand\.js.*$/, '') : '', where = site ? 'site' : 'app', KEY = 'rs-brand';
  var API = window.RS_MEMBERS || 'https://root-strength-members.dynamicjustin.workers.dev';
  /* box: how the holiday art sits on the normal logo, as parts of the normal logo's width (left, top, size) */
  var BOX = [-0.0943, -0.2083, 1.19], RISE = 0.15;
  var LIST = { christmas: { n: 'Christmas', f: 'christmas1', snd: 1, alt: 'Root Strength logo wearing a Santa hat in falling snow' } };
  var now = { app: 'normal', site: 'normal' };
  try { now = Object.assign(now, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  function set(j) { if (!j || !j.app || !j.site) return; var was = now[where]; now = { app: j.app, site: j.site }; try { localStorage.setItem(KEY, JSON.stringify(now)); } catch (e) {} if (was !== now[where]) window.dispatchEvent(new Event('rs-brand')); }
  function refresh() { if (window.RS_DEMO || !window.fetch) return Promise.resolve(); return fetch(API + '/brand', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(set).catch(function () {}); }
  /* an Owner can try a holiday logo on this phone only, before turning it on for everyone */
  var MINE = 'rs-brand-mine', mine = ''; try { mine = localStorage.getItem(MINE) || ''; } catch (e) {}
  function tryOn(k) { mine = LIST[k] ? k : ''; try { if (mine) localStorage.setItem(MINE, mine); else localStorage.removeItem(MINE); } catch (e) {} window.dispatchEvent(new Event('rs-brand')); }
  function on(w) { w = w || where; if (w === 'app' && !site && LIST[mine]) return mine; return LIST[now[w]] ? now[w] : ''; }
  /* the fire's own sound, in time with the picture. Phones only allow sound after a touch, so it fades in at the first one. The small speaker button turns it off, and that is remembered */
  var ac = null, bufs = {}, QUIET = 'rs-crackle';
  function crackle(el, v, f, alive) {
    var want = true, node = null, vol = null, t0 = 0; try { want = localStorage.getItem(QUIET) !== '0'; } catch (e) {}
    var b = document.createElement('button'); b.type = 'button'; b.style.cssText = 'position:absolute;right:3%;top:47%;width:44px;height:44px;padding:0;border:0;background:transparent;pointer-events:auto;cursor:pointer;display:flex;align-items:center;justify-content:center;-webkit-tap-highlight-color:transparent';
    var face = function () { b.setAttribute('aria-label', want ? 'Turn the fire sound off' : 'Turn the fire sound on'); b.innerHTML = '<span aria-hidden="true" style="width:32px;height:32px;border-radius:50%;background:#0b0c10b3;border:1px solid #ffffff40;display:flex;align-items:center;justify-content:center"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="#fff"/>' + (want ? '<path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>' : '<path d="m16 9.5 5 5M21 9.5l-5 5"/>') + '</svg></span>'; };
    var stop = function () { if (!node) return; var n = node, g = vol; node = null; try { g.gain.setTargetAtTime(0, ac.currentTime, 0.08); n.stop(ac.currentTime + 0.4); } catch (e) {} };
    var start = function () {
      if (node || !want || !ac || ac.state !== 'running' || v.paused || !alive()) return;
      if (!bufs[f]) { bufs[f] = 1; fetch(base + 'brand/' + f + '.mp3').then(function (q) { if (!q.ok) throw 0; return q.arrayBuffer(); }).then(function (q) { return new Promise(function (y, n) { ac.decodeAudioData(q, y, n); }); }).then(function (q) { bufs[f] = q; start(); }).catch(function () { bufs[f] = 0; }); return; } if (bufs[f] === 1) return;
      var at = v.currentTime % 6; node = ac.createBufferSource(); node.buffer = bufs[f]; node.loop = true; node.loopEnd = 6; vol = ac.createGain(); vol.gain.value = 0; vol.gain.setTargetAtTime(0.55, ac.currentTime, 0.5); node.connect(vol); vol.connect(ac.destination); node.start(0, at); t0 = ac.currentTime - at;
    };
    var wake = function () { if (!alive()) return off(); if (!want) return; try { if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } if (ac.state === 'running') start(); else ac.resume().then(start, function () {}); } catch (e) {} };
    var EV = ['touchend', 'click', 'keydown'], off = function () { EV.forEach(function (n) { document.removeEventListener(n, wake); }); clearInterval(tick); stop(); };
    EV.forEach(function (n) { document.addEventListener(n, wake, { passive: true }); });
    b.addEventListener('click', function (e) { e.stopPropagation(); want = !want; try { localStorage.setItem(QUIET, want ? '1' : '0'); } catch (x) {} face(); if (want) wake(); else stop(); });
    var tick = setInterval(function () { if (!alive()) return off(); if (v.paused || document.hidden) return stop(); if (node) { var d = Math.abs((ac.currentTime - t0) % 6 - v.currentTime % 6); if (Math.min(d, 6 - d) > 0.3) stop(); } start(); }, 500);
    face(); el.appendChild(b); start();
  }
  /* fills an empty box with the holiday art: the still picture first, then the moving one when the phone lets it play */
  function fill(el, k, loud) {
    k = k === undefined ? on() : k; if (!el || el.__k === k) return; el.__k = k; el.textContent = ''; var h = LIST[k]; if (!h) return;
    var css = 'position:absolute;left:0;top:0;width:100%;height:100%;max-width:none;margin:0;display:block;border:0;filter:none;animation:none;pointer-events:none;', i = new Image(); i.alt = h.alt; i.src = base + 'brand/' + h.f + '.webp'; i.style.cssText = css; el.appendChild(i);
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var c = document.createElement('canvas'), v = document.createElement('video'), gl; c.width = c.height = 960; c.setAttribute('aria-hidden', 'true'); c.style.cssText = css + 'opacity:0'; try { gl = c.getContext('webgl', { premultipliedAlpha: true, antialias: false }); } catch (e) {} if (!gl) return;
    var P = gl.createProgram(), K = new Image();
    [[gl.VERTEX_SHADER, 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'], [gl.FRAGMENT_SHADER, 'precision mediump float;varying vec2 v;uniform sampler2D T,K;void main(){vec3 c=texture2D(T,v).rgb;float m=max(c.r,max(c.g,c.b)),a=max(min(1.,m*1.9),texture2D(K,v).r);gl_FragColor=vec4(c,a);}']].forEach(function (q) { var x = gl.createShader(q[0]); gl.shaderSource(x, q[1]); gl.compileShader(x); gl.attachShader(P, x); });
    gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) return; gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); var at = gl.getAttribLocation(P, 'a'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    gl.uniform1i(gl.getUniformLocation(P, 'K'), 1);
    var tex = function (u) { gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(function (q) { gl.texParameteri(gl.TEXTURE_2D, q[0], q[1]); }); }, ready = false; tex(1); tex(0);
    K.crossOrigin = 'anonymous'; K.onload = function () { gl.activeTexture(gl.TEXTURE1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, K); gl.activeTexture(gl.TEXTURE0); ready = true; t0 = -1; }; K.src = base + 'brand/' + h.f + 'm.png';
    v.crossOrigin = 'anonymous'; v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true; ['muted', 'playsinline', 'loop'].forEach(function (a) { v.setAttribute(a, ''); }); v.setAttribute('aria-hidden', 'true'); v.preload = 'auto'; v.style.cssText = 'position:absolute;left:0;top:0;width:2px;height:2px;opacity:.01;pointer-events:none'; v.src = base + 'brand/' + h.f + '.mp4'; el.appendChild(v); el.appendChild(c);
    var seen = true, t0 = -1, io = window.IntersectionObserver ? new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; go(); }) : null; if (io) io.observe(el);
    var gone = function () { return el.__k !== k || !el.isConnected; }, stop = function () { v.pause(); v.removeAttribute('src'); v.load(); if (io) io.disconnect(); document.removeEventListener('visibilitychange', go); var x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); };
    var go = function () { if (gone()) return stop(); if (document.hidden || !seen) return v.pause(); if (v.paused) { var p = v.play(); if (p) p.catch(function () {}); } };
    var draw = function () { if (gone()) return stop(); if (ready && v.readyState >= 2 && v.currentTime !== t0) { t0 = v.currentTime; try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, v); gl.drawArrays(gl.TRIANGLES, 0, 3); if (c.style.opacity !== '1') { c.style.opacity = 1; i.style.opacity = 0; } } catch (e) { return stop(); } } requestAnimationFrame(draw); };
    c.addEventListener('webglcontextlost', function () { c.style.opacity = 0; i.style.opacity = 1; }); go(); document.addEventListener('visibilitychange', go); requestAnimationFrame(draw); if (loud && h.snd && (window.AudioContext || window.webkitAudioContext)) crackle(el, v, h.f, function () { return !gone(); });
  }
  window.RS_BRAND = { LIST: LIST, BOX: BOX, RISE: RISE, on: on, now: function () { return { app: now.app, site: now.site }; }, set: set, refresh: refresh, fill: fill, tryOn: tryOn, mine: function () { return mine; } };
  document.addEventListener('visibilitychange', function () { if (!document.hidden) refresh(); });
  setInterval(function () { if (!document.hidden) refresh(); }, 300000);
  if (site) { // the website's front page
    var start = function () {
      var wrap = document.querySelector('.logo'), img = wrap && wrap.querySelector('img'), em = document.getElementById('embers'); if (!img) return;
      var box = document.createElement('div'); box.style.cssText = 'position:absolute;z-index:2;pointer-events:none'; wrap.insertBefore(box, img.nextSibling);
      var fit = function () { var k = on(), W = img.offsetWidth; if (!W) return; document.documentElement.style.overflowAnchor = k ? 'none' : ''; wrap.style.paddingTop = k ? Math.round(W * RISE) + 'px' : ''; box.style.left = img.offsetLeft + W * BOX[0] + 'px'; box.style.top = img.offsetTop + W * BOX[1] + 'px'; box.style.width = box.style.height = W * BOX[2] + 'px'; };
      var show = function () { var k = on(); box.style.display = k ? '' : 'none'; img.style.opacity = k ? 0 : ''; if (em) em.style.opacity = k ? 0 : ''; fill(box, k); fit(); };
      show(); window.addEventListener('rs-brand', show); window.addEventListener('resize', fit); img.addEventListener('load', fit); if (window.ResizeObserver) new ResizeObserver(fit).observe(img);
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  }
  refresh();
})();
