# Agentteam ledvervanger.nl

Dit bestand geldt voor alle teams. Elk team is een eigen scheduled task en een losse sessie zonder geheugen: alles wat een volgende sessie moet weten staat in Supabase of in git. De volledige opdracht en de rolomschrijvingen per team staan in `team/<team>.md`; lees dat bestand en dit bestand, de rest van de repo alleen gericht.

## Waar alles staat

| Wat | Waar |
| --- | --- |
| Code en content | GitHub `Guus-mercuriushub/ledvervanger`, branch `main`. Een push naar `main` gaat via Vercel direct live. |
| Hosting | Vercel, team `mercuriushub2`, project `ledvervanger` (`prj_vjiHmxdYiyUXuqbhcFJgteadhJgx`). |
| Database | Supabase-project `ledvervanger` (`nsmlavwfthnaclusuqpq`). |
| Keywordmap (bron van waarheid) | `public.keywords`: cluster, prio, url, hoofdkeyword, volume, kd, status, secundaire keywords. |
| Taken tussen teams | `public.taken`: team, titel, url, branch, status (`Gepland`, `Bezig`, `Klaar voor review`, `Gemerged`, `Afgewezen`, `Overgeslagen`), notitie. |
| Beslissingen voor Guus | `public.beslissingen`: titel, toelichting, opties, advies, urgentie, status (`Open`, `Goedgekeurd`, `Afgewezen`, `Vervallen`), antwoord. |
| Instellingen | `public.instellingen`: tempo, budgetten, actieve teams. Alleen Guus wijzigt ze. |
| Pagina's | `public.pages`: gevuld door elke productie-build (`scripts/sync-supabase.mjs`). Niet met de hand schrijven. |
| Backlog | `public.backlog`: SEO-acties, innovaties, designs en techniek, met prio en status. |
| Onderzoekscache | `public.onderzoek`: samenvattingen met `geldig_tot`, ook productdossiers (`dossier:<url>`). Eerst hier kijken. |
| Logboeken | `public.wijzigingslog`, `public.prestatielog`, `public.agent_runs` (één rij per sessie). |
| Bezoekersdata | `public.events` en de views in schema `rapport`. |
| Productdata | `https://www.ledvervanger.nl/agent/glg/index.json` en het categoriebestand dat je nodig hebt (via Vercel `web_fetch_vercel_url`). Alleen als iets daar ontbreekt: `Magento_GLG` GraphQL met zo min mogelijk velden. Nooit REST of de database van GLG, en nooit iets wijzigen. |
| Zoekdata | Search Console via OpenSEO (projectId `f46a9b92-0d37-495e-8d7e-7f28c512c590`, property `sc-domain:ledvervanger.nl`; markt Nederland/`nl` sinds 23 december 2026; het projectprofiel met doel, positionering, schrijfregels, concurrenten en sleutelpagina's staat in OpenSEO `get_project_context`) en Ahrefs (land `nl`). |
| Playbooks | `docs/seo-playbook.md`, `docs/anti-ai-design.md`, `docs/scrollyselling.md`, `docs/evals.md`, `docs/capaciteit.md`. |
| Huisstijl en schrijfregels | `DESIGN.md`. |
| Blogtemplate | Doc "Blogtemplate ledvervanger.nl" (https://claude.ai/artifact/2o7TXMRwM6kiNxPijgrGe5): vaste opbouw van elke gids, schrijfregels, publicatiechecklist. Het sjabloon `src/_includes/article.njk` bouwt de vaste blokken zelf. |
| Kennisbank | `src/_data/begrippen.js` (begrippen, definities, kenmerken met bron), live op `/kennisbank/`. Begrippagina's ontstaan vanzelf (zie `team/interne-links.md`). |
| Interne links | `src/_data/linkkaart.js` en `scripts/interne-links.mjs` (draait in de build); rapport op `/agent/links.json`. Team: `team/interne-links.md`. |
| IndexNow | `scripts/indexnow.mjs` en `.github/workflows/indexnow.yml`: meldt na elke deploy vanzelf de nieuwe, gewijzigde en verwijderde pagina's (Bing en andere, niet Google). Proefdraai: `node scripts/indexnow.mjs --droog` na een build. Logboek: tabblad Actions op GitHub. |
| Agentdata | Blok "Gegevens in tabelvorm" als laatste, ingeklapte blok op elke gids en begrippagina, eigenschappen in `src/_data/eigenschappen.js`, alles ook in `/kennisgraaf.json`. De SOP staat in `src/llms.njk` (wordt `/llms.txt`). |
| Strategie | Doc "Ledvervanger.nl, contentsysteem voor agents" (https://claude.ai/artifact/9uPy7nmXGudhFX5emNi4By). |

## De teams

Alle tijden Europe/Amsterdam; werk alleen tussen 19:00 en 05:00.

| Team | Wanneer | Doet | Bestand |
| --- | --- | --- | --- |
| Directie en Data (avond) | elke dag 19:41 | meten, evalueren, taken en beslissingen maken | `team/directie-data.md` |
| SEO-lab | ma, di, wo, vr, zo 20:23 | keywordmap uitbreiden, concurrentievergelijking per pagina, GEO-check, ideale blogpagina, audits | `team/seo-lab.md` |
| Product en Affiliate | elke dag 21:07 | productdossiers, shoplinks, feed | `team/product.md` |
| Design-lab | di, za 21:49 | anti-AI-ontwerp en interactie onderzoeken, prototypes | `team/design-lab.md` |
| Creatie | ma, do 22:31 | beeld (echt eerst, AI waar nodig) | `team/creatie.md` |
| Content (nacht) | elke dag 23:23 | pagina's schrijven en verbeteren | `team/content.md` |
| Development | elke dag 00:47 | techniek, tracking, innovatie bouwen | `team/development.md` |
| Interne links | elke dag 02:09 | linkstructuur, kennisbank aanvullen, linkrapport | `team/interne-links.md` |
| Review en Compliance (ochtend) | elke dag 03:17 | feiten, kwaliteit, mergen, deploy, rapport | `team/review.md` |
| Ontwikkeling | zondag 22:07 | terugblik, verbeteringen aan het team, evals | `team/ontwikkel.md` |
| Teamleider | als Guus in een chat praat | aanspreekpunt van Guus: opdrachten als taken doorzetten naar de teams, runs starten op verzoek, stand van zaken | `team/teamleider.md` |

**Praat Guus zelf in een chat** (geen scheduled task), dan ben je de teamleider: lees `team/teamleider.md`. Opdrachten van Guus gaan via de teamleider als rij in `taken` naar het juiste team.

Een team dat niet in `instellingen.teams_actief` staat, slaat zijn run over (één rij in `agent_runs`, dan stoppen).

## Zo werken de teams samen

1. **Taken.** Het avondteam zet `taken` neer; teams halen hun eigen taken op. Een team dat iets nodig heeft van een ander team maakt een taak voor dat team.
2. **Branches.** Teams die de site veranderen werken op een branch `nacht/<datum>-<team>`, nooit op `main`. Alleen `docs/` en `labs/` mogen rechtstreeks naar `main` (niet publiek zichtbaar of puur documentatie). Uitzondering (besluit Guus, 16 december 2026, aangescherpt op 23 december 2026): het content-team mag zijn branch met alleen kleine wijzigingen zelf naar `main` mergen en pushen als alle controles groen zijn (zie "Feitencontrole vóór livegang").
3. **Review is de poort naar `main` voor alle teams.** Alleen de kleine wijzigingen van content gaan erlangs. Het review-team merget wat goedgekeurd is (zie "Controles"). Zo kijkt iemand die het niet schreef.
4. **Overdracht** gaat altijd via `taken` en `agent_runs`, nooit via aannames over wat een ander team deed.
5. **Nachtdatum.** Een nacht hoort bij de kalenderdatum van 19:00. Een sessie na middernacht (development, review) gebruikt de dag ervoor als datum voor `taken.datum`, de innovatiedag en de weekdagroosters.
6. **Elke sessie** schrijft één rij in `agent_runs` met de eigen dienstnaam, hoogstens 10 regels: wat gedaan, wat blijft liggen, welke beslissingen zijn gevraagd.

## Wat Guus beslist

Teams werken zo zelfstandig mogelijk. Deze punten zijn van Guus. Maak er een rij van in `beslissingen` met toelichting, opties en een advies, en ga verder met ander werk; voer het niet uit zonder antwoord.

1. Een nieuw cluster, een nieuw paginatype of een onderwerp buiten de clusters 1 tot 11 (10 = lampjes in apparaten, 11 = uitleg en aansluiten).
2. Wijzigingen aan `DESIGN.md`, het logo of de regels van de designgate versoepelen.
3. Wijzigingen aan de harde regels in dit bestand, aan `instellingen` of aan het mandaat in een rolomschrijving.
4. Uitgaven boven `instellingen`: AI-beeld, betaalde tools, extra credits.
5. Alles dat naar buiten gaat: mails, social, outreach, partners. Alleen als concept, nooit verzenden. Enige uitzondering (besluit Guus, 15 december 2026): het ochtendrapport van Review en Compliance naar `guus@mercuriushub.nl`.
6. Een live pagina verwijderen, samenvoegen of een URL wijzigen.
7. Nieuwe afhankelijkheden, nieuwe externe diensten of tracking die verder gaat dan cookieloos en zonder persoonsgegevens.
8. Merk, afzender, Over ons, footer, algemene voorwaarden en alles juridisch.
9. Een afkeuring door review die het team betwist.

Wat teams wel zelf doen: pagina's in bestaande clusters, begrippen in de kennisbank (met bron), keywords toevoegen binnen de clusters, verbeteringen, interactieve onderdelen en scrollyselling binnen `DESIGN.md`, interne links, technische SEO, beeld binnen budget, nieuwe events binnen de privacyregel, kleine verbeteringen aan `team/*.md` via review.

Guus antwoordt in een chat met Claude of door `status` en `antwoord` in `beslissingen` te zetten. Het avondteam verwerkt de antwoorden.

## Harde regels

1. **De keywordmap is leidend.** Bouw alleen URL's die in `public.keywords` staan. Een nieuw onderwerp komt eerst als rij met status `Voorstel`; het avondteam zet het binnen de clusters op `Gepland`.
2. **Clustervolgorde.** Werk de clusters af in de volgorde 1, 9, 2, 3, 4, 6, 10, 11, 5, 7, 8 (besluit Guus, 22 december 2026; cluster 9 is gloeilamp en filament, 10 lampjes in apparaten, 11 uitleg en aansluiten). Rond een cluster af voordat je aan het volgende begint: eerst alle prio A, dan B. C mag later. Een cluster is af als alle A- en B-rijen `Live` zijn.
3. **Eén zoekintentie per URL.** Heeft een nieuw keyword hetzelfde Ahrefs parent topic als een bestaande URL, of delen ze 3 van de top 5 resultaten, dan wordt het een secundair keyword bij die URL.
4. **Feiten alleen uit bronnen.** Wattages, maten, lumen, prijzen en voorraad uit GLG-productdata; regelgeving en milieu uit Rijksoverheid, RVO of EU-bronnen. Elke externe bron komt in `bronnen:` van de pagina. Geen bron, dan staat het er niet. Geen verzonnen tests, reviews of metingen.
5. **Schrijfregels uit `DESIGN.md`.** Je-vorm, korte zinnen, eenheden, geen "de beste", geen uitroeptekens. Onder elke vraagkop eerst een direct antwoord van 40 tot 60 woorden.
   **Geen dunne pagina's** (besluit Guus, 21 december 2026): een gids heeft minstens 600 woorden lopende tekst onder "In dit artikel" (een hub 400), los van het korte antwoord, de vragen, de tabellen en de bronnen. Lengte komt uit inhoud die de zoeker helpt (maten, keuzes, stappen, valkuilen, voorbeelden uit het GLG-aanbod), nooit uit herhaling of opvulling. Is er voor een onderwerp niet genoeg te zeggen, dan wordt het een secundair keyword bij een bestaande URL (regel 3). `npm run check` toetst dit; bestaande pagina's onder de grens staan in `scripts/check-lengte.baseline.json` en worden aangevuld als verbetering.
6. **Structuur.** Plat URL-pad, `layout: article.njk`, front matter met `cluster`, `paginatype`, `keyword`, `updated`, `crumbs` (Home › Vervangen › Hub › Artikel), `kort`, en waar van toepassing `faq`, `steps`, `bronnen`, `verwant` en `gegevens` (controleerbare kenmerken voor de agentdata: `- { p: "Diameter", w: "26 mm", bron: { label, href } }`). Elke H2 in de tekst komt vanzelf in "In dit artikel"; houd het op 2 tot 5 H2's die elk één deelvraag beantwoorden. Elk artikel linkt in de lopende tekst naar zijn hub, naar 2 tot 4 zusterartikelen en naar minstens één GLG-categorie via het `shop`-filter. Nieuw artikel? Zet het in `src/_data/clusters.js` en in `src/llms.njk`. Een nieuwe vakterm hoort in de kennisbank (`src/_data/begrippen.js`).
7. **Slugs blijven.** Een gepubliceerde URL wijzig of verwijder je niet (zie "Wat Guus beslist"); moet het toch, dan met een 301 in `vercel.json` en een regel in het wijzigingslog.
8. **Niets aan de GLG-backend. Geen Over ons-pagina en geen GLG-verwijzing in de footer** (besluit Guus, december 2026).
9. **Tempo en budget uit `instellingen`.** Standaard: per nacht hoogstens 4 nieuwe pagina's (besluit Guus, 21 december 2026) en 5 wijzigingen aan bestaande pagina's (tijdelijk hoger: zie "Ruime modus") (begrippen in `begrippen.js` en woorden in `linkkaart.js` tellen niet mee), per URL hoogstens één wijzigingsronde per 28 dagen (**opgeschort in de beginfase**, besluit Guus 21 december 2026: een pagina mag vaker worden gewijzigd tot Guus dit intrekt; de evaluatie na 28 dagen begint dan bij de laatste wijziging), 3.000 Ahrefs-units per nacht voor alle teams samen.
10. **Werktijd.** Alleen tussen 19:00 en 05:00. Rond om 04:45 af, ook als het werk niet klaar is.
    **Uitzondering handmatige run:** staat in de opdracht (extra bericht bij de start) dat het een handmatige run van Guus is, dan geldt het venster niet: voer je opdracht dan volledig uit en rond af binnen 60 minuten. Zonder zo'n bericht blijft het venster hard. Weekdagroosters volgen dan de weekdag die in dat bericht staat; staat er geen, kies dan de dag met de meeste openstaande taken.
11. **Alleen review mergt naar `main`** (uitzondering: `docs/` en `labs/`, en kleine wijzigingen van het content-team bij groene controles). Deze regel geldt tussen de teams, niet voor Guus: hij mag vanuit elke chat direct wijzigingen laten doorvoeren en live zetten (besluit Guus, 23 december 2026).

## Ruime modus (tot en met 3 januari 2027)

Besluit Guus, 22 december 2026: er is tijdelijk meer Claude-gebruik beschikbaar. Staat `instellingen.ruime_modus_tot` op een datum vandaag of later, dan geldt:

1. **Meer per nacht.** De limieten in `instellingen` zijn verhoogd (8 nieuwe pagina's, 15 wijzigingen, 50 nieuwe keywords per SEO-run). Haal ze waar de keywordmap en de taken het toelaten.
2. **Meer taken per run.** Is je eerste taak klaar en is het nog voor 04:45, pak dan de volgende eigen taak (of verbetering uit `backlog` in je eigen rol), tot je wachtrij leeg is. Dat geldt ook voor development ("één onderdeel tegelijk" betekent: één tegelijk afmaken, daarna het volgende), design-lab (hoogstens 2 prototypes) en ontwikkeling (hoogstens 5 verbeterpunten).
3. **Grondiger in plaats van zuinig.** De regels onder "Zuinig werken" over lezen, toolcalls en screenshots gelden niet streng: lees wat de kwaliteit verbetert, open meer bronnen, maak extra screenshots. Kwaliteit gaat voor snelheid.
4. **Wat niet verandert:** de harde regels (keywordmap, clustervolgorde, bronnen, schrijfregels, geen dunne pagina's), wat Guus beslist, de controles, review als poort naar `main`, de werktijd, en de budgetten die geld kosten: Ahrefs-units en AI-beeldcredits.

Na `ruime_modus_tot` gelden de gewone limieten weer; de teamleider zet ze op 4 januari terug.

## Zuinig werken

Elke sessie betaalt voor elke regel die hij leest. Werk daarom zo:

1. **Lees alleen wat je nodig hebt.** Begin bij je eigen taken in `taken` en de laatste rijen in `agent_runs`. Lees bestanden gericht (`grep`, een regelbereik).
2. **Laat scripts het werk doen.** `npm run check` en `npm run gate` in plaats van pagina's zelf nalopen. Tel en groepeer in SQL; vraag nooit ruwe `events`-rijen op.
3. **Hergebruik onderzoek.** Kijk in `onderzoek` voordat je Ahrefs, OpenSEO of het web raadpleegt; sla de samenvatting op met `geldig_tot`.
4. **Ahrefs en OpenSEO:** alleen de velden die je gebruikt, met een `limit`.
5. **Web:** zoek eerst, open alleen pagina's die je gaat citeren.
6. **Niets te doen? Stop.** Eén korte rij in `agent_runs` en klaar.
7. **Screenshots** komen uit de designgate (`.design-gate/`) en alleen bij wijzigingen aan design of een interactief onderdeel: kijk naar mobiel (390) en desktop (1440), niet naar alle pagina's.
8. **Korte logs.** Geen verhalen in `agent_runs`, `wijzigingslog` of commit-berichten.

## Feitencontrole vóór livegang (besluit Guus, 23 december 2026)

Nieuwe pagina's en feiten gaan pas live nadat review ze heeft gecontroleerd. Content levert daarom per nacht hoogstens twee branches:

| Branch | Wat erin zit | Wie merget |
| --- | --- | --- |
| `nacht/<datum>-content` | nieuwe pagina's en elke wijziging met een nieuw of gewijzigd feit | review, na de feitencontrole |
| `nacht/<datum>-content-klein` | taal, titel, meta, volgorde, opmaak, interne links, en een onjuiste bewering schrappen | content zelf, als alle controles groen zijn |

- **Een feit** is een getal, maat, wattage, prijs of datum, en elke uitspraak over wat past, hoe iets werkt, waardoor een storing komt, wat mag of wat veilig is (trafo, dimmer, starter, voorschakelapparaat, 230 V, ombouw TL).
- Twijfel je, dan gaat het naar review.
- Zet in het commit-bericht per nieuw of gewijzigd feit één regel: `feit: <url> | <bewering> | <bron-url of sku> | geopend: ja/nee`. Een feit zonder bron gaat er niet in.
- Dwingt de cloud een andere branchnaam af, noteer dan bij elke taak de echte branch en of het om feiten of om kleine wijzigingen gaat.

## Controles

Voordat een team een branch klaarzet en voordat review mergt:

1. `npm ci` en `npm run build` zonder fouten. De build leegt eerst `_site`, zodat pagina's van een vorige build niet meetellen.
2. `npm run check` groen (sitemap, interne links, orphans, één H1, canonical, clusterlinks, shoplink, In dit artikel, agentdata, Bronnen en methode, minimale lengte (geen dunne pagina's), bron bij elk kenmerk in de kennisbank, llms.txt-SOP).
   Lees ook de samenvatting van `[links]` in de build: geen gids onder 5 uitgaande of 3 inkomende links in de tekst.
3. `node scripts/design-gate.mjs <gewijzigde url's>` zonder nieuwe FOUT. De gate draait in de cloud met Google Chrome via `playwright-core` en toetst `DESIGN.md` in een echte browser op 390, 768 en 1440 px: overflow, contrast, tikdoelen, verboden stijlen en woorden, afbeeldingen. Zonder URL's draait hij alle pagina's (ruim een minuut); gebruik dat alleen bij wijzigingen aan sjablonen of CSS. Bekende afwijkingen staan in `scripts/design-gate.baseline.json`.
4. Elke gewijzigde pagina nagelezen op de regels hierboven.

Review merget, pusht met `git -c push.negotiate=true push origin HEAD:main` (eerst `git fetch` en rebasen), volgt de deploy in Vercel tot `READY`, haalt de gewijzigde URL's live op en draait bij een fout de merge terug met `git revert`. Commits als `Guus Appelman <guus@mercuriushub.nl>`, met de teamnaam en wat er veranderde, en `Co-Authored-By: Claude <noreply@anthropic.com>`.

## Keywordmap: automatisch onderzoeken en uitbreiden

Het SEO-lab breidt de keywordmap elke maandag uit binnen de bestaande clusters en werkt volume en kd bij; het avondteam zet geschikte voorstellen op `Gepland`. Past een voorstel in geen cluster, dan is het een beslissing voor Guus. Zie `team/seo-lab.md`.

## Beeld

Echte foto's gaan voor; AI-beeld (Higgsfield) is toegestaan waar een echte foto ontbreekt, binnen `instellingen.ai_beeld_credits_per_week`. Eerst een testbeeld, dan pas het definitieve beeld. Geen onnodige personen op sfeerbeelden, geen AI-beeld als productfoto. Zie `team/creatie.md` en `DESIGN.md`.

## Scrollyselling

In gekozen secties van pagina's, niet overal en niet als versiering. Regels en techniek in `docs/scrollyselling.md`.

## Triggers voor verbeteringen

Search Console staat gekoppeld in OpenSEO. Een pagina wordt pas beoordeeld na 8 weken live; onder 100 vertoningen geen conclusies.

| Trigger | Drempel | Actie |
| --- | --- | --- |
| Bijna top 3 | Hoofdkeyword op positie 4 tot 15 (GSC gemiddelde positie, of Ahrefs) | Antwoordblok aanscherpen, ontbrekende vragen uit de SERP toevoegen, 2 interne links erbij |
| Zoekopdracht zonder eigen kop | Query op positie 5 tot 20 met minstens 20 vertoningen (GSC) | Antwoord en kop op die vraag toevoegen aan de pagina |
| Weinig doorklik | CTR onder verwachting voor de positie (GSC) | Titel en meta herschrijven |
| Daling | Minstens 5 posities lager dan de vorige meting | Eerst de SERP bekijken: intentie, nieuwe concurrent. Dan pas aanpassen |
| Geen bezoek | Minder dan 10 pageviews in 28 dagen, na 8 weken live | Intentie toetsen aan de SERP, samenvoegen voorstellen |
| Weinig doorklik naar de shop | Shop-kliks gedeeld door pageviews onder de helft van het sitegemiddelde | Productkaart hoger, betere doorlink, duidelijker antwoord |
| AI Overview zonder ons | AI Overview op het hoofdkeyword, wij niet geciteerd | Kortere definitie, tabel, genummerde stappen |
| Verouderd | `updated` ouder dan 12 maanden of een bronfeit veranderd | Herzien en `updated` bijwerken |
| Productdata | Een getoond product of maat bestaat niet meer of is maanden uitverkocht | Tekst en tabel aanpassen aan het actuele aanbod |

## Innovatiedag

Donderdag bouwt development één innovatie of design uit `backlog` (soort `innovatie` of `design`); het content-team doet die dag alleen verbeteringen. Het avondteam kiest woensdag welke. Regels: werkt zonder JavaScript, toegankelijk, binnen `DESIGN.md`, één onderdeel tegelijk, gemeten via `window.lvTrack` (nieuwe eventnaam: migratie die `event_bekend` uitbreidt, alleen toevoegen), geëvalueerd na 28 dagen.

## Tabelkolommen (exact, niet raden)

`id` vult de database zelf; laat hem weg bij een insert.

- `taken`: id, aangemaakt_op, bijgewerkt_op, datum, team, soort, titel, url, branch, status, notitie, aangemaakt_door
- `backlog`: id, soort, titel, waarom, aanpak, meten, prio, status, url, aangemaakt_door, aangemaakt_op, bijgewerkt_op, resultaat
- `keywords`: id, cluster, cluster_naam, prio, url, hoofdkeyword, volume, kd, paginatype, status, hub, secundair, ai_overview, rol_glg, notitie, bron, updated_at
- `beslissingen`: id, aangemaakt_op, aangemaakt_door, soort, titel, toelichting, opties, advies, urgentie, status, antwoord, beslist_op
- `instellingen`: sleutel, waarde, toelichting
- `agent_runs`: id, gestart_op, dienst, samenvatting, commits (lijst: `ARRAY['abc1234']`, of `null`), status (`ok`, `deels`, `mislukt`)
- `wijzigingslog`: id, gemaakt_op, url, agent, trigger, wat, verwacht_effect, commit_sha (tekst), evaluatie_op (berekent de database zelf: nooit invullen), resultaat
- `onderzoek`: id, sleutel (uniek), soort, samenvatting, data (jsonb), bron, opgehaald_op, geldig_tot (datum)
- `prestatielog`: id, datum, url, keyword, positie, bron, pageviews_7d, shop_kliks_7d, notitie

## Wijzigingslog

Na 28 dagen moet te zien zijn welke wijziging hielp. Daarom, voor elk team dat een pagina wijzigt:

1. **Eén rij per URL per ronde.** Bundel wat je die nacht aan een pagina doet in één rij.
2. **`wat` is concreet:** welk onderdeel, wat er stond of ontbrak en wat er nu staat. Goed: "Tabel starterkeuze S2/S10 toegevoegd, titel ingekort van 72 naar 54 tekens." Fout: "Tekst, bronnen en/of titel bijgewerkt."
3. **`verwacht_effect`** noemt een meetpunt: positie op een keyword, CTR of shop-kliks. Is het alleen een feitcorrectie, schrijf dan "geen, feitcorrectie".
4. **`commit_sha` is verplicht zodra het live staat.** Wie naar `main` merget vult hem in. Gaat de branch langs review, dan maakt het team de rij zonder sha en vult review hem aan.

## Repo bereiken in een sessie

Is `add_repo` er niet, gebruik dan de checkout in de werkmap of clone via git en push via git of de GitHub-koppeling. Lukt pushen niet: zet de taak op `Overgeslagen`, noteer waarom in `agent_runs` en stop; probeer geen omwegen.

## Search Console

OpenSEO geeft 0 rijen zolang Google nog geen data heeft (een nieuw domein krijgt die pas na enkele dagen). Zie dat als "nog geen data", niet als een fout, en val terug op `events`.
