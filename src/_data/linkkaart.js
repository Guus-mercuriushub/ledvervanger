// Linkkaart: woorden en zinsdelen die automatisch naar een gids linken (scripts/interne-links.mjs).
// Begrippen uit de kennisbank (src/_data/begrippen.js) doen al mee via hun `alias`; zet hier alleen wat geen begrip is.
// Regels (team/interne-links.md):
// - Doel = de pagina die de vraag achter het woord het best beantwoordt. Liever een specifieke gids dan de hub.
// - Een woord mag maar naar één doel. Woorden die in gewone zinnen iets anders betekenen, horen hier niet.
// - Elke pagina linkt elk doel hoogstens één keer, bij de eerste vermelding, nooit naar zichzelf.
export default [
  { woorden: ["LED TL-buis", "LED TL-buizen", "LED-buis", "LED-buizen"], href: "/led-tl-buis-kiezen/" },
  { woorden: ["maten van TL-buizen", "TL-maten"], href: "/led-tl-buis-maten/" },
  { woorden: ["ombouwen naar netspanning", "omgebouwd naar netspanning"], href: "/tl-vervangen-door-led/#ombouwen" },
  { woorden: ["TL-buis vervangen", "buis vervangen"], href: "/tl-buis-vervangen/" },
  { woorden: ["inleveren", "inzamelpunt", "inzamelpunten", "milieustraat"], href: "/tl-buis-weggooien/" },
  { woorden: ["LED-spot", "LED-spots"], href: "/halogeen-vervangen-door-led/" },
  { woorden: ["halogeen vervangen", "halogeen vervangen door LED", "halogeenspots vervangen", "halogeenspot vervangen"], href: "/halogeen-vervangen-door-led/" },
  { woorden: ["halogeen", "halogeenlamp", "halogeenlampen"], href: "/halogeen/" },
  { woorden: ["GU10 dimbaar", "dimbare GU10", "dimbare GU10-spot", "dimbare GU10-spots", "dimbare GU10 LED-spot", "dimbare GU10 LED-spots"], href: "/gu10-dimbaar/" },
  { woorden: ["GU10 LED", "GU10 LED-spot", "GU10 LED-spots", "GU10-spot", "GU10-spots", "GU10 spot", "GU10 spots"], href: "/gu10-led-kiezen/" },
  { woorden: ["halogeen lampjes", "halogeenlampjes", "halogeenlampje", "steeklampje", "steeklampjes", "capsulelamp", "capsulelampen"], href: "/halogeen-lampjes/" },
  { woorden: ["LED trafo", "LED-trafo", "LED-trafo's", "LED-driver", "LED-drivers", "halogeentrafo", "halogeentrafo's"], href: "/led-trafo/" },
  { woorden: ["inbouwspots zonder trafo", "inbouwspot zonder trafo", "LED inbouwspots", "LED-inbouwspots", "inbouwspots", "inbouwspot", "spots zonder trafo", "spot zonder trafo"], href: "/led-inbouwspots-zonder-trafo/" },
  { woorden: ["slimme inbouwspots", "slimme inbouwspot", "slimme spots", "slimme spot"], href: "/slimme-inbouwspots/" },
  { woorden: ["Hue GU10", "slimme GU10", "slimme PAR16-spot"], href: "/hue-gu10-alternatief/" },
  { woorden: ["staaflamp", "staaflampen", "R7s LED"], href: "/r7s-led/" },
  { woorden: ["G9 halogeen", "halogeen G9", "G9-halogeen"], href: "/g9-halogeen-vervangen-door-led/" },
  { woorden: ["G4 halogeen", "halogeen G4", "G4-halogeen"], href: "/g4-halogeen-vervangen-door-led/" },
  { woorden: ["dimbare G9", "G9 dimbaar", "G9 LED dimbaar"], href: "/g9-led-dimbaar/" },
  { woorden: ["kleine fitting", "E14-fitting"], href: "/e14-fitting/" },
  { woorden: ["grote fitting", "E27-fitting"], href: "/e27-fitting/" },
  { woorden: ["hoeveel lumen"], href: "/hoeveel-lumen-nodig/" },
  { woorden: ["lumen per watt", "lumen en watt"], href: "/lumen-en-watt/" },
  { woorden: ["dimbare LED", "dimbare LED-lamp", "dimbare lamp"], href: "/led-dimmen/" },
  { woorden: ["LED-PL"], href: "/pl-lamp-vervangen-door-led/" },
  { woorden: ["fitting", "fittingen", "lampvoet"], href: "/fittingen/" },
  { woorden: ["garage", "schuur", "zolder"], href: "/per-plek-in-huis/" },
  { woorden: ["gloeilamp vervangen"], href: "/gloeilamp-vervangen-door-led/" },
  { woorden: ["vintage lamp", "vintage lampen"], href: "/vintage-lamp/" },
  { woorden: ["zichtbare gloeidraad"], href: "/kooldraadlamp/" },
  { woorden: ["welke lamp je hebt"], href: "/vervangen/" },
  { woorden: ["kWh", "kilowattuur"], href: "/kennisbank/watt/" },
  { woorden: ["vervangwijzer"], href: "/#wijzer" }
];
