import { lancerScene } from './scene.js';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const racine = document.documentElement; racine.classList.add('js');
const sobre = matchMedia('(prefers-reduced-motion: reduce)').matches;
const el = (t, c, txt) => { const e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; };
const WA = '22677052088', wa = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const cfa = n => String(n).replace(/\B(?=(\d{3})+$)/g, '\u202f');

/* ---------- Lignes relevées sur rahimotransport.com et la page Facebook ----------
   j : jours (0 = dimanche), p : tarifs, g8 : convoi VVIP */
const T = [0, 1, 2, 3, 4, 5, 6];
const LIGNES = [
  { de: 'Ouagadougou', vers: 'Bobo-Dioulasso', h: ['07h30', '10h00', '10h30', '14h00', '14h30', '18h30', '23h30'], j: T, p: [7500, 9000] },
  { de: 'Ouagadougou', vers: 'Bobo-Dioulasso', h: ['12h30'], j: T, p: [7500], n: 'Convoi Classic, gare de Tanghin ou escale de Pissy' },
  { de: 'Ouagadougou', vers: 'Bobo-Dioulasso', h: ['10h00'], j: [5, 0], p: [15000], g8: 1 },
  { de: 'Bobo-Dioulasso', vers: 'Ouagadougou', h: ['07h30', '10h00', '10h30', '14h00', '14h30', '18h30', '23h55'], j: T, p: [7500, 9000] },
  { de: 'Bobo-Dioulasso', vers: 'Ouagadougou', h: ['12h30'], j: T, p: [7500], n: 'Convoi Classic, gare du Boulevard' },
  { de: 'Bobo-Dioulasso', vers: 'Ouagadougou', h: ['23h00'], j: [5, 0], p: [15000], g8: 1 },
  { de: 'Ouagadougou', vers: 'Banfora', h: ['07h30', '10h00', '10h30', '14h00', '14h30', '23h30'], j: T, p: [9500, 11000] },
  { de: 'Bobo-Dioulasso', vers: 'Banfora', h: ['06h00', '08h30', '12h30', '15h30', '18h00', '20h30'], j: T, p: [2000] },
  { de: 'Ouagadougou', vers: 'Abidjan', h: ['09h00'], j: T, p: [29500, 32500, 37500], n: 'Via Bouaké et Yamoussoukro' },
  { de: 'Ouagadougou', vers: 'Abidjan', h: ['07h00'], j: [2, 4, 0], p: [80000], g8: 1 },
  { de: 'Abidjan', vers: 'Ouagadougou', h: ['08h00'], j: [2, 4, 6], p: [], g8: 1 },
  { de: 'Bobo-Dioulasso', vers: 'Abidjan', h: ['15h00'], j: T, p: [22000, 25000, 30000], n: 'Via Bouaké et Yamoussoukro' },
  { de: 'Ouagadougou', vers: 'Bouaké', h: ['09h00'], j: T, p: [] }, { de: 'Ouagadougou', vers: 'Yamoussoukro', h: ['09h00'], j: T, p: [] },
  { de: 'Bobo-Dioulasso', vers: 'Bouaké', h: ['15h00'], j: T, p: [] }, { de: 'Bobo-Dioulasso', vers: 'Yamoussoukro', h: ['15h00'], j: T, p: [] },
  { de: 'Ouagadougou', vers: 'Lomé', h: ['04h00'], j: [1, 2, 3, 4, 5, 0], p: [20000] },
  { de: 'Bobo-Dioulasso', vers: 'Lomé', h: ['18h30'], j: [1, 3, 6, 0], p: [27500] }
];
const VILLES = ['Ouagadougou', 'Bobo-Dioulasso', 'Banfora', 'Bouaké', 'Yamoussoukro', 'Abidjan', 'Lomé'];
const FICHES = [
  { v: 'Ouagadougou', a: 'matin', r: 'ouaga', t: "Le siège, avenue des Arts, à Kalgondin. Départs aussi des gares de Tanghin et Wayalgin, et de l'escale de Pissy.", s: 'OUAGADOUGOU', vers: 'Bobo-Dioulasso', b: 'Voir les départs de Ouagadougou', depuis: 1 },
  { v: 'Bobo-Dioulasso', a: 'bobo', r: 'bobo', t: 'La ville de la grande mosquée en banco. Huit départs classiques par jour depuis Ouagadougou, et le G8 VVIP le vendredi et le dimanche.', s: 'OUAGA - BOBO', arr: ['Ouagadougou', 'Boromo', 'Bobo'] },
  { v: 'Banfora', a: 'banfora', r: 'banfora', t: 'Les cascades de Karfiguéla et les dômes de Fabédougou. Six départs par jour depuis Ouagadougou, six depuis Bobo.', s: 'OUAGA - BANFORA', arr: ['Ouagadougou', 'Bobo', 'Banfora'] },
  { v: 'Abidjan', a: 'abidjan', r: 'abidjan', t: 'Le Plateau et la lagune Ébrié au bout de la route. Un départ chaque jour, et le G8 VVIP le mardi, le jeudi et le dimanche.', s: 'OUAGA - ABIDJAN', arr: ['Ouagadougou', 'Bouaké', 'Yamoussoukro', 'Abidjan'] },
  { v: 'Lomé', a: 'lome', r: 'lome', t: "L'océan, sans prendre l'avion. Rahimo propose aussi des chambres climatisées ou ventilées sur place.", s: 'OUAGA - LOMÉ', arr: ['Ouagadougou', 'Lomé'] }
];
let monde = null, fiche = 0;

/* ---------- Heure de Ouagadougou (GMT) ---------- */
const maintenant = () => { const d = new Date(); return { iso: d.toISOString().slice(0, 10), j: d.getUTCDay(), m: d.getUTCHours() * 60 + d.getUTCMinutes() }; };
const min = h => +h.slice(0, 2) * 60 + +h.slice(3);
function prochain() {
  const n = maintenant(), t = LIGNES.filter(l => l.de === 'Ouagadougou' && l.vers === 'Bobo-Dioulasso' && !l.g8).flatMap(l => l.h).sort();
  const h = t.find(x => min(x) > n.m) || t[0]; let r = min(h) - n.m; if (r <= 0) r += 1440;
  $('#p-heure').textContent = h; $('#p-attente').textContent = r < 60 ? `Dans ${r} min` : `Dans ${Math.floor(r / 60)} h ${String(r % 60).padStart(2, '0')}`;
}
prochain(); setInterval(prochain, 30000);

/* ---------- Tableau des départs ---------- */
const de = $('#de'), vers = $('#vers'), jour = $('#jour'), places = $('#places'), tableau = $('#tableau');
VILLES.forEach(v => { de.add(new Option(v)); vers.add(new Option(v)); });
de.value = 'Ouagadougou'; vers.value = 'Bobo-Dioulasso'; jour.value = jour.min = maintenant().iso;
const joli = iso => new Date(iso + 'T12:00:00Z').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
function departs() {
  tableau.replaceChildren(); const n = maintenant(), iso = /^\d{4}-\d\d-\d\d$/.test(jour.value) ? jour.value : n.iso, j = new Date(iso + 'T12:00:00Z').getUTCDay();
  const meme = de.value === vers.value, tous = LIGNES.filter(l => l.de === de.value && l.vers === vers.value);
  const res = tous.filter(l => l.j.includes(j)).flatMap(l => l.h.map(h => ({ ...l, h }))).sort((a, b) => a.h.localeCompare(b.h) || (b.g8 || 0) - (a.g8 || 0));
  const demande = h => `Bonjour Rahimo, je souhaite réserver un voyage ${de.value} – ${vers.value}, le ${joli(iso)}${h || ''}, pour ${places.value} voyageur${places.value === '1' ? '' : 's'}. Merci de me confirmer la place et le tarif.`;
  const lien = (txt, msg, nom) => { const a = el('a', 'btn', txt); a.href = wa(msg); a.target = '_blank'; a.rel = 'noopener noreferrer'; if (nom) a.setAttribute('aria-label', nom); return a; };
  if (meme) { tableau.append(el('p', 'vide', "Choisissez une ville d'arrivée différente du départ.")); return; }
  if (!res.length) { const p = el('p', 'vide', tous.length ? `Pas de départ ${de.value} – ${vers.value} le ${joli(iso)}. Essayez un autre jour, ou demandez à l'agence.` : `L'horaire ${de.value} – ${vers.value} n'est pas publié. L'agence vous répond sur WhatsApp.`), d = el('p', 'vide'); d.append(lien("Demander l'horaire", demande())); tableau.append(p, d); return; }
  res.forEach((l, i) => {
    const r = el('div', 'dep' + (l.g8 ? ' vvip' : '')), passe = iso === n.iso && min(l.h) <= n.m; r.style.animationDelay = Math.min(i * 45, 400) + 'ms'; if (passe) r.classList.add('passe');
    const q = el('div', 'quoi'); q.append(el('b', '', l.g8 ? 'G8 VVIP' : 'Autocar climatisé'), el('span', '', passe ? "Parti aujourd'hui" : l.n || (l.g8 ? 'Fauteuil allongeable, écran individuel' : `${de.value} – ${vers.value}`)));
    const prix = l.p.length > 1 ? `dès ${cfa(l.p[0])} F` : l.p.length ? `${cfa(l.p[0])} F` : 'Tarif en agence';
    r.append(el('time', '', l.h), q, el('div', 'cout', prix)); if (!passe) r.append(lien('Réserver', demande(` à ${l.h}${l.g8 ? ' en G8 VVIP' : ''}`), `Réserver le départ de ${l.h}`)); tableau.append(r);
  });
}
[de, vers, jour, places].forEach(x => x.addEventListener('change', departs)); $('#trajet').addEventListener('submit', e => e.preventDefault());
$('#inverse').addEventListener('click', e => { [de.value, vers.value] = [vers.value, de.value]; e.currentTarget.classList.toggle('tourne'); departs(); });
departs();

/* ---------- Destinations ---------- */
const villes = $('#villes'), panneau = $('#ville');
function montrer(i) {
  fiche = i; const f = FICHES[i]; [...villes.children].forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  const h = el('h3', '', f.v), p = el('p', '', f.t), enfants = [h, p];
  if (f.arr) { const u = el('ul', 'arrets'); f.arr.forEach(a => u.append(el('li', '', a))); enfants.push(u); const pr = Math.min(...LIGNES.filter(l => l.de === 'Ouagadougou' && l.vers === f.v).flatMap(l => l.p)); enfants.push(el('p', 'prix', `Depuis Ouagadougou, dès ${cfa(pr)} F`)); } else enfants.push(el('p', 'prix'));
  const a = el('a', 'btn plein', f.b || `Voir les départs pour ${f.v}`); a.href = '#horaires'; a.addEventListener('click', () => { de.value = 'Ouagadougou'; vers.value = f.depuis ? f.vers : f.v; departs(); }); enfants.push(a);
  panneau.replaceChildren(...enfants); if (monde && planActif === 'voyage') { monde.ville(f.a, f.r); monde.girouette(f.s); }
}
FICHES.forEach((f, i) => { const b = el('button', '', f.v); b.type = 'button'; b.addEventListener('click', () => montrer(i)); villes.append(b); });

/* ---------- Plans 3D pilotés par le défilement ---------- */
const plans = $$('[data-plan]'), bande = $('#bande'), tete = $('#tete'); let planActif = 'accueil', dernierY = scrollY;
function defile() {
  const H = innerHeight, y = scrollY; let meilleur = null, aire = 0, prog = .5;
  for (const s of plans) { const r = s.getBoundingClientRect(), v = Math.min(r.bottom, H) - Math.max(r.top, 0); if (v > aire) { aire = v; meilleur = s; prog = Math.min(1, Math.max(0, (H - r.top) / (H + r.height))); } }
  if (monde) { monde.actif(!!meilleur); if (meilleur) { const n = meilleur.dataset.plan; if (volet(n)) return; if (n !== planActif) { planActif = n; poserVue(0, true); } if (n === 'voyage') { const f = FICHES[fiche]; monde.plan(n, prog, f.a, f.r); monde.girouette(f.s); } else { monde.plan(n, prog); monde.girouette('RAHIMO PRESTIGE'); } } }
  if (!sobre) { const b = bande.getBoundingClientRect(); if (b.top < H && b.bottom > 0) bande.style.transform = `translateX(${-(H - b.top) * .75}px)`; }
  if (Math.abs(y - dernierY) > 6) { tete.classList.toggle('cache', y > dernierY && y > 240 && !$('#menu').classList.contains('ouvert')); dernierY = y; }
}
/* passage dehors / dedans : les bandes de la livrée balaient l'écran */
let balaie = false, couvert = false; const bandes = [...$('#volet').children];
function volet(n) {
  if (sobre || couvert || (n === 'bord') === (planActif === 'bord')) return false;
  if (!balaie) { balaie = true; bandes.forEach((b, i) => b.animate([{ transform: 'translateX(-130%) skewX(-18deg)' }, { transform: 'translateX(0) skewX(-18deg)', offset: .42 }, { transform: 'translateX(0) skewX(-18deg)', offset: .58 }, { transform: 'translateX(130%) skewX(-18deg)' }], { duration: 900, delay: i * 70, easing: 'cubic-bezier(.6,0,.3,1)', fill: 'backwards' }));
    setTimeout(() => { couvert = true; defile(); couvert = false; }, 500); setTimeout(() => { balaie = false; defile(); }, 1150); }
  return true;
}
let prevu = false; const planifier = () => { if (!prevu) { prevu = true; requestAnimationFrame(() => { prevu = false; defile(); }); } };
addEventListener('scroll', planifier, { passive: true }); addEventListener('resize', planifier);

/* vues et rotation à la main */
const vues = $$('[data-angle]'), phares = $('#phares');
function poserVue(a, muet) { vues.forEach(b => b.setAttribute('aria-pressed', +b.dataset.angle === a)); if (phares.getAttribute('aria-pressed') === 'true' && muet) { phares.setAttribute('aria-pressed', 'false'); monde?.phares(false); } if (!muet) monde?.orienter(a); }
vues.forEach(b => b.addEventListener('click', () => poserVue(+b.dataset.angle)));
phares.addEventListener('click', () => { const v = phares.getAttribute('aria-pressed') !== 'true'; phares.setAttribute('aria-pressed', v); monde?.phares(v); });
/* klaxon : deux coups d'avertisseur à air, fabriqués par le navigateur */
let son = null; $('#klaxon').addEventListener('click', () => { monde?.clin();
  try { son ??= new AudioContext(); son.resume(); const f = son.createBiquadFilter(), g = son.createGain(), t0 = son.currentTime + .02; f.type = 'lowpass'; f.frequency.value = 1900; g.gain.value = 0; f.connect(g).connect(son.destination);
    [[0, .28], [.42, .62]].forEach(([d, l]) => { g.gain.setValueAtTime(0, t0 + d); g.gain.linearRampToValueAtTime(.13, t0 + d + .035); g.gain.setValueAtTime(.13, t0 + d + l - .08); g.gain.linearRampToValueAtTime(0, t0 + d + l); });
    [233, 294, 349].forEach((hz, i) => { const o = son.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(hz * .97, t0); o.frequency.linearRampToValueAtTime(hz, t0 + .07); o.detune.value = i * 5 - 5; o.connect(f); o.start(t0); o.stop(t0 + 1.1); }); } catch { /* pas de son sur cet appareil */ } });
/* prochain G8 : le tableau s'ouvre sur la bonne date */
$('#g8-date').addEventListener('click', () => { const l = LIGNES.find(x => x.g8), n = maintenant(); let d = new Date(n.iso + 'T12:00:00Z'); if (min(l.h[0]) <= n.m) d.setUTCDate(d.getUTCDate() + 1); while (!l.j.includes(d.getUTCDay())) d.setUTCDate(d.getUTCDate() + 1); de.value = l.de; vers.value = l.vers; jour.value = d.toISOString().slice(0, 10); departs(); });
let glisse = null; plans.forEach(s => { s.addEventListener('pointerdown', e => { if (e.button || e.target.closest('a,button,.carte,.accueil-texte')) return; glisse = e.clientX; }); });
addEventListener('pointermove', e => { if (glisse == null) return; monde?.tourner((glisse - e.clientX) * .0055); glisse = e.clientX; });
['pointerup', 'pointercancel', 'blur'].forEach(n => addEventListener(n, () => glisse = null));

/* ---------- Menu ---------- */
const menu = $('#menu'), ouvrir = $('#ouvrir');
const basculer = v => { menu.classList.toggle('ouvert', v); ouvrir.setAttribute('aria-expanded', v); document.body.style.overflow = v ? 'hidden' : ''; if (v) setTimeout(() => $('#fermer').focus(), 60); else if (menu.contains(document.activeElement)) ouvrir.focus(); };
ouvrir.addEventListener('click', () => basculer(true)); $('#fermer').addEventListener('click', () => basculer(false));
menu.addEventListener('click', e => { if (e.target.closest('a')) basculer(false); });
addEventListener('keydown', e => { if (!menu.classList.contains('ouvert')) return; if (e.key === 'Escape') { basculer(false); ouvrir.focus(); } if (e.key === 'Tab') { const f = [...menu.querySelectorAll('a,button')], a = f[0], z = f.at(-1); if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } } });
document.addEventListener('pointerdown', e => { if (menu.classList.contains('ouvert') && !menu.contains(e.target)) basculer(false); });
/* cabine appartient au G8, équipe et final à La compagnie */
const rubrique = s => { while (s && !s.id) s = s.previousElementSibling; return s?.id; };
const liens = [...menu.querySelectorAll('a')], vis = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) liens.forEach(a => a.hash === '#' + rubrique(e.target) ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current')); }), { rootMargin: '-45% 0px -50%' });
$$('main > *').forEach(s => vis.observe(s));

/* ---------- Photos ---------- */
if (!sobre) { const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.firstElementChild.classList.add('vu'); o.unobserve(e.target); } }), { rootMargin: '0px 0px -8%' });
  $$('.cabine figure, .equipe figure, .palmares figure').forEach(f => { const c = el('div', 'devoile'); const i = f.querySelector('img'); i.before(c); c.append(i); o.observe(f); }); }

/* ---------- Message ---------- */
const texte = $('#texte'), err = $('#err-texte');
$$('[data-sujet]').forEach(a => a.addEventListener('click', () => { $('#sujet').value = a.dataset.sujet; }));
texte.addEventListener('input', () => { if (texte.value.trim()) { texte.removeAttribute('aria-invalid'); err.textContent = ''; } });
$('#message').addEventListener('submit', e => { e.preventDefault(); const t = texte.value.trim(); if (!t) { texte.setAttribute('aria-invalid', 'true'); err.textContent = 'Écrivez votre message avant de continuer.'; texte.focus(); return; }
  const nom = $('#nom').value.trim(); window.open(wa(`Bonjour Rahimo,\nSujet : ${$('#sujet').value}\n${nom ? 'Nom : ' + nom + '\n' : ''}\n${t}`), '_blank', 'noopener'); });

/* ---------- Démarrage de la 3D ---------- */
montrer(0);
(async () => { try { await Promise.all(['800 20px Archivo', 'italic 900 20px Archivo'].map(f => document.fonts.load(f))); monde = await lancerScene($('#monde'), { sobre }); racine.classList.add('pret'); defile(); if (location.hostname === 'localhost') window.__monde = monde; } catch (e) { racine.classList.remove('avant-jour'); racine.classList.add('sans3d'); console.warn('3D indisponible', e); } })();
