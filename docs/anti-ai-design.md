# Anti-AI-ontwerp: wat we doen en laten

Dit bestand is van het design-lab en groeit mee. Begin: wat al in `DESIGN.md` en de designgate (`scripts/design-gate.mjs`) staat.

## Wat een site generiek laat lijken (laten)
- Gradients, gloed, glassmorphism en zachte paarse accenten.
- Rijen kaarten van gelijke grootte met een icoon boven een kop en twee regels tekst.
- Eyebrows boven koppen, kapitalen met spatiëring, pills, bolletjes en gekleurde linkerranden.
- Cursief woord in een kop, pijlen in knoppen, emoji in tekst.
- Stockfoto's en illustraties als decor.
- Elke sectie even hoog en even breed, alles gecentreerd.

## Wat een site herkenbaar ontworpen laat lijken (doen)
- Typografie met karakter: Mona Sans breed in koppen, strakke tracking, grote schaalverschillen.
- Ritme: nacht, wit en één limoen vonk; secties zo hoog als hun inhoud.
- Echt beeld, warm licht, echte handen en armaturen.
- De vervangwijzer als middelpunt: de interactie is het ontwerp.
- Beweging met een doel: iets verandert omdat de lezer iets doet.
- Microcopy met een stem: feiten met eenheid, werkwoord plus object.

## Door de gate getoetst
Zie `scripts/design-gate.mjs`: verloop, eyebrows, kapitalen met spatiëring, linkerranden, cursief in koppen, pijlen in knoppen, emoji, uitroeptekens, verboden woorden, violet, contrast, lettertype, tikdoelen, overflow, afmetingen van afbeeldingen. Een nieuwe controle voeg je toe via review; versoepelen is een beslissing voor Guus. Bekende afwijkingen staan in `scripts/design-gate.baseline.json`.

## Onderzoeksnotities
Het lab voegt hieronder per run toe: datum, thema, bron, wat we overnemen en wat niet.

### 2026-12-15, thema: interactieve onderdelen voor lampen (TL-maatmeter)
- **Bron: Smashing Magazine, Designing The Perfect Slider** (https://smashingmagazine.com/2017/07/designing-perfect-slider). Sliders zijn voor vage invoer; bij een handvol vaste opties zijn keuzeknoppen beter. Overgenomen: presets in plaats van een slider voor de 5 tot 7 vaste buislengtes, waarde groot en boven de bediening, tikdoel 48 px. Niet overgenomen: slider met vrije invoer, want een maat tussen twee lengtes bestaat niet in het aanbod.
- **Bron: Wikipedia, Fluorescent-lamp formats** (https://en.wikipedia.org/wiki/T8_Lamp). Het T-nummer is de dikte in achtste inch. Gebruikt voor de uitleg bij T5 en T8. Let op: de bron noemt T8 25 mm, onze pagina's 26 mm; review toetst dit voor de maat in de tekst.
- **Bron: InfoQ, Firefox 159 scroll animations** (https://infoq.com/news/2026/12/firefox-159-scroll-animations, 4 december 2026). `animation-timeline` met `scroll()` en `view()` is sinds 27 oktober 2026 Baseline in alle grote browsers. Voor scrollyselling kan de kit dus op CSS alleen, zonder bibliotheek. Nog niet gebouwd; voorstel in backlog.
- **Doen:** de uitkomst is het ontwerp: één groot getal links, de details als rijen rechts, de buis op schaal als enige beeld. Geen kaartenrij, geen icoon.
- **Laten:** een slider voor vaste maten; een tekening die niet op schaal is.
