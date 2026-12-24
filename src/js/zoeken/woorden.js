// Woordenlijst van de zoekfunctie: hoe mensen het noemen -> wat ze bedoelen (begrip).
// Een woord toevoegen? Zet het achter het juiste begrip. Meervoud, verkleinwoord en spelling (c/k, ij/ei, dubbele letters) gaan vanzelf.
export const BEGRIPPEN = {
  // lampen
  tl: "tl tlbuis buis buislamp lichtbuis neon neonbuis neonlamp fluorescentie fluorescentielamp tube balk tlbalk tlbak",
  t8: "t8 tl8 g13", t5: "t5 tl5 g5",
  pl: "pl spaarlamp plug insteeklamp plclamp", pls: "pls g23", plc: "plc g24d g24", pll: "pll 2g11", g24q: "g24q",
  gu10: "gu10 gz10", gu53: "gu53 gu5 mr16 gx53spot", g4: "g4 gu4 mr11", g9: "g9", gy635: "gy635", r7s: "r7s r7 staaflamp staafje", b22: "b22 b22d bajonet bajonetfitting",
  e27: "e27", e14: "e14",
  spot: "spot spotlamp spotverlichting", inbouw: "inbouwspot inbouw inbouwlamp downlight plafondspot", halogeen: "halogeen halogeenlamp halogeenspot",
  steek: "steeklamp insteeklampje capsule capsulelamp prik priklampje staafje",
  gloei: "gloeilamp peer peerlamp peertje bol bollamp bolletje ampul ampoule ampoel standaardlamp",
  kaars: "kaars kaarslamp kaarsvlam vlam kroonluchter luster kandelaar", filament: "filament filamentlamp", vintage: "vintage retro edison ouderwets antiek industrieel nostalgisch sfeerlamp", kooldraad: "kooldraad kooldraadlamp koolstofdraad",
  lamp: "lamp licht verlichting lampje", led: "led ledlamp",
  // onderdelen
  starter: "starter starten opstarten dummystarter opstarter ontsteker startertje", vsa: "voorschakelapparaat voorschakel vsa evsa ballast spoel hf smoorspoel",
  trafo: "trafo transformator driver adapter voeding", armatuur: "armatuur lichtbak lichtbalk behuizing bak kap houder montagebalk", dim: "dim dimmer dimbaar dimmen",
  // wat je wilt weten
  vervang: "vervang vervangen vervanger vervanging verwissel verwisselen wissel wisselen omwisselen verander overstappen inplaats ipv", eruit: "eruit uithalen losdraaien losmaken loskrijgen verwijderen demonteren vast vastzit indraaien indoen erin",
  weg: "weggooien weg afval inleveren milieustraat recyclen recycle prullenbak wegbrengen afvoeren kca containerpark recyclagepark vuilnis gooi inlever glasbak stort", kwik: "kwik giftig gebroken gevallen",
  ombouw: "ombouwen ombouw doorverbinden bedraden bedrading omzetten overbruggen", aansluit: "aansluiten aansluit schema bekabeling",
  kies: "kies kiezen kopen koop bestel bestellen prijs goedkoop goedkope aanbieding welke advies nodig", maat: "maat maten lengte afmeting meten meet formaat centimeter", watt: "wattage vermogen sterk",
  lumen: "lumen lm helder feller fel lichtopbrengst zwak donker", kleur: "kleur kleurtemperatuur lichtkleur warmwit koelwit daglicht kelvin 830 840 865 827 geel", verschil: "verschil of versus vs hetzelfde",
  fitting: "fitting voet lampvoet sok aansluiting schroefdraad vijs pin", kosten: "verbruik verbruikt stroom kosten kost besparen besparing bespaar kwh stroomkosten energie zuinig rekening", verbod: "verboden verbod verkrijgbaar bestaan mag afgeschaft uitgefaseerd", watis: "betekent betekenis definitie",
  heet: "heet warm brand smelt schroeit", water: "ip65 vocht vochtig waterdicht spatwater",
  // klachten
  knipper: "knipper knippert knipperen flikker flikkert flikkeren flikkering flakkert flakkeren flitst stroboscoop pinkt pinken", zoem: "zoem zoemt bromt brommen piept geluid gonst fluit",
  stuk: "kapot stuk defect doorgebrand gesprongen uitgevallen", nietaan: "aanspringt aangaat ontsteekt", past: "past passen",
  // plek
  woonkamer: "woonkamer huiskamer kamer eettafel eetkamer living salon hanglamp", keuken: "keuken aanrecht kookeiland keukenkastje keukenkast werkblad", badkamer: "badkamer douche toilet wc doucheruimte", gang: "gang hal overloop trap trappenhuis entree", garage: "garage carport", schuur: "schuur berging tuinhuis kippenhok stal kot", zolder: "zolder vliering", hobby: "hobbyruimte hobbykamer werkplaats werkbank atelier werkruimte klusruimte",
  // hebben we niet
  auto: "auto autolamp koplamp fiets scooter motor caravan camper h7 h4 h1", strip: "ledstrip strip lichtslang", slim: "hue slim slimme smart wifi app zigbee matter alexa", buiten: "buitenlamp buitenverlichting tuin tuinverlichting tuinlamp sensor bewegingsmelder solar zonnelamp zonnepaneel", kerst: "kerst kerstverlichting kerstboom lichtsnoer", dier: "aquarium terrarium kweeklamp plant plantenlamp groeilamp", apparaat: "koelkast oven afzuigkap magnetron naaimachine diepvries zaklamp noodverlichting beamer", paneel: "ledpaneel paneel bouwlamp straler schijnwerper"
};

// Omschrijvingen: staan al deze woorden in de vraag (in elke volgorde), dan bedoelt iemand waarschijnlijk dit.
// Een | betekent: een van deze woorden.
export const OMSCHRIJVINGEN = [
  ["lang|lange|staaf buis|lamp|licht|staaf", "tl"], ["buis plafond|garage|schuur|zolder|werkplaats", "tl"], ["wit buis", "tl"],
  ["pin|pen|poot|stift dik|bolletje|kop|knop|knobbel|verdikt|stomp|nokje", "gu10"], ["spot kwartslag|draaien|230", "gu10"], ["druk|indruk draai|draaien|draait", "gu10"], ["pin|pen|nok|nokje|knobbel zijkant", "b22"], ["draad los|buiten|armatuur|aangesloten", "aansluit"],
  ["pin|pen|poot|stift dun|recht|spits|naald spot|reflector|inbouw", "gu53"], ["spot 12", "gu53"], ["spot trafo", "gu53"],
  ["lus|oog|oogje|haak|haakje|ring|gebogen", "g9"], ["klein|mini|dun|smal|piepklein pin|pen|poot|stift|naald|spriet", "g4 g9 steek"], ["lamp|glas twee|2 pin|pen|poot|stift|spriet", "g4 g9 steek"],
  ["groot|dik|gewoon|normaal|standaard|breed fitting|draait|draai|schroef|draad|schroefdraad|voet|vijs", "e27"], ["klein|smal|dun|mini draai|draaifoet|fitting|schroef|schroefdraad|voet|vijs", "e14"], ["weet niet", "fitting"], ["geen idee", "fitting"], ["welk soort|type lamp", "fitting"], ["nog koop|kopen|verkrijgbaar|krijgen", "verbod"], ["tl balk", "armatuur"], ["draai|draait|schroef lamp", "gloei e27"],
  ["dubbel|gevouwen|kort|twee|u buis", "pl"], ["vier|4 pin", "pl vierpins"], ["klik lamp", "pl"], ["plastic|vierkant voet|fitting", "pl"], ["plafondlamp|plafonniere", "gang"],
  ["beide|elke|twee kant|uiteinde|zijde contact|pin", "r7s"], ["staaf halogeen|bouwlamp|klein|kort", "r7s"], ["bouwlamp", "r7s"],
  ["gloei|gouden|goud draad|glas|lamp", "vintage filament"], ["zichtbaar|zien draad|gloeidraad", "filament kooldraad"], ["draad in|erin|binnen|bol|peer", "filament"], ["twee|2 draad", "g4 g9 steek"], ["u vormig", "pl"], ["dik pink|vinger|duim", "dikte tl"], ["dun buis", "t5"], ["weinig|meer licht", "lumen"],
  ["busje|dopje|kokertje|tonnetje|potje|cilinder", "starter"], ["klein|rond ding buis|tl", "starter"], ["uiteinde|kant gloei", "starter nietaan"], ["waar|waarheen laat|laten|naartoe|heen|breng|brengen", "weg"], ["blok|kastje|zwaar|doosje tl|bak|armatuur", "vsa"], ["kastje|doosje|blok|dingetje spot", "trafo"], ["zwart uiteinde|kant|rand", "tl stuk"],
  ["niet|nie|ni|nimmer aan|doet|werkt|brandt|meer", "stuk"], ["gaat uit", "stuk"], ["gaat niet", "stuk"], ["niet past", "past"], ["uit|los krijg|haal|draai", "eruit"], ["hoe vervang|wissel|verwissel", "eruit"],
  ["wat is|zijn", "watis"], ["warm|koel|koud|geel wit|licht|kleur", "kleur"], ["mag|kan nog", "verbod"], ["hoe lang", "maat"], ["hoeveel watt|lumen", "lumen"], ["zonder starter", "geenstarter"], ["geen starter", "geenstarter"], ["heeft|zit geen starter", "geenstarter"], ["zonder trafo|transformator", "geentrafo"], ["geen trafo|transformator", "geentrafo"], ["compleet|nieuw armatuur|bak|lichtbak|balk", "armatuur nieuw"],
  ["onder kast|kastje", "keuken"], ["compleet|hele tl", "armatuur nieuw"]
];

// Per pagina: welke begrippen erbij horen en hoe zwaar. `moet` = zonder een van deze begrippen komt de pagina niet bovenaan.
export const PAGINAS = {
  "/tl-vervangen-door-led/": { tl: 4, t8: 2, vervang: 3, led: 2, ombouw: 5, geenstarter: 4, aansluit: 3, knipper: 1, past: 2, kosten: 1, garage: 1 },
  "/led-tl-buis-kiezen/": { tl: 4, led: 2, kies: 3, kleur: 3, lumen: 3, t8: 1, watt: 1, lamp: .5 },
  "/led-tl-buis-maten/": { tl: 3.5, maat: 5, lengte: 5, t8: 1, watt: 2 },
  "/tl-buis-vervangen/": { tl: 4, eruit: 4, vervang: 3, stuk: 3, knipper: 2 },
  "/t8-of-t5/": { t8: 5, t5: 6, tl: 2, verschil: 3, dikte: 5, fitting: 1 },
  "/led-starter/": { starter: 9, tl: 1.5, knipper: 3, stuk: 2, nietaan: 2, moet: "starter knipper stuk nietaan", vervang: 1 },
  "/voorschakelapparaat/": { vsa: 10, geenstarter: 4, zoem: 5, tl: 1.5, moet: "vsa geenstarter zoem" },
  "/led-tl-armatuur-of-buis/": { armatuur: 6, nieuw: 3, tl: 2, water: 4, led: 1, moet: "armatuur water" },
  "/tl-buis-weggooien/": { weg: 9, kwik: 7, tl: 2, moet: "weg kwik" },
  "/halogeen-vervangen-door-led/": { halogeen: 4, spot: 3.5, vervang: 3, led: 1, knipper: 3, gu10: 1, gu53: 1, heet: 3, past: 1 },
  "/halogeen/": { halogeen: 4.5, watis: 3, verbod: 4, kosten: 3 },
  "/halogeen-lampjes/": { halogeen: 3, steek: 5, g4: 3, g9: 3, gy635: 7, r7s: 8, vervang: 1, lamp: .5 },
  "/gu10-fitting/": { gu10: 5, fitting: 4, spot: 1, eruit: 4, verschil: 2 },
  "/gu10-led-kiezen/": { gu10: 5.5, kies: 2, led: 2, lumen: 3, kleur: 3, spot: 2, watt: 1, vervang: 2 },
  "/gu10-dimbaar/": { dim: 7, gu10: 3, spot: 2.5, knipper: 1, zoem: 3, moet: "dim zoem", led: 1 },
  "/gu5-3-led/": { gu53: 7, spot: 1.5, trafo: 2, knipper: 1, fitting: 1, vervang: 1 },
  "/led-trafo/": { trafo: 8, volt12: 3, knipper: 2, zoem: 3, spot: 1, moet: "trafo volt12 zoem", led: 1 },
  "/led-inbouwspots-zonder-trafo/": { inbouw: 5, geentrafo: 8, spot: 2, led: 1, moet: "inbouw geentrafo" },
  "/r7s-led/": { r7s: 9, halogeen: 1, led: 1, vervang: 1 },
  "/g4-led/": { g4: 7, volt12: 2, steek: 2, led: 1, dim: 1, knipper: .5 },
  "/g9-led/": { g9: 7.5, steek: 2, led: 1, dim: 3 },
  "/pl-lamp-vervangen-door-led/": { pl: 6, pls: 5, plc: 5, pll: 5, g24q: 6, vierpins: 3, vervang: 1, led: 1, gang: 1.5, verbod: 2 },
  "/gloeilamp-vervangen-door-led/": { gloei: 4, vervang: 4, led: 3, e27: 4, watt: 2, lumen: 2, kosten: 2, lamp: .8 },
  "/gloeilamp/": { gloei: 5, watis: 2, verbod: 4, kies: 2, e27: 1, watt: 1, kosten: 2 },
  "/led-filament-lamp/": { filament: 7, vintage: 1.5, e27: 1.5, led: 1, dim: 3, woonkamer: 1, gloei: 1 },
  "/vintage-lamp/": { vintage: 7, filament: 1, kooldraad: 1, gloei: 1 },
  "/kooldraadlamp/": { kooldraad: 9, filament: 1, moet: "kooldraad" },
  "/led-kaarslamp/": { kaars: 7, e14: 4.5, dim: 1, led: 1 },
  "/fittingen/": { fitting: 5, b22: 4, e27: 1.5, e14: 1.5, watis: 1, g4: .5, g9: .5, verschil: 1 },
  "/kennisbank/e27/": { e27: 4.5, fitting: 2.5, watis: 3 }, "/kennisbank/e14/": { e14: 4.2, fitting: 3, watis: 3 }, "/kennisbank/b22d/": { b22: 9, moet: "b22" },
  "/kennisbank/lumen/": { lumen: 4.5, watis: 4, watt: 1, lamp: 1 }, "/kennisbank/kleurtemperatuur/": { kleur: 5.5, watis: 3, lamp: 1 }, "/kennisbank/ip65/": { water: 7, badkamer: 1, moet: "water" },
  "/kennisbank/dimmer/": { dim: 6.5, watis: 2, knipper: 1, led: 1.5, lamp: 1, moet: "dim" }, "/kennisbank/kwik/": { kwik: 6.5, watis: 2, moet: "kwik" }, "/kennisbank/tl-verbod/": { verbod: 6, tl: 4, moet: "verbod" }, "/kennisbank/pl-verbod/": { verbod: 5, pl: 5, moet: "verbod" },
  ...Object.fromEntries(["woonkamer", "keuken", "badkamer", "gang", "garage", "schuur", "zolder", "hobby"].map((p) => [`/per-plek-in-huis/#${p}`, { [p]: 6.5, lamp: 1, kies: 1, moet: p }]))
};
// Pagina's die alleen meedoen als dit begrip erin zit, hoe de rest ook scoort
export const BUITEN = {
  auto: "Lampen voor auto, fiets en caravan", strip: "Ledstrips", slim: "Slimme lampen", buiten: "Buitenlampen", kerst: "Kerstverlichting", dier: "Lampen voor planten en aquarium", apparaat: "Lampjes voor apparaten", paneel: "Ledpanelen en bouwlampen"
};
// Hoe we een begrip teruglezen aan de bezoeker ("Begrepen als")
export const NAMEN = { tl: "TL-buis", t8: "T8", t5: "T5", pl: "PL-lamp", pls: "PL-S, G23", plc: "PL-C, G24d", pll: "PL-L, 2G11", g24q: "PL-C, G24q", gu10: "GU10", gu53: "GU5.3", g4: "G4", g9: "G9", gy635: "GY6.35", r7s: "R7s", b22: "B22d", e27: "E27", e14: "E14", spot: "spot", inbouw: "inbouwspot", halogeen: "halogeen", steek: "steeklampje", gloei: "gloeilamp", kaars: "kaarslamp", filament: "filamentlamp", vintage: "vintage lamp", kooldraad: "kooldraadlamp", starter: "starter starten opstarten", vsa: "voorschakelapparaat", trafo: "trafo", armatuur: "armatuur", dim: "dimmen", eruit: "eruit halen", weg: "weggooien", kwik: "kwik", ombouw: "ombouwen", aansluit: "aansluiten", kleur: "lichtkleur", lumen: "hoeveel licht", kosten: "stroomkosten", knipper: "knippert", zoem: "zoemt", stuk: "doet het niet", heet: "wordt heet", geenstarter: "zonder starter", geentrafo: "zonder trafo", water: "vocht", woonkamer: "woonkamer", keuken: "keuken", badkamer: "badkamer", gang: "gang", garage: "garage", schuur: "schuur", zolder: "zolder", hobby: "hobbyruimte", fitting: "fitting", verbod: "nog te koop" };
