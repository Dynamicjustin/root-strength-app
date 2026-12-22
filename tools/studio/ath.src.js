import * as THREE from 'three';
import BIN from './athlete.bin'; import EMB from './emblem.png'; import PLATE from './plate.jpg';
const url = (b, t) => URL.createObjectURL(new Blob([b], { type: t }));
export const loadTex = (b, t) => new Promise((ok) => { new THREE.TextureLoader().load(url(b, t), (x) => { x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 8; ok(x); }); });
export const plate = () => loadTex(PLATE, 'image/jpeg');
const FN = `
float nz3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
#define H(q) fract(sin(dot(q,vec3(127.1,311.7,74.7)))*43758.5453)
return mix(mix(mix(H(i),H(i+vec3(1,0,0)),f.x),mix(H(i+vec3(0,1,0)),H(i+vec3(1,1,0)),f.x),f.y),mix(mix(H(i+vec3(0,0,1)),H(i+vec3(1,0,1)),f.x),mix(H(i+vec3(0,1,1)),H(i+vec3(1,1,1)),f.x),f.y),f.z);}
float tankD(vec3 R){float a=abs(R.x),y=R.y; float o=y<.45?9.:.128+.125*pow(clamp((.635-y)/.185,0.,1.),1.9); float n=R.z>.0?.562+15.*a*a:.628+9.*a*a; return min(min(min(o-a,(n-y)*.8),y-.055),.268-a);}
float shortD(vec3 R){return min(R.y+.262,.115-R.y);}
float hairD(vec3 R){float a=abs(R.x); float f=smoothstep(.055,.125,R.z), b=smoothstep(-.075,.05,R.z); float h=mix(mix(.772,.838,b),.897-a*a*3.0,f); h=mix(h,.826,smoothstep(.050,.062,R.z)*smoothstep(.090,.076,R.z)*step(.05,a)); return R.y-h;}
float beardD(vec3 R){float a=abs(R.x); float ck=mix(.771,.790,smoothstep(.030,.060,a)); ck=mix(ck,.846,smoothstep(.088,.066,R.z)); float d=ck-R.y; float lip=length(vec2(a/.0225,(R.y-.7555)/.0085))-1.; d=min(d,lip*.012); float nk=R.y-mix(.690,.722,smoothstep(.11,.05,R.z)); return min(min(d,nk),(R.z-.047));}
`;
export async function athlete(F, scene) {
  const ab = BIN.slice().buffer, dv = new DataView(ab), n = dv.getUint32(0, true), m = JSON.parse(new TextDecoder().decode(new Uint8Array(ab, 4, n))); let o = 4 + n; const g = new THREE.BufferGeometry();
  const f = (k) => { const a = new Float32Array(ab.slice(o, o + m.n * k * 4)); o += m.n * k * 4; return a; }; g.setAttribute('position', new THREE.BufferAttribute(f(3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(f(3), 3)); g.setAttribute('rest', new THREE.BufferAttribute(f(3), 3)); g.setAttribute('skinWeight', new THREE.BufferAttribute(f(4), 4));
  g.setIndex(new THREE.BufferAttribute(new Uint32Array(ab.slice(o, o + m.nt * 12)), 1)); o += m.nt * 12; g.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint8Array(ab.slice(o, o + m.n * 4)), 4));
  const emb = await loadTex(EMB, 'image/png');
  const mk = (p, frag, more) => { const t = new (p.sheen ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial)(p); t.onBeforeCompile = (s) => { s.uniforms.uE = { value: emb }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 rest;varying vec3 vR;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvR=rest;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vR;uniform sampler2D uE;float gR=0.;\n' + FN).replace('#include <color_fragment>', '#include <color_fragment>\nvec3 R=vR;float a=abs(R.x);\n' + frag).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+gR,.05,1.);').replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + (more || '')); }; t.customProgramCacheKey = () => frag + (more || ''); return t; };
  const bump = (s, k) => `{vec3 q=vR*${s.toFixed(1)};float h=nz3(q);vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);vec3 c1=cross(dy,normal),c2=cross(normal,dx);float d=dot(dx,c1);vec3 gg=sign(d)*(dFdx(h)*c1+dFdy(h)*c2);normal=normalize(abs(d)*normal-${k}*gg);}`;
  const M = {
    0: mk({ color: 0xffffff, roughness: 0.52, sheen: 0.35, sheenColor: new THREE.Color(0xff9a70), sheenRoughness: 0.5 }, `
if(tankD(R)>.012||(R.y>-.24&&R.y<.09&&a<.26)||R.y<-.742) discard;
vec3 sk=vec3(.365,.172,.092); float n1=nz3(R*34.),n2=nz3(R*210.); sk*=.93+.10*n1+.05*n2;
sk=mix(sk,vec3(.33,.112,.068),.30*smoothstep(.45,.75,nz3(R*13.+3.))*smoothstep(.60,.72,R.y));
float hd=smoothstep(.70,.74,R.y);
float ey=length(vec2((a-.0293)/.026,(R.y-.823)/.016)); sk*=mix(1.,.72+.28*smoothstep(.6,1.5,ey),hd);
float br=smoothstep(.0052,.0022,abs(R.y-(.8475+.05*(a-.012)-3.2*(a-.036)*(a-.036)*step(.036,a))))*smoothstep(.011,.016,a)*smoothstep(.053,.045,a)*step(.09,R.z); sk=mix(sk,vec3(.018,.011,.008),br*(.75+.25*n2));
float lp=smoothstep(1.15,.8,length(vec2(a/.0245,(R.y-.7555)/.0088)))*step(.12,R.z); sk=mix(sk,vec3(.27,.088,.062),lp*.7);
float hs=smoothstep(-.006,.010,hairD(R))*step(.74,R.y); sk=mix(sk,vec3(.022,.014,.010),hs*.92*(R.y>.79?1.:.0)); float bs=smoothstep(-.007,.006,beardD(R)); sk=mix(sk,vec3(.030,.018,.012),bs*.88);
diffuseColor.rgb=sk; gR=.30*max(hs,bs)-.08*n1;`, bump(420, '.0003')),
    1: mk({ color: 0xffffff, roughness: 0.86, side: THREE.DoubleSide }, `
float d=tankD(R); if(d<0.) discard; diffuseColor.rgb=vec3(.0125,.0130,.0155)*(.92+.16*nz3(R*vec3(900.,900.,900.))); if(d<.0055) diffuseColor.rgb*=1.5;
if(R.z>.03){vec2 u=vec2((R.x-0.)/.088+.5,(R.y-.415)/.092+.5); if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){vec4 e=texture2D(uE,u); diffuseColor.rgb=mix(diffuseColor.rgb,e.rgb*.9,e.a);}}`, bump(26, '.010')),
    2: mk({ color: 0xffffff, roughness: 0.8, side: THREE.DoubleSide }, `
float d=shortD(R); if(d<0.) discard; diffuseColor.rgb=vec3(.0135,.0140,.0165)*(.92+.16*nz3(R*900.)); if(R.y<-.250) diffuseColor.rgb*=1.45;
float sg=abs(R.x); if(sg>.06&&R.z>-.02){vec2 u=vec2((sg-.150)/.046+.5,(R.y+.185)/.050+.5); if(R.x<0.)u.x=1.-u.x; if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.&&R.z>.0){vec4 e=texture2D(uE,u); diffuseColor.rgb=mix(diffuseColor.rgb,e.rgb*.9,e.a);}}`, bump(20, '.012')),
    3: mk({ color: 0xffffff, roughness: 0.9 }, `if(R.y>-.655||R.y<-.775||(R.z>.045&&R.y<-.735)) discard; diffuseColor.rgb=vec3(.016)*(.8+.4*step(.5,fract(R.y*260.)));`),
    4: mk({ color: 0xffffff, roughness: 0.72 }, `
float t=R.z,x=R.x; float so=smoothstep(-.8085,-.8105,R.y); vec3 kn=vec3(.150,.163,.182)*(.82+.32*nz3(R*vec3(420.,420.,420.)));
float tg=smoothstep(.012,.010,abs(x))*step(-.02,t)*step(t,.062)*step(-.79,R.y); kn=mix(kn,vec3(.085,.09,.10),tg*.8); float lz=step(abs(x),.021)*step(-.012,t)*step(t,.058)*step(-.785,R.y); kn=mix(kn,vec3(.55),lz*step(.60,fract(t*72.)));
kn*=mix(1.,.62,smoothstep(.0016,.0006,abs(t-.078-.6*x*x*8.))*step(-.80,R.y)); kn=mix(kn,kn*.7,step(t,-.085)*step(-.795,R.y));
diffuseColor.rgb=mix(kn,vec3(.56,.57,.59),so); gR=-.15*so;`),
    5: mk({ color: 0xffffff, roughness: 0.62 }, `float d=hairD(R); float n=nz3(R*vec3(420.,120.,420.)); if(d<.004*n) discard; diffuseColor.rgb=vec3(.020,.0125,.0085)*(.55+.95*n);`, `{float h=nz3(vR*vec3(520.,130.,300.));vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);vec3 c1=cross(dy,normal),c2=cross(normal,dx);float d=dot(dx,c1);normal=normalize(abs(d)*normal-.0035*sign(d)*(dFdx(h)*c1+dFdy(h)*c2));}`),
    6: mk({ color: 0xffffff, roughness: 0.8 }, `float d=beardD(R); float n=nz3(R*vec3(620.,260.,620.)); if(d<.0035*n) discard; diffuseColor.rgb=vec3(.024,.0145,.0095)*(.5+1.*n);`, `{float h=nz3(vR*vec3(700.,260.,500.));vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);vec3 c1=cross(dy,normal),c2=cross(normal,dx);float d=dot(dx,c1);normal=normalize(abs(d)*normal-.0030*sign(d)*(dFdx(h)*c1+dFdy(h)*c2));}`),
    7: mk({ color: 0xffffff, roughness: 0.12 }, `float e=length(vec2(a-.0290,R.y-.8222)); vec3 w=vec3(.62,.58,.55); vec3 ir=mix(vec3(.030,.016,.010),vec3(.13,.065,.03),smoothstep(.0022,.0056,e)); diffuseColor.rgb=mix(ir,w,smoothstep(.0060,.0067,e)); if(e<.0025) diffuseColor.rgb=vec3(.004); if(R.z<.128) diffuseColor.rgb=w;`),
    9: mk({ color: 0xffffff, roughness: 0.8, side: THREE.DoubleSide }, `diffuseColor.rgb=vec3(.010);`)
  }; M[8] = M[7];
  const ms = [], gr = new THREE.Group(); m.groups.forEach(([id, st, c]) => { const q = new THREE.BufferGeometry(); Object.keys(g.attributes).forEach((k) => q.setAttribute(k, g.attributes[k])); q.setIndex(g.index); q.setDrawRange(st, c); const s = new THREE.SkinnedMesh(q, M[id]); s.frustumCulled = false; s.castShadow = id < 7; s.receiveShadow = true; s.bind(F.mesh.skeleton, F.mesh.bindMatrix); gr.add(s); ms.push(s); });
  scene.add(gr); return gr;
}
