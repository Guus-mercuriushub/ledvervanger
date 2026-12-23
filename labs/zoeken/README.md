# Bouwopdracht: slimme zoekfunctie

Opdracht Guus, 23 december 2026: een zoekfunctie die begrijpt wat iemand bedoelt, ook zonder precieze match. `zoeken.html` is het werkende ontwerp (los bestand, alles erin). Bouwen na de testversie van de homepage, op dezelfde testbranch. **Niet mergen naar `main`** tot Guus akkoord geeft.

## Hoe het werkt
Alles draait in de browser: geen externe dienst, geen AI-kosten, geen cookies. Samen ongeveer 31 kB (gzip), laden pas bij het openen van het zoekscherm. Zoeken duurt ongeveer 1 ms per aanslag.

1. `maak-index.mjs` maakt `zoek-index.json` uit de gidsen, vragen, begrippen, `lampen.js`, de kaartregels en `vergelijk.js`. Hoort in de build: een nieuwe gids is dan vindbaar op zijn tekst. Neem in de build producten, prijs en voorraad uit `kaarten.js`.
2. `woorden.js` is de woordenlijst: hoe mensen het noemen (spaarlamp, peertje, neonbuis, vijs), omschrijvingen (klein lampje met twee pinnetjes) en welke pagina bij welk begrip hoort. **Een nieuwe gids krijgt hier een regel.** Dat kan het content-team of Interne links zelf.
3. `zoek.js` herkent: spelling en tikfouten, verkleinwoorden, codes ("gu 10", "GU5,3", "mr16"), maten ("1,20 m", "120cm") en watt.
4. `antwoord.js` kiest wat er komt: situatie (lamp en watt bekend), lamp (een vraag terug), keuze op beeld, plek in huis, vraag of klacht, of "hebben we niet".
5. `scherm.js` en `zoeken.css` tonen het. Zelfde donkere scherm als menu 4. Het ontwerp heeft vaste stijlen: neem het beeld over met de bestaande tokens uit `DESIGN.md`.

## Regels
- Nooit een leeg scherm. Niets herkend: de zeven lampen op beeld.
- Een antwoord over een andere lamp is erger dan geen antwoord.
- Antwoorden komen letterlijk uit de vragen in de gidsen, oordelen uit de vervangwijzer. Niets nieuws verzinnen.
- Alleen links naar pagina's die bestaan. `#woonkamer` op `/per-plek-in-huis/` ontbreekt nog (zie de homepage-opdracht).
- LED-spots: glazen variant. 700121 (glas, 4 W) staat nu met de hand in `maak-index.mjs`, omdat hij niet in `glg-snapshot.json` zit. Los dat op in de catalogus of kaartregels.
- Zonder JavaScript: het veld is een gewoon formulier naar `/vervangen/`.
- Toetsenbord: `/` opent, pijltjes lopen door de resultaten, Enter gaat naar het eerste resultaat, Escape wist en sluit. Schermlezer hoort de kop en het aantal gidsen. Houd de focus binnen het open scherm.
- Shoplinks via het `shop`-filter, campagne `zoeken`, met een eigen `content` per blok.
- Vervang ook de zoeker van de kennisbank niet stil: die blijft zoals hij is.

## Meten
**Event `zoek`** (migratie die `event_bekend` uitbreidt, alleen toevoegen): soort antwoord, herkende lamp, situatie, aantal gidsen, aantal tekens, wel of geen tikfout hersteld. In `events` komt nooit de zoektekst.

**Zoekvragen bewaren** (akkoord Guus, 23 december 2026), precies zo:
- Eigen tabel, los van `events`: alleen de tekst, de datum en het soort antwoord. Geen sessie-id, geen pad, geen apparaat, geen tijdstip.
- Alleen de afgeronde vraag: als iemand even stopt met typen of iets aanklikt. Hoogstens 80 tekens, ook als regel in de database.
- Filter in de browser: staat er een e-mailadres, link of lang nummer in, dan wordt de vraag niet verstuurd. Dezelfde regel in de database.
- Do Not Track of Global Privacy Control aan: niets opslaan (zelfde regel als `track.js`).
- De site mag alleen toevoegen, nooit lezen.
- Na 90 dagen weg, automatisch. Alleen aantallen van vragen die vaker voorkwamen blijven over.
- Overzicht voor de teams: meest gezocht, en vragen zonder goed antwoord.

Tekst op `/privacy/`, gaat live samen met het opslaan en niet later:

> Gebruik je de zoekfunctie, dan bewaren we wat je intypt, maximaal 90 dagen. We koppelen dat niet aan je bezoek, dus we weten niet wie het zocht. Typ geen persoonlijke gegevens in het zoekveld.

## Toets
`node labs/zoeken/maak-index.mjs` en dan `node labs/zoeken/toets.mjs a b kw -v`. De vragen in a en b zijn geschreven door een aparte agent die de zoekregels niet kende; kw zijn 118 zoekopdrachten uit de keywordmap. Stand 23 december 2026:

| Set | Eerste antwoord goed | Bij de eerste drie |
| --- | --- | --- |
| b, 80 vragen, eerste keer, nooit eerder gezien | 84% | 93% |
| b, na verbeteren op deze missers | 93% | 98% |
| a, 100 vragen, gebruikt om te verbeteren | 100% | 100% |
| kw, 118 zoekopdrachten uit de keywordmap | 97% | 100% |

De eerste regel is het eerlijke cijfer voor nieuwe vragen. De toets kijkt naar de gidsen, niet naar het gekozen scherm; dat is met de hand nagelopen op alle 180 vragen. Laat na livegang elke maand 40 nieuwe vragen schrijven en meet opnieuw.

Bekende missers: "u-vormig lampje met insteekvoet" (toont G9, G4 en PL om uit te kiezen), "opdruk op tl buis is weg" (leest "weg" als weggooien).

## Klaar als
- `npm run build`, `npm run check` en de designgate geen nieuwe FOUT geven; de toets blijft boven 90% op a en b.
- Getest met muis, vinger, toetsenbord en schermlezer op 390, 768 en 1440 px.
- Op de testversie te proberen; previewlink in de taak.

Beelden: `docs/schetsen/2026-12-23-zoeken/`. Nieuw: `labs/homepage/img/nacht-oud-g4.webp` en `nacht-oud-r7s.webp` (AI-sfeerbeeld, niet als productfoto gebruiken).
