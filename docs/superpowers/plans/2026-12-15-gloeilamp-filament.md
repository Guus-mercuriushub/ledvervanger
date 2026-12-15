# Cluster 9 gloeilamp en filament: bouwplan

> Uitgevoerd door Claude in één sessie (native), op verzoek van Guus direct live (15 dec 2026).

**Doel:** gloeilamp als vierde lamptype, met een vergelijkingsblok gloeilamp ↔ LED-filament (beide gelinkt, stroomkosten per jaar).
**Spec:** `docs/superpowers/specs/2026-12-15-gloeilamp-filament-design.md`

## Vaste waarden
- € 0,30 per kWh, standaard 3 uur per dag; kosten = W × uren × 365 / 1000 × 0,30.
- Wattages en "vervangt" alleen uit GLG-productnamen; paren zoals in de spec.
- Shoplinks via het `shop`-filter, `rel="sponsored noopener"`.

## Taken
1. `src/_data/vergelijk.js`: paren + live GLG (prijs, voorraad, foto) met terugval. Export `{ bron, datum, paren }`.
2. `macros.njk` macro `vergelijk(paar, campagne, blok, datum, compact)`; `reken.js` initialiseert `[data-vergelijk]` ook na klonen (`window.lvVergelijk`); CSS in `site.css`.
3. Vervangwijzer: type `gloeilamp` in `lampen.js`, keuze in `index.njk`, uitkomst + paarblok in `wijzer.js`.
4. Homepage-kop, title, description, menu (`site.js`, `base.njk`), footertekst, `/vervangen/`, JSON-LD-omschrijving.
5. Hub `/gloeilamp-vervangen-door-led/`, `clusters.js`, `llms.txt`.
6. `scripts/glg-export.mjs`: categorieën gloeilamp en filament.
7. Supabase: cluster 9 in `keywords`, beslissing in `beslissingen`; AGENTS.md volgorde.
8. Controle: `npx eleventy`, `npm run check`, `npm run gate`, wijzer in de browser, bedragen nagerekend.
