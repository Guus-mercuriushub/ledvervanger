// Rekenblokken: per plek in huis (aantal lampen) en de halogeen-vergelijker (uren per dag).
// Besparing per jaar = (oud - nieuw) W x uren x 365 / 1000 x € 0,30 x aantal.
const PRIJS = 0.3;
const euro = (n) => '€ ' + n.toLocaleString('nl-NL', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

document.querySelectorAll('[data-reken]').forEach((el) => {
  const oud = Number(el.dataset.oud), nieuw = Number(el.dataset.nieuw);
  const out = el.querySelector('[data-aantal]'), val = el.querySelector('[data-euro]');
  let n = Number(out.textContent) || 1;
  // data-rond: het blok besparing in een gids, met een rond bedrag en de kosten per jaar bij de balken
  const rond = 'rond' in el.dataset, kosten = (w) => w * 3 * 365 / 1000 * PRIJS * n;
  const ko = el.querySelector('[data-kost-oud]'), kn = el.querySelector('[data-kost-nieuw]');
  const set = () => {
    out.textContent = n;
    val.textContent = rond ? '€ ' + Math.round(kosten(oud - nieuw)).toLocaleString('nl-NL') : euro(kosten(oud - nieuw));
    if (rond) { ko.textContent = euro(kosten(oud)); kn.textContent = euro(kosten(nieuw)); }
  };
  el.querySelector('[data-plus]').addEventListener('click', () => { n = Math.min(n + 1, 40); set(); });
  el.querySelector('[data-min]').addEventListener('click', () => { n = Math.max(n - 1, 1); set(); });
});

// Vergelijkers: halogeen op de homepage en het blok gloeilamp of LED. Balken zijn optioneel; de schuif ook
// (in de wijzer zet wijzer.js de uren via window.lvVergelijk).
function vergelijk(el, urenVast) {
  const oud = Number(el.dataset.oud), nieuw = Number(el.dataset.nieuw);
  const range = el.querySelector('[data-uren-range]');
  const zet = (sel, v) => el.querySelectorAll(sel).forEach((n) => { n.textContent = v; });
  const set = (u) => {
    const ko = oud * u * 365 / 1000 * PRIJS, kn = nieuw * u * 365 / 1000 * PRIJS;
    zet('[data-uren-out]', u); zet('[data-uren-tekst]', u);
    zet('[data-kost-oud]', euro(ko)); zet('[data-kost-nieuw]', euro(kn)); zet('[data-kost-diff]', euro(ko - kn));
    // de balken schalen tegen 12 uur van de oude lamp, zodat ze meegroeien met de schuif
    const max = oud * 12;
    el.querySelector('.bar--oud .bar__fill')?.style.setProperty('--v', (oud * u / max).toFixed(3));
    el.querySelector('.bar--nieuw .bar__fill')?.style.setProperty('--v', (nieuw * u / max).toFixed(3));
  };
  if (range && !el.dataset.klaar) { el.dataset.klaar = '1'; range.addEventListener('input', () => set(Number(range.value))); }
  set(urenVast || (range ? Number(range.value) : Number(el.dataset.uren) || 3));
}
window.lvVergelijk = vergelijk;
document.querySelectorAll('[data-vergelijk]').forEach((el) => vergelijk(el));
