// Meten zonder cookies en zonder persoonsgegevens. Elke gebeurtenis gaat naar de tabel public.events in Supabase.
// De sessie-id is willekeurig en staat in sessionStorage: weg zodra het tabblad sluit. Geen IP, geen vingerafdruk.
// Andere scripts melden iets met window.lvTrack('naam', { ... }).
const cfg = document.currentScript ? document.currentScript.dataset : document.querySelector('script[data-sb-url]').dataset;
const URL_EVENTS = `${cfg.sbUrl}/rest/v1/events`;
const KEY = cfg.sbKey;

// Alleen meten op de echte site, dus niet op een Vercel-voorvertoning. Op de eigen machine alleen met ?lv-test.
// Niet meten bij een gestuurde browser (navigator.webdriver), een robot of als de bezoeker 'Do Not Track' of GPC aanzet.
const host = location.hostname;
const productie = host === 'www.ledvervanger.nl' || host === 'ledvervanger.nl';
const lokaal = host === 'localhost' || host === '127.0.0.1' || host.endsWith('.local');
const testmodus = new URLSearchParams(location.search).has('lv-test');
// De user-agent wordt alleen hier bekeken, nooit bewaard of meegestuurd. Cubot is een telefoonmerk en telt gewoon mee.
// Google heeft ook ophalers zonder "bot" in de naam (Google-InspectionTool, GoogleOther, Google-Read-Aloud, Chrome-Lighthouse).
// Lijst: developers.google.com/search/docs/crawling-indexing/overview-google-crawlers. Toets: node scripts/toets-robotfilter.mjs
const robot = navigator.webdriver || /bot|crawler|spider|headless|google-|-google\b|googleother|google web preview|google favicon|googleweblight|lighthouse|pageburst/i.test(navigator.userAgent.replace(/\bcubot/gi, ''));
const weigert = navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.globalPrivacyControl === true;

// Eigen bezoek niet meten: ?lv-intern=1 zet een vlag in localStorage van deze browser, ?lv-intern=0 haalt hem weg.
const VLAG = 'lv-intern';
const heeftVlag = () => { try { return localStorage.getItem(VLAG) === '1'; } catch { return false; } };
const keuze = new URLSearchParams(location.search).get(VLAG);
const gekozen = keuze === '1' || keuze === '0';
if (gekozen) {
  let gelukt = false;
  try {
    if (keuze === '1') localStorage.setItem(VLAG, '1'); else localStorage.removeItem(VLAG);
    gelukt = (localStorage.getItem(VLAG) === '1') === (keuze === '1');
  } catch {}
  // parameter uit de adresregel, zodat een gedeelde link niemand anders uitzet
  const schoon = new URL(location.href);
  schoon.searchParams.delete(VLAG);
  history.replaceState(history.state, '', schoon);
  meldKeuze(!gelukt ? 'Deze keuze kan niet worden bewaard: je browser blokkeert de opslag.'
    : keuze === '1' ? 'Meten staat uit in deze browser. Je bezoek telt niet mee.'
    : weigert ? 'De uitschakelvlag is weg. Je browser vraagt zelf om niet te meten, dus je bezoek telt nog steeds niet mee.'
    : 'Meten staat weer aan in deze browser.');
}
const aan = KEY && !weigert && !(gekozen && keuze === '1') && ((productie && !robot) || (lokaal && testmodus));

// Zichtbare melding die blijft staan tot je hem sluit; de tekst komt later in het blok, zodat een schermlezer hem voorleest
function meldKeuze(tekst) {
  const vak = document.createElement('div');
  vak.className = 'meetmelding ground-inverse';
  const p = document.createElement('p');
  p.setAttribute('role', 'status');
  const knop = document.createElement('button');
  knop.type = 'button'; knop.className = 'btn btn--secondary'; knop.textContent = 'Sluiten';
  knop.addEventListener('click', () => vak.remove());
  vak.append(p, knop);
  document.body.append(vak);
  setTimeout(() => { p.textContent = tekst; }, 100);
}

function sessie() {
  try {
    let id = sessionStorage.getItem('lv-sessie');
    if (!id) { id = crypto.randomUUID(); sessionStorage.setItem('lv-sessie', id); }
    return id;
  } catch { return crypto.randomUUID(); }
}

const sid = sessie();
const qs = new URLSearchParams(location.search);
const utm = { utm_source: qs.get('utm_source'), utm_medium: qs.get('utm_medium'), utm_campaign: qs.get('utm_campaign') };
let refHost = null;
try { const r = document.referrer && new URL(document.referrer).hostname; if (r && r !== host) refHost = r.replace(/^www\./, ''); } catch {}
const w = window.innerWidth;
const device = w < 768 ? 'mobiel' : w < 1024 ? 'tablet' : 'desktop';
const kap = (s, n) => (s == null ? null : String(s).slice(0, n));

function send(event, props = {}, keepalive = false) {
  // de vlag bij elke melding lezen: zo stopt ook een tabblad dat al openstond
  if (!aan || heeftVlag()) { if (lokaal) console.debug('[lvTrack]', event, props); return; }
  const body = {
    session_id: sid, event, path: kap(location.pathname, 300), referrer_host: kap(refHost, 200),
    utm_source: kap(utm.utm_source, 100), utm_medium: kap(utm.utm_medium, 100), utm_campaign: kap(utm.utm_campaign, 100),
    device, viewport_w: Math.max(100, Math.min(10000, w)), props
  };
  fetch(URL_EVENTS, {
    method: 'POST', keepalive,
    headers: { apikey: KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify(body)
  }).catch(() => {});
}
window.lvTrack = send;

// Zoekvragen gaan naar een eigen tabel: alleen de tekst en het soort antwoord, de database zet de datum erbij.
// Geen sessie, pad of apparaat. Met een e-mailadres, link of lang nummer erin wordt de vraag niet verstuurd (de database weigert die ook).
const persoonlijk = /@|(https?:|www\.|[a-z0-9-]\.(nl|be|com|net|org|eu|de|info|io)([^a-z]|$))|([0-9][\s.,/()+-]*){7,}/i;
window.lvZoekvraag = (tekst, soort) => {
  const vraag = String(tekst).trim().replace(/\s+/g, ' ').toLowerCase();
  if (vraag.length < 2 || persoonlijk.test(vraag)) return;
  if (!aan || heeftVlag()) { if (lokaal) console.debug('[lvZoekvraag]', vraag, soort); return; }
  fetch(`${cfg.sbUrl}/rest/v1/zoekvragen`, {
    method: 'POST', keepalive: true, referrerPolicy: 'no-referrer',
    headers: { apikey: KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify({ vraag: vraag.slice(0, 80).trim(), soort })
  }).catch(() => {});
};

// 1. paginaweergave
send('pageview', { titel: kap(document.title, 120) });

// 2. kliks: naar de winkel, naar andere sites en op de hoofdknoppen
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href]');
  if (!a) return;
  let u; try { u = new URL(a.href, location.href); } catch { return; }
  const bron = a.closest('[data-wijzer]') ? 'wijzer' : a.closest('[data-maatmeter]') ? 'maatmeter' : a.closest('[data-oordeel]') ? 'oordeel' : a.closest('.hero') ? 'hero' : a.closest('footer') ? 'footer'
    : a.closest('.nav, .kop, [data-menu]') ? 'menu' : a.closest('[data-zoekscherm]') ? 'zoeken' : a.closest('[data-kolomkaart]') ? 'kolomkaart' : a.closest('.prod, .product, [data-product-card]') ? 'productkaart' : a.closest('article, .prose') ? 'tekst' : 'pagina';
  const tekst = kap((a.textContent || '').trim().replace(/\s+/g, ' '), 80);
  if (u.hostname.endsWith('gloeilampgoedkoop.nl')) {
    send('shop_klik', { bron, doel: kap(u.pathname, 200), content: kap(u.searchParams.get('utm_content'), 100), campagne: kap(u.searchParams.get('utm_campaign'), 100), tekst }, true);
  } else if (u.hostname !== host) {
    send('uitgaand', { bron, host: kap(u.hostname, 120), tekst }, true);
  } else if (a.classList.contains('btn') || bron === 'oordeel') {
    send('cta_klik', { bron, naar: kap(u.pathname + u.hash, 200), tekst });
  }
}, { capture: true });

// 3. hoe ver er gescrold wordt: 25, 50, 75 en 100 procent, elk een keer
const gezien = new Set();
function scrollDiepte() {
  const doc = document.documentElement;
  const max = doc.scrollHeight - window.innerHeight;
  const pct = max <= 0 ? 100 : Math.round((window.scrollY / max) * 100);
  for (const d of [25, 50, 75, 100]) if (pct >= d - 2 && !gezien.has(d)) { gezien.add(d); send('scroll', { diepte: d }); }
}
let tik = 0;
window.addEventListener('scroll', () => { if (!tik) tik = requestAnimationFrame(() => { tik = 0; scrollDiepte(); }); }, { passive: true });

// 4. fitting bekeken in het fittingenblok
document.querySelectorAll('[data-peek-to]').forEach((el) => {
  let gemeld = false;
  const meld = () => { if (!gemeld) { gemeld = true; send('fitting_bekeken', { fitting: el.dataset.peekTo }); } };
  el.addEventListener('mouseenter', meld); el.addEventListener('focus', meld); el.addEventListener('click', meld);
});

// 5. rekenblokken: een keer per blok melden dat er gerekend is
document.querySelectorAll('[data-reken], [data-vergelijk]').forEach((el) => {
  let gemeld = false;
  const meld = () => { if (!gemeld) { gemeld = true; send('reken', { blok: el.closest('[id]')?.id || 'onbekend', plek: el.closest('.plek')?.querySelector('h3, .kop-kaart')?.textContent?.trim()?.slice(0, 40) || null }); } };
  el.addEventListener('click', (e) => { if (e.target.closest('button')) meld(); });
  el.addEventListener('input', meld);
});

// 6. tijd op de pagina: alleen zichtbare tijd, verstuurd als de pagina verdwijnt
let zichtbaarVanaf = document.visibilityState === 'visible' ? performance.now() : null, zichtbaar = 0, verstuurd = false;
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') {
    if (zichtbaarVanaf != null) { zichtbaar += performance.now() - zichtbaarVanaf; zichtbaarVanaf = null; }
    if (!verstuurd && zichtbaar > 1000) { verstuurd = true; send('tijd_op_pagina', { seconden: Math.min(3600, Math.round(zichtbaar / 1000)) }, true); }
  } else { zichtbaarVanaf = performance.now(); }
});
