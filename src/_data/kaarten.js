// Productkaarten: per situatie maximaal drie LED's van Gloeilampgoedkoop om doorheen te swipen.
// Bij elke build komt de catalogus live uit de GraphQL van gloeilampgoedkoop.nl (scripts/glg-catalogus.mjs) en kiezen de regels
// in scripts/kaartregels.mjs de producten: op voorraad, passend, mooiste foto eerst.
// Lukt een categorie niet, dan geldt scripts/glg-snapshot.json. Is er niets op voorraad, dan blijft de link naar de categorie over.
import fs from "node:fs";
import { catalogus } from "../../scripts/glg-catalogus.mjs";
import { SETS, kies, tekst } from "../../scripts/kaartregels.mjs";

const lees = (f) => { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch { return {}; } };

// welke situatie bij welke optie van de vervangwijzer hoort
const WIJZER = {
  "t8-60": "t8-60", "t8-120": "t8-120", "t5-55": "t5-55", "t5-85": "t5-85", "t5-115": "t5-115",
  "g23-7": "g23-7", "g23-9": "g23-9", "g24d1-10": "g24d1-10", "g24d1-13": "g24d1-13", "g24d2-18": "g24d2-18", "g24d3-26": "g24d3-26",
  "2g11-18": "2g11-18", "2g11-36": "2g11-36",
  "gu10-35": "gu10", "gu10-50": "gu10", "gu53-20": "gu53", "gu53-35": "gu53", "gu53-50": "gu53",
  "e27-25": "e27-25", "e27-40": "e27-40", "e27-60": "e27-60", "e27-75": "e27-75", "e14k-25": "e14-25", "e14k-40": "e14-40"
};

const euro = (n) => "€ " + Number(n).toLocaleString("nl-NL", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default async function () {
  const snapshot = lees("scripts/glg-snapshot.json");
  let live = { cats: {}, fouten: {} };
  try { live = await catalogus(); } catch (e) { live.fouten.alles = e.message; }
  const nodig = [...new Set(Object.values(SETS).flatMap((s) => s.cats))];
  const terug = nodig.filter((pad) => !live.cats[pad]);
  const cats = Object.fromEntries(nodig.map((pad) => [pad, live.cats[pad] || snapshot.cats?.[pad] || []]));
  const bron = !terug.length ? "live" : terug.length === nodig.length ? "terugval" : "deels terugval";
  if (terug.length) console.warn(`[kaarten] GLG gaf ${terug.length} van ${nodig.length} categorieën niet; snapshot van ${snapshot.datum || "onbekend"} gebruikt voor ${terug.join(", ")}.`);

  const nu = new Date(), tz = { timeZone: "Europe/Amsterdam" };
  const opties = { scores: lees("src/_data/fotoscore.json"), check: lees("scripts/fotocheck.json"), dag: nu.toLocaleDateString("sv-SE", tz) };
  const inWijzer = new Set(Object.values(WIJZER));
  const sets = {};
  for (const [id, s] of Object.entries(SETS)) {
    const items = kies(s, cats, opties).map((p) => {
      const korting = p.van > p.prijs ? Math.round((1 - p.prijs / p.van) * 100) : 0;
      return { sku: p.sku, ...tekst(p), watt: p.watt || null, prijs: euro(p.prijs), van: korting ? euro(p.van) : null, korting, foto: p.foto || `/img/shop/${s.foto}.webp`, path: p.url };
    });
    sets[id] = { id, items, cat: s.cat, meer: s.meer, label: s.label, wijzer: inWijzer.has(id) };
  }
  // de datum bij de prijs: bij terugval de dag van de snapshot
  const vandaag = nu.toLocaleDateString("nl-NL", { day: "numeric", month: "long", ...tz });
  const datum = bron === "live" ? vandaag : new Date((snapshot.datum || opties.dag) + "T12:00:00").toLocaleDateString("nl-NL", { day: "numeric", month: "long", ...tz });
  console.log(`[kaarten] bron: ${bron}; ${Object.values(sets).filter((s) => s.items.length).length} van ${Object.keys(sets).length} situaties met producten.`);
  return { bron, datum, sets, wijzer: WIJZER };
}
