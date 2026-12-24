// Paysage : route, savane, monuments, ciel. Tout défile vers l'arrière du car.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

let graine = 99; const R = (a = 0, b = 1) => { graine = (graine * 16807) % 2147483647; return a + (graine / 2147483647) * (b - a); };
const M = (x = 0, y = 0, z = 0, sx = 1, sy = sx, sz = sx, ry = 0, rz = 0) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, rz)), new THREE.Vector3(sx, sy, sz));
class Lot {
  constructor() { this.g = []; }
  plus(geo, col, m) { let g = geo.index ? geo.toNonIndexed() : geo.clone(); if (m) g.applyMatrix4(m); g.deleteAttribute('uv'); g.computeVertexNormals(); const n = g.attributes.position.count, c = new THREE.Color(col), a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); this.g.push(g); return this; }
  fin() { return mergeGeometries(this.g); }
}
const cyl = (a, b, h, n = 7) => new THREE.CylinderGeometry(a, b, h, n).translate(0, h / 2, 0), boule = d => new THREE.IcosahedronGeometry(1, d), boite = (x, y, z) => new THREE.BoxGeometry(x, y, z).translate(0, y / 2, 0);
const mat = new THREE.MeshLambertMaterial({ vertexColors: true });

function acacia() { const l = new Lot(); l.plus(cyl(.12, .22, 2.6), '#5b3d2a', M(0, 0, 0, 1, 1, 1, 0, .12)); l.plus(cyl(.07, .12, 2), '#5b3d2a', M(-.3, 2.3, 0, 1, 1, 1, 0, .75)); l.plus(cyl(.07, .12, 1.9), '#5b3d2a', M(-.3, 2.3, 0, 1, 1, 1, 0, -.6)); [[-1.7, 3.9, 0, 1.7], [.9, 4.1, .4, 1.9], [-.2, 4.5, -.6, 2.1], [-.4, 4.0, 1, 1.5]].forEach(([x, y, z, s], i) => l.plus(boule(1), i % 2 ? '#6f8a35' : '#5c7a2f', M(x, y, z, s, s * .28, s * .9, i))); return l.fin(); }
function karite() { const l = new Lot(); l.plus(cyl(.2, .32, 2), '#4e3525'); [[0, 3.2, 0, 1.7], [1, 2.8, .4, 1.2], [-1, 2.9, -.3, 1.25], [.1, 4.1, .2, 1.2]].forEach(([x, y, z, s], i) => l.plus(boule(1), i % 2 ? '#4a7a35' : '#3f6b30', M(x, y, z, s, s * .85, s, i))); return l.fin(); }
function baobab() { const l = new Lot(); l.plus(cyl(.85, 1.35, 4.2, 10), '#8a6a55'); for (let i = 0; i < 7; i++) { const a = i * .9; l.plus(cyl(.1, .34, 2.6), '#8a6a55', new THREE.Matrix4().makeRotationY(a).multiply(M(.3, 3.9, 0, 1, 1, 1, 0, -.75))); l.plus(boule(1), '#6d8a3b', M(Math.cos(a) * 2.2, 6, -Math.sin(a) * 2.2, .95, .5, .95)); } return l.fin(); }
function herbe() { const l = new Lot(); for (let i = 0; i < 6; i++) l.plus(new THREE.ConeGeometry(.05, .8, 3).translate(0, .4, 0), i % 2 ? '#d8b25a' : '#b99542', M(R(-.2, .2), 0, R(-.2, .2), 1, R(.7, 1.3), 1, R(0, 6), R(-.4, .4))); return l.fin(); }
function termitiere() { const l = new Lot(); l.plus(new THREE.ConeGeometry(.6, 2, 7).translate(0, 1, 0), '#a8502b'); l.plus(new THREE.ConeGeometry(.4, 1.3, 6).translate(0, .6, 0), '#9a4726', M(.5, 0, .2)); return l.fin(); }
function palmier() { const l = new Lot(); for (let i = 0; i < 6; i++) l.plus(cyl(.13, .16, 1.15), '#8a6d50', M(Math.sin(i * .16) * i * .18, i * 1.1, 0, 1, 1, 1, 0, -i * .045)); for (let i = 0; i < 9; i++) { const g = new THREE.PlaneGeometry(3, .55, 6, 1).rotateX(-Math.PI / 2).translate(1.5, 0, 0), p = g.attributes.position; for (let j = 0; j < p.count; j++) p.setY(j, .5 * Math.sin(p.getX(j) * .9) - p.getX(j) ** 2 * .16); l.plus(g, i % 2 ? '#3f8a46' : '#58a052', M(.85, 6.7, 0, 1, 1, 1, i * .7)); const h = g.clone(); h.index.array.reverse(); l.plus(h, '#2f6e38', M(.85, 6.69, 0, 1, 1, 1, i * .7)); } return l.fin(); }

const ZT = [-4, 0, 1, -3, 1, -1, 0, -4];
const REPERES = {
  ouaga() { // Mémorial aux Héros nationaux
    const l = new Lot(), c = '#e9d3a8', o = '#d79c55';
    for (let i = 0; i < 4; i++) { const f = new THREE.Shape(); f.moveTo(11, 0); f.quadraticCurveTo(4.6, 3, 3.2, 13); f.lineTo(1.4, 13); f.quadraticCurveTo(2.4, 3.5, 7.6, 0); f.closePath(); l.plus(new THREE.ExtrudeGeometry(f, { depth: 2.4, bevelEnabled: false, curveSegments: 10 }).translate(0, 0, -1.2), i % 2 ? c : '#f3e2bd', M(0, 0, 0, 1, 1, 1, i * Math.PI / 2 + Math.PI / 4)); }
    l.plus(cyl(6.4, 5.4, 1.6, 24), o, M(0, 6.6, 0)); l.plus(cyl(5.2, 5.2, .5, 24), '#fff1cf', M(0, 8.2, 0)); l.plus(cyl(2.2, 2.8, 13, 12), c, M(0, 5, 0)); l.plus(cyl(5, 2.4, 1.9, 24), c, M(0, 15.5, 0)); l.plus(cyl(3.1, 3.1, 1.6, 18), '#8b5a3a', M(0, 17.4, 0)); l.plus(boule(3), '#d9b777', M(0, 19.4, 0, 2.2)); l.plus(cyl(.05, .25, 5), '#c9a45e', M(0, 21.3, 0)); return l.fin();
  },
  bobo() { // Grande mosquée, banco et torons
    const l = new Lot(), b = '#e2cba0', d = '#5a3d28';
    const cone = (x, z, h, r) => { l.plus(new THREE.CylinderGeometry(r * .12, r, h, 10).translate(0, h / 2, 0), b, M(x, 0, z)); for (let y = 1.6; y < h - 1; y += 1.35) for (let i = 0; i < 6; i++) { const a = i * 1.047 + y, rr = r * (1 - y / h * .88); l.plus(new THREE.CylinderGeometry(.07, .07, 1, 4).rotateZ(Math.PI / 2), d, M(x + Math.cos(a) * (rr + .3), y, z - Math.sin(a) * (rr + .3), 1, 1, 1, a)); } };
    l.plus(boite(26, 4.6, 10), '#d9bf92'); for (let i = 0; i < 10; i++) { cone(-12.4 + i * 2.75, 5.2, i % 3 ? 6.6 : 8.2, 1.05); } cone(4, 0, 17, 3); cone(-9, 0, 11.5, 2.3); cone(12, -1, 9.5, 1.9); return l.fin();
  },
  banfora() { // Dômes de Fabédougou et cascade
    const l = new Lot(); const dome = (x, z, h, r) => { const n = Math.round(h / .7); for (let i = 0; i < n; i++) { const t = i / n, rr = r * Math.sqrt(1 - t * t * .93) * (i % 2 ? 1 : .94); l.plus(cyl(rr * .97, rr, h / n, 14), i % 2 ? '#8f8272' : '#6f6458', M(x, i * h / n, z)); } };
    [[-15, 2, 8, 5], [-7, -5, 12, 6], [16, -3, 10, 6], [22, 3, 6.5, 4.4], [9, -9, 14, 6.5]].forEach(v => dome(...v));
    for (let i = 0; i < 5; i++) l.plus(boite(13 - i * 1.6, 1.8, 7), i % 2 ? '#7d5f49' : '#6a4f3d', M(1.5, i * 1.8, -4 - i * .4)); for (let i = 0; i < 5; i++) l.plus(boite(4.4 - i * .5, 1.9, .3), i % 2 ? '#eafaff' : '#c5ebf5', M(1.5, i * 1.8, -.3 - i * .4)); l.plus(cyl(7, 7.4, .12, 24), '#5fc0d3', M(1.5, .1, 4)); return l.fin();
  },
  abidjan() { // Plateau, pont et lagune
    const l = new Lot(); [[-22, 13, 5], [-16, 21, 5.4], [-10, 16, 5], [2, 27, 6], [9, 19, 5], [15, 24, 5.5], [21, 15, 5], [27, 11, 5]].forEach(([x, h, w], i) => { l.plus(boite(w, h, w), ['#394a63', '#4a5f7d', '#2f3e55'][i % 3], M(x, 0, ZT[i])); });
    l.plus(new THREE.ConeGeometry(6.4, 13, 4).translate(0, 6.5, 0), '#5b6d84', M(-4, 0, 5, 1, 1, 1, .78)); l.plus(boite(90, .5, 2.4), '#cfd3d6', M(0, 2.5, 13)); for (let i = -7; i < 8; i++) l.plus(boite(.8, 2.6, 1.6), '#aab0b5', M(i * 6, 0, 13)); return l.fin();
  },
  lome() { const l = new Lot(); [[-10, 9, 6], [-3, 15, 6], [12, 7, 9]].forEach(([x, h, w], i) => l.plus(boite(w, h, 5), ['#f2ead9', '#e7d6bb', '#fff6e6'][i], M(x, 0, -4))); return l.fin(); }
};

function texSol() { const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#d8d8d8'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 5200; i++) { const v = R(150, 255) | 0; g.fillStyle = `rgba(${v},${v},${v},${R(.05, .3)})`; const s = R(1, 9), x = R(0, 512), y = R(0, 512); g.beginPath(); g.ellipse(x, y, s * 1.8, s, 0, 0, 7); g.fill(); } const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t; }
function texRoute() { const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#4b484a'; g.fillRect(0, 0, 1024, 512); for (let i = 0; i < 9000; i++) { const v = R(40, 130) | 0; g.fillStyle = `rgba(${v},${v},${v},.35)`; g.fillRect(R(0, 1024), R(0, 512), 2, 2); } g.fillStyle = 'rgba(20,18,20,.25)'; [90, 178, 330, 420].forEach(y => g.fillRect(0, y, 1024, 34)); g.fillStyle = '#f1ede2'; g.fillRect(0, 22, 1024, 9); g.fillRect(0, 481, 1024, 9); g.fillRect(120, 251, 400, 10); const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t; }

const C = h => new THREE.Color(h), V = (x, y, z) => new THREE.Vector3(x, y, z);
export const AMBIANCES = {
  matin:   { haut: C('#4db4ea'), bas: C('#fff0cb'), soleil: C('#ffe3b0'), ps: V(14, 15, 16), is: 3.0, hc: C('#cfe8ff'), hs: C('#c9784a'), ih: 1.35, sol: C('#d9713a'), env: .5, nuit: 0 },
  jour:    { haut: C('#2f8fcf'), bas: C('#e4f3fa'), soleil: C('#fff3da'), ps: V(6, 20, 13), is: 3.2, hc: C('#dff0ff'), hs: C('#c58255'), ih: 1.6, sol: C('#d17a47'), env: .55, nuit: 0 },
  bobo:    { haut: C('#e8743a'), bas: C('#ffd58a'), soleil: C('#ffc477'), ps: V(-10, 9, 15), is: 3.0, hc: C('#ffd9ae'), hs: C('#a4512c'), ih: 1.3, sol: C('#c9602f'), env: .45, nuit: .1 },
  bord:    { haut: C('#e98a4c'), bas: C('#ffe0a6'), soleil: C('#ffd6a0'), ps: V(-8, 8, 15), is: 3.4, hc: C('#fff1dc'), hs: C('#d9b596'), ih: 2.3, sol: C('#cf7a45'), env: .75, nuit: 0 },
  banfora: { haut: C('#3aa6c9'), bas: C('#e6f7dd'), soleil: C('#fff6d8'), ps: V(8, 18, 12), is: 3.0, hc: C('#e2f7ff'), hs: C('#7b9a4a'), ih: 1.7, sol: C('#8fae52'), env: .55, nuit: 0 },
  abidjan: { haut: C('#1d1b4b'), bas: C('#f0806a'), soleil: C('#ffb08a'), ps: V(-12, 8, 14), is: 1.5, hc: C('#8f8fd0'), hs: C('#5a3b46'), ih: 1.25, sol: C('#6b5a55'), env: .5, nuit: .85 },
  lome:    { haut: C('#1c93c4'), bas: C('#d6f6f1'), soleil: C('#fffbe6'), ps: V(9, 19, 12), is: 3.2, hc: C('#dcfbff'), hs: C('#cbb27c'), ih: 1.7, sol: C('#ecd29a'), env: .55, nuit: 0 },
  nuit:    { haut: C('#0b1030'), bas: C('#57405f'), soleil: C('#9db4ff'), ps: V(8, 14, 14), is: 1.1, hc: C('#5a6bb0'), hs: C('#4a3a48'), ih: 1.35, sol: C('#8a6a62'), env: .34, nuit: 1 }
};

export function creerMonde(scene, leger) {
  const etat = {}; for (const k in AMBIANCES.matin) { const v = AMBIANCES.matin[k]; etat[k] = v.clone ? v.clone() : v; }
  const ciel = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { haut: { value: etat.haut }, bas: { value: etat.bas }, sol: { value: etat.soleil }, dir: { value: V(0, 1, 0) }, nuit: { value: 0 } },
    vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 d;uniform vec3 haut,bas,sol,dir;uniform float nuit;
      float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
      void main(){vec3 n=normalize(d);float y=max(n.y,0.);vec3 c=mix(bas,haut,pow(smoothstep(0.,.62,y),.62));float s=max(dot(n,normalize(dir)),0.);c+=sol*(pow(s,420.)*1.4+pow(s,9.)*.2)*(1.-nuit*.75);
      vec2 g=vec2(atan(n.z,n.x)*95.,asin(n.y)*95.);vec2 id=floor(g);float a1=h(vec3(id,1.)),a2=h(vec3(id,2.));float e=step(.965,h(vec3(id,3.)))*smoothstep(.13*a1+.05,0.,length(fract(g)-.2-.6*vec2(a1,a2)));c+=e*nuit*smoothstep(.12,.4,y)*vec3(.9);gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
      }` }));
  scene.add(ciel); scene.fog = new THREE.Fog(etat.bas, 45, 190);
  const soleil = new THREE.DirectionalLight(0xffffff, 3); soleil.castShadow = true; soleil.shadow.mapSize.setScalar(leger ? 1024 : 2048); Object.assign(soleil.shadow.camera, { left: -11, right: 11, top: 9, bottom: -7, near: 1, far: 60 }); soleil.shadow.bias = -.0004; soleil.shadow.normalBias = .03; soleil.shadow.radius = 5; scene.add(soleil, soleil.target);
  const hemi = new THREE.HemisphereLight(0xffffff, 0xffffff, 1.4); scene.add(hemi);
  const ts = texSol(); ts.repeat.set(50, 50); const sol = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), new THREE.MeshLambertMaterial({ map: ts, color: etat.sol })); sol.rotation.x = -Math.PI / 2; sol.position.y = -.03; sol.receiveShadow = true; scene.add(sol);
  const tr = texRoute(); tr.repeat.set(50, 1); tr.anisotropy = 8; const route = new THREE.Mesh(new THREE.PlaneGeometry(600, 9), new THREE.MeshStandardMaterial({ map: tr, roughness: .95 })); route.rotation.x = -Math.PI / 2; route.position.set(0, 0, -1.9); route.receiveShadow = true; scene.add(route);

  // savane : trois tronçons identiques qui se relaient
  const LONG = 150, tron = [new THREE.Group(), new THREE.Group(), new THREE.Group()], faune = new THREE.Group(); scene.add(faune);
  const o = new THREE.Object3D(), semer = (geo, n, zmin, zmax, smin, smax, dansPalmes) => { const pts = []; for (let i = 0; i < n; i++) { const c = R() > .3 ? -1 : 1; let z = c * R(zmin, zmax) + (c < 0 ? -2 : 2); if (c > 0 && smax > .95 && z < 30) z = -Math.abs(z) - 4; o.position.set(R(0, LONG), 0, z); o.rotation.y = R(0, 6); o.scale.setScalar(R(smin, smax)); o.updateMatrix(); pts.push(o.matrix.clone()); }
    tron.forEach(t => { const m = new THREE.InstancedMesh(geo, mat, n); pts.forEach((p, i) => m.setMatrixAt(i, p)); m.frustumCulled = false; m.userData.palme = dansPalmes; t.add(m); }); };
  const q = leger ? .55 : 1;
  semer(acacia(), 22 * q | 0, 12, 95, .8, 1.7, false); semer(karite(), 16 * q | 0, 14, 95, .7, 1.4, false); semer(baobab(), 5, 22, 80, .9, 1.4, false); semer(herbe(), 260 * q | 0, 4.5, 34, .5, .95); semer(termitiere(), 12 * q | 0, 8, 45, .5, .9, false); semer(palmier(), 16, 13, 60, .8, 1.3, true);
  tron.forEach(t => faune.add(t));
  // bornes et glissières proches : donnent la vitesse
  const lb = new Lot(); for (let i = 0; i < 15; i++) lb.plus(boite(.14, .75, .14), i % 5 ? '#f3efe6' : '#e3140c', M(i * 10, 0, -7.2)); const gb = lb.fin(); tron.forEach(t => t.add(new THREE.Mesh(gb, mat)));
  // collines
  const lc = new Lot(); for (let i = 0; i < 18; i++) { const a = i / 18 * 6.28; lc.plus(boule(2), '#8c6a62', M(Math.cos(a) * 175, -3, Math.sin(a) * 175, R(30, 55), R(8, 19), R(20, 30), a)); } scene.add(new THREE.Mesh(lc.fin(), mat));
  // mer et lagune
  const mer = new THREE.Mesh(new THREE.PlaneGeometry(500, 130), new THREE.MeshStandardMaterial({ color: 0x1fa3b8, roughness: .18, metalness: .1, transparent: true, opacity: 0 })); mer.rotation.x = -Math.PI / 2; mer.position.set(0, .02, -91); mer.visible = false; scene.add(mer);
  // monuments
  const lampes = new THREE.MeshLambertMaterial({ vertexColors: true, emissive: 0x000000 }), reperes = {};
  for (const k in REPERES) { const m = new THREE.Mesh(REPERES[k](), k === 'abidjan' ? lampes : mat); m.position.set(47, -40, -42); m.visible = false; m.rotation.y = -.42; m.userData.h = 0; scene.add(m); reperes[k] = m; }
  { const pts = []; const m = reperes.abidjan; [[-22, 13], [-16, 21], [-10, 16], [2, 27], [9, 19], [15, 24], [21, 15], [27, 11]].forEach(([x, h], n) => { for (let y = 1.4; y < h - 1; y += 1.5) for (let i = -2; i < 3; i++) if (R() > .35) pts.push(M(x + i * .92, y, ZT[n] + [5, 5.4, 5, 6, 5, 5.5, 5, 5][n] / 2 + .06)); }); const f = new THREE.InstancedMesh(new THREE.PlaneGeometry(.5, .8), new THREE.MeshBasicMaterial({ color: 0xffd58a }), pts.length); pts.forEach((p, i) => f.setMatrixAt(i, p)); m.add(f); }
  // poussière de latérite
  const NP = leger ? 60 : 130, pp = new Float32Array(NP * 3), pv = Array.from({ length: NP }, () => [R(), R(-1.4, 1.4), R(.3, 1.4), R(.5, 1)]); const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pp, 3));
  const cd = document.createElement('canvas'); cd.width = cd.height = 64; { const g = cd.getContext('2d'), d = g.createRadialGradient(32, 32, 0, 32, 32, 32); d.addColorStop(0, 'rgba(255,255,255,.5)'); d.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = d; g.fillRect(0, 0, 64, 64); }
  const poussiere = new THREE.Points(pg, new THREE.PointsMaterial({ map: new THREE.CanvasTexture(cd), size: 1.7, transparent: true, opacity: .3, depthWrite: false, color: 0xe0a06a })); poussiere.frustumCulled = false; scene.add(poussiere);

  let cible = AMBIANCES.matin, repere = null, palmes = false;
  return {
    etat, sansOmbre() { soleil.castShadow = false; },
    ambiance(nom, rep) { cible = AMBIANCES[nom] || cible; repere = rep || null; palmes = rep === 'lome' || rep === 'abidjan'; },
    maj(d, dt, vit) {
      const k = 1 - Math.exp(-dt * 2.6); for (const c in etat) { if (etat[c].isColor) etat[c].lerp(cible[c], k); else if (etat[c].isVector3) etat[c].lerp(cible[c], k); else etat[c] += (cible[c] - etat[c]) * k; }
      scene.fog.color.copy(etat.bas); soleil.color.copy(etat.soleil); soleil.intensity = etat.is; soleil.position.copy(etat.ps); hemi.color.copy(etat.hc); hemi.groundColor.copy(etat.hs); hemi.intensity = etat.ih; scene.environmentIntensity = etat.env;
      ciel.material.uniforms.dir.value.copy(etat.ps); ciel.material.uniforms.nuit.value = etat.nuit; sol.material.color.copy(etat.sol); poussiere.material.color.copy(etat.sol).lerp(etat.bas, .35);
      ts.offset.x = (d / 12) % 1; tr.offset.x = (d / 12) % 1;
      const dec = d % LONG; tron.forEach((t, i) => t.position.x = (i - 1) * LONG - dec + LONG * .0);
      tron.forEach(t => t.children.forEach(m => { if (m.userData.palme === true) m.visible = palmes; else if (m.userData.palme === false) m.visible = !palmes; }));
      for (const n in reperes) { const m = reperes[n], v = n === repere ? 1 : 0; m.userData.h += (v - m.userData.h) * (1 - Math.exp(-dt * (v ? 2.4 : 6))); m.visible = m.userData.h > .01; m.position.y = -34 * (1 - m.userData.h); }
      const e = palmes ? .95 : 0; mer.material.opacity += (e - mer.material.opacity) * k; mer.visible = mer.material.opacity > .01; mer.material.color.set(repere === 'abidjan' ? 0x35406e : 0x1fa3b8);
      for (let i = 0; i < NP; i++) { const [a, z, h, s] = pv[i], t = (a + d * .055 * s) % 1; pp[i * 3] = -4.5 - t * 11; pp[i * 3 + 1] = .15 + t * h; pp[i * 3 + 2] = z * (1 + t * .8); } pg.attributes.position.needsUpdate = true; poussiere.material.opacity = .26 * vit;
    }
  };
}
