// Rekenblokken: per plek in huis (aantal lampen) en de halogeen-vergelijker (uren per dag).
// Besparing per jaar = (oud - nieuw) W x uren x 365 / 1000 x € 0,30 x aantal.
const PRIJS = 0.3;
const euro = (n) => '€ ' + n.toLocaleString('nl-NL', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

document.querySelectorAll('[data-reken]').forEach((el) => {
  const oud = Number(el.dataset.oud), nieuw = Number(el.dataset.nieuw);
  const out = el.querySelector('[data-aantal]'), val = el.querySelector('[data-euro]');
  let n = Number(out.textContent) || 1;
  const set = () => { out.textContent = n; val.textContent = euro((oud - nieuw) * 3 * 365 / 1000 * PRIJS * n); };
  el.querySelector('[data-plus]').addEventListener('click', () => { n = Math.min(n + 1, 40); set(); });
  el.querySelector('[data-min]').addEventListener('click', () => { n = Math.max(n - 1, 1); set(); });
});

document.querySelectorAll('[data-vergelijk]').forEach((el) => {
  const oud = Number(el.dataset.oud), nieuw = Number(el.dataset.nieuw);
  const range = el.querySelector('[data-uren-range]');
  const set = () => {
    const u = Number(range.value);
    const ko = oud * u * 365 / 1000 * PRIJS, kn = nieuw * u * 365 / 1000 * PRIJS;
    el.querySelector('[data-uren-out]').textContent = u;
    el.querySelector('[data-kost-oud]').textContent = euro(ko);
    el.querySelector('[data-kost-nieuw]').textContent = euro(kn);
    el.querySelector('[data-kost-diff]').textContent = euro(ko - kn);
    // de balken schalen tegen 12 uur halogeen, zodat ze meegroeien met de schuif
    const max = oud * 12;
    el.querySelector('.bar--oud .bar__fill').style.setProperty('--v', (oud * u / max).toFixed(3));
    el.querySelector('.bar--nieuw .bar__fill').style.setProperty('--v', (nieuw * u / max).toFixed(3));
  };
  range.addEventListener('input', set);
  set();
});
