// Caméra, rendu et enchaînement des plans.
import * as THREE from 'three';
import { creerBus } from './bus.js';
import { creerMonde } from './monde.js';
import { creerInterieur } from './interieur.js';

// p : caméra, c : cible, f : focale, s : décalage à l'écran (ordinateur), z : recul sur mobile, m : décalage vertical sur mobile
const PLANS = {
  aube:    { p: [15.4, .95, 5.4], c: [5.2, 1.5, 0], f: 30, s: [.21, -.05], z: 1.35, m: -.16, a: 'nuit', v: 0 },
  bord:    { a: 'bord', v: 1, s: [0, 0] },
  accueil: { p: [18.2, 1.9, 14.6], c: [.4, 1.95, 0], f: 30, s: [.165, -.13], z: 1.62, m: -.2, a: 'matin', v: 1 },
  face:    { p: [18.6, 1.6, 8.2], c: [1.2, 1.9, 0], f: 30, s: [.2, 0], z: 1.5, m: .2, a: 'jour', v: .9 },
  profil:  { p: [.5, 2.2, 24], c: [0, 1.95, 0], f: 36, s: [.18, 0], z: 1.75, m: .22, a: 'jour', v: 1 },
  arriere: { p: [-16.8, 3.9, -12.4], c: [-.6, 1.8, 0], f: 32, s: [.17, 0], z: 1.45, m: .2, a: 'bobo', v: 1 },
  haut:    { p: [10, 10, 12.5], c: [0, 1.2, 0], f: 34, s: [.18, 0], z: 1.5, m: .2, a: 'jour', v: 1 },
  voyage:  { p: [-16, 3.6, 13.5], c: [8, 3.4, -9], f: 42, s: [.14, 0], z: 1.18, m: .17, a: 'matin', v: 1.1 },
  nuit:    { p: [14.5, 1.15, 8.5], c: [.9, 1.9, 0], f: 30, s: [.17, -.02], z: 1.6, m: .18, a: 'nuit', v: 1 }
};

// Trajet dans la cabine : [avancement, position, regard]
const ALLEE = [[.12, [-5.5, 2.92, 0], [4, 2.35, 0]], [.5, [.6, 2.8, 0], [8, 2.2, 0]], [.57, [2.4, 2.8, 0], [8, 2.3, .4]], [.72, [4.55, 2.62, -.3], [1.6, 1.95, .35]], [1, [4.9, 2.6, -.35], [1.6, 1.95, .35]]];

export async function lancerScene(canvas, { sobre }) {
  const leger = matchMedia('(max-width: 820px)').matches || (navigator.hardwareConcurrency || 8) <= 4;
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
  let dpr = Math.min(devicePixelRatio || 1, leger ? 1.5 : 1.75);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, .3, 700);
  // reflets : un studio de ciel, de sol et de bandes lumineuses
  { const s = new THREE.Scene(), b = (w, h, d, x, y, z, c, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(x, y, z); s.add(m); };
    s.background = new THREE.Color('#a9c8dc'); b(80, .1, 80, 0, -3, 0, '#8f5538', .7); b(80, 1.4, .1, 0, 4, 30, '#ffffff', 3.5); b(80, 1.4, .1, 0, 4, -30, '#ffffff', 3); b(.1, 2, 40, 30, 7, 0, '#fff3dc', 3); b(30, .1, 5, 0, 22, 4, '#ffffff', 5); b(80, 3, .1, 0, -1, 31, '#4d3a30', 1); b(80, 3, .1, 0, -1, -31, '#4d3a30', 1);
    const pm = new THREE.PMREMGenerator(r); scene.environment = pm.fromScene(s, .02).texture; pm.dispose(); }
  const monde = creerMonde(scene, leger), bus = await creerBus({ leger, aniso: Math.min(8, r.capabilities.getMaxAnisotropy()) }); scene.add(bus.objet);
  const cabine = creerInterieur({ leger, mot: bus.mot }); scene.add(cabine);
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); document.documentElement.classList.add('sans3d'); }); canvas.addEventListener('webglcontextrestored', () => document.documentElement.classList.remove('sans3d'));

  let plan = 'accueil', prog = 0, dist = 0, t = 0, tour = 0, tourCible = 0, forceNuit = false, vit = sobre ? 0 : 1, L = 1, H = 1, actif = true, dernier = 0, ligne = '';
  const pos = new THREE.Vector3(24, 3.2, 9), cib = new THREE.Vector3(0, 1.9, 0); let foc = 30, sx = .1, sy = 0, premiere = true;
  const P = new THREE.Vector3(), Ci = new THREE.Vector3();
  function taille() { L = canvas.clientWidth || innerWidth; H = canvas.clientHeight || innerHeight; r.setPixelRatio(Math.min(dpr, Math.max(.7, Math.sqrt(3.2e6 / (L * H))))); r.setSize(L, H, false); cam.aspect = L / H; }
  taille(); let attente; addEventListener('resize', () => { clearTimeout(attente); attente = setTimeout(() => { taille(); if (sobre) image(0, true); }, 90); });

  let ouvre = !sobre, clin = 0, dedans = false; const A = new THREE.Vector3(), D = new THREE.Vector3();
  function abord(dt, net) {
    let i = 0; while (i < ALLEE.length - 2 && prog > ALLEE[i + 1][0]) i++;
    const [u0, p0, c0] = ALLEE[i], [u1, p1, c1] = ALLEE[i + 1], u = THREE.MathUtils.smoothstep(prog, u0, u1);
    P.set(...p0).lerp(A.set(...p1), u); D.set(...c0).sub(A.set(...p0)).normalize(); Ci.set(...c1).sub(A.set(...p1)).normalize();
    let a0 = Math.atan2(D.z, D.x), a1 = Math.atan2(Ci.z, Ci.x); if (a1 - a0 > Math.PI) a1 -= 2 * Math.PI; if (a0 - a1 > Math.PI) a1 += 2 * Math.PI;
    tour += (tourCible - tour) * (net ? 1 : 1 - Math.exp(-dt * 6)); const a = a0 + (a1 - a0) * u - tour, e = Math.asin(D.y) + (Math.asin(Ci.y) - Math.asin(D.y)) * u, k = net ? 1 : 1 - Math.exp(-dt * 5);
    pos.lerp(P, k); cib.lerp(D.set(Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)), k).normalize();
    foc = L / H < 1.05 ? 80 : L / H > 2 ? 50 : 60; const mob = L / H < 1.05; sx = mob ? 0 : .08; sy = mob ? .17 : 0;
    cam.near = .06; cam.position.copy(pos); if (!sobre) { cam.position.y += Math.sin(t * 5.1) * .004 + Math.sin(t * 1.9) * .008; cam.position.z += Math.sin(t * 1.3) * .006; }
    cam.fov = foc; cam.lookAt(A.copy(cam.position).add(cib)); cam.setViewOffset(L, H, -sx * L, sy * H, L, H); cam.updateProjectionMatrix();
    cabine.userData.anime(t, cib.x < 0, sobre); vit += ((sobre ? 0 : 1) - vit) * k; dist += vit * dt * 15; monde.maj(dist, net ? 10 : dt, vit); r.render(scene, cam);
  }
  function image(dt, net) {
    const int = plan === 'bord'; if (int !== dedans) { dedans = int; cabine.visible = int; bus.objet.visible = !int; net = true; cam.near = .3; r.shadowMap.autoUpdate = !int; r.shadowMap.needsUpdate = true; }
    if (int) return abord(dt, net);
    if (ouvre && t > 1.9) { ouvre = false; monde.ambiance(PLANS[plan].a); document.documentElement.classList.remove('avant-jour'); }
    const q = PLANS[ouvre ? 'aube' : plan], mob = L / H < 1.05, k = net ? 1 : 1 - Math.exp(-dt * (premiere ? 1.25 : 2.5));
    P.set(...q.p); Ci.set(...q.c);
    const rec = mob ? q.z * Math.max(1, .62 / (L / H)) ** .55 : Math.max(1, (1.62 / (L / H)) ** .8); P.sub(Ci).multiplyScalar(rec).add(Ci);
    if (!sobre && plan !== 'voyage') P.applyAxisAngle(THREE.Object3D.DEFAULT_UP, (prog - .5) * .34);
    tour += (tourCible - tour) * (net ? 1 : 1 - Math.exp(-dt * 6)); P.applyAxisAngle(THREE.Object3D.DEFAULT_UP, tour); P.y = Math.max(P.y, .7);
    pos.lerp(P, k); cib.lerp(Ci, k); foc += (q.f - foc) * k; sx += ((mob ? 0 : q.s[0]) - sx) * k; sy += ((mob ? q.m : q.s[1]) - sy) * k;
    // ne jamais traverser la carrosserie pendant une transition
    cam.position.copy(pos); const hd = Math.hypot(cam.position.x * .72, cam.position.z); if (hd < 9) { const e = 9 / Math.max(hd, .01); cam.position.x *= e; cam.position.z *= e; }
    if (!sobre) { cam.position.y += Math.sin(t * .7) * .04; }
    cam.fov = foc; cam.lookAt(cib); cam.setViewOffset(L, H, -sx * L, sy * H, L, H); cam.updateProjectionMatrix();
    vit += ((sobre ? 0 : q.v) - vit) * k; dist += vit * dt * 15; monde.maj(dist, net ? 10 : dt, vit); bus.rouler(sobre ? 0 : t, dist); const n = Math.max(monde.etat.nuit, forceNuit ? 1 : 0); clin = Math.max(0, clin - dt); const eclat = clin > .7 || (clin > 0 && clin < .45) ? 1 : 0;
    bus.nuit(n, ouvre ? (t > .55 && t < .68) || t > .85 ? 1 : 0 : Math.max(n, eclat)); r.render(scene, cam);
  }
  let lents = 0, vus = 0, vifs = 0, essais = 2;
  function boucle(ms) { requestAnimationFrame(boucle); if (!actif || document.hidden) { dernier = 0; return; } const brut = dernier ? (ms - dernier) / 1000 : .016; dernier = ms; const dt = Math.min(brut, .05); t += dt; if (t > 6) premiere = false; image(dt);
    if (++vus > 150 && brut < .5) { vifs = brut < .019 ? vifs + 1 : 0; if (vifs > 240 && dpr < 1.25 && essais > 0) { essais--; vifs = lents = 0; dpr = Math.min(devicePixelRatio || 1, dpr < 1 ? 1 : 1.25); taille(); } lents = brut > (dpr > 1 ? .022 : .03) ? lents + 1 : Math.max(0, lents - 1); if (lents > 40 && dpr > .8) { dpr = dpr > 1 ? Math.max(1, dpr * .8) : .8; lents = 0; taille(); } else if (lents > 90 && !leger) { monde.sansOmbre(); lents = -1e9; } } }
  if (ouvre) { monde.ambiance('nuit'); pos.set(...PLANS.aube.p).multiplyScalar(1.04); cib.set(...PLANS.aube.c); vit = 0; monde.maj(0, 10, 0); }
  image(0, sobre); r.compile(cabine, cam, scene); if (!sobre) requestAnimationFrame(boucle);
  const refaire = () => { if (sobre) image(.0001, true); };
  const api = {
    plan(nom, p, amb, rep) { const q = PLANS[nom]; if (!q) return; prog = p; if (plan !== nom) { if (ouvre) { ouvre = false; document.documentElement.classList.remove('avant-jour'); } plan = nom; tourCible = 0; monde.ambiance(amb || q.a, rep); refaire(); } else if (amb) { monde.ambiance(amb, rep); } if (nom === 'bord') refaire(); },
    ville(amb, rep) { monde.ambiance(amb, rep); refaire(); },
    tourner(d) { tourCible += d; refaire(); }, orienter(a) { tourCible = a; refaire(); },
    phares(v) { forceNuit = v; monde.ambiance(v ? 'nuit' : PLANS[plan].a); refaire(); },
    girouette(txt) { if (txt !== ligne) { ligne = txt; bus.ligne(txt); refaire(); } },
    clin() { clin = 1.15; refaire(); },
    actif(v) { actif = v; }, infos: () => ({ dpr, appels: r.info.render.calls, tri: r.info.render.triangles, plan })
  };
  return api;
}
