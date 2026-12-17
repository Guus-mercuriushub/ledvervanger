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
  // Vegen volgt de vinger 1:1 (vanaf waar je pakte), met weerstand bij de eerste en laatste.
  // Bij loslaten bepaalt de snelheid waar de veeg naartoe gaat (zoals scrollen uitloopt).
  const veeg = el.querySelector('[data-kaart-veeg]');
  const stil = matchMedia('(prefers-reduced-motion: reduce)');
  const fotos = () => [...veeg.querySelectorAll('.pkaart__foto')];
  const rek = (d, dim) => (d * dim * 0.55) / (dim + 0.55 * Math.abs(d));
  let x0 = null, y0 = 0, richting = null, spoor = [];
  const zet = (dx) => {
    const f = fotos().find((n) => n.classList.contains('is-on'));
    if (!f) return;
    const rand = (dx > 0 && i === 0) || (dx < 0 && i === n - 1);
    const x = rand ? rek(dx, veeg.clientWidth) : dx;
    f.style.transition = 'none';
    f.style.transform = `translateX(${x}px)`;
  };
  const los = () => { for (const f of fotos()) { f.style.transition = ''; f.style.transform = ''; } };
  veeg.addEventListener('pointerdown', (e) => {
    if (e.button > 0) return;
    x0 = e.clientX; y0 = e.clientY; richting = null; spoor = [{ x: e.clientX, t: e.timeStamp }];
  });
  veeg.addEventListener('pointermove', (e) => {
    if (x0 == null) return;
    const dx = e.clientX - x0, dy = e.clientY - y0;
    if (!richting) {
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
      richting = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      if (richting === 'y') { x0 = null; return; }
      veeg.setPointerCapture?.(e.pointerId);
    }
    spoor.push({ x: e.clientX, t: e.timeStamp }); if (spoor.length > 6) spoor.shift();
    if (!stil.matches) zet(dx);
  });
  const einde = (e, telt) => {
    if (x0 == null) return;
    const dx = e.clientX - x0; x0 = null;
    if (!telt || richting !== 'x') { los(); return; }
    const a = spoor[0], b = spoor[spoor.length - 1];
    const v = b && a && b.t > a.t ? (b.x - a.x) / (b.t - a.t) * 1000 : 0; // px per seconde
    const eind = dx + (v / 1000) * 0.998 / (1 - 0.998);
    const drempel = Math.min(80, veeg.clientWidth / 4);
    los();
    if (eind < -drempel) ga(i + 1); else if (eind > drempel) ga(i - 1);
  };
  veeg.addEventListener('pointerup', (e) => einde(e, true));
  veeg.addEventListener('pointercancel', (e) => einde(e, false));
  veeg.addEventListener('click', (e) => { if (richting === 'x') { e.preventDefault(); e.stopPropagation(); } }, true);
}
window.lvKaart = init;
document.querySelectorAll('[data-kaart]').forEach(init);
