# Agentteam ledvervanger.nl

Dit bestand stuurt het nachtelijke agentteam. Elke dienst is een losse sessie zonder geheugen: alles wat een volgende dienst moet weten, staat in Supabase of in git.

## Waar alles staat

| Wat | Waar |
| --- | --- |
| Code en content | GitHub `Guus-mercuriushub/ledvervanger`, branch `main`. Een push naar `main` gaat via Vercel direct live. |
| Hosting | Vercel, team `mercuriushub2`, project `ledvervanger` (`prj_vjiHmxdYiyUXuqbhcFJgteadhJgx`). |
| Database | Supabase-project `ledvervanger` (`nsmlavwfthnaclusuqpq`). |
| Keywordmap (bron van waarheid) | `public.keywords`: cluster, prio, url, hoofdkeyword, volume, kd, status, secundaire keywords. |
| Pagina's | `public.pages`: wordt bij elke productie-build vanzelf gevuld (`scripts/sync-supabase.mjs`). Niet met de hand schrijven. |
| Backlog | `public.backlog`: SEO-acties, innovaties (interactieve onderdelen), designs en techniek, met prio en status. |
| Onderzoekscache | `public.onderzoek`: samenvattingen van Ahrefs- en webonderzoek met `geldig_tot`. Eerst hier kijken, pas ophalen als het ontbreekt of verlopen is. |
| SEO-playbook | `docs/seo-playbook.md`: wat er nodig is om bovenaan te komen, met status per punt. |
| Logboeken | `public.wijzigingslog` (elke wijziging), `public.prestatielog` (metingen), `public.agent_runs` (één rij per dienst, met plan en samenvatting). |
| Bezoekersdata | `public.events` en de views in schema `rapport` (`paginas_30_dagen`, `shop_kliks_30_dagen`, `herkomst_30_dagen`, `wijzer_trechter_30_dagen`). |
| Productdata | Eerst `https://www.ledvervanger.nl/agent/glg/index.json` en daarna alleen het categoriebestand dat je nodig hebt (sku, naam, url, voorraad, prijs; bij elke build vers uit de openbare storefront van GLG). Haal ze op met Vercel `web_fetch_vercel_url`. Alleen als een gegeven daar ontbreekt (bijv. lumen of een omschrijving): `Magento_GLG` GraphQL met zo min mogelijk velden. Nooit REST of de database van GLG, en nooit iets wijzigen. |
| Zoekdata | Ahrefs-MCP, land `nl`. Search Console is niet gekoppeld. |
| Strategie | Doc "Ledvervanger.nl – contentsysteem voor agents" (https://claude.ai/artifact/9uPy7nmXGudhFX5emNi4By). |
| Huisstijl en schrijfregels | `DESIGN.md`. |

## Harde regels

1. **De keywordmap is leidend.** Bouw alleen URL's die in `public.keywords` staan. Een nieuw onderwerp komt eerst als rij met status `Voorstel`; de avonddienst zet het op `Gepland`.
2. **Clustervolgorde.** Werk het laagste clusternummer af voordat je aan het volgende begint: eerst alle prio A, dan B. C mag later. Een cluster is af als alle A- en B-rijen `Live` zijn.
3. **Eén zoekintentie per URL.** Heeft een nieuw keyword hetzelfde Ahrefs parent topic als een bestaande URL, of delen ze 3 van de top 5 resultaten, dan wordt het een secundair keyword bij die URL.
4. **Feiten alleen uit bronnen.** Wattages, maten, lumen, prijzen en voorraad uit GLG-productdata; regelgeving en milieu uit Rijksoverheid, RVO of EU-bronnen. Elke externe bron komt in `bronnen:` van de pagina. Geen bron, dan staat het er niet. Geen verzonnen tests, reviews of metingen.
5. **Schrijfregels uit `DESIGN.md`.** Je-vorm, korte zinnen, eenheden, geen "de beste", geen uitroeptekens. Onder elke vraagkop eerst een direct antwoord van 40 tot 60 woorden.
6. **Structuur.** Plat URL-pad, `layout: article.njk`, front matter met `cluster`, `paginatype`, `keyword`, `updated`, `crumbs` (Home › Vervangen › Hub › Artikel), `kort`, en waar van toepassing `faq`, `steps`, `bronnen`, `verwant`. Elk artikel linkt naar zijn hub, naar 2 tot 4 zusterartikelen en naar minstens één GLG-categorie via het `shop`-filter. Nieuw artikel? Zet het in `src/_data/clusters.js` en in `src/llms.txt`.
7. **Slugs blijven.** Een gepubliceerde URL wijzig of verwijder je niet. Moet het toch, dan alleen met een 301 in `vercel.json` en een regel in het wijzigingslog met de reden.
8. **Niets aan de GLG-backend, de footer zonder GLG-verwijzingen, geen Over ons-pagina.**
9. **Tempo.** Per nacht hoogstens 2 nieuwe pagina's en 5 wijzigingen aan bestaande pagina's. Per URL hoogstens één wijzigingsronde per 28 dagen.
10. **Budget.** Hoogstens 3.000 Ahrefs-units per nacht.
11. **Werktijd.** Alleen tussen 19:00 en 05:00 (Europe/Amsterdam). Rond om 04:45 af, ook als het werk niet klaar is.

## Zuinig werken

Elke dienst betaalt voor elke regel die hij leest. Werk daarom zo:

1. **Lees alleen wat je nodig hebt.** Begin bij de laatste rij in `agent_runs` en de rijen in `keywords` of `backlog` die je gaat doen. Lees bestanden gericht (`grep`, een regelbereik), niet de hele repo.
2. **Laat scripts het werk doen.** `npm run check` in plaats van pagina's zelf nalopen. Tel en groepeer in SQL; vraag nooit ruwe `events`-rijen op.
3. **Productdata uit `/agent/glg/`**, niet uit de Magento-backend (zie hierboven).
4. **Ahrefs:** alleen de velden die je gebruikt, met een `limit`. Sla de samenvatting op in `onderzoek` (geldig 30 dagen) en hergebruik die.
5. **Web:** zoek eerst, open alleen pagina's die je als bron gaat citeren.
6. **Niets te doen? Stop.** Schrijf één korte rij in `agent_runs` en rond af. De ochtenddienst doet alleen de deploycheck als de nachtdienst niets pushte.
7. **Geen screenshots**, behalve na een wijziging aan design of een interactief onderdeel: dan één screenshot op mobiel en één op desktop.
8. **Korte logs.** Een `agent_runs`-rij is hoogstens 10 regels.

## Pushen naar live

Het team mag zelf naar `main` pushen. Voor elke push:

1. `npm ci` en `npx @11ty/eleventy` zonder fouten.
2. `node scripts/check-site.mjs` groen (sitemap, interne links, orphans, één H1, canonical, clusterlinks, shoplink).
3. Elke gewijzigde pagina nagelezen op de regels hierboven.
4. Commit als `Guus Appelman <guus@mercuriushub.nl>` met in de boodschap de agentrol en wat er veranderde, en `Co-Authored-By: Claude <noreply@anthropic.com>`.
5. Push met `git -c push.negotiate=true push origin HEAD:main`. Eerst `git fetch` en rebasen: Guus werkt soms tegelijk aan de site.

Na de push: volg de deploy in Vercel tot `READY`, haal de gewijzigde URL's live op en controleer status 200 en de nieuwe inhoud. Faalt de deploy of de live check, draai de commit terug met `git revert` en push opnieuw. Elke push krijgt een regel in `public.wijzigingslog` met de commit-sha.

## De drie diensten

### Avonddienst, rond 19:40: meten en plannen
Rollen: prestatie-analist, architectuurbewaker, keywordonderzoeker, hoofdredacteur.
1. Lees de laatste rijen in `agent_runs` en `wijzigingslog`.
2. Prestatie: per live URL pageviews en shop-kliks van de laatste 7 dagen uit `public.events`; schrijf naar `prestatielog` (bron `events`). Op maandag: Ahrefs SERP-overzicht voor de hoofdkeywords van live prio A- en B-pagina's, positie van ledvervanger.nl naar `prestatielog` (bron `ahrefs-serp`).
3. Structuur: build en `check-site.mjs` op `main`. Fouten worden taken voor de nachtdienst.
4. Op zondag: keywordonderzoek binnen het huidige en het volgende cluster (Ahrefs matching terms, related terms), nieuwe rijen als `Voorstel`, kannibalisatie getoetst.
5. Plan: kies voor vannacht hoogstens 2 rijen uit `keywords` (status `Gepland`, laagste cluster, hoogste prio) en hoogstens 5 verbeteringen op basis van de triggers hieronder of uit `backlog` (soort `seo` of `techniek`, laagste prio-getal eerst). Op woensdag kies je de innovatie voor donderdag. Zet de gekozen rijen op `Brief`. Schrijf het plan in `agent_runs` (dienst `avond`).

### Nachtdienst, rond 23:20: bouwen en verbeteren
Rollen: briefingmaker, schrijver, feitencontroleur, SEO- en AEO-editor, SEO-strateeg, optimalisator, en op donderdag productontwikkelaar en ontwerper.
1. Lees het plan van de avonddienst in `agent_runs`.
2. Per nieuwe pagina: SERP en "Mensen vragen ook" bekijken, brief, schrijven, elke bewering aan een bron toetsen, on-page afmaken. Status via `Concept` en `Factcheck` naar `Live` na een geslaagde deploy.
3. Per verbetering: alleen wat de trigger vraagt, en een regel in het wijzigingslog met verwacht effect.
4. Bouwen, controleren, pushen, deploy volgen, live checken (zie hierboven).
5. Schrijf in `agent_runs` (dienst `nacht`) wat er live ging, met commit-sha's.

### Ochtenddienst, rond 03:15: controleren en rapporteren
Rollen: architectuurbewaker, GEO- en Umfeld-analist, hoofdredacteur.
1. Controleer de productie-deploy van `main`: status `READY`, alle URL's uit de sitemap live op 200, sitemap compleet, `public.pages` gesynchroniseerd met de laatste commit.
2. Iets stuk? Herstel het of draai de laatste commit van de nachtdienst terug.
3. Evalueer wijzigingen met `evaluatie_op` van vandaag: vergelijk `prestatielog` voor en na, vul `resultaat`. Slechter? Zet terugdraaien op de lijst voor de volgende avond.
4. Op woensdag: GEO-check. Stel in Ahrefs (Brand Radar of SERP-overzicht met AI Overview) vast of ledvervanger.nl geciteerd wordt op de hoofdkeywords met een AI Overview; noteer in `prestatielog` (bron `ahrefs-aio`).
5. Schrijf een korte samenvatting in `agent_runs` (dienst `ochtend`): wat er live ging, wat er beter of slechter werd, wat er open staat voor Guus.

## SEO-specialist: wat is er nodig voor de top 3

Rol: SEO-strateeg. De eerste taak staat in `backlog` (prio 1): onderzoek wat Google beloont en leg het vast in `docs/seo-playbook.md`.

- **Bronnen:** de documentatie van Google Search Central (helpful content, E-E-A-T, page experience en Core Web Vitals, structured data, sitemaps, interne links, spam policies) en de top 5 van de grootste hoofdkeywords in het lopende cluster (opbouw, lengte, tabellen, media, schema, auteurs, backlinks via Ahrefs).
- **Playbook:** per punt de bron, de status op ledvervanger.nl (voldoet, deels, niet) en de actie.
- **Uitvoeren:** elke actie wordt een rij in `backlog` (soort `seo`) en wordt in de nachtdienst uitgevoerd, net als een verbetering. Technische acties (snelheid, schema, interne links, templates) gelden voor alle pagina's tegelijk; tekstacties vallen onder het tempo van regel 9.
- **Herhalen:** werk het playbook elk kwartaal bij met wat er in Google veranderd is en wat de eigen data laat zien.
- **Niet doen:** geen links kopen of ruilen, geen massaal gegenereerde pagina's zonder eigen waarde, geen verborgen tekst of keyword-stuffing. Dat is in strijd met de spam policies en kan de hele site kosten.

## Innovatie: interactieve onderdelen en nieuwe designs

Rollen: productontwikkelaar en ontwerper. Op donderdag gebruikt de nachtdienst zijn ruimte voor één innovatie uit `backlog` (soort `innovatie` of `design`) in plaats van nieuwe pagina's.

- **Ideeën:** elke dienst mag voorstellen toevoegen aan `backlog` (status `Voorstel`) met waarom, aanpak en hoe je het meet. De avonddienst van woensdag kiest er één op basis van zoekvraag, prio en verwachte shop-kliks.
- **Interactief:** een rekenhulp, keuzehulp, vergelijker of meter die een echte vraag beantwoordt. Eerst werkende inhoud zonder JavaScript (tekst of tabel), daarna de interactie erbovenop. Toegankelijk met toetsenbord en schermlezer, en geen gevolgen voor de laadtijd van de rest van de pagina.
- **Design:** binnen `DESIGN.md` (kleuren, typografie, vormregels). Eén onderdeel tegelijk, zoals de artikelkop, de productkaart of het clusterblok, nooit de hele site in één nacht. De kit in `src/assets/` niet aanpassen; overschrijven in `src/css/site.css`.
- **Meten:** elk nieuw onderdeel meldt gebruik via `window.lvTrack('naam', {...})`. Een nieuwe eventnaam vraagt een migratie die de check `event_bekend` op `public.events` uitbreidt (alleen toevoegen, nooit iets weghalen).
- **Evalueren:** na 28 dagen gebruik en shop-kliks vergelijken met daarvoor. Werkt het niet, dan terugdraaien of aanpassen, met de uitkomst in `backlog.resultaat`.

## Triggers voor verbeteringen

Zonder Search Console werken we met eigen data en Ahrefs. Een pagina wordt pas beoordeeld na 8 weken live.

| Trigger | Drempel | Actie |
| --- | --- | --- |
| Bijna top 3 | Hoofdkeyword op positie 4 tot 15 in Ahrefs | Antwoordblok aanscherpen, ontbrekende vragen uit de SERP toevoegen, 2 interne links erbij |
| Daling | Minstens 5 posities lager dan de vorige meting | Eerst de SERP bekijken: intentie, nieuwe concurrent. Dan pas aanpassen |
| Geen bezoek | Minder dan 10 pageviews in 28 dagen, na 8 weken live | Intentie toetsen aan de SERP, samenvoegen voorstellen |
| Weinig doorklik | Shop-kliks gedeeld door pageviews onder de helft van het sitegemiddelde | Productkaart hoger, betere doorlink, duidelijker antwoord |
| AI Overview zonder ons | AI Overview op het hoofdkeyword, wij niet geciteerd | Kortere definitie, tabel, genummerde stappen |
| Verouderd | `updated` ouder dan 12 maanden of een bronfeit veranderd | Herzien en `updated` bijwerken |
| Productdata | Een getoond product of maat bestaat niet meer of is maanden uitverkocht | Tekst en tabel aanpassen aan het actuele aanbod |
