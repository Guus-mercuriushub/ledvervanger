# ledvervanger.nl, huisstijl (v3, december 2026)

Vervangt de blauwe v2-stijl (lichtblauw en petrol, ringlogo) volledig. Bron van waarheid voor kleuren en fonts: de `:root`-tokens bovenaan `src/css/site.css`.

## Idee
Nacht, wit en limoen. De nacht waarin je het licht aanknipt, wit papier voor het lezen en een limoen vonk op het moment dat de LED aangaat. Twee tegenpolen (nacht en wit) en één accent (limoen). Geen schaduwen, geen gradients, geen glans. De vervangwijzer is het middelpunt van de site.

## Kleur
| Token | Waarde | Gebruik |
|---|---|---|
| `--p-bg` | `#ffffff` | paginagrond |
| `--p-surface` | `#f1f3f5` | kaarten, wijzer, velden |
| `--p-ink` | `#0f1720` | tekst, koppen, knoppen op wit |
| `--p-muted` | `#4a5562` | labels en bijschriften |
| `--p-inv-bg` | `#0f1720` | nacht: nav, hero, merkband, footer |
| `--p-lime` | `#c8f04d` | accent: knoppen op nacht, bliksem, gemarkeerd woord, balken |
| `--p-lime-deep` | `#3d5a00` | limoen als tekst of lijn op wit (contrast) |

Regels: limoen nooit als tekstkleur op wit (te licht, gebruik `--accent-text`), en niet als groot vlak. Limoen is de actiekleur op wit en op nacht, met nacht als tekst.
Kaarten zijn wit, los van de grond door één schaduw in drie lagen (`--shadow-kaart`). Nooit: GLG-oranje of -blauw, violet, gradients, grijze kaarten.

## Typografie
- Mona Sans (variabel, zelf gehost), gewicht 400 voor koppen, 500 voor kaartkoppen, 400 voor tekst.
- Koppen licht verbreed (`font-stretch: 104%`), strakke tracking (-0.03em, h1 -0.04em), `text-wrap: balance`.
- Geen eyebrows, geen kapitalen met spatiëring, geen cursief woord in een kop.

## Logo
Een abstracte bliksem uit twee schuine, afgeronde parallellogrammen: de bovenste in wit (of nacht op wit), de onderste in limoen, iets naar rechts verschoven. Woordmerk "LEDvervanger.nl" in Mona Sans 600, 108% breed, met ".nl" in limoen (op wit: `#3d5a00`).
- In de site: `src/_includes/logo.njk` (inline SVG, kleurt mee met de grond).
- Losse bestanden in `src/merk/`: `beeldmerk.svg` (op nacht), `beeldmerk-los.svg` (transparant, voor wit), `beeldmerk-512.png`, `logo-donker.svg` en `logo-licht.svg` (met tekst; tekst valt buiten de site terug op Helvetica/Arial, zet hem om naar paden voor drukwerk).
- Favicon: de bliksem op een nachtvierkant (`src/favicon.svg`, `src/apple-touch-icon.png`).

## Vorm en ritme
- Hoeken zacht (`data-radius="soft"`). Knoppen en links zonder pijl; geen bolletjes, pills, eyebrows of gekleurde linkerranden.
- Secties zo hoog als hun inhoud, met overal dezelfde ruimte ertussen (`--sectie`).
- De hero staat alleen op het eerste scherm.
- Ritme: nacht bovenin (nav en hero), witte secties, één nachtband (op de startpagina "Wat het per jaar scheelt"), nacht in de afsluiting.
- Navigatie (menu 4, besluit Guus, 23 december 2026): vier kopjes op nacht. "Lamp vervangen", "Fittingen" en "Per plek in huis" openen elk een paneel over de volle breedte met één rij grote beelden en één limoen knop; "Kennisbank" is een gewone link. Op een telefoon zijn het drie tabbladen met uitklaprijen. "Zoeken" opent het zoekscherm. Met de muis openen menu en zoekscherm al bij aanwijzen: het scherm rolt uit vanaf de plek van de muis naar beneden en opzij (580 ms) (wens Guus, 23 december 2026). Onder het paneel blijft altijd minstens 110 px van de pagina zichtbaar, donker gemaakt. Het sluit vanzelf als de muis eruit gaat, als je ernaast klikt of tikt, als je scrolt en met Escape. Klikken op een kopje zet het vast tegen wegbewegen; met tekst in het zoekveld blijft zoeken ook open. Bij `prefers-reduced-motion` staat het er meteen. Zonder JavaScript zijn het gewone links en is het zoekveld een formulier naar `/vervangen/`. Code: `src/_includes/menu.njk`, `src/css/kop.css`, `src/js/menu.js`.
- Afsluiting: één regel met het zoekveld, daaronder de kolommen met links.
- LED-spots staan altijd in de glazen uitvoering in beeld, nooit in wit (besluit Guus, 23 december 2026).

- **Gids** (besluit Guus, 24 december 2026; `src/_includes/article.njk` en `src/css/gids.css`). Een blok zonder inhoud verdwijnt vanzelf.
  - Kop op nacht: kruimelpad, H1, lead, limoen knop naar de eerste productkaart (alleen als die er is) en onderaan "Bijgewerkt op". Rechts de foto (`heroFoto`, uitsnede via `heroPos`), op telefoon en tablet eronder over de volle breedte.
  - Tekst links (regels tot 40em), rechts vanaf 1024 px één meescrollende kaart: "In dit artikel" zonder nummers of lijnen, daaronder het product van het hoofdstuk (`src/js/kolomkaart.js`, bron `kolomkaart`). Op een kleiner scherm staat "In dit artikel" na het korte antwoord en vervalt het product.
  - Hoofdstukken gescheiden door een dunne lijn. Een foto via de macro `kolomfoto` staat naast de tekst, met de bovenkant gelijk aan de kop. Elke foto één keer per pagina.
  - Tabellen zonder kader: dunne lijnen, eerste kolom vet. Stappen in drie kolommen met een groot cijfer. Productkaarten op een grijs paneel (het paneel is grijs, de kaart blijft wit).
  - Besparing op nacht: `winst` in de front matter, alleen bij een hoofdstuk dat dezelfde wattages in de tekst noemt. Hoogstens één per pagina.
  - Vragen: vraag links, antwoord rechts.
  - Onderaan "Meer over" en "Lees ook" als witte kaarten zonder foto en zonder pijl. "Lees ook" toont niet wat al in "Meer over" staat. Daarna ingeklapt: Begrippen, Bronnen en methode, Gegevens in tabelvorm (altijd als laatste). De tekst staat wel in de HTML.
- Kennisbank, overzicht, per plek en privacy gebruiken dezelfde kop op nacht en dezelfde lijnen, zonder kaart rechts.

## Beeld
- Foto's: ultrarealistisch, warm licht, echte handen en echte armaturen. Geen illustraties of iconen als decor.
- Echte foto's gaan voor. AI-beeld is toegestaan waar een echte foto ontbreekt, binnen het weekbudget in `instellingen`; op AI-sfeerbeelden geen onnodige personen, geen tekst of logo's in beeld, en nooit een AI-beeld als productfoto.
- Productbeelden: de packshots van Gloeilampgoedkoop op wit.
- Elke foto één keer per pagina.

## Beweging
De kit-motionlaag (`src/assets/motion`): kaarten tillen 2px op bij hover, foto's zoomen 1.03 in hun kader. Op de startpagina drie bewegingen, en niet meer (besluit Guus, 23 december 2026):
1. **Opening:** de scheiding in de lamp schuift tijdens het scrollen van gloeilamp naar LED (CSS `animation-timeline: scroll()`; zonder ondersteuning blijft hij half om half).
2. **Lamp aanwijzen:** in "Welke lamp heb je?" en in het menu toont de oude lamp zijn LED.
3. **TL-buis in drie stappen:** de foto blijft staan en wisselt tijdens het scrollen, de stap ernaast wordt actief (`src/css/home.css`, `src/js/home.js`). In een laag venster staan de drie stappen naast of onder elkaar.

Scrollyselling in gekozen secties van andere pagina's: zie `docs/scrollyselling.md`. Alles staat stil bij `prefers-reduced-motion`.

## Tekst
- Nederlands, je-vorm, korte zinnen, feiten met eenheid (W, mm, €).
- Knoppen: werkwoord + object ("Vind je LED", "Bekijk de LED-buis").
- Nooit "onafhankelijk".
- Verboden: "de beste", "revolutionair", "bespaar tot …%", "scherpe prijs", uitroeptekens, verzonnen reviews of metingen.
- Shoplinks: `rel="sponsored noopener"` en UTM via het `shop`-filter.
