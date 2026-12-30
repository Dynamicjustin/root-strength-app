/* The sauna gauge: a half ring of charcoal that really glows. The coals are painted by tools/ember_gauge.py; here the heat moves, crack by crack.
   RS_SAUNA.gauge(coalsCanvas, sparksCanvas, share 0..1, tone) -> stop(); stop.set(share) moves the heat to a new mark. tone 'green', 'snow', 'ice' or 'ember' is a slow drifting bed without flames (Nutrition); stop.set(share, tone) swaps it */
(function () {
  var PX = 40, IW = 320, IH = 200, CW = IW + PX * 2, CH = IH + PX * 2, CX = 160 + PX, CY = 172 + PX, R = 128, PI = Math.PI;
  var KIND = { snow: 0, ice: 1, ember: 2, green: 3 }, STRIP = { snow: 'snow', ice: 'ice', ember: 'ember', green: 'ember' }, GLOW = { green: '40,240,84', snow: '196,220,255', ice: '70,176,255', ember: '255,34,14' };
  var FS = 'precision highp float;uniform sampler2D A,B;uniform float t,P;uniform vec2 S;' +
    'float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}' +
    'float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);i=mod(i,289.);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}' +
    'float fb(vec2 p){return .52*n2(p)+.27*n2(p*2.03+7.1)+.14*n2(p*4.1+3.7)+.07*n2(p*8.3+1.3);}' +
    'void main(){vec2 p=vec2(gl_FragCoord.x,S.y-gl_FragCoord.y)*' + CW + './S.x,q=p-vec2(' + CX + '.,' + CY + '.),u=(p-' + PX + '.)/vec2(' + IW + '.,' + IH + '.);' +
    'float r=length(q),D=q.y<=0.?abs(r-' + R + '.):length(vec2(abs(q.x)-' + R + '.,q.y)),s=q.y<=0.?1.-atan(max(-q.y,.0001),q.x)/' + PI + ':step(0.,q.x);' +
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
  /* Flowing embers, snow and ice: no flames, the bed itself drifts slowly along the tube. Strips are painted by tools/gauge_strips.py.
     m = place on the strip (1 = its height), hot(...) = how bright that spot of the bed is right now */
  var FLOW = 'precision highp float;uniform sampler2D T,A;uniform float t,P,K,W;uniform vec2 S;' +
    'float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}' +
    'float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);i=mod(i,289.);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}' +
    'float fb(vec2 p){return .52*n2(p)+.27*n2(p*2.03+7.1)+.14*n2(p*4.1+3.7)+.07*n2(p*8.3+1.3);}' +
    'vec3 strip(vec2 m){return texture2D(T,vec2(m.x/8.,clamp(m.y,.01,.99))).rgb;}' +
    'float hot(vec2 m){vec2 w=vec2(fb(m*1.3+vec2(-t*.05,t*.03)),fb(m*1.3+vec2(5.-t*.04,9.)))-.5;vec3 a=strip(m+vec2(-t*.085,0.)+w*.07);' + // the coals ride along, bending a little, so it runs like slow lava
    'float f=fb(vec2(m.x*1.1-t*.19,m.y*1.4+t*.02)+w*1.4),g=smoothstep(.24,.74,f*.72+a.b*.30),d=a.r-.40;return clamp(.10+.50*g+.55*a.g*(.45+f)+d*(.62+.35*g)+.04*sin(t*.7+m.x*2.3),0.,1.);}' +
    'vec3 green(float x){return mix(mix(vec3(.0,.055,.012),vec3(.02,.66,.12),smoothstep(.04,.58,x)),vec3(.66,1.,.45),smoothstep(.56,1.,x)*.95);}' +
    'vec3 red(float x){return mix(mix(vec3(.30,.006,.006),vec3(.94,.05,.016),smoothstep(.02,.58,x)),vec3(1.,.56,.17),smoothstep(.60,1.08,x)*.88);}' +
    // K 0 snow, 1 ice, 2 embers, 3 green embers. m.y runs 0..1 across the tube
    'vec3 bed(vec2 m){float y=m.y*2.-1.;vec3 c;if(K>2.5){c=green(hot(m));c*=1.-.40*pow(abs(y),3.);}' +
    'else if(K>1.5){c=red(hot(m));c*=1.-.34*pow(abs(y),3.);}' +
    'else if(K>.5){vec2 k=vec2(m.x*.80,m.y*.80+.10)-vec2(t*.06,0.);vec3 f=strip(k);float e=dot(f,vec3(.33));vec2 w=vec2(e-.5,fb(k*3.+t*.12)-.5)*.05;c=strip(k+w);' + // light bends inside the ice as it drifts
    'float b=fract(m.x*.16-t*.045+m.y*.05),gl=smoothstep(.0,.08,b)*(1.-smoothstep(.08,.2,b));c+=vec3(.55,.75,.9)*gl*smoothstep(.45,.95,e)*.55;c*=.93+.12*fb(vec2(m.x*1.3-t*.2,m.y));c=mix(c,sqrt(c),.18);c*=1.-.22*pow(abs(y),3.);c+=vec3(.5,.7,.85)*.32*exp(-pow((m.y-.16)/.07,2.));}' +
    'else{vec2 k=m*vec2(.55,.55)+vec2(0.,.2)-vec2(t*.05,0.);c=strip(k);float l=fb(vec2(m.x*1.1-t*.10,m.y*1.4));c*=.88+.20*l;vec2 g=floor(k*90.);float z=h(g);c+=vec3(1.)*step(.985,z)*pow(max(0.,sin(t*1.3+z*900.)),18.)*.8;c*=1.-.20*pow(max(y,0.),2.5);c+=.06*exp(-pow((m.y-.1)/.12,2.));}' +
    'return clamp(c,0.,1.);}';
  var RING = FLOW + 'void main(){vec2 p=vec2(gl_FragCoord.x,S.y-gl_FragCoord.y)*' + CW + './S.x,q=p-vec2(' + CX + '.,' + CY + '.),u=(p-' + PX + '.)/vec2(' + IW + '.,' + IH + '.);float r=length(q);' +
    'float D=q.y<=0.?abs(r-' + R + '.):length(vec2(abs(q.x)-' + R + '.,q.y)),s=q.y<=0.?1.-atan(max(-q.y,.0001),q.x)/' + PI + ':(q.x<0.?-q.y/402.:1.+q.y/402.),v=q.y<=0.?(' + (R + 18) + '.-r)/36.:(' + (R + 18) + '.-abs(q.x))/36.;' +
    'vec4 a=vec4(0.);if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.)a=texture2D(A,u);vec2 m=vec2(s*402./36.,v);' +
    'float edge=P+(fb(vec2(v*4.,t*.12))-.5)*.035,g=P<=0.?0.:1.-smoothstep(edge-.035,edge+.012,s),in_=1.-smoothstep(16.6,18.2,D);vec3 L=K>2.5?vec3(.08,1.,.22):K>1.5?vec3(1.,.13,.05):K>.5?vec3(.25,.66,1.):vec3(.72,.84,1.);' +
    'vec3 c=a.rgb*a.rgb*(K<1.5?.75:1.3);c=mix(c,bed(m),g*in_);c+=L*(1.-in_)*a.a*g*(K<.5?.14:.20);' + // the rim catches the light
    'float o=max(D-20.,0.),gl=(.30*exp(-o/6.)+.17*exp(-o/16.))*(P<=0.?0.:1.-smoothstep(P-.05,P+.05,s))*(K<.5?.55:1.)*(.86+.22*fb(vec2(s*7.-t*.12,2.)))*(1.-smoothstep(24.,40.,o));' +
    'vec3 G=L*gl;c=c*a.a+G*(1.-a.a);c+=(h(gl_FragCoord.xy)-.5)/255.;gl_FragColor=vec4(c,clamp(max(a.a,gl*.6),0.,1.));}';
  // one small tube: W long and 1 high
  var TUBE = FLOW + 'void main(){vec2 m=vec2(gl_FragCoord.x/S.y,1.-gl_FragCoord.y/S.y);gl_FragColor=vec4(bed(m),1.);}';
  function img(n) { return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = (n.indexOf('/') < 0 ? 'sauna/' : '') + n + '.webp'; }); }
  function sh(gl, k, s) { var o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; }
  /* a whole bed of the same coals, for the Sauna button on Home: the same heat rolling through, a little flame light, no ring */
  var BED = FS.slice(0, FS.indexOf('void main()')) + 'void main(){vec2 u=vec2(gl_FragCoord.x,S.y-gl_FragCoord.y)/S;float ar=S.x/S.y;vec2 p=vec2(u.x*104.,u.y*104./ar),v=p/vec2(192.,152.)+vec2(.20,.10);vec3 a=texture2D(A,v).rgb,b=texture2D(B,v).rgb;' +
    'float ph=b.z,br=.055*sin(t*.8+ph*19.)+.03*sin(t*2.1+ph*41.),wv=fb(vec2(p.x*.045+1.7*sin(t*.13),p.y*.045+t*.30)),wq=fb(p*.14+vec2(wv*2.,t*.55)),roll=smoothstep(.36,.68,wv*.62+wq*.38);' +
    'float H=clamp(b.x*(.80+br*1.6)+(.04+.30*roll)*(.34+b.x*.85)+.08*(wq-.5),0.,1.),L=b.y*b.y*(1.0+br+.5*roll);' +
    'vec3 c=a*a*1.05+vec3(1.,.20,.022)*4.6*pow(H,2.7)+vec3(.8,.58,.24)*.85*pow(H,7.5)+vec3(1.,.17,.03)*1.15*L;c=1.-exp(-c);' +
    'float fn=fb(vec2(p.x*.075+(fb(vec2(p.x*.04,p.y*.05+t*.9))-.5)*2.4,p.y*.035+t*1.35)),fl=smoothstep(.50,.78,fn)*roll;c=min(c+vec3(1.,.28,.04)*fl*.30,1.);' +
    'c+=(h(gl_FragCoord.xy)-.5)/255.;gl_FragColor=vec4(c,1.);}';
  function engine(cv, green, own) { // null when the phone has no WebGL
    var gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false }); if (!gl) return null;
    var p = gl.createProgram(); gl.attachShader(p, sh(gl, gl.VERTEX_SHADER, 'attribute vec2 v;void main(){gl_Position=vec4(v,0.,1.);}')); gl.attachShader(p, sh(gl, gl.FRAGMENT_SHADER, own || (green ? RING : FS))); gl.linkProgram(p); gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(p, 0, 'v'); gl.vertexAttribPointer(gl.getAttribLocation(p, 'v'), 2, gl.FLOAT, false, 0, 0);
    var U = function (n) { return gl.getUniformLocation(p, n); }, ut = U('t'), uP = U('P'), uS = U('S'), uK = U('K'); var kept = {}; gl.uniform1i(U('A'), 0); gl.uniform1i(U(green ? 'T' : 'B'), 1);
    return {
      tex: function (i, im, loop) { gl.activeTexture(gl.TEXTURE0 + i); var had = im.src && kept[im.src]; gl.bindTexture(gl.TEXTURE_2D, had || (kept[im.src] = gl.createTexture())); if (had) return; gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); [[gl.TEXTURE_WRAP_S, loop ? gl.REPEAT : gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(function (q) { gl.texParameteri(gl.TEXTURE_2D, q[0], q[1]); }); },
      kind: function (k) { gl.uniform1f(uK, k); },
      draw: function (t, P) { gl.viewport(0, 0, cv.width, cv.height); gl.uniform1f(ut, t); gl.uniform1f(uP, P); gl.uniform2f(uS, cv.width, cv.height); gl.drawArrays(gl.TRIANGLES, 0, 3); },
      lost: function () { return gl.isContextLost(); }, free: function () { var e = gl.getExtension('WEBGL_lose_context'); if (e) e.loseContext(); }
    };
  }
  function flat(cv, coal, lit, green) { // plain picture: glowing coals up to the mark
    var x = cv.getContext('2d'); return { draw: function (t, P) { var k = cv.width / CW; x.setTransform(k, 0, 0, k, 0, 0); x.clearRect(0, 0, CW, CH); x.drawImage(coal, PX, PX, IW, IH); x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(6,4,4,.55)'; x.fillRect(0, 0, CW, CH); x.globalCompositeOperation = 'source-over'; if (P <= 0) return; x.save(); x.beginPath(); x.moveTo(CX, CY); x.lineTo(PX, CY + 40); x.lineTo(PX, CY); x.arc(CX, CY, R + 30, PI, PI + P * PI); x.closePath(); x.clip(); x.drawImage(lit, PX, PX, IW, IH); if (green) { x.globalCompositeOperation = 'color'; x.fillStyle = 'rgb(' + GLOW[this.tone || 'green'] + ')'; x.fillRect(0, 0, CW, CH); x.globalCompositeOperation = 'destination-in'; x.drawImage(coal, PX, PX, IW, IH); } x.restore(); }, lost: function () { return false; }, free: function () {} };
  }
  function gauge(cv, sp, share, tone) {
    var green = !!tone;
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
      if (!t0) t0 = ts; var k = Math.min(1, (ts - t0) / 2200), P = k < 1 ? share * (1 - Math.pow(1 - k, 3)) : at + (share - at) * Math.min(1, dt / 450); at = P; size(cv); size(sp); if (!E.lost()) E.draw((ts - t0) / 1000, P); if (!green) sparks(dt, (ts - t0) / 1000, P);
    }
    img('coal').then(function (coal) { if (dead) return; try { E = engine(cv, green); } catch (e) { E = null; }
      if (E) return img(green ? 'gauges/' + STRIP[tone] : 'heat').then(function (h) { if (dead) return; E.tex(0, coal); E.tex(1, h, green); if (green) E.kind(KIND[tone]); });
      return img('lit').then(function (l) { if (!dead) { if (cv.getContext('2d')) E = flat(cv, coal, l, green); } }); }).then(function () {
      if (dead || !E) return; if (still) { size(cv); E.draw(3, share); if (E.draw && window.ResizeObserver) { var ro = new ResizeObserver(function () { if (dead) return ro.disconnect(); if (size(cv)) E.draw(3, share); }); ro.observe(cv); } } else raf = requestAnimationFrame(step); }).catch(function () {});
    function stop() { dead = true; cancelAnimationFrame(raf); if (E) E.free(); }
    stop.set = function (v, k) {
      if (k && k !== tone) { tone = k; share = v; img('gauges/' + STRIP[k]).then(function (h) { if (dead || tone !== k || !E) return; if (E.kind) { E.tex(1, h, true); E.kind(KIND[k]); } else E.tone = k; t0 = 0; at = 0; if (still) { size(cv); E.draw(3, share); } }, function () {}); return; }
      if (v === share) return; share = v; if (still && E && !dead) { size(cv); E.draw(3, share); } }; return stop;
  }
  /* ---- small gauges: a tube of snow, ice or embers. bar(canvas, share 0..1, 'snow' | 'ice' | 'ember' | 'green') -> stop(), stop.set(share, kind) ----
     All of them are painted by one hidden canvas and copied over, because phones only allow a few of these at once.
     The canvas is 24 px taller and 24 px wider than the tube so the glow can spill out. */
  var PAD = 12, PT = null, users = 0;
  function painter() {
    if (PT) return PT; var c = document.createElement('canvas'), gl = null, o = { c: c, img: {}, ok: false }; PT = o;
    try { gl = c.getContext('webgl', { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (gl) { var p = gl.createProgram(); gl.attachShader(p, sh(gl, gl.VERTEX_SHADER, 'attribute vec2 v;void main(){gl_Position=vec4(v,0.,1.);}')); gl.attachShader(p, sh(gl, gl.FRAGMENT_SHADER, TUBE)); gl.linkProgram(p); gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(p, 0, 'v'); gl.vertexAttribPointer(gl.getAttribLocation(p, 'v'), 2, gl.FLOAT, false, 0, 0); } } catch (e) { gl = null; }
    var U = gl && { t: gl.getUniformLocation(p, 't'), K: gl.getUniformLocation(p, 'K'), S: gl.getUniformLocation(p, 'S') }, TX = {};
    o.load = function (k) { return o.img[k] || (o.img[k] = img('gauges/' + STRIP[k]).then(function (im) { if (gl) { TX[k] = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, TX[k]); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); [[gl.TEXTURE_WRAP_S, gl.REPEAT], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(function (q) { gl.texParameteri(gl.TEXTURE_2D, q[0], q[1]); }); } return im; })); };
    o.paint = function (k, w, h, t) { if (!gl || !TX[k] || gl.isContextLost()) return false; if (c.width < w || c.height !== h) { c.width = Math.max(c.width, w); c.height = h; } gl.viewport(0, 0, c.width, c.height); gl.bindTexture(gl.TEXTURE_2D, TX[k]); gl.uniform1f(U.t, t); gl.uniform1f(U.K, KIND[k]); gl.uniform2f(U.S, c.width, c.height); gl.drawArrays(gl.TRIANGLES, 0, 3); return true; };
    o.free = function () { if (gl) { var e = gl.getExtension('WEBGL_lose_context'); if (e) e.loseContext(); } PT = null; }; return o;
  }
  function tube(x, a, b, y, h) { var r = h / 2; b = Math.max(b, a + h); x.beginPath(); x.moveTo(a + r, y); x.lineTo(b - r, y); x.arc(b - r, y + r, r, -PI / 2, PI / 2); x.lineTo(a + r, y + h); x.arc(a + r, y + r, r, PI / 2, PI * 1.5); x.closePath(); }
  function bar(cv, share, kind) {
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches, x = cv.getContext('2d'), dead = false, raf = 0, last = 0, t0 = 0, at = still ? share : 0, pic = null; users++; painter();
    function draw(t) {
      var d = Math.max(2, Math.min(3, window.devicePixelRatio || 1)), w = cv.clientWidth, h = cv.clientHeight; if (!w) return; if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
      var L = PAD, E2 = w - PAD, y = PAD, th = h - PAD * 2, a = L + 2, b = E2 - 2, ty = y + 2, ih = th - 4, G = GLOW[kind], seed = KIND[kind] * 40, e = Math.max(a + ih, a + (b - a) * at), q; x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h);
      tube(x, L, E2, y, th); q = x.createLinearGradient(0, y, 0, y + th); q.addColorStop(0, '#3C3E44'); q.addColorStop(0.18, '#17181C'); q.addColorStop(0.85, '#0B0C0E'); q.addColorStop(1, '#2C2D32'); x.fillStyle = q; x.fill(); tube(x, a, b, ty, ih); x.fillStyle = '#08090B'; x.fill();
      if (at <= 0.004 || !pic) return;
      x.save(); x.shadowColor = 'rgba(' + G + ',' + (kind === 'snow' ? 0.5 : 0.8) + ')'; x.shadowBlur = (kind === 'snow' ? 7 : 9.5 + 1.5 * Math.sin(t * 0.8)) * d; tube(x, a, e, ty, ih); x.fillStyle = 'rgb(' + G + ')'; x.fill(); x.restore();
      x.save(); tube(x, a, e, ty, ih); x.clip(); var pw = Math.round((b - a) * d), ph = Math.round(ih * d), P = painter();
      if (P.paint(kind, pw, ph, t + seed)) x.drawImage(P.c, 0, 0, pw, ph, a, ty, b - a, ih);
      else { var sw = ih * 8, s0 = a - ((sw - (t * ih * 0.075) % sw) % sw); if (KIND[kind] > 1) { x.fillStyle = kind === 'green' ? '#0FA02C' : '#D01A08'; x.fillRect(a, ty, b - a, ih); x.globalCompositeOperation = 'luminosity'; x.globalAlpha = 0.6; } for (; s0 < e; s0 += sw) x.drawImage(pic, s0, ty, sw, ih); }
      x.restore(); x.save(); tube(x, a, e, ty, ih); x.clip(); q = x.createLinearGradient(e - 5, 0, e, 0); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(0,0,0,.22)'); x.fillStyle = q; x.fillRect(e - 5, ty, 5, ih); x.restore();
    }
    function step(ts) { if (dead) return; raf = requestAnimationFrame(step); if (last && ts - last < 38) return; var b = cv.getBoundingClientRect(); if (b.bottom < 0 || b.top > window.innerHeight || !b.width) return; var dt = last ? Math.min(80, ts - last) : 33; last = ts; if (!t0) t0 = ts; at += (share - at) * Math.min(1, dt / 420); if (Math.abs(share - at) < 0.002) at = share; draw((ts - t0) / 1000); }
    function pull(k) { painter().load(k).then(function (im) { if (dead || k !== kind) return; pic = im; if (still) { at = share; draw(2); } }, function () {}); } pull(kind);
    if (still) { if (window.ResizeObserver) new ResizeObserver(function () { if (!dead) draw(2); }).observe(cv); } else raf = requestAnimationFrame(step);
    function stop() { if (dead) return; dead = true; cancelAnimationFrame(raf); if (!--users && PT) PT.free(); } stop.set = function (v, k) { share = v; if (k && k !== kind) { kind = k; pic = null; at = 0; pull(k); return; } if (still && !dead) { at = v; draw(2); } }; return stop;
  }
  /* bed(coalsCanvas, sparksCanvas) -> stop(). Phones without WebGL, or with motion turned down, get the still picture */
  function bed(cv, sp) {
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches, dead = false, raf = 0, E = null, t0 = 0, last = 0, Q = [], next = 200, x = sp.getContext('2d'), fine = 1, slow = 0;
    function size(c) { var d = Math.max(2, Math.min(3, window.devicePixelRatio || 1)) * (c === cv ? fine : 1), w = Math.round(c.clientWidth * d), h = Math.round(c.clientHeight * d); if (w && (c.width !== w || c.height !== h)) { c.width = w; c.height = h; } return w; }
    function sparks(dt, t) {
      var W = sp.clientWidth, H = sp.clientHeight, k = sp.width / W; x.setTransform(k, 0, 0, k, 0, 0); x.clearRect(0, 0, W, H); x.globalCompositeOperation = 'lighter'; x.lineCap = 'round'; next -= dt;
      if (next < 0) { next = 90 + Math.random() * 260; Q.push({ x: Math.random() * W, y: H * (0.35 + Math.random() * 0.6), vy: -14 - Math.random() * 26, l: 0, m: 1100 + Math.random() * 1700, s: 0.4 + Math.random() * 0.6, f: Math.random() * 6.3, w: 2 + Math.random() * 3 }); }
      for (var i = Q.length - 1; i >= 0; i--) { var q = Q[i], u, al, vx; q.l += dt; u = q.l / q.m; if (u >= 1) { Q.splice(i, 1); continue; } vx = Math.sin(t * q.w + q.f) * 9; q.x += vx * dt / 1000; q.y += q.vy * dt / 1000; al = Math.min(1, u * 8) * Math.pow(1 - u, 1.3);
        [[q.s * 5, 0.16], [q.s * 1.6, 0.9]].forEach(function (z) { x.strokeStyle = 'rgba(255,' + (205 - 130 * u | 0) + ',' + (110 - 90 * u | 0) + ',' + al * z[1] + ')'; x.lineWidth = z[0]; x.beginPath(); x.moveTo(q.x, q.y); x.lineTo(q.x - vx * 0.05, q.y - q.vy * 0.05); x.stroke(); }); }
    }
    function step(ts) {
      if (dead) return; if (!cv.isConnected) return stop(); raf = requestAnimationFrame(step); if (last && ts - last < 38) return; var b = cv.getBoundingClientRect(); if (b.bottom < 0 || b.top > window.innerHeight || !b.width) return;
      var gap = last ? ts - last : 40, dt = Math.min(60, gap); slow = gap > 60 && gap < 400 ? slow + 1 : Math.max(0, slow - 0.5); if (slow > 12 && fine > 0.5) { fine *= 0.75; slow = 0; } last = ts; if (!t0) t0 = ts; size(cv); size(sp); if (!E.lost()) E.draw((ts - t0) / 1000 + 4, 1); sparks(dt, (ts - t0) / 1000);
    }
    function stop() { if (dead) return; dead = true; cancelAnimationFrame(raf); if (E) E.free(); }
    if (!still) Promise.all([img('bed_coal'), img('bed_heat')]).then(function (m) { if (dead) return; try { E = engine(cv, false, BED); } catch (e) { E = null; } if (!E) return; E.tex(0, m[0]); E.tex(1, m[1]); raf = requestAnimationFrame(step); }).catch(function () {});
    return stop;
  }
  window.RS_SAUNA = { gauge: gauge, bar: bar, bed: bed };
})();
