// Compacte productdata van Gloeilampgoedkoop voor het agentteam, opgehaald via de openbare storefront-GraphQL
// (dezelfde bron als de productkaarten). Draait na de build; schrijft per categorie één klein JSON-bestand:
//   /agent/glg/index.json            -> lijst met categorieën en aantallen
//   /agent/glg/<categorie>.json      -> [{ sku, naam, url, voorraad, prijs, dubbel_url? }]
// Agents lezen deze bestanden in plaats van de Magento-backend te bevragen: één kleine fetch per categorie.
import fs from "node:fs";

const GQL = "https://gloeilampgoedkoop.nl/graphql";
const CATS = [
  "led-tl/t8-led-tl-buizen", "led-tl/t5-led-tl-buizen", "tl/tl-starters", "tl/tl-armaturen", "tl/t8-tl-d-lampen", "tl/t5-lampen",
  "led-pl/led-pl-s-lampen", "led-pl/led-pl-c-lampen", "led-pl/led-pl-l-lampen",
  "led/gu10-spots", "led/gu10-spots/gu10-50mm", "led/inbouwspots-12v-gu4-gu5-3", "led/inbouwspots-12v-gu4-gu5-3/gu5-3-50mm", "toebehoren/halogeen-transformatoren",
  "led/steeklampjes-g4-g9-gy6-35", "led/r7s-led-lampen", "led/standaardlampen", "led/kaarslampen",
  "toebehoren/dimmers", "led/sensorlampen",
  "gloeilampen/standaardlampen", "gloeilampen/kaarslampen", "gloeilampen/kogellampen", "gloeilampen/globelampen", "gloeilampen/kooldraadlampen",
  "led-filament/standaardlampen", "led-filament/kaarslampen", "led-filament/kogellampen", "led-filament/globelampen", "led/kooldraadlampen"
];
const OUT = "_site/agent/glg";

async function cat(path) {
  const items = [];
  for (let page = 1; page <= 10; page++) {
    const query = `{ products(filter:{category_url_path:{eq:"${path}"}}, pageSize:100, currentPage:${page}) { total_count items { sku name url_key url_suffix stock_status price_range { minimum_price { final_price { value } } } } } }`;
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 15000);
    try {
      const r = await fetch(GQL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ query }), signal: ctrl.signal });
      const j = await r.json();
      const p = j?.data?.products;
      if (!p) throw new Error(j?.errors?.[0]?.message || `HTTP ${r.status}`);
      for (const i of p.items) items.push({
        sku: i.sku, naam: i.name, url: `${i.url_key}${i.url_suffix || ".html"}`,
        voorraad: i.stock_status === "IN_STOCK", prijs: i.price_range?.minimum_price?.final_price?.value ?? null
      });
      if (items.length >= p.total_count || !p.items.length) break;
    } finally { clearTimeout(t); }
  }
  return items;
}

try {
  fs.mkdirSync(OUT, { recursive: true });
  const index = { bijgewerkt: new Date().toISOString(), bron: "gloeilampgoedkoop.nl storefront GraphQL", categorieen: [] };
  for (const path of CATS) {
    try {
      const items = await cat(path);
      // Dezelfde url_key bij twee sku's (stand GLG): de shoplink kan op het andere product uitkomen. Alleen markeren, niets wijzigen.
      const teller = {};
      for (const i of items) teller[i.url] = (teller[i.url] || 0) + 1;
      for (const i of items) if (teller[i.url] > 1) i.dubbel_url = true;
      const slug = path.replace(/\//g, "--");
      fs.writeFileSync(`${OUT}/${slug}.json`, JSON.stringify(items));
      index.categorieen.push({ pad: path, bestand: `/agent/glg/${slug}.json`, producten: items.length, op_voorraad: items.filter((i) => i.voorraad).length });
    } catch (e) {
      index.categorieen.push({ pad: path, fout: e.message });
    }
  }
  fs.writeFileSync(`${OUT}/index.json`, JSON.stringify(index));
  console.log(`[glg] ${index.categorieen.filter((c) => !c.fout).length} van ${CATS.length} categorieën geëxporteerd`);
} catch (e) {
  console.warn(`[glg] export mislukt: ${e.message}`);
}
