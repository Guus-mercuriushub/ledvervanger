# Ledvervanger: designsysteem

Status: **Voorstel** (v0.1, 14 december 2026). Nieuw merk, nog niet extern getoetst.

## Merk in één zin
Ledvervanger is een werkplaatsgids: je houdt je oude lamp in de hand en vindt in één minuut de LED die past. Technisch, helder en betrouwbaar; geen webshop.

**Belofte:** Vind in 1 minuut de LED die past in je oude lamp.
**Eigenaar:** een initiatief van Gloeilampgoedkoop (Mercuriushub). Dat staat bovenaan elke pagina. Nooit "onafhankelijk".

## 01 Identiteitsstrategie
Ledvervanger moet voelen als de handleiding die je in de meterkast vindt, maar dan eindelijk duidelijk: grafiet op werkpapier, maten in een datasheetletter, één groene kleur die zegt "dit past". Elke visuele keuze helpt de bezoeker één ding sneller herkennen (welke voet, welke maat, wel of niet ombouwen) en niets probeert te verkopen. Vertrouwen komt uit precisie en eerlijkheid (eigenaar bovenaan, gaten in het assortiment benoemd), niet uit glans.

**Positionering:** Voor huiseigenaren en huurders met een oude lamp in de hand is Ledvervanger de gids die in één minuut zegt welke LED past, omdat hij je lamp herkent aan de voet en eerlijk zegt wanneer ombouwen nodig is.
**Persoonlijkheid:** praktisch, precies, rustig, eerlijk, behulpzaam.
**Wat we niet zijn:** een webshop, een kortingssite, een duurzaamheidsmerk met blaadjes, een installateur.

## 02 Kleurmarketing: waarom deze kleuren
- **De categorie is oranje, geel en blauw.** Gloeilampgoedkoop (oranje #F39322, blauw #1D80F6), bouwmarkten (oranje, geel, rood) en lampmerken (blauw). Een adviessite in die kleuren lijkt meteen een shop of een filiaal van GLG. Ledvervanger kiest daarom bewust buiten dat veld.
- **Groen = past, en groen = zuinig.** In elke check-UI betekent groen "goed", en op het EU-energielabel staat de zuinigste klasse in donkergroen. Dat zijn precies de twee boodschappen van de site. We kiezen een technisch teal-groen (printplaat, meetapparaat) en geen bladgroen, zodat het zakelijk leest en niet als greenwashing.
- **Warm naar koel vertelt de vervanging.** De oude lamp staat in tekeningen in gedempt messing (`filament`, de gloeidraad: warm, heet, verspillend); de LED in mintgroen licht (`glow`). Elke voor-na-weergave gebruikt die overgang, zodat de kleur het verhaal draagt zonder woorden.
- **Grafiet en werkpapier = handleiding.** Geen puur zwart-wit maar de tinten van een technische tekening: rustig, goed leesbaar met een lamp in de andere hand, en volwassen naast de felle shops.
- **Geel alleen voor veiligheid.** Waarschuwingsgeel kent iedereen van stickers op apparaten en in de werkplaats. Het verschijnt alleen bij "stroom eraf"-meldingen, zodat het nooit wegvalt.

| Naam | Token | Hex | Rol |
| --- | --- | --- | --- |
| Grafiet | `ink` | #15181B | tekst, donkere vlakken, beeldmerk |
| Werkpapier | `paper` | #F3F1EB | paginagrond |
| Pasgroen | `signal` | #0B7A62 | primaire knop, "past"-status |
| Pasgroen donker | `signal-ink` | #08594A | links, signaaltekst |
| LED-gloed | `glow` | #49E0B5 | LED-licht, alleen op grafiet |
| Gloeidraad | `filament` | #B8863B | de oude lamp in tekeningen |
| Waarschuwingsgeel | `safety` | #F2CF3B | alleen veiligheidsmeldingen |

Verhouding op een pagina: ca. 70% werkpapier en wit, 20% grafiet, 8% pasgroen, 2% gloed en geel.

## 03 Logorichting en referenties
Beeldmerk + woordmerk, geconstrueerd en geometrisch, ronde hoeken zoals een behuizing. Geen bliksemschichten, gloeilamp-met-blaadje, lichtstralen of "eco"-symbolen.
- **Bosch:** een eenvoudig technisch teken naast een rustige naam, dat vertrouwen als ingenieur uitstraalt.
- **Wise:** de naam zegt wat het doet, één heldere accentkleur, verder zakelijk.
- **Coolblue:** een Nederlandse toon die helpt in plaats van verkoopt (toon, niet beeld).

## Logo
- `src/assets/logo/ledvervanger-logo.svg`: beeldmerk + woordmerk, op `paper` of `surface`.
- `src/assets/logo/ledvervanger-logo-inverse.svg`: op `ink`.
- `src/assets/logo/ledvervanger-mark.svg` en `src/favicon.svg`: alleen het beeldmerk (app-icoon, favicon, social avatar).
- **Beeldmerk:** een lamp met twee pinnen (de voet, waar je een lamp aan herkent) en een LED-balk waar vroeger de gloeidraad zat. De overgang van oud naar LED in één teken.
- **Woordmerk:** Archivo Bold, in kleine letters, als paden (geen font nodig). "led" in `signal` (op licht) of `glow` (op donker), "vervanger" in `ink` of wit.
- Vrije ruimte rondom: minimaal de helft van de hoogte van het beeldmerk. Minimale breedte logo 120 px, beeldmerk 20 px.
- Niet: hercompositie, andere kleuren, schaduw, het woordmerk zonder beeldmerk in de header.

## Kleur
Eén signaalkleur (groen = "past"), verder papier en inkt zoals een technische handleiding. Geen Gloeilampgoedkoop-oranje of -blauw.

```css
:root {
  --ink: #15181B;          /* tekst, donkere vlakken. 15,8:1 op paper */
  --ink-soft: #4F555C;     /* secundaire tekst. 6,7:1 op paper */
  --paper: #F3F1EB;        /* paginagrond, werkplaatspapier */
  --surface: #FFFFFF;      /* kaarten, de tool */
  --line: #D6D1C4;         /* lijnen en rasters, nooit tekst */
  --signal: #0B7A62;       /* primaire knop (witte tekst 5,3:1), "past"-status */
  --signal-ink: #08594A;   /* links en signaaltekst. 7,3:1 op paper */
  --signal-tint: #DDF1EA;  /* achtergrond van een resultaat dat past */
  --glow: #49E0B5;         /* LED-licht: alleen op ink (10,7:1), logo, accenten */
  --filament: #B8863B;     /* de oude lamp in tekeningen. Nooit tekst (2,9:1) */
  --safety: #F2CF3B;       /* veiligheidsmelding, met ink-tekst (11,7:1) */
  --on-signal: #FFFFFF;

  --font-sans: "Archivo", system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, monospace;

  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px;
  --space-5: 24px; --space-6: 32px; --space-7: 48px; --space-8: 72px; --space-9: 112px;
  --radius-sm: 4px; --radius-md: 8px; --radius-lg: 14px;
  --container: 1200px; --measure: 66ch;
}
```

## Typografie
- **Archivo** (400, 500, 700): koppen en tekst. Zakelijk, licht technisch, goed leesbaar op mobiel. Zelf gehost (geen Google-verzoek).
- **IBM Plex Mono** (400, 500): alleen voor maten en codes: `T8`, `120 cm`, `GU5.3`, `36 W → 18 W`. Mono is hier het materiaal (de datasheet), niet de stijl van labels.
- Schaal: display 56/60, h1 44/48, h2 32/38, h3 22/28, body 17/27, klein 15/22. Mobiel: display 38/42, h1 34/38, h2 26/32.
- Koppen in één gewicht (700) en één kleur. Labels in de tekstletter, een stap kleiner, gewone hoofdletters. Geen spatiëring in kapitalen.

## Beeld
- **Eigen bewijs:** foto's van de oude en de nieuwe lamp naast elkaar, lux-meting voor en na, korte video's. Tot ze er zijn: een gemarkeerde lege plek ("Meting volgt"), nooit stockbeeld of verzonnen waarden.
- **Fittingtekeningen:** schematische lijntekeningen in `ink`, 2 px lijn, de oude lamp met `filament`, LED met `glow`/`signal`. Altijd met de code in mono eronder.
- Geen mensen op sfeerbeelden, geen AI-sfeerbeelden.

## Tone of voice
Praktisch, kort, je-vorm, geen verkooppraat. Eerst het antwoord, dan de uitleg.
- Wel: "Past. Starter eruit, LED-starter erin, buis erin." / "Je bespaart ca. € 21 per jaar."
- Niet: "Ontdek de beste LED-oplossingen!" / "Bespaar tot 90%!"
- Veiligheid altijd zichtbaar: "Stroom eraf." en "Twijfel je? Laat een installateur het doen."
- Getallen alleen uit een bron (productdata Gloeilampgoedkoop, eigen meting) of uit een berekening waarvan de aanname zichtbaar is.

## Componenten
| Component | Gebruik |
| --- | --- |
| Eigenaarsbalk | Bovenaan elke pagina: "Een initiatief van Gloeilampgoedkoop". `ink` op `paper`, klein. |
| Vervangwijzer | De tool. Stap 1 lampkaarten, stap 2 specificaties, resultaat als datasheet oud → nieuw. |
| Productkaart | Passende vervanger met specs in mono en knop "Bekijk bij Gloeilampgoedkoop" (`rel="sponsored"`, UTM). |
| Fittingtegel | Tekening + code + naam, link naar uitleg. |
| Veiligheidsmelding | `safety`-vlak, ink-tekst. Altijd bij zelf-doen-stappen. |
| Stappenlijst | Genummerd, één handeling per stap. |
| Vergelijkblok | LED en halogeen naast elkaar: licht, warmte, dimmen, kosten per jaar. |
| Setblok | Per plek in huis: aantal invullen → totaal en besparing. |
| Bewijsplek | Foto/meting/video, of een gestreepte lege plek met wat er komt. |

## Affiliate en juridisch
- Alle shoplinks: `rel="sponsored noopener"`, UTM `utm_source=ledvervanger&utm_medium=referral&utm_campaign=<pagina>&utm_content=<blok>`.
- Geen links naar andere eigen blogsites (goedkoopsteslimmelampen.nl e.d.).
- Geen reviews, scores of testresultaten zonder echte meting.

## Ontwerpprincipes
- **Herkennen eerst.** Elke pagina begint bij wat de bezoeker in de hand heeft: een voet, een maat, een wattage. Tekening en code staan vóór de uitleg.
- **Datasheet, geen folder.** Maten en codes in mono, in tabellen en kaarten met lijnen. Geen sfeerfoto als vulling, geen gradients.
- **Eerlijk is zichtbaar.** Eigenaar bovenaan, aannames naast elke berekening, lege bewijsplekken gemarkeerd, gaten in het assortiment benoemd.
- **Eén hand vrij.** Mobiel eerst: grote tikvlakken (min. 48 px), korte stappen, de knop altijd binnen bereik.

## Woorden die we nooit gebruiken
"onafhankelijk", "de beste", "revolutionair", "bespaar tot …%", "duurzaam" als los argument, "scherpe prijs", uitroeptekens.

## Uitingen
- **Website:** zie componenten hieronder. Header op werkpapier, footer in grafiet.
- **Social:** beeldmerk als avatar op grafiet. Posts als datasheetkaart: oude lamp (gloeidraad) → LED (gloed), code in mono, besparing in euro's.
- **Video:** bovenaanzicht op werkpapier, handen en lamp, geen gezichten. Ondertitels in Archivo, codes in mono.
