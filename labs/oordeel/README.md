# Geschikt voor / Sla over als (taak 71, bouwen in taak 72)

Prototype: `index.html`, met de echte koppen en antwoorden van `/tl-vervangen-door-led/` en `/gu10-dimbaar/`. Geen JavaScript.

## Wat het is
Twee rijen onderin de kaart met het korte antwoord: wit voor "Geschikt voor", het grijze vlak voor "Sla over als". Elk punt onder "Sla over als" eindigt met een link naar de gids die wel past.

**Gebouwd in taak 72:** `article.njk`, `site.css`, `track.js`; `npm run check` toetst aantal punten, lengte en de link. Nog geen gids heeft het veld; content vult het in taak 73.

## Bouwen
1. Optioneel veld in de front matter. Zonder veld verandert de pagina niet.
   ```yaml
   oordeel:
     voor:
       - "een T8-buis van 60 of 120 cm in een armatuur met starter"
       - "een armatuur dat je wilt houden"
     over:
       - { als: "er geen starter in zit.", href: "/voorschakelapparaat/", label: "Lees eerst wat ombouwen vraagt" }
   ```
2. HTML als laatste kind van `section.kort` in `article.njk`; id's uniek per pagina.
3. CSS: het stuk tussen `oordeel:begin` en `oordeel:eind`, plus `.vh` als de site nog geen klasse voor verborgen tekst heeft. De regel voor 900 tot 1159 px is nodig: zonder die regel wordt de foto daar ruim 1.000 px hoog.
4. Meten in `src/js/track.js`: `[data-oordeel]` krijgt bron `oordeel`, en interne links daarin sturen ook `cta_klik` (nu alleen `.btn`). Geen nieuwe eventnaam, dus geen migratie.

## Vullen
- Per rij 2 punten, hoogstens 3. Eén punt is hoogstens 12 woorden, zonder de link.
- Kleine letter aan het begin: de kop en het punt vormen samen één zin.
- "Sla over als" noemt een kenmerk dat de lezer zelf kan zien en heeft altijd een link.
- Alleen feiten die al met bron op de pagina staan. Herhaal het korte antwoord niet.

## Meten na 28 dagen
- Hoofdmaat: `cta_klik` met bron `oordeel` per pageview van de gidsen met het blok.
- Bewaken: `shop_klik` per pageview en `scroll` 50% mogen niet dalen ten opzichte van de 28 dagen ervoor.
- Onder 100 pageviews met het blok geen conclusie.

## Risico
Het blok maakt het begin langer: op 390 px schuift "In dit artikel" ongeveer 370 tot 400 px omlaag. Daarom de grens van 2 of 3 korte punten.
