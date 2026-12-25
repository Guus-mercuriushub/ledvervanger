// Eén bron voor het menu (alle pagina's) en de keuzehulp op de startpagina: zeven lampen, zeven voeten, acht plekken.
// Beelden: src/img/lamp/ (oud-, led- op wit; nacht-oud-, nacht-led-, nacht-voet- op nacht). m = maat in het menu, r = maat in de rij op de startpagina.
// opties verwijzen naar src/_data/lampen.js; label is wat er op de knop staat. shop = [pad bij GLG, linktekst].
const T8 = "led-tl/t8-led-tl-buizen.html", E27 = "led-filament/standaardlampen.html", E14 = "led/kaarslampen.html", GU10 = "led/gu10-spots.html",
  GU53 = "led/inbouwspots-12v-gu4-gu5-3.html", STEEK = "led/steeklampjes-g4-g9-gy6-35.html", PLC = "led-pl/led-pl-c-lampen.html";

const lampen = [
  { k: "tl", naam: "TL-buis", code: "T8 en T5", m: [97, 525], r: [64, 304], type: "tl", toon: "t8-120", vraag: "Hoe lang is je buis?", gids: "/tl-vervangen-door-led/",
    opties: [["t8-60", "60 cm"], ["t8-120", "120 cm"], ["t8-150", "150 cm"], ["t5-55", "T5, 55 cm"], ["t5-85", "T5, 85 cm"], ["t5-115", "T5, 115 cm"]],
    links: [["/tl-buis-vervangen/", "TL-buis vervangen"], ["/led-tl-buis-kiezen/", "LED TL-buis kiezen"], ["/led-tl-buis-maten/", "Maten van TL-buizen"], ["/led-starter/", "Starter en LED-starter"]], shop: [T8, "Bekijk LED TL-buizen"] },
  { k: "e27", naam: "Gloeilamp", code: "E27", m: [148, 246], r: [138, 246], type: "gloeilamp", toon: "e27-40", vraag: "Hoeveel watt staat erop?", gids: "/gloeilamp-vervangen-door-led/",
    opties: [["e27-25", "25 W"], ["e27-40", "40 W"], ["e27-60", "60 W"], ["e27-75", "75 W"]],
    links: [["/gloeilamp-vervangen-door-led/", "Vervangen door LED"], ["/led-filament-lamp/", "LED-filamentlamp"], ["/vintage-lamp/", "Vintage lamp"], ["/kooldraadlamp/", "Kooldraadlamp"]], shop: [E27, "Bekijk LED-lampen E27"] },
  { k: "e14", naam: "Kaarslamp", code: "E14", m: [95, 227], r: [82, 226], type: "gloeilamp", toon: "e14k-40", vraag: "Hoeveel watt staat erop?", gids: "/led-kaarslamp/",
    opties: [["e14k-25", "25 W"], ["e14k-40", "40 W"]],
    links: [["/led-kaarslamp/", "LED-kaarslamp"], ["/gloeilamp-vervangen-door-led/", "Vervangen door LED"]], shop: [E14, "Bekijk LED-kaarslampen E14"] },
  { k: "gu10", naam: "Halogeenspot", code: "GU10", m: [131, 149], r: [120, 142], type: "halogeen", toon: "gu10-35", vraag: "Hoeveel watt staat erop?", gids: "/gu10-led-kiezen/",
    opties: [["gu10-35", "35 W"], ["gu10-50", "50 W"]],
    links: [["/gu10-fitting/", "GU10 fitting"], ["/gu10-led-kiezen/", "GU10 LED kiezen"], ["/gu10-dimbaar/", "GU10 dimbaar"], ["/led-inbouwspots-zonder-trafo/", "Inbouwspots zonder trafo"]], shop: [GU10, "Bekijk LED-spots GU10"] },
  { k: "gu53", naam: "Halogeenspot", code: "GU5.3", m: [127, 127], r: [114, 118], type: "halogeen", toon: "gu53-35", vraag: "Hoeveel watt staat erop?", gids: "/gu5-3-led/",
    opties: [["gu53-20", "20 W"], ["gu53-35", "35 W"], ["gu53-50", "50 W"]],
    links: [["/gu5-3-led/", "GU5.3 vervangen"], ["/led-trafo/", "LED trafo"], ["/halogeen/", "Halogeen"]], shop: [GU53, "Bekijk LED-spots GU5.3"] },
  { k: "g9", naam: "Steeklampje", code: "G9", m: [51, 114], r: [32, 105], type: "halogeen", gids: "/g9-led/", set: "g9", opties: [],
    links: [["/g9-led/", "G9 LED-lamp kiezen"], ["/g4-led/", "G4 LED-lampje kiezen"], ["/halogeen-lampjes/", "Halogeen lampjes"]], shop: [STEEK, "Bekijk LED-lampjes G9"] },
  { k: "pl", naam: "PL-lamp", code: "G23 en G24d", m: [102, 316], r: [81, 290], type: "pl", toon: "g24d1-13", vraag: "Welke code en watt staan erop?", gids: "/pl-lamp-vervangen-door-led/",
    opties: [["g23-7", "G23, 7 W"], ["g23-9", "G23, 9 W"], ["g24d1-10", "G24d, 10 W"], ["g24d1-13", "G24d, 13 W"], ["g24d2-18", "G24d, 18 W"], ["g24d3-26", "G24d, 26 W"], ["2g11-18", "2G11, 18 W"], ["2g11-36", "2G11, 36 W"], ["g24q", "G24q, 4 pinnen"]],
    links: [["/pl-lamp-vervangen-door-led/", "PL-lamp vervangen"], ["/voorschakelapparaat/", "Voorschakelapparaat"]], shop: [PLC, "Bekijk LED PL-lampen"] }
];

// Maten van de voeten: /fittingen/ en /g9-led/. m = beeldmaat, streep = [links, breedte] van de maatstreep onder de voet.
const fittingen = [
  { k: "e27", beeld: "e27", naam: "E27", maat: "27 mm", m: [425.5, 350], streep: [116, 194], tekst: "Grote schroefdraad, 27 mm breed.", links: [["/gloeilamp-vervangen-door-led/", "Gloeilamp vervangen"], ["/kennisbank/e27/", "Meer over E27"]], shop: [E27, "Bekijk LED-lampen E27"] },
  { k: "e14", beeld: "e14", naam: "E14", maat: "14 mm", m: [225, 317], streep: [62, 101], tekst: "Kleine schroefdraad, 14 mm breed.", links: [["/led-kaarslamp/", "LED-kaarslamp"], ["/kennisbank/e14/", "Meer over E14"]], shop: [E14, "Bekijk LED-lampen E14"] },
  { k: "gu10", beeld: "gu10", naam: "GU10", maat: "10 mm", m: [253, 269.5], streep: [90, 72], tekst: "Twee pinnen met een dikke kop, 10 mm uit elkaar. 230 V.", links: [["/gu10-fitting/", "GU10 fitting"], ["/gu10-led-kiezen/", "GU10 LED kiezen"]], shop: [GU10, "Bekijk LED-spots GU10"] },
  { k: "gu53", beeld: "gu53", naam: "GU5.3", maat: "5,3 mm", m: [243.5, 253.5], streep: [102, 38], tekst: "Twee dunne rechte pinnen, 5,3 mm uit elkaar. 12 V met trafo.", links: [["/gu5-3-led/", "GU5.3 vervangen"], ["/led-trafo/", "LED trafo"]], shop: [GU53, "Bekijk LED-spots GU5.3"] },
  { k: "g9", beeld: "g9", naam: "G9", maat: "9 mm", m: [166.5, 361], streep: [51, 65], tekst: "Twee gebogen lusjes, 9 mm uit elkaar. 230 V.", links: [["/g9-led/", "G9 LED-lamp kiezen"]], shop: [STEEK, "Bekijk LED-lampjes G9"] },
  { k: "t8", beeld: "t8", naam: "T8", maat: "26 mm", m: [286, 333], streep: [49, 188], tekst: "TL-buis van 26 mm dik. Een T5 is 16 mm dik.", links: [["/t8-of-t5/", "T8 of T5?"], ["/tl-buis-vervangen/", "TL-buis vervangen"]], shop: [T8, "Bekijk LED TL-buizen"] },
  { k: "g24d", beeld: "g24d", naam: "G24d", maat: "2 pinnen", m: [289.5, 338], tekst: "Plastic voet van een PL-C-lamp, met 2 pinnen.", links: [["/pl-lamp-vervangen-door-led/", "PL-lamp vervangen"], ["/pl-lamp-vervangen-door-led/#voet", "Herken de PL-voet"]], shop: [PLC, "Bekijk LED PL-lampen"] }
];
const ook = [["/g4-led/", "G4"], ["/r7s-led/", "R7s"], ["/pl-lamp-vervangen-door-led/#voet", "G23"], ["/pl-lamp-vervangen-door-led/#vier-pinnen", "2G11"], ["/t8-of-t5/", "T5"], ["/kennisbank/b22d/", "B22d"]];

// lampen: [gids, beeld (nacht-oud-), naam, soort]. foto: src/img/, dezelfde als op /per-plek-in-huis/.
const plekken = [
  { id: "woonkamer", naam: "Woonkamer", knop: "LED voor de woonkamer", foto: "woonkamer-lampen", lampen: [["/led-filament-lamp/", "e27", "Hanglamp", "E27"], ["/gu10-led-kiezen/", "gu10", "Spots in het plafond", "GU10"], ["/led-kaarslamp/", "e14", "Wandlamp", "E14"]] },
  { id: "keuken", naam: "Keuken", knop: "LED voor de keuken", foto: "keuken-spots", lampen: [["/gu5-3-led/", "gu53", "Spots onder de kastjes", "GU5.3, 12 V"], ["/t8-of-t5/", "tl", "Dunne TL-buis", "T5"]] },
  { id: "badkamer", naam: "Badkamer", knop: "LED voor de badkamer", foto: "badkamer-spots", lampen: [["/gu10-led-kiezen/", "gu10", "Inbouwspots", "GU10, 230 V"], ["/gu5-3-led/", "gu53", "Inbouwspots", "GU5.3, 12 V"]] },
  { id: "gang", naam: "Gang en hal", knop: "LED voor de gang en hal", foto: "gang-plafondlamp", lampen: [["/pl-lamp-vervangen-door-led/", "pl", "PL-lamp", "G24d"]] },
  { id: "garage", naam: "Garage", knop: "LED voor de garage", foto: "garage", lampen: [["/tl-vervangen-door-led/", "tl", "TL-buis", "T8, 120 cm"]] },
  { id: "schuur", naam: "Schuur", knop: "LED voor de schuur", foto: "schuur", lampen: [["/tl-vervangen-door-led/", "tl", "TL-buis", "T8, 60 of 120 cm"]] },
  { id: "zolder", naam: "Zolder", knop: "LED voor de zolder", foto: "zolder", lampen: [["/tl-vervangen-door-led/", "tl", "TL-buis", "T8, 120 cm"], ["/gloeilamp-vervangen-door-led/", "e27", "Gewone lamp", "E27"]] },
  { id: "hobby", naam: "Hobbyruimte", knop: "LED voor de hobbyruimte", foto: "hobby", lampen: [["/tl-vervangen-door-led/", "tl", "TL-buis", "T8, 120 cm"]] }
];

export default { lampen, fittingen, ook, plekken };
