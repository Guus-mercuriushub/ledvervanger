// Compacte productdata van Gloeilampgoedkoop voor het agentteam, uit dezelfde catalogus als de productkaarten
// (scripts/glg-catalogus.mjs, openbare storefront-GraphQL). Draait na de build; schrijft per categorie één JSON-bestand:
//   /agent/glg/index.json            -> lijst met categorieën en aantallen
//   /agent/glg/<categorie>.json      -> [{ sku, naam, url, voorraad, prijs, van, foto, fotos, fitting, vorm, kelvin, watt, vervangt,
//                                          lumen, dimbaar, volt, lengte, afwerking, stuks, merk, dubbel_url? }]; wat GLG niet geeft ontbreekt
// Agents lezen deze bestanden in plaats van de Magento-backend te bevragen: één kleine fetch per categorie.
import fs from "node:fs";
import { CATS, catalogus } from "./glg-catalogus.mjs";

const OUT = "_site/agent/glg";

try {
  fs.mkdirSync(OUT, { recursive: true });
  const data = await catalogus();
  const index = { bijgewerkt: new Date().toISOString(), bron: "gloeilampgoedkoop.nl storefront GraphQL", categorieen: [] };
  for (const path of CATS) {
    const items = data.cats[path];
    if (!items) { index.categorieen.push({ pad: path, fout: data.fouten[path] || "geen antwoord" }); continue; }
    const slug = path.replace(/\//g, "--");
    fs.writeFileSync(`${OUT}/${slug}.json`, JSON.stringify(items));
    index.categorieen.push({ pad: path, bestand: `/agent/glg/${slug}.json`, producten: items.length, op_voorraad: items.filter((i) => i.voorraad).length });
  }
  fs.writeFileSync(`${OUT}/index.json`, JSON.stringify(index));
  console.log(`[glg] ${index.categorieen.filter((c) => !c.fout).length} van ${CATS.length} categorieën geëxporteerd`);
} catch (e) {
  console.warn(`[glg] export mislukt: ${e.message}`);
}
