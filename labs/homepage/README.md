# Bouwopdracht: nieuwe homepage, testversie

Besluit Guus, 23 december 2026: bouw een testversie die Guus kan rondklikken. **Niet mergen naar `main`** tot Guus de testversie goedkeurt.

## Bronnen
- `index.html` (hele pagina, desktop en mobiel), `menu.html` (1440 px), `menu-mobiel.html` (390 px), `lamp-aanwijzen.html`. Dit is een ontwerp met vaste maten: neem het beeld over, niet de code.
- Schermbeelden: `docs/schetsen/2026-12-23-homepage-definitief/`.
- `img/`: alle nieuwe beelden. Zet ze in `src/img/` in de maten van de `foto`-shortcode.
- Huisstijl blijft `DESIGN.md`: nacht, wit, limoen als accent, Mona Sans, het bestaande logo.

## Wat er komt
1. **Opening** op nacht: H1 "Oude lamp eruit, LED erin", zoekveld, de lamp half oud (`hero-oud`) en half LED (`hero-led`), 40 W en 5 W.
2. **Welke lamp heb je?** Zeven oude lampen (`oud-*`). Een klik opent de bestaande vervangwijzer op de juiste soort en maat, met uitkomst, besparing en productkaart. De wijzer en zijn events blijven werken. Staat een lamp niet in de wijzer (G9), dan gaat de klik naar de gids.
3. **Meet de voet**: E27, GU10, G13, met link naar `/fittingen/`.
4. **Zo vervang je een TL-buis**: drie stappen (`tl-stap-1` tot `-3`), link naar `/tl-buis-vervangen/`. Zeg erbij dat dit geldt voor een T8-armatuur met starter.
5. **Per plek in huis**: garage, badkamer, hal, en de woonkamer met `woonkamer-bewoond`.
6. **Wat het per jaar scheelt**: waarden uit de bestaande data, niet uit de schets overtikken.
7. **Vaak gevraagd**: de bestaande vragen en antwoorden van de homepage, met de verbetering uit taak 110. Schema blijft kloppen.
8. **Footer** en **menu** voor de hele site. Desktop: lamp, gidsen, foto. Mobiel: schermvullende lijst.

Alle links werken en gaan naar bestaande pagina's. Bestaande inhoud van de homepage die hier niet in staat (kort antwoord, alle gidsen, regels en data) niet stil laten vallen: geef in de notitie aan waar die blijft of stel voor wat weg kan.

## Zoeken
Alleen een eenvoudige eerste versie: suggesties uit bestaande gidsen en begrippen, zonder nieuwe afhankelijkheid of dienst. Zoeken dat begrijpt wat iemand bedoelt is een latere opdracht.

## Beweging, alleen deze twee
1. Bij scrollen in de opening schuift de scheiding van gloeilamp naar LED en gaat hij aan.
2. Een lamp aanwijzen of focussen toont zijn LED (`led-*`).

Zonder JavaScript en bij `prefers-reduced-motion` staat alles stil en is alles leesbaar en bruikbaar. De scroll wordt niet vastgehouden.

## Beeldregels van Guus
- LED-spots altijd de glazen variant, nooit wit.
- De lampen zijn AI-sfeerbeeld naar Lighto-producten. In productkaarten alleen echte packshots.
- Geen limoen achtergrond, geen harde zon met slagschaduw.

## Klaar als
- `npm run build`, `npm run check` en de designgate op alle pagina's geen nieuwe FOUT geven (menu en footer raken elke pagina).
- Menu, wijzer en zoekveld werken met muis, vinger en toetsenbord op 390, 768 en 1440 px.
- De Vercel-preview van de branch is `READY` en zelf doorgeklikt. De testversie is niet indexeerbaar.
- De previewlink staat in de taak en in een rij in `beslissingen` ("Nieuwe homepage live zetten?"). De taak blijft op `Bezig`, niet op `Klaar voor review`, zodat review hem niet merget.
