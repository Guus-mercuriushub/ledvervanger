// Startpagina: de rekenaar per plek. Kies een plek, stel het aantal lampen en de uren in; het bedrag rekent live mee.
// Besparing per jaar = (oud - nieuw) W x uren x 365 / 1000 x € 0,30 x aantal. Zonder JavaScript staat de garage er al uitgerekend.
const PRIJS = 0.3;
const euro = (n) => '€ ' + n.toLocaleString('nl-NL', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const r = document.querySelector('[data-rekenaar]');
if (r) {
  const $ = (s) => r.querySelector(s);
  const $$ = (s) => [...r.querySelectorAll(s)];
  const uren = $('[data-r-uren]'), aantal = $('[data-r-aantal]');
  let plek = $$('[data-plek]')[0], n = Number(plek.dataset.n) || 1, gemeld = false;

  const meld = () => {
    if (gemeld) return;
    gemeld = true;
    window.lvTrack?.('reken', { blok: 'plekken', plek: plek.dataset.plek });
  };

  function reken() {
    const oud = Number(plek.dataset.oud), nieuw = Number(plek.dataset.nieuw), u = Number(uren.value);
    const kwh = (w) => w * u * 365 / 1000 * PRIJS * n;
    aantal.textContent = n;
    $('[data-r-uren-out]').textContent = u;
    $('[data-r-euro]').textContent = euro(kwh(oud) - kwh(nieuw));
    $('[data-r-oud]').textContent = euro(kwh(oud));
    $('[data-r-nieuw]').textContent = euro(kwh(nieuw));
    uren.style.setProperty('--vul', ((u - Number(uren.min)) / (Number(uren.max) - Number(uren.min)) * 100).toFixed(1) + '%');
  }

  function kies(id) {
    plek = $(`[data-plek="${id}"]`);
    n = Number(plek.dataset.n) || 1;
    $$('[data-plek]').forEach((el) => { el.hidden = el !== plek; });
    $$('[data-plek-shop]').forEach((el) => { el.hidden = el.dataset.plekShop !== id; });
    $$('[data-plek-foto]').forEach((el) => el.classList.toggle('is-on', el.dataset.plekFoto === id));
    reken();
  }

  $$('input[name="plek"]').forEach((i) => i.addEventListener('change', () => { kies(i.value); meld(); }));
  $('[data-r-plus]').addEventListener('click', () => { n = Math.min(n + 1, 40); reken(); meld(); });
  $('[data-r-min]').addEventListener('click', () => { n = Math.max(n - 1, 1); reken(); meld(); });
  uren.addEventListener('input', () => { reken(); meld(); });
  r.classList.add('is-live');
  reken();
}
