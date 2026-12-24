// TL-maatmeter op /led-tl-buis-maten/: kies dikte en lengte, zie de buis op schaal, het wattage en de LED-buis.
// De tabellen op de pagina zijn de enige bron: verandert daar een maat, wattage of bedrag, dan volgt de meter vanzelf.
const el = document.querySelector('[data-maatmeter]');
const getal = (s) => parseInt(String(s).replace(/^\D+/, ''), 10);
const net = (n) => (n?.textContent || '').replace(/\s+/g, ' ').trim();

function lees(id) {
  const kop = document.getElementById(id);
  const rijen = [...(kop?.closest('.kap')?.querySelectorAll('.tabel tbody tr') || [])].map((tr) => {
    const [lengte, tl, led, scheelt] = [...tr.children].map(net);
    return { cm: getal(lengte), tl, led, scheelt, teKoop: /^\d+ W$/.test(led || '') };
  }).filter((r) => r.cm && r.tl);
  const mm = getal((net(kop).match(/\d+ ?mm/) || [])[0]);
  return rijen.length && mm ? { id, naam: id.toUpperCase(), mm, rijen } : null;
}

const typen = ['t8', 't5'].map(lees).filter(Boolean);
if (el && typen.length === 2) {
  const $ = (n) => el.querySelector(`[data-${n}]`);
  let type = typen[0], rij = type.rijen.find((r) => r.cm === 120) || type.rijen[0];
  const gemeld = new Set();

  const opties = (vak, naam, lijst, gekozen) => vak.replaceChildren(...lijst.map(([waarde, tekst]) => {
    const label = document.createElement('label'), input = document.createElement('input'), span = document.createElement('span');
    label.className = 'opt'; input.type = 'radio'; input.name = naam; input.value = waarde; input.checked = waarde === gekozen; span.textContent = tekst;
    label.append(input, span);
    return label;
  }));
  const lengtes = () => opties($('lengte'), 'maatmeter-lengte', type.rijen.map((r) => [String(r.cm), `${r.cm}\u00a0cm`]), String(rij.cm));

  function toon() {
    const buis = $('buis');
    buis.style.setProperty('--cm', rij.cm); buis.style.setProperty('--mm', type.mm);
    buis.classList.toggle('is-led', rij.teKoop);
    $('watt').textContent = rij.tl; $('led').textContent = rij.led; $('scheelt').textContent = rij.scheelt;
    $('scheelt-rij').hidden = !rij.scheelt;
    const knop = $('knop'), past = $('past');
    if (rij.teKoop) {
      knop.href = `${el.dataset[type.id === 't8' ? 'shopT8' : 'shopT5']}-${rij.cm}`;
      knop.rel = 'sponsored noopener'; knop.textContent = `Bekijk LED-buizen ${type.naam}`;
    } else { knop.href = '#geen-led'; knop.removeAttribute('rel'); knop.textContent = 'Bekijk je keuzes'; }
    past.hidden = !rij.teKoop;
    past.href = type.id === 't8' ? '/tl-vervangen-door-led/' : '#t5';
  }
  function gekozen() {
    toon();
    $('status').textContent = `${type.naam}, ${rij.cm} cm: TL-buis ${rij.tl}. LED-buis: ${rij.led}.${rij.scheelt ? ` Scheelt ${rij.scheelt} per jaar.` : ''}`;
    const maat = `${type.id}-${rij.cm}`;
    if (!gemeld.has(maat)) { gemeld.add(maat); window.lvTrack?.('reken', { blok: 'maatmeter', type: type.id, cm: rij.cm }); }
  }

  opties($('dikte'), 'maatmeter-dikte', typen.map((t) => [t.id, `${t.naam}, ${t.mm}\u00a0mm`]), type.id);
  $('dikte').addEventListener('change', (e) => {
    type = typen.find((t) => t.id === e.target.value);
    // de lengte die het dichtst bij de vorige keuze ligt
    rij = type.rijen.reduce((a, b) => (Math.abs(b.cm - rij.cm) < Math.abs(a.cm - rij.cm) ? b : a));
    lengtes(); gekozen();
  });
  $('lengte').addEventListener('change', (e) => { rij = type.rijen.find((r) => r.cm === Number(e.target.value)); gekozen(); });
  lengtes(); toon();
  el.dataset.klaar = '';
}
