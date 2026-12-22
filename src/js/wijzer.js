// De vervangwijzer: soort lamp -> maat (en bij T8 de starter) -> uitkomst met besparing en de LED bij Gloeilampgoedkoop.
// De regels zijn die van de eerste versie van de site; de data komt uit src/_data/lampen.js.
const root = document.querySelector('[data-wijzer]');
if (root) {
  const data = JSON.parse(document.getElementById('wijzer-data').textContent);
  const kaartVoor = JSON.parse(document.getElementById('wijzer-kaarten').textContent);
  const $ = (s) => root.querySelector(s);
  const steps = { type: $('[data-step="type"]'), optie: $('[data-step="optie"]'), uitkomst: $('[data-step="uitkomst"]') };
  const PRIJS = 0.3;
  const BLOG = 'https://gloeilampgoedkoop.nl/blog/halogeen-vervangen-door-led?utm_source=ledvervanger&utm_medium=referral&utm_campaign=blog-halogeen&utm_content=wijzer';
  const GIDS = { tl: '/tl-vervangen-door-led/', pl: '/pl-lamp-vervangen-door-led/', halogeen: '/halogeen-vervangen-door-led/', gloeilamp: '/gloeilamp-vervangen-door-led/' };
  const st = { type: null, optie: null, starter: null, aantal: 1, uren: 3 };

  const w = (n) => String(n).replace('.', ',') + ' W';
  const euro = (n) => '€ ' + n.toLocaleString('nl-NL', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const shop = (path, id) => `https://gloeilampgoedkoop.nl/${path}?utm_source=ledvervanger&utm_medium=referral&utm_campaign=vervangwijzer&utm_content=wijzer-${id}`;

  // In de hero: de tegels blijven staan, het paneel eronder opent op zijn plek. Geen sprong naar beneden.
  const paneel = $('[data-paneel]');
  const tegels = [...root.querySelectorAll('[data-kies]')];
  const stil = matchMedia('(prefers-reduced-motion: reduce)');
  const ORDE = ['type', 'optie', 'uitkomst'];
  // kritisch gedempte veer (demping 1, respons 0,35 s) als CSS linear(): geen overshoot, zachte landing
  const VEER = (() => {
    const w = 2 * Math.PI / 0.35, T = 0.5, pts = [];
    for (let k = 0; k <= 20; k++) { const t = T * k / 20; pts.push((1 - (1 + w * t) * Math.exp(-w * t)).toFixed(4)); }
    pts[20] = '1';
    return CSS.supports('animation-timing-function', 'linear(0, 1)') ? `linear(${pts.join(', ')})` : 'cubic-bezier(.2, .8, .2, 1)';
  })();
  let hoogteAnim = null, huidig = 'type';

  function pad(name) {
    root.querySelectorAll('[data-path]').forEach((li) => {
      const i = ORDE.indexOf(li.dataset.path), cur = ORDE.indexOf(name);
      li.toggleAttribute('aria-current', i === cur);
      if (i === cur) li.setAttribute('aria-current', 'step');
      li.classList.toggle('is-done', i < cur);
    });
  }

  // Wissel van stap. Het paneel groeit of krimpt vanaf de hoogte die nu op het scherm staat, ook midden in een vorige beweging.
  function show(name) {
    const richting = Math.sign(ORDE.indexOf(name) - ORDE.indexOf(huidig)) || 1;
    huidig = name;
    pad(name);
    root.classList.toggle('is-gekozen', name !== 'type');
    const van = paneel.hidden ? 0 : paneel.getBoundingClientRect().height;
    hoogteAnim?.cancel(); hoogteAnim = null;
    if (name === 'type') {
      if (stil.matches || !van) { paneel.hidden = true; return; }
      hoogteAnim = paneel.animate([{ height: van + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 300, easing: VEER });
      hoogteAnim.onfinish = () => { paneel.hidden = true; hoogteAnim = null; };
      return;
    }
    paneel.hidden = false;
    steps.optie.hidden = name !== 'optie';
    steps.uitkomst.hidden = name !== 'uitkomst';
    const stap = steps[name];
    if (stil.matches) { stap.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150 }); return; }
    const naar = paneel.getBoundingClientRect().height;
    if (van !== naar) hoogteAnim = paneel.animate([{ height: van + 'px' }, { height: naar + 'px' }], { duration: 500, easing: VEER });
    // vooruit schuift de stap van rechts in, terug van links
    stap.animate([{ transform: `translateX(${richting * 24}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 500, easing: VEER });
    // staat het paneel onder de vouw (telefoon), schuif dan net genoeg op
    requestAnimationFrame(() => {
      const r = paneel.getBoundingClientRect();
      if (r.top > innerHeight - 160) scrollBy({ top: r.top - innerHeight + 240, behavior: 'smooth' });
    });
  }
  // binnen een stap (de vraag naar de starter): het paneel groeit mee in plaats van te springen
  function groei(fn) {
    const van = paneel.getBoundingClientRect().height;
    hoogteAnim?.cancel(); hoogteAnim = null;
    fn();
    const naar = paneel.getBoundingClientRect().height;
    if (!stil.matches && van !== naar) hoogteAnim = paneel.animate([{ height: van + 'px' }, { height: naar + 'px' }], { duration: 500, easing: VEER });
  }
  function focusFirst(el) { const f = el.querySelector('input, button, a'); if (f) f.focus({ preventScroll: true }); }

  // stap 1: soort lamp, gekozen met een tegel. Zonder JavaScript is de tegel een link naar de gids.
  function kiesType(type) {
    st.type = type; st.optie = null; st.starter = null;
    window.lvTrack?.('wijzer_type', { type: st.type });
    tegels.forEach((t) => { if (t.dataset.kies === type) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current'); });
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
  }
  tegels.forEach((t) => t.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
    e.preventDefault();
    kiesType(t.dataset.kies);
  }));

  // stap 2: maat, en bij een T8 de starter
  function kiesOptie(o) {
    st.optie = o;
    window.lvTrack?.('wijzer_optie', { type: st.type, optie: o.id });
    if (st.type === 'tl' && o.starter && o.nieuwW) {
      groei(() => { $('[data-starter]').hidden = false; });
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

  // terug en opnieuw: het paneel sluit, de tegels komen terug en de focus staat op de tegel die je had
  root.querySelectorAll('[data-terug], [data-opnieuw]').forEach((b) => b.addEventListener('click', () => {
    window.lvTrack?.('wijzer_opnieuw', { vanaf: st.type });
    const vorige = tegels.find((t) => t.dataset.kies === st.type) || tegels[0];
    root.querySelectorAll('input[type="radio"]').forEach((r) => { r.checked = false; });
    tegels.forEach((t) => t.removeAttribute('aria-current'));
    st.type = st.optie = st.starter = null;
    show('type'); vorige?.focus({ preventScroll: true });
  }));
}
