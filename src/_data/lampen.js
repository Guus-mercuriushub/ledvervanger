// Bron: productdata Gloeilampgoedkoop (GraphQL, 14 dec 2026). Wattages "vervangt X W" komen uit de productnamen.
// status: "past" = direct vervangen · "ombouw" = armatuur aanpassen · "niet" = niet in het GLG-assortiment
export default {
  tl: {
    label: "TL-buis",
    vraag: "Welke buis heb je?",
    opties: [
      { id: "t8-60", code: "T8", maat: "60 cm", oudW: 18, nieuwW: 9, path: "led-tl/t8-led-tl-buizen.html", nieuw: "LED TL-buis T8, 60 cm, 9 W", starter: true },
      { id: "t8-120", code: "T8", maat: "120 cm", oudW: 36, nieuwW: 18, path: "led-tl/t8-led-tl-buizen.html", nieuw: "LED TL-buis T8, 120 cm, 18 W", starter: true },
      { id: "t8-150", code: "T8", maat: "150 cm", oudW: 58, nieuwW: null, path: "led-tl.html", nieuw: null, starter: true },
      { id: "t5-55", code: "T5", maat: "55 cm", oudW: 14, nieuwW: 9, path: "led-tl/t5-led-tl-buizen.html", nieuw: "LED TL-buis T5 voor HF, 55 cm, 9 W", starter: false },
      { id: "t5-85", code: "T5", maat: "85 cm", oudW: 21, nieuwW: 12, path: "led-tl/t5-led-tl-buizen.html", nieuw: "LED TL-buis T5 voor HF, 85 cm, 12 W", starter: false },
      { id: "t5-115", code: "T5", maat: "115 cm", oudW: 28, nieuwW: 17, path: "led-tl/t5-led-tl-buizen.html", nieuw: "LED TL-buis T5 voor HF, 115 cm, 17 W", starter: false }
    ]
  },
  pl: {
    label: "PL-lamp",
    vraag: "Welke voet en welk wattage?",
    opties: [
      { id: "g23-7", code: "G23", maat: "2 pinnen", oudW: 7, nieuwW: 3.5, path: "led-pl/led-pl-s-lampen.html", nieuw: "LED PL-S, G23, 3,5 W" },
      { id: "g23-9", code: "G23", maat: "2 pinnen", oudW: 9, nieuwW: 5, path: "led-pl/led-pl-s-lampen.html", nieuw: "LED PL-S, G23, 5 W" },
      { id: "g24d1-10", code: "G24d-1", maat: "2 pinnen", oudW: 10, nieuwW: 4.5, path: "led-pl/led-pl-c-lampen.html", nieuw: "LED PL-C, G24d-1, 4,5 W" },
      { id: "g24d1-13", code: "G24d-1", maat: "2 pinnen", oudW: 13, nieuwW: 6.5, path: "led-pl/led-pl-c-lampen.html", nieuw: "LED PL-C, G24d-1, 6,5 W" },
      { id: "g24d2-18", code: "G24d-2", maat: "2 pinnen", oudW: 18, nieuwW: 6.5, path: "led-pl/led-pl-c-lampen.html", nieuw: "LED PL-C, G24d-2, 6,5 W" },
      { id: "g24d3-26", code: "G24d-3", maat: "2 pinnen", oudW: 26, nieuwW: 9, path: "led-pl/led-pl-c-lampen.html", nieuw: "LED PL-C, G24d-3, 9 W" },
      { id: "2g11-18", code: "2G11", maat: "4 pinnen", oudW: 18, nieuwW: 8, path: "led-pl/led-pl-l-lampen.html", nieuw: "LED PL-L, 2G11, 8 W", check: true },
      { id: "2g11-36", code: "2G11", maat: "4 pinnen", oudW: 36, nieuwW: 16.5, path: "led-pl/led-pl-l-lampen.html", nieuw: "LED PL-L, 2G11, 16,5 W", check: true },
      { id: "g24q", code: "G24q", maat: "4 pinnen", oudW: 18, nieuwW: null, path: "led-pl.html", nieuw: null }
    ]
  },
  halogeen: {
    label: "Halogeen",
    vraag: "Welke halogeenlamp heb je?",
    opties: [
      { id: "gu10-35", code: "GU10", maat: "230 V", oudW: 35, nieuwW: 4, schatting: true, path: "led/gu10-spots.html", nieuw: "LED-spot GU10 (3,5 tot 5,5 W)" },
      { id: "gu10-50", code: "GU10", maat: "230 V", oudW: 50, nieuwW: 5, schatting: true, path: "led/gu10-spots.html", nieuw: "LED-spot GU10 (3,5 tot 5,5 W)" },
      { id: "gu53-20", code: "GU5.3", maat: "12 V", oudW: 20, nieuwW: 4, schatting: true, path: "led/inbouwspots-12v-gu4-gu5-3/gu5-3-50mm.html", nieuw: "LED-spot GU5.3, 12 V (3 tot 7 W)", trafo: true },
      { id: "gu53-35", code: "GU5.3", maat: "12 V", oudW: 35, nieuwW: 5, schatting: true, path: "led/inbouwspots-12v-gu4-gu5-3/gu5-3-50mm.html", nieuw: "LED-spot GU5.3, 12 V (3 tot 7 W)", trafo: true },
      { id: "gu53-50", code: "GU5.3", maat: "12 V", oudW: 50, nieuwW: 7, schatting: true, path: "led/inbouwspots-12v-gu4-gu5-3/gu5-3-50mm.html", nieuw: "LED-spot GU5.3, 12 V (3 tot 7 W)", trafo: true },
      { id: "klein", code: "G4, G9 of R7s", maat: "steeklampje of staaflamp", oudW: null, nieuwW: null, blog: true }
    ]
  },
  // Gloeilamp: paren uit src/_data/vergelijk.js (wattages en "vervangt" uit de GLG-productnamen, 15 dec 2026).
  // paar = het vergelijkingsblok in de uitkomst: gloeilamp en LED-filament naast elkaar, allebei gelinkt.
  gloeilamp: {
    label: "Gloeilamp",
    vraag: "Welke gloeilamp heb je?",
    opties: [
      { id: "e27-25", code: "E27", maat: "standaardlamp", oudW: 25, nieuwW: 3, paar: "e27-25", path: "led-filament/standaardlampen.html", nieuw: "LED-filament E27, 3 W" },
      { id: "e27-40", code: "E27", maat: "standaardlamp", oudW: 40, nieuwW: 4, paar: "e27-40", path: "led-filament/standaardlampen.html", nieuw: "LED-filament E27, 4 W" },
      { id: "e27-60", code: "E27", maat: "standaardlamp", oudW: 60, nieuwW: 6, paar: "e27-60", path: "led-filament/standaardlampen.html", nieuw: "LED-filament E27, 6 W" },
      { id: "e27-75", code: "E27", maat: "standaardlamp", oudW: 75, nieuwW: 7, paar: "e27-75", path: "led-filament/standaardlampen.html", nieuw: "LED-filament E27, 7 W" },
      { id: "e14k-25", code: "E14", maat: "kaarslamp", oudW: 25, nieuwW: 3, paar: "e14k-25", path: "led-filament/kaarslampen.html", nieuw: "LED-filament kaars E14, 3 W" },
      { id: "e14k-40", code: "E14", maat: "kaarslamp", oudW: 40, nieuwW: 4, paar: "e14k-40", path: "led-filament/kaarslampen.html", nieuw: "LED-filament kaars E14, 4 W" }
    ]
  }
};
