// Zoeken dat begrijpt wat iemand bedoelt. Draait in de browser: geen dienst, geen cookies, niets verlaat het apparaat.
// maakZoeker(index) -> zoek("lange buis garage 1,20") -> { begrepen, situatie, vraag, gidsen, antwoord, buiten, ... }
import { BEGRIPPEN, OMSCHRIJVINGEN, PAGINAS, BUITEN, NAMEN } from "./woorden.js";

const STOP = new Set("de het een en in op aan van voor met bij te is er ik je jij mijn m'n me mij wij we u uw dit dat die deze zo als dan maar ook nog heb hebt heeft hoe wat waar wie waarom wanneer moet kan mag wil zou om tot naar uit over door zijn was word wordt naar ze hij hem hun haar al wel niet geen meer iets dus toch graag even".split(" "));
const CODE = /\d/;
// Gewone woorden die op een vakwoord lijken. Ze worden nooit "verbeterd" (meteen is geen meten).
const GEWOON = "meteen plaatsen plaats altijd soms steeds naast boven onder achter tussen beneden samen alles alleen ander andere nieuwe nieuw oude oud huis thuis winkel vrouw man kind kinderen buren monteur zelf mogelijk makkelijk snel beter beste mooi mooie paar beide vandaag gisteren jaar maand dagen keer eerst laatste derde snap weet kelder pink vinger duim master corepro essential classic vind vinden zoek zoeken help graag bedankt geval ding dingen merk philips osram lighto ikea action gamma praxis hema bosch siemens sylvania inch meter stuks set doos zonder uiteinde gloeit gloeien plafond muur wand vloer tafel kast glas plastic metaal hout hoog laag links rechts vorm beetje erg veel weinig minder past staat zitten hangt hangen gaat komt doen doet maken maak werkt werken knop schakelaar stopcontact zekering stoppen aardlek".split(" ");

// Klanksleutel: meervoud, verkleinwoord en spellingverschil vallen weg (pinnetjes, pinnen -> pin; halogeen, halogen -> halogen)
export function sleutel(w) {
  if (CODE.test(w) || w.length < 4) return w;
  let s = w;
  if (s.length > 4) s = s.replace(/([^aeiou])\1etjes?$|(?<=[lnrw])tjes?$|jes?$|'?s$/, "$1");
  if (s.length > 4) s = s.replace(/(en|e)$/, "");
  return s.replace(/ij|ei|y/g, "y").replace(/ou|au/g, "au").replace(/ph/g, "f").replace(/ch/g, "g").replace(/c(?=[eiy])/g, "s").replace(/c|q/g, "k").replace(/x/g, "ks").replace(/th/g, "t").replace(/v/g, "f").replace(/z/g, "s").replace(/dt?$/, "t").replace(/(.)\1+/g, "$1");
}
// Afstand tussen twee woorden, met omgewisselde letters als een fout
function afstand(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return 9;
  let v2, v1 = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const v = [i]; let laag = i;
    for (let j = 1; j <= b.length; j++) {
      v[j] = Math.min(v1[j] + 1, v[j - 1] + 1, v1[j - 1] + (a[i - 1] !== b[j - 1]));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v[j] = Math.min(v[j], v2[j - 2] + 1);
      laag = Math.min(laag, v[j]);
    }
    if (laag > max) return 9;
    v2 = v1; v1 = v;
  }
  return v1[b.length];
}
// Schrijfwijzen van codes en maten gelijk maken: "gu 10" -> gu10, "1,20 meter" -> 120 cm
export function schoon(q) {
  return " " + q.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’`´]/g, "'").replace(/(\d),(\d)/g, "$1.$2")
    .replace(/\b(gu|gz|gx|gy|g|e|b|t|r)[ -](\d)/g, "$1$2").replace(/\bgu?5[ .]?3\b/g, "gu53").replace(/\bgy?6[ .]?35\b/g, "gy635").replace(/\btl[ -]?([58])\b/g, "tl t$1").replace(/\bmr[ -]?(1[16])\b/g, "mr$1").replace(/\br7[ -]?s\b/g, "r7s")
    .replace(/\bg24[ -]?d?[ -]?([123])\b/g, "g24d voet$1").replace(/\bg24[ -]?q[ -]?\d?/g, "g24q ").replace(/\bpl[ -]?([scl])\b/g, "pl pl$1").replace(/\b2[ -]g11\b/g, "2g11").replace(/\bdulux[ -]?([sdl])\b/g, (_, x) => "pl pl" + { s: "s", d: "c", l: "l" }[x]).replace(/\bdulux\b/g, "pl").replace(/\bt[ -]l\b/g, "tl").replace(/\b([24]) ?(?:p|pins?|pens?|pinnen|polig)\b/g, "$1 pin").replace(/\bl\.?e\.?d\.?\b/g, "led")
    .replace(/\be(27|14)(?=[a-z])/g, "e$1 ").replace(/(\d)\s*(?:cm|centimeters?|sentimeter)\b/g, "$1 cm ").replace(/(\d)\s*(?:mm|millimeters?|milimeter)\b/g, "$1 mm ").replace(/(\d)\s*(?:w|watts?|wat)\b/g, "$1 w ").replace(/(\d)\s*(?:v|volts?)\b/g, "$1 v ").replace(/(\d)\s*(?:lm|lumen)\b/g, "$1 lumen ").replace(/(\d)\s*k(?:elvin)?\b/g, "$1 kelvin ")
    .replace(/\b1\s*m(?:eter)?\s*(\d\d)\b/g, "1$1 cm ").replace(/\b(\d(?:\.\d+)?)\s*(?:m|meter|mtr)\b/g, (_, n) => Math.round(n * 100) + " cm ").replace(/\b1\.(\d)(\d)?\b(?! ?(?:w|v|kelvin))/g, (_, a, b) => `1${a}${b || 0} cm `).replace(/\banderhalve meter\b/g, "150 cm") + " ";
}

export { afstand };
export function maakZoeker(index) {
  const naarBegrip = new Map(), woorden = new Map(), gewoon = new Set(index.gewoon || []);
  const leer = (w, n) => { const k = sleutel(w); if (k.length > 1 && !CODE.test(k)) woorden.set(k, Math.max(woorden.get(k) || 0, n)); };
  for (const [b, lijst] of Object.entries(BEGRIPPEN)) for (const w of lijst.split(" ")) { const k = sleutel(w); (naarBegrip.get(k) || naarBegrip.set(k, new Set()).get(k)).add(b); leer(w, 9); }
  const om = OMSCHRIJVINGEN.map(([p, b]) => [p.split(" ").map((d) => d.split("|").map((w) => { leer(w, 5); return sleutel(w); })), b.split(" ")]);
  const splits = (t) => (t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").match(/[a-z0-9][a-z0-9.']*/g) || []).filter((w) => !STOP.has(w));
  // teksten: zeldzame woorden wegen zwaarder
  const docs = [...index.paginas.map((p) => ({ soort: "gids", u: p.u, d: p, w: splits(`${p.t} ${p.k || ""} ${p.l || ""}`).map(sleutel) })), ...index.vragen.map((v) => ({ soort: "vraag", u: v.u, d: v, w: splits(v.v).map(sleutel) }))];
  const df = new Map(); for (const d of docs) { d.s = new Set(d.w); for (const w of d.s) df.set(w, (df.get(w) || 0) + 1); }
  for (const d of docs) for (const w of splits(d.soort === "gids" ? d.d.t : d.d.v)) leer(w, 2);
  for (const w of [...STOP, ...GEWOON]) leer(w, 3);
  const idf = (w) => (df.has(w) ? Math.log(1 + docs.length / df.get(w)) : 0);

  // Een onbekend woord: eerst in stukken knippen (tlbuis, badkamerspot), dan het woord zoeken dat er het meest op lijkt
  function herken(w) {
    const k = sleutel(w);
    if (CODE.test(w) || gewoon.has(w) || woorden.has(k) || STOP.has(w) || k.length < 3) return { k: [k] };
    for (let i = 2; i <= k.length - 2; i++) { const a = k.slice(0, i), b = k.slice(i).replace(/^s(?=.{3})/, ""); if (woorden.has(a) && (naarBegrip.has(a) || a.length > 3)) for (const c of [k.slice(i), b, sleutel(k.slice(i))]) if (c.length > 2 && naarBegrip.has(c)) return { k: [a, c] }; }
    const max = k.length < 4 ? 1 : k.length < 7 ? 1 : 2; let beste = null;
    for (const [v, n] of woorden) { if (v.length < 3) continue; const a = afstand(k, v, max); if (a > max) continue; const s = a * 10 - n + (v[0] !== k[0] ? 5 : 0) + Math.abs(v.length - k.length); if (!beste || s < beste.s) beste = { s, v, a }; }
    return beste && !(k.length < 4 && beste.v[0] !== k[0]) ? { k: [beste.v], hersteld: w } : { k: [k], onbekend: w };
  }

  return function zoek(q) {
    const t = schoon(q), nr = (re) => [...t.matchAll(re)].map((m) => +m[1]);
    let cm = nr(/(\d+(?:\.\d+)?) cm/g)[0], w = nr(/(\d+(?:\.\d+)?) w /g)[0]; const mm = nr(/(\d+(?:\.\d+)?) mm/g)[0], v = nr(/(\d+) v /g)[0];
    if (!cm && mm >= 300) cm = mm / 10;
    const losse = (t.match(/[a-z0-9][a-z0-9.']*/g) || []).filter((x) => !/^\d+(\.\d+)?$|^(cm|mm|w|v)$/.test(x) || /^(2|4|12|230|8[346]0|865|827)$/.test(x));
    const her = losse.map(herken), keys = new Set(her.flatMap((h) => h.k)); for (const x of losse) keys.add(sleutel(x));
    const kaal = new Set(losse.map(sleutel));
    const b = new Map(), zet = (id, n) => b.set(id, Math.max(b.get(id) || 0, n));
    const stops = new Set(losse.filter((x) => STOP.has(x)).map(sleutel));
    for (const k of keys) if (!stops.has(k)) for (const id of naarBegrip.get(k) || []) zet(id, 1);
    for (const [delen, ids] of om) if (delen.every((d) => d.some((x) => keys.has(x)))) for (const id of ids) zet(id, .8);
    const heeft = (...x) => x.some((i) => b.has(i));
    // getallen worden kenmerken
    if (v === 12 || keys.has("12")) zet("volt12", 1); if (mm === 26) { zet("t8", 1); zet("dikte", 1); } if (mm === 16) { zet("t5", 1); zet("dikte", 1); } if (mm === 27) zet("e27", 1); if (mm === 14) zet("e14", 1); if (mm === 10 && heeft("fitting", "spot")) zet("gu10", 1);
    const codes = ["gu10", "gu53", "g4", "g9", "r7s", "e27", "e14", "pl", "pls", "plc", "pll", "gy635", "b22"].filter((c) => b.get(c) === 1);
    if (cm && cm >= 40 && !codes.length && !heeft("spot", "gloei", "strip")) zet("tl", 1);
    // een getal zonder eenheid: bij een buis een lengte, anders watt
    const los = nr(/ (\d{1,3}(?:\.\d)?)(?= (?!cm|mm|w |v |kelvin|lumen))/g).find((n) => n > 4);
    if (los) { if (!cm && heeft("tl") && [45, 60, 85, 90, 115, 120, 150].includes(los)) cm = los; else if (!w && ![830, 840, 865, 827, 230, 12].includes(los) && !cm) w = los; }
    // een code zegt meer dan een omschrijving
    if (codes.length) for (const c of ["gu10", "gu53", "g4", "g9", "r7s", "e27", "e14", "pl", "tl", "steek", "gloei"]) if (b.get(c) === .8 && !codes.includes(c)) b.delete(c);
    if (heeft("pls", "plc", "pll", "g24q")) { zet("pl", 1); if (b.get("tl") && !kaal.has("tl")) b.delete("tl"); }
    if (heeft("pl") && !kaal.has("tl")) b.delete("tl");
    if (heeft("g9", "g4") && b.get("g9") === .8 && b.get("g4") === .8 && heeft("gu10", "gu53")) { b.delete("g4"); b.delete("g9"); b.delete("steek"); }
    if (keys.has("plastik") && heeft("pl")) for (const c of ["g4", "g9", "steek"]) if (b.get(c) === .8) b.delete(c);
    if (b.get("gu10") === .8 && !keys.has("schroef") && !keys.has("schroefdraat")) for (const c of ["e27", "e14", "gloei"]) if (b.get(c) === .8) b.delete(c);
    if (heeft("keuken") && b.get("trafo") === .8) b.delete("trafo");
    if (b.get("b22") === .8) for (const c of ["fitting", "e27", "e14", "g4", "g9", "steek", "gloei"]) b.delete(c);
    if (heeft("geenstarter")) b.delete("starter"); if (heeft("geentrafo")) b.delete("trafo");
    if (heeft("t8", "t5")) zet("tl", .7); if (heeft("inbouw")) zet("spot", .7); if (heeft("kaars") && !heeft("e27")) zet("e14", .4);
    if (cm && heeft("tl")) zet("lengte", 1); if (w && heeft("tl")) zet("lengte", .8); if (w && !heeft("tl", "pl", "gu10", "gu53", "spot", "halogeen", "kaars", "g4", "g9", "r7s", "e14", "plek")) zet("gloei", .5); if (w) zet("watt", .7);
    if (heeft("eruit") && !kaal.has("eruit")) zet("eruit", .7);

    // pagina's wegen: begrippen eerst, daarna gewone tekst
    const sleutels = [...keys].filter((k) => !STOP.has(k)); const totaal = sleutels.reduce((s, k) => s + (idf(k) || 1), 0) || 1;
    const tekst = (d) => sleutels.reduce((s, k) => s + (d.s.has(k) ? idf(k) : 0), 0) / totaal;
    const lijst = docs.filter((d) => d.soort === "gids").map((d) => {
      const p = PAGINAS[d.u] || (d.d.s && PAGINAS[`/kennisbank/${d.d.s}/`]); let s = tekst(d) * 3;
      if (p) { if (p.moet && !p.moet.split(" ").some((x) => b.has(x))) s *= .3; else for (const [id, n] of b) if (typeof p[id] === "number") s += p[id] * n; }
      return { ...d.d, s };
    }).sort((x, y) => y.s - x.s);
    const top = lijst[0].s, gidsen = lijst.filter((g, i) => g.s > 2 && (i < 1 || g.s > top * .42)).slice(0, 5);
    // vraag en antwoord: alleen als de vraag er echt op lijkt en bij een van de gevonden gidsen hoort
    const plaats = new Map(gidsen.map((g, i) => [g.u, i]));
    const qa = docs.filter((d) => d.soort === "vraag").map((d) => { const bs = new Set(d.w.flatMap((k) => [...(naarBegrip.get(k) || [])])); let ov = 0, tot = 0; for (const [id, n] of b) if (!["lamp", "led", "watt", "lengte"].includes(id)) { tot += n; if (bs.has(id)) ov += n; } if ([...bs].some((id) => EIGEN.has(id) && !b.has(id)) || (tot && ov / tot < .6)) return { ...d.d, s: 0 }; return { ...d.d, s: tekst(d) * .5 + (tot ? ov / tot : 0) + (plaats.has(d.u) ? .35 - plaats.get(d.u) * .1 : -.3) - Math.max(0, bs.size - ov - 2) * .06 }; }).sort((x, y) => y.s - x.s);
    const antwoord = qa[0] && qa[0].s > .95 ? qa[0] : null;

    const sit = situatie(b, cm, w, t);
    const buiten = Object.keys(BUITEN).find((x) => b.has(x));
    const hersteld = her.filter((h) => h.hersteld && h.k.some((k) => naarBegrip.has(k))).map((h) => h.hersteld);
    const soort = SOORT.find((s) => b.has(s)) || null;
    const begrepen = [...b].filter(([id, n]) => n >= .8 && NAMEN[id]).map(([id]) => NAMEN[id]).slice(0, 4); if (cm && heeft("tl")) begrepen.push(`${nl(cm)} cm`); if (w) begrepen.push(`${nl(w)} W`);
    return { q, begrepen, hersteld, begrippen: Object.fromEntries(b), cm, w, situatie: sit, soort, gidsen, antwoord, buiten: buiten && !(buiten === "apparaat" && codes.length) ? { id: buiten, naam: BUITEN[buiten] } : null, zeker: top > 6 ? "ja" : top > 2 ? "misschien" : "nee" };
  };
}
// Een antwoord over een andere lamp dan gevraagd is erger dan geen antwoord
const EIGEN = new Set("t5 pl pls plc pll g24q gu10 gu53 g4 g9 gy635 r7s b22 e27 e14 kaars kooldraad filament starter dim trafo vsa armatuur kwik knipper heet weg geentrafo geenstarter verschil verbod".split(" "));
const nl = (n) => String(n).replace(".", ",");
const SOORT = ["pls", "plc", "pll", "pl", "gu10", "gu53", "g9", "g4", "r7s", "e14", "kaars", "e27", "tl", "spot", "halogeen", "filament", "gloei", "steek"];
// Welke situatie uit de vervangwijzer hoort hierbij (src/_data/lampen.js)? Alleen als de vraag genoeg zegt.
function situatie(b, cm, w, t) {
  const h = (x) => b.has(x), bij = (a, n) => Math.abs(a - n) <= 3;
  if (h("pl")) {
    const voet = +(/voet([123])/.exec(t) || [])[1];
    if (h("vierpins") && h("plc")) return "g24q";
    if (h("pls")) return w === 7 ? "g23-7" : w === 9 ? "g23-9" : null;
    if (h("pll")) return w === 18 ? "2g11-18" : w === 36 ? "2g11-36" : null;
    if (h("g24q")) return "g24q";
    if (h("plc")) return w === 26 || voet === 3 ? "g24d3-26" : w === 18 || voet === 2 ? "g24d2-18" : w === 13 ? "g24d1-13" : w === 10 ? "g24d1-10" : null;
    return { 10: "g24d1-10", 13: "g24d1-13", 26: "g24d3-26" }[w] || null;
  }
  if (h("tl")) {
    if (h("t5")) return (cm && bij(cm, 55)) || w === 14 ? "t5-55" : (cm && bij(cm, 85)) || w === 21 ? "t5-85" : (cm && bij(cm, 115)) || w === 28 ? "t5-115" : null;
    if (cm) return bij(cm, 60) ? "t8-60" : bij(cm, 55) ? "t5-55" : bij(cm, 120) ? "t8-120" : bij(cm, 150) ? "t8-150" : bij(cm, 45) ? "t8-45" : bij(cm, 90) ? "t8-90" : bij(cm, 85) ? "t5-85" : bij(cm, 115) ? "t5-115" : null;
    return w === 18 ? "t8-60" : w === 36 ? "t8-120" : w === 58 ? "t8-150" : w === 15 ? "t8-45" : w === 30 ? "t8-90" : w === 14 ? "t5-55" : w === 21 ? "t5-85" : w === 28 ? "t5-115" : null;
  }
  if (h("gu10")) return w && w <= 40 && w > 12 ? "gu10-35" : w === 50 ? "gu10-50" : null;
  if (h("gu53")) return [20, 35, 50].includes(w) ? "gu53-" + w : null;
  if (h("kaars") || h("e14")) return [25, 40].includes(w) ? "e14k-" + w : null;
  if (h("e27") || h("gloei")) return [25, 40, 75].includes(w) ? "e27-" + w : null;
  return null;
}
