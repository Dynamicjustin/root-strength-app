/* The sauna gauge: a half ring of charcoal that really glows. The coals are painted by tools/ember_gauge.py; here the heat moves, crack by crack.
   RS_SAUNA.gauge(coalsCanvas, sparksCanvas, share 0..1, tone) -> stop(); stop.set(share) moves the heat to a new mark. tone 'green' burns green (Nutrition) */
(function () {
  var PX = 40, IW = 320, IH = 200, CW = IW + PX * 2, CH = IH + PX * 2, CX = 160 + PX, CY = 172 + PX, R = 128, PI = Math.PI;
  var FS = 'precision highp float;uniform sampler2D A,B;uniform float t,P,K;uniform vec2 S;' +
    'float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}' +
    'float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);i=mod(i,289.);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}' +
    'float fb(vec2 p){return .52*n2(p)+.27*n2(p*2.03+7.1)+.14*n2(p*4.1+3.7)+.07*n2(p*8.3+1.3);}' +
    'void main(){vec2 p=vec2(gl_FragCoord.x,S.y-gl_FragCoord.y)*' + CW + './S.x,q=p-vec2(' + CX + '.,' + CY + '.),u=(p-' + PX + '.)/vec2(' + IW + '.,' + IH + '.);' +
    'float r=length(q),D=q.y<=0.?abs(r-' + R + '.):length(vec2(abs(q.x)-' + R + '.,q.y)),s=q.y<=0.?1.-atan(-q.y,q.x)/' + PI + ':step(0.,q.x);' +
    'vec4 a=vec4(0.);vec3 b=vec3(0.);if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){a=texture2D(A,u);b=texture2D(B,u).rgb;}' +
    'float ph=b.z,m=P<=0.?0.:1.-smoothstep(P-.05,P+.02,s+(ph-.5)*.07*step(.01,a.a)),g=P<=0.?0.:1.-smoothstep(P-.09,P+.07,s);' +
    'float br=.055*sin(t*.8+ph*19.)+.03*sin(t*2.1+ph*41.)+.06*sin(s*17.-t*.55+ph*4.)*sin(t*.23+s*5.);' + // slow breathing, like a draught passing over the bed
    // heat rolls up through the bed: bright fronts travel, dark faces catch and cool again
    'float wv=fb(vec2(p.x*.075+1.7*sin(t*.13),p.y*.075+t*.42)),wq=fb(p*.21+vec2(wv*2.,t*.75)),roll=smoothstep(.36,.68,wv*.62+wq*.38);' +
    'float H=clamp(b.x*(.98+br*1.6)+(.17+.30*roll)*(.45+b.x*.85)+.10*(wq-.5),0.,1.)*m*step(.02,b.x+b.y),L=b.y*b.y*g*(1.25+br+.5*roll);' +
    'vec3 c=a.rgb*a.rgb*1.3+vec3(1.,.20,.022)*4.6*pow(H,2.7)+vec3(.8,.62,.30)*1.25*pow(H,7.)+vec3(1.,.24,.04)*1.5*L;c=1.-exp(-c);' +
    'float o=max(D-20.,0.),w=(.22*exp(-o/7.)+.13*exp(-o/17.))*g*(.85+.3*roll+.10*sin(t*1.3+s*7.))*(1.-smoothstep(26.,40.,o));' +
    // low flames: born on the coals, pulled straight up, torn apart by noise
    'float up=clamp(-q.y/max(r,1.),0.,1.),e=r-' + (R + 2) + '.,gust=fb(vec2(p.x*.035+9.,t*.55)),len=(4.+36.*up)*(.35+1.2*gust),v=clamp((e+13.)/(len+13.),0.,1.2);' +
    'vec2 fp=vec2(p.x*.105+(fb(vec2(p.x*.05,p.y*.06+t*1.1))-.5)*2.6,p.y*.047+t*1.75);float fn=fb(fp),fl=smoothstep(.27+.36*v,.60+.36*v,fn)*smoothstep(-15.,-3.,e)*(1.-smoothstep(.75,1.15,v))*g*step(q.y,6.)*smoothstep(.05,.45,up+.1);' +
    'vec3 F=vec3(1.,.33,.05)*fl+vec3(.15,.36,.12)*fl*fl*fl*(1.-.6*v);' +
    'vec3 G=vec3(1.,.27,.06)*w;c=c*a.a+G*(1.-a.a);float hz=smoothstep(-2.,3.,e);c=min(c+F*mix(.45,.92,hz),1.);w=max(w*.6,fl*.7);' +
    'if(K>.5){float y=max(c.r,c.g),j=max(0.,c.r-c.b),wh=clamp(c.g/max(c.r,.02),0.,1.);vec3 e=vec3(.05+.80*wh*wh,1.,.10+.42*wh*wh)*y*(.62+.45*wh);c=mix(c,e,smoothstep(.002,.04,j));}c+=(h(gl_FragCoord.xy)-.5)/255.;gl_FragColor=vec4(c,clamp(max(a.a,w),0.,1.));}';
  function img(n) { return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = 'sauna/' + n + '.webp'; }); }
  function sh(gl, k, s) { var o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; }
  function engine(cv, green) { // null when the phone has no WebGL
    var gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false }); if (!gl) return null;
    var p = gl.createProgram(); gl.attachShader(p, sh(gl, gl.VERTEX_SHADER, 'attribute vec2 v;void main(){gl_Position=vec4(v,0.,1.);}')); gl.attachShader(p, sh(gl, gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p); gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(p, 0, 'v'); gl.vertexAttribPointer(gl.getAttribLocation(p, 'v'), 2, gl.FLOAT, false, 0, 0);
    var U = function (n) { return gl.getUniformLocation(p, n); }, ut = U('t'), uP = U('P'), uS = U('S'); gl.uniform1f(U('K'), green ? 1 : 0); gl.uniform1i(U('A'), 0); gl.uniform1i(U('B'), 1);
    return {
      tex: function (i, im) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(function (q) { gl.texParameteri(gl.TEXTURE_2D, q[0], q[1]); }); },
      draw: function (t, P) { gl.viewport(0, 0, cv.width, cv.height); gl.uniform1f(ut, t); gl.uniform1f(uP, P); gl.uniform2f(uS, cv.width, cv.height); gl.drawArrays(gl.TRIANGLES, 0, 3); },
      lost: function () { return gl.isContextLost(); }, free: function () { var e = gl.getExtension('WEBGL_lose_context'); if (e) e.loseContext(); }
    };
  }
  function flat(cv, coal, lit, green) { // plain picture: glowing coals up to the mark
    var x = cv.getContext('2d'); return { draw: function (t, P) { var k = cv.width / CW; x.setTransform(k, 0, 0, k, 0, 0); x.clearRect(0, 0, CW, CH); x.drawImage(coal, PX, PX, IW, IH); x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(6,4,4,.55)'; x.fillRect(0, 0, CW, CH); x.globalCompositeOperation = 'source-over'; if (P <= 0) return; x.save(); x.beginPath(); x.moveTo(CX, CY); x.lineTo(PX, CY + 40); x.lineTo(PX, CY); x.arc(CX, CY, R + 30, PI, PI + P * PI); x.closePath(); x.clip(); x.drawImage(lit, PX, PX, IW, IH); if (green) { x.globalCompositeOperation = 'hue'; x.fillStyle = '#2BE04A'; x.fillRect(0, 0, CW, CH); x.globalCompositeOperation = 'destination-in'; x.drawImage(coal, PX, PX, IW, IH); } x.restore(); }, lost: function () { return false; }, free: function () {} };
  }
  function gauge(cv, sp, share, tone) {
    var green = tone === 'green';
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches, dead = false, raf = 0, E = null, t0 = 0, last = 0, Q = [], next = 300, fine = 1, slow = 0, at = 0, x = sp.getContext('2d');
    function size(c) { var d = Math.max(2, Math.min(3, window.devicePixelRatio || 1)) * (c === cv ? fine : 1), w = Math.round(c.clientWidth * d), h = Math.round(c.clientHeight * d); if (w && (c.width !== w || c.height !== h)) { c.width = w; c.height = h; } return w; }
    function sparks(dt, t, P) { // thin sparks: few, small, bright only for a moment
      var k = sp.width / CW; x.setTransform(k, 0, 0, k, 0, 0); x.clearRect(0, 0, CW, CH); x.globalCompositeOperation = 'lighter'; x.lineCap = 'round'; next -= dt;
      if (next < 0 && P > 0.05) { next = 18 + Math.random() * 75; for (var n = Math.random() < 0.1 ? 6 : 1; n--;) { var a = PI + Math.random() * P * PI, r = R + (Math.random() - 0.4) * 26; Q.push({ x: CX + Math.cos(a) * r, y: CY + Math.sin(a) * r, vx: (Math.random() - 0.5) * 9, vy: -12 - Math.random() * 30, l: 0, m: 900 + Math.random() * 1500, s: 0.42 + Math.random() * 0.62, f: Math.random() * 6.3, w: 2 + Math.random() * 3 }); } }
      for (var i = Q.length - 1; i >= 0; i--) { var q = Q[i], u, al, vx; q.l += dt; u = q.l / q.m; if (u >= 1) { Q.splice(i, 1); continue; } vx = q.vx + Math.sin(t * q.w + q.f) * 9; q.x += vx * dt / 1000; q.y += q.vy * dt / 1000; q.vy -= 5 * dt / 1000;
        al = Math.min(1, u * 8) * Math.pow(1 - u, 1.3) * (0.75 + 0.25 * Math.sin(t * 23 + q.f)); var g = 190 - 130 * u, b = 90 - 80 * u;
        [[q.s * 5, 0.16], [q.s * 1.6, 0.9]].forEach(function (z) { x.strokeStyle = (green ? 'rgba(' + (g * 0.8 | 0) + ',255,' + (b | 0) : 'rgba(255,' + (g | 0) + ',' + (b | 0)) + ',' + al * z[1] + ')'; x.lineWidth = z[0]; x.beginPath(); x.moveTo(q.x, q.y); x.lineTo(q.x - vx * 0.05, q.y - q.vy * 0.05); x.stroke(); }); }
    }
    function step(ts) {
      if (dead) return; raf = requestAnimationFrame(step); if (last && ts - last < 30) return; var b = cv.getBoundingClientRect(); if (b.bottom < 0 || b.top > window.innerHeight || !b.width) return;
      var gap = last ? ts - last : 33, dt = Math.min(60, gap); slow = gap > 55 && gap < 400 ? slow + 1 : Math.max(0, slow - 0.5); if (slow > 12 && fine > 0.5) { fine *= 0.75; slow = 0; } last = ts; // a slow phone draws fewer dots, not fewer frames
      if (!t0) t0 = ts; var k = Math.min(1, (ts - t0) / 2200), P = k < 1 ? share * (1 - Math.pow(1 - k, 3)) : at + (share - at) * Math.min(1, dt / 450); at = P; size(cv); size(sp); if (!E.lost()) E.draw((ts - t0) / 1000, P); sparks(dt, (ts - t0) / 1000, P);
    }
    img('coal').then(function (coal) { if (dead) return; try { E = engine(cv, green); } catch (e) { E = null; }
      if (E) return img('heat').then(function (h) { if (dead) return; E.tex(0, coal); E.tex(1, h); });
      return img('lit').then(function (l) { if (!dead) { if (cv.getContext('2d')) E = flat(cv, coal, l, green); } }); }).then(function () {
      if (dead || !E) return; if (still) { size(cv); E.draw(3, share); if (E.draw && window.ResizeObserver) { var ro = new ResizeObserver(function () { if (dead) return ro.disconnect(); if (size(cv)) E.draw(3, share); }); ro.observe(cv); } } else raf = requestAnimationFrame(step); }).catch(function () {});
    function stop() { dead = true; cancelAnimationFrame(raf); if (E) E.free(); }
    stop.set = function (v) { if (v === share) return; share = v; if (still && E && !dead) { size(cv); E.draw(3, share); } }; return stop;
  }
  /* ---- small bars: a tube of snow, ice or embers. bar(canvas, share 0..1, 'snow' | 'ice' | 'ember') -> stop(), stop.set(share) ----
     The canvas is 26 px taller and 16 px wider than the tube, so flakes and glow can spill over the edges. */
  var BP = 13, SX = 8, TILE = {};
  function rnd(i) { var v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); }
  function noise(px, py, w) { var xi = Math.floor(px), yi = Math.floor(py), f = px - xi, g = py - yi; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); var h = function (a, b) { return rnd(((a % w) + w) % w * 7.3 + b * 57.9); }; return (h(xi, yi) * (1 - f) + h(xi + 1, yi) * f) * (1 - g) + (h(xi, yi + 1) * (1 - f) + h(xi + 1, yi + 1) * f) * g; }
  function tile(kind) { // the texture inside the tube, painted once: 256 x 36, repeats sideways
    if (TILE[kind]) return TILE[kind]; var W = 256, H = 36, c = document.createElement('canvas'); c.width = W; c.height = H; var x = c.getContext('2d'), d = x.createImageData(W, H), p = d.data, S = [], i, j, k;
    for (i = 0; i < (kind === 'ice' ? 30 : 46); i++) S.push([rnd(i + 3) * W, rnd(i + 91) * H, rnd(i + 57)]);
    for (j = 0; j < H; j++) for (i = 0; i < W; i++) {
      var a = 1e9, b = 1e9, w = 0; for (k = 0; k < S.length; k++) { var dx = Math.abs(S[k][0] - i); dx = Math.min(dx, W - dx) * (kind === 'ice' ? 0.62 : 1); var dy = S[k][1] - j, q = dx * dx + dy * dy; if (q < a) { b = a; a = q; w = S[k][2]; } else if (q < b) b = q; }
      var e = Math.sqrt(b) - Math.sqrt(a), v = j / H, lit = 1 - Math.pow(Math.abs(v - 0.34) * 1.45, 2), n = noise(i / 8, j / 8, 32) * 0.6 + noise(i / 4, j / 4, 64) * 0.4, R1, G1, B1;
      if (kind === 'snow') { var u = 196 + 50 * lit * (0.75 + n * 0.45) + (rnd(i * 3.1 + j * 77.7) > 0.965 ? 30 : 0); R1 = u - 12 * (1 - n); G1 = u - 5 * (1 - n); B1 = u + 12; if (v > 0.7) { R1 -= 40 * (v - 0.7) * 3; G1 -= 26 * (v - 0.7) * 3; } }
      else if (kind === 'ice') { var fc = w * 0.55 + 0.45 * n, cr = Math.max(0, 1 - e / 2.2); R1 = 20 + 90 * fc * lit + 170 * cr; G1 = 118 + 92 * fc * lit + 90 * cr; B1 = 205 + 50 * lit; }
      else { var hot = Math.max(0, 1 - e / 3.4), face = (0.25 + 0.5 * n) * lit; R1 = 70 + 110 * face + 205 * Math.pow(hot, 1.4); G1 = 6 + 14 * face + 92 * Math.pow(hot, 2.2); B1 = 6 + 6 * face + 26 * Math.pow(hot, 3); }
      k = 4 * (j * W + i); p[k] = R1; p[k + 1] = G1; p[k + 2] = B1; p[k + 3] = 255;
    } x.putImageData(d, 0, 0); return (TILE[kind] = c);
  }
  function tube(x, a, b, y, h) { var r = h / 2, w = Math.max(b - a, 0.1); r = Math.min(r, w / 2 + 0.01); x.beginPath(); x.moveTo(a + r, y); x.lineTo(b - r, y); x.arc(b - r, y + h / 2, h / 2, -PI / 2, PI / 2); x.lineTo(a + r, y + h); x.arc(a + r, y + h / 2, h / 2, PI / 2, PI * 1.5); x.closePath(); }
  function bar(cv, share, kind) {
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches, x = cv.getContext('2d'), dead = false, raf = 0, last = 0, t0 = 0, at = still ? share : 0, Q = [], next = 0, G = { snow: '205,226,255', ice: '60,180,255', ember: '255,38,18' }[kind], T = tile(kind);
    function draw(t, dt) {
      var d = Math.max(2, Math.min(3, window.devicePixelRatio || 1)), w = cv.clientWidth, h = cv.clientHeight; if (!w) return; if (cv.width !== Math.round(w * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
      var L = SX, Rr = w - SX, y = BP, th = h - BP * 2, e = L + (Rr - L) * at, br = 0.5 + 0.5 * Math.sin(t * (kind === 'ember' ? 1.7 : 1.05)), i, q, u; if (at > 0) e = Math.max(e, L + th); x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h);
      tube(x, L, Rr, y, th); x.fillStyle = kind === 'ember' ? '#190A09' : '#0C1016'; x.fill(); x.strokeStyle = kind === 'ember' ? '#35140F' : '#25303E'; x.lineWidth = 1; x.stroke();
      if (at > 0) {
        x.save(); x.shadowColor = 'rgba(' + G + ',' + (kind === 'snow' ? 0.55 : 0.75 + 0.25 * br) + ')'; x.shadowBlur = (kind === 'snow' ? 7 : 9 + 4 * br) * d; tube(x, L, e, y, th); x.fillStyle = 'rgb(' + G + ')'; x.fill(); if (kind !== 'snow') x.fill(); x.restore();
        x.save(); tube(x, L, e, y, th); x.clip(); var tw = 256 * th / 36; for (i = L; i < e; i += tw) x.drawImage(T, i, y, tw, th);
        if (kind === 'ember') { // heat breathing along the coals
          x.globalCompositeOperation = 'lighter'; for (i = 0; i < 4; i++) { u = L + (e - L) * (0.5 + 0.5 * Math.sin(t * (0.31 + i * 0.13) + i * 2.1)); q = x.createRadialGradient(u, y + th / 2, 0, u, y + th / 2, 26); q.addColorStop(0, 'rgba(255,60,14,' + (0.20 + 0.16 * Math.sin(t * 1.9 + i * 1.7)) + ')'); q.addColorStop(1, 'rgba(255,30,8,0)'); x.fillStyle = q; x.fillRect(L, y, e - L, th); }
        } else if (kind === 'ice') { // a cold gleam slides across
          u = L - 30 + ((t * 22) % (Rr - L + 150)); q = x.createLinearGradient(u, 0, u + 26, 8); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(0.5, 'rgba(235,250,255,.75)'); q.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = q; x.fillRect(L, y, e - L, th);
        }
        q = x.createLinearGradient(0, y, 0, y + th); q.addColorStop(0, 'rgba(255,255,255,' + (kind === 'ember' ? 0.10 : 0.45) + ')'); q.addColorStop(0.45, 'rgba(255,255,255,0)'); q.addColorStop(1, 'rgba(0,0,0,' + (kind === 'snow' ? 0.12 : 0.34) + ')'); x.fillStyle = q; x.fillRect(L, y, e - L, th); x.restore();
        if (kind === 'snow') { // a soft bank lying along the top
          x.fillStyle = '#F7FBFF'; x.beginPath(); x.moveTo(L + 3, y + 2.2); for (i = L + 3; i < e - 2; i += 2) { u = Math.min(1, (i - L) / 8, (e - i) / 8); x.lineTo(i, y + 1.2 - u * (1.1 + 2.3 * noise(i / 9, 3.3, 64))); } x.lineTo(e - 2, y + 2.6); x.closePath(); x.fill();
        }
        if (kind === 'ice') { // frost needles along both edges
          x.lineCap = 'round'; for (i = L + 5; i < e - 3; i += 5.5) { var k = Math.round(i), up = rnd(k) > 0.4 ? -1 : 1, ln = (1.6 + 3.6 * rnd(k + 9)) * (0.85 + 0.15 * br), sx = i + (rnd(k + 4) - 0.5) * 3, sy = up < 0 ? y + 1.5 : y + th - 1.5; x.strokeStyle = 'rgba(190,236,255,' + (0.55 + 0.35 * rnd(k + 2)) + ')'; x.lineWidth = 0.9; x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx + (rnd(k + 6) - 0.5) * 3.4, sy + up * ln); x.stroke(); }
        }
      }
      next -= dt; if (at > 0 && next < 0 && !still) { next = kind === 'snow' ? 150 + Math.random() * 220 : kind === 'ice' ? 260 + Math.random() * 420 : 240 + Math.random() * 460; Q.push(kind === 'snow' ? { x: L + Math.random() * (e - L), y: -1, vx: 0, vy: 6 + Math.random() * 6, m: 2600, l: 0, r: 0.7 + Math.random() * 0.9, f: Math.random() * 6 } : kind === 'ice' ? { x: L + Math.random() * (e - L), y: y + Math.random() * th, vx: 0, vy: 0, m: 900 + Math.random() * 500, l: 0, r: 2.2 + Math.random() * 2.2, f: 0 } : { x: L + Math.random() * (e - L), y: y + 2, vx: (Math.random() - 0.5) * 5, vy: -6 - Math.random() * 8, m: 1100 + Math.random() * 700, l: 0, r: 0.5 + Math.random() * 0.5, f: Math.random() * 6 }); }
      for (i = Q.length - 1; i >= 0; i--) { q = Q[i]; q.l += dt; u = q.l / q.m; if (u >= 1 || (kind === 'snow' && q.y > y)) { Q.splice(i, 1); continue; } q.x += (q.vx + Math.sin(t * 2 + q.f) * 3) * dt / 1000; q.y += q.vy * dt / 1000; var al = Math.sin(PI * Math.min(1, u * 1.0));
        if (kind === 'ice') { x.strokeStyle = 'rgba(240,252,255,' + al + ')'; x.lineWidth = 0.8; x.beginPath(); x.moveTo(q.x - q.r * al, q.y); x.lineTo(q.x + q.r * al, q.y); x.moveTo(q.x, q.y - q.r * al); x.lineTo(q.x, q.y + q.r * al); x.stroke(); }
        else { x.fillStyle = kind === 'snow' ? 'rgba(255,255,255,' + Math.min(1, al * 2) * 0.95 + ')' : 'rgba(255,' + (120 - 80 * u | 0) + ',50,' + al + ')'; x.beginPath(); x.arc(q.x, q.y, q.r, 0, 6.3); x.fill(); } }
    }
    function step(ts) { if (dead) return; raf = requestAnimationFrame(step); if (last && ts - last < 38) return; var b = cv.getBoundingClientRect(); if (b.bottom < 0 || b.top > window.innerHeight || !b.width) return; var dt = last ? Math.min(80, ts - last) : 33; last = ts; if (!t0) t0 = ts; at += (share - at) * Math.min(1, dt / 420); if (Math.abs(share - at) < 0.002) at = share; draw((ts - t0) / 1000, dt); }
    if (still) { var go = function () { if (!dead) { at = share; draw(2, 0); } }; if (window.ResizeObserver) new ResizeObserver(go).observe(cv); else setTimeout(go, 60); } else raf = requestAnimationFrame(step);
    function stop() { dead = true; cancelAnimationFrame(raf); } stop.set = function (v) { share = v; if (still && !dead) { at = v; draw(2, 0); } }; return stop;
  }
  window.RS_SAUNA = { gauge: gauge, bar: bar };
})();
