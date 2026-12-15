// Productkaart: tot drie LED's in één kaart. Swipen over de foto, de pijlknoppen of de pijltjestoetsen
// wisselen het product; foto, tekst en knop wisselen mee (de morph zit in site.css).
function init(el) {
  if (!el || el.dataset.kaartKlaar) return;
  el.dataset.kaartKlaar = '1';
  const delen = [...el.querySelectorAll('[data-i]')];
  const n = el.querySelectorAll('.pkaart__item').length;
  if (n < 2) return;
  const pos = el.querySelector('[data-kaart-pos]');
  const vorige = el.querySelector('[data-kaart-vorige]');
  const volgende = el.querySelector('[data-kaart-volgende]');
  let i = 0;
  const ga = (k) => {
    if (k < 0 || k >= n || k === i) return;
    i = k;
    for (const d of delen) {
      const j = Number(d.dataset.i);
      d.classList.toggle('is-on', j === i);
      d.classList.toggle('is-voor', j < i);
      d.classList.toggle('is-na', j > i);
      if (d.tagName === 'A') d.hidden = j !== i;
      else if (!d.classList.contains('pkaart__korting')) d.setAttribute('aria-hidden', String(j !== i));
    }
    if (pos) pos.textContent = i + 1;
    vorige.disabled = i === 0;
    volgende.disabled = i === n - 1;
  };
  vorige.addEventListener('click', () => ga(i - 1));
  volgende.addEventListener('click', () => ga(i + 1));
  el.addEventListener('keydown', (e) => {
    if (e.target.closest('input, select, textarea')) return;
    if (e.key === 'ArrowRight') { ga(i + 1); }
    else if (e.key === 'ArrowLeft') { ga(i - 1); }
  });
  const veeg = el.querySelector('[data-kaart-veeg]');
  let x0 = null;
  veeg.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
  veeg.addEventListener('pointercancel', () => { x0 = null; });
  veeg.addEventListener('pointerup', (e) => {
    if (x0 == null) return;
    const dx = e.clientX - x0; x0 = null;
    if (dx < -40) ga(i + 1); else if (dx > 40) ga(i - 1);
  });
}
window.lvKaart = init;
document.querySelectorAll('[data-kaart]').forEach(init);
