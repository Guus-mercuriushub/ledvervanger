# SEO-playbook ledvervanger.nl

Wordt gevuld door de SEO-strateeg van het agentteam (zie AGENTS.md en de backlogrij "Onderzoek: wat is er nodig voor de top 3 in Google").

| Punt | Bron | Status op ledvervanger.nl | Actie |
| --- | --- | --- | --- |

## Deelonderwerp 1: anatomie van de top 5 per paginatype (SEO-lab, 18-12-2026)

Bron: Ahrefs SERP-overview, markt NL, 18-12-2026, top 5 voor drie hoofdkeywords. Gemeten is de vorm van de SERP (paginatype, features). Lengte, kopstructuur en schema van de resultaatpagina's zijn nog niet gescrapet: vervolgstap volgende vrijdag.

| Paginatype / keyword | Wat de SERP laat zien | Wij |
| --- | --- | --- |
| Keuzegids, `gu10 led` (2.700) | Pos. 1, 3 en 5 zijn winkelcategoriepagina's (Lampdirect, 123ledspots, Praxis; paginatype Listing/Collection). Shoppingblok op 4. "Mensen vragen ook": beste GU10, maten, verschil met GU5.3, wat betekent GU10. Geen gids in de top 5. | Gids tegenover categoriepagina's: zoekintentie is deels commercieel. |
| Uitleg, `gloeilamp` (3.400) | Pos. 1 Wikipedia (Article/Wiki), 3 webshop (Gloeilampgoedkoop), 4 nieuwsartikel. "Mensen vragen ook": kun je nog kopen, waarom verboden, LED of gloeilamp, hoe noem je hem. Shoppingblok. | Vragen staan als faq-kandidaten. |
| Hoe-artikel, `tl buis vervangen` (600) | AI Overview op 1 met 5 bronnen (Elektroshop, Lumeco, Praxis, Lampdirect, 123led, Prinos). Video's (YouTube) op 2. Organisch 4 en 5: Elektroshop (Article/How_to) en Praxis klustip. | Hoe-artikel met stappen past bij de SERP. |

| Punt | Bron | Status op ledvervanger.nl | Actie |
| --- | --- | --- | --- |
| Elk paginatype volgt het type dat de SERP toont | Ahrefs SERP-overview NL | Deels: keuzegids `gu10 led` concurreert met categoriepagina's | Antwoordblok en tabel bovenaan, doorlink naar de GLG-categorie hoger in de pagina |
| "Mensen vragen ook" als eigen vragen met direct antwoord (40 tot 60 woorden) | Ahrefs SERP-overview NL | Deels: 21 van de pagina's hebben `faq`, vragen zijn niet getoetst aan de SERP | Per hoofdkeyword de vragen uit de SERP naast de `faq` leggen |
| `tl buis vervangen`: AI Overview citeert 6 bronnen, ledvervanger.nl niet in de top 5 | Ahrefs SERP-overview NL | Niet | Stappen genummerd en kort houden; GEO-check woensdag volgt |
| Video in de SERP bij hoe-artikelen | Ahrefs SERP-overview NL | Niet (geen video) | Alleen overwegen met echt beeld; geen AI-video. Naar Creatie als idee |
| Structured data | `src/_includes/base.njk` (filter `jsonld`: faq, steps, crumbs) | Voldoet voor FAQ, HowTo en breadcrumbs; zeven pagina's hebben `steps` | Vervolg: wat Google hiermee nu doet (deelonderwerp 4) |
| Lengte, koppen, tabellen en media van top 5 | niet gemeten | Onbekend | Scrape top 3 per type volgende vrijdag (OpenSEO `scrape_page`) |

## GEO-check en Google-nieuws (SEO-lab, 23-12-2026)

Bronnen: OpenSEO `get_serp_results` (live, Nederland, `nl`, desktop) voor de hoofdkeywords van 27 live A- en B-pagina's; Ahrefs SERP-overview NL (stand 19-12) voor de geciteerde bronnen; Search Console, bereik `generativeAi`, 23-11 t/m 20-12.

**AI Overviews.** 7 van de 27 hoofdkeywords geven een AI Overview: `tl buis vervangen`, `halogeen`, `halogeen vervangen door led`, `g9 lamp`, `voorschakelapparaat`, `pl lamp vervangen door led` en `t8 tl buis`. Het zijn vooral uitleg- en hoe-vragen. Op `starter tl lamp` stond er eerder een, nu niet. Op geen van de 27 staan we in de top 10.

**Wie wordt geciteerd.** `tl buis vervangen`: Elektroshop, Praxis, Prinos, Conrad, Lampdirect, wikiHow, Reddit, YouTube. `halogeen`: Wikipedia, Verlichting.nl, Lampdirect, Encyclo, Cultureel Erfgoed, Gloeilampgoedkoop, Paulmann, Praxis. Wij niet. Voor de andere vijf zijn de bronnen niet gemeten: Ahrefs heeft daar geen AI Overview in zijn laatste meting.

**Eigen AI-vertoningen.** 24 vertoningen en 1 klik: `/led-starter/` 20 (1 klik), `/pl-lamp-vervangen-door-led/` 2, `/t8-of-t5/` 1, `/tl-buis-vervangen/` 1. We worden dus al getoond op langere vragen, ook zonder top 10 op het hoofdkeyword. Te weinig voor conclusies.

| Punt | Bron | Status op ledvervanger.nl | Actie |
| --- | --- | --- | --- |
| Core update december 2026: uitgebracht 2 december, klaar 18 december, alle talen | [Search Status Dashboard](https://status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X) | Site is te jong voor een voor-en-na-vergelijking | Geen herstelactie |
| Core update januari 2027 aangekondigd op 16 december: beoordeling van content, ook actualiteit, vooral bij langere vragen | [Search Status Dashboard](https://status.search.google.com/incidents/fU879N8NogSGvAqh2dqp) | Uitrol nog niet begonnen | Positiesprongen tijdens de uitrol niet aan eigen wijzigingen toeschrijven (backlog) |
| Spamupdate december 2026: 8 tot 9 december | [Search Status Dashboard](https://status.search.google.com/incidents/heo3hA3QQ3rnMjqxFW5z) | Niets gevonden dat ons raakt | Geen |
| AI-antwoorden gebruiken de gewone ranking; een pagina moet geïndexeerd zijn en een snippet mogen tonen | [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) | Deels: 28 van 46 URL's geïndexeerd | Indexatie en positie gaan voor losse GEO-trucs |
| `llms.txt`, aparte markup, opknippen in stukjes of herschrijven voor AI is voor Google Zoeken niet nodig | [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) | `llms.txt` en de kennisgraaf bestaan al, bedoeld voor andere agents | Laten staan, geen extra werk in steken voor Google |
| Eigen inzicht en ervaring in plaats van algemene kennis, met goede beelden | [Search Central, december 2026](https://developers.google.com/search/blog/2026/12/the-ai-search-conversation) | Deels: rekenvoorbeelden en GLG-aanbod wel, eigen foto's nog weinig | Echte foto's blijven voorgaan (team Creatie) |

## Deelonderwerp 2: antwoordblok, featured snippet en "Mensen vragen ook" (SEO-lab, 25-12-2026)

Bronnen: OpenSEO `get_serp_results` (live, Nederland, `nl`, desktop, eerste pagina) voor de hoofdkeywords van alle 35 live A- en B-pagina's; onze eigen front matter (`kort`, `faq`) en H2's; vier concurrentpagina's op opbouw bekeken. Praxis, Prinos, Budgetlight, Verlichting.nl en Bedrijfsverlichting laten zich niet automatisch lezen (403) en zijn dus niet gemeten.

**Wat er op de eerste pagina staat (35 keywords).** "Mensen vragen ook" op 32, een blok met producten op 29, afbeeldingen op 27, video op 4, AI Overview op 3 (`halogeen`, `tl buis vervangen`, `e14 led lamp`). Een klassieke featured snippet zagen we op geen enkel keyword. Op 23 december gaf dezelfde meting 7 AI Overviews op 27 keywords: dat blok komt en gaat, dus een meting op een dag zegt weinig.

**Waar wij staan.** Voor het eerst een hoofdkeyword in de top 10: `/voorschakelapparaat/` op positie 8. Op de andere 34 niet.

**Onze antwoorden.** 134 vragen op de 35 pagina's: 99 antwoorden van 40 tot 60 woorden, 35 korter, geen langer. Het korte antwoord bovenaan telt per pagina 33 tot 66 woorden, verdeeld over 2 of 3 punten.

**Wat de concurrenten doen.** Gunneman staat in de top 5 op `ip waarde` met ongeveer 300 woorden: definitie in de eerste alinea, daarna een tabel. INTOLED (`ip44 betekenis`) geeft elke deelvraag een eigen kop en sluit af met vragen. TLight (`pl lamp vervangen door led`) heeft een tabel per type en ongeveer 1.400 woorden. Rietveld Licht (`lamp aansluiten`) werkt met genummerde stappen en vragen onderaan. Lengte alleen verklaart de volgorde dus niet.

| Punt | Bron | Status op ledvervanger.nl | Actie |
| --- | --- | --- | --- |
| Een featured snippet kun je niet aanvragen of markeren; Google kiest zelf en noemt geen minimale lengte | [Search Central: featured snippets](https://developers.google.com/search/docs/appearance/featured-snippets) | Voldoet: direct antwoord onder de kop | Geen apart werk voor snippets. De 40 tot 60 woorden zijn onze eigen schrijfregel, geen eis van Google |
| "Mensen vragen ook" staat op bijna elk keyword | Meting 25-12 | Deels: zie de lijst hieronder | Ontbrekende vragen toevoegen (backlog) |
| Direct antwoord van 40 tot 60 woorden | `AGENTS.md`, regel 5 | Deels: 35 van 134 te kort, vooral op de oudste gidsen | Aanvullen met een reden of voorbeeld, niet met opvulling (backlog) en laten tellen door `npm run check` (backlog) |
| Uitklapbare FAQ in de zoekresultaten bestaat niet meer sinds 7 mei 2026 | [Search Central: updates](https://developers.google.com/search/updates) | `FAQPage` staat op elke pagina met `faq` | Laten staan, geen extra werk. Vragen schrijven we voor de lezer, niet voor de markup |
| Pagina net in de top 10 verder helpen | Meting 25-12 | `/voorschakelapparaat/` op 8 | Een vraag toevoegen en twee korte antwoorden aanvullen (backlog) |
| Merkvragen als "Is Philips Hue zijn geld waard?" | Meting 25-12 | Niet beantwoord | Overslaan: een oordeel zonder eigen test of bron past niet bij regel 4 |

**Vragen uit de SERP die bij ons geen eigen kop hebben.** "Tekst" betekent dat het antwoord al in de lopende tekst staat en alleen een kop nodig heeft. "Bron" betekent dat er eerst een bron nodig is.

| Pagina | Vraag | Wat er nodig is |
| --- | --- | --- |
| `/gloeilamp/` | Waarom is de gloeilamp verboden? | Bron: RVO staat al bij de bronnen, de reden nog niet |
| `/halogeen-lampjes/` | Wat is het nadeel van halogeenlampen? | Bron |
| `/gu10-led-kiezen/` | Welke maten GU10 zijn er? Hoe lang gaat een GU10 LED mee? | GLG-data voor maat en branduren |
| `/g4-led/` | Is G4 hetzelfde als G9? Is G4 hetzelfde als GU4? | G9: tekst. GU4: bron |
| `/gu5-3-led/` | Wat is het verschil tussen GU4 en GU5.3? | Bron, begrip GU4 bestaat al |
| `/led-trafo/` | Hoeveel LED-lampen op 1 trafo? | Tekst |
| `/led-tl-buis-kiezen/` | Heeft een LED TL-buis een starter nodig? | Tekst |
| `/led-tl-armatuur-of-buis/` | Kan er een LED TL in een bestaand armatuur? | Tekst |
| `/tl-buis-vervangen/` | Kan ik een TL-buis vervangen door een LED-buis zonder starter? | Tekst |
| `/gloeilamp-vervangen-door-led/` | Hoeveel watt LED is gelijk aan een gloeilamp van 100 W? | Deels tekst (lumen), watt uit GLG-data |
| `/tl-buis-weggooien/` | Is een TL-buis chemisch afval? | Bron: Afvalscheidingswijzer of Rijksoverheid |
| `/voorschakelapparaat/` | Hoe vervang ik het voorschakelapparaat van mijn TL-buis? | Bron, en verwijzen naar een installateur |

Eerste kandidaten zijn de rijen met "tekst": geen nieuw feit, dus een kleine wijziging. Let op dubbele vragen: het verschil tussen E14 en E27 staat al op `/fittingen/`, dat tussen GU10 en GU5.3 op `/gu10-fitting/`.
