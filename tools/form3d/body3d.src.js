/* Root Strength: 3D body placement (feet, shoulder blades, back arch, bar path). Bundled into form3d.js (see README).
   Body: MakeHuman base mesh (CC0), shaped, smoothed and re-rigged by tools/form3d/build_body.py into body3d.bin. */
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import BODY from './body3d.bin';
import { buildBar, textSprite, glowTube, paint } from './form3d.src.js';
import { DB, mountDb } from './db3d.src.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z), Q = () => new THREE.Quaternion(), UP = V(0, 1, 0), AX = V(1, 0, 0), AZ = V(0, 0, 1);
const rot = (ax, a) => Q().setFromAxisAngle(ax, a), D2R = Math.PI / 180;
const ease = (t) => (t = Math.max(0, Math.min(1, t)), t * t * (3 - 2 * t)), lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const GREEN = 0x2ee66f, HOT = 0xff3355, BLUE = 0x3fa9ff, RED = 0xff3b22;
const MUS = ['pecs', 'delts', 'triceps', 'biceps', 'lats', 'traps', 'blades', 'abs', 'lowback', 'glutes', 'quads', 'hams', 'calves', 'forearms', 'feet', 'shorts'];
let dataP = null;
export function loadBody() {
  return dataP || (dataP = new Promise((r) => setTimeout(r, 0)).then(() => { const ab = BODY.slice().buffer;
    const n = new DataView(ab).getUint32(0, true), m = JSON.parse(new TextDecoder().decode(new Uint8Array(ab, 4, n))), g = new THREE.BufferGeometry(); let o = 4 + n; const pad = (b) => (b + 3) & ~3;
    const p = new Int16Array(ab, o, m.n * 3), P = new Float32Array(m.n * 3); for (let i = 0; i < P.length; i++) P[i] = p[i] / 32767 * m.s; o += pad(m.n * 6);
    g.setIndex(new THREE.BufferAttribute(new Uint16Array(ab, o, m.t * 3), 1)); o += pad(m.t * 6); g.setAttribute('position', new THREE.BufferAttribute(P, 3));
    g.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint8Array(ab, o, m.n * 4), 4)); o += m.n * 4; g.setAttribute('skinWeight', new THREE.BufferAttribute(new Uint8Array(ab, o, m.n * 4), 4, true)); o += m.n * 4;
    const ib = new THREE.InterleavedBuffer(new Uint8Array(ab, o, m.n * 16), 16); ['mA', 'mB', 'mC', 'mD'].forEach((k, i) => g.setAttribute(k, new THREE.InterleavedBufferAttribute(ib, 4, i * 4, true)));
    g.computeVertexNormals(); // the head is a plain smooth shape, so light it like one
    { const N = g.attributes.normal, e = V(), q = V(); for (let i = 0; i < m.n; i++) { const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2]; if (y < 0.735 || Math.abs(x) > 0.12) continue; const k = ease((y + clamp(z, -0.1, 0.16) * 0.18 - 0.75) / 0.05); e.set(x / 0.0064, (y - 0.842) / 0.01124, (z - 0.092) / 0.01).normalize(); q.fromBufferAttribute(N, i).lerp(e, k).normalize(); N.setXYZ(i, q.x, q.y, q.z); } }
    return { g, bones: m.bones };
  }));
}

/* ---------- the figure ---------- */
export class Figure {
  constructor(d) {
    this.N = {}; this.order = d.bones.map((b) => b[0]);
    this.rest = {}; this.par = {}; d.bones.forEach((b) => { this.rest[b[0]] = V(b[2], b[3], b[4]); this.par[b[0]] = b[1] < 0 ? null : d.bones[b[1]][0]; });
    const bones = this.order.map((n) => { const b = new THREE.Bone(); b.position.copy(this.rest[n]); this.N[n] = b; return b; }), root = new THREE.Group(); bones.forEach((b) => root.add(b)); // flat list: world pose is written directly
    this.u = { uG: { value: new Float32Array(16) }, uC: { value: MUS.map(() => new THREE.Color(GREEN)) }, uX: { value: 0 }, uT: { value: 0 }, uS: { value: 0 }, uM: { value: new Float32Array(16) }, uRim: { value: new THREE.Color(0x7d8cff) } };
    const mat = this.mat = new THREE.MeshStandardMaterial({ color: 0x868b95, roughness: 0.5, metalness: 0.08, transparent: true });
    mat.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, this.u);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 mA,mB,mC,mD; varying vec4 vA,vB,vC,vD; varying float vX;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvX=position.x;vA=mA;vB=mB;vC=mC;vD=mD;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vA,vB,vC,vD; varying float vX; uniform float uS; uniform float uM[16]; uniform float uG[16]; uniform vec3 uC[16]; uniform float uX; uniform vec3 uRim;')
        .replace('#include <color_fragment>', `#include <color_fragment>
float mv[16]; mv[0]=vA.x;mv[1]=vA.y;mv[2]=vA.z;mv[3]=vA.w;mv[4]=vB.x;mv[5]=vB.y;mv[6]=vB.z;mv[7]=vB.w;mv[8]=vC.x;mv[9]=vC.y;mv[10]=vC.z;mv[11]=vC.w;mv[12]=vD.x;mv[13]=vD.y;mv[14]=vD.z;mv[15]=vD.w;
float sh=smoothstep(.45,.55,mv[15]); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.018,.02,.027),sh); vec3 gl=vec3(0.); float gs=0.;
for(int i=0;i<15;i++){ float k=smoothstep(.12,.62,mv[i])*uG[i]*mix(1.,smoothstep(-.012,.012,vX*uS),uM[i]*abs(uS)); gl=mix(gl,uC[i],step(gs,k)*k); gs=max(gs,k); }
diffuseColor.rgb=mix(diffuseColor.rgb,gl,gs*.86*(1.-sh*.55));`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
float fr=pow(1.-clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.),2.6); totalEmissiveRadiance+=gl*gs*.42*(1.-sh*.5)+uRim*fr*(.55+uX*.9);
diffuseColor.a=mix(1.,clamp(.10+fr*.85+gs*.5,0.,1.),uX);`);
    };
    const m = this.mesh = new THREE.SkinnedMesh(d.g, mat); m.frustumCulled = false; m.castShadow = true; m.receiveShadow = true; m.add(root); m.bind(new THREE.Skeleton(bones)); this.root = root; const dm = new THREE.MeshBasicMaterial({ colorWrite: false }), d2 = this.pre = new THREE.SkinnedMesh(d.g, dm); d2.frustumCulled = false; d2.renderOrder = 1; m.renderOrder = 2; d2.bind(m.skeleton, m.bindMatrix);
    this.w = {}; this.q = {}; // world position and rotation of every bone
    // rest frames for arms and legs
    this.fr = {}; ['.L', '.R'].forEach((s) => {
      const r = (n) => this.rest[n + s], S = r('uarm'), E = r('larm'), W = r('hand'), u = E.clone().sub(S), f = W.clone().sub(E), h = V().crossVectors(u, f).normalize();
      const K = r('shin'), H = r('thigh'), A = r('foot'), tu = K.clone().sub(H), tf = A.clone().sub(K), th = V().crossVectors(tu, AZ.clone().negate()).normalize();
      const ix = r('f21'), pk = r('f51'), md = r('f31').clone().add(r('f41')).multiplyScalar(0.5), hd = md.clone().sub(W).normalize(), k = pk.clone().sub(ix); k.addScaledVector(hd, -k.dot(hd)).normalize(); const pn = V().crossVectors(hd, k); // palm normal, checked against the thumb side below
      const cur = r('f33').clone().sub(r('f31')); if (pn.dot(cur) < 0) pn.negate();
      this.fr[s] = { lu: u.length(), lf: f.length(), u: u.normalize(), f: f.normalize(), h, tlu: tu.length(), tlf: tf.length(), tu: tu.normalize(), tf: tf.normalize(), th, hd, k, pn, hl: md.distanceTo(W) };
    });
    this.reset();
  }
  reset() { this.order.forEach((n) => { this.q[n] = Q(); this.w[n] = this.rest[n].clone(); }); }
  set(n, q) { this.q[n] = q; const p = this.par[n]; if (p) this.w[n] = this.rest[n].clone().sub(this.rest[p]).applyQuaternion(this.q[p]).add(this.w[p]); return this.w[n]; }
  at(n, pt) { return pt.clone().sub(this.rest[n]).applyQuaternion(this.q[n]).add(this.w[n]); } // where a rest-pose point ends up
  frame(a, b, c) { return Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(a, b, c)); }
  basis(d, h) { const hh = h.clone().addScaledVector(d, -h.dot(d)).normalize(); return this.frame(d, V().crossVectors(hh, d), hh); }
  seg(d0, h0, d1, h1) { return this.basis(d1, h1).multiply(this.basis(d0, h0).invert()); }
  ik(S, T, a, b, pole) { // returns the middle joint
    const d = T.clone().sub(S); let L = d.length(); const mx = (a + b) * 0.9985; if (L > mx) { d.multiplyScalar(mx / L); L = mx; } const n = d.clone().normalize(), p = pole.clone().addScaledVector(n, -pole.dot(n)).normalize(), c = (a * a + L * L - b * b) / (2 * L), hgt = Math.sqrt(Math.max(0, a * a - c * c));
    return { m: S.clone().addScaledVector(n, c).addScaledVector(p, hgt), e: S.clone().add(d), n, p };
  }
  torso(o) { // o: pos, pitch (hips), tilt, bend[5], twist, neck, head, blades {in, down}
    const qh = o.rot.clone(); this.q.hips = qh; this.w.hips = o.pos.clone(); let q = qh.clone(); ['spine05', 'spine04', 'spine03', 'spine02', 'spine01'].forEach((n, i) => { q = q.clone().multiply(rot(AX, o.bend[i])); if (o.tw) q = q.multiply(rot(UP, o.tw / 5)); if (o.sb) q = q.multiply(rot(AZ, o.sb / 5)); this.set(n, q); });
    this.set('neck', q.clone().multiply(rot(AX, (o.neck || 0)))); this.set('head', q.clone().multiply(rot(AX, (o.neck || 0) + (o.head || 0))));
    const b = o.blades || 0, u = o.reach || 0, sh = o.shrug || 0; ['.L', '.R'].forEach((s) => { const k = s === '.L' ? 1 : -1; this.set('clav' + s, q.clone().multiply(rot(UP, k * (0.36 * b - 0.3 * u))).multiply(rot(AZ, k * (-0.16 * b + 0.12 * u + 0.4 * sh)))); this.set('uarmH' + s, this.q['clav' + s]); this.set('uarm' + s, this.q['clav' + s]); });
  }
  arm(s, bar, dirK, pole, o) { // bar: point on the bar in the middle of the hand; dirK: index to little finger; pole: where the elbow points
    const F = this.fr[s], S = this.w['uarm' + s]; let hd = o.l ? o.l.clone() : V(0, press(o) ? 1 : -1, 0), T, r;
    for (let i = 0; i < (o.fix ? 60 : 4); i++) { hd.addScaledVector(dirK, -hd.dot(dirK)).normalize(); const sg = Math.sign(V().crossVectors(F.hd, F.k).dot(F.pn)), pn = V().crossVectors(hd, dirK).multiplyScalar(sg); T = bar.clone().addScaledVector(hd, -(F.hl - 0.016)).addScaledVector(pn, -0.027); r = this.ik(S, T, F.lu, F.lf, pole); const f = r.e.clone().sub(r.m).normalize(); const h1 = f.clone().addScaledVector(pn, -(o.ext == null ? 0.12 : o.ext)).normalize(); hd = o.fix ? hd.lerp(h1.addScaledVector(dirK, -h1.dot(dirK)).normalize(), 0.18).normalize() : h1; this.pn = pn; } // fix: settle bent-wrist grips slowly so the hand really ends up on the bar
    hd.addScaledVector(dirK, -hd.dot(dirK)).normalize(); const sg = Math.sign(V().crossVectors(F.hd, F.k).dot(F.pn)), pn = V().crossVectors(hd, dirK).multiplyScalar(sg);
    const u = r.m.clone().sub(S).normalize(), f = r.e.clone().sub(r.m).normalize(), h = V().crossVectors(r.n, r.p.clone().negate()).normalize();
    const qu = this.seg(F.u, F.h, u, h), qf = this.seg(F.f, F.h, f, h); this.set('uarm' + s, qu); { const qc = this.q['clav' + s], sw = Q().setFromUnitVectors(F.u.clone().applyQuaternion(qc), u).multiply(qc); this.set('uarmH' + s, qc.clone().slerp(sw.slerp(qu, 0.25), 0.68)); } this.set('larm' + s, qf);
    const qhnd = this.frame(hd, dirK, V().crossVectors(hd, dirK)).multiply(this.frame(F.hd, F.k, V().crossVectors(F.hd, F.k)).invert()); this.set('larm2' + s, qf.clone().slerp(qhnd, 0.5)); this.set('hand' + s, qhnd);
    this.w['hand' + s] = r.e.clone(); const g = o.open || 0, ax = V().crossVectors(hd, pn).normalize();
    for (let i = 2; i <= 5; i++) { let a = 0; [1.05, 1.5, 0.75].forEach((v, k) => { a += v * (1 - g); this.set('f' + i + (k + 1) + s, rot(ax, a).multiply(qhnd)); }); }
    const ts = [pn.clone().multiplyScalar(0.8).addScaledVector(hd, 0.42).addScaledVector(dirK, -0.3), pn.clone().multiplyScalar(0.42).addScaledVector(hd, 0.85).addScaledVector(dirK, 0.12), hd.clone().addScaledVector(dirK, 0.45).addScaledVector(pn, -0.12)];
    ts.forEach((d, k) => { const a = this.rest['f1' + Math.min(k + 1, 2) + s], b = this.rest['f1' + Math.min(k + 2, 3) + s], v = b.clone().sub(a).normalize().applyQuaternion(qhnd); this.set('f1' + (k + 1) + s, Q().setFromUnitVectors(v, d.normalize()).multiply(qhnd)); }); // thumb wraps under the bar
    return r;
  }
  leg(s, ankle, pole, yaw, pitch, toe) {
    const F = this.fr[s], S = this.w['thigh' + s] = this.set('thigh' + s, this.q.hips), r = this.ik(S, ankle, F.tlu, F.tlf, pole), u = r.m.clone().sub(S).normalize(), f = r.e.clone().sub(r.m).normalize(), h = V().crossVectors(r.n, r.p.clone().negate()).normalize();
    const qu = this.seg(F.tu, F.th, u, h), qf = this.seg(F.tf, F.th, f, h); this.set('thigh' + s, qu); this.set('thighH' + s, this.q.hips.clone().slerp(qu, 0.5)); this.set('shin' + s, qf); const qft = rot(UP, yaw).multiply(rot(AX, pitch || 0)); this.set('foot' + s, qft); this.w['foot' + s] = r.e.clone(); this.set('toes' + s, qft.clone().multiply(rot(AX, toe || 0))); return r;
  }
  /* put a hand at a wrist point facing a set way (flat on a bench, cupping a dumbbell). open 0..1 straightens the fingers */
  handTo(s, T, hd, dirK, pole, open, wrapThumb) {
    const F = this.fr[s], S = this.w['uarm' + s], r = this.ik(S, T, F.lu, F.lf, pole), u = r.m.clone().sub(S).normalize(), f = r.e.clone().sub(r.m).normalize(), h = V().crossVectors(r.n, r.p.clone().negate()).normalize(); hd = hd.clone().normalize(); dirK = dirK.clone().addScaledVector(hd, -hd.dot(dirK)).normalize();
    const pn = V().crossVectors(hd, dirK).multiplyScalar(Math.sign(V().crossVectors(F.hd, F.k).dot(F.pn))), qu = this.seg(F.u, F.h, u, h), qf = this.seg(F.f, F.h, f, h); this.set('uarm' + s, qu); const qc = this.q['clav' + s], sw = Q().setFromUnitVectors(F.u.clone().applyQuaternion(qc), u).multiply(qc); this.set('uarmH' + s, qc.clone().slerp(sw.slerp(qu, 0.25), 0.68)); this.set('larm' + s, qf);
    const qh = this.frame(hd, dirK, V().crossVectors(hd, dirK)).multiply(this.frame(F.hd, F.k, V().crossVectors(F.hd, F.k)).invert()); this.set('larm2' + s, qf.clone().slerp(qh, 0.4)); this.set('hand' + s, qh); this.w['hand' + s] = r.e.clone(); const ax = V().crossVectors(hd, pn).normalize();
    for (let i = 2; i <= 5; i++) { let a = 0; [0.9, 1.2, 0.7].forEach((v, k) => { a += v * (1 - open) - 0.06 * open; this.set('f' + i + (k + 1) + s, rot(ax, a).multiply(qh)); }); }
    const ts = wrapThumb ? [hd.clone().multiplyScalar(0.55).addScaledVector(dirK, -0.7).addScaledVector(pn, 0.3), hd.clone().multiplyScalar(0.7).addScaledVector(dirK, -0.6).addScaledVector(pn, 0.2), hd.clone().addScaledVector(dirK, -0.2)] : [hd.clone().multiplyScalar(0.7).addScaledVector(dirK, -0.65), hd.clone().multiplyScalar(0.8).addScaledVector(dirK, -0.55), hd.clone().addScaledVector(dirK, -0.4)];
    ts.forEach((d, k) => { const a = this.rest['f1' + Math.min(k + 1, 2) + s], b = this.rest['f1' + Math.min(k + 2, 3) + s], v = b.clone().sub(a).normalize().applyQuaternion(qh); this.set('f1' + (k + 1) + s, Q().setFromUnitVectors(v, d.normalize()).multiply(qh)); }); return r;
  }
  /* where a gripped handle sits in the hand, and which way it runs (index finger to little finger) */
  grip(s) { const F = this.fr[s], q = this.q['hand' + s], ap = (v) => v.clone().applyQuaternion(q); return { p: this.w['hand' + s].clone().addScaledVector(ap(F.hd), F.hl - 0.016).addScaledVector(ap(F.pn), 0.027), k: ap(F.k), n: ap(F.pn), hd: ap(F.hd) }; }
  footQ(s, q, toe) { this.q['foot' + s] = q.clone(); this.set('toes' + s, q.clone().multiply(rot(AX, toe || 0))); } // point a foot any way
  write() { this.order.forEach((n) => { const b = this.N[n]; b.position.copy(this.w[n]); b.quaternion.copy(this.q[n]); }); }
  glow(map, hot) { this.u.uG.value.fill(0); Object.keys(map || {}).forEach((k) => { const i = MUS.indexOf(k); this.u.uG.value[i] = Math.abs(map[k]); this.u.uC.value[i].setHex(map[k] < 0 ? HOT : GREEN); }); }
}
const press = (o) => o.up;

/* ---------- props ---------- */
export function box(w, h, d, m) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.castShadow = b.receiveShadow = true; return b; }
export function pad(w, h, d, m) { const r = 0.045, s = new THREE.Shape(); s.moveTo(-w / 2 + r, -d / 2); s.lineTo(w / 2 - r, -d / 2); s.quadraticCurveTo(w / 2, -d / 2, w / 2, -d / 2 + r); s.lineTo(w / 2, d / 2 - r); s.quadraticCurveTo(w / 2, d / 2, w / 2 - r, d / 2); s.lineTo(-w / 2 + r, d / 2); s.quadraticCurveTo(-w / 2, d / 2, -w / 2, d / 2 - r); s.lineTo(-w / 2, -d / 2 + r); s.quadraticCurveTo(-w / 2, -d / 2, -w / 2 + r, -d / 2);
  const g = new THREE.ExtrudeGeometry(s, { depth: h - 0.02, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.01, bevelSegments: 4 }); g.rotateX(-Math.PI / 2); g.translate(0, -h + 0.01, 0); const b = new THREE.Mesh(g, m); b.castShadow = b.receiveShadow = true; return b; }
export function bench(top, ang) {
  const g = new THREE.Group(), lea = new THREE.MeshStandardMaterial({ color: 0x16181d, roughness: 0.55, transparent: true }), st = new THREE.MeshStandardMaterial({ color: 0x2b2f37, roughness: 0.4, metalness: 0.7, transparent: true }), red = new THREE.MeshStandardMaterial({ color: 0xb3180a, roughness: 0.5, transparent: true });
  g.mats = [lea, st, red]; const back = new THREE.Group(); back.position.set(0, top, 0.16); const p = pad(0.29, 0.075, 0.98, lea); p.position.z = -0.49; back.add(p); const tr = box(0.292, 0.012, 0.98, red); tr.position.set(0, -0.045, -0.49); back.add(tr); back.rotation.x = ang; g.add(back); g.back = back;
  const seat = pad(0.29, 0.075, 0.3, lea); seat.position.set(0, top, 0.32); g.add(seat); const beam = box(0.07, 0.06, 1.24, st); beam.position.set(0, 0.2, -0.12); g.add(beam);
  [[0.42, 0.42], [-0.72, 0.52]].forEach(([z, w]) => { const f = box(w, 0.05, 0.07, st); f.position.set(0, 0.03, z); g.add(f); }); [[0.42, 0.2, 0], [-0.72, 0.2, 0]].forEach(([z, h]) => { const c = box(0.06, h, 0.06, st); c.position.set(0, 0.13, z); g.add(c); }); const c1 = box(0.06, top - 0.24, 0.06, st); c1.position.set(0, 0.2 + (top - 0.24) / 2, 0.22); g.add(c1);
  if (ang < 0.35) { const c2 = box(0.06, Math.max(0.05, top - 0.24 + Math.sin(ang) * 0.6), 0.06, st); c2.position.set(0, 0.2 + (top - 0.24 + Math.sin(ang) * 0.6) / 2, -0.44); g.add(c2); } else { const c2 = box(0.05, 0.62, 0.05, st); c2.position.set(0, 0.42, -0.42); c2.rotation.x = -0.25; g.add(c2); }
  return g;
}
export function proneBench() { // chest-supported bench: fill(a, b) runs the pad from the hips to the chest
  const t = new THREE.Group(), lea = new THREE.MeshStandardMaterial({ color: 0x16181d, roughness: 0.55, transparent: true }), st = new THREE.MeshStandardMaterial({ color: 0x2b2f37, roughness: 0.4, metalness: 0.7, transparent: true }), red = new THREE.MeshStandardMaterial({ color: 0xb3180a, roughness: 0.5, transparent: true });
  t.mats = [lea, st, red];
  t.fill = (P, Q) => {
    t.done = true; const d = Q.clone().sub(P), l = d.length(), a = Math.atan2(d.y, d.z), g = new THREE.Group(); g.position.copy(P); g.rotation.x = -a; const Ln = l + 0.05, m = pad(0.27, 0.07, Ln, lea); m.position.z = Ln / 2 - 0.05; g.add(m);
    const e = box(0.272, 0.011, Ln - 0.01, red); e.position.set(0, -0.043, Ln / 2 - 0.05); g.add(e); const b = box(0.06, 0.045, Ln + 0.12, st); b.position.set(0, -0.092, Ln / 2 - 0.1); g.add(b); t.add(g);
    const zf = P.z + d.z * 0.52, yf = P.y + d.y * 0.52 - 0.12, zr = P.z - 0.02, yr = P.y - 0.13; [[zf, yf], [zr, yr]].forEach(([z, y]) => { const o = box(0.06, y - 0.04, 0.06, st); o.position.set(0, (y - 0.04) / 2 + 0.04, z); t.add(o); });
    const c = box(0.07, 0.055, zf - zr + 0.36, st); c.position.set(0, 0.05, (zf + zr) / 2); t.add(c); [zf + 0.16, zr - 0.16].forEach((z) => { const o = box(0.46, 0.045, 0.065, st); o.position.set(0, 0.025, z); t.add(o); });
  };
  return t;
}
export function footprint(color) { // glowing sole with the three pressure points
  const c = document.createElement('canvas'); c.width = 128; c.height = 256; const x = c.getContext('2d'); const p = new Path2D('M64 10C92 10 106 36 104 74C102 104 92 120 92 152C92 184 98 200 94 222C90 244 76 250 64 250C48 250 36 242 34 220C32 196 40 178 38 150C36 120 24 100 24 70C24 34 40 10 64 10Z');
  x.shadowColor = '#fff'; x.shadowBlur = 14; x.fillStyle = 'rgba(255,255,255,.22)'; x.fill(p); x.lineWidth = 5; x.strokeStyle = '#fff'; x.stroke(p); [[44, 58], [88, 66], [64, 222]].forEach((q) => { const g = x.createRadialGradient(q[0], q[1], 0, q[0], q[1], 24); g.addColorStop(0, '#fff'); g.addColorStop(0.35, 'rgba(255,255,255,.85)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.beginPath(); x.arc(q[0], q[1], 24, 0, 7); x.fill(); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.34), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); m.rotation.x = -Math.PI / 2; const g = new THREE.Group(); g.add(m); g.m = m.material; return g;
}
export function arrow(color, len) { const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.95, depthTest: false }); const s = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, len, 12), m), h = new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.055, 20), m); s.position.y = -len / 2; h.position.y = 0.02; s.renderOrder = h.renderOrder = 8; g.add(s, h); g.m = m; return g; } // points up; tip at 0
const point = (a, d) => a.quaternion.setFromUnitVectors(UP, d.clone().normalize());
export function badge(ok) { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), k = ok ? '#2ee66f' : '#ff3b22'; const g = x.createRadialGradient(64, 64, 10, 64, 64, 62); g.addColorStop(0, ok ? 'rgba(46,230,111,.5)' : 'rgba(255,59,34,.5)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); x.strokeStyle = k; x.lineWidth = 13; x.lineCap = x.lineJoin = 'round'; x.beginPath(); if (ok) { x.moveTo(36, 66); x.lineTo(56, 86); x.lineTo(94, 44); } else { x.moveTo(42, 42); x.lineTo(86, 86); x.moveTo(86, 42); x.lineTo(42, 86); } x.stroke(); const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthTest: false })); s.scale.set(0.17, 0.17, 1); s.renderOrder = 12; return s; }
export function scapula(s) { // a glowing shoulder blade, drawn in the rest pose of the figure's upper back
  const p = [[0.035, 0.605], [0.055, 0.622], [0.12, 0.602], [0.165, 0.588], [0.15, 0.565], [0.125, 0.53], [0.085, 0.455], [0.06, 0.45], [0.042, 0.5], [0.035, 0.56]].map((q) => new THREE.Vector2(q[0] * s, q[1])), sh = new THREE.Shape(p), g = new THREE.ExtrudeGeometry(sh, { depth: 0.006, bevelEnabled: true, bevelSize: 0.005, bevelThickness: 0.004, bevelSegments: 3 });
  const A = g.attributes.position; for (let i = 0; i < A.count; i++) { const x = Math.abs(A.getX(i)); A.setZ(i, A.getZ(i) - 0.092 + Math.max(0, x - 0.05) * 0.42); } g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: GREEN, transparent: true, opacity: 0.85, depthTest: false })); m.renderOrder = 6; const e = new THREE.LineSegments(new THREE.EdgesGeometry(g, 40), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8, depthTest: false })); e.renderOrder = 7; m.add(e); m.e = e; return m;
}

/* ---------- lifts ---------- */
const IN = (a, b) => [a, b];
const LIFT = {
  bench: { kind: 'bench', ang: 0, top: 0.43 }, incline: { kind: 'bench', ang: 0.52, top: 0.43 }, decline: { kind: 'bench', ang: -0.24, top: 0.47 }, floor: { kind: 'bench', ang: 0, top: 0, floor: true }, skull: { kind: 'bench', ang: 0, top: 0.43, skull: true },
  squat: { kind: 'squat', st: 0.21, yaw: 24, dep: 0.40, lean: 34 }, sumo: { kind: 'squat', st: 0.39, yaw: 42, dep: 0.46, lean: 18 }, lunge: { kind: 'lunge' },
  deadlift: { kind: 'hang', hf: 0.175, cl: 0.003, st: 0.13, yaw: 8, p0: 4, p1: 58, b1: 0.24, k: 1 }, rdl: { kind: 'hang', hf: 0.175, cl: 0.003, st: 0.13, yaw: 6, p0: 3, p1: 66, b1: 0.48, k: 0.28 }, rack: { kind: 'hang', hf: 0.175, cl: 0.003, st: 0.13, yaw: 8, p0: 4, p1: 44, b1: 0.5, k: 0.6 }, hex: { kind: 'hang', st: 0.13, yaw: 6, p0: 3, p1: 46, b1: 0.24, k: 1, hex: true },
  chestrow: { kind: 'prone', st: 0.13, yaw: 3 }, plank: { kind: 'plank', st: 0.09, yaw: 0 },
  row: { kind: 'row', st: 0.15, yaw: 8, p: 60 }, pendlay: { kind: 'row', st: 0.15, yaw: 8, p: 74, floor: true }, urow: { kind: 'row', st: 0.15, yaw: 8, p: 52, under: true },
  press: { kind: 'press', st: 0.14, yaw: 8 }, pushpress: { kind: 'press', st: 0.15, yaw: 10, dip: 0.09 }, behind: { kind: 'press', st: 0.14, yaw: 8, behind: true },
  curl: { kind: 'curl', st: 0.13, yaw: 8 }, rcurl: { kind: 'curl', st: 0.13, yaw: 8, over: true }, drag: { kind: 'curl', st: 0.13, yaw: 8, drag: true }, shrug: { kind: 'shrug', st: 0.12, yaw: 6, hex: true }, carry: { kind: 'shrug', st: 0.1, yaw: 4, hex: true, walk: true }
};
const ANK = 0.074;

export function mountBody(host, cfg, onStep) {
  if (DB[cfg.lift]) return mountDb(host, cfg, onStep); // dumbbell lifts and the pull-up
  const L = Object.assign({}, LIFT[cfg.lift]), gx = cfg.x, S = { dead: false, step: 0, t: 0, T: 0, play: true, last: 0, raf: 0, ready: false, user: false };
  let ren; try { ren = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { return null; }
  ren.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); ren.shadowMap.enabled = true; ren.shadowMap.type = THREE.PCFSoftShadowMap; ren.toneMapping = THREE.ACESFilmicToneMapping; ren.toneMappingExposure = 1.12; ren.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;touch-action:none;display:block'; host.appendChild(ren.domElement);
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1, 0.05, 30), pm = new THREE.PMREMGenerator(ren); sc.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; sc.environmentIntensity = 0.5;
  const key = new THREE.DirectionalLight(0xffffff, 2.1); key.position.set(1.4, 3.2, 1.8); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -1.5, right: 1.5, top: 1.8, bottom: -1.3, near: 0.5, far: 7 }); key.shadow.bias = -0.0006; key.shadow.normalBias = 0.012; sc.add(key);
  const l1 = new THREE.PointLight(RED, 9, 7); l1.position.set(-2.1, 1.5, -1.3); sc.add(l1); const l2 = new THREE.PointLight(0x2f8fff, 12, 7); l2.position.set(2.1, 1.5, -1.3); sc.add(l2);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), new THREE.ShadowMaterial({ opacity: 0.5 })); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; sc.add(fl);
  const grid = new THREE.GridHelper(6, 24, 0x2b4a70, 0x18222f); grid.material.transparent = true; grid.material.opacity = 0.5; grid.position.y = 0.001; sc.add(grid);
  const ctl = new OrbitControls(cam, ren.domElement); ctl.enablePan = false; ctl.enableDamping = true; ctl.minDistance = 0.9; ctl.maxDistance = 6.5; ctl.addEventListener('start', () => { S.user = true; });
  const kind = cfg.bar === 'hex' ? 'hex' : cfg.bar, bar = buildBar(kind); sc.add(bar); const plates = []; bar.traverse((o) => { if (o.name === 'plate') plates.push(o); }); const bn = L.kind === 'prone' ? proneBench() : L.kind === 'bench' && !L.floor ? bench(L.top, L.ang) : null; if (bn) sc.add(bn);
  // overlays
  const ov = new THREE.Group(); sc.add(ov); const foot = [footprint(GREEN), footprint(GREEN)], dn = [arrow(GREEN, 0.16), arrow(GREEN, 0.16)], blade = [scapula(1), scapula(-1)], bA = [arrow(GREEN, 0.1), arrow(GREEN, 0.1), arrow(GREEN, 0.1), arrow(GREEN, 0.1)], ok = badge(true), no = badge(false);
  ov.add(...foot, ...dn, ...blade, ...bA, ok, no); const beads = Array.from({ length: 17 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.0135, 16, 12), new THREE.MeshBasicMaterial({ color: GREEN, transparent: true, depthTest: false })); m.renderOrder = 6; ov.add(m); return m; });
  const path = Array.from({ length: 26 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.008, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthTest: false })); m.renderOrder = 5; ov.add(m); return m; });
  const plumb = glowTube(V(0, 0, 0), V(0, 1, 0), 0.004, GREEN); ov.add(plumb); const line2 = glowTube(V(0, 0, 0), V(0, 1, 0), 0.004, GREEN); ov.add(line2); const arcM = new THREE.MeshBasicMaterial({ color: GREEN, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthTest: false }), arc = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.BufferGeometry(), arcM); m.renderOrder = 6; ov.add(m); return m; });
  const tags = {}; const tag = (txt, col, pos, size) => { const k = txt + col; if (!tags[k]) { tags[k] = textSprite(txt, col, size || 0.075); ov.add(tags[k]); } const t = tags[k]; t.visible = true; t.position.copy(pos); return t; };
  let F = null;
  function size() { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); } const ro = new ResizeObserver(size); ro.observe(host); size();
  loadBody().then((d) => { if (S.dead) return; F = new Figure(d); sc.add(F.mesh, F.pre); S.ready = true; host.setAttribute('data-ready', '1'); }).catch((e) => { console.error(e); host.setAttribute('data-failed', '1'); });

  /* ---- poses. r = 0 at the top of the rep, 1 at the bottom. m = modifiers for the lesson being shown ---- */
  const kx = (s) => cfg.bar === 'hex' ? V(0, 0, -1) : V(1, 0, 0).multiplyScalar((s === '.L' ? 1 : -1) * (cfg.grip === 'under' ? -1 : 1)); // index to little finger (thumbs forward on a hex bar)
  const side = (f) => { f('.L', 1); f('.R', -1); };
  let barP = V(0, 1, 0);
  function poseBench(r, m) {
    const lie = -Math.PI / 2, arch = m.arch, ext = lerp(2, L.floor ? 16 : 44, arch) * D2R, up = L.floor ? 0.0 : L.top, g = 0.004;
    const solve = (a) => { const o = { rot: rot(AX, lie + a), pos: V(0, 0, 0.17), bend: [0.2, 0.22, 0.24, 0.2, 0.14].map((k) => -ext * k), blades: m.blades, reach: m.reach, neck: 0.12 + ext * 0.55, head: 0.16 }; F.torso(o); const h1 = Math.min(F.at('hips', V(0.085, 0.055, -0.076)).y, F.at('hips', V(0.085, 0.09, -0.072)).y, F.at('hips', V(0.085, 0.02, -0.07)).y), h2 = Math.min(F.at('spine01', V(0.07, 0.54, -0.094)).y, F.at('spine01', V(0.07, 0.60, -0.082)).y, F.at('spine01', V(0.07, 0.49, -0.088)).y); return { o, h1, h2 }; };
    let lo = -0.4, hi = 1.0, s; for (let i = 0; i < 18; i++) { const a = (lo + hi) / 2; s = solve(a); if (s.h2 - s.h1 > 0) hi = a; else lo = a; } // tip the hips until hips and upper back both rest on the pad
    s.o.pos.y = up + g - s.h1 + (m.lift || 0) * 0.13; if (m.lift) { s.o.rot = rot(AX, lie + (lo + hi) / 2 + m.lift * -0.3); s.o.bend = s.o.bend.map((b) => b - m.lift * 0.05); F.torso(s.o); s.o.pos.y += up + g - Math.min(F.at('spine01', V(0.07, 0.60, -0.082)).y, F.at('spine01', V(0.07, 0.54, -0.094)).y); }
    if (L.ang) { const piv = V(0, up, 0.16), qa = rot(AX, L.ang), p = s.o.pos.clone().sub(piv); p.z = -0.02; s.o.pos = p.applyQuaternion(qa).add(piv); s.o.rot = qa.multiply(s.o.rot); } F.torso(s.o);
    const sh = F.w['uarm.L'].clone().add(F.w['uarm.R']).multiplyScalar(0.5), chest = F.at('spine01', V(0, 0.47, 0.135)), nrm = V(0, 1, 0);
    let top = V(0, sh.y + 0.565, sh.z + 0.0), bot = V(0, chest.y + 0.02, chest.z); if (L.floor) bot = V(0, Math.max(chest.y + 0.09, 0.36), chest.z - 0.03);
    if (L.skull) { top = V(0, sh.y + 0.56, sh.z - 0.02); bot = V(0, sh.y + 0.17, sh.z - 0.34); }
    barP.copy(top).lerp(bot, r); if (!L.skull) barP.z = lerp(top.z, bot.z, Math.pow(r, 0.85));
    const fl = lerp(52, 88, m.flare || 0) * D2R; side((k, sg) => { const pole = L.skull ? V(sg * 0.05, 1, 0.55) : V(sg * Math.sin(fl) * 1.0, -0.55, Math.cos(fl) * 1.0); F.arm(k, V(sg * (kind === 'ez' ? 0.155 : gx), barP.y, barP.z), kx(k), pole, { up: true }); });
    const p = m.feet, hz = F.w.hips.z; side((k, sg) => { let a = V(sg * 0.31, ANK, hz + (L.floor ? 0.42 : 0.35)), yaw = sg * 16 * D2R, pit = 0; const pl = V(sg * 0.32, 1, 0.55); if (L.ang < 0) a = V(sg * 0.12, L.top - 0.3, hz + 0.63); const off = V(sg * 0.2, 0.36, hz + 0.62); a = a.clone().lerp(off, 1 - p); pit = (1 - p) * -0.5 + (L.ang < 0 ? 0.2 : 0); const r2 = F.leg(k, a, pl, yaw * p, pit); });
  }
  const mid = 0.055; // middle of the foot, in front of the ankle
  function legs(m, st, yaw, z0, knee) { side((k, sg) => { const y = yaw * D2R, sx = lerp(0.05, st, m.feet == null ? 1 : m.feet), w = lerp(0, y, m.feet == null ? 1 : m.feet), kn = (knee || 0); F.leg(k, V(sg * sx, ANK, z0 - mid), V(sg * (Math.sin(w) - kn * 0.72), 0.0, Math.cos(w)), sg * w); }); }
  function stand(hy, hz, pitch, m, more) { const rd = m.round || 0; F.torso(Object.assign({ rot: rot(AX, pitch - rd * 0.35), pos: V(0, hy, hz), bend: [0, 0, 0, 0, 0].map((_, i) => rd * [0.2, 0.24, 0.26, 0.24, 0.16][i] - (m.over || 0) * [0.16, 0.14, 0.1, 0.03, 0][i] + (m.brace || 0) * 0), blades: m.blades || 0, reach: m.reach || 0, shrug: m.shrug || 0, neck: -pitch * 0.32 + rd * 0.2, head: -pitch * 0.2 }, more || {})); }
  const LEG = () => F.fr['.L'].tlu + F.fr['.L'].tlf;
  function poseSquat(r, m) {
    const top = ANK + Math.sqrt(Math.pow(LEG() * 0.996, 2) - Math.pow(L.st - 0.11, 2)), hy = lerp(top, L.dep, r), pit = lerp(4, L.lean, r) * D2R; let hz = 0; const ez = () => { stand(hy, hz, pit, { ...m, blades: 0.75 }); return F.at('spine01', V(0, 0.635, -0.115)); }; let b = ez(); hz -= b.z; b = ez(); barP.copy(b);
    side((k, sg) => F.arm(k, V(sg * gx, barP.y, barP.z), kx(k), V(sg * 0.35, -1, -0.45), { up: true, ext: 0.3 })); legs(m, L.st, L.yaw, 0, (m.cave || 0) * r);
  }
  function poseLunge(r, m) {
    const w = m.feet == null ? 1 : m.feet, st = lerp(0.02, 0.1, w), hy = lerp(ANK + LEG() * 0.93, 0.47, r), hz = -0.03; stand(hy, hz, 3 * D2R, { ...m, blades: 0.75 }); barP.copy(F.at('spine01', V(0, 0.635, -0.115))); side((k, sg) => F.arm(k, V(sg * gx, barP.y, barP.z), kx(k), V(sg * 0.35, -1, -0.45), { up: true, ext: 0.3 }));
    F.leg('.L', V(st, ANK, 0.38 - 0.0), V(0.02 - (m.cave || 0) * r * 0.8, 0.1, 1), 2 * D2R); const h = 0.075; F.leg('.R', V(-st, ANK + h, -0.42), V(-0.02, -0.4, 1), 0, 0.72, -0.72);
  }
  function hangSolve(pit, bx, by, bz, m, el) { // put the shoulders over the bar with straight arms, then the hips follow
    stand(0, 0, pit, m); const s = F.w['uarm.L'].clone(), F0 = F.fr['.L'], reach = (F0.lu + F0.lf) * 0.994 + F0.hl - 0.016 - (el || 0), dx = Math.abs(s.x - bx), dz = L.hex || m.straight ? 0 : 0.045 * Math.min(1, pit), v = Math.sqrt(Math.max(0.01, reach * reach - dx * dx - dz * dz)); return V(0, by + v - s.y, bz + dz - s.z);
  }
  function legFront(y, R) { // how far forward the front of the leg reaches at height y
    const H = F.w.hips, T = F.w['thigh.L'], K = F.w['shin.L'], A = F.w['foot.L']; let z;
    if (y > K.y) { const t = clamp((y - K.y) / Math.max(0.05, T.y - K.y), 0, 1), c = T.clone().sub(K).normalize().y; z = lerp(K.z, T.z, t) + 0.02 * ease(t * 5) + lerp(0.047, 0.158, t * t * 0.45 + t * 0.55) / Math.max(0.55, c); }
    else { const t = clamp((y - A.y) / Math.max(0.05, K.y - A.y), 0, 1), c = K.clone().sub(A).normalize().y; z = lerp(A.z, K.z, t) + lerp(0.022, 0.05, t) / Math.max(0.7, c); }
    if (y > H.y - 0.12) z = Math.max(z, H.z + R); return z;
  }
  function poseHang(r, m) {
    let pit = lerp(L.p0, L.p1, r) * D2R; const hx = kind === 'hex', bx = hx ? 0.31 : gx, topY = ANK + LEG() * 0.997, F0 = F.fr['.L'], L0 = (F0.lu + F0.lf) * 0.994 + F0.hl - 0.016;
    if (hx) { stand(topY, 0, L.p0 * D2R, m); const by = lerp(F.w['uarm.L'].y - L0 + 0.02, L.b1, r), hp = hangSolve(pit, bx, by, 0, m); hp.y = Math.min(hp.y, topY - 0.001); stand(hp.y, hp.z, pit, m); barP.set(0, by, 0); legs(m, L.st, L.yaw, 0, 0); }
    else { // the bar stays in front of the legs and slides up them
      const bz = 0.062; stand(topY, -0.05, L.p0 * D2R, m); const s0 = F.w['uarm.L'].clone(), dx = Math.abs(s0.x - bx), by = lerp(s0.y - Math.sqrt(L0 * L0 - dx * dx - Math.pow(s0.z - bz, 2)) + 0.012, L.b1, r); let sh;
      const put = (hz) => { const dz = hz + sh.z - bz, hy = Math.min(topY - 0.001, by + Math.sqrt(Math.max(0.01, L0 * L0 - Math.pow(sh.x - bx, 2) - dz * dz)) - sh.y); stand(hy, hz, pit, m); legs(m, L.st, L.yaw, 0, 0); return legFront(by, L.hf); };
      const tz = lerp(-0.09, 0.075, ease(r * 1.9));
      for (let j = 0; j < 6; j++) { stand(0, 0, pit, m); sh = F.w['uarm.L'].clone(); let lo = -0.6, hi = 0.05; for (let i = 0; i < 11; i++) { const c = (lo + hi) / 2; if (put(c) > bz - 0.017 - L.cl) hi = c; else lo = c; } put(lo); const er = tz - F.w['uarm.L'].z; if (Math.abs(er) < 0.004) break; pit = clamp(pit + er * 1.5, 0.03, 1.3); }
      barP.set(0, by, bz);
    }
    side((k, sg) => F.arm(k, V(sg * bx, barP.y, barP.z), kx(k), V(sg * 0.5, 0, -1), { ext: 0 }));
  }
  function poseProne(r, m) {
    const hz = -0.3; stand(0.6, hz, 57 * D2R - (m.peel || 0) * 0.42, { ...m, blades: (1 - r) * 0.9, reach: r * 0.35 }); if (!bn.done) bn.fill(F.at('hips', V(0, 0.03, 0.125)), F.at('spine01', V(0, 0.4, 0.135)));
    const sh = F.w['uarm.L'].clone(), f = F.fr['.L'], top = F.at('spine01', V(0, 0.475, 0.175)), L0 = (f.lu + f.lf) * 0.985 + f.hl - 0.02, bot = V(0, sh.y - Math.sqrt(L0 * L0 - Math.pow(sh.x - gx, 2) - 0.0009), sh.z + 0.03);
    if (!bn.top) { bn.top = top.clone(); bn.bot = bot.clone(); } barP.copy(m.peel ? top : bn.top).lerp(m.peel ? bot : bn.bot, r);
    side((k, sg) => F.arm(k, V(sg * gx, barP.y, barP.z), kx(k), V(sg * 0.75, 0.6, -1), { ext: 0 })); side((k, sg) => F.leg(k, V(sg * 0.13, ANK + 0.075, hz - 0.755), V(sg * 0.04, -0.5, 1), sg * 3 * D2R, 0.72, -0.72));
  }
  let PK = null;
  function posePlank(r, m) {
    bar.visible = false; const f = F.fr['.L'], ey = 0.047, sz = 0.52, ay = 0.142, sag = m.sag || 0, ll = LEG();
    const run = (a, shz, sp) => { const o = { rot: rot(AX, a), pos: V(0, 0, 0), bend: sp, neck: -0.05 - sag * 0.1, head: 0.02, blades: 0, reach: 0.35 }; F.torso(o); const sh = F.w['uarm.L'].clone(), dz = shz - sz; o.pos = V(0, ey + Math.sqrt(f.lu * f.lu - dz * dz) * 0.998 - sh.y, shz - sh.z); F.torso(o); return F.rest['thigh.L'].clone().sub(F.rest.hips).applyQuaternion(F.q.hips).add(F.w.hips); }, flat = [0.03, 0.03, 0.02, 0, 0];
    if (!PK) { let a = 1.44; for (let i = 0; i < 12; i++) { const h = run(a, sz, flat), s = F.w['uarm.L'], z = h.z - Math.sqrt(ll * ll * 0.996 - Math.pow(h.y - ay, 2)), want = lerp(ay, s.y, (h.z - z) / (s.z - z)) + 0.012; a += (want - h.y) * 1.6; PK = { a, fz: z }; } }
    const kd = 1 - r; run(PK.a + 0.02 * kd - sag * 0.2, sz, flat.map((v, i) => v - sag * [0.09, 0.09, 0.07, 0.04, 0.02][i]));
    side((k, sg) => F.leg(k, V(sg * 0.085, ay + 0.012 * kd, PK.fz + 0.115 * kd), V(sg * 0.02, -1, 0.05), 0, 1.12 + 0.14 * kd, -1.12 - 0.14 * kd)); barP.set(0, 0.06, sz + 0.3);
    side((k, sg) => F.arm(k, V(sg * 0.1, ey + 0.022, sz + f.lf + f.hl - 0.03), V(0, -1, 0), V(sg * 0.22, -1, -0.45), { ext: 0, l: V(0, 0, 1) }));
  }
  const pline = () => new THREE.CatmullRomCurve3([F.w['foot.L'].clone().setX(0).add(V(0, 0.03, 0)), F.w['shin.L'].clone().setX(0), F.w['thigh.L'].clone().setX(0), F.w.spine03.clone(), F.w.neck.clone(), F.w.head.clone().add(V(0, 0.02, 0.05))]);
  function poseRow(r, m) { // r: 0 = pulled in, 1 = arms straight
    const pit = L.p * D2R, by1 = L.floor ? 0.235 : 0.45, hp = hangSolve(pit, gx, by1, 0.03, { ...m, reach: 0.35, straight: 1 }); hp.y = Math.min(hp.y, ANK + LEG() * 0.93); stand(hp.y, hp.z, pit, { ...m, blades: (1 - r) * 0.9, reach: r * 0.35 }); const ch = F.at(cfg.grip === 'under' ? 'spine03' : 'spine02', cfg.grip === 'under' ? V(0, 0.30, 0.15) : V(0, 0.40, 0.15)); const lo = V(0, F.w['uarm.L'].y - (F.fr['.L'].lu + F.fr['.L'].lf) * 0.985 - F.fr['.L'].hl + 0.03, 0.03); barP.set(0, lerp(ch.y - 0.02, lo.y, r), lerp(ch.z, lo.z, r)); legs(m, L.st, L.yaw, 0, 0); if (barP.y < F.w.hips.y + 0.05) barP.z = Math.max(barP.z, legFront(barP.y, 0) + 0.02);
    side((k, sg) => F.arm(k, V(sg * gx, barP.y, barP.z), kx(k), V(sg * (cfg.grip === 'under' ? 0.3 : 0.75), 0.5, -1), { ext: 0 })); legs(m, L.st, L.yaw, 0, 0);
  }
  function posePress(r, m) {
    const dip = L.dip && m.dip ? m.dip * L.dip : 0, hy = ANK + LEG() * 0.997 - dip; stand(hy, 0.0, -(m.over || 0) * 0.16, { ...m, blades: L.behind ? 0.7 : 0.25 }); const sh = F.w['uarm.L'], top = V(0, sh.y + 0.575, L.behind ? -0.02 : 0.0), bot = L.behind ? V(0, sh.y + 0.13, -0.1) : V(0, sh.y + 0.045, sh.z + 0.155); barP.copy(top).lerp(bot, r); if (!L.behind) barP.z += Math.sin(r * Math.PI) * 0.045; barP.z -= (m.over || 0) * -0.05 * (1 - r);
    side((k, sg) => F.arm(k, V(sg * gx, barP.y, barP.z), kx(k), L.behind ? V(sg * 1, -0.6, -0.1) : V(sg * 0.55, -1, 0.55), { up: true })); legs(m, L.st, L.yaw, 0.02, 0);
  }
  function poseCurl(r, m) { // r: 0 = curled up, 1 = arms straight
    stand(ANK + LEG() * 0.997, 0, -(m.over || 0) * 0.14, { ...m, blades: 0.35 }); const sh = F.w['uarm.L'].clone(), F0 = F.fr['.L'], a = lerp(L.drag ? 128 : 132, 6, r) * D2R, back = L.drag ? 0.5 * Math.sin((1 - r) * 1.4) : 0.04 + (m.over || 0) * -0.35 * (1 - r), ed = V(0, -Math.cos(back), -Math.sin(back)), fd = V(0, -Math.cos(a - back), Math.sin(a - back)); barP.copy(sh).addScaledVector(ed, F0.lu * 0.985).addScaledVector(fd, F0.lf + F0.hl - 0.016); barP.x = 0;
    barP.z += 0.02; if (barP.y < 1.12) barP.z = Math.max(barP.z, 0.158 - ease((barP.y - 0.95) / 0.17) * 0.03); side((k, sg) => F.arm(k, V(sg * (kind === 'ez' ? 0.155 : gx), barP.y, barP.z), kx(k), V(sg * 0.25, -0.25, -1), { ext: 0 })); legs(m, L.st, L.yaw, 0.02, 0);
  }
  function poseShrug(r, m) {
    const w = L.walk ? S.T * 2.6 : 0, hy = ANK + LEG() * (L.walk ? 0.975 : 0.997); stand(hy, 0, 2 * D2R + (m.over || 0) * -0.1, { ...m, shrug: L.walk ? 0 : 1 - r, blades: 0.3 }); const F0 = F.fr['.L'], s = F.w['uarm.L']; barP.set(0, s.y - Math.sqrt(Math.pow((F0.lu + F0.lf) * 0.99 + F0.hl - 0.016, 2) - Math.pow(0.31 - s.x, 2)), 0.0);
    side((k, sg) => F.arm(k, V(sg * 0.31, barP.y, barP.z), kx(k), V(sg * 0.4, 0, -1), { ext: 0 })); if (!L.walk || m.still) legs(m, L.st, L.yaw, 0.02, 0); else side((k, sg) => { const p = w + (sg > 0 ? 0 : Math.PI), z = Math.sin(p) * 0.2, up = Math.max(0, Math.cos(p)) * 0.07; F.leg(k, V(sg * L.st, ANK + up, z), V(sg * 0.05, 0, 1), sg * 0.06, up * 3); });
  }
  const POSE = { plank: posePlank, prone: poseProne, bench: poseBench, squat: poseSquat, lunge: poseLunge, hang: poseHang, row: poseRow, press: posePress, curl: poseCurl, shrug: poseShrug }[L.kind];
  const HOT_M = { plank: { abs: -1, glutes: -0.8, quads: -0.5 }, prone: { blades: -1, lats: -0.9, delts: -0.5, biceps: -0.6 }, bench: L.skull ? { triceps: -1 } : { pecs: -1, delts: -0.75, triceps: -0.85 }, squat: { quads: -1, glutes: -1, lowback: -0.5 }, lunge: { quads: -1, glutes: -0.95 }, hang: cfg.lift === 'rdl' ? { hams: -1, glutes: -0.95, lowback: -0.6 } : { glutes: -1, hams: -0.9, lowback: -0.8, quads: -0.6, lats: -0.5 }, row: { lats: -1, blades: -1, biceps: -0.6 }, press: { delts: -1, triceps: -0.85, traps: -0.5 }, curl: cfg.lift === 'rcurl' ? { forearms: -1, biceps: -0.6 } : { biceps: -1, forearms: -0.5 }, shrug: L.walk ? { forearms: -1, traps: -0.8, abs: -0.7, calves: -0.6 } : { traps: -1, forearms: -0.6 } }[L.kind];
  // the lessons for each kind of lift
  const isB = L.kind === 'bench', low = isB && !L.floor && !L.ang;
  const STEPS = cfg.steps || (isB ? (L.ang < 0 || L.skull ? ['feet', 'blades', 'rep', 'avoid'] : ['feet', 'blades', 'arch', 'elbows', 'rep', 'avoid']) : L.kind === 'squat' ? ['feet', 'brace', 'knees', 'rep', 'avoid'] : L.kind === 'lunge' ? ['feet', 'brace', 'rep', 'avoid'] : L.kind === 'hang' ? ['feet', 'spine', 'lats', 'rep', 'avoid'] : L.kind === 'plank' ? ['pelbow', 'plegs', 'pbrace', 'phold', 'avoid'] : L.kind === 'prone' ? ['feet', 'blades', 'rep', 'avoid'] : L.kind === 'row' ? ['feet', 'spine', 'blades', 'rep', 'avoid'] : L.kind === 'curl' ? ['feet', 'glutes', 'rep', 'avoid'] : L.kind === 'shrug' ? ['feet', 'glutes', 'rep', 'avoid'] : ['feet', 'glutes', 'rep', 'avoid']);
  const DUR = { pelbow: 5.4, plegs: 6, pbrace: 5.4, phold: 13.6, feet: 5.6, blades: 5.8, arch: 6.4, elbows: 6.2, rep: 8, avoid: 5.6, brace: 5, knees: 6, spine: 6, lats: 5.4, glutes: 5.4 }, CYC = L.kind === 'shrug' ? 2.6 : 3.6;
  const wave = (t, c) => { const p = (t % c) / c; return p < 0.46 ? ease(p / 0.46) : p < 0.54 ? 1 : 1 - ease((p - 0.54) / 0.4); };
  const hold = (t) => { const p = t % 4; return p < 1.4 ? ease(p / 1.4) : p < 2.5 ? 1 : 1 - ease((p - 2.5) / 1.1); }; // paused reps
  const C = (p, t) => [p, t];
  function camFor(s) {
    if (L.kind === 'plank') return { pelbow: C(V(2.35, 0.85, 1.55), V(0, 0.27, 0.42)), plegs: C(V(2.6, 0.95, -1.55), V(0, 0.26, -0.35)), pbrace: C(V(2.7, 1.15, 1.25), V(0, 0.28, -0.05)), phold: C(V(3.75, 0.8, 0.35), V(0, 0.3, -0.13)), avoid: C(V(3.75, 0.7, 0.35), V(0, 0.28, -0.13)) }[s];
    if (L.kind === 'prone') return { feet: C(V(1.9, 1.0, -2.5), V(0, 0.35, -0.55)), blades: C(V(0.95, 2.35, -1.75), V(0, 0.72, 0)), rep: C(V(2.75, 1.0, 1.35), V(0, 0.58, -0.1)), avoid: C(V(3.2, 1.0, 0.35), V(0, 0.62, -0.12)) }[s];
    if (isB) { const cz = -0.12, cy = (L.floor ? 0.22 : 0.56) + Math.max(0, Math.sin(L.ang)) * 0.22; return { feet: C(V(1.5, 1.05, 2.0), V(0, 0.28, 0.42)), blades: C(V(0.22, -1.8, -0.75), V(0, cy - 0.04, -0.2)), arch: C(V(2.45, cy + 0.12, -0.02), V(0, cy + 0.02, -0.02)), elbows: C(V(0.001, 2.9, -0.55), V(0, cy, -0.3)), rep: C(V(1.75, 1.35, -2.0), V(0, cy + 0.08, cz)), avoid: C(V(2.45, cy + 0.2, 0.35), V(0, cy, 0.05)) }[s]; }
    const a = { feet: C(V(1.0, 1.15, 1.95), V(0, 0.32, 0.05)), brace: C(V(1.5, 1.35, 2.4), V(0, 1.0, 0)), knees: C(V(0.5, 0.95, 3.0), V(0, 0.68, 0)), rep: C(V(1.95, 1.45, 2.7), V(0, 0.92, 0.02)), avoid: L.kind === 'squat' || L.kind === 'lunge' ? C(V(0.35, 0.95, 3.1), V(0, 0.7, 0)) : C(V(3.3, 1.1, 0.7), V(0, 0.9, 0.02)), spine: C(V(3.0, 1.05, 0.55), V(0, 0.78, 0)), lats: C(V(1.7, 1.15, -2.1), V(0, 0.8, 0)), blades: C(V(1.0, 2.1, -1.95), V(0, 0.9, 0.05)), glutes: C(V(2.9, 1.15, -0.95), V(0, 0.98, 0)) }[s];
    if (L.kind === 'press' && s === 'rep') a[1].y = 1.12; return a;
  }
  const hide = () => { ov.children.forEach((c) => { c.visible = false; }); }, line = (g, a, b, col, op) => { g.visible = true; const d = b.clone().sub(a); g.position.copy(a); g.quaternion.setFromUnitVectors(UP, d.clone().normalize()); g.scale.set(1, d.length(), 1); paint(g, col, op == null ? 1 : op); };
  const spine = () => { const p = ['hips', 'spine05', 'spine04', 'spine03', 'spine02', 'spine01', 'neck', 'head'].map((n) => F.w[n].clone().add(V(0, 0, -0.03).applyQuaternion(F.q[n]))); return new THREE.CatmullRomCurve3(p); };
  function fan(m, o, a, b, R) { const n = 22, p = [], u = a.clone().normalize(), w = b.clone().normalize(), an = u.angleTo(w), ax = V().crossVectors(u, w).normalize(); for (let i = 0; i < n; i++) { const v1 = u.clone().applyAxisAngle(ax, an * i / n), v2 = u.clone().applyAxisAngle(ax, an * (i + 1) / n); [o, o.clone().addScaledVector(v1, R), o.clone().addScaledVector(v2, R)].forEach((q) => p.push(q.x, q.y, q.z)); } m.geometry.dispose(); m.geometry = new THREE.BufferGeometry(); m.geometry.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); m.visible = true; }
  let xr = 0, gA = {};
  function apply(dt) {
    if (!F) return; const id = STEPS[S.step], t = S.t, pu = 0.5 + 0.5 * Math.sin(S.T * 4.2); hide(); let m = { arch: 1, blades: 1, feet: 1, reach: 0 }, r = isB ? 0 : L.kind === 'prone' || L.kind === 'hang' || L.kind === 'row' ? 1 : L.kind === 'curl' || L.kind === 'shrug' ? 1 : L.kind === 'press' ? 1 : 0, xray = 0, G = {}, bad = false, good = false, bPos = null, gh = 0;
    if (isB && (L.ang < 0 || L.skull)) m.arch = 0.45; if (id === 'feet') {
      m.feet = ease((t - 0.7) / 1.5); if (isB) { m.arch = 0.35; m.blades = 0.4; } else if (L.kind === 'hang') r = 0.0; G = { feet: 0.55 + 0.45 * pu, calves: isB ? 0.5 : 0, quads: isB ? 0.35 : 0 }; good = t > 2.5; const show = ease((t - 1.2) / 0.8);
      S.after = L.kind === 'prone' ? () => { const a = F.w['foot.L'], b = F.w['foot.R']; [a, b].forEach((p, i) => { const q = dn[i]; q.visible = t > 1.4; q.position.set(p.x + (i ? -0.13 : 0.13), 0.03 + 0.035 * pu, p.z + 0.1); point(q, V(0, -1, 0)); }); if (t > 2.3) { line(plumb, V(b.x, 0.012, a.z + 0.2), V(a.x, 0.012, a.z + 0.2), BLUE, 0.9); tag('TOES DUG IN', '#2ee66f', V(0, 0.06, a.z - 0.2), 0.08); } bPos = a.clone().add(V(0.25, 0.3, 0)); }
      : () => { ['.L', '.R'].forEach((k, i) => { const p = F.w['foot' + k], f = foot[i], sg = i ? -1 : 1; if (L.ang < 0) return; const yaw = isB ? sg * 16 * D2R * m.feet : L.kind === 'lunge' ? 0 : sg * L.yaw * D2R * m.feet; f.visible = true; const q = V(0, 0, 0.052).applyAxisAngle(UP, yaw); f.position.set(p.x + q.x, 0.004, p.z + q.z); if (L.kind === 'lunge' && i) f.position.z += 0.05; f.rotation.set(0, yaw + Math.PI, 0); f.children[0].scale.x = -sg; f.m.opacity = show * (0.75 + 0.25 * pu); const a = dn[i]; a.visible = t > 2.4; a.position.set(p.x + sg * 0.15, 0.03 + 0.035 * pu, p.z + 0.05); point(a, V(0, -1, 0)); });
        if (t > 2.3) { if (isB) { tag(L.ang < 0 ? 'LOCK YOUR LEGS IN' : 'WHOLE FOOT FLAT', '#2ee66f', V(0, L.ang < 0 ? 0.12 : 0.13, F.w['foot.L'].z + (L.ang < 0 ? 0 : 0.32)), 0.072); } else if (L.kind !== 'lunge') { const w = F.w['foot.L'].x; line(plumb, V(-w, 0.012, 0.24), V(w, 0.012, 0.24), BLUE, 0.9); tag(cfg.stance || 'HIP WIDTH', '#3fa9ff', V(0, 0.05, 0.38), 0.075); } else { [0.1, -0.1].forEach((x, i) => line(i ? line2 : plumb, V(x, 0.012, -0.62), V(x, 0.012, 0.66), BLUE, 0.8)); tag('TWO RAILS', '#3fa9ff', V(0, 0.05, 0.72), 0.075); } } bPos = F.w['shin.L'].clone().add(V(0.2, 0.18, 0)); };
    }
    if (id === 'blades') {
      const k = ease((t - 1.1) / 1.5), b = t < 4.4 ? k : 1; m.blades = b; m.reach = 1 - b; xray = 1; gh = 1; G = { blades: 0.5 * b }; good = t > 2.9; if (L.kind === 'row' || L.kind === 'prone') { r = 1 - k; } if (isB) m.arch = 0.4 + 0.6 * b;
      S.after = () => { const q = F.q.spine01; [0, 1].forEach((i) => { const sg = i ? -1 : 1, bl = blade[i]; bl.visible = true; bl.quaternion.copy(q).multiply(rot(AZ, sg * (0.2 * (1 - b) - 0.05 * b))); const off = V(sg * lerp(0.045, -0.012, b), lerp(0.03, -0.028, b), lerp(0.012, -0.004, b)); bl.position.copy(F.w.spine01).add(off.sub(F.rest.spine01).applyQuaternion(q)); bl.material.opacity = 0.62 + 0.3 * pu; bl.material.color.setHex(b > 0.6 ? GREEN : 0xffb020);
        const a = bA[i], a2 = bA[i + 2]; a.visible = a2.visible = t > 0.8; const at = (x, y) => F.w.spine01.clone().add(V(sg * x, y, -0.13).sub(F.rest.spine01).applyQuaternion(q)); const pl = 0.02 * pu; a.position.copy(at(0.215 - pl, 0.53)); point(a, V(-sg, 0, 0).applyQuaternion(q)); a2.position.copy(at(0.095, 0.415 - pl)); point(a2, V(0, -1, 0).applyQuaternion(q)); }); bPos = F.w.spine01.clone().add(V(0.42, 0.1, -0.05)); if (t > 1.0) tag('BACK AND DOWN', '#2ee66f', isB ? F.at('spine03', V(0, 0.25, -0.2)) : F.at('spine01', V(0, 0.72, -0.2)).add(V(0, 0.12, 0)), 0.07); };
    }
    if (id === 'arch') { const k = ease((t - 1.2) / 1.8); m.arch = k; m.blades = 1; xray = 0.75; gh = 0.45; G = { glutes: 0.8 * k, blades: 0.8 * k }; good = t > 3.3; S.after = () => { const c = spine(); beads.forEach((b, i) => { b.visible = true; b.position.copy(c.getPoint(i / (beads.length - 1) * 0.9)); b.scale.setScalar(1 + 0.25 * pu); b.material.color.setHex(k > 0.5 ? GREEN : 0xffb020); }); const lb = F.at('spine04', V(0, 0.27, -0.05)); if (t > 2) { tag('SMALL GAP HERE', '#2ee66f', V(0.0, lb.y - (L.floor ? -0.42 : 0.25), lb.z + 0.02), 0.078); const a = bA[0]; a.visible = true; a.position.set(0, lb.y - 0.012 - 0.02 * pu, lb.z); point(a, V(0, 1, 0)); } if (t > 3) { const h = F.at('hips', V(0, 0.06, -0.08)); dn[0].visible = true; dn[0].position.set(0, h.y + 0.34 - 0.03 * pu, h.z + 0.02); point(dn[0], V(0, -1, 0)); tag('HIPS STAY DOWN', '#3fa9ff', V(0, h.y + 0.6, h.z + 0.1), 0.078); } bPos = F.at('spine01', V(0, 0.62, 0.3)); }; }
    if (id === 'elbows') { r = 0.93; const w = ease((t - 0.8) / 0.7) * (1 - ease((t - 2.5) / 0.8)); m.flare = w; bad = w > 0.45; good = !bad && t > 3.2; G = bad ? { delts: -1 } : { pecs: 0.4, triceps: 0.6 }; S.after = () => { arcM.color.setHex(bad ? RED : GREEN); ['.L', '.R'].forEach((k, i) => { const s = F.w['uarm' + k].clone(), e = F.w['larm' + k].clone().sub(s); e.y = 0; s.y += 0.1; fan(arc[i], s, V(0, 0, 1), e, 0.23); }); tag(bad ? 'TOO WIDE' : '45 TO 70 DEGREES', bad ? '#ff3b22' : '#2ee66f', V(0, barP.y + 0.05, F.w['uarm.L'].z + (L.ang > 0 ? 0.3 : 0.38)), 0.085); bPos = V(0, barP.y + 0.1, F.w.head.z - 0.3); }; }
    if (id === 'rep') { r = cfg.pause ? hold(t) : isB || L.kind === 'squat' || L.kind === 'lunge' ? wave(t, CYC) : L.kind === 'press' ? 1 - wave(t, CYC) : 1 - wave(t, CYC); m.dip = L.dip ? Math.max(0, Math.sin(clamp((t % CYC) / CYC / 0.2, 0, 1) * Math.PI)) : 0; if (L.dip) { const p = (t % CYC) / CYC; r = p < 0.2 ? 1 : 1 - wave((p - 0.2) / 0.8 * CYC, CYC); }
      const mx = isB ? r : L.kind === 'squat' || L.kind === 'lunge' ? r : 1; Object.keys(HOT_M).forEach((k) => { G[k] = HOT_M[k] * (0.55 + 0.45 * mx); }); if (L.kind === 'press' || L.kind === 'curl' || L.kind === 'row') m.blades = 1; S.trail = S.trail || []; S.after = () => { if (!L.walk) { S.trail.push(barP.clone()); if (S.trail.length > 90) S.trail.shift(); path.forEach((p, i) => { const q = S.trail[Math.floor(i / path.length * S.trail.length)]; if (!q) return; p.visible = true; p.position.copy(q); p.position.x = isB ? 0 : (kind === 'hex' ? 0.6 : 0.62); p.material.opacity = i / path.length * 0.9; }); } }; } else S.trail = null;
    if (id === 'avoid') { const w = ease((t - 0.9) / 1.0) * (1 - ease((t - 3.6) / 0.8)); bad = w > 0.4; good = !bad && t > 4.2; let txt = ''; if (isB) { r = 0.55; m.lift = L.ang < 0 || L.skull ? 0 : w; m.flare = L.ang < 0 || L.skull ? w : 0; txt = L.ang < 0 || L.skull ? 'ELBOWS FLARED' : 'HIPS OFF THE ' + (L.floor ? 'FLOOR' : 'BENCH'); if (bad) G = { [m.lift ? 'glutes' : 'delts']: -1, lowback: -1 }; } else if (L.kind === 'squat' || L.kind === 'lunge') { r = 0.85; m.cave = w; txt = 'KNEES CAVING IN'; if (bad) G = { quads: -0.9 }; } else if (L.kind === 'plank') { r = 1; m.sag = w; txt = 'HIPS SAGGING'; if (bad) G = { lowback: -1 }; } else if (L.kind === 'prone') { r = 0.75; m.peel = w; txt = 'CHEST OFF THE PAD'; if (bad) G = { lowback: -1 }; } else if (L.kind === 'hang' || L.kind === 'row') { r = L.kind === 'row' ? 1 : 0.8; m.round = w; txt = 'ROUNDED BACK'; if (bad) G = { lowback: -1, blades: -0.8 }; } else { m.over = w; r = L.kind === 'press' ? 0.15 : L.kind === 'curl' ? 0.35 : 1; txt = 'LEANING BACK'; if (bad) G = { lowback: -1 }; } S.after = () => { const c = F.w.spine03; if (bad) tag(txt, '#ff3b22', V(isB || L.kind === 'squat' || L.kind === 'lunge' ? 0 : 0.0, isB ? c.y + 0.46 : L.kind === 'squat' || L.kind === 'lunge' ? 0.12 : L.kind === 'plank' ? 0.62 : c.y + 0.5, isB ? 0.25 : L.kind === 'squat' || L.kind === 'lunge' ? 0.55 : L.kind === 'plank' ? -0.05 : -0.42), isB ? 0.09 : 0.11); if (!isB && L.kind !== 'squat' && L.kind !== 'lunge') { const cv = L.kind === 'plank' ? pline() : spine(); beads.forEach((b, i) => { b.visible = true; b.position.copy(cv.getPoint(i / (beads.length - 1) * 0.9)); b.material.color.setHex(bad ? RED : GREEN); b.scale.setScalar(1); }); xrT = 0.55; } bPos = isB ? V(0, c.y + 0.5, -0.45) : F.w.head.clone().add(V(0.32, 0.2, 0)); }; if (!isB && L.kind !== 'squat' && L.kind !== 'lunge') xray = 0.55; }
    if (id === 'brace') { G = { abs: 0.6 + 0.4 * pu, lowback: 0.6 + 0.3 * pu }; good = t > 2.6; S.after = () => { tag('BIG BREATH, BRACE', '#2ee66f', V(0, 1.02, 0.42), 0.085); bPos = F.w.head.clone().add(V(0.32, 0.12, 0)); }; }
    if (id === 'knees') { r = ease((t - 0.6) / 1.6); G = { quads: 0.8, glutes: 0.7 }; good = t > 2.6; S.after = () => { ['.L', '.R'].forEach((k, i) => { const kn = F.w['shin' + k], f = F.w['foot' + k], yaw = (i ? -1 : 1) * L.yaw * D2R, toe = V(Math.sin(yaw), 0, Math.cos(yaw)).multiplyScalar(0.2).add(f); toe.y = 0.02; const front = kn.clone().add(V(Math.sin(yaw), 0, Math.cos(yaw)).multiplyScalar(0.075)); line(i ? line2 : plumb, toe, front, GREEN, 0.95); }); if (t > 1.8) tag('KNEES FOLLOW YOUR TOES', '#2ee66f', V(0, 0.1, 0.5), 0.075); bPos = F.w.head.clone().add(V(0.35, 0.1, 0)); }; }
    if (id === 'spine') { xray = 0.7; const w = 1 - ease((t - 0.8) / 1.4); m.round = w * 0.9; good = t > 2.7; r = L.kind === 'row' ? 1 : 0.92; G = { lowback: 0.6 * (1 - w) }; S.after = () => { const cv = spine(); beads.forEach((b, i) => { b.visible = true; b.position.copy(cv.getPoint(i / (beads.length - 1) * 0.86)); b.scale.setScalar(1 + 0.25 * pu); b.material.color.setHex(w < 0.4 ? GREEN : 0xffb020); }); if (t > 1.8) { const mb = F.at('spine02', V(0, 0.42, -0.24)); tag('LONG, FLAT BACK', '#2ee66f', mb.add(V(0, 0.16, 0)), 0.1); if (L.kind === 'hang' && kind !== 'hex') { line(plumb, V(0, 0, barP.z), V(0, 1.15, barP.z), BLUE, 0.55); tag('BAR OVER MID-FOOT', '#3fa9ff', V(0, 0.42, 0.55), 0.09); } } bPos = F.w.head.clone().add(V(0, 0.3, 0.1)); }; }
    if (id === 'lats') { r = 1; m.blades = ease((t - 1) / 1) * 0.55; G = { lats: 0.6 + 0.4 * pu, abs: 0.5 }; good = t > 2.6; S.after = () => { tag('SQUEEZE YOUR ARMPITS', '#2ee66f', F.w.spine01.clone().add(V(0, 0.36, 0)), 0.085); bPos = F.w.spine01.clone().add(V(0.4, 0.2, 0)); }; }
    if (id === 'glutes') { const w = 1 - ease((t - 0.9) / 1.2); m.over = w * 0.9; G = { glutes: (1 - w) * (0.7 + 0.3 * pu), abs: (1 - w) * (0.7 + 0.3 * pu) }; good = t > 2.6; S.after = () => { tag('GLUTES TIGHT, RIBS DOWN', '#2ee66f', V(0, 1.12, -0.5), 0.075); bPos = F.w.head.clone().add(V(0.3, 0.12, 0)); }; }
    if (id === 'pelbow') { r = 0; G = { delts: 0.5 + 0.3 * pu, abs: 0.3 }; good = t > 2.6; S.after = () => { ['.L', '.R'].forEach((k, i) => { const s = F.w['uarm' + k], e = F.w['larm' + k], o = i ? -0.1 : 0.1; if (t > 0.9) line(i ? line2 : plumb, V(e.x + o, 0.01, e.z), V(e.x + o, s.y + 0.13, s.z), GREEN, 0.95); }); if (t > 1.6) tag('ELBOWS UNDER SHOULDERS', '#2ee66f', V(0, 0.6, 0.5), 0.075); bPos = F.w.head.clone().add(V(0.25, 0.12, 0.1)); }; }
    if (id === 'plegs') { r = ease((t - 1.1) / 1.5); G = { quads: 0.4 + 0.5 * r, calves: 0.4, glutes: 0.3 * r }; good = t > 3.2; S.after = () => { ['.L', '.R'].forEach((k, i) => { const f = F.w['foot' + k], a = dn[i]; a.visible = t > 0.5; a.position.set(f.x + (i ? -0.13 : 0.13), 0.03 + 0.035 * pu, f.z + 0.09); point(a, V(0, -1, 0)); }); const a = bA[0]; a.visible = t > 1 && t < 3.4; a.position.copy(F.w['shin.L']).add(V(0.12, 0.2 + 0.05 * pu, 0)); point(a, V(0, 1, 0)); if (t > 0.6) tag(t < 2.4 ? 'TOES DOWN, KNEES UP' : 'LEGS LONG AND TIGHT', '#2ee66f', V(0, 0.56, -0.55), 0.075); bPos = F.w['shin.L'].clone().add(V(0.25, 0.22, 0)); }; }
    if (id === 'pbrace') { r = 1; G = { abs: 0.6 + 0.4 * pu, glutes: 0.6 + 0.4 * pu, quads: 0.35 }; xray = 0.45; good = t > 2.6; S.after = () => { if (t > 0.8) tag('SQUEEZE GLUTES AND ABS', '#2ee66f', V(0, 0.66, -0.05), 0.08); bPos = F.w.head.clone().add(V(0.25, 0.14, 0.05)); }; }
    if (id === 'phold') { r = ease(t / 1.5); const left = Math.max(1, 10 - Math.floor(Math.max(0, t - 1.7))); if (t > 12.2) r = 1 - ease((t - 12.2) / 1.2); G = { abs: -(0.6 + 0.4 * pu), glutes: -0.75, quads: -0.45 }; const on = t >= 1.6 && t < 11.7; good = t >= 11.7 && t < 12.4; S.after = () => { const c = pline(); if (t > 1.2 && t < 12.2) beads.forEach((b, i) => { b.visible = true; b.position.copy(c.getPoint(i / (beads.length - 1))); b.scale.setScalar(1 + 0.2 * pu); b.material.color.setHex(GREEN); }); if (on) tag('HOLD ' + left, '#2ee66f', V(0, 0.7, -0.05), 0.13); if (t >= 11.7 && t < 12.4) tag('DONE', '#2ee66f', V(0, 0.7, -0.05), 0.13); bPos = F.w.head.clone().add(V(0.2, 0.2, 0.1)); }; }
    let xrT = xray; if (L.walk && id !== 'rep') m.still = 1; POSE(r, m); S.after && S.after(); S.after = null; ok.visible = good && !!bPos; no.visible = bad && !!bPos; if (bPos) { ok.position.copy(bPos); no.position.copy(bPos); }
    const f = 1 - Math.pow(0.002, dt); xr = lerp(xr, xray, f); F.u.uX.value = xr; F.pre.visible = xr > 0.02; F.mat.depthWrite = xr < 0.5; F.mesh.castShadow = xr < 0.6; S.gh = lerp(S.gh || 0, gh, f); if (bn) bn.mats.forEach((q) => { q.opacity = 1 - 0.86 * S.gh; q.depthWrite = S.gh < 0.3; });
    MUS.forEach((k, i) => { const v = G[k] || 0; gA[k] = lerp(gA[k] || 0, Math.abs(v), f); F.u.uG.value[i] = gA[k]; if (v) F.u.uC.value[i].setHex(v < 0 ? HOT : GREEN); }); F.write(); bar.position.copy(barP); const sideOn = (id === 'arch' || id === 'spine' || id === 'glutes' || (id === 'avoid' && L.kind !== 'squat' && L.kind !== 'lunge')) && !S.user; plates.forEach((p) => { p.visible = !(sideOn && p.position.x > 0) && !(id === 'blades' && isB); }); grid.visible = !(id === 'blades' && isB);
    const c = camFor(id), k = 1 - Math.pow(0.01, dt), wide = Math.max(1, 0.98 / cam.aspect); if (!S.user) { const p = c[0].clone().sub(c[1]).multiplyScalar(wide).add(c[1]); p.x += Math.sin(S.T * 0.45) * 0.09; cam.position.lerp(p, k); ctl.target.lerp(c[1], k); }
  }
  { const c = camFor(STEPS[0]); cam.position.copy(c[0]); ctl.target.copy(c[1]); }
  function frame(ts) { if (S.dead) return; const dt = S.last ? Math.min(0.05, (ts - S.last) / 1000) : 0.016; S.last = ts; if (S.ready && S.play) { S.T += dt; S.t += dt; if (S.t >= DUR[STEPS[S.step]]) go((S.step + 1) % STEPS.length); } apply(dt); ctl.update(); ren.render(sc, cam); S.raf = requestAnimationFrame(frame); }
  function go(i) { S.step = i; S.t = 0; S.user = false; S.trail = null; onStep && onStep(i); }
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { S.play = false; S.t = 3.2; }
  S.raf = requestAnimationFrame(frame);
  return { steps: STEPS, go(i) { go(i); if (!S.play) S.t = 3.2; }, play(v) { S.play = v; }, get playing() { return S.play; }, get step() { return S.step; },
    test(i, t) { S.play = false; S.step = i; S.t = t; S.T = t; S.user = false; for (let k = 0; k < 70; k++) apply(0.05); ctl.update(); ren.render(sc, cam); },
    end() { S.dead = true; cancelAnimationFrame(S.raf); ro.disconnect(); ctl.dispose(); ren.dispose(); pm.dispose(); ren.domElement.remove(); } };
}
