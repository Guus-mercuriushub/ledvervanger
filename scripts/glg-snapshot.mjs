// Legt de terugval voor de productkaarten vast: per categorie de producten die nu in aanmerking komen (scripts/glg-snapshot.json).
// Draaien: node scripts/glg-snapshot.mjs. Daarna committen. De build schrijft dit bestand nooit zelf.
import fs from "node:fs";
import { catalogus } from "./glg-catalogus.mjs";
import { SETS, kies } from "./kaartregels.mjs";

const c = await catalogus();
const nodig = [...new Set(Object.values(SETS).flatMap((s) => s.cats))];
const mist = nodig.filter((pad) => !c.cats[pad]);
if (mist.length) { console.error(`Niet vastgelegd: GLG gaf geen antwoord voor ${mist.join(", ")}`); process.exit(1); }
const houd = new Set(Object.values(SETS).flatMap((s) => kies(s, c.cats, { max: 8 }).map((p) => p.sku)));
const cats = Object.fromEntries(nodig.map((pad) => [pad, c.cats[pad].filter((p) => houd.has(p.sku)).map(({ fotos, ...p }) => p)]));
const datum = new Date(c.tijd).toLocaleDateString("sv-SE", { timeZone: "Europe/Amsterdam" });
fs.writeFileSync("scripts/glg-snapshot.json", JSON.stringify({ datum, cats }, null, 1) + "\n");
console.log(`Snapshot ${datum}: ${houd.size} producten uit ${nodig.length} categorieën`);
