# Ontwerp: cluster 9 "Gloeilamp en filament" (15 december 2026)

Besluit van Guus, 15 december 2026, in een chat met Claude.

## Waarom
Ledvervanger.nl behandelt nu alleen halogeen, TL en PL. Gloeilampen en (LED-)filamentlampen ontbreken, terwijl GLG daar het grootste assortiment in heeft (LED Filament 888 producten, Gloeilampen 272) en de zoekvraag groot is met bijna geen concurrentie (Ahrefs NL: gloeilamp 3.400, gloeilampen kopen 1.400, dimbare led lamp 1.200, filament lamp 900, vintage lamp 400, e14 led 350, e27 led 300; KD 0 tot 2).

## Doelen
- Gloeilamp wordt het vierde lamptype op de site: homepage-kop, menu, vervangwijzer, hub.
- Op pagina's staan de gloeilamp en de LED-lamp naast elkaar, allebei gelinkt naar GLG, met de stroomkosten per jaar van elk. Linken naar een echte gloeilamp mag (besluit Guus).
- Cluster 9 komt in de keywordmap en wordt direct na cluster 1 afgewerkt, vóór cluster 2.

## Niet-doelen
- Geen nieuwe artikelen door Claude in deze ronde: die schrijft het agentteam (Content) uit de keywordmap.
- Geen wijziging aan DESIGN.md, logo of footer.
- Niets wijzigen in de GLG-backend.

## Anti-doelen
- Geen verzonnen wattages, "vervangt X W" of lumen: alleen uit GLG-productnamen. Waar GLG-naam en url_key elkaar tegenspreken (bijv. Philips 533155 "7W" met url "6w", Philips 533130 "E14" met url "e27") nemen we dat product niet op.
- Geen oordeel dat gloeilampen verboden zijn zonder bron (Rijksoverheid/EU).

## Aanpak (gekozen: 1)
1. **Claude bouwt het basiswerk op een branch, het agentteam schrijft de artikelen.** Gekozen: snel live, blok direct herbruikbaar.
2. Alles via het agentteam: valt af, duurt weken door de clustervolgorde.
3. Claude bouwt alles inclusief 8 tot 10 artikelen: valt af, te veel in één ronde en minder review per stuk.

## Wat er gebouwd wordt (branch `nacht/2026-12-15-gloeilamp`)
1. **Vergelijkingsblok** (macro `vergelijk` in `macros.njk`, data in `src/_data/vergelijk.js`): twee kolommen, links de gloeilamp, rechts de LED-filamentlamp met dezelfde fitting en vorm. Per kant: naam, wattage, prijs en voorraad live uit GLG (zelfde mechanisme als `kaarten.js`, met terugval), stroomkosten per jaar, een knop naar GLG (`rel="sponsored noopener"`, UTM via het `shop`-filter). Eén schuif voor uren per dag (standaard 3), rekenregel als `reken.js`: W × uren × 365 / 1000 × € 0,30. Onder het blok de aanname in kleine tekst. Zonder JS: vaste bedragen bij 3 uur per dag.
2. **Paren** (eerste set, uit GLG-data van 15 dec 2026; een paar valt weg als een van beide niet op voorraad is):
   - E27 standaard 40 W helder (3543284) ↔ Philips LED filament 4 W, vervangt 40 W (533150)
   - E27 standaard 75 W helder (35459484) ↔ Bailey LED filament 7 W, vervangt 75 W (80100035096)
   - E14 kaars 40 W helder (1163350) ↔ Philips LED filament kaars 4 W, vervangt 40 W (533105)
   - E27 standaard 25 W helder (35450184) ↔ Bailey LED filament 3 W, vervangt 25 W (80100035093)
   - E14 kaars 25 W helder (1160250) ↔ Bailey LED filament kaars 3 W, vervangt 30 W (80100035359), met de vermelding "vervangt 30 W" zoals GLG het noemt
   Product en Affiliate breidt de paren daarna uit (kogel, globe, kooldraad, 60 W).
3. **Vervangwijzer**: vierde type "Gloeilamp" in `lampen.js` en `index.njk`. Stap 2: fitting en vorm plus wattage (de paren hierboven). Uitkomst: "Past direct" met het vergelijkingsblok als productkaart. Gloeilamp in E27 en E14 past in dezelfde fitting; dimmen staat in de tekst als aandachtspunt ("kijk of de LED dimbaar is en of je dimmer geschikt is voor LED"), zonder verdere claim.
4. **Homepage en menu**: kop wordt "LED voor je oude gloeilamp, halogeen-, TL- of PL-lamp"; title en description mee. Menu "Vervangen" krijgt "Gloeilamp vervangen (E27 en E14, ook filament)". Footer-tekst "Uitleg over gloeilamp, halogeen, TL en PL vervangen door LED". Op `/vervangen/` vervalt de regel "Gloeilamp vervangen door LED" onder "Volgt binnenkort".
5. **Hub** `/gloeilamp-vervangen-door-led/`: kort antwoord, vergelijkingsblok, fitting herkennen (E27/E14/B22d), vormen (standaard, kogel, kaars, globe, kooldraad) met GLG-categorielinks voor zowel gloeilamp als LED filament, FAQ. Feiten alleen uit GLG-data; regelgeving alleen met bron in `bronnen:`.
6. **Keywordmap (Supabase `keywords`)**: cluster 9 met rijen, status `Gepland`, prio A/B: hub (gloeilamp vervangen door led / gloeilamp), led filament lamp, gloeilampen kopen, e27 led, e14 led, led kaarslamp, kooldraadlamp, dimbare led lamp, vintage/edison lamp. Volumes uit Ahrefs; parent topics bepalen samenvoegen.
7. **Volgorde**: AGENTS.md harde regel 2 en de teamtekst krijgen "cluster 9 direct na cluster 1"; `clusters.js` krijgt `gloeilamp`; `llms.txt` krijgt de hub. Een rij in `beslissingen` met status `Goedgekeurd` en het antwoord van Guus.
8. **GLG-export**: `scripts/glg-export.mjs` krijgt de categorieën `gloeilampen/standaardlampen`, `gloeilampen/kaarslampen`, `gloeilampen/kogellampen`, `led-filament/standaardlampen`, `led-filament/kaarslampen`, `led-filament/kogellampen`, `led-filament/globelampen`, `led/kooldraadlampen`.

## Wat aan de builder blijft
Opmaak binnen DESIGN.md (bestaande tokens en klassen), exacte teksten, volgorde van secties op de hub.

## Controle
`npx eleventy` bouwt zonder fouten, `scripts/check-site.mjs` en `scripts/design-gate.mjs` groen, de wijzer doorlopen in de browser voor alle vier types, de bedragen nagerekend.

## Merge
Via het reviewteam (vannacht 03:17), zoals AGENTS.md voorschrijft; de branch gaat niet zelf naar `main`.
