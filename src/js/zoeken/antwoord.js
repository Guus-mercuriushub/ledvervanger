// Van "wat bedoelt iemand" naar "wat laten we zien". Geen HTML hier, zodat het te testen is.
export const LAMPEN = {
  tl: { naam: "TL-buis", beeld: "tl", gids: "/tl-vervangen-door-led/", cat: ["led-tl/t8-led-tl-buizen.html", "LED TL-buizen"], vraag: "Hoe lang is je buis?", opties: [["55 cm", "TL-buis 55 cm"], ["60 cm", "TL-buis 60 cm"], ["85 cm", "TL-buis 85 cm"], ["115 cm", "TL-buis 115 cm"], ["120 cm", "TL-buis 120 cm"], ["150 cm", "TL-buis 150 cm"]] },
  e27: { naam: "Gloeilamp E27", beeld: "e27", gids: "/gloeilamp-vervangen-door-led/", cat: ["led-filament/standaardlampen.html", "LED-lampen E27"], herken: "Grote schroefdraad, 27 mm", vraag: "Hoeveel watt staat er op je lamp?", opties: [["25 W", "Gloeilamp E27 25 W"], ["40 W", "Gloeilamp E27 40 W"], ["75 W", "Gloeilamp E27 75 W"]] },
  e14: { naam: "Kaarslamp E14", beeld: "e14", gids: "/led-kaarslamp/", cat: ["led/kaarslampen.html", "LED-kaarslampen E14"], herken: "Kleine schroefdraad, 14 mm", vraag: "Hoeveel watt staat er op je lamp?", opties: [["25 W", "Kaarslamp E14 25 W"], ["40 W", "Kaarslamp E14 40 W"]] },
  gu10: { naam: "Spot GU10", beeld: "gu10", gids: "/gu10-led-kiezen/", cat: ["led/gu10-spots.html", "LED-spots GU10"], herken: "Twee pinnen met een dikke kop", vraag: "Hoeveel watt staat er op je spot?", opties: [["35 W", "GU10 35 W"], ["50 W", "GU10 50 W"]] },
  gu53: { naam: "Spot GU5.3", beeld: "gu53", gids: "/gu5-3-led/", cat: ["led/inbouwspots-12v-gu4-gu5-3.html", "LED-spots GU5.3"], herken: "Twee dunne rechte pinnen, 12 V", vraag: "Hoeveel watt staat er op je spot?", opties: [["20 W", "GU5.3 20 W"], ["35 W", "GU5.3 35 W"], ["50 W", "GU5.3 50 W"]] },
  g9: { naam: "Steeklampje G9", beeld: "g9", gids: "/g9-led/", cat: ["led/steeklampjes-g4-g9-gy6-35.html", "LED-lampjes G9"], herken: "Twee gebogen lusjes, 230 V" },
  g4: { naam: "Steeklampje G4", foto: 1, gids: "/g4-led/", cat: ["led/steeklampjes-g4-g9-gy6-35.html", "LED-lampjes G4"], herken: "Twee dunne rechte pinnetjes" },
  gy635: { naam: "Steeklampje GY6.35", gids: "/halogeen-lampjes/", cat: ["led/steeklampjes-g4-g9-gy6-35.html", "LED-lampjes GY6.35"] },
  r7s: { naam: "Staaflamp R7s", foto: 1, gids: "/r7s-led/", cat: ["led/r7s-led-lampen.html", "LED-lampen R7s"], herken: "Staafje met een contact aan elk uiteinde" },
  pl: { naam: "PL-lamp", beeld: "pl", gids: "/pl-lamp-vervangen-door-led/", cat: ["led-pl/led-pl-c-lampen.html", "LED PL-lampen"], herken: "Plastic voet met 2 of 4 pinnen", vraag: "Hoeveel watt staat er op je lamp?", opties: [["G23, 7 W", "PL-S G23 7 W"], ["G23, 9 W", "PL-S G23 9 W"], ["G24d, 10 W", "PL-C 10 W"], ["G24d, 13 W", "PL-C 13 W"], ["G24d, 18 W", "PL-C 18 W"], ["G24d, 26 W", "PL-C 26 W"]] }
};
const PL = { pls: [["7 W", "PL-S G23 7 W"], ["9 W", "PL-S G23 9 W"]], plc: [["10 W", "PL-C 10 W"], ["13 W", "PL-C 13 W"], ["18 W", "PL-C 18 W"], ["26 W", "PL-C 26 W"]], pll: [["18 W", "PL-L 2G11 18 W"], ["36 W", "PL-L 2G11 36 W"]] };
const PLCAT = { pls: ["led-pl/led-pl-s-lampen.html", "LED PL-S-lampen"], plc: ["led-pl/led-pl-c-lampen.html", "LED PL-C-lampen"], pll: ["led-pl/led-pl-l-lampen.html", "LED PL-L-lampen"] };
// Deze begrippen zijn een vraag of een klacht: dan gaat het antwoord voor op de lamp
const VRAGEN = ["knipper", "zoem", "stuk", "nietaan", "heet", "weg", "kwik", "dim", "ombouw", "aansluit", "kleur", "lumen", "kosten", "verbod", "verschil", "eruit", "geenstarter", "geentrafo", "starter", "vsa", "trafo", "armatuur", "water", "dikte"];
// Alleen bij deze begrippen past een vraag met antwoord uit een gids. Bij een los onderwerp ("led starter") past de uitleg van de gids beter.
const MET_ANTWOORD = new Set(["knipper", "zoem", "stuk", "nietaan", "heet", "weg", "kwik", "dim", "kosten", "verbod", "verschil", "lumen", "ombouw", "eruit", "geentrafo", "maat"]);
export const PLEKKEN = { woonkamer: ["Woonkamer", ["e27", "gu10", "e14"]], keuken: ["Keuken", ["gu53", "tl"]], badkamer: ["Badkamer", ["gu10", "gu53"]], gang: ["Gang en hal", ["pl"]], garage: ["Garage", ["tl"]], schuur: ["Schuur", ["tl"]], zolder: ["Zolder", ["tl", "e27"]], hobby: ["Hobbyruimte", ["tl"]] };
const KIES = { spot: ["gu10", "gu53"], halogeen: ["gu10", "gu53", "g9", "g4", "r7s"], steek: ["g9", "g4"], fitting: ["e27", "e14", "gu10", "gu53", "g9", "pl"] };

export function oordeel(id, s) {
  if (!s.nieuw) return id === "t8-150" ? ["Nu geen LED-buis van 150 cm op voorraad", "Kijk in de gids welke maten er wel zijn en wat je anders kunt doen."] : s.soort === "tl" ? [`Geen LED-buis van ${s.maat} in het aanbod`, "Een kortere of langere buis past niet: de pinnen moeten aan beide kanten in de houder. Kijk in de gids wat je wel kunt doen."] : ["Geen LED die direct past", "Kijk in de gids wat je wel kunt doen."];
  if (s.code === "T8") return ["Past direct als er een starter in zit", "De starter is het kleine busje bij de buis. Je wisselt hem voor de LED-starter die erbij zit. Geen starter? Dan moet het armatuur worden omgebouwd."];
  if (s.code === "T5") return ["Past direct, als hij voor HF is", "Kies een LED-buis met HF in de naam. Die werkt op het elektronische voorschakelapparaat in je T5-armatuur. Staat er EM/Mains in de naam, dan past hij pas na ombouwen."];
  if (s.code === "2G11") return ["Past waarschijnlijk", "Het hangt af van het voorschakelapparaat in je armatuur. Op de productpagina staat welke werken."];
  if (s.soort === "pl") return ["Past direct", "Trek de oude lamp uit de voet en steek de LED erin."];
  if (s.code === "GU5.3") return ["Past, met de juiste trafo", "Kies een spot van 12 V. Flikkert hij, dan past je trafo niet bij LED."];
  if (s.code === "GU10") return ["Past direct", "Werkt op 230 V. Draai de oude spot los en de LED-spot erin."];
  return ["Past direct", "Zelfde fitting, zelfde vorm. Zit de lamp op een dimmer, kies dan een dimbare LED."];
}

export function kiesAntwoord(r, index) {
  const b = r.begrippen, h = (x) => b[x] !== undefined, een = (x) => b[x] === 1;
  const lamp = Object.keys(LAMPEN).find((k) => k === ({ pls: "pl", plc: "pl", pll: "pl", g24q: "pl", kaars: "e14", gloei: "e27", filament: "e27", spot: "" }[r.soort] ?? r.soort));
  const uit = { soort: "niets", lamp, gidsen: r.gidsen };
  const vraag = VRAGEN.some((x) => b[x] >= .8) || (h("maat") && !r.situatie && h("tl"));
  const plek = Object.keys(PLEKKEN).find(h), vagelamp = !lamp || (lamp === "tl" && b.tl < 1);
  if (r.antwoord && !Object.keys(b).some((x) => MET_ANTWOORD.has(x)) && !(r.antwoord.s > 1.35 && /\b(nodig|heeft|moet|kan|past|mag|waarom|hoe|wat)\b/i.test(r.q))) r.antwoord = null;
  if (vraag && !lamp && r.zeker !== "ja" && !r.buiten) return { ...uit, soort: "welke" };
  if (r.buiten) return { ...uit, soort: "buiten", naam: r.buiten.naam };
  if (vraag && r.gidsen.length && !(r.situatie && !r.antwoord)) return { ...uit, soort: "vraag", vraag: r.antwoord, hoofd: r.antwoord ? r.gidsen.find((g) => g.u === r.antwoord.u) || r.gidsen[0] : r.gidsen[0], gidsen: r.gidsen.filter((g) => !r.antwoord || g.u !== r.antwoord.u).slice(r.antwoord ? 0 : 1) };
  if (r.situatie) { const s = index.situaties[r.situatie]; return { ...uit, soort: "situatie", id: r.situatie, s, tekst: oordeel(r.situatie, s) }; }
  if (plek && vagelamp) return { ...uit, soort: "plek", plek, naam: PLEKKEN[plek][0], lampen: PLEKKEN[plek][1], gidsen: r.gidsen.filter((g) => !g.u.includes("#")) };
  // meerdere lampen mogelijk en geen enkele code genoemd: laat ze zien en laat kiezen
  const vaag = ["gu10", "gu53", "g9", "g4", "pl", "r7s", "e27", "e14"].filter((k) => b[k] >= .8);
  if (vaag.length > 1 && !vaag.some(een)) return { ...uit, soort: "keuze", keuze: vaag };
  if (!vaag.length && !h("tl") && !h("kaars") && !h("gloei")) for (const k of ["steek", "spot", "halogeen", "fitting"]) if (h(k)) return { ...uit, soort: "keuze", keuze: KIES[k] };
  if (lamp && !h("filament") && !h("vintage") && !h("kooldraad")) { const fam = ["pls", "plc", "pll"].find(h); return { ...uit, soort: "lamp", l: { ...LAMPEN[lamp], ...(fam && { naam: { pls: "PL-S, G23", plc: "PL-C, G24d", pll: "PL-L, 2G11" }[fam], opties: PL[fam], cat: PLCAT[fam], beeld: fam === "plc" ? "pl" : null }), ...(h("t5") && { naam: "TL-buis T5", cat: ["led-tl/t5-led-tl-buizen.html", "LED TL-buizen T5"], opties: [["55 cm", "TL-buis T5 55 cm"], ["85 cm", "TL-buis T5 85 cm"], ["115 cm", "TL-buis T5 115 cm"]] }), ...(h("t8") && { naam: "TL-buis T8", opties: [["60 cm", "TL-buis T8 60 cm"], ["120 cm", "TL-buis T8 120 cm"], ["150 cm", "TL-buis T8 150 cm"]] }) } }; }
  if (r.gidsen.length && r.zeker === "ja") return { ...uit, soort: "gids", hoofd: r.gidsen[0], gidsen: r.gidsen.slice(1) };
  return uit;
}
