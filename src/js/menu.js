// Menu en zoekscherm op elke pagina (sjabloon src/_includes/menu.njk). Zonder dit bestand zijn alle kopjes gewone links.
// Beelden in het menu laden pas als het opengaat (display: none + loading="lazy"); de zoeker en zijn index ook.
const html = document.documentElement;
const menu = document.querySelector('[data-menu]');
const scherm = document.querySelector('[data-zoekscherm]');
const kop = document.querySelector('[data-kop]');
const klein = matchMedia('(max-width: 899px)');

if (menu && scherm && kop) {
  const tg = kop.querySelector('[data-menu-tg]');
  const knoppen = [...document.querySelectorAll('[data-k]')];
  const kopKnoppen = knoppen.filter((b) => kop.contains(b));
  const zoekers = [...document.querySelectorAll('[data-zoek-open]')];
  const veld = scherm.querySelector('[data-q]');
  const achter = [document.querySelector('main'), document.querySelector('body > footer')].filter(Boolean);
  let open = null, terug = null;

  // de links in de header worden knoppen: spatie en Enter openen het scherm
  for (const b of [...kopKnoppen, ...zoekers, tg]) {
    b.setAttribute('role', 'button');
    b.setAttribute('aria-expanded', 'false');
    b.setAttribute('aria-controls', zoekers.includes(b) ? scherm.id : menu.id);
    b.addEventListener('keydown', (e) => { if (e.key === ' ') { e.preventDefault(); b.click(); } });
  }

  function stand() {
    html.classList.toggle('menu-op', open === 'menu');
    html.classList.toggle('zoek-op', open === 'zoek');
    if (open && !html.classList.contains('menu-dicht-slot')) html.style.setProperty('--sb', `${innerWidth - html.clientWidth}px`);
    if (!open) html.style.removeProperty('--sb');
    html.classList.toggle('menu-dicht-slot', !!open);
    achter.forEach((el) => { el.inert = !!open; });
    knoppen.forEach((b) => b.setAttribute('aria-expanded', String(open === 'menu' && b.dataset.k === menu.dataset.t)));
    zoekers.forEach((b) => b.setAttribute('aria-expanded', String(open === 'zoek')));
    tg.setAttribute('aria-expanded', String(!!open));
    tg.setAttribute('aria-label', open ? 'Sluiten' : 'Menu');
  }
  function sluit(focus = true) {
    if (!open) return;
    const naar = terug; open = null; terug = null; stand();
    if (focus && naar?.isConnected) naar.focus({ preventScroll: true });
  }
  // op een breed scherm is er altijd een lamp, voet of plek gekozen; op een telefoon begint alles dicht
  function kies(li, lijst) {
    for (const l of lijst) { l.classList.toggle('aan', l === li); l.firstElementChild.setAttribute('aria-expanded', String(l === li)); }
  }
  const lijsten = [...menu.querySelectorAll('.mn__pn > ul')].map((ul) => [...ul.children]);
  const zetEerste = () => lijsten.forEach((l) => { if (klein.matches) kies(null, l); else if (!l.some((x) => x.classList.contains('aan'))) kies(l[0], l); });
  klein.addEventListener('change', zetEerste);
  for (const l of lijsten) for (const li of l) {
    const b = li.firstElementChild;
    b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && !klein.matches) kies(li, l); });
    b.addEventListener('focus', () => { if (!klein.matches) kies(li, l); });
    b.addEventListener('click', () => kies(klein.matches && li.classList.contains('aan') ? null : li, l));
  }

  const toonMenu = (t) => { if (open !== 'menu') { terug = document.activeElement; zetEerste(); } if (t) menu.dataset.t = t; open = 'menu'; stand(); menu.scrollTop = 0; };
  knoppen.forEach((b) => b.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if (open === 'menu' && kop.contains(b) && b.dataset.k === menu.dataset.t) { terug = b; sluit(); return; }
    toonMenu(b.dataset.k);
  }));
  tg.addEventListener('click', (e) => { e.preventDefault(); if (open) sluit(); else toonMenu(klein.matches ? 'lamp' : null); });

  // ---------------------------------------------------------------- zoeken
  let zoeker = null;
  const beeld = (naam, foto) => {
    const [soort, ...rest] = naam.split('-'), k = rest.join('-');
    if (soort === 'p') return foto;
    if (soort === 'plek') return `/img/${scherm.ownerDocument.querySelector(`.mn__pp a[href$="#${k}"]`)?.closest('.mn__pp').querySelector('.mn__pf').getAttribute('src').split('/').pop()}`;
    if (soort === 'voet') return `/img/lamp/${{ tl: 'nacht-voet-t8', pl: 'nacht-voet-g24d', g4: 'nacht-oud-g4', r7s: 'nacht-oud-r7s' }[k] || 'nacht-voet-' + k}.webp`;
    return `/img/lamp/nacht-${naam}.webp`;
  };
  const laad = () => (zoeker ||= Promise.all([import('/js/zoeken/scherm.js'), fetch('/zoek-index.json').then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })])
    .then(([m, index]) => m.startZoeken({ wortel: scherm, index, beeld }))
    .catch((e) => { zoeker = null; console.warn('zoeken', e); return null; }));
  async function zoek(q) {
    if (open !== 'zoek') { if (!open) terug = document.activeElement; open = 'zoek'; stand(); }
    if (q !== undefined) veld.value = q;
    // de focus meteen, zodat het toetsenbord op een telefoon open blijft
    veld.focus({ preventScroll: true });
    veld.setSelectionRange(veld.value.length, veld.value.length);
    const z = await laad();
    if (!z) { scherm.querySelector('[data-begrepen]').textContent = 'Zoeken lukt nu niet. Kijk bij Lamp vervangen in het menu.'; return; }
    if (open === 'zoek') z.toon();
  }
  zoekers.forEach((b) => b.addEventListener('click', (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); if (open === 'zoek') sluit(); else zoek(); }));
  document.querySelectorAll('[data-zoekveld]').forEach((f) => {
    const i = f.querySelector('input');
    const door = () => { const v = i.value; i.value = ''; zoek(v); terug = i; };
    i.addEventListener('focus', laad, { once: true });
    i.addEventListener('input', () => { if (i.value && !i.isComposing) door(); });
    f.addEventListener('submit', (e) => { e.preventDefault(); door(); });
  });

  // ---------------------------------------------------------------- sluiten
  for (const el of [menu, scherm]) el.addEventListener('click', (e) => { if (e.target.closest('a[href]') && !(e.metaKey || e.ctrlKey || e.shiftKey)) sluit(false); });
  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !open) return;
    if (open === 'zoek' && veld.value && document.activeElement === veld) { scherm.querySelector('[data-wis]').click(); }
    else sluit();
    e.preventDefault();
  });
  addEventListener('pageshow', (e) => { if (e.persisted) sluit(false); });
}
