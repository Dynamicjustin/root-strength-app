import * as THREE from 'three';
import { mountBody } from '../form3d/body3d.src.js';
import '../form3d/more3d.src.js';
import { athlete, plate } from './ath.src.js';
/* demo clip studio: the athlete, the Root Strength wall and floor */
window.CLIP = async (host, lift, extra) => {
  let S; const api = mountBody(host, Object.assign({ lift, onScene: (s) => { S = s; } }, extra || {}), () => {}); while (!host.hasAttribute('data-ready')) await new Promise((r) => setTimeout(r, 20));
  const { sc, ren, grid, fl, key, l1, l2, cam } = S, F = api.figure(); F.mesh.visible = false; F.pre.visible = false; F.mesh.material.visible = false; grid.visible = false; const A = await athlete(F, sc), T = await plate();
  sc.background = T; ren.setPixelRatio(1); ren.toneMappingExposure = 1.0; sc.environmentIntensity = 0.27; fl.material.opacity = 0.6; key.shadow.mapSize.set(2048, 2048); key.intensity = 2.05; key.color.set(0xfff0e2); key.position.set(1.7, 3.6, 2.4); if (key.shadow.map) { key.shadow.map.dispose(); key.shadow.map = null; }
  l1.intensity = 26; l1.color.set(0xff2a12); l1.position.set(-2.6, 1.7, -1.5); l2.intensity = 34; l2.color.set(0x1f5bff); l2.position.set(2.6, 1.7, -1.5); const fi = new THREE.DirectionalLight(0xdfe6ff, 0.75); fi.position.set(-1.6, 1.6, 2.6); sc.add(fi);
  S.key = key; return { api, S, F, A, frame: (u, v) => { // key light and rims follow the camera so every angle is lit the same way
    const c = v || S.L.clipCam || S.L.cam0 || S.L.cam, a = Math.atan2(c[0] - c[3], c[2] - c[5]), R = (o, x, y, z) => o.position.set(x * Math.cos(a) + z * Math.sin(a) + 0, y, -x * Math.sin(a) + z * Math.cos(a)); R(key, 1.3, 3.5, 2.6); R(fi, -1.8, 1.5, 2.4); R(l1, -2.5, 1.6, -1.6); R(l2, 2.5, 1.6, -1.6); api.clip(u, v); F.mesh.visible = false; } };
};
