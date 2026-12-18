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
