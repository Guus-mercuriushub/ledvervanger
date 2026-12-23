// Maakt zoek-index.json uit de pagina's zelf. In de site hoort dit in de build te draaien, zodat een nieuwe gids meteen vindbaar is.
import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module";
const R = path.resolve(import.meta.dirname, "../.."), yaml = createRequire(R + "/package.json")("js-yaml"); process.chdir(R);
const kaal = (s) => String(s).replace(/<[^>]+>/g, "").replace(/\{\{.*?\}\}/g, "").replace(/\s+/g, " ").trim();
const paginas = [], vragen = [];
for (const f of fs.readdirSync(R + "/src").filter((f) => f.endsWith(".njk"))) {
  const m = /^---\n([\s\S]*?)\n---/.exec(fs.readFileSync(`${R}/src/${f}`, "utf8")); if (!m) continue;
  const d = yaml.load(m[1]); if (d.layout !== "article.njk") continue;
  paginas.push({ u: d.permalink, t: kaal(d.h1), l: kaal(d.lead), k: d.keyword });
  for (const v of d.faq || []) if (!/\{\{|\{%/.test(v.v + v.a)) vragen.push({ u: d.permalink, v: kaal(v.v), a: kaal(v.a) });
}
const { default: begrippen } = await import(R + "/src/_data/begrippen.js");
const lijst = begrippen.begrippen || begrippen.lijst || Object.values(begrippen).find(Array.isArray) || begrippen;
for (const b of lijst) if (!b.artikel) paginas.push({ u: b.href, s: b.slug, t: b.term, l: kaal(b.kort), k: (b.alias || []).join(" "), kb: 1 });
const plek = { woonkamer: "Woonkamer", keuken: "Keuken", badkamer: "Badkamer", gang: "Gang en hal", garage: "Garage", schuur: "Schuur", zolder: "Zolder", hobby: "Hobbyruimte" };
for (const [id, n] of Object.entries(plek)) paginas.push({ u: `/per-plek-in-huis/#${id}`, t: `Welke lamp zit er in de ${n.toLowerCase()}?`, l: "", k: n });
// Per situatie uit de vervangwijzer: oud en nieuw wattage, en het eerste product op voorraad (zelfde regels als src/_data/kaarten.js)
const { default: lampen } = await import(R + "/src/_data/lampen.js"), { SETS, kies, tekst: tk } = await import(R + "/scripts/kaartregels.mjs"), snap = JSON.parse(fs.readFileSync(R + "/scripts/glg-snapshot.json"));
const euro = (n) => "€ " + n.toLocaleString("nl-NL", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const verg = await (await import(R + "/src/_data/vergelijk.js")).default(), alle = new Map(Object.values(snap.cats).flat().map((p) => [p.sku, p]));
const kaart = (p) => p && { ...tk(p), prijs: euro(p.prijs), foto: p.foto, url: p.url, sku: p.sku };
// GU10: een glazen spot, geen witte (keuze Guus). 700121 staat nog niet in de snapshot; gegevens van de productpagina, 23 december 2026.
const GLAS = { naam: "Lighto LED-spot GU10, 4 W", regel: "Glas, warm wit (2700 K), 345 lumen", prijs: "€ 1,99", foto: "https://gloeilampgoedkoop.nl/media/catalog/product/cache/5cf0cd67d985c5a2729a2007397294b6/1/7/1790239451_gu10_spot_45_7.png", url: "gu10-9-4w-345lm-2700k-220-240v-36-gu10-glas.html", sku: "700121" };
const VAST = { "gu10-35": GLAS, "gu10-50": GLAS, "gu53-20": kaart(alle.get("145060")), "gu53-35": kaart(alle.get("145060")), "gu53-50": kaart(alle.get("302133")) };
const situaties = {};
for (const [soort, g] of Object.entries(lampen)) for (const o of g.opties) if (o.id !== "klein") {
  const s = SETS[o.id], led = o.paar && verg.paren[o.paar]?.led;
  const p = VAST[o.id] || (led ? { naam: led.naam, regel: `Vervangt ${led.vervangt} W`, prijs: led.prijs, foto: led.foto, url: led.path, sku: led.sku } : s && kaart(kies(s, snap.cats, { max: 1 })[0]));
  situaties[o.id] = { soort, code: o.code, maat: o.maat, oud: o.oudW, nieuw: o.nieuwW, ca: !!o.schatting, cat: o.path, p };
}
// Maten die bestaan maar geen LED-buis hebben (tabel op /led-tl-buis-maten/)
situaties["t8-45"] = { soort: "tl", code: "T8", maat: "45 cm", oud: 15, nieuw: null, cat: "led-tl.html" };
situaties["t8-90"] = { soort: "tl", code: "T8", maat: "90 cm", oud: 30, nieuw: null, cat: "led-tl.html" };
// Gewone woorden uit de gidsen die op een vakwoord lijken: die mag de zoeker nooit als tikfout zien
const { sleutel, afstand } = await import("./zoek.js"), { BEGRIPPEN } = await import("./woorden.js");
const vak = new Set(Object.values(BEGRIPPEN).join(" ").split(" ").map(sleutel)), tekst = fs.readdirSync(R + "/src").filter((f) => f.endsWith(".njk")).map((f) => fs.readFileSync(`${R}/src/${f}`, "utf8").replace(/<[^>]+>|\{[{%].*?[%}]\}/g, " ")).join(" ").toLowerCase();
const gewoon = [...new Set(tekst.match(/(?<![\w./-])[a-z]{4,14}(?![\w/-])/g))].filter((w) => { const k = sleutel(w); return !vak.has(k) && [...vak].some((v) => v.length > 3 && afstand(k, v, 2) <= 2); }).sort();
fs.writeFileSync(import.meta.dirname + "/zoek-index.json", JSON.stringify({ paginas, vragen, gewoon, situaties, datum: snap.datum }));
console.log(paginas.length, "pagina's,", vragen.length, "vragen,", gewoon.length, "gewone woorden,", (fs.statSync(import.meta.dirname + "/zoek-index.json").size / 1024).toFixed(0), "kB");
