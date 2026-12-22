// Meten zonder cookies en zonder persoonsgegevens. Elke gebeurtenis gaat naar de tabel public.events in Supabase.
// De sessie-id is willekeurig en staat in sessionStorage: weg zodra het tabblad sluit. Geen IP, geen vingerafdruk.
// Andere scripts melden iets met window.lvTrack('naam', { ... }).
const cfg = document.currentScript ? document.currentScript.dataset : document.querySelector('script[data-sb-url]').dataset;
const URL_EVENTS = `${cfg.sbUrl}/rest/v1/events`;
const KEY = cfg.sbKey;

// Niet meten op de eigen machine of in een voorvertoning, en niet als de bezoeker 'Do Not Track' of GPC aanzet
const host = location.hostname;
const lokaal = host === 'localhost' || host === '127.0.0.1' || host.endsWith('.local');
const testmodus = new URLSearchParams(location.search).has('lv-test');
const weigert = navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.globalPrivacyControl === true;
const aan = KEY && !weigert && (!lokaal || testmodus);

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
  if (!aan) { if (lokaal) console.debug('[lvTrack]', event, props); return; }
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

// 1. paginaweergave
send('pageview', { titel: kap(document.title, 120) });

// 2. kliks: naar de winkel, naar andere sites en op de hoofdknoppen
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href]');
  if (!a) return;
  let u; try { u = new URL(a.href, location.href); } catch { return; }
  const bron = a.closest('[data-wijzer]') ? 'wijzer' : a.closest('.hero') ? 'hero' : a.closest('footer') ? 'footer'
    : a.closest('.nav') ? 'menu' : a.closest('[data-kolomkaart]') ? 'kolomkaart' : a.closest('.prod, .product, [data-product-card]') ? 'productkaart' : a.closest('article, .prose') ? 'tekst' : 'pagina';
  const tekst = kap((a.textContent || '').trim().replace(/\s+/g, ' '), 80);
  if (u.hostname.endsWith('gloeilampgoedkoop.nl')) {
    send('shop_klik', { bron, doel: kap(u.pathname, 200), content: kap(u.searchParams.get('utm_content'), 100), campagne: kap(u.searchParams.get('utm_campaign'), 100), tekst }, true);
  } else if (u.hostname !== host) {
    send('uitgaand', { bron, host: kap(u.hostname, 120), tekst }, true);
  } else if (a.classList.contains('btn')) {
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
