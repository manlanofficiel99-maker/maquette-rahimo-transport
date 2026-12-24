// Avant le premier affichage : la page s'ouvre de nuit. Si la 3D ne vient pas, le jour se lève quand même.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const h = document.documentElement; h.classList.add('avant-jour');
  setTimeout(() => { if (!h.classList.contains('pret')) h.classList.remove('avant-jour'); }, 9000);
}
