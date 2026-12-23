// Menu en zoekscherm op elke pagina (sjabloon src/_includes/menu.njk). Zonder dit bestand zijn alle kopjes gewone links.
// Beelden in het menu laden pas als het opengaat (display: none + loading="lazy"); de zoeker en zijn index ook.
const html = document.documentElement;
const menu = document.querySelector('[data-menu]');
const scherm = document.querySelector('[data-zoekscherm]');
const kop = document.querySelector('[data-kop]');
const klein = matchMedia('(max-width: 899px)');
const stil = matchMedia('(prefers-reduced-motion: reduce)');

if (menu && scherm && kop) {
  const tg = kop.querySelector('[data-menu-tg]');
  const knoppen = [...document.querySelectorAll('[data-k]')];
  const kopKnoppen = knoppen.filter((b) => kop.contains(b));
  const zoekers = [...document.querySelectorAll('[data-zoek-open]')];
  const veld = scherm.querySelector('[data-q]');
  const achter = [document.querySelector('main'), document.querySelector('body > footer')].filter(Boolean);
  let open = null, terug = null, vanaf = 0;

  // de links in de header worden knoppen: spatie en Enter openen het scherm
  for (const b of [...kopKnoppen, ...zoekers, tg]) {
    b.setAttribute('role', 'button');
    b.setAttribute('aria-expanded', 'false');
    b.setAttribute('aria-controls', zoekers.includes(b) ? scherm.id : menu.id);
    b.addEventListener('keydown', (e) => { if (e.key === ' ') { e.preventDefault(); b.click(); } });
  }

  function stand() {
    vanaf = scrollY;
    html.classList.toggle('menu-op', open === 'menu');
    html.classList.toggle('zoek-op', open === 'zoek');
    if (open && !html.classList.contains('menu-dicht-slot')) html.style.setProperty('--sb', `${klein.matches ? innerWidth - html.clientWidth : 0}px`);
    if (!open) html.style.removeProperty('--sb');
    html.classList.toggle('menu-dicht-slot', !!open && klein.matches);
    achter.forEach((el) => { el.inert = !!open; });
    knoppen.forEach((b) => b.setAttribute('aria-expanded', String(open === 'menu' && b.dataset.k === menu.dataset.t)));
    zoekers.forEach((b) => b.setAttribute('aria-expanded', String(open === 'zoek')));
    tg.setAttribute('aria-expanded', String(!!open));
    tg.setAttribute('aria-label', open ? 'Sluiten' : 'Menu');
  }
  // ---------------------------------------------------------------- uitrollen vanaf de muis
  // Een scherm rolt uit vanaf de plek van de muis (x) naar beneden en opzij, en rolt daar ook weer in.
  // Zonder x (typen in een zoekveld, telefoon) verschijnt het met een korte overgang; bij prefers-reduced-motion meteen.
  const loopt = new Map();
  let plek = null;
  const rol = (el, x) => `inset(0px ${Math.max(0, el.clientWidth - x - 100)}px 100% ${Math.max(0, x - 100)}px round 0px 0px 24px 24px)`;
  const VOL = 'inset(0px 0px 0% 0px round 0px 0px 0px 0px)';
  function beweeg(el, van, naar, tijd, klaar) {
    const oud = loopt.get(el);
    // halverwege omkeren gaat verder vanaf de stand die op het scherm staat
    if (oud && van.clipPath) { const nu = getComputedStyle(el).clipPath; if (nu !== 'none') van = { clipPath: nu }; }
    oud?.cancel();
    const a = el.animate([van, naar], { duration: tijd, easing: 'cubic-bezier(.35, .15, .15, 1)' });
    loopt.set(el, a);
    a.onfinish = () => { loopt.delete(el); klaar?.(); };
  }
  const wiel = (el) => { el.style.overscrollBehavior = !klein.matches && el.scrollHeight <= el.clientHeight + 1 ? 'auto' : ''; };
  const netjes = (el) => { el.getAnimations().forEach((a) => { if (a !== loopt.get(el)) a.cancel(); }); el.style.display = ''; el.style.zIndex = ''; el.inert = false; };
  function rolUit(el, x, vorig) {
    netjes(el); wiel(el);
    plek = klein.matches ? null : x;
    if (stil.matches) return;
    if (plek == null) { beweeg(el, { opacity: 0 }, { opacity: 1 }, 200); return; }
    // van menu naar zoeken of terug: het vorige scherm blijft eronder staan tot het nieuwe vol is
    if (vorig) { loopt.get(vorig)?.cancel(); loopt.delete(vorig); vorig.style.display = 'block'; vorig.inert = true; vorig.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, fill: 'forwards' }); el.style.zIndex = 56; }
    beweeg(el, { clipPath: rol(el, plek) }, { clipPath: VOL }, 580, () => { netjes(el); if (vorig && open) netjes(vorig); });
  }
  function rolIn(el) {
    const ander = el === menu ? scherm : menu;
    loopt.get(ander)?.cancel(); loopt.delete(ander); netjes(ander);
    if (stil.matches || plek == null || klein.matches) { loopt.get(el)?.cancel(); loopt.delete(el); netjes(el); return; }
    el.style.display = 'block'; el.inert = true;
    beweeg(el, { clipPath: VOL }, { clipPath: rol(el, plek) }, 280, () => netjes(el));
  }

  // ---------------------------------------------------------------- openen met de muis
  // Even stilstaan op een kopje of op Zoeken is genoeg. Klikken zet het scherm vast; anders sluit het
  // zodra de muis eruit gaat: naar de pagina eronder of naar een leeg stuk van de balk.
  let viaMuis = false, onder = null, rust = null, wacht = 0;
  const vergeet = () => { clearTimeout(wacht); wacht = 0; };
  const midden = (b) => { const k = b.getBoundingClientRect(); return k.width ? k.left + k.width / 2 : null; };
  const klikX = (e, b) => (e.detail && e.clientX ? e.clientX : midden(b));

  function sluit(focus = true) {
    if (!open) return;
    vergeet(); rust = onder; viaMuis = false;
    const el = open === 'menu' ? menu : scherm;
    const naar = terug; open = null; terug = null; stand(); rolIn(el);
    if (focus && naar?.isConnected) naar.focus({ preventScroll: true });
  }
  // op een breed scherm is er altijd een lamp, voet of plek gekozen; op een telefoon begint alles dicht
  function kies(li, lijst) {
    for (const l of lijst) { l.classList.toggle('aan', l === li); l.firstElementChild.setAttribute('aria-expanded', String(l === li)); }
  }
  const lijsten = [...menu.querySelectorAll('.mn__pn > ul')].map((ul) => [...ul.children]);
  const zetEerste = () => lijsten.forEach((l) => { if (klein.matches) kies(null, l); else if (!l.some((x) => x.classList.contains('aan'))) kies(l[0], l); });
  klein.addEventListener('change', () => { zetEerste(); if (open) stand(); });
  for (const l of lijsten) for (const li of l) {
    const b = li.firstElementChild;
    b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && !klein.matches) kies(li, l); });
    b.addEventListener('focus', () => { if (!klein.matches) kies(li, l); });
    b.addEventListener('click', () => kies(klein.matches && li.classList.contains('aan') ? null : li, l));
  }

  const toonMenu = (t, x = null) => {
    const was = open;
    vergeet();
    if (!was) terug = document.activeElement;
    if (was !== 'menu') zetEerste();
    if (t) menu.dataset.t = t;
    open = 'menu'; stand(); menu.scrollTop = 0;
    if (was !== 'menu') rolUit(menu, x, was && scherm);
  };
  knoppen.forEach((b) => b.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if (open === 'menu' && kop.contains(b) && b.dataset.k === menu.dataset.t) {
      // wie uit gewoonte klikt nadat het menu al openrolde, zet het vast in plaats van het te sluiten
      if (viaMuis) { viaMuis = false; return; }
      terug = b; sluit(); return;
    }
    viaMuis = false;
    toonMenu(b.dataset.k, klikX(e, b));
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
    .then(([m, index]) => m.startZoeken({ wortel: scherm, index, beeld, meet: (naam, props) => window.lvTrack?.(naam, props, true), bewaar: (vraag, soort) => window.lvZoekvraag?.(vraag, soort) }))
    .catch((e) => { zoeker = null; console.warn('zoeken', e); return null; }));
  async function zoek(q, x = null) {
    vergeet();
    if (open !== 'zoek') { const was = open; if (!was) terug = document.activeElement; open = 'zoek'; stand(); rolUit(scherm, x, was && menu); }
    if (q !== undefined) veld.value = q;
    // de focus meteen, zodat het toetsenbord op een telefoon open blijft
    veld.focus({ preventScroll: true });
    veld.setSelectionRange(veld.value.length, veld.value.length);
    const z = await laad();
    if (!z) { scherm.querySelector('[data-begrepen]').textContent = 'Zoeken lukt nu niet. Kijk bij Lamp vervangen in het menu.'; return; }
    if (open === 'zoek') z.toon();
  }
  zoekers.forEach((b) => b.addEventListener('click', (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); 
    if (open === 'zoek' && viaMuis) { viaMuis = false; veld.focus({ preventScroll: true }); } else if (open === 'zoek') sluit(); else { viaMuis = false; zoek(undefined, klikX(e, b)); } }));
  document.querySelectorAll('[data-zoekveld]').forEach((f) => {
    const i = f.querySelector('input');
    const door = () => { const v = i.value; i.value = ''; zoek(v); terug = i; };
    i.addEventListener('focus', laad, { once: true });
    i.addEventListener('input', () => { if (i.value && !i.isComposing) door(); });
    f.addEventListener('submit', (e) => { e.preventDefault(); door(); });
  });

  // ---------------------------------------------------------------- muis boven de balk
  const haken = [...kopKnoppen, ...zoekers.filter((b) => kop.contains(b))];
  const muis = (e) => e.pointerType === 'mouse' && !klein.matches && !e.buttons;
  const magDicht = () => viaMuis && !(open === 'zoek' && veld.value);
  for (const b of haken) {
    const isZoek = zoekers.includes(b);
    let x = 0;
    // pointermove en niet pointerenter: een pagina die onder een stilstaande muis laadt, klapt zo niet vanzelf open
    b.addEventListener('pointermove', (e) => {
      if (!muis(e)) return;
      x = e.clientX;
      if (onder === b) return;
      onder = b; vergeet();
      if (rust === b || (isZoek ? open === 'zoek' : open === 'menu' && menu.dataset.t === b.dataset.k)) return;
      // beelden en zoekindex alvast ophalen, dan staan ze er als het scherm uitrolt
      if (isZoek) laad(); else menu.querySelectorAll(`.mn__pn--${b.dataset.k} img[loading]`).forEach((i) => { i.loading = 'eager'; });
      if (open === 'zoek' && veld.value) return;
      wacht = setTimeout(() => { if (!open) viaMuis = true; if (isZoek) zoek(undefined, x); else toonMenu(b.dataset.k, x); }, 110);
    });
    b.addEventListener('pointerleave', () => { if (onder === b) { onder = null; vergeet(); } if (rust === b) rust = null; });
  }
  const paneel = () => (open === 'menu' ? menu : scherm);
  document.addEventListener('pointermove', (e) => {
    if (!muis(e) || !open || onder || wacht || !magDicht() || tg.contains(e.target) || paneel().contains(e.target)) return;
    wacht = setTimeout(() => { wacht = 0; if (open && magDicht()) sluit(false); }, 300);
  });
  for (const el of [menu, scherm]) {
    el.addEventListener('pointerenter', vergeet);
    // past alles in het paneel, dan scrolt het wiel de pagina (en sluit het paneel)
    el.addEventListener('wheel', () => wiel(el), { passive: true });
  }
  tg.addEventListener('pointerenter', vergeet);

  // ---------------------------------------------------------------- sluiten
  // op een breed scherm: ernaast klikken of tikken, of gewoon verder scrollen
  document.addEventListener('click', (e) => {
    // composedPath: de plek van de klik zelf; een voorstel in het zoekscherm is na de klik al vervangen
    const pad = e.composedPath();
    if (open && !klein.matches && !pad.includes(kop) && !pad.includes(paneel()) && !e.target.closest('[data-zoekveld], [data-k], [data-zoek-open]')) sluit(false);
  });
  addEventListener('scroll', () => { if (open && !klein.matches && Math.abs(scrollY - vanaf) > 40 && !(open === 'zoek' && veld.value)) sluit(false); }, { passive: true });
  for (const el of [menu, scherm]) el.addEventListener('click', (e) => { if (e.target.closest('a[href]') && !(e.metaKey || e.ctrlKey || e.shiftKey)) sluit(false); });
  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !open) return;
    if (open === 'zoek' && veld.value && document.activeElement === veld) { scherm.querySelector('[data-wis]').click(); }
    else sluit();
    e.preventDefault();
  });
  addEventListener('pageshow', (e) => { if (e.persisted) sluit(false); });
}
