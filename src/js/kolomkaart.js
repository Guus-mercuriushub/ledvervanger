// Kolomkaart in de rechterkolom van een gids: één plakkende kaart per segment. De kaart blijft op zijn plek (CSS sticky);
// hier wisselen alleen de markering in "In dit artikel" en het product, als een ander hoofdstuk de leeslijn passeert.
const breed = matchMedia('(min-width: 1160px)');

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
    // vragen en bronnen hebben geen eigen product: dan alleen "Terug naar boven"
    const kies = deel.dataset.kapSet === undefined ? 'slot' : deel.dataset.kapSet;
    for (const b of blokken) {
      const aan = b.dataset.kk === kies;
      b.classList.toggle('is-on', aan);
      // de shopklik hoort bij het hoofdstuk dat in beeld is
      if (aan && kies !== 'slot') for (const a of b.querySelectorAll('a')) {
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
      // weer boven het segment (bijvoorbeeld na "Terug naar boven"): terug naar het eerste hoofdstuk
      else if (!r.isIntersecting && r.boundingClientRect.top > 0) zet(delen[0]);
    }
  }, { rootMargin: '-35% 0px -65% 0px' });
  const schakel = () => { kijk.disconnect(); if (breed.matches) [groep, ...delen].forEach((d) => kijk.observe(d)); };
  breed.addEventListener('change', schakel);
  schakel();
}

document.querySelectorAll('.kapgroep').forEach(init);
