// Kennisbank van ledvervanger.nl: één bron van waarheid voor begrippen, hun definitie, kerngegevens en bronnen.
// Gebruikt door: /kennisbank/ (overzicht, filter, zoeken), /kennisbank/<slug>/ (begrippagina's),
// het blok "Begrippen in dit artikel", de agentdatatabel en scripts/interne-links.mjs (automatische contextlinks).
//
// Regels (zie team/interne-links.md):
// - Elk feit in `gegevens` heeft een bron uit BRON hieronder, of verwijst naar een gids op deze site die de bron noemt.
// - `artikel`: bestaat er al een gids die dit begrip uitlegt, dan krijgt het begrip GEEN eigen pagina (één zoekintentie per URL);
//   links gaan dan naar die gids.
// - Een eigen pagina komt er alleen als het begrip in minstens 2 pagina's voorkomt (zie `eigen` onderaan). Anders staat het
//   alleen op het overzicht, met een anker (/kennisbank/#<slug>).
// - `alias`: woorden waarop de automatische links reageren. Codes (E27, G13) hoofdlettergevoelig, woorden niet.
import fs from "node:fs";

const BRON = {
  edison: { label: "Wikipedia: Edison screw (lampvoeten met schroefdraad)", href: "https://en.wikipedia.org/wiki/Edison_screw" },
  bipin: { label: "Wikipedia: Bi-pin lamp base (lampvoeten met twee pinnen)", href: "https://en.wikipedia.org/wiki/Bi-pin_lamp_base" },
  hue: { label: "Philips Hue: lampmaten en fittingen", href: "https://www.philips-hue.com/nl-be/explore-hue/blog/bulb-size-guide" },
  lights: { label: "Lights.ie: soorten lampvoeten", href: "https://www.lights.ie/inspiration/light-bulb-base-types" },
  iec: { label: "IEC 62732: driecijferige code voor kleurweergave en kleurtemperatuur", href: "https://www.vde-verlag.de/iec-normen/preview-pdf/info_iec62732%7Bed1.0%7Den.pdf" },
  rvoLed: { label: "RVO: LED, bewust omgaan met licht (2014)", href: "https://www.rvo.nl/sites/default/files/2014/06/LED-Bewust%20omgaan%20met%20licht%20-%202014.pdf" },
  cbLumen: { label: "Consumentenbond: hoeveel lumen heb ik nodig?", href: "https://www.consumentenbond.nl/ledlamp/hoeveel-lumen-heb-ik-nodig" },
  vlaanderen: { label: "Vlaanderen.be: verlichting", href: "https://www.vlaanderen.be/bouwen-wonen-en-energie/energieverbruik-en-kosten-verminderen/besparen-op-uw-energieverbruik/verlichting" },
  rvoTl: { label: "RVO: vervang TL8-buizen door ledbuizen", href: "https://www.rvo.nl/energiemaatregelen/gf2" },
  rvoT5: { label: "RVO: vervang ingebouwde plafondarmaturen met TL8-buizen", href: "https://www.rvo.nl/energiemaatregelen/gf14" },
  glgInstallatie: { label: "Gloeilampgoedkoop: installatie van een LED TL-buis", href: "https://gloeilampgoedkoop.nl/tl-led-buis-installatie" },
  hueBridge: { label: "Philips Hue: Hue Bridge", href: "https://www.philips-hue.com/nl-nl/p/hue-bridge/8719514342620" },
  rijksFluo: { label: "Rijksoverheid: welke fluorescentielampen kan ik niet meer kopen?", href: "https://www.rijksoverheid.nl/vraag-en-antwoord/afval/welke-fluorescentielampen-kan-ik-niet-meer-kopen" },
  kwik: { label: "Antwoord van de minister op Kamervragen (2019)", href: "https://zoek.officielebekendmakingen.nl/ah-tk-20182019-2991.pdf" },
  signifyPl: { label: "Signify: vervangers voor PL-lampen (CFL-ni), 2023", href: "https://www.assets.signify.com/is/content/Signify/Assets/signify/netherlands/20230425-nl-cfl-ni-replacement-2023.pdf" },
  signifyVoorraad: { label: "Signify: het einde van de fluorescentielamp in 2023 (Duits, pdf)", href: "https://www.assets.signify.com/is/content/Signify/Assets/signify/germany/20221205-sf-3-pager-legislation-de.pdf" },
  signifyTrafo: { label: "Signify: compatibiliteitslijst trafo's en LED-lampen, oktober 2025 (Engels, pdf)", href: "https://www.assets.signify.com/is/content/PhilipsLighting/Assets/philips-lighting/united-kingdom/20250912-eu-led-lamp-low-voltage-dimmer-compatability-list.pdf" },
  milieuKwh: { label: "Milieu Centraal: grote energieslurpers (rekenvoorbeeld kWh)", href: "https://www.milieucentraal.nl/energie-besparen/apparaten-in-huis/grote-energieslurpers/" },
  matter: { label: "Wikipedia: Matter (standaard voor slimme apparaten)", href: "https://en.wikipedia.org/wiki/Matter_(standard)" },
  zigbee: { label: "Homey: wat is Zigbee?", href: "https://homey.app/nl-nl/wiki/wat-is-zigbee/" },
  par: { label: "1000Bulbs: PAR-lampen, vorm en maat (Engels)", href: "https://blog.1000bulbs.com/home/light-bulb-shape-guide-par-shape" },
  luxWiki: { label: "Wikipedia: lux (eenheid)", href: "https://nl.wikipedia.org/wiki/Lux_(eenheid)" },
  volta: { label: "Volta: flikkeren en nagloeien van LED (pdf)", href: "https://volta-org.be/media/pwvfq2vq/leds-zijn-gevoelig-herken-en-verhelp-flikkeren-en-nagloeien.pdf" },
  ltt: { label: "LTT: GX53 LED-lampen (Engels)", href: "https://www.ltt-versand.de/en/light/illuminants/led-lamps/led-lamps-socket-gx53/" },
  ledvanceGx53: { label: "Ledvance: datablad GX53 LED (Engels, pdf)", href: "https://ledvance.com/00_Free_To_Use/asset-6719157_ST_GX53_40_100_6_W_2700K_GX53.pdf" },
  glg: { label: "Productgegevens Gloeilampgoedkoop", href: "https://gloeilampgoedkoop.nl/" }
};

const categorieen = [
  { id: "fittingen", naam: "Fittingen", line: "De voet van de lamp: schroef, bajonet of pinnen" },
  { id: "lamptypes", naam: "Lamptypes", line: "TL, PL, halogeen, gloeilamp en hun LED-vervangers" },
  { id: "onderdelen", naam: "Onderdelen", line: "Starter, voorschakelapparaat, trafo, dimmer en armatuur" },
  { id: "licht", naam: "Licht en verbruik", line: "Lumen, watt, kleurtemperatuur en kleurweergave" },
  { id: "regels", naam: "Regels en afval", line: "Verboden op TL en PL, kwik en inleveren" }
];

const lijst = [
  // ---------------------------------------------------------------- fittingen
  { slug: "e27", term: "E27", cat: "fittingen", alias: ["E27"],
    kort: "E27 is de grote schroeffitting: de E staat voor Edison, het getal voor de diameter van de schroefdraad, 27 mm.",
    uitleg: ["Je draait een lamp met een E27-voet in de fitting. De meeste hanglampen, staande lampen en plafondlampen in huis hebben deze fitting.", "Een LED-lamp met een E27-voet past in dezelfde fitting als je gloeilamp. Kies dezelfde vorm, zodat hij in de kap past."],
    gegevens: [{ p: "Soort voet", w: "schroefdraad (Edison)", bron: "edison" }, { p: "Diameter schroefdraad", w: "27 mm", bron: "edison" }],
    verwant: ["e14", "b22d", "gloeilamp"] },
  { slug: "e14", term: "E14", cat: "fittingen", alias: ["E14"],
    kort: "E14 is de kleine schroeffitting, met een schroefdraad van 14 mm. Je vindt hem vooral bij kaarslampen en kleine lampjes.",
    uitleg: ["Een E14-lamp draai je in de fitting, net als een E27, maar de schroefdraad is half zo breed. Een E14-lamp past dus niet in een E27-fitting.", "Kaarslampen in kroonluchters en wandlampen hebben meestal E14. Een LED-kaarslamp met E14 past in dezelfde fitting."],
    gegevens: [{ p: "Soort voet", w: "schroefdraad (Edison)", bron: "edison" }, { p: "Diameter schroefdraad", w: "14 mm", bron: "edison" }],
    verwant: ["e27", "kaarslamp"] },
  { slug: "b22d", term: "B22d", cat: "fittingen", alias: ["B22d", "B22"],
    kort: "B22d is een bajonetfitting: een gladde voet met twee nokjes die je erin drukt en een kwartslag draait. Het getal is de diameter in millimeter.",
    uitleg: ["Je herkent een B22d aan de twee nokjes op de zijkant van de voet, in plaats van schroefdraad.", "Een LED-lamp met B22d-voet past in dezelfde fitting als je gloeilamp met B22d."],
    gegevens: [{ p: "Soort voet", w: "bajonet met twee nokjes", bron: null }, { p: "Diameter", w: "22 mm", bron: "hue" }],
    zie: "/fittingen/", verwant: ["e27", "gloeilamp"] },
  { slug: "gu10", term: "GU10", cat: "fittingen", alias: ["GU10"], artikel: "/gu10-fitting/",
    kort: "GU10 is de fitting van een spot met twee korte pinnen met een dikke kop, 10 mm uit elkaar. Je draait hem een kwartslag vast; hij werkt op 230 V.",
    gegevens: [{ p: "Afstand tussen de pinnen", w: "10 mm", bron: "bipin" }, { p: "Spanning", w: "230 V, zonder trafo", bron: null }],
    verwant: ["gu53", "halogeenspot"] },
  { slug: "gu53", term: "GU5.3", cat: "fittingen", alias: ["GU5.3", "GU5,3"], artikel: "/gu5-3-led/",
    kort: "GU5.3 is de fitting van een 12V-spot met twee dunne, rechte pinnen. Je trekt hem recht uit de fitting; hij werkt via een trafo.",
    gegevens: [{ p: "Spanning", w: "12 V, via een trafo", bron: null }],
    verwant: ["gu10", "trafo", "halogeenspot"] },
  { slug: "gu4", term: "GU4", cat: "fittingen", alias: ["GU4"], artikel: "/led-inbouwspots-zonder-trafo/",
    kort: "GU4 is de fitting van een kleine 12V-spot met twee rechte pinnen, 4 mm uit elkaar. De pinnen zijn dikker dan die van een G4.",
    gegevens: [{ p: "Afstand tussen de pinnen", w: "4 mm", bron: "bipin" }, { p: "Dikte van de pinnen", w: "ongeveer 1 mm", bron: "bipin" }, { p: "Spanning", w: "12 V, via een trafo", bron: null }],
    verwant: ["gu53", "g4", "trafo"] },
  { slug: "gx53", term: "GX53", cat: "fittingen", alias: ["GX53"], artikel: "/gx53-led/",
    kort: "GX53 is de voet van een platte, ronde lamp op 230 V. De twee contacten zitten 53 mm uit elkaar en je draait de lamp vast.",
    gegevens: [{ p: "Afstand tussen de contacten", w: "53 mm", bron: "ltt" }, { p: "Sluiting", w: "bajonet, zoals bij GU10", bron: "ltt" }, { p: "Spanning", w: "230 V", bron: "ledvanceGx53" }],
    verwant: ["gu10", "g9"] },
  { slug: "g4", term: "G4", cat: "fittingen", alias: ["G4"], artikel: "/g4-led/",
    kort: "G4 is de fitting van een klein steeklampje met twee dunne, rechte pinnen, 4 mm uit elkaar.",
    gegevens: [{ p: "Afstand tussen de pinnen", w: "4 mm", bron: "bipin" }],
    verwant: ["g9", "gu53"] },
  { slug: "g9", term: "G9", cat: "fittingen", alias: ["G9"], artikel: "/g9-led/",
    kort: "G9 is de fitting van een steeklampje met twee gebogen lusjes in plaats van rechte pinnen, 9 mm uit elkaar.",
    gegevens: [{ p: "Afstand tussen de lusjes", w: "9 mm", bron: "lights" }],
    verwant: ["g4"] },
  { slug: "gy635", term: "GY6.35", cat: "fittingen", alias: ["GY6.35", "GY6,35"], artikel: "/halogeen-lampjes/",
    kort: "GY6.35 is de fitting van een steeklampje op 12 V met twee dunne, rechte pinnen. De pinnen zijn dikker dan die van een G4.",
    gegevens: [{ p: "Spanning", w: "12 V, via een trafo", bron: null }],
    verwant: ["g4", "g9", "trafo"] },
  { slug: "r7s", term: "R7s", cat: "fittingen", alias: ["R7s"],
    kort: "R7s is de fitting van een staaflamp met aan beide uiteinden een contact.",
    gegevens: [], zie: "/fittingen/", verwant: ["halogeenspot"] },
  { slug: "g13", term: "G13", cat: "fittingen", alias: ["G13"],
    kort: "G13 is de fitting van een T8-TL-buis: aan elk uiteinde twee pinnen, ongeveer 13 mm (12,7 mm) uit elkaar.",
    uitleg: ["Een LED-buis voor T8 heeft dezelfde G13-pinnen en past in dezelfde houders. Of hij direct werkt, hangt af van het voorschakelapparaat.", "Een T5 heeft een andere fitting (G5) en past niet in een G13-houder."],
    gegevens: [{ p: "Afstand tussen de pinnen", w: "12,7 mm", bron: "bipin" }, { p: "Hoort bij", w: "T8-buis (ook T10 en T12)", bron: "bipin" }],
    verwant: ["t8", "g5", "starter"] },
  { slug: "g5", term: "G5", cat: "fittingen", alias: ["G5"],
    kort: "G5 is de fitting van een T5-TL-buis: aan elk uiteinde twee pinnen, 5 mm uit elkaar.",
    uitleg: ["Een T5 werkt met een elektronisch voorschakelapparaat. Kies daarom een LED-buis die voor HF gemaakt is: die past direct. Een LED-buis T5 met EM/Mains in de naam werkt pas na ombouwen naar netspanning."],
    gegevens: [{ p: "Afstand tussen de pinnen", w: "5 mm", bron: "lights" }, { p: "Hoort bij", w: "T5-buis", bron: "lights" }],
    verwant: ["t5", "g13", "voorschakelapparaat"] },
  { slug: "g23", term: "G23", cat: "fittingen", alias: ["G23"], artikel: "/pl-lamp-vervangen-door-led/",
    kort: "G23 is de voet van een PL-S-lamp: één dubbele buis op een plastic voet met 2 pinnen. De starter zit in de voet.",
    gegevens: [{ p: "Aantal pinnen", w: "2", bron: null }], verwant: ["g24d", "2g11", "pl-lamp"] },
  { slug: "g24d", term: "G24d", cat: "fittingen", alias: ["G24d"], artikel: "/pl-lamp-vervangen-door-led/",
    kort: "G24d is de voet van een PL-C-lamp: twee dubbele buizen op een voet met 2 pinnen. Het cijfer erachter (1, 2, 3) zegt hoe de nokjes staan.",
    gegevens: [{ p: "Aantal pinnen", w: "2", bron: null }], verwant: ["g23", "2g11", "pl-lamp"] },
  { slug: "g24q", term: "G24q", cat: "fittingen", alias: ["G24q"], artikel: "/pl-lamp-vervangen-door-led/",
    kort: "G24q is de voet van een PL-C-lamp met 4 pinnen. Een LED met G24d-voet past er niet in: die heeft 2 pinnen.",
    gegevens: [{ p: "Aantal pinnen", w: "4", bron: null }], verwant: ["g24d", "2g11", "pl-lamp"] },
  { slug: "2g11", term: "2G11", cat: "fittingen", alias: ["2G11"], artikel: "/pl-lamp-vervangen-door-led/",
    kort: "2G11 is de voet van een PL-L-lamp: een lange, platte lamp met 4 pinnen op een rij. Of een LED direct past, hangt af van het voorschakelapparaat.",
    gegevens: [{ p: "Aantal pinnen", w: "4", bron: null }], verwant: ["g24d", "voorschakelapparaat", "pl-lamp"] },

  // ---------------------------------------------------------------- lamptypes
  { slug: "tl-buis", term: "TL-buis", cat: "lamptypes", alias: ["TL-buis", "TL-buizen"], artikel: "/tl-vervangen-door-led/",
    kort: "Een TL-buis is een rechte fluorescentiebuis met aan beide uiteinden pinnen. De gangbare maten zijn T8 (26 mm) en T5 (16 mm).",
    gegevens: [{ p: "Op de EU-markt brengen", w: "niet meer sinds 24 augustus 2023 (T5, T8, T12)", bron: "rvoTl" }],
    verwant: ["t8", "t5", "starter", "tl-verbod"] },
  { slug: "t8", term: "T8", cat: "lamptypes", alias: ["T8"], artikel: "/t8-of-t5/",
    kort: "T8 is een TL-buis van 26 mm dik, met een G13-fitting en meestal een starter. Een LED-buis past dan direct.",
    gegevens: [{ p: "Diameter", w: "26 mm (8/8 inch)", bron: null }, { p: "Fitting", w: "G13", bron: "bipin" }],
    verwant: ["t5", "g13", "starter"] },
  { slug: "t5", term: "T5", cat: "lamptypes", alias: ["T5"], artikel: "/t8-of-t5/",
    kort: "T5 is een TL-buis van 16 mm dik, met een G5-fitting en een elektronisch voorschakelapparaat. Een LED-buis die voor HF gemaakt is, past direct.",
    gegevens: [{ p: "Diameter", w: "16 mm (5/8 inch)", bron: null }, { p: "Voorschakelapparaat", w: "hoogfrequent (HF)", bron: "rvoT5" }],
    verwant: ["t8", "g5", "voorschakelapparaat"] },
  { slug: "t12", term: "T12", cat: "lamptypes", alias: ["T12"], artikel: "/t8-of-t5/",
    kort: "T12 is een oude, dikke TL-buis: de Rijksoverheid noemt een diameter van meer dan 28 mm. Nieuwe T12-buizen mogen niet meer op de EU-markt komen.",
    gegevens: [{ p: "Diameter", w: "meer dan 28 mm", bron: "rijksFluo" }, { p: "Op de EU-markt brengen", w: "niet meer sinds 24 augustus 2023", bron: "rvoT5" }],
    verwant: ["t8", "t5", "tl-verbod"] },
  { slug: "pl-lamp", term: "PL-lamp", cat: "lamptypes", alias: ["PL-lamp", "PL-lampen", "PL-insteeklamp", "PL-insteeklampen", "PL-S", "PL-C", "PL-L"], artikel: "/pl-lamp-vervangen-door-led/",
    kort: "Een PL-lamp is een compacte fluorescentielamp met een insteekvoet: G23, G24d (2 pinnen) of 2G11 (4 pinnen).",
    gegevens: [{ p: "Productie en import in de EU", w: "gestopt sinds 24 februari 2023", bron: "signifyPl" }],
    verwant: ["g23", "g24d", "2g11", "pl-verbod"] },
  { slug: "halogeenspot", term: "Halogeenspot", cat: "lamptypes", alias: ["halogeenspot", "halogeenspots"], artikel: "/halogeen-vervangen-door-led/",
    kort: "Een halogeenspot is een kleine reflectorlamp, meestal met een GU10-voet (230 V) of een GU5.3-voet (12 V).",
    gegevens: [], verwant: ["gu10", "gu53", "trafo"] },
  { slug: "gloeilamp", term: "Gloeilamp", cat: "lamptypes", alias: ["gloeilamp", "gloeilampen"], artikel: "/gloeilamp/",
    kort: "Een gloeilamp is een lamp met een dunne draad in het glas. Stroom maakt de draad heet, zodat hij licht geeft.",
    gegevens: [], verwant: ["e27", "e14", "led-filamentlamp", "lumen"] },
  { slug: "led-filamentlamp", term: "LED-filamentlamp", cat: "lamptypes", alias: ["LED-filamentlamp", "LED-filamentlampen", "LED-filament"], artikel: "/led-filament-lamp/",
    kort: "Een LED-filamentlamp is een LED-lamp met dunne lichtstaafjes achter helder glas. Hij lijkt op een gloeilamp en past in dezelfde fitting.",
    gegevens: [], verwant: ["gloeilamp", "kooldraadlamp", "e27"] },
  { slug: "kaarslamp", term: "Kaarslamp", cat: "lamptypes", alias: ["kaarslamp", "kaarslampen", "LED-kaarslamp"], artikel: "/led-kaarslamp/",
    kort: "Een kaarslamp is een lamp in de vorm van een kaarsvlam, meestal met een E14-fitting. Er zijn ook LED-kaarslampen.",
    gegevens: [], verwant: ["e14", "gloeilamp"] },
  { slug: "kooldraadlamp", term: "Kooldraadlamp", cat: "lamptypes", alias: ["kooldraadlamp", "kooldraadlampen", "Edison lamp"], artikel: "/kooldraadlamp/",
    kort: "Een kooldraadlamp of vintage lamp heeft een zichtbare gloeidraad achter helder of goudkleurig glas. Er is ook een LED-versie in dezelfde vorm.",
    gegevens: [], verwant: ["led-filamentlamp", "gloeilamp"] },
  { slug: "par16", term: "PAR16", cat: "lamptypes", alias: ["PAR16"], artikel: "/gu10-led-kiezen/",
    kort: "PAR16 is een maat van een reflectorlamp. Het getal is de grootste diameter in achtsten van een inch: 16/8 is 2 inch, ongeveer 5 cm.",
    gegevens: [{ p: "Diameter", w: "2 inch (16/8 inch), ongeveer 5 cm", bron: "par" }, { p: "PAR", w: "Parabolic Aluminized Reflector", bron: "par" }],
    verwant: ["gu10", "halogeenspot"] },

  // ---------------------------------------------------------------- onderdelen
  { slug: "starter", term: "Starter", cat: "onderdelen", alias: ["LED-starter", "starter", "starters"], artikel: "/led-starter/",
    kort: "Een starter is een busje van een paar centimeter in een TL-armatuur dat de buis laat ontsteken. Bij een LED-buis maakt hij plaats voor een LED-starter.",
    gegevens: [{ p: "Voorbeeld uit het aanbod", w: "S10 voor buizen van 4 tot 65 W, S2 voor 4 tot 22 W", bron: "glg" }],
    verwant: ["voorschakelapparaat", "t8", "g13"] },
  { slug: "voorschakelapparaat", term: "Voorschakelapparaat", cat: "onderdelen", alias: ["voorschakelapparaat", "voorschakelapparaten", "HF-armatuur", "elektronisch voorschakelapparaat"], artikel: "/voorschakelapparaat/",
    kort: "Het voorschakelapparaat regelt de stroom door een TL- of PL-lamp. Conventioneel (spoel) werkt met een starter, elektronisch (HF) zonder.",
    gegevens: [{ p: "Soorten", w: "conventioneel (spoel, met starter) en elektronisch (HF, zonder starter)", bron: "glgInstallatie" }],
    verwant: ["starter", "hf", "em", "t5"] },
  { slug: "hf", term: "HF", cat: "onderdelen", alias: ["HF"], artikel: "/voorschakelapparaat/",
    kort: "HF betekent hoogfrequent. Een armatuur met HF heeft een elektronisch voorschakelapparaat en geen starter. Er hoort een LED-buis bij die voor HF gemaakt is.",
    gegevens: [{ p: "Voorschakelapparaat", w: "elektronisch", bron: "glgInstallatie" }, { p: "Herkennen", w: "er zit geen starter in het armatuur", bron: "glgInstallatie" }],
    verwant: ["voorschakelapparaat", "em", "t5"] },
  { slug: "em", term: "EM/Mains", cat: "onderdelen", alias: ["EM/Mains", "EM"], artikel: "/voorschakelapparaat/",
    kort: "EM/Mains in de naam van een LED-buis betekent: voor een armatuur met spoel en starter (EM), of direct op 230 V nadat het voorschakelapparaat eruit is (Mains).",
    gegevens: [{ p: "EM herkennen", w: "er zit een starter in het armatuur", bron: "glgInstallatie" }, { p: "Mains", w: "voorschakelapparaat verwijderd, buis direct op 230 V", bron: "glgInstallatie" }],
    verwant: ["hf", "voorschakelapparaat", "starter"] },
  { slug: "trafo", updated: "2026-12-22", term: "Trafo", cat: "onderdelen", alias: ["trafo", "trafo's", "transformator"],
    kort: "Een trafo zet 230 V om naar 12 V voor spots met een GU5.3-voet. Het wattbereik op een halogeentrafo geldt voor halogeen; voor LED is het bereik lager.",
    uitleg: ["Past de trafo niet bij de LED-spot, dan kan de spot flikkeren. Tel het wattage van alle spots op de trafo op en zoek de trafo op in de lijst van de lampfabrikant.", "Kies bij een 12V-trafo een LED-spot voor 12 V, niet voor 24 V."],
    gegevens: [{ p: "Uitgangsspanning bij GU5.3", w: "12 V", bron: null }, { p: "LED-bereik van geteste trafo's van 20 tot 70 W", w: "4 tot 14 W (Philips LED-lampen)", bron: "signifyTrafo" }],
    zie: "/gu5-3-led/", verwant: ["gu53", "halogeenspot", "dimmer"] },
  { slug: "dimmer", updated: "2026-12-25", term: "Dimmer", cat: "onderdelen", alias: ["dimmer", "dimmers", "dimbaar", "dimbare"],
    kort: "Een LED dim je alleen als de lamp dimbaar is én de dimmer geschikt is voor LED. Een oude gloeilampdimmer kan een LED laten flikkeren of zoemen.",
    uitleg: ["Of een lamp dimbaar is, staat in de naam of op de verpakking. Welke dimmer past, staat niet altijd in de productdata: kijk op de verpakking of bij de fabrikant.", "Voor spots op 230 V staat de keuze uitgelegd bij dimbare GU10-spots. Twijfel je over je lamp, zoek dan eerst op welke lamp je hebt en lees de gids over die soort."],
    gegevens: [], zie: "/led-dimmen/", verwant: ["trafo", "led-filamentlamp"] },
  { slug: "armatuur", term: "LED-armatuur", cat: "onderdelen", alias: ["LED-armatuur", "LED-armaturen", "LED TL-armatuur"], artikel: "/led-tl-armatuur-of-buis/",
    kort: "Een LED-armatuur is een complete lamp met ingebouwde LED of met een LED-buis, als vervanger van een TL-armatuur dat je niet wilt ombouwen.",
    gegevens: [], verwant: ["ip65", "voorschakelapparaat"] },
  { slug: "ip65", term: "IP65", cat: "onderdelen", alias: ["IP65"],
    kort: "IP65 betekent dat een armatuur beschermd is tegen stof en tegen waterstralen, bijvoorbeeld voor een schuur, stal of parkeergarage.",
    gegevens: [], zie: "/led-tl-armatuur-of-buis/", verwant: ["armatuur"] },
  { slug: "fase-afsnijding", term: "Fase-afsnijding", cat: "onderdelen", alias: ["fase-afsnijding", "trailing edge", "fase-afsnijdingsdimmer"], artikel: "/led-dimmen/",
    kort: "Fase-afsnijding (trailing edge) is een manier van dimmen die volgens Volta veel beter bij LED past dan de klassieke dimmer voor gloeilampen.",
    gegevens: [{ p: "Andere naam", w: "trailing edge", bron: "volta" }, { p: "Niet geschikt voor", w: "klassieke gewikkelde trafo's", bron: "volta" }],
    verwant: ["dimmer", "trafo"] },
  { slug: "matter", term: "Matter", cat: "onderdelen", alias: ["Matter"], artikel: "/slimme-inbouwspots/",
    kort: "Matter is een standaard waarmee slimme lampen en andere apparaten van verschillende merken samenwerken. Je hebt er een Matter-controller voor nodig.",
    gegevens: [{ p: "Verbinding", w: "wifi, ethernet of Thread", bron: "matter" }, { p: "Nodig", w: "een Matter-controller in je netwerk", bron: "matter" }, { p: "Beheerder", w: "Connectivity Standards Alliance (CSA)", bron: "matter" }],
    verwant: ["zigbee", "gu10"] },
  { slug: "zigbee", term: "Zigbee", cat: "onderdelen", alias: ["Zigbee"], artikel: "/hue-gu10-alternatief/",
    kort: "Zigbee is een draadloze techniek voor slimme apparaten. Lampen met Zigbee geven het signaal aan elkaar door en werken via een hub, zoals de Hue Bridge.",
    gegevens: [{ p: "Frequentie", w: "2,4 GHz, net als wifi en Bluetooth", bron: "zigbee" }, { p: "Nodig", w: "een hub", bron: "zigbee" }],
    verwant: ["matter", "hue-bridge", "gu10"] },
  { slug: "hue-bridge", term: "Hue Bridge", cat: "onderdelen", alias: ["Hue Bridge"], artikel: "/hue-gu10-alternatief/",
    kort: "De Hue Bridge is het kastje van Philips Hue dat je slimme lampen met elkaar verbindt via Zigbee.",
    gegevens: [{ p: "Aantal", w: "50 lampen en 12 accessoires (gewone Hue Bridge)", bron: "hueBridge" }, { p: "Draadloos", w: "Bluetooth en Zigbee", bron: "hueBridge" }],
    verwant: ["zigbee", "matter"] },

  // ---------------------------------------------------------------- licht en verbruik
  { slug: "lumen", updated: "2026-12-25", term: "Lumen", cat: "licht", alias: ["lumen", "lm"],
    kort: "Lumen (lm) is de hoeveelheid licht die een lamp uitstraalt. Hoe meer lumen, hoe feller. Watt zegt hoeveel stroom hij gebruikt, niet hoeveel licht hij geeft.",
    uitleg: ["Met lumen vergelijk je lampen van verschillende soorten, zoals een gloeilamp en een LED. Een gloeilamp haalt ongeveer 10 lumen per watt, een LED eerder 100.", "Bij een TL-vervanger telt ook de richting: een LED-buis schijnt vooral naar beneden, een TL-buis rondom.", "Zoek eerst op welke lamp je hebt. In de gids over die soort lees je welke LED past, daarna vergelijk je de lumen."],
    gegevens: [{ p: "Eenheid", w: "lumen (lm), lichtstroom", bron: "cbLumen" }, { p: "Gloeilamp", w: "ongeveer 10 lm per watt", bron: "vlaanderen" }, { p: "LED-lamp", w: "ongeveer 100 lm per watt", bron: "vlaanderen" }],
    zie: "/wat-is-lumen/", verwant: ["watt", "kleurtemperatuur"] },
  { slug: "lux", term: "Lux", cat: "licht", alias: ["lux"], artikel: "/wat-is-lumen/",
    kort: "Lux (lx) is de hoeveelheid licht op een oppervlak, zoals een tafel. 1 lux is 1 lumen per vierkante meter.",
    gegevens: [{ p: "Eenheid", w: "1 lux = 1 lumen per m²", bron: "luxWiki" }],
    verwant: ["lumen", "watt"] },
  { slug: "watt", updated: "2026-12-25", term: "Watt", cat: "licht", alias: ["wattage", "watt"],
    kort: "Watt (W) is het elektrisch vermogen van een lamp: hoeveel stroom hij gebruikt. Voor de hoeveelheid licht kijk je naar lumen.",
    uitleg: ["Op deze site reken je de besparing zo uit: (oud wattage min LED-wattage) x uren per dag x 365 / 1000 x € 0,30 per kWh.", "Gloeilampgoedkoop zet bij een LED welk wattage gloeilamp hij vervangt, bijvoorbeeld 4 W voor 40 W. Dat is een aanduiding, geen meting.", "Stroom betaal je per kilowattuur (kWh). Dat is het vermogen maal de tijd: een apparaat van 1.000 W dat een uur aanstaat, gebruikt 1 kWh.", "Welke LED de vervanger is, hangt af van de soort. Zoek eerst op welke lamp je hebt en ga dan naar de gids."],
    gegevens: [{ p: "Eenheid", w: "watt (W), elektrisch vermogen", bron: "cbLumen" }, { p: "1.000 W, een uur lang aan", w: "1 kWh stroom", bron: "milieuKwh" }],
    zie: "/lumen-en-watt/", verwant: ["lumen"] },
  { slug: "kleurtemperatuur", updated: "2026-12-25", term: "Kleurtemperatuur", cat: "licht", alias: ["kleurtemperatuur", "kelvin", "warm wit", "warmwit", "daglicht"],
    kort: "Kleurtemperatuur, in kelvin (K), zegt hoe warm of koel wit licht eruitziet. Hoe lager het getal, hoe warmer en geler het licht.",
    uitleg: ["Warmwit ligt volgens de RVO rond 2900 tot 3000 K. Licht van 4000 K heet bij Gloeilampgoedkoop en op deze site koel wit (lichtkleur 840); daglicht, zoals bij lichtkleur 865, is 6500 K. De RVO noemt 3300 tot 4000 K neutraalwit.", "Kleurtemperatuur zegt niets over hoe natuurgetrouw kleuren eruitzien; daarvoor kijk je naar de kleurweergave (Ra)."],
    gegevens: [{ p: "Eenheid", w: "kelvin (K)", bron: "rvoLed" }, { p: "Extra warmwit", w: "2000 tot 2900 K", bron: "rvoLed" }, { p: "Warmwit", w: "2900 tot 3000 K", bron: "rvoLed" }, { p: "Neutraalwit (indeling RVO)", w: "3300 tot 4000 K", bron: "rvoLed" }],
    zie: "/kleurtemperatuur/", verwant: ["lichtkleurcode", "ra"] },
  { slug: "lichtkleurcode", updated: "2026-12-25", term: "Lichtkleurcode (830, 840, 865)", titel: "Lichtkleurcode 830, 840, 865: wat is het? | Ledvervanger", cat: "licht", alias: ["lichtkleur", "830", "840", "865"],
    kort: "Een lichtkleurcode als 840 heeft drie cijfers: het eerste is de klasse van de kleurweergave (8 = Ra 80 tot 89), de laatste twee de kleurtemperatuur gedeeld door 100 (40 = 4000 K).",
    uitleg: ["830 is dus Ra 80 tot 89 bij 3000 K (warmwit), 840 is 4000 K (koel wit) en 865 is 6500 K (daglicht).", "Begint de code met 9, zoals 930, dan is de kleurweergave Ra 90 of hoger."],
    gegevens: [{ p: "Eerste cijfer", w: "klasse kleurweergave: 7 = Ra 70 tot 79, 8 = Ra 80 tot 89, 9 = Ra 90 of meer", bron: "iec" }, { p: "Laatste twee cijfers", w: "kleurtemperatuur / 100 (30 = 3000 K)", bron: "iec" }, { p: "Voorbeeld", w: "830 = Ra 80, 3000 K", bron: "iec" }],
    zie: "/kleurtemperatuur/", verwant: ["kleurtemperatuur", "ra"] },
  { slug: "ra", term: "Kleurweergave (Ra)", cat: "licht", alias: ["kleurweergave", "CRI"],
    kort: "Kleurweergave (Ra of CRI) zegt hoe natuurgetrouw kleuren eruitzien onder een lamp. Hoe hoger, hoe beter; 80 is gangbaar, 90 of meer is hoog.",
    gegevens: [{ p: "Klasse 8 in de lichtkleurcode", w: "Ra 80 tot 89", bron: "iec" }, { p: "Klasse 9 in de lichtkleurcode", w: "Ra 90 of meer", bron: "iec" }, { p: "Betekenis", w: "natuurgetrouwheid van kleuren, los van de kleurtemperatuur", bron: "rvoLed" }],
    verwant: ["lichtkleurcode", "kleurtemperatuur"] },

  // ---------------------------------------------------------------- regels en afval
  { slug: "tl-verbod", term: "TL-verbod", cat: "regels", alias: ["TL-verbod", "24 augustus 2023"],
    kort: "Sinds 24 augustus 2023 mogen nieuwe T5-, T8- en T12-TL-buizen in de EU niet meer op de markt komen. Wat al in de winkel ligt mag nog verkocht worden.",
    uitleg: ["Het verbod gaat over op de markt brengen, niet over gebruik: je mag een TL-buis die je hebt gewoon laten branden.", "De vervanger is een LED-buis; bij een T8 met starter past die direct."],
    gegevens: [{ p: "Ingangsdatum", w: "24 augustus 2023", bron: "rvoTl" }, { p: "Geldt voor", w: "T5-, T8- en T12-buizen", bron: "rvoTl" }, { p: "Voorraad", w: "mag verder verkocht en gebruikt worden", bron: "signifyVoorraad" }],
    zie: "/tl-buis-weggooien/", verwant: ["pl-verbod", "tl-buis", "kwik"] },
  { slug: "pl-verbod", term: "PL-verbod", cat: "regels", alias: ["PL-verbod", "24 februari 2023"],
    kort: "Sinds 24 februari 2023 mogen nieuwe PL-insteeklampen in de EU niet meer op de markt komen. Een LED-PL met dezelfde voet is de vervanger.",
    gegevens: [{ p: "Ingangsdatum", w: "24 februari 2023", bron: "signifyPl" }, { p: "Voorraad", w: "mag verder verkocht en gebruikt worden", bron: "signifyVoorraad" }],
    zie: "/pl-lamp-vervangen-door-led/", verwant: ["tl-verbod", "pl-lamp"] },
  { slug: "kwik", term: "Kwik", cat: "regels", alias: ["kwik"], artikel: "/tl-buis-weggooien/",
    kort: "Een TL-buis bevat een kleine hoeveelheid kwik. Daarom hoort hij niet bij het restafval, maar bij een inzamelpunt.",
    gegevens: [{ p: "Toegestaan per gangbare TL-buis (sinds 2012)", w: "3 tot 3,5 mg", bron: "kwik" }],
    verwant: ["tl-verbod", "tl-buis"] }
];

// ---------------------------------------------------------------- gebruik per pagina (uit de bronbestanden)
// Leest de zichtbare tekst van elke pagina in src/ (kop, lead, kort, stappen, vragen en de body) en kijkt welke begrippen erin voorkomen.
const ZICHTBAAR = new Set(["h1", "lead", "kort", "steps", "faq"]);
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const isCode = (a) => /[0-9]/.test(a) || /^[A-Z0-9]{2,4}$/.test(a);
const patroon = (a) => new RegExp(`(?<![\\p{L}\\p{N}-])${esc(a)}(?![\\p{L}\\p{N}])`, isCode(a) ? "u" : "iu");

function paginas() {
  const uit = [];
  for (const f of fs.readdirSync("src").filter((f) => f.endsWith(".njk"))) {
    const raw = fs.readFileSync(`src/${f}`, "utf8");
    const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    if (!m) continue;
    const fm = m[1], body = m[2];
    const url = (fm.match(/^permalink:\s*"?([^"\n]+)"?/m) || [])[1];
    if (!url || !url.endsWith("/") || url.includes("{")) continue;
    let tekst = "", houden = false;
    for (const regel of fm.split("\n")) {
      const k = (regel.match(/^(\w+):/) || [])[1];
      if (k) houden = ZICHTBAAR.has(k);
      if (houden) tekst += " " + regel;
    }
    tekst += " " + body.replace(/\{%[\s\S]*?%\}|\{\{[\s\S]*?\}\}|\{#[\s\S]*?#\}/g, " ");
    tekst = tekst.replace(/<[^>]+>/g, " ");
    const layout = (fm.match(/^layout:\s*(\S+)/m) || [])[1];
    uit.push({ url, tekst, artikel: layout === "article.njk", titel: ((fm.match(/^h1:\s*"([^"]+)"/m) || [])[1]) || ((fm.match(/^title:\s*"([^"|]+)/m) || [])[1] || url).trim() });
  }
  return uit;
}

const pag = paginas();
const titelVan = (url) => (pag.find((p) => p.url === url) || {}).titel || url;
for (const b of lijst) {
  if (b.artikel) b.artikelTitel = titelVan(b.artikel);
  if (b.zie) b.zieTitel = titelVan(b.zie);
  const pats = b.alias.map(patroon);
  b.genoemd = pag.filter((p) => pats.some((r) => r.test(p.tekst))).map((p) => ({ href: p.url, titel: p.titel, artikel: p.artikel }));
  // eigen pagina: geen gids die het begrip al uitlegt, en genoemd op minstens 2 pagina's
  b.eigen = !b.artikel && b.genoemd.length >= 2;
  b.href = b.artikel || (b.eigen ? `/kennisbank/${b.slug}/` : `/kennisbank/#${b.slug}`);
  b.bronnen = [...new Set(b.gegevens.map((g) => g.bron).filter(Boolean))].map((k) => BRON[k]);
  for (const g of b.gegevens) g.bronLink = g.bron ? BRON[g.bron] : (b.artikel || b.zie ? { label: "Gids op deze site", href: b.artikel || b.zie } : null);
}
const bySlug = Object.fromEntries(lijst.map((b) => [b.slug, b]));
for (const b of lijst) b.verwantItems = (b.verwant || []).map((s) => bySlug[s]).filter(Boolean);

// Begrippen per pagina, voor het blok "Begrippen in dit artikel": in volgorde van de lijst, zonder het begrip dat de pagina zelf uitlegt.
const perPagina = {};
for (const p of pag) {
  perPagina[p.url] = lijst.filter((b) => b.artikel !== p.url && b.genoemd.some((g) => g.href === p.url)).slice(0, 8);
}

export default {
  lijst,
  eigen: lijst.filter((b) => b.eigen),
  categorieen,
  perCategorie: categorieen.map((c) => ({ ...c, items: lijst.filter((b) => b.cat === c.id) })),
  perPagina,
  bySlug,
  bron: BRON,
  patroon
};
