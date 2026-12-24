// Autocar G8 : carrosserie extrudée depuis le profil, livrée peinte sur canvas.
import * as THREE from 'three';
import { toCreasedNormals, mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import motRouge from './mot-rouge.png';
import trait from './embleme-trait.png';

const ROUGE = '#e3140c', JAUNE = '#ffd800', NOIR = '#0d0b0c', ARGENT = '#c3c7c9';
const X0 = -7.1, LX = 14.2, Y0 = 0.2, LY = 4;          // fenêtre de texture, en mètres
const ROUES = [4.15, -2.7, -4.15];

const charger = src => new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = src; });
let graine = 7; const alea = () => (graine = (graine * 16807) % 2147483647) / 2147483647;

function toile(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }

function peindreFlanc(img, miroir, largeur) {
  const c = toile(largeur, Math.round(largeur * LY / LX)), g = c.getContext('2d'), k = largeur / LX;
  const px = x => (miroir ? (X0 + LX - x) : (x - X0)) * k, py = y => (Y0 + LY - y) * k;
  const poly = (pts, col) => { g.fillStyle = col; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(px(x), py(y)) : g.moveTo(px(x), py(y))); g.closePath(); g.fill(); };
  const trace = (pts, col, l) => { g.strokeStyle = col; g.lineWidth = l * k; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(px(x), py(y)) : g.moveTo(px(x), py(y))); g.stroke(); };
  graine = 11;
  g.fillStyle = ROUGE; g.fillRect(0, 0, c.width, c.height);
  // champ jaune, bords arrachés au pinceau
  poly([[3.75, 2.5], [1.35, 0.2], [-3.9, 0.2], [-1.35, 2.5]], JAUNE);
  const pente = (2.4 / 2.3);
  const eclat = (x, y, l, e, col) => poly([[x, y], [x + e, y], [x + e - l * pente, y - l], [x - l * pente + e * .3, y - l * .96]], col);
  for (let i = 0; i < 26; i++) { const y = .5 + alea() * 1.9, bx = 1.35 + (y - .2) * pente; eclat(bx + alea() * .5 - .1, y, .15 + alea() * .6, .05 + alea() * .1, alea() > .35 ? JAUNE : ROUGE); }
  for (let i = 0; i < 34; i++) { const y = .6 + alea() * 1.8, bx = -3.9 + (y - .2) * 1.108; eclat(bx - alea() * .9 + .2, y, .2 + alea() * .9, .04 + alea() * .12, alea() > .4 ? JAUNE : ROUGE); }
  [[-2.4, .07], [-3.1, .16], [-3.75, .06], [-4.6, .3], [-5.1, .08]].forEach(([x, e]) => poly([[x, 2.5], [x + e, 2.5], [x + e - 3, .2], [x - 3, .2]], JAUNE));
  // pavillon
  poly([[4.9, 4.3], [4.5, 3.3], [-2.6, 3.3], [-1.9, 4.3]], JAUNE);
  [[5.3, .16], [5.75, .08], [-2.8, .22], [-3.3, .1], [-3.7, .3]].forEach(([x, e]) => poly([[x + .7, 4.3], [x + .7 + e, 4.3], [x + e, 3.3], [x, 3.3]], JAUNE));
  [[4.1, .1], [-1.2, .14]].forEach(([x, e]) => poly([[x + .7, 4.3], [x + .7 + e, 4.3], [x + e, 3.3], [x, 3.3]], ROUGE));
  // W argenté et son ombre
  const W = [[3.05, 1.5], [1.05, .62], [.72, 1.28], [-.42, .5], [-.62, 1.78], [-2.05, 1.42], [-3.1, 1.2], [-4.1, 1.28]];
  g.lineJoin = 'round'; g.lineCap = 'butt';
  trace(W.map(([x, y]) => [x + .13, y - .12]), NOIR, .36);
  poly([[-3.95, 1.36], [-4.95, 1.42], [-6.2, 1.95], [-5.1, 1.25], [-4, 1.02]], NOIR);
  trace(W, ARGENT, .36);
  poly([[-4, 1.45], [-5, 1.5], [-6.3, 2.0], [-5, 1.34], [-4, 1.09]], ARGENT);
  // vitrage
  g.fillStyle = NOIR; g.beginPath();
  g.moveTo(px(7.2), py(3.62)); g.lineTo(px(5.4), py(3.5)); g.lineTo(px(-6.1), py(3.42));
  g.quadraticCurveTo(px(-6.45), py(3.38), px(-6.25), py(3.0)); g.lineTo(px(-5.2), py(2.42)); g.quadraticCurveTo(px(-4.9), py(2.28), px(-4.4), py(2.28));
  g.lineTo(px(3.4), py(2.28)); g.quadraticCurveTo(px(5.5), py(2.2), px(5.95), py(1.3)); g.lineTo(px(6.1), py(1.02)); g.lineTo(px(7.2), py(1.02)); g.closePath(); g.fill();
  const vitres = [[5.0, 3.3], [3.2, 1.5], [1.4, -.3], [-.4, -2.1], [-2.2, -3.9], [-4, -5.0]];
  vitres.forEach(([a, b]) => { const d = g.createLinearGradient(0, py(3.36), 0, py(2.34)); d.addColorStop(0, '#2b3036'); d.addColorStop(.5, '#15171a'); d.addColorStop(1, '#22262b'); g.fillStyle = d; const x = Math.min(px(a), px(b)); g.fillRect(x, py(3.36), (a - b) * k, 1.0 * k); });
  // joncs chromés
  g.strokeStyle = '#d5d9db'; g.lineWidth = .06 * k; g.beginPath(); g.moveTo(px(1.9), py(2.24)); g.lineTo(px(3.4), py(2.27)); g.quadraticCurveTo(px(5.45), py(2.2), px(5.95), py(1.3)); g.stroke();
  // soutes et portes
  g.strokeStyle = 'rgba(20,8,6,.42)'; g.lineWidth = .016 * k;
  const l = (a, b, d, e) => { g.beginPath(); g.moveTo(px(a), py(b)); g.lineTo(px(d), py(e)); g.stroke(); };
  l(5.7, 1.34, -6.9, 1.34); [3.1, 2.1, 1.0, -.1, -1.2, -1.95, -4.95, -5.95].forEach(x => l(x, 1.34, x, .3));
  if (!miroir) { l(5.05, 2.2, 5.05, .35); l(6.15, 2.6, 6.15, .35); l(5.05, .42, 6.15, .42); }
  [2.6, 1.55, .45, -.65, -5.45].forEach(x => { g.fillStyle = '#d9dcdd'; g.fillRect(px(x) - .03 * k, py(.95), .06 * k, .13 * k); });
  // grille moteur
  g.fillStyle = NOIR; for (let i = 0; i < 11; i++) g.fillRect(px(-5.05 - i * .085) - .02 * k, py(1.26), .045 * k, .78 * k);
  // feux de gabarit
  g.fillStyle = '#ff9d1c'; [2.6, .2, -1.6, -5.7].forEach(x => g.fillRect(px(x) - .05 * k, py(.5), .1 * k, .05 * k));
  // marque : toujours lisible, jamais en miroir
  g.drawImage(img.mot, px(2.25) - 1.0 * k, py(2.2), 2.0 * k, .76 * k);
  g.drawImage(img.trait, px(.78) - .37 * k, py(2.18), .74 * k, .74 * k);
  g.textAlign = 'center'; g.fillStyle = '#17100f'; try { g.fontStretch = 'normal'; } catch {}
  g.font = `800 ${.2 * k}px Archivo, Arial`; g.fillText('PRESTIGE', px(2.55), py(1.42));
  try { g.fontStretch = 'expanded'; } catch {}
  g.fillStyle = '#fff'; g.font = `italic 900 ${.82 * k}px Archivo, Arial Black, Arial`; g.fillText('G8', px(-3.5), py(2.55));
  return c;
}

function lueurFlanc(miroir) {   // éclairage intérieur, visible de nuit
  const c = toile(1024, 288), g = c.getContext('2d'), k = 1024 / LX; g.fillStyle = '#000'; g.fillRect(0, 0, 1024, 288);
  [[5.0, 3.3], [3.2, 1.5], [1.4, -.3], [-.4, -2.1], [-2.2, -3.9], [-4, -5]].forEach(([a, b]) => {
    const x = miroir ? (X0 + LX - a) : (b - X0), d = g.createLinearGradient(0, (4.2 - 3.36) * k, 0, (4.2 - 2.34) * k); d.addColorStop(0, '#ffcf87'); d.addColorStop(1, '#5a2c10'); g.fillStyle = d; g.fillRect((x + .06) * k, .84 * k, (a - b - .12) * k, k);
    g.fillStyle = 'rgba(20,8,6,.75)'; for (let i = 0; i < 2; i++) { g.beginPath(); g.roundRect((x + .22 + i * .8) * k, 1.28 * k, .5 * k, .8 * k, 8); g.fill(); }
  });
  return c;
}

function peindreFace(img, c, ligne) {
  const g = c.getContext('2d'), w = c.width, h = c.height, k = w / 2.7, py = y => (4.2 - y) * k, m = w / 2;
  g.fillStyle = ROUGE; g.fillRect(0, 0, w, h);
  g.fillStyle = JAUNE; g.fillRect(0, 0, w, py(3.62)); g.fillStyle = ROUGE; [[-.95, .2], [.7, .3], [-.5, .06]].forEach(([x, e]) => { g.beginPath(); g.moveTo(m + x * k, py(4.2)); g.lineTo(m + (x + e) * k, py(4.2)); g.lineTo(m + (x + e - .3) * k, py(3.6)); g.lineTo(m + (x - .3) * k, py(3.6)); g.fill(); });
  // pare-brise
  g.fillStyle = NOIR; g.beginPath(); g.moveTo(0, py(3.62)); g.lineTo(w, py(3.62)); g.lineTo(w, py(1.42)); g.quadraticCurveTo(m, py(.98), 0, py(1.42)); g.fill();
  const d = g.createLinearGradient(0, py(3.45), 0, py(1.4)); d.addColorStop(0, '#1a2026'); d.addColorStop(.45, '#3c4a53'); d.addColorStop(1, '#14181b');
  g.fillStyle = d; g.beginPath(); g.moveTo(.16 * k, py(3.42)); g.lineTo(w - .16 * k, py(3.42)); g.lineTo(w - .1 * k, py(1.66)); g.quadraticCurveTo(m, py(1.28), .1 * k, py(1.66)); g.fill();
  g.fillStyle = NOIR; g.fillRect(m - .02 * k, py(3.42), .04 * k, 1.9 * k);
  g.strokeStyle = '#08090a'; g.lineWidth = .035 * k; [[-.75, -.05], [.3, .98]].forEach(([a, b]) => { g.beginPath(); g.moveTo(m + a * k, py(1.36)); g.lineTo(m + b * k, py(2.35)); g.stroke(); });
  // girouette
  g.fillStyle = '#050505'; g.fillRect(m - .98 * k, py(3.4), 1.96 * k, .34 * k); g.fillStyle = '#ffc02e'; g.textAlign = 'center'; g.textBaseline = 'middle';
  try { g.fontStretch = 'normal'; } catch {} let t = .23; do { g.font = `800 ${t * k}px Archivo, Arial`; t -= .01; } while (g.measureText(ligne).width > 1.86 * k); g.fillText(ligne, m, py(3.22));
  // calandre et feux
  g.fillStyle = '#d3d7d9'; g.beginPath(); g.moveTo(.42 * k, py(1.02)); g.quadraticCurveTo(m, py(.72), w - .42 * k, py(1.02)); g.lineTo(w - .5 * k, py(.88)); g.quadraticCurveTo(m, py(.56), .5 * k, py(.88)); g.fill();
  g.fillStyle = '#1a1a1c'; g.beginPath(); g.arc(m, py(.79), .1 * k, 0, 7); g.fill(); g.strokeStyle = '#e9ecee'; g.lineWidth = .025 * k; g.stroke();
  g.textBaseline = 'alphabetic'; g.fillStyle = '#e9ecee'; g.font = `700 ${.11 * k}px Archivo, Arial`; g.fillText('Marcopolo', m, py(1.27));
  [0, 1].forEach(s => { g.save(); if (s) { g.translate(w, 0); g.scale(-1, 1); } g.fillStyle = '#17181a'; g.beginPath(); g.moveTo(.02 * k, py(1.2)); g.lineTo(.62 * k, py(1.0)); g.lineTo(.5 * k, py(.84)); g.lineTo(.02 * k, py(.98)); g.fill(); g.fillStyle = '#fbfdff'; [[.2, 1.05], [.36, .985]].forEach(([x, y]) => { g.beginPath(); g.arc(x * k, py(y), .06 * k, 0, 7); g.fill(); }); g.fillStyle = '#1b1c1e'; g.beginPath(); g.roundRect(.2 * k, py(.62), .34 * k, .14 * k, 10); g.fill(); g.restore(); });
  g.fillStyle = '#23235c'; g.fillRect(m - .26 * k, py(.48), .52 * k, .13 * k); g.fillStyle = '#fff'; g.font = `700 ${.1 * k}px Archivo, Arial`; g.fillText('RAHIMO', m, py(.385));
  g.drawImage(img.trait, m - .17 * k, py(3.98), .34 * k, .34 * k);
}

function peindreArriere(img) {
  const c = toile(1024, 1517), g = c.getContext('2d'), w = 1024, k = w / 2.7, py = y => (4.2 - y) * k, m = w / 2;
  g.fillStyle = ROUGE; g.fillRect(0, 0, w, 1517);
  g.fillStyle = JAUNE; const V = (o, e) => { g.beginPath(); g.moveTo(0, py(2.35 - o)); g.lineTo(m, py(1.05 - o)); g.lineTo(w, py(2.35 - o)); g.lineTo(w, py(2.35 - o - e)); g.lineTo(m, py(1.05 - o - e)); g.lineTo(0, py(2.35 - o - e)); g.fill(); }; V(0, .55);
  g.strokeStyle = JAUNE; g.lineWidth = .05 * k; [[0, 3.1, 1.6, 1.4], [2.7, 3.1, 1.1, 1.4], [.1, 1.1, 1.0, 1.9], [2.6, 1.1, 1.7, 1.9]].forEach(([a, b, d, e]) => { g.beginPath(); g.moveTo(a * k, py(b)); g.lineTo(d * k, py(e)); g.stroke(); });
  g.fillStyle = NOIR; g.beginPath(); g.moveTo(.3 * k, py(2.32)); g.lineTo(2.4 * k, py(2.32)); g.lineTo(2.25 * k, py(1.98)); g.lineTo(.45 * k, py(1.98)); g.fill(); g.strokeStyle = '#6d7276'; g.lineWidth = .03 * k; [2.22, 2.1].forEach(y => { g.beginPath(); g.moveTo(.42 * k, py(y)); g.lineTo(2.28 * k, py(y)); g.stroke(); });
  g.fillStyle = NOIR; g.fillRect(0, 0, w, .32 * k); g.fillStyle = '#ff3b22'; g.fillRect(m - .35 * k, py(3.98), .7 * k, .05 * k);
  g.save(); g.filter = 'none'; g.drawImage(img.embJ, m - .33 * k, py(3.7), .66 * k, .66 * k); g.restore();
  g.textAlign = 'center'; g.fillStyle = JAUNE; g.font = `800 ${.17 * k}px Archivo, Arial`; g.fillText('PRESTIGE', m, py(2.84)); g.font = `600 ${.085 * k}px Archivo, Arial`; g.fillText('+226 25 37 37 01  ·  +226 64 86 37 56', m, py(2.62)); g.fillText('www.rahimotransport.com', m, py(2.48));
  try { g.fontStretch = 'expanded'; } catch {} g.fillStyle = '#fff'; g.font = `italic 900 ${.3 * k}px Archivo, Arial`; g.fillText('G8', 2.05 * k, py(1.62));
  [0, 1].forEach(s => { g.save(); if (s) { g.translate(w, 0); g.scale(-1, 1); } g.fillStyle = '#2a0506'; g.beginPath(); g.moveTo(0, py(1.95)); g.lineTo(.2 * k, py(1.8)); g.lineTo(.42 * k, py(.95)); g.lineTo(0, py(1.0)); g.fill(); g.strokeStyle = '#ff2a1c'; g.lineWidth = .05 * k; g.beginPath(); g.moveTo(.1 * k, py(1.8)); g.lineTo(.12 * k, py(1.12)); g.lineTo(.33 * k, py(1.02)); g.stroke(); g.restore(); });
  return c;
}

export async function creerBus({ leger, aniso }) {
  const [mot, tr] = await Promise.all([charger(motRouge), charger(trait)]);
  const embJ = toile(384, 384), ej = embJ.getContext('2d'); ej.drawImage(tr, 0, 0); ej.globalCompositeOperation = 'source-in'; ej.fillStyle = JAUNE; ej.fillRect(0, 0, 384, 384);
  const img = { mot, trait: tr, embJ }, lt = leger ? 2048 : 4096;
  const tex = c => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; return t; };
  const facade = toile(1024, 1517); peindreFace(img, facade, 'RAHIMO PRESTIGE');
  const texFace = tex(facade);

  // profil latéral
  const s = new THREE.Shape(); s.moveTo(-6.85, .45);
  [...ROUES].reverse().forEach(x => { s.lineTo(x - .66, .42); s.absarc(x, .56, .67, Math.PI + .2, -.2, true); });
  s.lineTo(6.6, .38);
  s.splineThru([[6.9, .5], [7.02, .9], [7.0, 1.3], [6.82, 1.95], [6.5, 2.65], [6.12, 3.3], [5.75, 3.68], [5.2, 3.88], [4.4, 3.96]].map(p => new THREE.Vector2(...p)));
  s.lineTo(-5.9, 3.98); s.splineThru([[-6.6, 3.86], [-6.95, 3.5], [-7.0, 2.6], [-7.04, 1.5], [-6.98, .8], [-6.85, .45]].map(p => new THREE.Vector2(...p)));
  const B = .2; let geo = new THREE.ExtrudeGeometry(s, { depth: 2.6 - 2 * B, steps: 10, curveSegments: 14, bevelEnabled: true, bevelThickness: B, bevelSize: B, bevelOffset: -B, bevelSegments: 5 });
  geo.translate(0, 0, -(1.3 - B));
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const zn = Math.abs(z) / 1.3, av = THREE.MathUtils.smoothstep(x, 4.6, 6.8), ar = THREE.MathUtils.smoothstep(-x, 6, 7);
    x += -.62 * zn ** 3 * av + .16 * zn ** 4 * ar; z *= 1 - .075 * THREE.MathUtils.smoothstep(y, 1.8, 4); p.setXYZ(i, x, y, z);
  }
  if (geo.index) geo = geo.toNonIndexed(); geo.deleteAttribute('uv'); geo = toCreasedNormals(geo, .62);
  const pos = geo.attributes.position, nor = geo.attributes.normal, lots = [[], [], [], [], []];
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), n = new THREE.Vector3();
  for (let i = 0; i < pos.count; i += 3) {
    a.fromBufferAttribute(pos, i); b.fromBufferAttribute(pos, i + 1); c.fromBufferAttribute(pos, i + 2);
    n.copy(b).sub(a).cross(c.clone().sub(a)).normalize(); const cx = (a.x + b.x + c.x) / 3, cy = (a.y + b.y + c.y) / 3;
    let q = 4; if (cx > 5.5 && n.x > .3 && Math.abs(n.z) < .9 && cy > .4) q = 2; else if (Math.abs(n.z) > .5) q = n.z > 0 ? 0 : 1; else if (n.x > .22 && cx > 4.6) q = 2; else if (n.x < -.3 && cx < -5.9) q = 3; else if (n.y > .2 && cy > 2) q = 0;
    lots[q].push([i, n.y > .2 && Math.abs(n.z) <= .5]);
  }
  const P = new Float32Array(pos.count * 3), N = new Float32Array(pos.count * 3), U = new Float32Array(pos.count * 2), out = new THREE.BufferGeometry(); let o = 0;
  lots.forEach((lot, q) => { const deb = o; lot.forEach(([i, toit]) => { for (let j = 0; j < 3; j++, o++) {
    const x = pos.getX(i + j), y = pos.getY(i + j), z = pos.getZ(i + j); P.set([x, y, z], o * 3); N.set([nor.getX(i + j), nor.getY(i + j), nor.getZ(i + j)], o * 3);
    const u = (x - X0) / LX, v = (y - Y0) / LY;
    U.set(q === 0 ? (toit ? [u + z * .03, (3.86 - Y0) / LY] : [u, v]) : q === 1 ? [1 - u, v] : q === 2 ? [.5 - z / 2.7, v] : q === 3 ? [.5 + z / 2.7, v] : [0, 0], o * 2);
  } }); if (o > deb) out.addGroup(deb, o - deb, q); });
  out.setAttribute('position', new THREE.BufferAttribute(P, 3)); out.setAttribute('normal', new THREE.BufferAttribute(N, 3)); out.setAttribute('uv', new THREE.BufferAttribute(U, 2));
  const vernis = o => new THREE.MeshPhysicalMaterial({ roughness: .5, metalness: 0, clearcoat: .85, clearcoatRoughness: .08, ...o });
  const flancs = [false, true].map(m => vernis({ map: tex(peindreFlanc(img, m, lt)), emissive: 0xffffff, emissiveMap: tex(lueurFlanc(m)), emissiveIntensity: 0 }));
  const mats = [...flancs, vernis({ map: texFace }), vernis({ map: tex(peindreArriere(img)) }), new THREE.MeshStandardMaterial({ color: 0x151314, roughness: .9 })];
  const bus = new THREE.Group(), caisse = new THREE.Group(); bus.add(caisse);
  const corps = new THREE.Mesh(out, mats); corps.castShadow = true; caisse.add(corps);

  // roues
  const pneu = new THREE.LatheGeometry([[.3, -.15], [.47, -.16], [.52, -.11], [.53, 0], [.52, .11], [.47, .16], [.3, .15]].map(v => new THREE.Vector2(...v)), 40);
  const jante = new THREE.LatheGeometry([[0, .1], [.09, .1], [.1, .05], [.2, .02], [.24, .11], [.31, .15], [.33, .13]].map(v => new THREE.Vector2(...v)), 40);
  const boulons = mergeGeometries(Array.from({ length: 10 }, (_, i) => new THREE.CylinderGeometry(.018, .018, .04, 8).translate(Math.cos(i * Math.PI / 5) * .15, .06, Math.sin(i * Math.PI / 5) * .15)));
  const trous = mergeGeometries(Array.from({ length: 10 }, (_, i) => new THREE.CylinderGeometry(.026, .026, .02, 10).translate(Math.cos((i + .5) * Math.PI / 5) * .225, .078, Math.sin((i + .5) * Math.PI / 5) * .225)));
  const caout = new THREE.MeshStandardMaterial({ color: 0x19181a, roughness: .92 }), alu = new THREE.MeshStandardMaterial({ color: 0xd9dcde, roughness: .28, metalness: .85, side: THREE.DoubleSide }), sombre = new THREE.MeshStandardMaterial({ color: 0x111111 });
  const roues = [];
  ROUES.forEach(x => [1, -1].forEach(cote => { const r = new THREE.Group(), t = new THREE.Group(); [[pneu, caout], [jante, alu], [boulons, alu], [trous, sombre]].forEach(([ge, ma]) => t.add(new THREE.Mesh(ge, ma))); t.children[0].castShadow = true; r.add(t); r.rotation.x = cote * Math.PI / 2; r.position.set(x, .53, cote * 1.09); bus.add(r); roues.push([t, cote]); }));
  const fond = new THREE.Mesh(new THREE.BoxGeometry(11, .5, 1.7), sombre); fond.position.set(0, .75, 0); caisse.add(fond);

  // rétroviseurs « antennes », climatisation, feux
  const blanc = vernis({ color: 0xe9ebec }), noir = vernis({ color: 0x101011 });
  [1, -1].forEach(z => {
    const cour = new THREE.CatmullRomCurve3([[5.75, 3.3, z * 1.12], [6.4, 3.42, z * 1.3], [6.95, 3.28, z * 1.38], [7.08, 3.0, z * 1.39]].map(v => new THREE.Vector3(...v)));
    const bras = new THREE.Mesh(new THREE.TubeGeometry(cour, 24, .05, 10), z > 0 ? blanc : blanc); bras.castShadow = true; caisse.add(bras);
    const m = new THREE.Mesh(new THREE.CapsuleGeometry(.1, .3, 6, 14), blanc); m.scale.set(.7, 1, 1.1); m.position.set(7.09, 2.82, z * 1.39); caisse.add(m);
  });
  const clim = new THREE.Mesh(new THREE.CapsuleGeometry(.78, 1.5, 6, 20), vernis({ color: JAUNE })); clim.rotation.z = Math.PI / 2; clim.scale.set(.16, 1, 1); clim.position.set(-.4, 3.98, 0); caisse.add(clim);
  const matPhare = new THREE.MeshBasicMaterial({ color: 0xfff6dc, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  const halo = toile(128, 128), hg = halo.getContext('2d'), rg = hg.createRadialGradient(64, 64, 2, 64, 64, 64); rg.addColorStop(0, '#fff'); rg.addColorStop(.18, 'rgba(255,240,205,.75)'); rg.addColorStop(1, 'rgba(255,220,160,0)'); hg.fillStyle = rg; hg.fillRect(0, 0, 128, 128);
  const th = new THREE.CanvasTexture(halo), halos = [];
  [1, -1].forEach(z => { const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: th, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); h.position.set(6.95, 1.02, z * .9); h.scale.setScalar(1.25); caisse.add(h); halos.push(h);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(1.7, 10, 24, 1, true).translate(0, -5, 0), matPhare); cone.rotation.z = Math.PI / 2 - .05; cone.position.set(6.95, 1.0, z * .95); caisse.add(cone);
    const f = new THREE.Sprite(new THREE.SpriteMaterial({ map: th, color: 0xff2211, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); f.position.set(-7.05, 1.4, z * 1.1); f.scale.setScalar(1.3); caisse.add(f); halos.push(f); });
  const spot = new THREE.SpotLight(0xffe9bd, 0, 45, .42, .7, 1.2); spot.position.set(7, 1.3, 0); spot.target.position.set(22, 0, 0); bus.add(spot, spot.target);

  return {
    objet: bus, mot,
    rouler(t, d) { roues.forEach(([r, c]) => { r.rotation.y = -c * d / .53; }); caisse.position.y = Math.sin(t * 5.1) * .008 + Math.sin(t * 2.3) * .01; caisse.rotation.x = Math.sin(t * 1.7) * .0035; },
    nuit(v, ph = v) { flancs.forEach(m => m.emissiveIntensity = v * .85); halos.forEach(h => h.material.opacity = ph); matPhare.opacity = ph * .07 * v; spot.intensity = ph * v * 260; mats[2].emissive.set(0xffffff); mats[2].emissiveMap = texFace; mats[2].emissiveIntensity = .06 + v * .22; },
    ligne(txt) { peindreFace(img, facade, txt); texFace.needsUpdate = true; }
  };
}
