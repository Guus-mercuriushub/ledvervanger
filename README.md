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
- `src/index.njk`: startpagina (hero, vervangwijzer, fittingen, plekken, stappen, besparing, vergelijker, vragen).
- `src/*-vervangen-door-led.njk`: gidsen op `src/_includes/article.njk` (front matter `steps` en `faq` vullen ook het HowTo/FAQ-schema).
- `src/_data/lampen.js`: data van de vervangwijzer; `producten.js`: productkaarten met GLG-packshots in `src/img/shop/`.
- `src/js/wijzer.js` (vervangwijzer), `src/js/reken.js` (rekenstappers en schuifregelaar).
- Foto's: `src/img/<naam>-960|1600|2400.webp`, via shortcode `{% foto "naam", "alt", { sizes } %}`. Ruwe bronnen staan buiten git in `.photo-raw/`.
- Shoplinks: filter `shop(path, campagne, blok)` voegt UTM toe; altijd `rel="sponsored noopener"`.
- SEO/GEO: JSON-LD via shortcode `jsonld`, `sitemap.xml`, `robots.txt`, `llms.txt`. Canonical en alle absolute links wijzen naar https://www.ledvervanger.nl (ledvervanger.nl stuurt in Vercel door naar www).

## Controles
- tasteskill-gate: `node ~/.claude/skills/design-taste-frontend/scripts/gate.mjs _site/index.html --root _site`
- Hallmark: `sloplint.mjs _site/index.html src/css/site.css --genre editorial`
