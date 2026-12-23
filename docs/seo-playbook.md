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
