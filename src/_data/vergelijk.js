// Vergelijkingsblok "gloeilamp of LED": per paar een gloeilamp en een LED-filamentlamp met dezelfde fitting en vorm.
// Wattages en "vervangt X W" komen uit de productnamen van Gloeilampgoedkoop (GraphQL, 15 dec 2026).
// Prijs, voorraad, foto en link komen bij elke build live uit de GraphQL van gloeilampgoedkoop.nl; lukt dat niet,
// dan gelden de vastgelegde waarden hieronder. Is een van beide niet op voorraad, dan valt het paar weg.
// Niet opgenomen (naam en url spreken elkaar tegen): Philips 533155 ("7W", url "6w") en Philips 533130 ("E14", url "e27").
// Ook niet: kooldraad globe 439454 (60 W, 170 lumen) naast Bailey 80100035392 ("vervangt 60 W", 720 lumen): hetzelfde wattage, maar vier keer zoveel licht.

const GQL = "https://gloeilampgoedkoop.nl/graphql";
const MEDIA = "https://gloeilampgoedkoop.nl/media/catalog/product/cache/74c1057f7991b4edb2bc7bdaa94de933";

// t: terugval [prijs, op voorraad, url_key, foto]
const P = {
  "35450184": { naam: "Gloeilamp E27, 25 W, helder", w: 25, t: [1.95, true, "standaardlamp-helder-25w-grote-fitting-e27", "/s/t/standaardlamp_helder_e27_2d45.jpg"] },
  "80100035093": { naam: "Bailey LED-filament E27, 3 W, helder", w: 3, vervangt: 25, t: [5.37, true, "standaardlamp-led-filament-3w-vervangt-25w-grote-fitting-e27", "/4/7/474518_3_1_3326.jpg"] },
  "3543284": { naam: "Gloeilamp E27, 40 W, helder", w: 40, t: [1.95, true, "standaardlamp-helder-40w-grote-fitting-e27", "/s/t/standaardlamp_helder_e27_ac67.jpg"] },
  "533150": { naam: "Philips LED-filament E27, 4 W, helder", w: 4, vervangt: 40, t: [4.95, true, "philips-standaardlamp-led-filament-4w-vervangt-40w-grote-fitting-e27", "/5/3/533150_29cc.jpg"] },
  "35459484": { naam: "Gloeilamp E27, 75 W, helder", w: 75, t: [1.95, true, "standaardlamp-helder-75w-grote-fitting-e27-nieuw", "/s/t/standaardlamp_helder_e27_e648.jpg"] },
  "80100035096": { naam: "Bailey LED-filament E27, 7 W, helder", w: 7, vervangt: 75, t: [9.53, true, "standaardlamp-led-filament-7w-vervangt-75w-grote-fitting-e27", "/4/7/474518_3_1_1_4d3c.jpg"] },
  "1160250": { naam: "Gloeilamp kaars E14, 25 W, helder", w: 25, t: [1.95, true, "kaarslamp-helder-25w-kleine-fitting-e14", "/k/a/kaarslamp_helder_e14_2b5e.jpg"] },
  "80100035359": { naam: "Bailey LED-filament kaars E14, 3 W", w: 3, vervangt: 30, t: [5.85, true, "kaarslamp-led-filament-3w-vervangt-30w-kleine-fitting-e14", "/8/0/80100035359_feec.jpg"] },
  "1163350": { naam: "Gloeilamp kaars E14, 40 W, helder", w: 40, t: [2.7, true, "kaarslamp-helder-40w-kleine-fitting-e14", "/k/a/kaarslamp_helder_e14_2a5a.jpg"] },
  "533105": { naam: "Philips LED-filament kaars E14, 4 W", w: 4, vervangt: 40, t: [3.95, true, "philips-kaarslamp-led-filament-4w-vervangt-40w-kleine-fitting-e14", "/5/3/533105_3b5d.jpg"] },
  "M01210": { naam: "Gloeilamp E27, 60 W, mat", w: 60, t: [2.45, true, "standaardlamp-mat-60w-grote-fitting-e27", "/s/t/standaardlamp_mat_e27_a679.jpg"] },
  "80100038349": { naam: "Bailey LED-filament E27, 6 W, mat", w: 6, vervangt: 60, t: [7.5, true, "standaardlamp-led-filament-mat-6w-vervangt-60w-grote-fitting-e27", "/8/0/80100038349_4764.jpg"] },
  "M01916": { naam: "Gloeilamp kogel E27, 40 W, mat", w: 40, t: [2.25, true, "kogellamp-mat-40w-grote-fitting-e27", "/k/o/kogellamp_mat_e27_2_d825_378d.jpg"] },
  "80100038354": { naam: "Bailey LED-filament kogel E27, 4 W, mat", w: 4, vervangt: 40, t: [5.85, true, "kogellamp-led-filament-mat-4w-vervangt-40w-grote-fitting-e27", "/8/0/80100038341_6266.jpg"] },
  "407702": { naam: "Calex gloeilamp kogel E14, 10 W, helder", w: 10, t: [1.82, true, "calex-kogellamp-helder-10w-kleine-fitting-e14", "/4/0/407702_ce5a.jpg"] },
  "80100038342": { naam: "Bailey LED-filament kogel E14, 1 W", w: 1, vervangt: 10, t: [5.17, true, "kogellamp-led-filament-1w-vervangt-10w-kleine-fitting-e14", "/8/0/80100038342_5125.jpg"] },
  "408502": { naam: "Calex gloeilamp kogel E27, 10 W, mat", w: 10, t: [1.82, true, "calex-kogellamp-mat-10w-grote-fitting-e27", "/4/0/408502_1_6ebf.jpg"] },
  "80100038341": { naam: "Bailey LED-filament kogel E27, 1 W, mat", w: 1, vervangt: 10, t: [5.17, true, "kogellamp-led-filament-mat-1w-vervangt-10w-grote-fitting-e27", "/8/0/80100038341_b362.jpg"] },
  "413334": { naam: "Calex gloeilamp kaars E14, 10 W, mat", w: 10, t: [1.82, true, "calex-kaarslamp-mat-10w-kleine-fitting-e14", "/4/1/413334_4320.jpg"] },
  "80100038355": { naam: "Bailey LED-filament kaars E14, 1 W, mat", w: 1, vervangt: 10, t: [5.17, true, "kaarslamp-led-filament-mat-1w-vervangt-10w-kleine-fitting-e14", "/8/0/80100038355_7e19.jpg"] },
  "442524": { naam: "Kooldraadlamp globe E27, 40 W, goud, 125 mm", w: 40, t: [11.35, true, "kooldraadlamp-globe-goud-40w-grote-fitting-e27-125mm", "/k/o/kooldraadlamp_globe_goud_60w_grote_fitting_e27_72b4.jpg"] },
  "700223": { naam: "Lighto LED-filament globe E27, 4 W, goud, 125 mm", w: 4, t: [8.49, true, "g125-1gd-vbs-4w-250lm-1800k-220-240v-e27-dimbaar", "/6/0/6097723961934_1.png"] }
};

// paar: { label, oud (sku gloeilamp), led (sku LED), catOud, catLed }
const PAREN = {
  "e27-25": { label: "Standaardlamp E27, 25 W", oud: "35450184", led: "80100035093", catOud: "gloeilampen/standaardlampen.html", catLed: "led-filament/standaardlampen.html" },
  "e27-40": { label: "Standaardlamp E27, 40 W", oud: "3543284", led: "533150", catOud: "gloeilampen/standaardlampen.html", catLed: "led-filament/standaardlampen.html" },
  "e27-75": { label: "Standaardlamp E27, 75 W", oud: "35459484", led: "80100035096", catOud: "gloeilampen/standaardlampen.html", catLed: "led-filament/standaardlampen.html" },
  "e14k-25": { label: "Kaarslamp E14, 25 W", oud: "1160250", led: "80100035359", catOud: "gloeilampen/kaarslampen.html", catLed: "led-filament/kaarslampen.html" },
  "e14k-40": { label: "Kaarslamp E14, 40 W", oud: "1163350", led: "533105", catOud: "gloeilampen/kaarslampen.html", catLed: "led-filament/kaarslampen.html" },
  "e27-60": { label: "Standaardlamp E27, 60 W, mat", oud: "M01210", led: "80100038349", catOud: "gloeilampen/standaardlampen.html", catLed: "led-filament/standaardlampen.html" },
  "e27kogel-40": { label: "Kogellamp E27, 40 W, mat", oud: "M01916", led: "80100038354", catOud: "gloeilampen/kogellampen.html", catLed: "led-filament/kogellampen.html" },
  "e14kogel-10": { label: "Kogellamp E14, 10 W, helder", oud: "407702", led: "80100038342", catOud: "gloeilampen/kogellampen.html", catLed: "led-filament/kogellampen.html" },
  "e27kogel-10": { label: "Kogellamp E27, 10 W, mat", oud: "408502", led: "80100038341", catOud: "gloeilampen/kogellampen.html", catLed: "led-filament/kogellampen.html" },
  "e14k-10": { label: "Kaarslamp E14, 10 W, mat", oud: "413334", led: "80100038355", catOud: "gloeilampen/kaarslampen.html", catLed: "led-filament/kaarslampen.html" },
  // gekozen op licht: kooldraad 170 lumen, LED 250 lumen (kenmerken van GLG, 23 dec 2026)
  "e27globe-40": { label: "Globelamp E27, 125 mm, goud", oud: "442524", led: "700223", catOud: "gloeilampen/globelampen.html", catLed: "led-filament/globelampen.html" }
};

async function live(keys) {
  const query = `{ products(filter:{url_key:{in:${JSON.stringify(keys)}}}, pageSize:${keys.length + 10}) { items { sku url_key url_suffix stock_status small_image { url } price_range { minimum_price { final_price { value } } } } } }`;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 10000);
  try {
    const r = await fetch(GQL, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ query }), signal: ctrl.signal });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const items = (await r.json())?.data?.products?.items;
    if (!Array.isArray(items) || !items.length) throw new Error("geen producten in het antwoord");
    return Object.fromEntries(items.map((i) => [i.sku, i]));
  } finally { clearTimeout(timer); }
}

const euro = (n) => "€ " + Number(n).toLocaleString("nl-NL", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default async function () {
  let bron = "live", data = {};
  try { data = await live(Object.values(P).map((p) => p.t[2])); }
  catch (e) { bron = "terugval"; console.warn(`[vergelijk] GLG niet bereikbaar (${e.message}); vastgelegde prijzen en voorraad gebruikt.`); }

  const item = (sku) => {
    const p = P[sku], d = data[sku];
    const [tPrijs, tVoorraad, tKey, tFoto] = p.t;
    const voorraad = d ? d.stock_status === "IN_STOCK" : (bron === "live" ? false : tVoorraad);
    if (!voorraad) return null;
    const foto = d && d.small_image?.url && !/placeholder/i.test(d.small_image.url) ? d.small_image.url : MEDIA + tFoto;
    return { sku, naam: p.naam, w: p.w, vervangt: p.vervangt || null, prijs: euro(d ? d.price_range.minimum_price.final_price.value : tPrijs), foto, path: `${d ? d.url_key : tKey}${d?.url_suffix || ".html"}` };
  };

  const paren = {};
  for (const [id, x] of Object.entries(PAREN)) {
    const oud = item(x.oud), led = item(x.led);
    if (oud && led) paren[id] = { id, label: x.label, oud, led, catOud: x.catOud, catLed: x.catLed };
  }
  const datum = new Date().toLocaleDateString("nl-NL", { day: "numeric", month: "long", timeZone: "Europe/Amsterdam" });
  console.log(`[vergelijk] bron: ${bron}; ${Object.keys(paren).length} van ${Object.keys(PAREN).length} paren op voorraad.`);
  return { bron, datum, paren };
}
