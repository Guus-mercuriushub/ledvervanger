# Bouwopdracht: slimme zoekfunctie

Opdracht Guus, 23 december 2026: een zoekfunctie die begrijpt wat iemand bedoelt, ook zonder precieze match. **Gebouwd op 23 december 2026** in opdracht van Guus, samen met de nieuwe startpagina. "Meten" is gebouwd in taak 116; `migratie.sql` moet zijn uitgevoerd voordat de code naar `main` gaat.

Waar het staat: `src/js/zoeken/` (`zoek.js`, `woorden.js`, `antwoord.js`, `scherm.js`), `src/zoek-index.11ty.js` (wordt `/zoek-index.json`), `src/_includes/menu.njk` en `zoekveld.njk`, stijl in `src/css/kop.css`. `src/js/menu.js` laadt alles pas als iemand gaat zoeken.

## Hoe het werkt
Alles draait in de browser: geen externe dienst, geen AI-kosten, geen cookies. Samen ongeveer 31 kB (gzip), laden pas bij het openen van het zoekscherm. Zoeken duurt ongeveer 1 ms per aanslag.

1. `src/zoek-index.11ty.js` maakt bij elke build `/zoek-index.json` uit de gidsen, vragen, begrippen, `lampen.js`, `kaarten.js` en `vergelijk.js`. Een nieuwe gids is dus vanzelf vindbaar op zijn tekst.
2. `woorden.js` is de woordenlijst: hoe mensen het noemen (spaarlamp, peertje, neonbuis, vijs), omschrijvingen (klein lampje met twee pinnetjes) en welke pagina bij welk begrip hoort. **Een nieuwe gids krijgt hier een regel.** Dat kan het content-team of Interne links zelf.
3. `zoek.js` herkent: spelling en tikfouten, verkleinwoorden, codes ("gu 10", "GU5,3", "mr16"), maten ("1,20 m", "120cm") en watt.
4. `antwoord.js` kiest wat er komt: situatie (lamp en watt bekend), lamp (een vraag terug), keuze op beeld, plek in huis, vraag of klacht, of "hebben we niet".
5. `scherm.js` toont het, in hetzelfde donkere scherm als het menu.

## Regels
- Nooit een leeg scherm. Niets herkend: de zeven lampen op beeld.
- Een antwoord over een andere lamp is erger dan geen antwoord.
- Antwoorden komen letterlijk uit de vragen in de gidsen, oordelen uit de vervangwijzer. Niets nieuws verzinnen.
- Alleen links naar pagina's die bestaan.
- LED-spots: glazen variant (geregeld in `scripts/kaartregels.mjs`).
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

Zo is het gebouwd (migratie `zoekvragen_en_event_zoek`, zie `migratie.sql`): tabel `public.zoekvragen`, overzichten `rapport.zoekvragen_meest` en `rapport.zoekvragen_zonder_antwoord`, versturen via `window.lvZoekvraag` in `src/js/track.js`. Alleen getypte vragen, dus geen aangeklikte voorstellen. Opruimen gaat met een trigger bij elke nieuwe zoekvraag en elke nieuwe rij in `agent_runs`; van verlopen vragen die minstens 3 keer voorkwamen blijft het aantal in `private.zoekvragen_totaal`. Koppel `zoekvragen` nooit aan `events`.

Tekst op `/privacy/`, gaat live samen met het opslaan en niet later:

> Gebruik je de zoekfunctie, dan bewaren we wat je intypt, maximaal 90 dagen. We koppelen dat niet aan je bezoek, dus we weten niet wie het zocht. Typ geen persoonlijke gegevens in het zoekveld.

## Toets
`npm run build` en dan `node labs/zoeken/toets.mjs a b kw -v`. De vragen in a en b zijn geschreven door een aparte agent die de zoekregels niet kende; kw zijn 118 zoekopdrachten uit de keywordmap. Stand 23 december 2026:

| Set | Eerste antwoord goed | Bij de eerste drie |
| --- | --- | --- |
| b, 80 vragen, eerste keer, nooit eerder gezien | 84% | 93% |
| b, na verbeteren op deze missers | 93% | 98% |
| a, 100 vragen, gebruikt om te verbeteren | 100% | 100% |
| kw, 118 zoekopdrachten uit de keywordmap | 97% | 100% |

De eerste regel is het eerlijke cijfer voor nieuwe vragen. De toets kijkt naar de gidsen, niet naar het gekozen scherm; dat is met de hand nagelopen op alle 180 vragen. Laat na livegang elke maand 40 nieuwe vragen schrijven en meet opnieuw.

Bekende missers: "u-vormig lampje met insteekvoet" (toont G9, G4 en PL om uit te kiezen), "opdruk op tl buis is weg" (leest "weg" als weggooien).

## Bij elke wijziging
De toets blijft boven 90% op a en b. Nog niet gedaan: een ronde met een echte schermlezer.

Beelden: `docs/schetsen/2026-12-23-zoeken/`. Nieuw: `labs/homepage/img/nacht-oud-g4.webp` en `nacht-oud-r7s.webp` (AI-sfeerbeeld, niet als productfoto gebruiken).
