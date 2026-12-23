# Bouwopdracht: nieuwe homepage, testversie

**Gebouwd op 23 december 2026** in opdracht van Guus ("Bouw nu de hele homepagina en zet hem live"), dus zonder losse testversie. Code: `src/index.njk`, `src/css/home.css`, `src/js/wijzer.js`, `src/js/home.js`; menu en footer in `src/_includes/menu.njk`, `base.njk` en `src/css/kop.css`. Dit bestand blijft als achtergrond bij de keuzes.

Afwijkingen van de tekst hieronder: GU10 staat open bij binnenkomst (de eerste drie producten zijn dan meteen te zien, ook zonder JavaScript), de opening zegt 4 W in plaats van 5 W (gelijk aan de producten), en de zoekfunctie is meteen meegebouwd. Kort antwoord, alle gidsen en de regels staan nog op de startpagina. De rekenaar staat op `/per-plek-in-huis/`.

## Bronnen
- `index.html` (hele pagina, desktop en mobiel), `lamp-aanwijzen.html`, `tl-animatie.html` (werkende scrollanimatie), `menu-1` tot `menu-3` met `-mobiel` (drie menuconcepten), `menu-4.html` (combinatie van 1 en 3, werkend: aanwijzen, tikken, toetsenbord). Dit is een ontwerp met vaste maten: neem het beeld over, niet de code.
- Schermbeelden: `docs/schetsen/2026-12-23-homepage-definitief/`.
- `img/`: alle nieuwe beelden. Zet ze in `src/img/` in de maten van de `foto`-shortcode.
- Huisstijl blijft `DESIGN.md`: nacht, wit, limoen als accent, Mona Sans, het bestaande logo.

## Wat er komt
1. **Opening** op nacht: H1 "Oude lamp eruit, LED erin", zoekveld, de lamp half oud (`hero-oud`) en half LED (`hero-led`), 40 W en 5 W.
2. **Welke lamp heb je?** Dit is de keuzehulp en de belangrijkste weg naar GLG. Zeven oude lampen (`oud-*`). Bij binnenkomst is niets gekozen. Een klik opent het vlak eronder (mobiel: direct onder de gekozen lamp), op dezelfde pagina:
   - links de vraag naar watt, lengte of voet, daarna het oordeel (past direct, starter wisselen, trafo controleren, ombouwen), de besparing en de gids;
   - rechts tot drie producten naast elkaar met packshot, prijs, voorraad en "Bekijk bij Gloeilampgoedkoop", en een link naar de hele categorie.
   Bouw dit op de bestaande vervangwijzer (`wijzer.js`, `lampen.js`, `kaarten.js`): zelfde logica, zelfde events, nieuwe vorm. Staat een lamp niet in de wijzer (G9), toon dan de gids en de categorie. Zijn er minder dan drie passende producten op voorraad (T8 120 cm had er 23-12 maar een), toon dan wat er is.
   Mobiel: een productkaart in beeld, met een randje van de volgende. Vegen of de pijlen (44 px) voor het tweede en derde product, "1 van 3" ernaast. Met scroll-snap, dus ook bruikbaar zonder JavaScript.
   GU10: een glazen spot vooraan, geen witte. Nu kiest `kaarten.js` de witte 700263 als eerste.
3. **Meet de voet**: E27, GU10, G13, met link naar `/fittingen/`. Mobiel: de drie naast elkaar in een rij, niet onder elkaar.
4. **Zo vervang je een TL-buis**: scrollanimatie, werkend voorbeeld in `tl-animatie.html`. De foto blijft staan terwijl je scrollt en wisselt van stap 1 naar 2 naar 3 (`tl-stap-1` tot `-3`, zelfde camerastand); de stap ernaast wordt actief. De starter zit vlak bij het uiteinde in de zijkant van de bak en de buis hangt er vrij onder, zoals in de [installatiegids van Philips](https://assets.signify.com/is/content/Signify/Assets/signify/netherlands/20230912-nl-sf-infographic-ledtube0823.pdf). In sommige armaturen zit hij verzonken achter de buis; zeg dus "vaak aan de zijkant". Volgorde: stroom eraf, buis eruit, starter eruit, LED-starter erin, LED-buis erin, stroom erop. Link naar `/tl-buis-vervangen/`. Zeg erbij dat dit geldt voor een T8-armatuur met starter. Eronder de passende LED-buis met prijs en knop. Zonder JavaScript en bij `prefers-reduced-motion`: drie foto's met tekst onder elkaar. Is het venster te laag voor het hele blok, dan ook de stilstaande versie. Geen canvas, geen nieuwe bibliotheek; bekijk eerst `pinned-chapters` in de kit.
5. **Per plek in huis**: woonkamer eerst en groot (`woonkamer.webp`) met drie genummerde lampen: spots in het plafond (GU10), filamentlampen in de hanglamp boven de eettafel (E27), kaarslampen in de wandlamp (E14). Elk met een eigen link naar de categorie bij GLG. Daarna garage, badkamer en hal, alle drie even klein. Foto naar de gids, tekstlink naar GLG.
6. **Wat het per jaar scheelt**: waarden uit de bestaande data, niet uit de schets overtikken.
7. **Vaak gevraagd**, vijf vragen die twijfel voor het kopen wegnemen: past het in mijn TL-armatuur, kan GU10 direct, is LED net zo fel, werkt mijn dimmer nog, waarom flikkert mijn spot op 12 V (met de verbetering uit taak 110). Antwoorden uit de bestaande gidsen en hun bronnen. Bestaande shoplinks onder de antwoorden blijven. De vraag over gewone TL-buizen gaat van de homepage af; controleer dat het antwoord in een TL-gids staat. Schema blijft kloppen.
8. **Footer** voor de hele site.
9. **Menu** voor de hele site: Guus vindt 1 inhoudelijk sterk en 3 mooi en rustig; daarom is er `menu-4.html`, de combinatie (`docs/schetsen/2026-12-23-menu/menu-4-combinatie.jpg`, beelden `nacht-oud-*` en `nacht-led-*`). **Akkoord Guus op 23-12.** Vier kopjes: Lamp vervangen, Fittingen, Per plek in huis (elk een eigen scherm in hetzelfde menu) en Kennisbank (gewone link). Mobiel: dezelfde drie als tabbladen Lamp, Fitting en Plek in huis.
   - **Fittingen** (`menu-4-fittingen.jpg`, beelden `nacht-voet-*`): zeven voeten van dichtbij in de juiste verhouding, met een maatstreep. Aanwijzen: maatstreep limoen, herkenningszin, gidsen en link naar GLG. Zeldzame fittingen als tekstlink onderaan. Maten komen van `/fittingen/` en `/g9-led/`.
   - **Per plek in huis** (`menu-4-per-plek.jpg`): acht plekken, woonkamer eerst. Foto wisselt mee, eronder de lampen met gids, knop naar de plek op `/per-plek-in-huis/`. Nieuwe foto's `plek-keuken`, `plek-badkamer` en `plek-gang`: gebruik ze ook op die pagina, zodat menu en pagina gelijk zijn.
   - **Eerst doen:** `/per-plek-in-huis/` heeft nog geen woonkamer. Voeg `#woonkamer` toe (hanglamp E27, spots GU10, wandlamp E14), anders komt die knop niet goed uit.
   - Beelden pas laden als het menu opengaat.

Alle links werken en gaan naar bestaande pagina's. Bestaande inhoud van de homepage die hier niet in staat (kort antwoord, alle gidsen, regels en data) niet stil laten vallen: geef in de notitie aan waar die blijft of stel voor wat weg kan.

Alle links naar GLG lopen via het `shop`-filter, met een eigen blok per plek, zodat de kliks per onderdeel te meten zijn.

## Zoeken
Uitgewerkt in `labs/zoeken/` (werkend ontwerp `zoeken.html`, bouwopdracht in de README daar). Eigen taak, na deze testversie. In de testversie alvast: het zoekveld in de opening en "Zoeken" in het menu als gewoon formulier naar `/vervangen/`, zodat niets dood is.

## Beweging, alleen deze drie
1. Bij scrollen in de opening schuift de scheiding van gloeilamp naar LED en gaat hij aan.
2. Een lamp aanwijzen of focussen toont zijn LED (`led-*`).
3. De TL-stappen, zie punt 4.

Twee scrollmomenten op deze pagina is een wens van Guus (23 december 2026). `scrolly_max_per_pagina` blijft 1 voor alle andere pagina's.

Zonder JavaScript en bij `prefers-reduced-motion` staat alles stil en is alles leesbaar en bruikbaar. De pagina vangt de scroll nergens af: scrollen blijft gewoon scrollen, ook met toetsenbord.

## Beeldregels van Guus
- LED-spots altijd de glazen variant, nooit wit.
- `packshot-*` is alleen voorbeeld: de site haalt foto, prijs en voorraad uit `kaarten.js`.
- De lampen zijn AI-sfeerbeeld naar Lighto-producten. In productkaarten alleen echte packshots.
- Een filamentlamp hangt in een echt armatuur (rookglas, rotan), boven een eettafel, niet als kale bol aan een snoer. Voorbeeld voor woonkamers en lampen: meerdanlicht.nl.
- Geen limoen achtergrond, geen harde zon met slagschaduw.

## Klaar als
- `npm run build`, `npm run check` en de designgate op alle pagina's geen nieuwe FOUT geven (menu en footer raken elke pagina).
- Menu, wijzer en zoekveld werken met muis, vinger en toetsenbord op 390, 768 en 1440 px.
- De Vercel-preview van de branch is `READY` en zelf doorgeklikt. De testversie is niet indexeerbaar.
- De previewlink staat in de taak en in een rij in `beslissingen` ("Nieuwe homepage live zetten?"). De taak blijft op `Bezig`, niet op `Klaar voor review`, zodat review hem niet merget.
