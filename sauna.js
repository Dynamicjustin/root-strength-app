/* The sauna gauge: a half ring of charcoal that really glows. The coals are painted by tools/ember_gauge.py; here the heat moves, crack by crack.
   RS_SAUNA.gauge(coalsCanvas, sparksCanvas, share 0..1) -> stop(); stop.set(share) moves the heat to a new mark */
(function () {
  var PX = 40, IW = 320, IH = 200, CW = IW + PX * 2, CH = IH + PX * 2, CX = 160 + PX, CY = 172 + PX, R = 128, PI = Math.PI;
  var FS = 'precision highp float;uniform sampler2D A,B;uniform float t,P;uniform vec2 S;' +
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
    'c+=(h(gl_FragCoord.xy)-.5)/255.;gl_FragColor=vec4(c,clamp(max(a.a,w),0.,1.));}';
  function img(n) { return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = 'sauna/' + n + '.webp'; }); }
  function sh(gl, k, s) { var o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; }
  function engine(cv) { // null when the phone has no WebGL
    var gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false }); if (!gl) return null;
    var p = gl.createProgram(); gl.attachShader(p, sh(gl, gl.VERTEX_SHADER, 'attribute vec2 v;void main(){gl_Position=vec4(v,0.,1.);}')); gl.attachShader(p, sh(gl, gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p); gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(p, 0, 'v'); gl.vertexAttribPointer(gl.getAttribLocation(p, 'v'), 2, gl.FLOAT, false, 0, 0);
    var U = function (n) { return gl.getUniformLocation(p, n); }, ut = U('t'), uP = U('P'), uS = U('S'); gl.uniform1i(U('A'), 0); gl.uniform1i(U('B'), 1);
    return {
      tex: function (i, im) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(function (q) { gl.texParameteri(gl.TEXTURE_2D, q[0], q[1]); }); },
      draw: function (t, P) { gl.viewport(0, 0, cv.width, cv.height); gl.uniform1f(ut, t); gl.uniform1f(uP, P); gl.uniform2f(uS, cv.width, cv.height); gl.drawArrays(gl.TRIANGLES, 0, 3); },
      lost: function () { return gl.isContextLost(); }, free: function () { var e = gl.getExtension('WEBGL_lose_context'); if (e) e.loseContext(); }
    };
  }
  function flat(cv, coal, lit) { // plain picture: glowing coals up to the mark
    var x = cv.getContext('2d'); return { draw: function (t, P) { var k = cv.width / CW; x.setTransform(k, 0, 0, k, 0, 0); x.clearRect(0, 0, CW, CH); x.drawImage(coal, PX, PX, IW, IH); x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(6,4,4,.55)'; x.fillRect(0, 0, CW, CH); x.globalCompositeOperation = 'source-over'; if (P <= 0) return; x.save(); x.beginPath(); x.moveTo(CX, CY); x.lineTo(PX, CY + 40); x.lineTo(PX, CY); x.arc(CX, CY, R + 30, PI, PI + P * PI); x.closePath(); x.clip(); x.drawImage(lit, PX, PX, IW, IH); x.restore(); }, lost: function () { return false; }, free: function () {} };
  }
  function gauge(cv, sp, share) {
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches, dead = false, raf = 0, E = null, t0 = 0, last = 0, Q = [], next = 300, fine = 1, slow = 0, at = 0, x = sp.getContext('2d');
    function size(c) { var d = Math.max(2, Math.min(3, window.devicePixelRatio || 1)) * (c === cv ? fine : 1), w = Math.round(c.clientWidth * d), h = Math.round(c.clientHeight * d); if (w && (c.width !== w || c.height !== h)) { c.width = w; c.height = h; } return w; }
    function sparks(dt, t, P) { // thin sparks: few, small, bright only for a moment
      var k = sp.width / CW; x.setTransform(k, 0, 0, k, 0, 0); x.clearRect(0, 0, CW, CH); x.globalCompositeOperation = 'lighter'; x.lineCap = 'round'; next -= dt;
      if (next < 0 && P > 0.05) { next = 18 + Math.random() * 75; for (var n = Math.random() < 0.1 ? 6 : 1; n--;) { var a = PI + Math.random() * P * PI, r = R + (Math.random() - 0.4) * 26; Q.push({ x: CX + Math.cos(a) * r, y: CY + Math.sin(a) * r, vx: (Math.random() - 0.5) * 9, vy: -12 - Math.random() * 30, l: 0, m: 900 + Math.random() * 1500, s: 0.42 + Math.random() * 0.62, f: Math.random() * 6.3, w: 2 + Math.random() * 3 }); } }
      for (var i = Q.length - 1; i >= 0; i--) { var q = Q[i], u, al, vx; q.l += dt; u = q.l / q.m; if (u >= 1) { Q.splice(i, 1); continue; } vx = q.vx + Math.sin(t * q.w + q.f) * 9; q.x += vx * dt / 1000; q.y += q.vy * dt / 1000; q.vy -= 5 * dt / 1000;
        al = Math.min(1, u * 8) * Math.pow(1 - u, 1.3) * (0.75 + 0.25 * Math.sin(t * 23 + q.f)); var g = 190 - 130 * u, b = 90 - 80 * u;
        [[q.s * 5, 0.16], [q.s * 1.6, 0.9]].forEach(function (z) { x.strokeStyle = 'rgba(255,' + (g | 0) + ',' + (b | 0) + ',' + al * z[1] + ')'; x.lineWidth = z[0]; x.beginPath(); x.moveTo(q.x, q.y); x.lineTo(q.x - vx * 0.05, q.y - q.vy * 0.05); x.stroke(); }); }
    }
    function step(ts) {
      if (dead) return; raf = requestAnimationFrame(step); if (last && ts - last < 30) return; var b = cv.getBoundingClientRect(); if (b.bottom < 0 || b.top > window.innerHeight || !b.width) return;
      var gap = last ? ts - last : 33, dt = Math.min(60, gap); slow = gap > 55 && gap < 400 ? slow + 1 : Math.max(0, slow - 0.5); if (slow > 12 && fine > 0.5) { fine *= 0.75; slow = 0; } last = ts; // a slow phone draws fewer dots, not fewer frames
      if (!t0) t0 = ts; var k = Math.min(1, (ts - t0) / 2200), P = k < 1 ? share * (1 - Math.pow(1 - k, 3)) : at + (share - at) * Math.min(1, dt / 450); at = P; size(cv); size(sp); if (!E.lost()) E.draw((ts - t0) / 1000, P); sparks(dt, (ts - t0) / 1000, P);
    }
    img('coal').then(function (coal) { if (dead) return; try { E = engine(cv); } catch (e) { E = null; }
      if (E) return img('heat').then(function (h) { if (dead) return; E.tex(0, coal); E.tex(1, h); });
      return img('lit').then(function (l) { if (!dead) { if (cv.getContext('2d')) E = flat(cv, coal, l); } }); }).then(function () {
      if (dead || !E) return; if (still) { size(cv); E.draw(3, share); if (E.draw && window.ResizeObserver) { var ro = new ResizeObserver(function () { if (dead) return ro.disconnect(); if (size(cv)) E.draw(3, share); }); ro.observe(cv); } } else raf = requestAnimationFrame(step); }).catch(function () {});
    function stop() { dead = true; cancelAnimationFrame(raf); if (E) E.free(); }
    stop.set = function (v) { if (v === share) return; share = v; if (still && E && !dead) { size(cv); E.draw(3, share); } }; return stop;
  }
  window.RS_SAUNA = { gauge: gauge };
})();
