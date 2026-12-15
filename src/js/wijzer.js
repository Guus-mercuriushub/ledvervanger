// De vervangwijzer: soort lamp -> maat (en bij T8 de starter) -> uitkomst met besparing en de LED bij Gloeilampgoedkoop.
// De regels zijn die van de eerste versie van de site; de data komt uit src/_data/lampen.js.
const root = document.querySelector('[data-wijzer]');
if (root) {
  const data = JSON.parse(document.getElementById('wijzer-data').textContent);
  const kaartVoor = JSON.parse(document.getElementById('wijzer-kaarten').textContent);
  const $ = (s) => root.querySelector(s);
  const steps = { type: $('[data-step="type"]'), optie: $('[data-step="optie"]'), uitkomst: $('[data-step="uitkomst"]') };
  const PRIJS = 0.3;
  const BLOG = 'https://gloeilampgoedkoop.nl/blog/halogeen-vervangen-door-led';
  const GIDS = { tl: '/tl-vervangen-door-led/', pl: '/pl-lamp-vervangen-door-led/', halogeen: '/halogeen-vervangen-door-led/', gloeilamp: '/gloeilamp-vervangen-door-led/' };
  const st = { type: null, optie: null, starter: null, aantal: 1, uren: 3 };

  const w = (n) => String(n).replace('.', ',') + ' W';
  const euro = (n) => '€ ' + n.toLocaleString('nl-NL', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const shop = (path, id) => `https://gloeilampgoedkoop.nl/${path}?utm_source=ledvervanger&utm_medium=referral&utm_campaign=vervangwijzer&utm_content=wijzer-${id}`;

  function show(name) {
    for (const [k, el] of Object.entries(steps)) el.hidden = k !== name;
    const order = ['type', 'optie', 'uitkomst'];
    root.querySelectorAll('[data-path]').forEach((li) => {
      const i = order.indexOf(li.dataset.path), cur = order.indexOf(name);
      li.toggleAttribute('aria-current', i === cur);
      if (i === cur) li.setAttribute('aria-current', 'step');
      li.classList.toggle('is-done', i < cur);
    });
  }
  function focusFirst(el) { const f = el.querySelector('input, button, a'); if (f) f.focus({ preventScroll: true }); }

  // stap 1: soort lamp
  root.querySelectorAll('input[name="type"]').forEach((r) => r.addEventListener('change', () => {
    st.type = r.value; st.optie = null; st.starter = null;
    window.lvTrack?.('wijzer_type', { type: st.type });
    const groep = data[st.type];
    $('[data-vraag]').textContent = groep.vraag;
    const box = $('[data-opties]');
    box.replaceChildren(...groep.opties.map((o) => {
      const l = document.createElement('label'); l.className = 'opt';
      const sub = o.oudW ? `${o.maat}, ${w(o.oudW)}` : o.maat;
      l.innerHTML = `<input type="radio" name="optie" value="${o.id}"><span><b>${o.code}</b> ${sub}</span>`;
      l.querySelector('input').addEventListener('change', () => kiesOptie(o));
      return l;
    }));
    $('[data-starter]').hidden = true;
    root.querySelectorAll('input[name="starter"]').forEach((s) => { s.checked = false; });
    show('optie'); focusFirst(box);
  }));

  // stap 2: maat, en bij een T8 de starter
  function kiesOptie(o) {
    st.optie = o;
    window.lvTrack?.('wijzer_optie', { type: st.type, optie: o.id });
    if (st.type === 'tl' && o.starter && o.nieuwW) {
      $('[data-starter]').hidden = false;
      focusFirst($('[data-starter]'));
      return;
    }
    $('[data-starter]').hidden = true;
    uitkomst();
  }
  root.querySelectorAll('input[name="starter"]').forEach((s) => s.addEventListener('change', () => { st.starter = s.value; uitkomst(); }));

  // de uitkomst, met dezelfde regels als de eerste versie
  function oordeel(o) {
    if (o.blog) return { tag: 'Lees verder', titel: 'Steeklampjes en staaflampen', tekst: 'Voor G4, G9 en R7s heeft Gloeilampgoedkoop een eigen uitleg op zijn blog: welke LED past en waar je op let.', blog: true };
    if (!o.nieuwW) return { tag: 'Nog niet leverbaar', titel: 'Nog geen passende LED bij Gloeilampgoedkoop', tekst: `Voor een ${o.code} van ${w(o.oudW)} is er nu geen LED die direct past. Kijk in de gids wat je wel kunt doen.`, geen: true };
    if (st.type === 'tl' && o.code === 'T5') return { tag: 'Ombouwen', titel: 'Past na ombouw naar netspanning', tekst: 'Een T5-armatuur heeft een elektronisch voorschakelapparaat. De LED-buis werkt op netspanning; dan gaat dat apparaat eruit. Twijfel je, laat het een installateur doen.' };
    if (st.type === 'tl' && st.starter === 'nee') return { tag: 'Ombouwen', titel: 'Past na ombouw naar netspanning', tekst: 'Zonder starter heeft je armatuur een HF-voorschakelapparaat. De LED-buis werkt dan op netspanning, na ombouw. Twijfel je, laat het een installateur doen.' };
    if (st.type === 'tl' && st.starter === 'onbekend') return { tag: 'Eerst kijken', titel: 'Kijk eerst naar de starter', tekst: 'Zit er een klein busje aan de zijkant, dan past de LED-buis direct. Zit er geen, dan is het ombouwen. Stroom eraf voordat je kijkt.' };
    if (st.type === 'tl') return { tag: 'Past direct', titel: `Past direct: ${o.nieuw}`, tekst: 'De oude starter gaat eruit en de LED-starter die erbij zit erin. Je armatuur blijft zoals het is.', ok: true };
    if (o.check) return { tag: 'Past waarschijnlijk', titel: `Past waarschijnlijk: ${o.nieuw}`, tekst: 'Bij 2G11 hangt het af van het voorschakelapparaat in je armatuur. Kijk op de productpagina welke apparaten werken.' };
    if (st.type === 'gloeilamp') return { tag: 'Past direct', titel: `Past direct: ${o.nieuw}`, tekst: 'Zelfde fitting en dezelfde vorm: draai de gloeilamp eruit en de LED-filamentlamp erin. Zit de lamp op een dimmer, kies dan een dimbare LED en kijk of je dimmer geschikt is voor LED. Wil je toch een gloeilamp, die staat ernaast.', ok: true };
    if (st.type === 'pl') return { tag: 'Past direct', titel: `Past direct: ${o.nieuw}`, tekst: 'Trek de oude lamp uit de voet en steek de LED-PL erin. Bij de meeste armaturen met een G23- of G24d-voet hoeft er niets om.', ok: true };
    if (o.trafo) return { tag: 'Past, met de juiste trafo', titel: 'Past, als je trafo meewerkt', tekst: 'Kies een LED-spot van 12 V, niet van 24 V. Flikkert hij, dan haalt je trafo zijn minimum niet: een LED-driver lost dat op.' };
    return { tag: 'Past direct', titel: `Past direct: ${o.nieuw}`, tekst: 'GU10 werkt op 230 V. Draai de halogeenspot los en druk en draai de LED-spot erin.', ok: true };
  }

  // de productkaart bij deze optie: een kopie van het sjabloon dat de build per situatie maakte
  function zetKaart(o) {
    const plek = $('[data-kaart-plek]');
    const tpl = o.paar ? root.querySelector(`template[data-paar-set="${o.paar}"]`) : kaartVoor[o.id] && root.querySelector(`template[data-kaart-set="${kaartVoor[o.id]}"]`);
    plek.replaceChildren();
    if (!tpl) return null;
    plek.append(tpl.content.cloneNode(true));
    const paar = plek.querySelector('[data-vergelijk]');
    if (paar) { window.lvVergelijk?.(paar, st.uren); return paar; }
    const kaart = plek.querySelector('[data-kaart]');
    if (kaart) window.lvKaart?.(kaart);
    return kaart;
  }

  function reken() {
    const o = st.optie;
    if (!o || !o.nieuwW) return;
    const v = (o.oudW - o.nieuwW) * st.uren * 365 / 1000 * PRIJS * st.aantal;
    $('[data-euro]').textContent = euro(v);
    $('[data-aantal]').textContent = st.aantal;
    $('[data-kost-label]').textContent = st.aantal === 1 ? 'Je oude lamp kost je' : 'Je oude lampen kosten je';
    const paar = $('[data-kaart-plek] [data-vergelijk]');
    if (paar) window.lvVergelijk?.(paar, st.uren);
    $('[data-aanname]').textContent = `${st.aantal} ${st.aantal === 1 ? 'lamp' : 'lampen'}, ${st.uren} uur per dag, € 0,30 per kWh${o.schatting ? '. Het LED-wattage is een gemiddelde van het aanbod' : ''}.`;
  }

  function uitkomst() {
    const o = st.optie, r = oordeel(o);
    $('[data-tag]').textContent = r.tag;
    $('[data-tag]').dataset.ok = r.ok ? '1' : r.geen || r.blog ? '0' : 'half';
    $('[data-titel]').textContent = r.titel;
    $('[data-tekst]').textContent = r.tekst + (st.type === 'tl' && !r.geen ? ' Nieuwe TL-buizen mogen sinds 24 augustus 2023 niet meer in de EU op de markt komen.' : '');
    const calc = $('[data-calc]'), shopBox = $('[data-shop]'), link = $('[data-shoplink]');
    calc.hidden = !o.nieuwW;
    if (o.nieuwW) { $('[data-oud]').textContent = w(o.oudW); $('[data-nieuw]').textContent = w(o.nieuwW); reken(); }
    const anders = $('[data-anders]');
    const kaart = r.blog || r.geen ? null : zetKaart(o);
    if (!kaart) $('[data-kaart-plek]').replaceChildren();
    anders.hidden = !!kaart;
    shopBox.hidden = false;
    if (r.blog) {
      $('[data-product]').textContent = 'Uitleg op het blog van Gloeilampgoedkoop';
      link.href = BLOG; link.rel = 'noopener'; link.firstChild.textContent = 'Lees de uitleg';
    } else if (!kaart) {
      $('[data-product]').textContent = r.geen ? 'Het hele aanbod bij Gloeilampgoedkoop' : (o.nieuw || '');
      link.href = shop(o.path, o.id); link.rel = 'sponsored noopener';
      link.firstChild.textContent = 'Bekijk het aanbod';
    }
    $('[data-gids]').href = GIDS[st.type];
    window.lvTrack?.('wijzer_uitkomst', { type: st.type, optie: o.id, starter: st.starter, oordeel: r.ok ? 'past' : r.geen ? 'geen' : r.blog ? 'blog' : 'aanpassen', product: r.blog ? 'blog' : (kaart?.querySelector('.pkaart__naam, .gvl__kant--led .gvl__naam')?.textContent || null) });
    show('uitkomst');
    $('[data-titel]').setAttribute('tabindex', '-1');
    $('[data-titel]').focus({ preventScroll: true });
  }

  // aantal en uren
  $('[data-plus]').addEventListener('click', () => { st.aantal = Math.min(st.aantal + 1, 50); reken(); });
  $('[data-min]').addEventListener('click', () => { st.aantal = Math.max(st.aantal - 1, 1); reken(); });
  $('[data-uren]').addEventListener('change', (e) => { st.uren = Number(e.target.value); reken(); });

  // terug en opnieuw
  root.querySelectorAll('[data-terug], [data-opnieuw]').forEach((b) => b.addEventListener('click', () => {
    window.lvTrack?.('wijzer_opnieuw', { vanaf: st.type });
    root.querySelectorAll('input[type="radio"]').forEach((r) => { r.checked = false; });
    st.type = st.optie = st.starter = null;
    show('type'); focusFirst(steps.type);
  }));
}

// Hero: een lamprij kiest meteen de soort in de wijzer. Zonder JavaScript gaat de link naar de gids.
document.querySelectorAll('[data-kies]').forEach((a) => a.addEventListener('click', (e) => {
  const r = document.querySelector(`[data-wijzer] input[name="type"][value="${a.dataset.kies}"]`);
  if (!r) return;
  e.preventDefault();
  r.checked = true;
  r.dispatchEvent(new Event('change', { bubbles: true }));
  const stil = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById('wijzer').scrollIntoView({ behavior: stil ? 'auto' : 'smooth', block: 'start' });
  const eerste = document.querySelector('[data-step="optie"] input');
  if (eerste) eerste.focus({ preventScroll: true });
}));
