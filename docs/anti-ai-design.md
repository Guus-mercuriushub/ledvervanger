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

### 2026-12-15, thema: scrollyselling met alleen CSS (prototype labs/tl-scrolly)
- **Bron: Chrome for Developers, Scrollytelling guide** (https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/scrollytelling). Benoemde `view-timeline`, `animation-timeline` en `animation-range`; effect in `@media (prefers-reduced-motion)` uitzetten; ondersteuning toetsen met `@supports`; alleen `transform` en `opacity` animeren. Overgenomen: alles, plus een volledig leesbare basis zonder animatie.
- **Bron: Chrome for Developers, scroll-driven animations performance case study** (https://developer.chrome.com/blog/scroll-animation-performance-case-study). Met een zware JavaScript-lus bleef de CSS-versie vloeiend en de JS-versie niet. Geen getallen in de bron; wij beweren dus geen winst in milliseconden.
- **Techniek:** `@property` met `<integer>` plus `counter()` laat het getal meetellen (36 naar 18 W) zonder JavaScript. De echte waarde staat in een verborgen tekst voor schermlezers, de teller is `aria-hidden`. `animation-range: contain 0% contain 100%` loopt precies over de vastgezette fase.
- **Doen:** de scroll verandert het getal en de buis, en alleen dat. Tekening op schaal met uitsnede en maatlijn. Onder 768 px en bij reduced motion staat alles onder elkaar met beide buizen zichtbaar.
- **Laten:** gloed om de aangaande buis (geen gradients), een teller die iets anders telt dan de tekst zegt.

### 2026-12-19, thema: kleurtemperatuurkiezer (prototype labs/kleurtemperatuur)
- **Bron: Coolblue, kelvin uitgelegd** (https://www.coolblue.nl/en/advice/everything-on-kelvin.html). Schaal 2700 K (extra warm) tot 6500 K (koel), met woorden naast de getallen. Overgenomen: getal en woord samen. Niet overgenomen: een eigen indeling tussen de standen; de bron geeft alleen de uitersten.
- **Bron: MDN, ARIA slider role** (https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/slider_role). Gebruik een native invoer in plaats van een eigen slider. Overgenomen: native radio-invoer, `output` met `aria-live`. Zonder JavaScript staan alle vier de standen onder elkaar.
- **Bron: US DOE, kleurafstembare LED** (https://www.energy.gov/eere/ssl/understanding-led-color-tunable-products). Kleurtemperatuur en helderheid zijn aparte eigenschappen. Overgenomen: alleen kleurtemperatuur in dit prototype, geen helderheid vermengd.
- **Doen:** vlak naast wit papier als vergelijking (geen verloop, geen gloed); één groot getal als uitkomst.
- **Laten:** een slider met vrije waarde bij 4 vaste lampstanden; schermkleur als bewijs presenteren (de kleuren zijn indicatief en dat staat erbij).

### 2026-12-22, thema: kort oordeel bij het antwoord (prototype labs/oordeel)
- **Bron: NHS design system, Do and Don't lists** (https://service-manual.nhs.uk/design-system/components/do-and-dont-lists). De lijsten staan onder elkaar, ook op desktop: gebruikers lezen omlaag, niet opzij. De kop en elk punt vormen samen één zin. Schermlezers hebben de ontkenning bij elk punt nodig. Overgenomen: alle drie; "Sla over als" staat verborgen voor elk punt. Niet overgenomen: groene vinkjes en rode kruisen.
- **Bron: NN/g, Inverted Pyramid** (https://www.nngroup.com/articles/inverted-pyramid/). Het belangrijkste eerst; wie eerder stopt heeft de kern. Overgenomen: het oordeel staat in de kaart met het antwoord, niet onderaan de gids.
- **Getest in de echte pagina's op 320 tot 1440 px:** een langere antwoordkaart rekt de foto ernaast mee, tot ruim 1.000 px hoog tussen 900 en 1160 px. Test een blok dus ook in de gebouwde pagina, niet alleen in het lab.
- **Doen:** wie afvalt krijgt een link naar de gids die wel past.
- **Laten:** twee gelijke kaarten naast elkaar met groen en rood, vinkjes en kruisjes; voordelen en nadelen die de lezer niet aan zijn eigen lamp kan zien.

### 2026-12-26, thema: maatmeter voor lampvoeten (prototype labs/meetblad)
- **Bron: Baymard, In Scale-productbeelden** (https://baymard.com/blog/in-scale-product-images, 2017). 42% van de gebruikers probeert de maat van een product uit het beeld af te lezen; een voorwerp van bekende grootte ernaast helpt. Overgenomen: een munt van € 1 als maatstaf. Kost geen beeld, wel één handeling van de lezer.
- **Bron: MDN, CSS length** (https://developer.mozilla.org/en-US/docs/Web/CSS/length). `mm` op een scherm is niet altijd een echte millimeter, op papier wel. Overgenomen: alle maten hangen aan één variabele `--mm`, die de lezer zelf instelt; in `@media print` is hij `1mm`.
- **Bron: Coolblue, fitting kiezen** (https://coolblue.nl/en/advice/choosing-fitting.html). Drie foto's en alleen de maten van E27 en E14, geen tekening of hulpmiddel. Daar ligt dus ruimte. Elektramat is maar deels gelezen en telt niet mee.
- **Doen:** een tekening die je kunt gebruiken als gereedschap; zeggen welk deel op maat is en welk deel schematisch; een slider mag hier, want de schaal van een scherm is geen vaste reeks.
- **Laten:** "ware grootte" beloven zonder instelling, en die belofte laten staan nadat iemand zoomt.
