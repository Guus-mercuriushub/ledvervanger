// Productkaarten: per situatie maximaal drie LED's van Gloeilampgoedkoop om doorheen te swipen.
// De keuze en volgorde per situatie staan hier vast (naam en regel komen uit de productnamen van GLG).
// Prijs, van-prijs, voorraad, foto en link komen bij elke build live uit de GraphQL van gloeilampgoedkoop.nl.
// Lukt dat niet, dan gelden de vastgelegde waarden hieronder (stand 15 dec 2026).
// Een product dat niet op voorraad is valt weg; het volgende in de lijst schuift door.

const GQL = "https://gloeilampgoedkoop.nl/graphql";
const MEDIA = "https://gloeilampgoedkoop.nl/media/catalog/product/cache/74c1057f7991b4edb2bc7bdaa94de933";

// sku: { naam, regel, t: terugval [van-prijs, prijs, op voorraad, url_key, foto] }
const P = {
  // T8, 60 cm
  "700005": { naam: "Lighto LED TL-buis T8, 60 cm, 9 W", regel: "Warm wit (830), 990 lumen, vervangt 18 W", t: [2.05, 2.05, true, "lighto-led-tl-buis-t8-9w-110lm-60cm-830-warm-wit-vervangt-18w-tl-buis-conventioneel-em", "/6/0/6097716434483.png"] },
  "700007": { naam: "Lighto LED TL-buis T8, 60 cm, 9 W", regel: "Daglicht (865), 990 lumen, vervangt 18 W", t: [2.05, 2.05, true, "lighto-led-tl-buis-t8-9w-110lm-60cm-865-daglicht-vervangt-18w-tl-buis-conventioneel-em", "/6/0/6097715873894.png"] },
  "700011": { naam: "Lighto LED TL-buis T8, 60 cm, 9 W", regel: "Warm wit (830), 1440 lumen: meer licht, vervangt 18 W", t: [3.4, 3.4, true, "lighto-led-tl-buis-t8-9w-160lm-60cm-830-warm-wit-vervangt-18w-tl-buis-conventioneel-em", "/6/0/6097729193179.png"] },
  "700006": { naam: "Lighto LED TL-buis T8, 60 cm, 9 W", regel: "Koel wit (840), 990 lumen, vervangt 18 W", t: [2.05, 2.05, false, "lighto-led-tl-buis-t8-9w-110lm-60cm-840-koel-wit-vervangt-18w-tl-buis-conventioneel-em", "/6/0/6097722687613.png"] },
  // T8, 120 cm
  "700008": { naam: "Lighto LED TL-buis T8, 120 cm, 18 W", regel: "Warm wit (830), 1980 lumen, vervangt 36 W", t: [2.2, 2.2, true, "lighto-led-tl-buis-t8-18w-110lm-120cm-830-warm-wit-vervangt-36w-tl-buis-conventioneel-em", "/6/0/6097721175104.png"] },
  "700014": { naam: "Lighto LED TL-buis T8, 120 cm, 18 W", regel: "Warm wit (830), 2880 lumen: meer licht, vervangt 36 W", t: [4.25, 4.25, true, "lighto-led-tl-buis-t8-18w-160lm-120cm-830-warm-wit-vervangt-36w-tl-buis-conventioneel-em", "/6/0/6097722245240.png"] },
  "700015": { naam: "Lighto LED TL-buis T8, 120 cm, 18 W", regel: "Koel wit (840), 2880 lumen, vervangt 36 W", t: [4.25, 4.25, true, "lighto-led-tl-buis-t8-18w-160lm-120cm-840-koel-wit-vervangt-36w-tl-buis-conventioneel-em", "/6/0/6097725545538.png"] },
  "700009": { naam: "Lighto LED TL-buis T8, 120 cm, 18 W", regel: "Koel wit (840), 1980 lumen, vervangt 36 W", t: [2.2, 2.2, false, "lighto-led-tl-buis-t8-18w-110lm-120cm-840-koel-wit-vervangt-36w-tl-buis-conventioneel-em", "/6/0/6097724197127.png"] },
  "700010": { naam: "Lighto LED TL-buis T8, 120 cm, 18 W", regel: "Daglicht (865), 1980 lumen, vervangt 36 W", t: [2.2, 2.2, false, "lighto-led-tl-buis-t8-18w-110lm-120cm-865-daglicht-vervangt-36w-tl-buis-conventioneel-em", "/6/0/6097740739745.png"] },
  // T5, op netspanning
  "700029": { naam: "Lighto LED TL-buis T5, 85 cm, 12 W", regel: "Warm wit (830), 1320 lumen, vervangt 21 W", t: [2.85, 2.85, true, "lighto-led-tl-buis-t5-12w-110lm-90cm-830-warm-wit-vervangt-21w-tl-buis-conventioneel-em", "/6/0/6097726262250.png"] },
  "700030": { naam: "Lighto LED TL-buis T5, 85 cm, 12 W", regel: "Koel wit (840), 1320 lumen, vervangt 21 W", t: [2.85, 2.85, true, "lighto-led-tl-buis-t5-12w-110lm-90cm-840-koel-wit-vervangt-21w-tl-buis-conventioneel-em", "/6/0/6097728228278.png"] },
  "700031": { naam: "Lighto LED TL-buis T5, 85 cm, 12 W", regel: "Daglicht (865), 1320 lumen, vervangt 21 W", t: [2.85, 2.85, true, "lighto-led-tl-buis-t5-12w-110lm-90cm-865-daglicht-vervangt-21w-tl-buis-conventioneel-em", "/6/0/6097715468472.png"] },
  "700032": { naam: "Lighto LED TL-buis T5, 115 cm, 18 W", regel: "Warm wit (830), 1980 lumen, vervangt 28 W", t: [3, 3, true, "lighto-led-tl-buis-t5-18w-110lm-120cm-830-warm-wit-vervangt-28w-tl-buis-conventioneel-em", "/6/0/6097733882830EVO-CAB1800-SW.png"] },
  "700033": { naam: "Lighto LED TL-buis T5, 115 cm, 18 W", regel: "Koel wit (840), 1980 lumen, vervangt 28 W", t: [3, 3, true, "lighto-led-tl-buis-t5-18w-110lm-120cm-840-koel-wit-vervangt-28w-tl-buis-conventioneel-em", "/6/0/6097732956907.png"] },
  "700034": { naam: "Lighto LED TL-buis T5, 115 cm, 18 W", regel: "Daglicht (865), 1980 lumen, vervangt 28 W", t: [3, 3, true, "lighto-led-tl-buis-t5-18w-110lm-120cm-865-daglicht-vervangt-28w-tl-buis-conventioneel-em", "/6/0/6097719574544.png"] },
  // PL-S, G23
  "700103": { naam: "Lighto LED PL-S, G23, 3,5 W", regel: "Warm wit (830), 400 lumen, vervangt 7 W", t: [5.37, 4.84, true, "pls0g23-3-5w-400lm-3000k-220-240v-pf0-5-g23", "/l/i/lighto-pl-s-g23-3-5w-3000k-groot.jpg"] },
  "700104": { naam: "Lighto LED PL-S, G23, 3,5 W", regel: "Neutraal wit (840), 400 lumen, vervangt 7 W", t: [5.37, 4.84, true, "pls0g23-3-5w-400lm-4000k-220-240v-pf0-5-g23", "/l/i/lighto-pl-s-g23-3-5w-groot.png"] },
  "700102": { naam: "Lighto LED PL-S, G23, 3,5 W", regel: "Extra warm wit (827), 400 lumen, vervangt 7 W", t: [5.37, 4.84, true, "pls0g23-3-5w-400lm-2700k-220-240v-pf0-5-g23", "/l/i/lighto-pl-s-g23-3-5w-2700k-groot.jpg"] },
  "700106": { naam: "Lighto LED PL-S, G23, 5 W", regel: "Warm wit (830), 550 lumen, vervangt 9 W", t: [4.95, 4.45, true, "pls0g23-5w-550lm-3000k-220-240v-pf0-5-g23", "/l/i/lighto-pl-s-g23-5w-3000k-groot.jpg"] },
  "700107": { naam: "Lighto LED PL-S, G23, 5 W", regel: "Neutraal wit (840), 550 lumen, vervangt 9 W", t: [4.95, 4.45, true, "pls0g23-5w-550lm-4000k-220-240v-pf0-5-g23", "/l/i/lighto-pl-s-g23-5w-4000k-groot.jpg"] },
  "700105": { naam: "Lighto LED PL-S, G23, 5 W", regel: "Extra warm wit (827), 550 lumen, vervangt 9 W", t: [4.95, 4.45, true, "pls0g23-5w-550lm-2700k-220-240v-pf0-5-g23", "/l/i/lighto-pl-s-g23-5w-2700k-groot.jpg"] },
  // PL-C, G24d
  "700111": { naam: "Lighto LED PL-C, G24d-1, 4,5 W", regel: "Warm wit (830), 500 lumen, vervangt 10 W", t: [3.98, 3.58, true, "plc0g24d-1-4-5w-500lm-3000k-220-240v-pf0-5-g24d-1", "/l/i/lighto-pl-c-g24d-foto6-groot.jpg"] },
  "700112": { naam: "Lighto LED PL-C, G24d-1, 4,5 W", regel: "Neutraal wit (840), 500 lumen, vervangt 10 W", t: [3.98, 3.58, true, "plc0g24d-1-4-5w-500lm-4000k-220-240v-pf0-5-g24d-1", "/l/i/lighto-pl-c-g24d-groot.jpg"] },
  "700113": { naam: "Lighto LED PL-C, G24d-1, 6,5 W", regel: "Warm wit (830), 720 lumen, vervangt 13 W", t: [3.25, 2.93, true, "plc0g24d-1-6-5w-720lm-3000k-220-240v-pf0-5-g24d-1", "/l/i/lighto-pl-c-g24d-foto4-groot.jpg"] },
  "700114": { naam: "Lighto LED PL-C, G24d-1, 6,5 W", regel: "Neutraal wit (840), 720 lumen, vervangt 13 W", t: [3.25, 2.93, true, "plc0g24d-1-6-5w-720lm-4000k-220-240v-pf0-5-g24d-1", "/l/i/lighto-pl-c-g24d-foto8-groot.jpg"] },
  "700116": { naam: "Lighto LED PL-C, G24d-2, 6,5 W", regel: "Neutraal wit (840), 720 lumen, vervangt 18 W", t: [4.46, 4.02, true, "plc0g24d-2-6-5w-720lm-4000k-220-240v-pf0-5-g24d-2", "/l/i/lighto-pl-c-g24d-foto3-groot.jpg"] },
  "700115": { naam: "Lighto LED PL-C, G24d-2, 6,5 W", regel: "Warm wit (830), 720 lumen", t: [4.46, 4.02, true, "plc0g24d-2-6-5w-720lm-3000k-220-240v-pf0-5-g24d-2", "/l/i/lighto-pl-c-g24d-foto2-groot.jpg"] },
  "700117": { naam: "Lighto LED PL-C, G24d-3, 9 W", regel: "Warm wit (830), 1000 lumen, vervangt 26 W", t: [5.07, 4.56, true, "plc0g24d-3-9w-1000lm-3000k-220-240v-pf0-5-g24d-3lighto", "/l/i/lighto-pl-c-g24d-foto5-groot.jpg"] },
  "700118": { naam: "Lighto LED PL-C, G24d-3, 9 W", regel: "Neutraal wit (840), 1000 lumen, vervangt 26 W", t: [5.07, 4.56, true, "plc0g24d-3-9w-1000lm-3000k-220-240v-pf0-5-g24d-3", "/l/i/lighto-pl-c-g24d-foto7-groot.jpg"] },
  // PL-L, 2G11
  "700094": { naam: "Lighto LED PL-L, 2G11, 8 W", regel: "Warm wit (830), 1000 lumen, vervangt 18 W", t: [6.88, 6.2, true, "pll02g11-8w-1000lm-3000k-220-240v-pf0-5-2g11", "/l/i/lighto-pl-l-2g11-8w-3000k-groot.jpg"] },
  "700095": { naam: "Lighto LED PL-L, 2G11, 8 W", regel: "Neutraal wit (840), 1000 lumen, vervangt 18 W", t: [6.88, 6.2, true, "pll02g11-8w-1000lm-4000k-220-240v-pf0-5-2g11", "/l/i/lighto-pl-l-2g11-8w-4000k-groot.jpg"] },
  "700098": { naam: "Lighto LED PL-L, 2G11, 16,5 W", regel: "Warm wit (830), 2100 lumen, vervangt 36 W", t: [11.11, 9.99, true, "pll02g11-16-5w-2100lm-3000k-220-240v-pf0-5-2g11", "/l/i/lighto-pl-l-2g11-foto3-groot.jpg"] },
  "700099": { naam: "Lighto LED PL-L, 2G11, 16,5 W", regel: "Neutraal wit (840), 2100 lumen, vervangt 36 W", t: [11.11, 9.99, true, "pll02g11-16-5w-2100lm-4000k-220-240v-pf0-5-2g11", "/l/i/lighto-pl-l-2g11-foto5-groot.jpg"] },
  // GU10, 230 V
  "700249": { naam: "Lighto LED-spot GU10, 4 W", regel: "Warm wit (2700 K), net als je oude halogeenspot", t: [2.33, 1.79, true, "gu10-28c-4w-345lm-2700k-220-240v-36-gu10-pa-pc", "/6/0/6097732683605.jpg"] },
  "700250": { naam: "Lighto LED-spot GU10, 4 W", regel: "Neutraal wit (4000 K), frisser licht", t: [2.33, 1.79, true, "gu10-28c-4w-345lm-4000k-220-240v-36-gu10-pa-pc", "/6/0/6097716252223.jpg"] },
  "700263": { naam: "Lighto slimme LED-spot GU10, 4,9 W", regel: "Lichtkleur instelbaar van 1800 tot 6500 K, via Matter", t: [6.99, 5.49, true, "slimme-led-par16-gu10-700263", "/0/1/01_hero_par16-gu10-warm-cool_1-pack_nl-be.jpg"] },
  "532770": { naam: "Philips LED-spot GU10, 4,6 W", regel: "Mat glas, warm wit", t: [3.7, 3.7, true, "philips-led-spot-230v-4-6w-vervangt-50w-gu10-50mm-2700-warm-wit", "/5/3/532760_1_df25.jpg"] },
  // GU5.3, 12 V
  "302133": { naam: "Lighto LED-spot GU5.3, 7 W", regel: "Helder, 50 mm, op 12 V", t: [3.85, 3.85, true, "302133", "/6/0/6090312619629_efc8.jpg"] },
  "532860": { naam: "Philips LED-spot GU5.3, 3 W", regel: "Helder, warm wit, op 12 V", t: [6.5, 6.5, true, "philips-spot-led-12v-3w-vervangt-20w-gu5-3-50mm-warm-wit", "/5/3/532860_6bf0.jpg"] },
  "145060": { naam: "Bailey LED-spot GU5.3, 4,5 W", regel: "50 mm, op 12 V", t: [6.69, 6.69, true, "145060", "/1/4/145060_0a33.jpg"] }
};

// situatie: { skus (voorkeursvolgorde), cat (categorie als niets op voorraad is), foto (eigen packshot als GLG geen foto geeft) }
const SETS = {
  "t8-60": { skus: ["700005", "700007", "700011", "700006"], cat: "led-tl/t8-led-tl-buizen.html", foto: "led-t8" },
  "t8-120": { skus: ["700008", "700014", "700015", "700009", "700010"], cat: "led-tl/t8-led-tl-buizen.html", foto: "led-t8" },
  "t5-85": { skus: ["700029", "700030", "700031"], cat: "led-tl/t5-led-tl-buizen.html", foto: "led-t5" },
  "t5-115": { skus: ["700032", "700033", "700034"], cat: "led-tl/t5-led-tl-buizen.html", foto: "led-t5" },
  "g23-7": { skus: ["700103", "700104", "700102"], cat: "led-pl/led-pl-s-lampen.html", foto: "led-pl-s" },
  "g23-9": { skus: ["700106", "700107", "700105"], cat: "led-pl/led-pl-s-lampen.html", foto: "led-pl-s" },
  "g24d1-10": { skus: ["700111", "700112"], cat: "led-pl/led-pl-c-lampen.html", foto: "led-pl-c" },
  "g24d1-13": { skus: ["700113", "700114"], cat: "led-pl/led-pl-c-lampen.html", foto: "led-pl-c" },
  "g24d2-18": { skus: ["700116", "700115"], cat: "led-pl/led-pl-c-lampen.html", foto: "led-pl-c" },
  "g24d3-26": { skus: ["700117", "700118"], cat: "led-pl/led-pl-c-lampen.html", foto: "led-pl-c" },
  "2g11-18": { skus: ["700094", "700095"], cat: "led-pl/led-pl-l-lampen.html", foto: "led-pl-l" },
  "2g11-36": { skus: ["700098", "700099"], cat: "led-pl/led-pl-l-lampen.html", foto: "led-pl-l" },
  "gu10": { skus: ["700249", "700250", "700263", "532770"], cat: "led/gu10-spots.html", foto: "led-gu10" },
  "gu53": { skus: ["302133", "532860", "145060"], cat: "led/inbouwspots-12v-gu4-gu5-3/gu5-3-50mm.html", foto: "led-gu53" }
};

// welke situatie bij welke optie van de vervangwijzer hoort
const WIJZER = {
  "t8-60": "t8-60", "t8-120": "t8-120", "t5-85": "t5-85", "t5-115": "t5-115",
  "g23-7": "g23-7", "g23-9": "g23-9", "g24d1-10": "g24d1-10", "g24d1-13": "g24d1-13", "g24d2-18": "g24d2-18", "g24d3-26": "g24d3-26",
  "2g11-18": "2g11-18", "2g11-36": "2g11-36",
  "gu10-35": "gu10", "gu10-50": "gu10", "gu53-20": "gu53", "gu53-35": "gu53", "gu53-50": "gu53"
};

// GLG kan niet op sku filteren, wel op url_key; het antwoord wordt daarna per sku gelezen
async function live(keys) {
  const query = `{ products(filter:{url_key:{in:${JSON.stringify(keys)}}}, pageSize:${keys.length + 10}) { items { sku url_key url_suffix stock_status small_image { url } price_range { minimum_price { regular_price { value } final_price { value } } } } } }`;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 10000);
  try {
    const r = await fetch(GQL, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ query }), signal: ctrl.signal });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const j = await r.json();
    const items = j?.data?.products?.items;
    if (!Array.isArray(items) || !items.length) throw new Error("geen producten in het antwoord");
    return Object.fromEntries(items.map((i) => [i.sku, i]));
  } finally { clearTimeout(timer); }
}

const euro = (n) => "€ " + Number(n).toLocaleString("nl-NL", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const isPlaceholder = (u) => !u || /placeholder/i.test(u);

export default async function () {
  const alle = Object.keys(P);
  let bron = "live", data = {};
  try { data = await live([...new Set(alle.map((sku) => P[sku].t[3]))]); }
  catch (e) { bron = "terugval"; console.warn(`[kaarten] GLG niet bereikbaar (${e.message}); vastgelegde prijzen en voorraad gebruikt.`); }

  const vandaag = new Date().toLocaleDateString("nl-NL", { day: "numeric", month: "long", timeZone: "Europe/Amsterdam" });
  const sets = {};
  for (const [id, s] of Object.entries(SETS)) {
    const items = [];
    for (const sku of s.skus) {
      const p = P[sku], d = data[sku];
      const [tVan, tPrijs, tVoorraad, tKey, tFoto] = p.t;
      const voorraad = d ? d.stock_status === "IN_STOCK" : (bron === "live" ? false : tVoorraad);
      if (!voorraad) continue;
      const van = d ? d.price_range.minimum_price.regular_price.value : tVan;
      const prijs = d ? d.price_range.minimum_price.final_price.value : tPrijs;
      const key = d ? d.url_key : tKey;
      const suffix = d?.url_suffix || ".html";
      const fotoGlg = d && !isPlaceholder(d.small_image?.url) ? d.small_image.url : (tFoto ? MEDIA + tFoto : null);
      const korting = van > prijs ? Math.round((1 - prijs / van) * 100) : 0;
      items.push({
        sku, naam: p.naam, regel: p.regel,
        prijs: euro(prijs), van: korting ? euro(van) : null, korting,
        foto: fotoGlg || `/img/shop/${s.foto}.webp`,
        path: key ? `${key}${suffix}` : s.cat
      });
      if (items.length === 3) break;
    }
    sets[id] = { id, items, cat: s.cat };
  }
  console.log(`[kaarten] bron: ${bron}; ${Object.values(sets).filter((s) => s.items.length).length} van ${Object.keys(sets).length} situaties met producten.`);
  return { bron, datum: vandaag, sets, wijzer: WIJZER };
}
