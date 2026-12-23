// De catalogus van Gloeilampgoedkoop, opgehaald via de openbare storefront-GraphQL (geen inlog, alleen lezen).
// Eén keer per build: src/_data/kaarten.js haalt hem op en bewaart hem in .cache/, scripts/glg-export.mjs leest die cache.
// Lukt een categorie niet, dan vallen de productkaarten terug op scripts/glg-snapshot.json (zie scripts/glg-snapshot.mjs).
import fs from "node:fs";

const GQL = "https://gloeilampgoedkoop.nl/graphql";
const CACHE = ".cache/glg-catalogus.json", MAX_LEEFTIJD = 15 * 60 * 1000;
export const CATS = [
  "led-tl/t8-led-tl-buizen", "led-tl/t5-led-tl-buizen", "tl/tl-starters", "tl/tl-armaturen", "tl/t8-tl-d-lampen", "tl/t5-lampen",
  "led-pl/led-pl-s-lampen", "led-pl/led-pl-c-lampen", "led-pl/led-pl-l-lampen",
  "led/gu10-spots", "led/gu10-spots/gu10-50mm", "led/inbouwspots-12v-gu4-gu5-3", "led/inbouwspots-12v-gu4-gu5-3/gu5-3-50mm", "toebehoren/halogeen-transformatoren",
  "led/steeklampjes-g4-g9-gy6-35", "led/r7s-led-lampen", "led/standaardlampen", "led/kaarslampen",
  "toebehoren/dimmers", "led/sensorlampen",
  "gloeilampen/standaardlampen", "gloeilampen/kaarslampen", "gloeilampen/kogellampen", "gloeilampen/globelampen", "gloeilampen/kooldraadlampen",
  "led-filament/standaardlampen", "led-filament/kaarslampen", "led-filament/kogellampen", "led-filament/globelampen", "led/kooldraadlampen"
];
const KENMERKEN = ["glg_lampvoet", "glg_lampvorm", "glg_kleurtemperatuur_kelvin", "glg_wattage", "glg_wattage_oud", "glg_lichtstroom_lumen", "glg_dimbaarnieuw", "glg_voltage", "stuks_in_verpakking", "manufacturer"];
const AFWERKING = ["helder", "mat", "goud", "rookglas", "opaal", "amber", "titanium"];

const isPlaceholder = (u) => !u || /placeholder/i.test(u);
const getal = (s) => { const m = /^(\d+(?:[.,]\d+)?)(?:\s?W)?$/.exec(String(s ?? "").trim()); return m ? Number(m[1].replace(",", ".")) : null; };
const uitNaam = (naam, re) => { const m = re.exec(naam); return m ? Number(m[1].replace(",", ".")) : null; };

// Van GraphQL naar een compact product. Een kenmerk dat GLG niet eenduidig geeft (zoals "15-25 watt") blijft weg.
function product(i) {
  let a = {};
  try { a = JSON.parse(i.dynamicAttributes || "{}"); } catch {}
  const k = (n) => a[n + "_label"] || null;
  const delen = i.name.split("|").map((x) => x.trim());
  const fotos = [i.small_image?.url, ...(i.media_gallery || []).slice().sort((x, y) => x.position - y.position).map((m) => m.url)].filter((u) => !isPlaceholder(u));
  const voet = /\b(E27|E14|E12|E10|B22d|Ba15d|GU10|GU5[.,]3|GX53|G24d-\d|G24q-\d|G23|2G11|GY6[.,]35|G4|G9|G13|G5|R7s)\b/i.exec(k("glg_lampvoet") || "") || /\b(E27|E14|GU10|GU5[.,]3|G24d-\d|G23|2G11|G4|G9|R7s)\b/i.exec(i.name);
  const prijs = i.price_range?.minimum_price;
  const p = {
    sku: i.sku, naam: i.name, url: `${i.url_key}${i.url_suffix || ".html"}`,
    voorraad: i.stock_status === "IN_STOCK", prijs: prijs?.final_price?.value ?? null, van: prijs?.regular_price?.value ?? null,
    foto: fotos[0] || null, fotos: [...new Set(fotos)].slice(0, 3), fotos_aantal: new Set(fotos).size,
    merk: k("manufacturer"), fitting: voet ? voet[1].replace(",", ".") : null, vorm: k("glg_lampvorm"),
    kelvin: (k("glg_kleurtemperatuur_kelvin") || "").replace(/K$/, "") || null,
    watt: uitNaam(i.name, /(?:^|[|\s])(\d+(?:[.,]\d+)?)\s?W\b(?!\))/) ?? getal(k("glg_wattage")),
    vervangt: uitNaam(i.name, /vervangt (\d+(?:[.,]\d+)?)\s?W/i) ?? getal(k("glg_wattage_oud")),
    lumen: uitNaam(i.name, /(\d+)\s?(?:lm|lumen)\b/i) ?? getal(k("glg_lichtstroom_lumen")),
    dimbaar: k("glg_dimbaarnieuw"), volt: k("glg_voltage"), lengte: uitNaam(i.name, /(\d+)\s?cm\b/),
    afwerking: AFWERKING.find((x) => delen.some((d) => d.toLowerCase().split(/\s+/).includes(x))) || null,
    stuks: uitNaam(i.name, /\b(\d+)(?:x\s| stuks)/i) ?? (Number(k("stuks_in_verpakking")) || 1)
  };
  return Object.fromEntries(Object.entries(p).filter(([, v]) => v !== null));
}

async function categorie(pad) {
  const items = [];
  for (let page = 1; page <= 10; page++) {
    const query = `{ products(filter:{category_url_path:{eq:"${pad}"}}, pageSize:100, currentPage:${page}) { total_count items { sku name url_key url_suffix stock_status small_image { url } media_gallery { url position } price_range { minimum_price { regular_price { value } final_price { value } } } dynamicAttributes(fields:${JSON.stringify(KENMERKEN)}) } } }`;
    const r = await fetch(GQL, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ query }), signal: AbortSignal.timeout(15000) });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const j = await r.json(), p = j?.data?.products;
    if (!p) throw new Error(j?.errors?.[0]?.message || "geen producten in het antwoord");
    items.push(...p.items.filter(Boolean).map(product));
    if (items.length >= p.total_count || !p.items.length) break;
  }
  if (!items.length) throw new Error("lege categorie");
  // Dezelfde url_key bij twee sku's (stand GLG): de shoplink kan op het andere product uitkomen. Alleen markeren.
  const teller = {};
  for (const i of items) teller[i.url] = (teller[i.url] || 0) + 1;
  for (const i of items) if (teller[i.url] > 1) i.dubbel_url = true;
  return items;
}

// -> { tijd, cats: { pad: [product] }, fouten: { pad: melding } }
export async function catalogus() {
  try {
    const c = JSON.parse(fs.readFileSync(CACHE, "utf8"));
    if (Date.now() - Date.parse(c.tijd) < MAX_LEEFTIJD) return c;
  } catch {}
  const uit = { tijd: new Date().toISOString(), cats: {}, fouten: {} };
  const wacht = [...CATS];
  let mislukt = 0;
  await Promise.all([1, 2, 3, 4].map(async () => {
    while (wacht.length) {
      const pad = wacht.shift();
      // GLG onbereikbaar: na vier fouten zonder één succes niet elke categorie laten aflopen
      if (mislukt >= 4 && !Object.keys(uit.cats).length) { uit.fouten[pad] = "overgeslagen, GLG niet bereikbaar"; continue; }
      try { uit.cats[pad] = await categorie(pad); } catch (e) { mislukt++; uit.fouten[pad] = e.message; }
    }
  }));
  if (!Object.keys(uit.fouten).length) {
    try { fs.mkdirSync(".cache", { recursive: true }); fs.writeFileSync(CACHE, JSON.stringify(uit)); } catch {}
  }
  return uit;
}
