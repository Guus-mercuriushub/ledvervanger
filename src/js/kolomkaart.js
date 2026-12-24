// Kolomkaart in de rechterkolom van een gids: één plakkende kaart voor de hele gids. De kaart blijft op zijn plek (CSS sticky);
// hier wisselen alleen de markering in "In dit artikel" en het product, als een ander hoofdstuk de leeslijn passeert.
const breed = matchMedia('(min-width: 1024px)');

function init(groep) {
  const kaart = groep.querySelector('[data-kolomkaart]');
  const delen = [...groep.querySelectorAll('[data-kap]')];
  if (!kaart || delen.length < 2) return;
  const regels = [...kaart.querySelectorAll('.kkaart__toc li')];
  const blokken = [...kaart.querySelectorAll('[data-kk]')];
  let nu = null;

  const zet = (deel) => {
    if (deel === nu) return;
    nu = deel;
    const id = deel.dataset.kap;
    for (const li of regels) {
      const a = li.firstElementChild, aan = a.hash === '#' + id;
      li.classList.toggle('is-nu', aan);
      if (aan) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    }
    const kies = deel.dataset.kapSet;
    if (!kies) return;
    for (const b of blokken) {
      const aan = b.dataset.kk === kies;
      b.classList.toggle('is-on', aan);
      // de shopklik hoort bij het hoofdstuk dat in beeld is
      if (aan) for (const a of b.querySelectorAll('a')) {
        const u = new URL(a.href);
        u.searchParams.set('utm_content', (a.classList.contains('kkaart__cat') ? 'kolomkaart-cat-' : 'kolomkaart-') + id);
        a.href = u.href;
      }
    }
  };

  // Leeslijn op 35% van het venster: het deel dat daar staat is het huidige hoofdstuk
  const kijk = new IntersectionObserver((rijen) => {
    for (const r of rijen) {
      if (r.target !== groep) { if (r.isIntersecting) zet(r.target); }
      // weer boven de tekst (terug naar de kop): terug naar het eerste hoofdstuk
      else if (!r.isIntersecting && r.boundingClientRect.top > 0) zet(delen[0]);
    }
  }, { rootMargin: '-35% 0px -65% 0px' });
  const schakel = () => { kijk.disconnect(); if (breed.matches) [groep, ...delen].forEach((d) => kijk.observe(d)); };
  breed.addEventListener('change', schakel);
  schakel();
}

document.querySelectorAll('.kapgroep').forEach(init);
