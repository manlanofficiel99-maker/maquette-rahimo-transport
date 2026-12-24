// Cabine du G8, modelée d'après les photos de Rahimo : fauteuils à oreilles, coques grises,
// écrans aux dossiers, gorges lumineuses, rideaux gris, plancher bois.
import * as THREE from 'three';
import { mergeGeometries, toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { creerVoyageurs } from './voyageurs.js';

export const SOL = 1.3;
const NOIR = '#2b2c31', LISSE = '#1b1b1f', DOUBLURE = '#8b8f92', ROUGE = '#a32c26', COQUE = '#a9aeb2', CREUX = '#989da2', VELOURS = '#5d666c', OREILLE = '#87919a', PIED = '#39434a', PAROI = '#d3cec3', FIL = '#b8343a';
export const M = (x = 0, y = 0, z = 0, rz = 0, ry = 0, rx = 0, s = 1) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(s, s, s));
const toile = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const tex = c => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
export const peint = (g, col, m) => { if (g.index) g = g.toNonIndexed(); if (m) g.applyMatrix4(m); g.deleteAttribute('uv'); const n = g.attributes.position.count, c = new THREE.Color(col), a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };

export function creerInterieur({ leger, mot }) {
  const objet = new THREE.Group(); objet.visible = false;
  const seg = leger ? 1 : 2, V2 = (x, y) => new THREE.Vector2(x, y), V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const doux = (x, y, z, r = .04) => new RoundedBoxGeometry(x, y, z, r > .04 ? seg : 1, Math.min(r, x / 2.01, y / 2.01, z / 2.01));
  const bulle = (x, y, z) => new THREE.SphereGeometry(1, leger ? 10 : 14, leger ? 7 : 9).scale(x, y, z);
  // silhouette arrondie, extrudée avec un bord adouci
  const galbe = (pts, ep, bord, n = 20) => { const s = new THREE.Shape(new THREE.SplineCurve([...pts, pts[0]].map(p => V2(...p))).getPoints(leger ? 14 : n)); return toCreasedNormals(new THREE.ExtrudeGeometry(s, { depth: ep, bevelEnabled: true, bevelThickness: bord, bevelSize: bord, bevelOffset: -bord, bevelSegments: bord > .02 ? seg : 1, steps: 1 }).translate(0, 0, -ep / 2), .9); };
  const face = (pts, ep, bord) => galbe(pts, ep, bord).rotateY(Math.PI / 2);            // vu de face, épaisseur vers l'avant
  const fil = pts => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => V3(...p))), 8, .0034, 3);
  const mir = p => [...p, ...p.slice().reverse().map(([z, y]) => [-z, y])];
  const cuir = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .5 }), mur = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });

  // ---- un fauteuil, tourné vers l'avant (+x) ; d() suit l'inclinaison du dossier
  const incl = M(-.2, .46, 0, .2), d = (x, y, z, rz, ry, rx) => incl.clone().multiply(M(x, y, z, rz, ry, rx));
  const fauteuil = [
    peint(face(mir([[.18, 0], [.222, .12], [.236, .4], [.232, .62], [.205, .8], [.19, .92], [.12, .965]]), .07, .035), NOIR, d(0, 0, 0)),
    peint(face(mir([[.165, .03], [.178, .3], [.172, .56], [.15, .66]]), .03, .015), DOUBLURE, d(.075, 0, 0)),
    peint(face(mir([[.118, .345], [.128, .45], [.126, .585], [.09, .605]]), .03, .022), ROUGE, d(.1, 0, 0)),
    peint(face(mir([[.115, .05], [.122, .2], [.124, .31], [.09, .33]]), .03, .022), ROUGE, d(.1, 0, 0)),
    peint(doux(.17, .29, .33, .075), VELOURS, d(.045, .81, 0)),
    ...[1, -1].map(s => peint(bulle(.075, .125, .07), OREILLE, d(.105, .815, s * .165, .1, s * .35, s * .16))),
    ...(leger ? [] : [1, -1].map(s => peint(fil([[.078, .1, s * .2], [.085, .35, s * .213], [.085, .58, s * .205], [.07, .7, s * .185]]), FIL, d(0, 0, 0)))),
    // assise : socle noir, joues grises, bande rouge
    peint(doux(.56, .17, .47, .075), NOIR, M(.05, .4, 0)), peint(doux(.5, .07, .41, .034), DOUBLURE, M(.075, .47, 0)), peint(doux(.4, .03, .2, .014), ROUGE, M(.02, .502, 0)),
    peint(doux(.36, .3, .3, .05), PIED, M(-.02, .19, 0)), peint(doux(.46, .04, .34, .018), LISSE, M(0, .035, 0)),
    // dos : moquette, cadre de la tablette, bande basse
    peint(doux(.03, .46, .4, .014), '#303238', d(-.045, .24, 0)), peint(doux(.045, .3, .39, .02), LISSE, d(-.05, .67, 0)), peint(doux(.03, .245, .335, .012), '#0b0b0d', d(-.07, .665, 0)), peint(doux(.03, .05, .4, .012), '#77787b', d(-.055, .03, 0))
  ];
  const coque = [[-.23, .55], [-.02, .6], [.2, .585], [.315, .49], [.325, .3], [.27, .1], [.13, .05], [-.04, .1], [-.19, .3]];
  const panneau = (z, s) => [peint(galbe(coque, .03, .014), COQUE, M(0, 0, z)), peint(galbe(coque.map(([x, y]) => [.05 + (x - .05) * .68, .33 + (y - .33) * .62]), .012, .006), CREUX, M(0, 0, z + s * .018))];
  const accoudoir = (z, ep = .05) => [peint(galbe([[-.25, .56], [-.18, .635], [0, .675], [.2, .65], [.315, .565], [.315, .5], [.24, .515], [.08, .575], [-.12, .56]], ep, .02), NOIR, M(0, 0, z)), peint(doux(.07, .012, .034, .005), COQUE, M(.235, .622, z, -.6)), ...(leger ? [] : [1, -1].map(s => peint(fil([[-.18, .63, z + s * ep * .55], [0, .67, z + s * ep * .55], [.2, .645, z + s * ep * .55], [.3, .565, z + s * ep * .55]]), FIL)))];
  // une paire de fauteuils : coques à l'extérieur, console et porte-gobelets au milieu
  const E = .245, paire = mergeGeometries([
    ...[E, -E].flatMap(z => fauteuil.map(g => g.clone().applyMatrix4(M(0, 0, z)))),
    ...[1, -1].flatMap(s => [...panneau(s * (2 * E + .005), s), ...accoudoir(s * (2 * E - .005))]),
    ...accoudoir(0, .055), peint(doux(.5, .26, .06, .02), COQUE, M(.03, .43, 0)), peint(doux(.17, .12, .1, .03), COQUE, M(.36, .4, 0)),
    ...[.325, .395].map(x => peint(new THREE.CylinderGeometry(.03, .03, .006, 14), '#4b4f53', M(x, .462, 0)))
  ]);
  const rangs = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => i - 5.1), blocs = rangs.flatMap(x => [[x, -.685], [x, .685]]), places = blocs.flatMap(([x, z]) => [[x, z - E], [x, z + E]]);
  const inst = (g, m, n) => { const i = new THREE.InstancedMesh(g, m, n); i.frustumCulled = false; objet.add(i); return i; };
  // une rangée par objet : celles qui sont derrière la caméra ne sont pas dessinées
  rangs.forEach((x, r) => { const s = new THREE.InstancedMesh(paire, cuir, 2); [0, 1].forEach(i => s.setMatrixAt(i, M(0, 0, blocs[r * 2 + i][1]))); s.position.set(x, SOL, 0); s.computeBoundingSphere(); objet.add(s); });
  // repose-jambes : replié, ou déployé comme sur la photo du VVIP
  const VIDE = [2.9, .685 - E], deplie = (x, z) => Math.abs(x - VIDE[0]) < .01 && Math.abs(z - VIDE[1]) < .01;
  const repose = inst(mergeGeometries([peint(doux(.075, .4, .4, .03), NOIR), peint(doux(.03, .37, .36, .014), ROUGE, M(.034, 0, 0))]), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .28 }), places.length);
  places.forEach(([x, z], i) => repose.setMatrixAt(i, M(x, SOL, z).multiply(deplie(x, z) ? M(.47, .3, 0, 1.02) : M(.325, .25, 0, .1))));

  // écran : la vraie page d'accueil des tablettes (jaune, ruban bleu, bas rouge, quatre tuiles)
  const [ce, g] = toile(640, 420); g.fillStyle = '#08080a'; g.fillRect(0, 0, 640, 420); g.save(); g.beginPath(); g.rect(30, 20, 580, 350); g.clip();
  g.fillStyle = '#f2dc12'; g.fillRect(30, 20, 580, 350); g.fillStyle = '#b8261b'; g.beginPath(); g.moveTo(30, 285); g.bezierCurveTo(180, 300, 260, 215, 350, 225); g.lineTo(385, 300); g.lineTo(480, 262); g.lineTo(610, 240); g.lineTo(610, 370); g.lineTo(30, 370); g.fill();
  const ruban = (dy, col, l) => { g.strokeStyle = col; g.lineWidth = l; g.lineJoin = 'round'; g.beginPath(); g.moveTo(20, 276 + dy); g.bezierCurveTo(180, 290 + dy, 260, 208 + dy, 340, 216 + dy); g.lineTo(330, 300 + dy); g.lineTo(440, 250 + dy); g.lineTo(450, 290 + dy); g.lineTo(620, 236 + dy); g.stroke(); }; ruban(9, '#2b4a63', 20); ruban(0, '#5fa9d8', 17);
  g.drawImage(mot, 205, 62, 230, 88); g.fillStyle = '#7c1712'; g.font = '700 14px Archivo, Arial'; g.textAlign = 'center'; g.fillText('LE PLAISIR DE PRENDRE LA ROUTE', 320, 172);
  g.strokeStyle = g.fillStyle = '#fff'; ['MUSIQUE', 'FILMS', 'CARTE', 'ENQUÊTE'].forEach((n, i) => { const x = 72 + i * 134; g.lineWidth = 3; g.beginPath(); g.roundRect(x, 198, 94, 94, 9); g.stroke(); g.font = '700 13px Archivo, Arial'; g.fillText(n, x + 47, 280); g.lineWidth = 5; g.beginPath();
    if (i === 0) { g.arc(x + 47, 236, 19, Math.PI, 0); g.stroke(); g.fillRect(x + 24, 234, 9, 20); g.fillRect(x + 61, 234, 9, 20); } if (i === 1) { g.strokeRect(x + 27, 226, 40, 28); g.moveTo(x + 27, 220); g.lineTo(x + 66, 212); g.stroke(); } if (i === 2) { g.moveTo(x + 27, 252); g.lineTo(x + 27, 222); g.lineTo(x + 40, 216); g.lineTo(x + 54, 222); g.lineTo(x + 67, 216); g.lineTo(x + 67, 246); g.lineTo(x + 54, 252); g.lineTo(x + 40, 246); g.closePath(); g.stroke(); } if (i === 3) { g.strokeRect(x + 30, 212, 32, 42); g.moveTo(x + 38, 226); g.lineTo(x + 54, 226); g.moveTo(x + 38, 238); g.lineTo(x + 54, 238); g.stroke(); } });
  g.fillStyle = '#1b6fc0'; g.fillRect(58, 34, 9, 15); g.fillStyle = '#fff'; g.fillRect(67, 34, 9, 15); g.fillStyle = '#d3231a'; g.fillRect(76, 34, 9, 15); g.fillStyle = '#8fc6ea'; [150, 232, 314, 396].forEach(x => { g.beginPath(); g.arc(x, 41, 6, 0, 7); g.fill(); });
  g.restore(); g.fillStyle = '#d8dadd'; g.font = '800 18px Archivo, Arial'; g.fillText('ACTIA', 320, 401); g.fillStyle = '#777'; [500, 522].forEach(x => { g.beginPath(); g.arc(x, 395, 5, 0, 7); g.fill(); });
  const ecrans = inst(new THREE.PlaneGeometry(.315, .207).rotateY(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: tex(ce) }), places.length);
  // filet de rangement
  const [cf, f] = toile(256, 128); f.fillStyle = '#232428'; f.fillRect(0, 0, 256, 128); f.strokeStyle = '#0a0a0c'; f.lineWidth = 5; for (let i = -8; i < 20; i++) { f.beginPath(); f.moveTo(i * 18, 0); f.lineTo(i * 18 + 74, 128); f.moveTo(i * 18 + 74, 0); f.lineTo(i * 18, 128); f.stroke(); } f.fillStyle = '#4a4b50'; f.fillRect(0, 0, 9, 128); f.fillRect(247, 0, 9, 128);
  const filets = inst(new THREE.PlaneGeometry(.31, .14).rotateY(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: tex(cf) }), places.length);
  places.forEach(([x, z], i) => { const b = M(x, SOL, z); ecrans.setMatrixAt(i, b.clone().multiply(d(-.0865, .665, 0))); filets.setMatrixAt(i, b.clone().multiply(d(-.062, .39, 0))); });

  // ---- coque : parois, montants, coffres à bagages, rideaux, poste de conduite
  const c = [], B = (x, y, z, col, px, py, pz, r) => c.push(peint(r ? doux(x, y, z, r) : new THREE.BoxGeometry(x, y, z), col, M(px, py, pz)));
  const montants = [5.05, 3.25, 1.45, -.35, -2.15, -3.95, -5.05];
  // coffre : profil galbé, dessous gris foncé, lèvre claire
  const profil = [[1.22, 3.27], [1.0, 3.26], [.82, 3.31], [.735, 3.4], [.74, 3.5], [.8, 3.62], [.86, 3.8]], teinte = ['#a3adb7', '#98a2ac', '#8a939c', '#d9d6cd', '#e2ded4', '#e6e2d8'];
  [1, -1].forEach(s => {
    B(11.7, .98, .05, PAROI, -.55, 1.78, s * 1.24); B(11.7, .5, .05, '#84868a', -.55, 3.55, s * 1.24); B(1.35, 2.5, .05, PAROI, -5.72, 2.5, s * 1.24); B(11.4, .1, .08, '#7f7f80', -.55, 2.25, s * 1.2, .03); B(11.4, .1, .06, LISSE, -.55, 1.36, s * 1.2, .02);
    montants.forEach(x => B(.12, 1.2, .07, '#85868a', x, 2.82, s * 1.23, .02));
    for (let i = 0; i < 6; i++) { const [z0, y0] = profil[i], [z1, y1] = profil[i + 1], l = Math.hypot(z1 - z0, y1 - y0); c.push(peint(new THREE.PlaneGeometry(9.9, l), teinte[i], M(-1.2, (y0 + y1) / 2, s * (z0 + z1) / 2, 0, 0, Math.atan2(s * (z1 - z0), y1 - y0)))); }
    B(9.9, .035, .035, '#f0ede4', -1.2, 3.41, s * .73, .015); for (let x = -5.2; x < 3.8; x += 1.5) B(.012, .06, .4, '#55585c', x, 3.27, s * 1.02);
    // rideaux plissés, plus serrés en haut
    montants.slice(1).forEach(x => { const r = new THREE.PlaneGeometry(1, 1.06, leger ? 30 : 60, 5), p = r.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i), v = .5 - p.getY(i) / 1.06, w = .36 + .16 * v * v; p.setXYZ(i, u * w + Math.sin(v * 3) * .02, p.getY(i) + Math.sin(u * 9) * .012 * v, Math.sin(u * 52 + v * 1.3) * (.02 + .014 * v)); } r.computeVertexNormals(); c.push(peint(r, '#8b949c', M(x, 2.74, s * 1.14))); });
    B(10.4, .025, .025, '#c9c9c6', -.9, 3.26, s * 1.15); c.push(peint(new THREE.BoxGeometry(.09, 2.3, .09), LISSE, M(6.05, 2.75, s * 1.16, .42)));
    // cloison derrière le poste de conduite : montants et bandeau
    B(.06, 2.4, .06, LISSE, 5.32, 2.5, s * .4, .02);
  });
  B(.08, .42, 2.4, '#33353a', 5.32, 3.58, 0, .03); B(.06, 2.6, 2.5, PAROI, -6.38, 2.55, 0);
  B(.7, .55, 2.4, '#2c2d31', 6.35, 1.62, 0, .12); B(.5, .16, .9, '#3a3b40', 6.1, 1.95, -.65, .06); B(1.7, .06, 2.45, '#2a2b2e', 5.9, 1.27, 0);
  c.push(peint(new THREE.TorusGeometry(.25, .022, 8, 30), '#101013', M(5.98, 2.1, -.65, .5, Math.PI / 2)));
  // plafonniers et grilles de climatisation
  [-4, -.4, 3.2].forEach(x => B(1.04, .04, .66, '#b9b3a6', x, 3.805, 0, .02));
  const enveloppe = new THREE.Mesh(mergeGeometries(c), mur); objet.add(enveloppe);
  const chauffeur = new THREE.Mesh(mergeGeometries([...fauteuil, ...accoudoir(E)]), cuir); chauffeur.position.set(5.5, SOL, -.65); chauffeur.scale.setScalar(.96); objet.add(chauffeur);

  // plafond : deux gorges de lumière chaude le long des coffres
  const [cp, p] = toile(8, 256), dg = p.createLinearGradient(0, 0, 0, 256); [[0, '#fff3d2'], [.09, '#ffefc6'], [.24, '#efe3c9'], [.5, '#d8cfbd'], [.76, '#efe3c9'], [.91, '#ffefc6'], [1, '#fff3d2']].forEach(a => dg.addColorStop(...a)); p.fillStyle = dg; p.fillRect(0, 0, 8, 256);
  const plafond = new THREE.Mesh(new THREE.PlaneGeometry(9.9, 1.74), new THREE.MeshBasicMaterial({ map: tex(cp) })); plafond.rotation.x = Math.PI / 2; plafond.position.set(-1.2, 3.82, 0); objet.add(plafond);
  const avant = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 2.5), new THREE.MeshLambertMaterial({ color: '#6d6c6a' })); avant.rotation.x = Math.PI / 2; avant.position.set(5, 3.82, 0); objet.add(avant);

  // plancher : larges lames gris-brun
  const [cb, b] = toile(1024, 512), tons = ['#75665a', '#685a4f', '#807166', '#6f6156', '#5f5349']; for (let y = 0; y < 14; y++) for (let x = -1; x < 4; x++) { const x0 = x * 341 + (y * 151) % 341, h = 512 / 14; b.fillStyle = tons[(x * 3 + y * 7 + 10) % 5]; b.fillRect(x0, y * h, 340, h - 1); for (let i = 0; i < 9; i++) { b.strokeStyle = i % 3 ? 'rgba(45,34,26,.16)' : 'rgba(190,172,152,.13)'; b.beginPath(); b.moveTo(x0, y * h + 2 + i * 4); b.bezierCurveTo(x0 + 110, y * h + i * 4 + Math.sin(i * 3 + y) * 5, x0 + 220, y * h + 4 + i * 4, x0 + 340, y * h + 2 + i * 4); b.stroke(); } }
  const tb = tex(cb); tb.wrapS = THREE.RepeatWrapping; tb.repeat.x = 3; const sol = new THREE.Mesh(new THREE.PlaneGeometry(11.6, 2.46), new THREE.MeshLambertMaterial({ map: tb })); sol.rotation.x = -Math.PI / 2; sol.position.set(-.55, SOL, 0); objet.add(sol);

  // lumières : liseuses froides par deux, numéros rouges, filet bleu à l'avant
  const lum = (col, geos) => objet.add(new THREE.Mesh(mergeGeometries(geos), new THREE.MeshBasicMaterial({ color: col })));
  lum('#eef6ff', blocs.flatMap(([x, z]) => [-.04, .04].map(e => new THREE.BoxGeometry(.055, .012, .04).rotateX(Math.sign(z) * .8).translate(x + .15 + e, 3.352, Math.sign(z) * .768))));
  lum('#ff3a26', blocs.filter((_, i) => i % 4 < 2).map(([x, z]) => new THREE.BoxGeometry(.018, .035, .17).translate(x + .5, 3.24, Math.sign(z) * .98)));
  lum('#ece4d2', [-4, -.4, 3.2].map(x => new THREE.BoxGeometry(.98, .012, .6).translate(x, 3.782, 0)));
  lum('#8f897c', [-4, -.4, 3.2].flatMap(x => [0, 1, 2, 3, 4, 5].map(i => new THREE.BoxGeometry(.5, .012, .018).translate(x, 3.774, -.125 + i * .05))));
  lum('#58b4ff', [new THREE.BoxGeometry(.012, .022, .78).translate(5.275, 3.42, 0)]);

  const gens = creerVoyageurs({ leger, places, vide: deplie }); objet.add(gens.objet);
  // du plus proche au plus lointain : ce qui est caché n'est pas calculé (paysage en dernier)
  objet.traverse(m => { if (m.isMesh) m.renderOrder = -1; }); objet.children.filter(m => m.geometry === paire).concat(gens.objet).forEach(g => g.traverse(m => { m.renderOrder = -2; }));
  objet.userData.anime = gens.anime;
  return objet;
}
