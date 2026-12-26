# Meetblad voor lampvoeten (backlog 14)

Prototype: `index.html`. Bedoeld voor `/fittingen/`, onder "Hoe vind je de code van je fitting?" en boven de tabel. De tabel blijft staan.

## Wat het is
Zes voeten met twee hulplijnen op de echte maat. De lezer stelt het scherm in met een munt van € 1 en houdt zijn oude lamp bij de lijnen. Elke voet linkt naar zijn gids.

## Bouwen
1. HTML van `section.meetblad` in `src/fittingen.njk`. De H1 hoort niet bij het onderdeel. De tekeningen komen uit `node labs/meetblad/bouw.mjs` (1 eenheid = 1 mm); pas maten daar aan, niet in de SVG.
2. CSS tussen `meetblad:begin` en `meetblad:eind`, JS tussen `js:begin` en `js:eind` in een eigen bestand met `defer`.
3. Zonder JavaScript staan alle voeten er op onderlinge schaal en is het instelblok weg. Afdrukken op 100% geeft echte millimeters.
4. De ingestelde maat wordt niet bewaard: geen cookie, geen localStorage. Zoomen of van scherm wisselen trekt "ware grootte" in.

## Feiten en bronnen
| Maat | Bron |
| --- | --- |
| E27 27 mm, E14 14 mm | https://en.wikipedia.org/wiki/Edison_screw (staat al op de pagina) |
| GU10 10 mm, kop 5 mm; GU5.3 5,33 mm, pin 1,45 tot 1,6 mm; G9 9 mm; G4 4 mm, pin 0,65 tot 0,75 mm; GU4 4 mm | https://en.wikipedia.org/wiki/Bi-pin_lamp_base |
| Munt van € 1: 23,25 mm | https://economy-finance.ec.europa.eu/euro/euro-coins-and-notes/euro-coins/common-sides-euro-coins_en |

Zet de muntbron bij `bronnen` als het live gaat. De lengte van de pinnen, de spoed van de schroefdraad en het huis zijn schematisch; dat staat onder de tekeningen.

## Meten na 28 dagen
- Hoofdmaat: aandeel bezoeken aan `/fittingen/` met een klik naar een gids, 28 dagen voor en na.
- Gebruik: `fitting_bekeken` met `actie: ijk` (ingesteld) en `actie: meetblad` (klik op een voet, `ware` true of false). De eventnaam bestaat al, dus geen migratie.
- Bewaken: `shop_klik` per pageview daalt niet. Onder 100 pageviews geen conclusie; de pagina had er 6 in de 30 dagen tot 26 december 2026.

## Getest en niet getest
Getest in Chromium op 320, 390, 768 en 1440 px: geen overflow, maten kloppen met de ingestelde schaal, toetsenbord, zonder JavaScript, en een pdf op A4.
Niet getest: een echte telefoon met een echte munt en lamp. Doe dat vóór livegang, op iPhone en Android.

## Risico
- Een slordig ingestelde munt geeft een foute maat: 1 mm ernaast op de munt is ongeveer 4%. Dat is 0,4 mm op GU10 en 1,1 mm op E27. GU10 en G9 schelen 1 mm; daar helpt de vorm (dikke koppen of lusjes).
- Op 390 px is het onderdeel ongeveer 2.300 px hoog. Blijkt dat te lang, zet dan het instelblok in een `details`.
