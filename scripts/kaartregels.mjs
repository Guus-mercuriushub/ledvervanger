// Productkaarten: per situatie een regel die LED's uit de hele GLG-catalogus kiest, hoogstens drie per kaart.
// Gebruikt door src/_data/kaarten.js (build) en scripts/glg-snapshot.mjs (terugval).
//
// Een set toevoegen (team Product):
//   "e14-kaars": {
//     cats: ["led-filament/kaarslampen"],          categorieën uit CATS in scripts/glg-catalogus.mjs
//     eis: { fitting: "E14", volt: 230 },          kenmerken die moeten kloppen (zie past() hieronder)
//     pins: ["700188"],                            optioneel: vaste sku's bovenaan, in deze volgorde
//     cat: "led-filament/kaarslampen.html",        categorie voor de link onder de kaart
//     meer: "Bekijk alle E14-kaarslampen",         tekst van die link: "Bekijk alle <fitting> <vorm>"
//     label: "LED-kaarslampen E14", foto: "lampen" }
// Zet daarna in de front matter van de gids: kaartset: "e14-kaars". Het sjabloon plaatst de kaart onder het eerste hoofdstuk.
// Volgorde: pins, dan de fotoscore (src/_data/fotoscore.json, sku -> 1 tot 5), dan de automatische fotocontrole
// (scripts/fotocheck.json, gemaakt door scripts/fotocheck.mjs), dan een kleine wisseling per dag.

// gewoon wit licht: geen rode, groene of andere gekleurde lampen
const WIT = /^(?!.*\b(rood|groen|blauw|geel|oranje|zwart)\b)/i;

export const SETS = {
  "t8-60": { cats: ["led-tl/t8-led-tl-buizen"], eis: { lengte: 60, naam: /EM\/Mains/ }, pins: ["700005", "700007", "700011", "700006"], cat: "led-tl/t8-led-tl-buizen.html", meer: "Bekijk alle LED TL-buizen T8", foto: "led-t8" },
  "t8-120": { cats: ["led-tl/t8-led-tl-buizen"], eis: { lengte: 120, naam: /EM\/Mains/ }, pins: ["700008", "700014", "700015", "700009", "700010"], cat: "led-tl/t8-led-tl-buizen.html", meer: "Bekijk alle LED TL-buizen T8", foto: "led-t8" },
  // T5: alleen buizen voor HF, die passen direct op het elektronische voorschakelapparaat. EM/Mains in dezelfde categorie vraagt ombouwen.
  "t5-55": { cats: ["led-tl/t5-led-tl-buizen"], eis: { lengte: 55, naam: /\bHF\b/ }, pins: ["700017", "700018", "700019"], cat: "led-tl/t5-led-tl-buizen.html", meer: "Bekijk alle LED TL-buizen T5", foto: "led-t5" },
  "t5-85": { cats: ["led-tl/t5-led-tl-buizen"], eis: { lengte: 85, naam: /\bHF\b/ }, pins: ["700020", "700021", "700022"], cat: "led-tl/t5-led-tl-buizen.html", meer: "Bekijk alle LED TL-buizen T5", foto: "led-t5" },
  "t5-115": { cats: ["led-tl/t5-led-tl-buizen"], eis: { lengte: 115, naam: /\bHF\b/ }, pins: ["700023", "700024", "700025"], cat: "led-tl/t5-led-tl-buizen.html", meer: "Bekijk alle LED TL-buizen T5", foto: "led-t5" },
  "g23-7": { cats: ["led-pl/led-pl-s-lampen"], eis: { fitting: "G23", vervangt: 7 }, pins: ["700103", "700104", "700102"], cat: "led-pl/led-pl-s-lampen.html", meer: "Bekijk alle LED PL-S-lampen", foto: "led-pl-s" },
  "g23-9": { cats: ["led-pl/led-pl-s-lampen"], eis: { fitting: "G23", vervangt: 9 }, pins: ["700106", "700107", "700105"], cat: "led-pl/led-pl-s-lampen.html", meer: "Bekijk alle LED PL-S-lampen", foto: "led-pl-s" },
  "g24d1-10": { cats: ["led-pl/led-pl-c-lampen"], eis: { fitting: "G24d-1", vervangt: 10 }, pins: ["700111", "700112"], cat: "led-pl/led-pl-c-lampen.html", meer: "Bekijk alle LED PL-C-lampen", foto: "led-pl-c" },
  "g24d1-13": { cats: ["led-pl/led-pl-c-lampen"], eis: { fitting: "G24d-1", vervangt: 13 }, pins: ["700113", "700114"], cat: "led-pl/led-pl-c-lampen.html", meer: "Bekijk alle LED PL-C-lampen", foto: "led-pl-c" },
  "g24d2-18": { cats: ["led-pl/led-pl-c-lampen"], eis: { fitting: "G24d-2" }, pins: ["700116", "700115"], cat: "led-pl/led-pl-c-lampen.html", meer: "Bekijk alle LED PL-C-lampen", foto: "led-pl-c" },
  "g24d3-26": { cats: ["led-pl/led-pl-c-lampen"], eis: { fitting: "G24d-3" }, pins: ["700117", "700118"], cat: "led-pl/led-pl-c-lampen.html", meer: "Bekijk alle LED PL-C-lampen", foto: "led-pl-c" },
  "2g11-18": { cats: ["led-pl/led-pl-l-lampen"], eis: { fitting: "2G11", vervangt: 18 }, pins: ["700094", "700095"], cat: "led-pl/led-pl-l-lampen.html", meer: "Bekijk alle LED PL-L-lampen", foto: "led-pl-l" },
  "2g11-36": { cats: ["led-pl/led-pl-l-lampen"], eis: { fitting: "2G11", vervangt: 36 }, pins: ["700098", "700099"], cat: "led-pl/led-pl-l-lampen.html", meer: "Bekijk alle LED PL-L-lampen", foto: "led-pl-l" },
  "gu10": { cats: ["led/gu10-spots", "led/gu10-spots/gu10-50mm"], eis: { fitting: "GU10", volt: 230 }, pins: ["700121", "700122", "532770"], cat: "led/gu10-spots.html", meer: "Bekijk alle LED-spots GU10", foto: "led-gu10" },
  "gu53": { cats: ["led/inbouwspots-12v-gu4-gu5-3/gu5-3-50mm"], eis: { fitting: "GU5.3", volt: 12 }, pins: ["302133", "532860", "145060"], cat: "led/inbouwspots-12v-gu4-gu5-3/gu5-3-50mm.html", meer: "Bekijk alle LED-spots GU5.3", foto: "led-gu53" },
  // startpagina en zoekscherm: per wattage van de oude lamp
  "e27-25": { cats: ["led-filament/standaardlampen"], eis: { fitting: "E27", volt: 230, vervangt: 25, naam: WIT }, pins: ["80100035093", "700181"], cat: "led-filament/standaardlampen.html", meer: "Bekijk alle LED-filamentlampen E27", foto: "lampen" },
  "e27-40": { cats: ["led-filament/standaardlampen"], eis: { fitting: "E27", volt: 230, vervangt: 40, naam: WIT }, pins: ["533150", "300128"], cat: "led-filament/standaardlampen.html", meer: "Bekijk alle LED-filamentlampen E27", foto: "lampen" },
  // 300129 staat vast: 806 lumen hoort bij 60 W (EU 2019/2015, tabel 7). Philips 533155 niet: naam 7 W, url 6 W.
  "e27-60": { cats: ["led-filament/standaardlampen"], eis: { fitting: "E27", volt: 230, vervangt: 60, naam: WIT, sku: /^(?!533155$)/ }, pins: ["80100038349", "300129"], cat: "led-filament/standaardlampen.html", meer: "Bekijk alle LED-filamentlampen E27", label: "Voor een gloeilamp van 60 W", foto: "lampen" },
  "e27-75": { cats: ["led-filament/standaardlampen"], eis: { fitting: "E27", volt: 230, vervangt: 75, naam: WIT }, pins: ["80100035096"], cat: "led-filament/standaardlampen.html", meer: "Bekijk alle LED-filamentlampen E27", foto: "lampen" },
  "e14-25": { cats: ["led-filament/kaarslampen"], eis: { fitting: "E14", volt: 230, vervangt: 25, naam: WIT }, pins: ["80100035359", "52382700", "302103"], cat: "led-filament/kaarslampen.html", meer: "Bekijk alle LED-kaarslampen E14", foto: "lampen" },
  "e14-40": { cats: ["led-filament/kaarslampen"], eis: { fitting: "E14", volt: 230, vervangt: 40, naam: WIT }, pins: ["533105", "C354W2700Kcldim"], cat: "led-filament/kaarslampen.html", meer: "Bekijk alle LED-kaarslampen E14", foto: "lampen" },
  "g9": { cats: ["led/steeklampjes-g4-g9-gy6-35"], eis: { fitting: "G9", volt: 230 }, pins: ["G912V2W", "300154", "300152"], cat: "led/steeklampjes-g4-g9-gy6-35.html", meer: "Bekijk alle LED-lampjes G9", foto: "lampen" },
  // cluster 2 en 3
  "gu10-slim": { cats: ["led/gu10-spots"], eis: { fitting: "GU10", naam: /slimme/i }, pins: ["700263", "700261", "700262"], cat: "led/gu10-spots.html", meer: "Bekijk alle LED-spots GU10", label: "Slimme LED-spots GU10", foto: "led-gu10" },
  "g4": { cats: ["led/steeklampjes-g4-g9-gy6-35"], eis: { fitting: "G4", volt: 12 }, pins: ["302129", "302128", "300150"], cat: "led/steeklampjes-g4-g9-gy6-35.html", meer: "Bekijk alle LED-lampjes G4", label: "LED-lampjes G4 op 12 V", foto: "lampen" },
  "g9-dimbaar": { cats: ["led/steeklampjes-g4-g9-gy6-35"], eis: { fitting: "G9", volt: 230, dimbaar: /^ja$/i }, pins: ["300154", "145774", "142593"], cat: "led/steeklampjes-g4-g9-gy6-35.html", meer: "Bekijk alle LED-lampjes G9", label: "Dimbare LED-lampjes G9", foto: "lampen" },
  "gx53": { cats: ["led/standaardlampen", "led/gu10-spots"], eis: { fitting: "GX53", volt: 230 }, pins: ["145150", "MM03804"], cat: "led/gu10-spots/gx53.html", meer: "Bekijk alle LED-lampen GX53", label: "LED-lampen GX53", foto: "lampen" },
  // cluster 4 en 6
  "e27-dimbaar": { cats: ["led-filament/standaardlampen", "led/standaardlampen"], eis: { fitting: "E27", volt: 230, dimbaar: /^ja$/i, naam: WIT }, pins: ["300128", "300129", "1301000300"], cat: "led-filament/standaardlampen.html", meer: "Bekijk alle LED-filamentlampen E27", label: "Dimbare LED-lampen E27", foto: "lampen" },
  "wit-instelbaar": { cats: ["led/standaardlampen", "led/kaarslampen", "led/gu10-spots"], eis: { kelvin: "1800-6500", volt: 230 }, pins: ["700257", "700259", "700263"], cat: "led/standaardlampen.html", meer: "Bekijk alle LED-standaardlampen", label: "LED-lampen met instelbare lichtkleur", foto: "lampen" },
  "r7s": { cats: ["led/r7s-led-lampen"], eis: { fitting: "R7s", volt: 230 }, pins: ["302131", "142757", "145772"], cat: "led/r7s-led-lampen.html", meer: "Bekijk alle LED-lampen R7s", label: "LED-lampen R7s", foto: "lampen" },
  // cluster 9
  "e14-kaars": { cats: ["led-filament/kaarslampen"], eis: { fitting: "E14", volt: 230, vorm: /kaars/i }, pins: ["700188"], cat: "led-filament/kaarslampen.html", meer: "Bekijk alle LED-kaarslampen E14", label: "LED-kaarslampen E14", foto: "lampen" },
  "e27-filament": { cats: ["led-filament/standaardlampen"], eis: { fitting: "E27", volt: 230, vorm: /standaard/i, naam: /^(?=.*filament)(?!.*\b(rood|groen|blauw|geel|oranje|zwart|sensor|lichtsensor|schemersensor)\b)/i }, pins: ["700198", "300128", "300129"], cat: "led-filament/standaardlampen.html", meer: "Bekijk alle LED-filamentlampen E27", label: "LED-filamentlampen E27", foto: "lampen" },
  "e27-helder": { cats: ["led-filament/standaardlampen"], eis: { fitting: "E27", volt: 230, afwerking: "helder", kelvin: "2700", vorm: /standaard/i, naam: /^(?!.*sensor)/i }, cat: "led-filament/standaardlampen.html", meer: "Bekijk alle LED-filamentlampen E27", label: "Heldere LED-lampen E27", foto: "lampen" },
  "e27-goud": { cats: ["led-filament/standaardlampen", "led-filament/globelampen"], eis: { fitting: "E27", volt: 230, afwerking: "goud", kelvin: /^(1[89]|2[0-2])\d\d$/ }, cat: "led-filament/standaardlampen.html", meer: "Bekijk alle LED-filamentlampen E27", label: "Goudkleurige LED-lampen E27", foto: "lampen" },
  "e27-kooldraad": { cats: ["led/kooldraadlampen"], eis: { fitting: "E27", volt: 230, vorm: /edison|globe|ball/i }, cat: "led/kooldraadlampen.html", meer: "Bekijk alle LED-kooldraadlampen", label: "LED-kooldraadlampen E27", foto: "lampen" }
};

// Met de hand geschreven naam en regel (gaan voor de automatische tekst)
export const NAMEN = {
  "700005": { naam: "Lighto LED TL-buis T8, 60 cm, 9 W", regel: "Warm wit (830), 990 lumen, vervangt 18 W" },
  "700007": { naam: "Lighto LED TL-buis T8, 60 cm, 9 W", regel: "Daglicht (865), 990 lumen, vervangt 18 W" },
  "700011": { naam: "Lighto LED TL-buis T8, 60 cm, 9 W", regel: "Warm wit (830), 1440 lumen: meer licht, vervangt 18 W" },
  "700006": { naam: "Lighto LED TL-buis T8, 60 cm, 9 W", regel: "Koel wit (840), 990 lumen, vervangt 18 W" },
  "700008": { naam: "Lighto LED TL-buis T8, 120 cm, 18 W", regel: "Warm wit (830), 1980 lumen, vervangt 36 W" },
  "700014": { naam: "Lighto LED TL-buis T8, 120 cm, 18 W", regel: "Warm wit (830), 2880 lumen: meer licht, vervangt 36 W" },
  "700015": { naam: "Lighto LED TL-buis T8, 120 cm, 18 W", regel: "Koel wit (840), 2880 lumen, vervangt 36 W" },
  "700009": { naam: "Lighto LED TL-buis T8, 120 cm, 18 W", regel: "Koel wit (840), 1980 lumen, vervangt 36 W" },
  "700010": { naam: "Lighto LED TL-buis T8, 120 cm, 18 W", regel: "Daglicht (865), 1980 lumen, vervangt 36 W" },
  "700017": { naam: "Lighto LED TL-buis T5 voor HF, 55 cm, 9 W", regel: "Warm wit (830), 1440 lumen, vervangt 14 W" },
  "700018": { naam: "Lighto LED TL-buis T5 voor HF, 55 cm, 9 W", regel: "Koel wit (840), 1440 lumen, vervangt 14 W" },
  "700019": { naam: "Lighto LED TL-buis T5 voor HF, 55 cm, 9 W", regel: "Daglicht (865), 1440 lumen, vervangt 14 W" },
  "700020": { naam: "Lighto LED TL-buis T5 voor HF, 85 cm, 12 W", regel: "Warm wit (830), 1920 lumen, vervangt 21 W" },
  "700021": { naam: "Lighto LED TL-buis T5 voor HF, 85 cm, 12 W", regel: "Koel wit (840), 1920 lumen, vervangt 21 W" },
  "700022": { naam: "Lighto LED TL-buis T5 voor HF, 85 cm, 12 W", regel: "Daglicht (865), 1920 lumen, vervangt 21 W" },
  "700023": { naam: "Lighto LED TL-buis T5 voor HF, 115 cm, 17 W", regel: "Warm wit (830), 2720 lumen, vervangt 28 W" },
  "700024": { naam: "Lighto LED TL-buis T5 voor HF, 115 cm, 17 W", regel: "Koel wit (840), 2720 lumen, vervangt 28 W" },
  "700025": { naam: "Lighto LED TL-buis T5 voor HF, 115 cm, 17 W", regel: "Daglicht (865), 2720 lumen, vervangt 28 W" },
  "700103": { naam: "Lighto LED PL-S, G23, 3,5 W", regel: "Warm wit (830), 400 lumen, vervangt 7 W" },
  "700104": { naam: "Lighto LED PL-S, G23, 3,5 W", regel: "Koel wit (840), 400 lumen, vervangt 7 W" },
  "700102": { naam: "Lighto LED PL-S, G23, 3,5 W", regel: "Extra warm wit (827), 400 lumen, vervangt 7 W" },
  "700106": { naam: "Lighto LED PL-S, G23, 5 W", regel: "Warm wit (830), 550 lumen, vervangt 9 W" },
  "700107": { naam: "Lighto LED PL-S, G23, 5 W", regel: "Koel wit (840), 550 lumen, vervangt 9 W" },
  "700105": { naam: "Lighto LED PL-S, G23, 5 W", regel: "Extra warm wit (827), 550 lumen, vervangt 9 W" },
  "700111": { naam: "Lighto LED PL-C, G24d-1, 4,5 W", regel: "Warm wit (830), 500 lumen, vervangt 10 W" },
  "700112": { naam: "Lighto LED PL-C, G24d-1, 4,5 W", regel: "Koel wit (840), 500 lumen, vervangt 10 W" },
  "700113": { naam: "Lighto LED PL-C, G24d-1, 6,5 W", regel: "Warm wit (830), 720 lumen, vervangt 13 W" },
  "700114": { naam: "Lighto LED PL-C, G24d-1, 6,5 W", regel: "Koel wit (840), 720 lumen, vervangt 13 W" },
  "700116": { naam: "Lighto LED PL-C, G24d-2, 6,5 W", regel: "Koel wit (840), 720 lumen, vervangt 18 W" },
  "700115": { naam: "Lighto LED PL-C, G24d-2, 6,5 W", regel: "Warm wit (830), 720 lumen" },
  "700117": { naam: "Lighto LED PL-C, G24d-3, 9 W", regel: "Warm wit (830), 1000 lumen, vervangt 26 W" },
  "700118": { naam: "Lighto LED PL-C, G24d-3, 9 W", regel: "Koel wit (840), 1000 lumen, vervangt 26 W" },
  "700094": { naam: "Lighto LED PL-L, 2G11, 8 W", regel: "Warm wit (830), 1000 lumen, vervangt 18 W" },
  "700095": { naam: "Lighto LED PL-L, 2G11, 8 W", regel: "Koel wit (840), 1000 lumen, vervangt 18 W" },
  "700098": { naam: "Lighto LED PL-L, 2G11, 16,5 W", regel: "Warm wit (830), 2100 lumen, vervangt 36 W" },
  "700099": { naam: "Lighto LED PL-L, 2G11, 16,5 W", regel: "Koel wit (840), 2100 lumen, vervangt 36 W" },
  "700121": { naam: "Lighto LED-spot GU10, 4 W", regel: "Glas, warm wit (2700 K), 345 lumen" },
  "700122": { naam: "Lighto LED-spot GU10, 4 W", regel: "Glas, warm wit (3000 K), 345 lumen" },
  "700249": { naam: "Lighto LED-spot GU10, 4 W", regel: "Warm wit (2700 K), net als je oude halogeenspot" },
  "700250": { naam: "Lighto LED-spot GU10, 4 W", regel: "Koel wit (4000 K), frisser licht" },
  "700263": { naam: "Lighto slimme LED-spot GU10, 4,9 W", regel: "Lichtkleur instelbaar van 1800 tot 6500 K, via Matter" },
  "302131": { naam: "Lighto LED-lamp R7s, 118 mm, 9 W", regel: "Warm wit (2700 K), 700 lumen, 14 mm dik" },
  "142757": { naam: "Bailey LED-lamp R7s, 78 mm, 4 W", regel: "Warm wit (2700 K), 450 lumen, 14 mm dik" },
  "145772": { naam: "Bailey LED-lamp R7s, 118 mm, 7,6 W", regel: "Warm wit (2700 K), 850 lumen, dimbaar, 17 mm dik" },
  "532770": { naam: "Philips LED-spot GU10, 4,6 W", regel: "Mat glas, warm wit" },
  "302133": { naam: "Lighto LED-spot GU5.3, 7 W", regel: "Helder, 50 mm, op 12 V" },
  "532860": { naam: "Philips LED-spot GU5.3, 3 W", regel: "Helder, warm wit, op 12 V" },
  "145060": { naam: "Bailey LED-spot GU5.3, 4,5 W", regel: "50 mm, op 12 V" }
};

// Past een product bij de eis van een set? Getal en tekst exact, een RegExp op de tekst, volt als bereik.
function past(p, eis) {
  for (const [k, w] of Object.entries(eis)) {
    if (k === "volt") {
      // GLG geeft "220 - 240", "230" of "12"; ontbreekt het, dan telt een afwijkende spanning in de naam
      const v = String(p.volt || (/(\d+)\s?V\b/.exec(p.naam) || [])[1] || (w === 230 ? "230" : "")).match(/\d+/g)?.map(Number) || [];
      if (!v.length || w < Math.min(...v) || w > Math.max(...v)) return false;
    } else if (w instanceof RegExp) { if (!w.test(p[k] || "")) return false; }
    else if (typeof w === "string") { if (String(p[k] || "").toLowerCase() !== w.toLowerCase()) return false; }
    else if (p[k] !== w) return false;
  }
  return true;
}

// Zelfde lamp in een andere kleur of met ander glas: één per kaart (pins zijn een bewuste keuze en tellen niet mee)
const basis = (p) => p.naam.split("|").map((d) => d.trim().toLowerCase())
  .filter((d) => !/^(8\d\d |(helder|mat|goud|rookglas|opaal|amber|titanium)$|(rgb \+ )?\d{4}(-\d{4})?k\b|\d+ ?lm$)/.test(d)).join("|");
// Vaste toevalswaarde 0..1 per sku en dag
const toeval = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return ((h ^ (h >>> 13)) >>> 0) / 4294967296; };

function punten(p, scores, check, dag) {
  const c = check[p.sku];
  const auto = c && c.foto === p.foto ? (c.wit ? 4 : 0) + (Math.min(c.b, c.h) >= 600 ? 2 : 0) : 0;
  return (scores[p.sku] ?? 3) * 10 + auto + Math.min(p.fotos_aantal || 1, 3) + toeval(p.sku + dag) * 2;
}

// Kandidaten voor een set, beste eerst. cats: { pad: [product] }
export function kies(set, cats, { scores = {}, check = {}, dag = "", max = 3 } = {}) {
  const alle = new Map();
  for (const pad of set.cats) for (const p of cats[pad] || []) if (!alle.has(p.sku)) alle.set(p.sku, p);
  const bruikbaar = (p) => p && p.voorraad && p.prijs > 0;
  const uit = (set.pins || []).map((sku) => alle.get(sku)).filter(bruikbaar).slice(0, max);
  const gehad = new Set(uit.map(basis));
  const rest = [...alle.values()].filter((p) => bruikbaar(p) && p.foto && !p.dubbel_url && (p.stuks || 1) === 1 && !(set.pins || []).includes(p.sku) && past(p, set.eis))
    .map((p) => [punten(p, scores, check, dag), p]).sort((a, b) => b[0] - a[0] || (a[1].sku < b[1].sku ? -1 : 1));
  for (const [, p] of rest) {
    if (uit.length >= max) break;
    if (gehad.has(basis(p))) continue;
    gehad.add(basis(p)); uit.push(p);
  }
  return uit;
}

// Naam en regel uit de GLG-kenmerken, in de schrijfwijze van de site. Wat GLG niet geeft, staat er niet.
const nl = (n) => String(n).replace(".", ",");
export function tekst(p) {
  if (NAMEN[p.sku]) return NAMEN[p.sku];
  const soort = /TL buis/i.test(p.naam) ? "LED TL-buis " + (/\bT[58]\b/.exec(p.naam) || [""])[0]
    : /PL-[SCL]/.test(p.naam) ? "LED " + /PL-[SCL]/.exec(p.naam)[0]
    : (/slimme/i.test(p.naam) ? "slimme " : "") + "LED-" + (/filament/i.test(p.naam) ? "filament " : "")
      + (/kaars/i.test(p.vorm) ? "kaarslamp" : /kogel/i.test(p.vorm) ? "kogellamp" : /globe|ball/i.test(p.vorm) ? "globelamp" : /spot|reflector/i.test(p.vorm) || /^GU/.test(p.fitting || "") ? "spot" : /insteek|buis/i.test(p.vorm) || /^G[49]$/.test(p.fitting || "") ? "steeklampje" : "lamp");
  const maat = /TL-buis/.test(soort) ? (p.lengte ? `, ${p.lengte} cm` : "") : (p.fitting ? (/PL-/.test(soort) ? ", " : " ") + p.fitting : "");
  // "LED-filamentlamp" is één woord; bij een kaars- of kogellamp staat "helder" al in de regel
  const woord = soort.trim().replace("filament lamp", "filamentlamp").replace(/filament (?=\w)/, "");
  const naam = `${p.merk ? p.merk + " " : ""}${woord}${maat}${p.watt ? `, ${nl(p.watt)} W` : ""}`;
  const code = (/\b(8\d\d) /.exec(p.naam) || [])[1], k = Number(p.kelvin);
  const kleur = /-/.test(p.kelvin || "") ? `lichtkleur instelbaar van ${p.kelvin.replace(/\s*-\s*/, " tot ")} K`
    : k ? `${k <= 2200 ? "extra warm wit" : k <= 3000 ? "warm wit" : k < 4000 ? "neutraal wit" : k < 5000 ? "koel wit" : "daglicht"} (${code || k + " K"})` : null;
  const regel = [p.afwerking && !/TL-buis|PL-/.test(soort) ? (p.afwerking === "goud" ? "goudkleurig" : p.afwerking) : null, kleur, p.lumen ? `${p.lumen} lumen` : null,
    /^ja/i.test(p.dimbaar || "") ? (/app/i.test(p.dimbaar) ? "dimbaar met een app" : "dimbaar") : null, p.vervangt ? `vervangt ${nl(p.vervangt)} W` : null].filter(Boolean).join(", ");
  return { naam, regel: regel.charAt(0).toUpperCase() + regel.slice(1) };
}
