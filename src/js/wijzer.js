// "Welke lamp heb je?" op de startpagina. Lamp -> maat of watt (bij T8 ook de starter) -> past hij, wat scheelt het, welke LED.
// Lampen en opties: src/_data/menu.js en lampen.js. Producten: sjablonen per set uit src/_data/kaarten.js.
// Zonder JavaScript is elke lamp een link naar zijn gids en staat de GU10 uitgewerkt.
const root = document.querySelector('[data-wijzer]');
if (root) {
  const { lampen, menu, sets } = JSON.parse(document.getElementById('wijzer-data').textContent);
  const $ = (s) => root.querySelector(s);
  const paneel = $('[data-paneel]'), lijst = $('[data-producten]'), knoppen = [...root.querySelectorAll('[data-kies]')];
  const klein = matchMedia('(max-width: 899px)');
  const stil = matchMedia('(prefers-reduced-motion: reduce)');
  const PRIJS = 0.3, UREN = 3;
  const w = (n) => String(n).replace('.', ',') + ' W';
  const euro = (n) => '€ ' + n.toLocaleString('nl-NL', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const shop = (pad, id) => `https://gloeilampgoedkoop.nl/${pad}?utm_source=ledvervanger&utm_medium=referral&utm_campaign=vervangwijzer&utm_content=wijzer-${id}`;
  const opties = new Map(Object.values(lampen).flatMap((g) => g.opties).map((o) => [o.id, o]));
  const st = { lamp: menu.find((l) => l.k === 'gu10'), optie: 'gu10-35', starter: null };

  // past: direct, aanpassen (eerst iets doen of nakijken) of geen (geen LED met deze voet)
  function oordeel(l, o) {
    const scheelt = o?.nieuwW ? `Van ${w(o.oudW)} naar ${w(o.nieuwW)}. Dat scheelt ongeveer ${euro((o.oudW - o.nieuwW) * UREN * 365 / 1000 * PRIJS)} per lamp per jaar.` : '';
    if (l.k === 'g9') return { s: 'past', kop: 'Past direct, let op de afmetingen', tekst: 'Een LED met G9-voet past in dezelfde fitting en werkt op 230 V. Meet hoeveel ruimte er in je armatuur is.' };
    if (st.optie === 'weet-niet') return { s: 'past', kop: l.k === 'gu53' ? 'De voet past, kijk naar de trafo' : 'De voet past, kijk naar de lumen', tekst: l.k === 'gu53' ? 'Kies een LED-spot van 12 V. Of hij goed brandt, hangt van je trafo af. Hoeveel licht hij geeft, zie je aan het aantal lumen.' : 'Of hij past, zie je aan de voet. Hoeveel licht hij geeft, zie je aan het aantal lumen, niet aan de watt.' };
    if (!o.nieuwW) return { s: 'geen', kop: 'Geen passende LED bij Gloeilampgoedkoop', tekst: `Voor een ${o.code}${l.type === 'tl' ? ' van ' + o.maat : ''}, ${w(o.oudW)}, is er nu geen LED die direct past. In de gids staat wat je wel kunt doen.` };
    if (l.type === 'tl' && o.code === 'T5') return { s: 'past', kop: 'Past direct, kies een buis voor HF', tekst: `Een LED-buis met HF in de naam werkt op het elektronische voorschakelapparaat in je T5-armatuur. Staat er EM/Mains in de naam, dan past hij pas na ombouwen. ${scheelt}` };
    if (l.type === 'tl' && st.starter === 'nee') return { s: 'aanpassen', kop: 'Past na ombouwen', tekst: `Zonder starter heeft je armatuur een elektronisch voorschakelapparaat dat eruit moet. Laat dat een installateur doen. ${scheelt}` };
    if (l.type === 'tl' && st.starter === 'ja') return { s: 'past', kop: 'Past direct in je armatuur', tekst: `De oude starter gaat eruit, de LED-starter die erbij zit gaat erin. ${scheelt}` };
    if (l.type === 'tl') return { s: 'aanpassen', kop: 'Kijk eerst naar de starter', tekst: `Zit er een starter in, dan past de LED-buis direct. Zit er geen, dan is het ombouwen. Zet de stroom eraf voordat je kijkt. ${scheelt}` };
    if (o.check) return { s: 'aanpassen', kop: 'Past, als je armatuur meewerkt', tekst: `Bij 2G11 hangt het af van het voorschakelapparaat. Kijk op de productpagina welke apparaten werken. ${scheelt}` };
    if (o.trafo) return { s: 'aanpassen', kop: 'Past, als je trafo meewerkt', tekst: `Kies een LED-spot van 12 V. Zoek je trafo op in de lijst van de lampfabrikant: niet elke halogeentrafo werkt met LED. ${scheelt}` };
    return { s: 'past', kop: 'Past direct in je armatuur', tekst: scheelt };
  }

  function producten(l, o) {
    const id = l.k === 'g9' ? 'g9' : o && sets[o.id], tpl = id && root.querySelector(`template[data-set="${id}"]`);
    const kaarten = tpl ? [...tpl.content.cloneNode(true).querySelectorAll('.pc')] : [];
    // de LED die het dichtst bij het gewone wattage zit eerst; bij gelijk spel blijft de volgorde uit de build
    if (o?.nieuwW) kaarten.sort((a, b) => Math.abs(a.dataset.w - o.nieuwW) - Math.abs(b.dataset.w - o.nieuwW));
    lijst.replaceChildren(...kaarten);
    lijst.dataset.n = kaarten.length;
    lijst.scrollLeft = 0;
    const alle = $('[data-alle]');
    alle.textContent = tpl ? tpl.dataset.meer : l.shop[1];
    alle.href = shop(o?.path || l.shop[0], 'alle-' + (id || l.k));
    tel();
    return kaarten[0]?.querySelector('h4').textContent || null;
  }

  function toon(meld) {
    const l = st.lamp, o = opties.get(st.optie === 'weet-niet' ? l.toon : st.optie), r = oordeel(l, o);
    $('[data-titel]').textContent = `${l.naam} ${l.code}`;
    $('[data-stap]').hidden = !l.opties.length;
    $('[data-starter]').hidden = !(l.type === 'tl' && o?.starter && o.nieuwW);
    root.querySelectorAll('[data-optie]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.optie === st.optie)));
    root.querySelectorAll('[data-starter-is]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.starterIs === st.starter)));
    $('[data-oordeel]').textContent = r.kop;
    $('[data-tekst]').textContent = r.tekst;
    $('[data-gids]').href = l.gids;
    $('[data-gids]').textContent = r.s === 'geen' ? 'Lees wat wel kan' : 'Zo vervang je hem';
    const product = producten(l, o);
    if (meld) window.lvTrack?.('wijzer_uitkomst', { type: l.type, optie: st.optie || l.k, starter: st.starter, oordeel: r.s, product });
  }

  function kiesLamp(l, a) {
    if (st.lamp === l) return;
    window.lvTrack?.('wijzer_type', { type: l.type, lamp: l.k });
    Object.assign(st, { lamp: l, optie: l.toon || null, starter: null });
    knoppen.forEach((b) => zetAan(b, b === a));
    $('[data-vraag]').textContent = l.vraag || '';
    const watt = l.type === 'gloeilamp' || l.type === 'halogeen';
    $('[data-opties]').replaceChildren(...[...l.opties, ...(watt ? [['weet-niet', 'Weet ik niet']] : [])].map(([id, t]) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.optie = id; b.textContent = t; return b; }));
    // op een telefoon staat het antwoord onder de lamp die je koos; die lamp blijft op dezelfde plek op het scherm
    const top = a.getBoundingClientRect().top;
    a.closest('li').after(paneel);
    toon(!l.opties.length);
    if (klein.matches) scrollBy(0, a.getBoundingClientRect().top - top);
    if (!stil.matches) paneel.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: 'ease-out' });
  }
  const zetAan = (b, aan) => { b.setAttribute('aria-expanded', String(aan)); if (aan) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); };

  for (const a of knoppen) {
    a.setAttribute('role', 'button');
    a.setAttribute('aria-controls', paneel.id);
    a.setAttribute('aria-expanded', String(a.dataset.kies === st.lamp.k));
    a.addEventListener('click', (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); kiesLamp(menu.find((l) => l.k === a.dataset.kies), a); });
    a.addEventListener('keydown', (e) => { if (e.key === ' ') { e.preventDefault(); a.click(); } });
  }
  paneel.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b?.dataset.optie) {
      st.optie = b.dataset.optie; st.starter = null;
      window.lvTrack?.('wijzer_optie', { type: st.lamp.type, optie: st.optie });
      const o = opties.get(st.optie);
      toon(!(o?.starter && o.nieuwW));
    } else if (b?.dataset.starterIs) { st.starter = b.dataset.starterIs; toon(true); }
  });

  // ---------------------------------------------------------------- de rij producten op een smal scherm
  const vorige = $('[data-vorige]'), volgende = $('[data-volgende]'), onder = vorige.parentElement;
  const stap = () => (lijst.children[1] ? lijst.children[1].offsetLeft - lijst.children[0].offsetLeft : 1);
  function tel() {
    const n = lijst.children.length, max = lijst.scrollWidth - lijst.clientWidth;
    const i = max > 4 && lijst.scrollLeft >= max - 4 ? n - 1 : Math.min(n - 1, Math.round(lijst.scrollLeft / stap()));
    onder.toggleAttribute('data-alles', n < 2 || max < 5);
    $('[data-tel]').textContent = n > 1 ? `${i + 1} van ${n}` : '';
    vorige.disabled = i <= 0; volgende.disabled = i >= n - 1;
  }
  const schuif = (d) => lijst.scrollBy({ left: d * stap(), behavior: stil.matches ? 'auto' : 'smooth' });
  vorige.addEventListener('click', () => schuif(-1));
  volgende.addEventListener('click', () => schuif(1));
  lijst.addEventListener('scroll', tel, { passive: true });
  addEventListener('resize', tel);
  lijst.dataset.n = lijst.children.length;
  tel();
}
