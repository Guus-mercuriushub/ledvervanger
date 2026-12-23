// Meldt nieuwe, gewijzigde en verwijderde pagina's bij IndexNow (Bing en andere zoekmachines; Google doet niet mee).
//
//   node scripts/indexnow.mjs                      in de build: schrijft _site/agent/indexnow.json { sha, paginas: { url: vingerafdruk } }
//   node scripts/indexnow.mjs --droog              vergelijkt de lokale build met de live site en toont wat gemeld zou worden
//   node scripts/indexnow.mjs --meld <staat.json>  na de deploy (.github/workflows/indexnow.yml): wacht tot commit GITHUB_SHA live
//                                                  is, meldt het verschil met <staat.json> en werkt dat bestand daarna bij
//   Bij --droog en --meld: --oud <bestand> en --nieuw <bestand> vervangen de twee kanten; --droog verstuurt nooit iets.
//
// De vingerafdruk gaat over titel, omschrijving en tekst van <main>, zonder menu's, productkaarten, prijzen en gelegde links.
// Een nieuwe prijs, een ander menu, alleen opmaak of alleen een nieuwe datum "Bijgewerkt op" telt dus niet als wijziging.
// Gaat een melding mis, dan blijft de staat zoals hij was en gaan dezelfde URL's bij de volgende deploy opnieuw mee.
import fs from "node:fs";
import crypto from "node:crypto";
import { pathToFileURL } from "node:url";
import site from "../src/_data/site.js";

// Openbaar volgens het protocol; dezelfde sleutel als in OpenSEO. Het bestand staat in src/<sleutel>.txt.
export const SLEUTEL = "d427b7f62576475e87e0337c3cdbfb69";
const EINDPUNT = "https://api.indexnow.org/indexnow";
const MANIFEST = "agent/indexnow.json";
const WACHT_MAX = 15 * 60 * 1000, WACHT_STAP = 15 * 1000;

const VOID = new Set(["img", "br", "hr", "input", "meta", "link", "source", "wbr", "col", "area", "base", "embed", "track"]);
const SLA_OVER_TAG = new Set(["script", "style", "svg", "nav", "aside", "template"]);
// productkaarten (pkaart, prod, pr, tlp, gvl, start__noot: prijs en datum uit de GLG-catalogus) en blokken over andere pagina's
const SLA_OVER_KLASSE = /(?:^|\s)(?:pkaart[\w-]*|producten|prod|pr|tlp|gvl|start__noot|art-meta|cluster|verwant|begrippen|agentdata)(?=\s|$)/;

const kaal = (s) => s.replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();

// De tekst van <main> zonder de overgeslagen elementen
export function tekst(html) {
  const main = (html.match(/<main[^>]*>([\s\S]*?)<\/main>/) || [])[1] || "";
  const re = /<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1>|<(\/?)([a-zA-Z][\w-]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>/g;
  const stapel = [];
  let uit = "", vorige = 0, over = 0, m;
  while ((m = re.exec(main))) {
    if (!over) uit += main.slice(vorige, m.index) + (/^(a|b|strong|em|i|s|span|sub|sup|abbr)$/i.test(m[3] || "") ? "" : " ");
    vorige = m.index + m[0].length;
    if (!m[3]) continue;
    const naam = m[3].toLowerCase();
    if (m[2]) {
      const i = stapel.map((t) => t.naam).lastIndexOf(naam);
      if (i >= 0) for (const t of stapel.splice(i)) if (t.over) over--;
    } else if (!VOID.has(naam) && !/\/\s*$/.test(m[4])) {
      const klasse = (/\sclass="([^"]*)"/.exec(m[4]) || [])[1] || "";
      const t = { naam, over: SLA_OVER_TAG.has(naam) || SLA_OVER_KLASSE.test(klasse) };
      if (t.over) over++;
      stapel.push(t);
    }
  }
  if (!over) uit += main.slice(vorige);
  return kaal(uit).replace(/prijzen en voorraad zijn van [^.]*\./gi, "");
}

export function vingerafdruk(html) {
  const titel = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || "";
  const omschrijving = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  return crypto.createHash("sha256").update([titel, omschrijving, tekst(html)].join("\n")).digest("hex").slice(0, 16);
}

export function verschil(oud, nieuw) {
  return {
    nieuw: Object.keys(nieuw).filter((u) => !(u in oud)),
    gewijzigd: Object.keys(nieuw).filter((u) => u in oud && oud[u] !== nieuw[u]),
    verwijderd: Object.keys(oud).filter((u) => !(u in nieuw))
  };
}

// Alle URL's uit de sitemap van de build, elk met zijn vingerafdruk
function manifest() {
  const paginas = {};
  for (const [, loc] of fs.readFileSync("_site/sitemap.xml", "utf8").matchAll(/<loc>([^<]+)<\/loc>/g))
    paginas[loc] = vingerafdruk(fs.readFileSync(`_site${new URL(loc).pathname}index.html`, "utf8"));
  return { sha: process.env.VERCEL_GIT_COMMIT_SHA || null, paginas };
}

const lees = (f) => JSON.parse(fs.readFileSync(f, "utf8"));
async function live() {
  const r = await fetch(`${site.url}/${MANIFEST}`, { signal: AbortSignal.timeout(20000) });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`${MANIFEST} geeft HTTP ${r.status}`);
  return r.json();
}
// Wacht tot www.ledvervanger.nl zelf de verwachte commit serveert; null als dat niet op tijd gebeurt
async function wachtOpLive(sha) {
  for (const eind = Date.now() + WACHT_MAX; ;) {
    const m = await live().catch((e) => console.log(`[indexnow] ${e.message}`));
    if (m?.sha === sha) return m;
    if (Date.now() + WACHT_STAP > eind) return null;
    await new Promise((ok) => setTimeout(ok, WACHT_STAP));
  }
}

async function verstuur(urls) {
  const r = await fetch(EINDPUNT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(site.url).host, key: SLEUTEL, urlList: urls }),
    signal: AbortSignal.timeout(30000)
  });
  if (r.status !== 200 && r.status !== 202) throw new Error(`IndexNow geeft HTTP ${r.status}: ${(await r.text()).slice(0, 300)}`);
  return r.status;
}

async function main() {
  const args = process.argv.slice(2);
  const optie = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
  const droog = args.includes("--droog"), staat = optie("--meld");

  if (!droog && !args.includes("--meld")) {
    // In de build: een fout hier mag de deploy nooit tegenhouden
    try {
      const m = manifest();
      fs.mkdirSync("_site/agent", { recursive: true });
      fs.writeFileSync(`_site/${MANIFEST}`, JSON.stringify(m));
      console.log(`[indexnow] vingerafdruk van ${Object.keys(m.paginas).length} pagina's in /${MANIFEST}`);
    } catch (e) { console.warn(`[indexnow] overgeslagen: ${e.message}`); }
    return;
  }

  if (!droog && !staat) throw new Error("--meld heeft een staatbestand nodig");
  const nieuw = optie("--nieuw") ? lees(optie("--nieuw")) : droog ? manifest() : await wachtOpLive(process.env.GITHUB_SHA);
  if (!nieuw) {
    console.log("[indexnow] deze commit is niet live gekomen; de volgende deploy neemt de wijzigingen mee");
    return;
  }
  const oud = optie("--oud") ? lees(optie("--oud")) : droog ? await live() : fs.existsSync(staat) ? lees(staat) : null;
  if (!oud) {
    // IndexNow is niet bedoeld voor wijzigingen van vóór de ingebruikname; die staan in de sitemap
    console.log(`[indexnow] nog geen beginstand: ${Object.keys(nieuw.paginas).length} pagina's vastgelegd, niets te melden`);
  } else {
    const v = verschil(oud.paginas, nieuw.paginas), urls = Object.values(v).flat();
    for (const [soort, lijst] of Object.entries(v)) for (const u of lijst) console.log(`[indexnow] ${soort.padEnd(10)} ${u}`);
    if (!urls.length) console.log("[indexnow] niets nieuw of gewijzigd");
    else if (droog) console.log(`[indexnow] proefdraai: ${urls.length} van ${Object.keys(nieuw.paginas).length} pagina's zouden gemeld worden, niets verstuurd`);
    else console.log(`[indexnow] ${urls.length} URL's gemeld, HTTP ${await verstuur(urls)}`);
  }
  if (!droog) fs.writeFileSync(staat, JSON.stringify(nieuw));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  main().catch((e) => { console.error(`[indexnow] mislukt: ${e.message}`); process.exitCode = 1; });
