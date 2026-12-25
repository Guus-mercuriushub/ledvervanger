// Clusters van de site: per onderwerp één hub en de artikelen eronder.
// Bron van de indeling: de keywordmap (Supabase-tabel keywords). Een artikel staat hier pas als het live is.
// article.njk toont per artikel het blok "Meer over ..." met de zusterartikelen, en de hub linkt naar alle artikelen.
export default {
  tl: {
    naam: "TL-buis",
    hub: { label: "TL-buis vervangen door LED", href: "/tl-vervangen-door-led/" },
    artikelen: [
      { label: "TL-buis vervangen", href: "/tl-buis-vervangen/", line: "Zo haal je een buis eruit en zet je een nieuwe erin", foto: "tl-eruit" },
      { label: "LED TL-buis kiezen", href: "/led-tl-buis-kiezen/", line: "Lengte, lichtkleur en lumen", foto: "tl-led-aan" },
      { label: "Maten van TL-buizen", href: "/led-tl-buis-maten/", line: "Van 45 tot 150 cm, met het wattage erbij", foto: "zolder" },
      { label: "T8 of T5?", href: "/t8-of-t5/", line: "Herken je buis aan de dikte", foto: "hobby" },
      { label: "Starter en LED-starter", href: "/led-starter/", line: "Wat hij doet en wanneer je hem wisselt", foto: "starter" },
      { label: "Voorschakelapparaat", href: "/voorschakelapparaat/", line: "Spoel of HF, en wat dat betekent voor LED", foto: "schuur" },
      { label: "Nieuw armatuur of alleen de buis?", href: "/led-tl-armatuur-of-buis/", line: "Wanneer een compleet LED-armatuur slimmer is", foto: "led-armatuur-garage" },
      { label: "TL-buis weggooien", href: "/tl-buis-weggooien/", line: "Waar je een oude buis inlevert", foto: "tl-inleveren" }
    ],
    footer: [
      { label: "TL-buis kiezen", href: "/led-tl-buis-kiezen/" },
      { label: "Maten", href: "/led-tl-buis-maten/" },
      { label: "T8 of T5", href: "/t8-of-t5/" },
      { label: "Starter", href: "/led-starter/" }
    ]
  },
  // Cluster 2 in de keywordmap: halogeen
  halogeen: {
    naam: "halogeenspot",
    hub: { label: "Halogeen vervangen door LED", href: "/halogeen-vervangen-door-led/" },
    artikelen: [
      { label: "GU10 fitting", href: "/gu10-fitting/", line: "Herken hem aan de pinnen, 230 V zonder trafo", foto: "wissel" },
      { label: "GU5.3 vervangen door LED", href: "/gu5-3-led/", line: "Eerst de 12V-trafo controleren", foto: "mr16" },
      { label: "GU10 LED kiezen", href: "/gu10-led-kiezen/", line: "Lumen, kleur, dimbaar en maat", foto: "spot-erin" },
      { label: "Halogeen lampjes", href: "/halogeen-lampjes/", line: "G4, GY6.35, G9 en R7s met hun LED", foto: "mr16" },
      { label: "LED trafo", href: "/led-trafo/", line: "Het bereik van je 12V-trafo", foto: "mr16" },
      { label: "GU10 dimbaar", href: "/gu10-dimbaar/", line: "Dimbare spots en de dimmer die erbij past", foto: "spot-erin" },
      { label: "Halogeen", href: "/halogeen/", line: "Wat het is en waarom je het vervangt", foto: "mr16" },
      { label: "LED inbouwspots zonder trafo", href: "/led-inbouwspots-zonder-trafo/", line: "GU10 op 230 V, geen trafo nodig", foto: "spot-erin" },
      { label: "Slimme inbouwspots", href: "/slimme-inbouwspots/", line: "Philips Hue spots en het alternatief", foto: "keuken-spots" },
      { label: "Philips Hue GU10 en een alternatief", href: "/hue-gu10-alternatief/", line: "Hue en Lighto naast elkaar", foto: "spot-erin" }
    ],
    footer: [
      { label: "GU10", href: "/gu10-fitting/" },
      { label: "GU5.3", href: "/gu5-3-led/" },
      { label: "GU10 kiezen", href: "/gu10-led-kiezen/" }
    ]
  },
  // Cluster 3 in de keywordmap: fittingen
  fittingen: {
    naam: "fitting",
    hub: { label: "Welke fitting heb ik?", href: "/fittingen/" },
    artikelen: [
      { label: "G9 LED-lamp kiezen", href: "/g9-led/", line: "230 V, zonder trafo, vermogen en maat", foto: "lampen" },
      { label: "G4 LED-lampje kiezen", href: "/g4-led/", line: "Eerst de spanning: 12 V, 24 V of 6 V", foto: "mr16" },
      { label: "E27 fitting", href: "/e27-fitting/", line: "Grote schroeffitting, welke LED past", foto: "lampen" },
      { label: "E14 fitting", href: "/e14-fitting/", line: "Kleine schroeffitting, kaars of kogel", foto: "led-kaarslamp" },
      { label: "R7s LED kiezen", href: "/r7s-led/", line: "78 of 118 mm, en hoe dik", foto: "lampen" },
      { label: "G9 LED dimbaar", href: "/g9-led-dimbaar/", line: "Welk lampje en welke dimmer", foto: "lampen" },
      { label: "G9 halogeen vervangen door LED", href: "/g9-halogeen-vervangen-door-led/", line: "Welk wattage, en past hij in het glas", foto: "mr16" },
      { label: "G4 halogeen vervangen door LED", href: "/g4-halogeen-vervangen-door-led/", line: "Eerst de trafo controleren", foto: "mr16" },
      { label: "GX53 LED", href: "/gx53-led/", line: "Platte lamp van 75 mm, op 230 V", foto: "keuken-spots" }
    ],
    footer: [
      { label: "G9", href: "/g9-led/" },
      { label: "G4", href: "/g4-led/" }
    ]
  },
  // Cluster 4 in de keywordmap: lumen, watt en lichtkleur
  licht: {
    naam: "lichtsterkte en lichtkleur",
    hub: { label: "Lumen en watt", href: "/lumen-en-watt/", line: "Het overzicht: welke LED hoort bij je oude wattage" },
    artikelen: [
      { label: "Tabel van lumen naar watt", href: "/watt-naar-lumen-tabel/", line: "Van 136 tot 3.452 lumen, in beide richtingen", foto: "gloeilamp" },
      { label: "Wat is lumen?", href: "/wat-is-lumen/", line: "Het verschil met watt, lux en kelvin", foto: "eethoek-linnen-hanglamp" },
      { label: "Hoeveel lumen heb je nodig?", href: "/hoeveel-lumen-nodig/", line: "Per ruimte en per vierkante meter", foto: "woonkamer-spots" },
      { label: "Kleurtemperatuur", href: "/kleurtemperatuur/", line: "Wat kelvin betekent, met de codes 827 tot 865", foto: "slaapkamer-rotan-hanglampjes" },
      { label: "Kelvin per ruimte", href: "/kelvin-lichtkleur/", line: "Welke lichtkleur past in welke kamer", foto: "badkamer-spots" }
    ],
    footer: []
  },
  // Cluster 6 in de keywordmap: LED dimmen en storingen
  dimmen: {
    naam: "dimbare LED-lamp",
    hub: { label: "Dimbare LED-lamp", href: "/led-dimmen/", line: "Het overzicht: welke lamp en welke dimmer" },
    artikelen: [],
    footer: []
  },
  // Cluster 9 in de keywordmap; wordt direct na cluster 1 afgewerkt (besluit Guus, 15 dec 2026)
  gloeilamp: {
    naam: "gloeilamp",
    hub: { label: "Gloeilamp vervangen door LED", href: "/gloeilamp-vervangen-door-led/" },
    artikelen: [
      { label: "Gloeilamp kiezen", href: "/gloeilamp/", line: "Fitting, vorm en wattage van de gloeilamp", foto: "woonkamer" },
      { label: "LED-filamentlamp", href: "/led-filament-lamp/", line: "Lijkt op een gloeilamp, past in dezelfde fitting", foto: "gloeilamp-filament" },
      { label: "Vintage lamp", href: "/vintage-lamp/", line: "Edison en kooldraad, ook als LED", foto: "gloeilamp-filament" },
      { label: "LED-kaarslamp", href: "/led-kaarslamp/", line: "E14, welk wattage vervangt welke", foto: "lampen" },
      { label: "Kooldraadlamp", href: "/kooldraadlamp/", line: "Gloeilamp met zichtbare draad, en de LED-versie", foto: "gloeilamp-filament" }
    ],
    footer: []
  }
};
