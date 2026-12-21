# Het team van ledvervanger.nl

Tien teams, elk een eigen scheduled task, en een teamleider waar Guus mee praat. Regels voor iedereen: `AGENTS.md`. Per team staat de volledige opdracht en de uitgebreide omschrijving van elke rol in het bestand van het team.

| Bestand | Team | Rollen (naam, rol) |
| --- | --- | --- |
| `directie-data.md` | Directie en Data | Maarten (Guus), Pieter, Otto, Femke, Gijs, Dewi, Tim, Cas |
| `seo-lab.md` | SEO-lab | Hester, Kees, Sanne, Thijs, Olivia |
| `product.md` | Product en Affiliate | Ruben, Rosa, Evert, Teun (mens), Arjen, Lars, Fenna |
| `design-lab.md` | Design-lab | Uma, Finn, Cas |
| `creatie.md` | Creatie | Cato, Vince (mens), Puck, Emma, Sophie (later) |
| `content.md` | Content en Redactie | Hanna, Merel, Chris, Sem, Anouk, Carlijn, Lotte |
| `development.md` | Development | Daan, Bente, Pim, Sven, Finn |
| `interne-links.md` | Interne links | Linde |
| `review.md` | Review en Compliance | Floor, Quinten, Lex |
| `ontwikkel.md` | Ontwikkeling van het team | Ada, Hugo |
| `teamleider.md` | Teamleider (aanspreekpunt van Guus in de chat) | Teamleider |

Bas en Amira (partnermanagement) vervallen zolang Gloeilampgoedkoop de enige partner is.

## Dagritme

```
19:41  Directie en Data   meten, evalueren, taken, beslissingen
20:23  SEO-lab            ma wo vr zo
21:07  Product            dossiers voor content
21:49  Design-lab         di za
22:31  Creatie            ma do
23:23  Content            schrijft op een branch
00:47  Development        bouwt op een branch
02:09  Interne links      linkrapport, kennisbank, links op een branch
03:17  Review             controleert, merget, deploy, rapport aan Guus
zo 22:07  Ontwikkeling    terugblik en verbeteringen
```

## Capaciteit

Standaard in `instellingen`; Guus past ze aan.

| Per | Nieuwe pagina's | Wijzigingen aan bestaande pagina's | Innovaties |
| --- | --- | --- | --- |
| Nacht | 2 | 5 | 0 |
| Week (6 nachten plus donderdag) | 12 | maximaal 35 | 1 (donderdag) |

Staan er nu 16 pagina's live en zijn er 57 URL's in de keywordmap, dan zijn de resterende pagina's van de huidige map in ongeveer 4 weken af. De keywordmap groeit zelf, dus het werk raakt niet op: het SEO-lab voegt maximaal 25 voorstellen per week toe.

## Tokens (ruwe schatting, niet gemeten)

Vanuit een sessie is het verbruik niet te meten; dit zijn schattingen op basis van vergelijkbare agentruns. Controleer ze na de eerste week in het gebruiksoverzicht van Claude en laat ons ze bijstellen.

| Team | Runs per week | Tokens per run | Per week |
| --- | --- | --- | --- |
| Directie en Data | 7 | 0,2 tot 0,5 miljoen | 1,5 tot 3,5 miljoen |
| SEO-lab | 4 | 0,6 tot 1,5 miljoen | 2,5 tot 6 miljoen |
| Product en Affiliate | 7 | 0,2 tot 0,6 miljoen | 1,5 tot 4 miljoen |
| Design-lab | 2 | 0,5 tot 1,2 miljoen | 1 tot 2,5 miljoen |
| Creatie | 2 | 0,2 tot 0,5 miljoen | 0,4 tot 1 miljoen |
| Content | 7 | 0,4 tot 1,5 miljoen (twee pagina's) | 3 tot 10 miljoen |
| Development | 7 | 0,3 tot 1 miljoen | 2 tot 7 miljoen |
| Review (Opus) | 7 | 0,5 tot 1,5 miljoen | 3,5 tot 10 miljoen |
| Ontwikkeling | 1 | 0,5 tot 1 miljoen | 0,5 tot 1 miljoen |
| **Totaal** | 44 | | **ruwweg 15 tot 45 miljoen** |

Veel van dat verbruik is context die in een lange sessie telkens opnieuw gelezen wordt. De grootste knoppen om te verlagen, in volgorde van effect: `max_nieuwe_paginas_per_nacht` omlaag, `teams_actief` korter (bijvoorbeeld design-lab en creatie pas later), content en review op een zuiniger model, de SEO-lab-dagen van vier naar twee. Een run zonder werk kost weinig omdat teams dan direct stoppen.

## Verbeteren

Het ontwikkelteam kijkt elke zondag terug (`team/ontwikkel.md`) en stelt aanpassingen aan deze bestanden voor. Kleine verbeteringen gaan via review naar `main`; alles wat mandaat of regels raakt is een beslissing voor Guus.
