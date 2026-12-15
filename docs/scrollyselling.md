# Scrollyselling op ledvervanger.nl

Scrollyselling is een sectie waarin de pagina bij het scrollen blijft staan en iets laat zien dat verandert: een TL-buis die een LED-buis wordt, een fitting die past, een lamp die aangaat. We gebruiken het in een paar gekozen stukken van een pagina, nooit als hele pagina en nooit als versiering.

## Wanneer wel
- Het laat een **transformatie of volgorde** zien die tekst minder goed uitlegt: van oud naar nieuw, van stap 1 naar stap 3, van fitting naar lamp.
- Het hoort bij het onderwerp van de pagina (hub of gids), niet bij een los antwoord.
- Hoogstens `instellingen.scrolly_max_per_pagina` (nu 1) per pagina en niet bovenaan: de kop en het antwoordblok van 40 tot 60 woorden blijven vóór de sectie staan.

## Wanneer niet
- Boven het antwoordblok, in de kop of in een FAQ.
- Als de inhoud ook gewoon een afbeelding met bijschrift kan zijn.
- Op pagina's die vooral een snel antwoord moeten geven (weggooien, regels, maten).

## Techniek, in volgorde van voorkeur
1. **De kit.** `src/assets/moments/` heeft `pinned-chapters`, `photo-chapters`, `word-highlight` en `window-parallax`. Gebruik die eerst.
2. **Pinned scroll met stappen.** Een vaste sectie waarin 3 tot 5 staten (echte foto's of SVG) in elkaar overgaan. Geen extra bibliotheek nodig.
3. **Beeldreeks op een canvas** (de "Apple-techniek"): een map met genummerde WebP-frames die bij het scrollen wisselen. Alleen als er een goede reeks is, en dan met deze regels:
   - Frames komen uit een gematchte start- en eindfoto (zelfde onderwerp, zelfde licht en achtergrond, één verandering) die tot een clip van 3 tot 6 seconden is gemaakt. Wie dat doet: Guus, of het creatie-team via Higgsfield als dat binnen het budget past. Het design-lab test de reeks eerst in `labs/`.
   - 90 tot 150 frames, 1600 px breed, WebP kwaliteit 80, genummerde bestandsnamen, de hele reeks **onder 10 MB**.
   - Teken op een `<canvas>`, laad alle frames vooraf met een eenvoudige laadstatus, scrub direct op scrollpositie, ook omgekeerd.
   - **Onder 768 px breed en bij `prefers-reduced-motion` een enkele stilstaande frame**, geen reeks. Dit is geen optie.
4. GSAP en ScrollTrigger alleen als de kit het niet kan. Een nieuwe afhankelijkheid is een beslissing voor Guus.

## Toegankelijkheid en SEO
- Alle tekst van de sectie staat in de HTML en is zonder JavaScript leesbaar en doorzoekbaar. De animatie is een extra, geen vervanging.
- Toetsenbord en schermlezer: de sectie mag de scroll niet vangen en er is geen valkuil voor focus.
- Geen layout shift: reserveer de hoogte.
- Meet via `window.lvTrack('scrolly', {...})` (nieuwe eventnaam in `event_bekend`).

## Controle
Design-lab en development draaien `node scripts/design-gate.mjs <url>` en kijken naar de screenshots op 390 en 1440. Review keurt af bij een nieuwe FOUT, bij een sectie zonder mobiele fallback of bij een reeks boven 10 MB. Na 28 dagen vergelijkt het avondteam tijd op pagina, scroll en shop-kliks met de weken ervoor.
