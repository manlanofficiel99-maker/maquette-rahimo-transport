// Voyageurs, hôtesse et conducteur : personnages fictifs, stylisés, d'un seul matériau (couleurs + motifs de pagne).
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { M, SOL } from './interieur.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z), HAUT = V(0, 1, 0);
const PEAUX = ['#5b3a29', '#6d4631', '#4a2e21', '#7c5239', '#54341f'], CHEVEUX = '#17120f';

// planche de motifs : case 0 unie, puis pagnes et rayures
function planche() {
  const c = document.createElement('canvas'); c.width = c.height = 768; const g = c.getContext('2d'), T = 256;
  const cases = [
    () => { g.fillStyle = '#fff'; g.fillRect(0, 0, T, T); },
    () => { g.fillStyle = '#c8281f'; g.fillRect(0, 0, T, T); for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) { const a = x * 52 + (y % 2) * 26 + 12, b = y * 52 + 24; g.fillStyle = '#f5b91c'; g.beginPath(); g.arc(a, b, 17, 0, 7); g.fill(); g.fillStyle = '#5b1410'; g.beginPath(); g.arc(a, b, 9, 0, 7); g.fill(); } },
    () => { g.fillStyle = '#17508f'; g.fillRect(0, 0, T, T); for (let y = -1; y < 5; y++) for (let x = 0; x < 4; x++) { const a = x * 64 + 32, b = y * 64 + 32 + (x % 2) * 32; g.fillStyle = '#ff9d1e'; g.beginPath(); g.moveTo(a, b - 26); g.lineTo(a + 20, b); g.lineTo(a, b + 26); g.lineTo(a - 20, b); g.fill(); g.fillStyle = '#fff2cf'; g.beginPath(); g.arc(a, b, 8, 0, 7); g.fill(); } },
    () => { g.fillStyle = '#1d7a52'; g.fillRect(0, 0, T, T); g.lineWidth = 9; for (let y = -1; y < 7; y++) { g.strokeStyle = y % 2 ? '#ffd42e' : '#0d3f2b'; g.beginPath(); for (let x = 0; x <= 8; x++) g.lineTo(x * 32, y * 42 + (x % 2 ? 0 : 26)); g.stroke(); } },
    () => { g.fillStyle = '#7b2a6b'; g.fillRect(0, 0, T, T); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.save(); g.translate(x * 64 + 32, y * 64 + 32); g.fillStyle = '#f7a8c4'; for (let i = 0; i < 6; i++) { g.rotate(Math.PI / 3); g.beginPath(); g.ellipse(0, -14, 6, 13, 0, 0, 7); g.fill(); } g.fillStyle = '#ffd42e'; g.beginPath(); g.arc(0, 0, 7, 0, 7); g.fill(); g.restore(); } },
    () => { g.fillStyle = '#efe6d2'; g.fillRect(0, 0, T, T); ['#1d2c4d', '#1d2c4d', '#a5301f'].forEach((k, i) => { g.fillStyle = k; for (let x = i * 14; x < T; x += 64) g.fillRect(x, 0, 6, T); }); },
    () => { g.fillStyle = '#e8761b'; g.fillRect(0, 0, T, T); for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) { g.fillStyle = (x + y) % 2 ? '#2a1b4a' : '#fbe08a'; g.beginPath(); g.moveTo(x * 43, y * 43 + 40); g.lineTo(x * 43 + 21, y * 43 + 6); g.lineTo(x * 43 + 40, y * 43 + 40); g.fill(); } },
    // maillot de l'équipage : rouge, blason jaune sur le cœur
    () => { g.fillStyle = '#d3170f'; g.fillRect(0, 0, T, T); }, () => { g.fillStyle = '#f4c80f'; g.fillRect(0, 0, T, T); }
  ];
  cases.forEach((f, i) => { g.save(); g.translate((i % 3) * T, Math.floor(i / 3) * T); g.beginPath(); g.rect(0, 0, T, T); g.clip(); f(); g.restore(); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

export function creerVoyageurs({ leger, places, vide }) {
  const objet = new THREE.Group(), mat = new THREE.MeshLambertMaterial({ vertexColors: true, map: planche() }), nr = leger ? 8 : 11;
  // couleur unie (#…) ou numéro de motif
  const habille = (geo, quoi, m) => {
    if (geo.index) geo = geo.toNonIndexed(); if (m) geo.applyMatrix4(m); const motif = typeof quoi === 'number' ? quoi : 0, c = new THREE.Color(motif ? '#ffffff' : quoi), uv = geo.attributes.uv, n = uv.count, a = new Float32Array(n * 3), cx = motif % 3, cy = Math.floor(motif / 3);
    for (let i = 0; i < n; i++) { a.set([c.r, c.g, c.b], i * 3); const u = motif ? .02 + .96 * THREE.MathUtils.clamp(uv.getX(i), 0, 1) : .5, v = motif ? .02 + .96 * THREE.MathUtils.clamp(uv.getY(i), 0, 1) : .5; uv.setXY(i, (cx + u) / 3, 1 - (cy + 1 - v) / 3); }
    geo.setAttribute('color', new THREE.BufferAttribute(a, 3)); return geo;
  };
  // pagne : le motif est projeté sur l'ensemble du drapé, pour ne pas se casser aux genoux
  const drape = (geo, motif) => { if (typeof motif !== 'number') return geo; const p = geo.attributes.position, uv = geo.attributes.uv, q = v => .02 + .96 * THREE.MathUtils.clamp(v, 0, 1); for (let i = 0; i < p.count; i++) uv.setXY(i, (motif % 3 + q((p.getZ(i) + .3) / .6)) / 3, 1 - (Math.floor(motif / 3) + q((p.getX(i) + .15 + .68 - p.getY(i)) / 1.15)) / 3); return geo; };
  const boule = (x, y, z) => new THREE.SphereGeometry(1, ...(Math.max(x, y, z) < .03 ? [8, 5] : Math.max(x, y, z) < .06 ? [10, 7] : [nr + 3, nr - 1])).scale(x, y, z);
  // membre : fuseau arrondi entre deux articulations
  const membre = (a, b, ra, rb, quoi) => { const l = a.distanceTo(b), pts = []; for (let i = 0; i <= 4; i++) { const t = i / 4 * Math.PI / 2; pts.push(new THREE.Vector2(Math.max(.0001, Math.sin(t) * ra), -Math.cos(t) * ra)); } for (let i = 0; i <= 4; i++) { const t = i / 4 * Math.PI / 2; pts.push(new THREE.Vector2(Math.max(.0001, Math.cos(t) * rb), l + Math.sin(t) * rb)); }
    return habille(new THREE.LatheGeometry(pts, nr), quoi, new THREE.Matrix4().compose(a, new THREE.Quaternion().setFromUnitVectors(HAUT, b.clone().sub(a).normalize()), V(1, 1, 1))); };
  const tronc = (f, quoi) => habille(new THREE.LatheGeometry([[.001, -.07], [.1, -.06], [.158, 0], [f ? .128 : .146, .17], [f ? .15 : .165, .34], [f ? .156 : .174, .42], [f ? .142 : .16, .475], [f ? .1 : .112, .52], [.066, .548], [.052, .56]].map(p => new THREE.Vector2(...p)), nr + 6).scale(.68, 1, 1.08), quoi);

  // tête tournée vers +x, origine à la base du cou
  function tete({ peau, poil = 'ras', coiffe = '#d3170f', f = false, lunettes = false, casque = false, dort = false }) {
    const g = [], P = (x, y, z, col, px, py, pz, rz = 0, ry = 0, rx = 0) => g.push(habille(boule(x, y, z), col, M(px, py, pz, rz, ry, rx)));
    g.push(membre(V(0, -.04, 0), V(.012, .06, 0), .052, .047, peau));
    P(.1, .117, .083, peau, .012, .17, 0); P(.074, .068, .062, peau, .036, .105, 0);                          // crâne, mâchoire
    P(.016, .02, .017, peau, .112, .148, 0); P(.02, .013, .022, peau, .104, .137, 0);                          // nez
    [1, -1].forEach(s => { P(.014, .026, .01, peau, .008, .158, s * .083);
      if (dort) P(.006, .003, .015, '#20130d', .1, .17, s * .034, 0, -s * .35); else { P(.009, .0082, .0145, '#efe8de', .0965, .173, s * .034, 0, -s * .35); P(.005, .008, .008, '#1a0f0a', .1035, .173, s * .035, 0, -s * .3); }
      P(.005, .0034, .018, CHEVEUX, .1, .198, s * .035, 0, -s * .35, s * .2); });
    P(.01, .006, .021, f ? '#8c3a36' : '#6b3730', .1, .106, 0); [1, -1].forEach(s => P(.006, .0045, .011, f ? '#8c3a36' : '#6b3730', .097, .1105, s * .019, 0, -s * .4, -s * .5)); if (!dort) P(.004, .0026, .015, '#f7f2ea', .1085, .1085, 0);
    const calotte = (r, col, bas = 1.52) => g.push(habille(new THREE.SphereGeometry(1, nr + 6, nr, 0, Math.PI * 2, 0, bas).scale(.1 * r, .117 * r, .083 * r), col, M(.011, .172, 0, .3)));
    if (poil === 'ras') calotte(1.07, CHEVEUX, 1.5);
    if (poil === 'afro') { P(.128, .125, .125, CHEVEUX, -.028, .225, 0); }
    if (poil === 'chignon') { calotte(1.06, CHEVEUX); P(.05, .05, .05, CHEVEUX, -.055, .305, 0); }
    if (poil === 'tresses') { calotte(1.07, CHEVEUX, 1.52); for (let i = 0; i < 9; i++) { const a = Math.PI * (.42 + i / 8 * 1.16); g.push(membre(V(Math.cos(a) * .09, .2, Math.sin(a) * .08), V(Math.cos(a) * .115 - .01, -.05 - (i % 2) * .02, Math.sin(a) * .115), .015, .011, CHEVEUX)); } }
    if (poil === 'natte') { calotte(1.06, CHEVEUX); g.push(membre(V(-.085, .2, 0), V(-.125, -.2, 0), .03, .016, CHEVEUX)); }
    if (poil === 'foulard') { calotte(1.13, coiffe, 1.7); P(.075, .062, .085, coiffe, -.05, .29, 0, .5); P(.03, .03, .05, coiffe, .075, .275, 0); }
    if (poil === 'gris') calotte(1.07, '#8b8782', 1.56);
    if (poil === 'casquette') { calotte(1.04, CHEVEUX, 1.75); calotte(1.1, coiffe, 1.35); g.push(habille(new THREE.CylinderGeometry(.075, .075, .009, 18).scale(1, 1, .92), coiffe, M(.105, .222, 0, -.12))); }
    if (f && poil !== 'foulard') [1, -1].forEach(s => P(.007, .012, .007, '#e2b53a', .008, .126, s * .09));
    if (lunettes) { [1, -1].forEach(s => { g.push(habille(new THREE.TorusGeometry(.021, .0032, 5, 16), '#141416', M(.114, .172, s * .034, 0, Math.PI / 2 - s * .2))); g.push(membre(V(.1, .176, s * .056), V(.01, .176, s * .088), .003, .003, '#141416')); }); g.push(membre(V(.118, .175, .012), V(.118, .175, -.012), .003, .003, '#141416')); }
    if (casque) { g.push(habille(new THREE.TorusGeometry(.1, .009, 6, 20, Math.PI), '#1c1c20', M(.004, .172, 0, 0, Math.PI / 2, 0, 1.12))); [1, -1].forEach(s => P(.032, .04, .02, s > 0 ? '#e3140c' : '#e3140c', .006, .158, s * .1)); }
    return mergeGeometries(g);
  }

  const corps = [], tetes = [];
  function personne(base, o, pose) {
    const { peau, haut = '#ffffff', bas = '#25304a', manche = haut, f } = o, T = base.clone().multiply(pose.tronc), g = [];
    g.push(tronc(f, haut).applyMatrix4(pose.tronc)); const dansT = (x, y, z) => V(x, y, z).applyMatrix4(pose.tronc);
    if (o.col) g.push(habille(new THREE.TorusGeometry(.057, .014, 6, 16), o.col, pose.tronc.clone().multiply(M(.004, .545, 0, 0, 0, Math.PI / 2))));
    if (o.blason) g.push(habille(boule(.008, .026, .026), '#f7d417', pose.tronc.clone().multiply(M(.108, .4, .07, .1, -.45))));
    [1, -1].forEach((s, i) => {
      const ep = dansT(.004, .455, s * (f ? .15 : .166)), [co, ma] = pose.bras[i], mi = ep.clone().lerp(co, .72);
      g.push(membre(ep, mi, .061, .054, manche)); if (o.bord) g.push(membre(ep.clone().lerp(co, .66), mi, .056, .0555, o.bord)); g.push(membre(ep, co, .042, .036, peau), membre(co, ma, .036, .026, peau), habille(boule(.045, .022, .034), peau, M(ma.x, ma.y, ma.z)));
      const [ha, ge, ch] = pose.jambes[i]; if (o.jupe) { g.push(...[membre(ha, ge, .105, .1, bas), membre(ge, ch.clone().lerp(ge, .22), .1, .095, bas)].map(x => drape(x, bas))); } else g.push(membre(ha, ge, .088, .066, bas), membre(ge, ch, .064, .045, bas));
      g.push(habille(boule(.105, .038, .043), o.pied || '#1c1a1b', M(ch.x + .06, ch.y - .045, ch.z))); if (o.pied) g.push(habille(boule(.108, .016, .046), '#f2f2f0', M(ch.x + .06, ch.y - .07, ch.z)));
    });
    if (o.jupe) g.push(drape(habille(boule(.31, .122, .212), bas, M(pose.jambes[0][0].x + .19, pose.jambes[0][0].y + .012, 0, .03)), bas));
    if (o.tel) { const p = pose.bras[0][1]; g.push(habille(new THREE.BoxGeometry(.012, .13, .07), '#101014', M(p.x + .02, p.y + .05, p.z - .03, -.5))); }
    if (o.livre) { const p = pose.bras[0][1]; [1, -1].forEach(s => g.push(habille(new THREE.BoxGeometry(.13, .012, .1), s > 0 ? '#f3efe4' : '#fbf8ef', M(p.x + .03, p.y + .035, s * .052, .5, 0, s * -.22)))); g.push(habille(new THREE.BoxGeometry(.135, .008, .215), '#17508f', M(p.x + .036, p.y + .018, 0, .5))); }
    corps.push(mergeGeometries(g).applyMatrix4(base));
    const m = new THREE.Mesh(tete(o), mat), h = T.clone().multiply(M(.01, .565, 0, -(pose.redresse || 0) + (o.dort ? .02 : 0), o.regard || 0, o.dort ? .3 : 0)); m.matrixAutoUpdate = false; objet.add(m); tetes.push({ m, h, ph: tetes.length * 1.7, a: o.dort ? .15 : 1 }); m.matrix.copy(h); return m;
  }
  const assis = (o = {}) => { const tr = M(-.03, .565, 0, o.penche ?? .2, 0, o.cote || 0), j = o.allonge ? [.44, .56, .8, .3] : [.4, .575, .45, .13], mains = o.bras || 'cuisses';
    const bras = [1, -1].map(s => mains === 'accoudoirs' ? [V(-.03, .72, s * .235), V(.21, .69, s * .235)] : mains === 'devant' ? [V(.02, .73, s * .2), V(.24, .84, s * .05)] : mains === 'croises' ? [V(-.01, .74, s * .215), V(.17, .75, -s * .045)] : [V(-.02, .74, s * .215), V(.2, .665, s * .1)]);
    return { tronc: tr, redresse: (o.penche ?? .2) - .04, bras, jambes: [1, -1].map(s => [V(-.01, .57, s * .085), V(j[0], j[1], s * .1), V(j[2], j[3], s * .1)]) }; };
  const debout = (bras, y = .9) => ({ tronc: M(0, y, 0), redresse: 0, bras, jambes: [1, -1].map(s => [V(0, y, s * .085), V(.015, y / 2, s * .09), V(-.01, .09, s * .095)]) });

  // qui est assis où : [rang 0 (fond) à 8 (avant), place 0 à 3 (côté conducteur → côté porte), personne, pose]
  const gens = [
    [8, 0, { haut: 2, bas: 2, jupe: true, f: true, poil: 'foulard', coiffe: '#17508f', regard: .25 }, { bras: 'croises' }],
    [8, 1, { haut: '#f3f3f0', bas: '#23407a', poil: 'ras', col: '#e2e2df', pied: '#c8281f', regard: -.3 }, { bras: 'accoudoirs' }],
    [8, 3, { haut: '#e6b422', bas: '#2a2a30', f: true, poil: 'tresses', regard: .4 }, { bras: 'cuisses' }],
    [7, 0, { haut: '#1f7a55', bas: '#27406f', poil: 'gris', lunettes: true, col: '#17614a' }, { bras: 'croises' }],
    [7, 1, { haut: 4, bas: 4, jupe: true, f: true, poil: 'chignon', regard: .35 }, { bras: 'accoudoirs' }],
    [7, 2, { haut: '#3f6fb5', bas: '#25252b', poil: 'casquette', coiffe: '#22242a', casque: false, tel: true, regard: 0 }, { bras: 'devant' }],
    [7, 3, { haut: 5, bas: '#5a4a3b', poil: 'ras', dort: true }, { bras: 'croises', penche: .24 }],
    [6, 0, { haut: '#d9d2c5', bas: '#36332f', poil: 'afro', f: true, casque: false }, { bras: 'cuisses' }],
    [6, 1, { haut: 6, bas: '#2d2a2a', poil: 'ras', regard: -.5 }, { bras: 'cuisses' }],
    [6, 2, { haut: 1, bas: 1, jupe: true, f: true, poil: 'foulard', coiffe: '#c8281f', regard: .2 }, { bras: 'accoudoirs' }],
    [6, 3, { haut: '#8c2f3b', bas: '#2c3e63', poil: 'ras', casque: true }, { bras: 'cuisses' }],
    [5, 0, { haut: 3, bas: '#2a2a30', poil: 'casquette', coiffe: '#d3170f' }, { bras: 'accoudoirs' }],
    [5, 2, { haut: '#f0efe9', bas: '#3a4660', f: true, poil: 'chignon', lunettes: true, livre: true }, { bras: 'devant' }],
    [5, 3, { haut: '#4d7f96', bas: '#25252b', poil: 'gris' }, { bras: 'croises' }],
    [4, 1, { haut: 2, bas: '#2a2a30', f: true, poil: 'tresses' }, { bras: 'accoudoirs', cote: -.16, penche: .1 }],
    [4, 2, { haut: '#e9e4d8', bas: '#4a3d33', poil: 'ras' }, { bras: 'accoudoirs' }],
    [3, 0, { haut: 1, bas: 1, jupe: true, f: true, poil: 'foulard', coiffe: '#f4c80f' }, { bras: 'croises', penche: .08 }],
    [3, 2, { haut: 6, bas: '#2a2a30', poil: 'casquette', coiffe: '#f4c80f' }, { bras: 'accoudoirs', cote: .17, penche: .1 }],
    [2, 1, { haut: '#3b6fa8', bas: '#25252b', poil: 'ras' }, { bras: 'accoudoirs', cote: -.12, penche: .12 }],
    [2, 3, { haut: 4, bas: 4, jupe: true, f: true, poil: 'chignon' }, { bras: 'cuisses', penche: .1 }],
    [1, 2, { haut: 3, bas: '#2a2a30', f: true, poil: 'tresses' }, { bras: 'accoudoirs', cote: .1, penche: .1 }]
  ];
  gens.filter((_, i) => !leger || i < 18).forEach(([r, p, o, pose], i) => { const [x, z] = places[r * 4 + p]; if (vide(x, z)) return; personne(M(x, SOL, z), { peau: PEAUX[(i * 3 + r) % 5], ...o }, assis(pose)); });
  // conducteur au volant, en polo jaune
  personne(M(5.5, SOL, -.65), { peau: PEAUX[1], haut: 8, manche: 8, bas: '#5c1c22', poil: 'casquette', coiffe: '#d3170f', col: '#d3170f' }, { ...assis({ penche: .1 }), bras: [1, -1].map(s => [V(.12, .8, s * .26), V(.36, .9, s * .16)]) });
  const passagers = new THREE.Mesh(mergeGeometries(corps.splice(0)), mat); objet.add(passagers);

  // hôtesse : accueille à l'avant, puis passe derrière quand le regard se retourne
  const hotesse = new THREE.Group(), avant = tetes.length;
  personne(new THREE.Matrix4(), { peau: PEAUX[3], haut: 7, manche: 7, bord: '#f4c80f', col: '#f4c80f', blason: true, bas: '#17171b', f: true, poil: 'natte', pied: '#1c1a1b' }, debout([[V(.02, 1.17, .29), V(.13, 1.02, .25)], [V(.06, 1.2, -.3), V(.2, 1.42, -.33)]]));
  const h = tetes[avant]; h.a = .6; hotesse.add(new THREE.Mesh(corps[0], mat), h.m); objet.add(hotesse);

  const Q = new THREE.Matrix4(), R = new THREE.Euler();
  const anime = (t, versArriere, fixe) => {
    if (versArriere) { hotesse.position.set(-1.05, SOL, .02); hotesse.rotation.y = 0; } else { hotesse.position.set(4.7, SOL, .1); hotesse.rotation.y = Math.PI; }
    if (!fixe) tetes.forEach(({ m, h, ph, a }) => { m.matrix.multiplyMatrices(h, Q.makeRotationFromEuler(R.set(Math.sin(t * .5 + ph) * .04 * a, Math.sin(t * .37 + ph * 2) * .22 * a, Math.sin(t * .6 + ph) * .035 * a))); m.matrixWorldNeedsUpdate = true; });
  };
  anime(0, false, true);
  return { objet, anime };
}
