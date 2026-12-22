/* Root Strength: 3D "Form & Hand Placement" animation. Bundled into form3d.js (see README).
   Hand model: WebXR Input Profiles generic-hand (MIT licence). 3D engine: three.js (MIT licence). */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import handBytes from './hand.glb';

const V = (x, y, z) => new THREE.Vector3(x, y, z), R = 0.0145, FT = 0.0092;
const FINGERS = ['index', 'middle', 'ring', 'pinky'];
const BL = 0x3fa9ff, RD = 0xff3b22, GN = 0x3ddc84;
const ease = (t) => (t = Math.max(0, Math.min(1, t)), t * t * (3 - 2 * t));
const lerp = (a, b, t) => a + (b - a) * t;
let handP = null;
const loadHand = () => handP || (handP = new GLTFLoader().parseAsync(handBytes.buffer.slice(handBytes.byteOffset, handBytes.byteOffset + handBytes.byteLength), ''));

function skinMat(red) {
  return new THREE.MeshPhysicalMaterial({ color: 0xc58a63, roughness: 0.52, sheen: 0.5, sheenColor: new THREE.Color(0xff9a70), sheenRoughness: 0.5, clearcoat: 0.12, clearcoatRoughness: 0.6 });
}
/* One right hand on the bar. The left one is this group mirrored. Local axes: fingers -Y, palm faces -X, thumb -Z. */
class Hand {
  constructor(gltf, barLocal) {
    this.g = new THREE.Group();
    const src = gltf.scene.clone(true);
    this.bones = {}; this.rest = {};
    const old = []; gltf.scene.traverse((o) => old.push(o)); const nw = []; src.traverse((o) => nw.push(o));
    const map = new Map(old.map((o, i) => [o, nw[i]]));
    gltf.scene.updateMatrixWorld(true);
    this.mat = skinMat();
    old.forEach((o, i) => { if (o.isSkinnedMesh) { const m = nw[i]; m.material = this.mat; m.frustumCulled = false; m.castShadow = true; m.bind(new THREE.Skeleton(o.skeleton.bones.map((b) => map.get(b)), o.skeleton.boneInverses), o.bindMatrix); m.skeleton.bones.forEach((b) => { this.bones[b.name] = b; this.rest[b.name] = { p: b.position.clone(), q: b.quaternion.clone() }; }); } });
    this.g.add(src); this.bar = barLocal;
    this.solve();
    this.arm = this.forearm(); this.g.add(this.arm);
    this.pose(0, 0, 0);
  }
  key(n) { return this.bones[n] ? n : Object.keys(this.bones).find((k) => k.replace(/[^a-z]/gi, '') === n.replace(/[^a-z]/gi, '')); }
  chain(f) { return ['metacarpal', 'phalanx-proximal', 'phalanx-intermediate', 'phalanx-distal', 'tip'].map((j) => this.key(f + '-finger-' + j)); }
  solve() { // curl each finger bone until it just touches the bar
    this.curl = {};
    const c = this.bar;
    FINGERS.forEach((f) => {
      const ks = this.chain(f), P = ks.map((k) => this.rest[k].p); let acc = 0, p = P[1].clone(); const out = [];
      for (let i = 1; i < 4; i++) {
        const b = P[i + 1].clone().sub(P[i]), rad = R + FT * [1.18, 1.0, 0.88][i - 1]; let a = 0, hit = false;
        const lim = [1.75, 1.95, 1.35][i - 1];
        for (; a < lim; a += 0.01) {
          const d = b.clone().applyAxisAngle(V(0, 0, 1), -(acc + a)), L = d.length(), rel = V(c.x - p.x, c.y - p.y, 0), u = Math.max(0, Math.min(1, (rel.x * d.x + rel.y * d.y) / (d.x * d.x + d.y * d.y)));
          const dist = Math.hypot(rel.x - d.x * u, rel.y - d.y * u);
          if (dist < rad && a > 0.05) { hit = true; break; }
        }
        out.push(Math.max(0, a - 0.01)); acc += Math.max(0, a - 0.01); p.add(b.clone().applyAxisAngle(V(0, 0, 1), -acc));
      }
      this.curl[f] = out;
    });
  }
  forearm() {
    const g = new THREE.Group(), pts = [[0.0265, 0], [0.027, 0.03], [0.030, 0.07], [0.037, 0.12], [0.044, 0.17], [0.046, 0.21], [0.045, 0.26], [0.045, 0.27]].map((a) => new THREE.Vector2(a[0], a[1]));
    const skin = new THREE.Mesh(new THREE.LatheGeometry(new THREE.SplineCurve(pts).getPoints(40), 40), this.mat); skin.scale.set(0.84, 1, 1.12); skin.castShadow = true; g.add(skin);
    const wrap = new THREE.MeshStandardMaterial({ color: 0x14161b, roughness: 0.85 });
    const cuff = new THREE.Mesh(new THREE.LatheGeometry([[0.0282, 0], [0.0312, 0.004], [0.0318, 0.03], [0.0318, 0.05], [0.0298, 0.055]].map((a) => new THREE.Vector2(a[0], a[1])), 40), wrap); cuff.scale.set(0.9, 1, 1.12); cuff.position.y = -0.006; cuff.castShadow = true; g.add(cuff);
    this.bandMat = new THREE.MeshStandardMaterial({ color: RD, emissive: RD, emissiveIntensity: 0.5 });
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.0324, 0.0324, 0.006, 40), this.bandMat); band.scale.set(0.9, 1, 1.12); band.position.y = 0.021; g.add(band);
    const sl = new THREE.Mesh(new THREE.LatheGeometry([[0.0468, 0.2], [0.0482, 0.205], [0.049, 0.26], [0.0485, 0.33], [0.043, 0.36], [0.03, 0.375], [0.0001, 0.38]].map((a) => new THREE.Vector2(a[0], a[1])), 40), wrap); sl.scale.set(0.84, 1, 1.12); sl.castShadow = true; g.add(sl);
    g.position.copy(this.rest[this.key('wrist')].p).add(V(-0.002, 0.008, 0.002));
    return g;
  }
  /* close 0..1 fingers, thumb 0..1 wrapped, bend = wrist angle in radians; thumbless puts the thumb beside the fingers */
  pose(close, thumb, bend, thumbless) {
    const Z = V(0, 0, 1);
    FINGERS.forEach((f, fi) => {
      const ks = this.chain(f), a = this.curl[f]; let acc = 0; const stag = ease(close * 1.25 - fi * 0.08);
      let p = this.rest[ks[1]].p.clone();
      for (let i = 1; i < 5; i++) {
        const r = this.rest[ks[i]];
        this.bones[ks[i]].position.copy(p);
        if (i < 4) { acc += lerp([0.18, 0.12, 0.08][i - 1], a[i - 1], stag); p = p.clone().add(this.rest[ks[i + 1]].p.clone().sub(r.p).applyAxisAngle(Z, -acc)); }
        this.bones[ks[i]].quaternion.copy(new THREE.Quaternion().setFromAxisAngle(Z, -acc)).multiply(r.q);
      }
    });
    const c = this.bar, T = ['thumb-metacarpal', 'thumb-phalanx-proximal', 'thumb-phalanx-distal', 'thumb-tip'].map((n) => this.key(n)), rest = T.map((k) => this.rest[k].p);
    const open = [rest[0], V(0.004, 0.012, -0.047), V(-0.012, 0.0, -0.074), V(-0.02, -0.006, -0.09)];
    const wrapT = [rest[0].clone(), V(c.x - 0.003, c.y + 0.030, -0.035), V(c.x - 0.033, c.y + 0.020, -0.027), V(c.x - 0.047, c.y - 0.012, -0.003)];
    const off = [rest[0].clone(), V(0.03, -0.004, -0.036), V(c.x + 0.029, c.y - 0.022, -0.036), V(c.x + 0.012, c.y - 0.034, -0.034)];
    const e = ease(thumb), to = thumbless ? off : wrapT; let tgt = open.map((o, i) => { const q = o.clone().lerp(to[i], e); if (!thumbless && i > 0) { const d = Math.sin(e * Math.PI) * 0.016; q.x -= d; q.y += d * 0.6; } return q; });
    let p = tgt[0].clone();
    for (let i = 0; i < 4; i++) {
      const r = this.rest[T[i]]; this.bones[T[i]].position.copy(p);
      if (i < 3) { const rd = rest[i + 1].clone().sub(rest[i]), nd = tgt[i + 1].clone().sub(p).normalize(); this.q = new THREE.Quaternion().setFromUnitVectors(rd.clone().normalize(), nd); p = p.clone().add(nd.multiplyScalar(rd.length() * (i ? 1 : 1))); }
      this.bones[T[i]].quaternion.copy(this.q).multiply(r.q);
    }
    this.arm.rotation.z = bend;
  }
}
export function textSprite(txt, color, size) {
  const c = document.createElement('canvas'), x = c.getContext('2d'), f = '800 64px "Saira Condensed", Impact, sans-serif'; x.font = f; const w = Math.ceil(x.measureText(txt).width) + 56; c.width = w; c.height = 96;
  x.font = f; x.fillStyle = 'rgba(8,9,11,.82)'; x.beginPath(); x.roundRect(2, 2, w - 4, 92, 26); x.fill(); x.strokeStyle = color; x.lineWidth = 4; x.stroke(); x.fillStyle = '#fff'; x.textBaseline = 'middle'; x.textAlign = 'center'; x.fillText(txt, w / 2, 51);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false })); s.scale.set(size * w / 96, size, 1); s.renderOrder = 10; return s;
}
export function glowTube(a, b, r, color) {
  const d = b.clone().sub(a), g = new THREE.Group(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize());
  [[r, 0.95], [r * 3.2, 0.2]].forEach(([k, o]) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(k, k, d.length(), 16, 1, true), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending })); m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.copy(q); g.add(m); });
  return g;
}
export const paint = (g, color, op) => g.traverse((o) => { if (o.isMesh) { if (color != null) o.material.color.setHex(color); if (o.material.__o == null) o.material.__o = o.material.opacity; o.material.opacity = o.material.__o * op; } });

function knurl() { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#777'; x.fillRect(0, 0, 64, 64); x.lineWidth = 3; for (let i = -64; i < 128; i += 16) { x.strokeStyle = '#111'; x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 64, 64); x.moveTo(i + 64, 0); x.lineTo(i, 64); x.stroke(); } const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
function plateFace(color) {
  const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'); x.fillStyle = '#15171c'; x.fillRect(0, 0, 512, 512); x.translate(256, 256);
  x.strokeStyle = color; x.lineWidth = 10; x.beginPath(); x.arc(0, 0, 226, 0, 7); x.stroke(); x.strokeStyle = '#2b2f38'; x.lineWidth = 26; x.beginPath(); x.arc(0, 0, 196, 0, 7); x.stroke();
  x.fillStyle = '#e8ebf0'; x.font = '800 54px "Saira Condensed", Impact, sans-serif'; x.textAlign = 'center'; [0, Math.PI].forEach((r) => { x.save(); x.rotate(r); x.fillText('ROOT STRENGTH', 0, -108); x.restore(); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
export function buildBar(kind) {
  const g = new THREE.Group(), steel = new THREE.MeshStandardMaterial({ color: 0xc9ced6, metalness: 1, roughness: 0.24 }), kt = knurl(); kt.repeat.set(15, 42);
  const kn = new THREE.MeshStandardMaterial({ color: 0xaab0ba, metalness: 1, roughness: 0.42, bumpMap: kt, bumpScale: 3 });
  const cyl = (r, l, x, m) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, l, 40), m || steel); c.rotation.z = Math.PI / 2; c.position.x = x; c.castShadow = c.receiveShadow = true; g.add(c); return c; };
  let end = 0.655;
  if (kind === 'ez') {
    end = 0.40; const P = [[-end, 0], [-0.27, 0], [-0.215, -0.022], [-0.095, 0.03], [-0.045, 0], [0.045, 0], [0.095, 0.03], [0.215, -0.022], [0.27, 0], [end, 0]].map((p) => V(p[0], 0, p[1]));
    const cp = new THREE.CurvePath(); for (let i = 0; i < P.length - 1; i++) { const a = P[i].clone(), b = P[i + 1].clone(); const A = i ? a.clone().lerp(b, 0.12) : a, B = i < P.length - 2 ? a.clone().lerp(b, 0.88) : b; cp.add(new THREE.LineCurve3(A, B)); if (i < P.length - 2) cp.add(new THREE.QuadraticBezierCurve3(B, b, b.clone().lerp(P[i + 2], 0.12))); }
    const pts = []; cp.curves.forEach((c) => pts.push(...c.getPoints(6))); const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.filter((p, i) => !i || p.distanceTo(pts[i - 1]) > 1e-4), false, 'centripetal'), 260, R, 20), kn); kt.repeat.set(70, 4); m.castShadow = true; g.add(m);
  } else if (kind === 'hex') {
    const W = 0.33, D = 0.30, P = [V(-0.52, 0, 0), V(-W, 0, -D), V(W, 0, -D), V(0.52, 0, 0), V(W, 0, D), V(-W, 0, D)]; const frame = new THREE.MeshStandardMaterial({ color: 0x9aa1ac, metalness: 1, roughness: 0.32 });
    P.forEach((a, i) => { const b = P[(i + 1) % 6], d = b.clone().sub(a), m = new THREE.Mesh(new THREE.CylinderGeometry(0.0165, 0.0165, d.length() + 0.02, 24), frame); m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); m.castShadow = true; g.add(m); });
    [-1, 1].forEach((s) => { const h = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 0.36, 32), kn); h.rotation.x = Math.PI / 2; h.position.set(s * 0.31, 0, 0); h.castShadow = true; g.add(h); kt.repeat.set(5, 14);
      [-1, 1].forEach((k) => { const a = V(s * 0.31, 0, k * 0.18), b = V(s * 0.355, 0, k * 0.245), d = b.clone().sub(a), m = new THREE.Mesh(new THREE.CylinderGeometry(R, R, d.length(), 20), frame); m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); g.add(m); }); });
    end = 0.53;
  } else {
    cyl(R, end * 2, 0, steel); [-1, 1].forEach((s) => { cyl(R + 0.0002, 0.255, s * 0.27, kn); cyl(R + 0.0002, 0.2, s * 0.53, kn); }); cyl(R + 0.0002, 0.12, 0, kn);
    const ring = new THREE.MeshStandardMaterial({ color: 0x20242c, metalness: 0.6, roughness: 0.6 }); [-1, 1].forEach((s) => cyl(R + 0.0006, 0.008, s * 0.405, ring));
  }
  if (kind === 'pull') return g;
  [-1, 1].forEach((s) => {
    cyl(0.036, 0.03, s * (end + 0.012)); cyl(0.0255, 0.3, s * (end + 0.17));
    const c = s < 0 ? '#ff3b22' : '#3fa9ff';
    [0, 0.056].forEach((o, i) => { const r = i ? 0.17 : 0.215, p = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.05, 72), [new THREE.MeshStandardMaterial({ color: 0x1b1e24, roughness: 0.62 }), new THREE.MeshStandardMaterial({ map: plateFace(c), roughness: 0.6 }), new THREE.MeshStandardMaterial({ map: plateFace(c), roughness: 0.6 })]); p.rotation.z = Math.PI / 2; p.position.x = s * (end + 0.056 + o); p.castShadow = true; p.name = 'plate'; g.add(p); });
  });
  return g;
}

function dbFace(color) { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#17191e'; x.fillRect(0, 0, 256, 256); x.strokeStyle = color; x.lineWidth = 9; x.beginPath(); x.arc(128, 128, 118, 0, 7); x.stroke(); x.fillStyle = '#e8ebf0'; x.textAlign = 'center'; x.font = '800 62px "Saira Condensed", Impact, sans-serif'; x.fillText('ROOT', 128, 122); x.font = '800 46px "Saira Condensed", Impact, sans-serif'; x.fillText('STRENGTH', 128, 168, 196); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
/* a rubber hex dumbbell along X. half = half the handle length */
export function buildDumbbell(half, scale) {
  const g = new THREE.Group(), h = half || 0.066, R1 = 0.064, L1 = 0.082, kt = knurl(); kt.repeat.set(5, 14);
  const kn = new THREE.MeshStandardMaterial({ color: 0xc3c9d2, metalness: 1, roughness: 0.36, bumpMap: kt, bumpScale: 3 }), rub = new THREE.MeshStandardMaterial({ color: 0x262a31, roughness: 0.6, metalness: 0.05, flatShading: true });
  const hd = new THREE.Mesh(new THREE.CylinderGeometry(R, R, h * 2 + 0.02, 32), kn); hd.rotation.z = Math.PI / 2; hd.castShadow = true; g.add(hd);
  [-1, 1].forEach((s) => {
    const face = dbFace(s < 0 ? '#ff3b22' : '#3fa9ff'), head = new THREE.Group(); head.position.x = s * (h + L1 / 2); g.add(head);
    const part = (r1, r2, l, x) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, l, 6), rub); m.rotation.z = -Math.PI / 2; m.position.x = x; m.castShadow = m.receiveShadow = true; head.add(m); };
    part(R1, R1, L1 - 0.03, 0); part(R1 - 0.014, R1, 0.015, (L1 / 2 - 0.0075)); part(R1, R1 - 0.014, 0.015, -(L1 / 2 - 0.0075));
    const lg = new THREE.Mesh(new THREE.CircleGeometry(R1 - 0.02, 32), new THREE.MeshStandardMaterial({ map: face, roughness: 0.6 })); lg.rotation.y = s * Math.PI / 2; lg.position.x = s * (L1 / 2 + 0.0006); head.add(lg);
  });
  if (scale) g.scale.setScalar(scale); return g;
}

/* cfg: { bar:'bar'|'ez'|'hex', grip:'over'|'under'|'neutral', dir:'press'|'hang', x: hand centre in metres from the middle, widthLabel, bodyOnly } */
export function mount(host, cfg, onStep) {
  const st = { dead: false, step: 0, t: 0, play: true, raf: 0, last: 0, wrong: false };
  let ren; try { ren = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { return null; }
  ren.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); ren.shadowMap.enabled = true; ren.shadowMap.type = THREE.PCFSoftShadowMap; ren.toneMapping = THREE.ACESFilmicToneMapping; ren.toneMappingExposure = 1.02;
  ren.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;touch-action:none;display:block'; host.appendChild(ren.domElement);
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(34, 1, 0.02, 12), pm = new THREE.PMREMGenerator(ren); sc.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; sc.environmentIntensity = 0.42;
  const key = new THREE.DirectionalLight(0xfff1e4, 2.3); key.position.set(0.6, 1.8, 1.3); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -0.8, right: 0.8, top: 0.6, bottom: -0.6, near: 0.2, far: 4 }); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.004; sc.add(key);
  const l1 = new THREE.PointLight(RD, 1.5, 4); l1.position.set(-1.0, 0.3, -0.5); sc.add(l1); const l2 = new THREE.PointLight(0x1f8fff, 2.2, 4); l2.position.set(1.0, 0.3, -0.5); sc.add(l2);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.ShadowMaterial({ opacity: 0.45 })); floor.rotation.x = -Math.PI / 2; floor.position.y = -0.36; floor.receiveShadow = true; sc.add(floor);
  const ctl = new OrbitControls(cam, ren.domElement); ctl.enablePan = false; ctl.enableDamping = true; ctl.minDistance = 0.28; ctl.maxDistance = 2.6; let touched = 0; ctl.addEventListener('start', () => { touched = performance.now(); st.user = true; });
  const kind = cfg.bar || 'bar', press = cfg.dir === 'press'; const db = kind === 'db', cup = cfg.grip === 'cup', stack = cfg.grip === 'stack', one = cup || stack; const bells = [];
  if (db) { // two dumbbells, or one held in both hands
    if (one) { const d = buildDumbbell(cup ? 0.066 : 0.082); if (cup) { d.rotation.z = -Math.PI / 2; d.position.y = -0.066; } else d.rotation.y = -Math.PI / 2; sc.add(d); bells.push(d); }
    else [1, -1].forEach((s) => { const d = buildDumbbell(); d.position.x = s * cfg.x; if (cfg.grip === 'neutral') d.rotation.y = -Math.PI / 2; sc.add(d); bells.push(d); });
  } else sc.add(buildBar(kind));
  const hx = kind === 'hex' ? 0.31 : cfg.x, L = new THREE.Group(); sc.add(L); L.scale.x = -1;
  const Rg = new THREE.Group(); sc.add(Rg); let hands = [];
  const bl = press ? V(-0.0035, 0.004, 0) : V(-0.001, -0.016, 0);
  const bases = { over: [V(0, 0, -1), V(0, 1, 0), V(1, 0, 0)], under: [V(0, 0, 1), V(0, 1, 0), V(-1, 0, 0)], neutral: [V(1, 0, 0), V(0, 1, 0), V(0, 0, 1)], stack: [V(1, 0, 0), V(0, 1, 0), V(0, 0, 1)], cup: [V(0, -1, 0), V(0.5, 0, -0.866), V(0.866, 0, 0.5)] }[cfg.grip];
  const Q0 = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(...bases)); const base = cup ? -1.12 : press ? -0.24 : 0, badDir = press || cfg.grip === 'under' ? -1 : 1, lean = cup ? 0 : press ? Math.PI + 0.16 : cfg.lean != null ? cfg.lean : 0.42;
  const tilt = kind === 'ez' ? Math.atan2(0.052, 0.12) : 0;
  const hold = [new THREE.Group(), new THREE.Group()]; Rg.add(hold[0]); L.add(hold[1]);
  // guides
  const guide = new THREE.Group(); sc.add(guide); const gy = 0.105, top = press ? -1 : -1, edge = hx;
  const gl = glowTube(V(-hx, gy, 0), V(hx, gy, 0), 0.0022, BL); guide.add(gl); [-1, 1].forEach((s) => guide.add(glowTube(V(s * hx, 0.02, 0), V(s * hx, gy + 0.018, 0), 0.0016, BL)));
  const wl = textSprite(cfg.widthLabel, '#3fa9ff', cfg.grip === 'cup' ? 0.034 : 0.052); wl.position.set(0, gy + 0.055, 0); guide.add(wl);
  const shg = new THREE.Group(); [-1, 1].forEach((s) => shg.add(glowTube(V(s * 0.2, -0.16, 0), V(s * 0.2, 0.062, 0), 0.0014, 0xffffff))); const sl = textSprite('SHOULDERS', '#c9ced6', 0.03); sl.position.set(0, -0.12, 0.02); shg.add(sl); guide.add(shg);
  const line = glowTube(V(0, -0.13, 0), V(0, 0.33, 0), 0.0022, GN), okS = textSprite(cfg.grip === 'cup' ? 'PALMS FLAT' : 'STRAIGHT WRIST', '#3ddc84', 0.034), noS = textSprite(cfg.grip === 'cup' ? 'PLATE TIPPING' : 'BENT WRIST', '#ff3b22', 0.034), noT = textSprite(cfg.badLabel || 'NO THUMB = NO LOCK', '#ff3b22', 0.025); [okS, noS, noT].forEach((s) => sc.add(s));
  function size() { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  const ro = new ResizeObserver(size); ro.observe(host); size();
  const D = [5.2, 4.2, 4.6, 5.6, 4.8, 5.2];
  const side = press ? -1 : 1;
  const wide = () => Math.max(1, 0.82 / cam.aspect);
  const zf = cfg.grip === 'under' ? -1 : 1; // look at the fingers' side when the palms face away
  const nt = cfg.grip === 'neutral' || stack, sd = db && cfg.grip !== 'neutral' && !one, far = kind === 'ez' ? 0.49 : 0.66;
  const CAM = [
    () => [V(0, 0.42, 1.28).multiplyScalar(wide() * (0.62 + hx * 1.5)), V(0, press ? -0.01 : 0.035, 0)],
    () => nt ? [V(hx - 0.42, 0.12, 0.16), V(hx, 0.02, 0)] : [V(hx + 0.24, press ? 0.20 : 0.04, press ? -0.42 : 0.44 * zf), V(hx, press ? -0.02 : 0.025, 0)],
    () => nt ? [V(hx - 0.40, 0.10, -0.2), V(hx, 0.02, 0)] : [V(hx - 0.2, press ? 0.12 : -0.05, press ? -0.44 : 0.46 * zf), V(hx, press ? -0.015 : 0.02, 0)],
    () => nt ? [V(hx + 0.1, 0.2, 0.8), V(hx, 0.075, 0)] : [V(hx - far, press ? 0.02 : 0.06, 0.14), V(hx, side * 0.075, 0)],
    () => [V(0.5, 0.42, 1.36).multiplyScalar(wide() * (0.7 + hx * 1.1)), V(0, side * 0.05, 0)],
    () => nt ? [V(hx - 0.40, 0.10, -0.2), V(hx, 0.02, 0)] : [V(hx - 0.2, press ? 0.12 : -0.05, press ? -0.44 : 0.46 * zf), V(hx, press ? -0.015 : 0.02, 0)]
  ];
  if (sd) CAM[3] = () => [V(hx - 0.34, side * 0.13, 0.5 * (press ? 1 : zf)), V(hx, side * 0.07, 0)]; // look past the end of the dumbbell
  if (cup) { const w = wide; CAM[0] = CAM[4] = () => [V(0.32, 0.26, 0.78).multiplyScalar(w()), V(0, -0.05, 0)]; CAM[1] = CAM[2] = () => [V(0.24, -0.26, 0.5).multiplyScalar(w()), V(0, -0.02, 0)]; CAM[3] = () => [V(0.62, -0.02, 0.24).multiplyScalar(w()), V(0.02, -0.07, 0)]; CAM[5] = CAM[2]; }
  if (stack) { const w = wide; CAM[0] = CAM[4] = () => [V(0.62, 0.34, 0.42).multiplyScalar(w()), V(0, -0.05, 0)]; CAM[1] = CAM[2] = CAM[5] = () => [V(0.42, 0.24, 0.3).multiplyScalar(w()), V(0, 0, 0)]; CAM[3] = () => [V(0.12, 0.06, 0.78).multiplyScalar(w()), V(0, -0.08, 0)]; }
  loadHand().then((gltf) => {
    if (st.dead) return;
    hands = hold.map((h) => { const hd = new Hand(gltf, bl); hd.g.position.set(-bl.x, -bl.y, 0); const sp = new THREE.Group(); sp.quaternion.copy(new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), lean)).multiply(Q0); sp.add(hd.g); h.add(sp); hd.sp = sp; return hd; });
    line.position.copy(hands[0].arm.position); line.rotation.z = base; line.traverse((o) => { if (o.isMesh) { o.material.depthTest = false; o.renderOrder = 5; } }); hands[0].g.add(line); st.ready = true; host.setAttribute('data-ready', '1');
  }).catch((e) => { console.error(e); host.setAttribute('data-failed', '1'); });
  const cp = CAM[0]()[0].clone(), ct = CAM[0]()[1].clone(); cam.position.copy(cp); ctl.target.copy(ct);
  function apply(dt) {
    const s = st.step, t = st.t, u = t / D[s];
    let x = hx, lift = 0, close = 1, thumb = 1, bend = 0, thumbless = false, gOp = 0, lOp = 0, bad = false;
    if (s === 0) { x = lerp(kind === 'hex' || db ? hx : 0.07, hx, ease((t - 0.5) / 1.8)); lift = 1 - ease((t - 2.4) / 0.8); close = 0; thumb = 0; gOp = ease((t - 0.3) / 0.6); }
    if (s === 1) { lift = 1 - ease((t - 0.4) / 1.5); close = 0; thumb = 0; }
    if (s === 2) { close = ease((t - 0.5) / 1.4); thumb = ease((t - 1.7) / 1.1); }
    if (s === 3) { const b = ease((t - 0.8) / 0.7) * (1 - ease((t - 2.8) / 0.8)); bend = b * 0.8 * badDir; bad = b > 0.25; lOp = ease((t - 0.2) / 0.5); }
    if (s === 5) { thumbless = t > 1.2 && t < 3.9; thumb = thumbless ? ease((t - 1.2) / 0.6) * (1 - ease((t - 3.3) / 0.6)) : t <= 1.2 ? 1 - ease((t - 0.6) / 0.6) : ease((t - 3.9) / 0.7); if (cfg.badBend) { thumbless = false; thumb = 1; bend = 0.8 * badDir * ease((t - 1) / 0.7) * (1 - ease((t - 3.4) / 0.8)); } bad = t > 1.2 && t < 3.7; }
    // where the hand hovers before it lands: it backs away from the bar along the palm's facing direction
    hold.forEach((h, i) => { h.position.set(kind === 'ez' ? lerp(0.07, 0.155, ease((x - 0.07) / (hx - 0.07))) : x, 0, kind === 'ez' ? 0.004 : 0); h.rotation.y = kind === 'ez' ? tilt : 0; if (cup) h.position.set(0.05 + (s === 5 && bad ? 0.045 : 0), 0.004, 0.012); if (stack) h.position.set(0, 0, i ? 0.043 : -0.043); }); if (cup) { close *= 0.1; thumb = Math.min(thumb, 0.001); thumbless = false; }
    hands.forEach((h) => { h.g.position.set(-bl.x + lift * 0.075, -bl.y + lift * 0.02, 0); h.pose(close, thumb, base + bend, thumbless); const warm = bad ? 1 : 0; h.k = lerp(h.k || 0, warm, 0.12); h.mat.emissive.setHex(RD); h.mat.emissiveIntensity = h.k * 0.2; h.bandMat.color.setHex(bad ? RD : BL); h.bandMat.emissive.setHex(bad ? RD : BL); });
    hold[1].visible = s !== 3 || one; if (bells[1]) bells[1].visible = s !== 3;
    guide.visible = (gOp > 0.01 || s === 4); if (one) { guide.children.forEach((q) => { q.visible = q === wl; }); wl.position.y = cup ? 0.15 : 0.12; } paint(gl, BL, s === 4 ? 0.5 : gOp); wl.material.opacity = s === 4 ? 0.9 : gOp; sl.material.opacity = s === 4 ? 0 : gOp * 0.9; paint(shg, null, s === 4 ? 0 : gOp * 0.55);
    line.visible = s === 3 && !cup; paint(line, bad ? RD : GN, lOp);
    okS.visible = s === 3 && !bad && t > 0.3; noS.visible = (s === 3 && bad) || (s === 5 && bad && !!cfg.badBend); noT.visible = s === 5 && bad && !cfg.badBend;
    [okS, noS, noT].forEach((q) => q.position.set(hx, s === 5 ? (cup ? 0.13 : db && !one ? (press ? 0.1 : -0.13) : press ? 0.085 : -0.1) : side * -0.1, 0.02));
    const c = CAM[s](), k = 1 - Math.pow(0.0025, dt); if (!st.user) { cam.position.lerp(c[0], k); ctl.target.lerp(c[1], k); if (s !== 0) cam.position.x += Math.sin(st.T * 0.7) * 0.0006; }
  }
  st.T = 0;
  function frame(ts) {
    if (st.dead) return; const dt = st.last ? Math.min(0.05, (ts - st.last) / 1000) : 0.016; st.last = ts; st.T += dt;
    if (st.ready && st.play) { st.t += dt; if (st.t >= D[st.step]) go((st.step + 1) % D.length); }
    apply(dt); ctl.update(); ren.render(sc, cam); st.raf = requestAnimationFrame(frame);
  }
  function go(i) { st.step = i; st.t = 0; st.user = false; onStep && onStep(i); }
  const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; if (still) st.play = false;
  st.raf = requestAnimationFrame(frame);
  return { go, play(v) { st.play = v; }, get playing() { return st.play; }, get step() { return st.step; },
    test(i, t) { st.play = false; st.step = i; st.t = t; st.user = false; for (let k = 0; k < 60; k++) apply(0.05); ctl.update(); ren.render(sc, cam); },
    end() { st.dead = true; cancelAnimationFrame(st.raf); ro.disconnect(); ctl.dispose(); ren.dispose(); pm.dispose(); ren.domElement.remove(); } };
}

