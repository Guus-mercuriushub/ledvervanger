# ledvervanger.nl

Adviessite: zie in een minuut welke LED in je oude halogeen-, TL- of PL-lamp past en wat hij per jaar scheelt. Een initiatief van Gloeilampgoedkoop (Mercuriushub).

- Huisstijl, tokens en regels: [DESIGN.md](DESIGN.md)
- Gebouwd met Eleventy 3; Mona Sans zelf gehost in `src/fonts/`.
- Layout- en motionlaag: de tasteskill-kit in `src/assets/` (niet zelf aanpassen; overschrijf in `src/css/site.css`).

## Lokaal
```
npm install
npm start      # http://localhost:8080
npm run build  # output in _site/
```

## Structuur
- Agentteam: zie [AGENTS.md](AGENTS.md). Clusters en hun artikelen staan in `src/_data/clusters.js`; `npm run check` toetst de structuur na een build.
- Supabase: elke productie-build zet alle pagina's in `public.pages` (scripts/sync-supabase.mjs, met `SYNC_TOKEN` in Vercel).
- `src/index.njk`: startpagina (hero, vervangwijzer, fittingen, plekken, stappen, besparing, vergelijker, vragen).
- `src/*-vervangen-door-led.njk`: gidsen op `src/_includes/article.njk` (front matter `steps` en `faq` vullen ook het HowTo/FAQ-schema).
- `src/_data/lampen.js`: data van de vervangwijzer; `producten.js`: productkaarten met GLG-packshots in `src/img/shop/`.
- `src/js/wijzer.js` (vervangwijzer), `src/js/reken.js` (rekenstappers en schuifregelaar).
- Foto's: `src/img/<naam>-960|1600|2400.webp`, via shortcode `{% foto "naam", "alt", { sizes } %}`. Ruwe bronnen staan buiten git in `.photo-raw/`.
- Shoplinks: filter `shop(path, campagne, blok)` voegt UTM toe; altijd `rel="sponsored noopener"`.
- SEO/GEO: JSON-LD via shortcode `jsonld`, `sitemap.xml`, `robots.txt`, `llms.txt`. Canonical en alle absolute links wijzen naar https://www.ledvervanger.nl (ledvervanger.nl stuurt in Vercel door naar www).

## Controles
- Designgate (draait ook in cloudsessies): `npm run build && npm run gate` of `node scripts/design-gate.mjs /fittingen/`. Toetst `DESIGN.md` in Chrome op 390, 768 en 1440 px.
- Structuur: `npm run check`.
- De oude tasteskill-gate en Hallmark staan alleen op de computer van Guus en worden niet meer gebruikt door het team.

## Metingen (Supabase)
- Project `ledvervanger` (ref `nsmlavwfthnaclusuqpq`, Frankfurt) in de organisatie Mercuriushub.
- `src/js/track.js` stuurt gebeurtenissen naar de tabel `public.events`: pageview, wijzer_type, wijzer_optie, wijzer_uitkomst, wijzer_opnieuw, shop_klik, uitgaand, cta_klik, reken, scroll, tijd_op_pagina, fitting_bekeken, kennisbank_zoek, zoek. Zoekvragen gaan los daarvan naar `public.zoekvragen` (zie `labs/zoeken/README.md`). Andere scripts melden iets met `window.lvTrack('naam', { ... })`; een nieuwe naam moet ook in de check `event_bekend` van de tabel.
- Geen cookies, geen IP: een willekeurige sessie-id in sessionStorage. Do Not Track en GPC worden gerespecteerd. Er wordt alleen gemeten op `www.ledvervanger.nl` en `ledvervanger.nl`, niet op Vercel-voorvertoningen en niet bij een gestuurde browser (`navigator.webdriver`) of een robot (user-agent met bot, crawler, spider of headless; Cubot-telefoons tellen wel mee). De user-agent wordt niet bewaard of meegestuurd. Op localhost wordt niets verstuurd, behalve met `?lv-test` in de adresregel.
- Eigen bezoek niet meten: open een keer `https://www.ledvervanger.nl/?lv-intern=1` in elke browser en op elk apparaat dat je gebruikt. Weer aan: `?lv-intern=0`. De vlag staat in localStorage (`lv-intern`); een privévenster of gewiste sitegegevens vraagt de link opnieuw.
- De site (publishable key) mag alleen toevoegen. Lezen kan alleen in het Supabase-dashboard.
- Overzichten in het schema `rapport`: `per_dag`, `paginas_30_dagen`, `herkomst_30_dagen`, `wijzer_trechter_30_dagen`, `wijzer_uitkomsten_30_dagen`, `shop_kliks_30_dagen`, `apparaten_30_dagen`, `sessies_per_dag`, `live`.
- De overzichten lezen uit `rapport.events_schoon`: `public.events` zonder testsessies die begonnen voor 24 december 2026 (langer dan 60 minuten, of `utm_source=controle`). Ruwe rijen blijven staan. `live` toont alles. `sessies_per_dag` telt apart hoeveel bezoeken alleen een pageview hadden en hoeveel er zijn uitgesloten.
