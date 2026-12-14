# ledvervanger.nl, huisstijl (v2, december 2026)

Vervangt de eerdere teal/Archivo-stijl volledig. Bron van waarheid voor kleuren en fonts: de `:root`-tokens bovenaan `src/css/site.css`.

## Idee
Een rustige werkplaatsgids in het blauwe uur: koel licht blauw als grond, warm lamplicht in de foto's, één diep petrol als actiekleur. Geen schaduwen, geen gradients, geen glans. De vervangwijzer is het middelpunt van de site.

## Kleur
| Token | Waarde | Gebruik |
|---|---|---|
| `--p-bg` | `#c3d7e5` | paginagrond |
| `--p-surface` | `#d0e0eb` | kaarten, wijzer, velden |
| `--p-ink` | `#141414` | tekst, koppen |
| `--p-muted` | `#4a5068` | labels en bijschriften (niet voor lopende tekst) |
| `--p-accent` / `--p-action` | `#0f5257` | knoppen, accenten, merkband |
| `--p-paper` | `#ffffff` | alleen achter de packshots van de winkel |

Nooit: GLG-oranje of -blauw, violet, gradients, schaduwen onder kaarten.

## Typografie
- Mona Sans (variabel, zelf gehost), gewicht 400 voor koppen, 500 voor kaartkoppen, 400 voor tekst.
- Koppen licht verbreed (`font-stretch: 104%`), strakke tracking (-0.03em, h1 -0.04em), `text-wrap: balance`.
- Geen eyebrows, geen kapitalen met spatiëring, geen cursief woord in een kop.

## Logo
Een ring met een gevulde stip: een inbouwspot van onderaf gezien. Ring in tekstkleur, stip in petrol, woordmerk "ledvervanger" in Mona Sans 500, 112% breed. Favicon: petrol vierkant met lichtblauwe ring en witte stip (`src/favicon.svg`).

## Vorm en ritme
- Hoeken zacht (`data-radius="soft"`), knoppen met pijl (`data-buttons="arrow"`).
- Eén sectie per scherm; de hero staat alleen op het eerste scherm.
- Ritme: lichtblauwe grond, één petrol merkband (de besparingszin), foto's als contrast.
- Navigatie: kaartenmenu onder "Vervangen". Afsluiting: foto-slot met kolommen eronder.

## Beeld
- Alleen foto's: ultrarealistisch, warm licht, echte handen en echte armaturen. Geen illustraties of iconen als decor.
- Productbeelden: de packshots van Gloeilampgoedkoop op wit, credit in de footer.
- Elke foto één keer per pagina.

## Beweging
De kit-motionlaag (`src/assets/motion`): hero komt één keer binnen, kaarten tillen 2px op bij hover, foto's zoomen 1.03 in hun kader. Twee scroll-momenten op de startpagina: `pinned-chapters` (stappen) en `word-highlight` (besparingszin). Alles staat stil bij `prefers-reduced-motion`.

## Tekst
- Nederlands, je-vorm, korte zinnen, feiten met eenheid (W, mm, €).
- Knoppen: werkwoord + object ("Vind je LED", "Bekijk de LED-buis").
- Altijd "Een initiatief van Gloeilampgoedkoop"; nooit "onafhankelijk".
- Verboden: "de beste", "revolutionair", "bespaar tot …%", "scherpe prijs", uitroeptekens, verzonnen reviews of metingen.
- Shoplinks: `rel="sponsored noopener"` en UTM via het `shop`-filter.
