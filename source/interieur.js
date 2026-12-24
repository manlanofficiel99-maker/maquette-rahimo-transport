// Cabine du G8, d'après les photos : fauteuils rouge et gris, écrans aux dossiers, sol en bois, rideaux.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const SOL = 1.3, NOIR = '#25262b', GRIS = '#93989c', CLAIR = '#b4b8ba', ROUGE = '#b02a22', VELOURS = '#596166', PAROI = '#c6c0b4';
const M = (x = 0, y = 0, z = 0, rz = 0, ry = 0, rx = 0) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(1, 1, 1));
const toile = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const tex = c => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };

export function creerInterieur({ leger, mot }) {
  const objet = new THREE.Group(); objet.visible = false;
  const seg = leger ? 1 : 2;
  const peint = (g, col, m) => { if (g.index) g = g.toNonIndexed(); if (m) g.applyMatrix4(m); g.deleteAttribute('uv'); const n = g.attributes.position.count, c = new THREE.Color(col), a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
  const doux = (x, y, z, r = .04) => new RoundedBoxGeometry(x, y, z, seg, Math.min(r, x / 2.01, y / 2.01, z / 2.01));
  const cuir = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .62 }), mur = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .85, side: THREE.DoubleSide });

  // fauteuil, tourné vers l'avant (+x)
  const incl = M(-.2, .46, 0, .2), d = (x, y, z, rz) => incl.clone().multiply(M(x, y, z, rz));
  const siege = mergeGeometries([
    peint(doux(.32, .3, .34), NOIR, M(0, .16, 0)), peint(doux(.56, .17, .47, .07), GRIS, M(.04, .41, 0)), peint(doux(.44, .06, .22), ROUGE, M(.05, .485, 0)), peint(doux(.1, .3, .4, .04), ROUGE, M(.33, .27, 0, .5)),
    peint(doux(.14, .82, .48, .06), NOIR, d(0, .42, 0)), peint(doux(.08, .56, .43, .035), GRIS, d(.06, .37, 0)), peint(doux(.07, .25, .29, .03), ROUGE, d(.085, .5, 0)), peint(doux(.07, .22, .29, .03), ROUGE, d(.085, .24, 0)),
    peint(doux(.17, .22, .45, .075), VELOURS, d(.03, .84, 0)), ...[1, -1].map(s => peint(doux(.14, .19, .13, .06), '#8d969a', d(.11, .83, s * .18))),
    ...[1, -1].flatMap(s => [peint(doux(.44, .075, .06, .03), NOIR, M(.03, .66, s * .245)), peint(doux(.4, .3, .035, .015), CLAIR, M(.02, .48, s * .245))])
  ]);
  const places = []; for (let r = 0; r < 9; r++) [-.93, -.44, .44, .93].forEach(z => places.push([-5.1 + r, z]));
  const sieges = new THREE.InstancedMesh(siege, cuir, places.length); sieges.receiveShadow = true; sieges.frustumCulled = false;
  // écrans : l'accueil jaune et rouge de Rahimo
  const [ce, g] = toile(512, 320); g.fillStyle = '#ffd800'; g.fillRect(0, 0, 512, 320); g.fillStyle = '#e3140c'; g.beginPath(); g.moveTo(0, 240); g.lineTo(512, 190); g.lineTo(512, 320); g.lineTo(0, 320); g.fill(); g.drawImage(mot, 106, 50, 300, 114);
  g.fillStyle = '#fff'; [0, 1, 2, 3].forEach(i => { g.beginPath(); g.roundRect(100 + i * 82, 246, 60, 46, 9); g.fill(); }); g.fillStyle = '#e3140c'; g.beginPath(); g.moveTo(122, 256); g.lineTo(144, 269); g.lineTo(122, 282); g.fill(); g.fillRect(200, 258, 30, 22); g.beginPath(); g.arc(294, 269, 13, 0, 7); g.fill(); g.fillRect(363, 262, 26, 4); g.fillRect(363, 272, 26, 4);
  const ecrans = new THREE.InstancedMesh(new THREE.PlaneGeometry(.31, .195).rotateY(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: tex(ce) }), places.length); ecrans.frustumCulled = false;
  const cadres = new THREE.InstancedMesh(peint(doux(.03, .25, .37, .012), '#0c0c0e'), cuir, places.length); cadres.frustumCulled = false;
  places.forEach(([x, z], i) => { const b = M(x, SOL, z); sieges.setMatrixAt(i, b); cadres.setMatrixAt(i, b.clone().multiply(d(-.07, .6, 0))); ecrans.setMatrixAt(i, b.clone().multiply(d(-.088, .6, 0))); });
  objet.add(sieges, cadres, ecrans);

  // coque : parois, montants, porte-bagages, rideaux, tableau de bord
  const c = [], B = (x, y, z, col, px, py, pz, r) => c.push(peint(r ? doux(x, y, z, r) : new THREE.BoxGeometry(x, y, z), col, M(px, py, pz)));
  const montants = [5.05, 3.25, 1.45, -.35, -2.15, -3.95, -5.05];
  [1, -1].forEach(s => {
    B(11.7, .98, .05, PAROI, -.55, 1.78, s * 1.24); B(11.7, .5, .05, PAROI, -.55, 3.62, s * 1.24); B(1.35, 2.5, .05, PAROI, -5.72, 2.5, s * 1.24); B(11.4, .05, .09, NOIR, -.55, 2.28, s * 1.2, .02);
    montants.forEach(x => B(.12, 1.2, .07, '#8c8a86', x, 2.82, s * 1.23, .02));
    B(9.9, .3, .46, '#d9d4c8', -1.2, 3.52, s * .99, .11); B(9.9, .05, .1, NOIR, -1.2, 3.38, s * .8, .02);
    montants.slice(1).forEach(x => { const r = new THREE.PlaneGeometry(.36, 1.12, 22, 1), p = r.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 62) * .028); r.computeVertexNormals(); c.push(peint(r, '#7f8288', M(x, 2.83, s * 1.15))); });
    c.push(peint(new THREE.BoxGeometry(.09, 2.3, .09), NOIR, M(6.05, 2.75, s * 1.16, .42)));
  });
  B(12.3, .06, 2.5, '#e9e2d2', -.2, 3.84, 0); B(.06, 2.6, 2.5, PAROI, -6.38, 2.55, 0);
  B(.7, .55, 2.4, '#2c2d31', 6.35, 1.62, 0, .12); B(.5, .16, .9, '#3a3b40', 6.1, 1.95, -.65, .06); B(.5, .42, 2.35, '#34353a', 5.55, 3.62, 0, .1); B(1.7, .06, 2.45, '#2a2b2e', 5.9, 1.27, 0);
  c.push(peint(new THREE.TorusGeometry(.25, .022, 8, 30), '#101013', M(5.78, 2.14, -.65, .5, Math.PI / 2)));
  const coque = new THREE.Mesh(mergeGeometries(c), mur); coque.castShadow = coque.receiveShadow = true; objet.add(coque);
  const chauffeur = new THREE.Mesh(siege, cuir); chauffeur.position.set(5.05, SOL, -.65); objet.add(chauffeur);

  // plancher bois
  const [cb, b] = toile(1024, 256); const tons = ['#7a5f4c', '#6b5241', '#856a55', '#735947']; for (let y = 0; y < 8; y++) for (let x = -1; x < 4; x++) { const x0 = x * 300 + (y * 137) % 300; b.fillStyle = tons[(x * 3 + y * 5 + 8) % 4]; b.fillRect(x0, y * 32, 298, 31); b.strokeStyle = 'rgba(40,24,14,.2)'; for (let i = 0; i < 5; i++) { b.beginPath(); b.moveTo(x0, y * 32 + 4 + i * 6); b.lineTo(x0 + 298, y * 32 + 5 + i * 5.5); b.stroke(); } }
  const tb = tex(cb); tb.wrapS = THREE.RepeatWrapping; tb.repeat.x = 3.4; const sol = new THREE.Mesh(new THREE.PlaneGeometry(11.6, 2.46), new THREE.MeshStandardMaterial({ map: tb, roughness: .5 })); sol.rotation.x = -Math.PI / 2; sol.position.set(-.55, SOL, 0); sol.receiveShadow = true; objet.add(sol);

  // lumières : plafonnier chaud, filets, liseuses, girouette intérieure
  const lum = (col, geos) => objet.add(new THREE.Mesh(mergeGeometries(geos), new THREE.MeshBasicMaterial({ color: col })));
  lum('#fff0cf', [new THREE.BoxGeometry(9.8, .02, .5).translate(-1.2, 3.8, 0)]);
  lum('#ffd23c', [1, -1].map(s => new THREE.BoxGeometry(9.8, .02, .025).translate(-1.2, 3.36, s * .735)));
  lum('#dff0ff', places.map(([x, z]) => new THREE.CylinderGeometry(.028, .028, .012, 10).translate(x + .1, 3.365, Math.sign(z) * (Math.abs(z) > .6 ? 1.06 : .93))));
  const [cg, h] = toile(1024, 128); h.fillStyle = '#050505'; h.fillRect(0, 0, 1024, 128); h.fillStyle = '#ffc02e'; h.textAlign = 'center'; h.textBaseline = 'middle'; h.font = '800 76px Archivo, Arial'; h.fillText('BIENVENUE À BORD', 512, 68);
  const pan = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .1875), new THREE.MeshBasicMaterial({ map: tex(cg) })); pan.rotation.y = -Math.PI / 2; pan.position.set(5.29, 3.6, 0); objet.add(pan);
  return objet;
}
