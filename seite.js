'use strict';
// Kleine Helfer für die Startseite: Reiter schalten selbst weiter, der Hell/Dunkel-Regler lässt sich ziehen.
(() => {
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tabs = document.querySelector('.tabs');
  if (tabs) {
    const knoepfe = [...tabs.querySelectorAll('.tab')];
    const felder = [...document.querySelectorAll('.pane')];
    let aktuell = 0, uhr = null, sichtbar = false;
    const zeige = i => {
      aktuell = (i + knoepfe.length) % knoepfe.length;
      knoepfe.forEach((k, n) => { k.classList.toggle('is-on', n === aktuell); k.setAttribute('aria-selected', String(n === aktuell)); });
      felder.forEach((f, n) => f.classList.toggle('is-on', n === aktuell));
      // Fortschrittsbalken neu starten
      const bar = knoepfe[aktuell].querySelector('.bar'); bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = '';
    };
    const start = () => { stop(); if (!ruhig && sichtbar) uhr = setTimeout(() => { zeige(aktuell + 1); start(); }, 6500); };
    const stop = () => { clearTimeout(uhr); uhr = null; };
    knoepfe.forEach((k, n) => k.addEventListener('click', () => { zeige(n); tabs.classList.add('stopp'); stop(); }));
    new IntersectionObserver(e => { sichtbar = e[0].isIntersecting; sichtbar ? start() : stop(); }, { threshold: .35 }).observe(tabs);
  }
  const cmp = document.getElementById('cmp');
  if (cmp) {
    const regler = cmp.querySelector('input');
    regler.addEventListener('input', () => { cmp.classList.remove('auto'); cmp.style.animation = 'none'; cmp.style.setProperty('--pos', regler.value + '%'); });
  }
})();
