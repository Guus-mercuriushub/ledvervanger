// Controleregels voor ledvervanger.nl, te draaien na `npm run build`.
// Gebruik: node scripts/check-site.mjs            -> rapport, exitcode 1 bij een fout
// Toetst: sitemap = alle indexeerbare pagina's, interne links bestaan, geen orphans,
// één H1, unieke title, canonical naar zichzelf, clusterartikelen linken naar hun hub en de hub naar elk artikel.
import fs from "node:fs";
import path from "node:path";
import clusters from "../src/_data/clusters.js";
import { SLEUTEL } from "./indexnow.mjs";

const SITE = "_site";
const BASE = "https://www.ledvervanger.nl";
const fouten = [], waarschuwingen = [];

const htmlFiles = [];
(function walk(d) {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, f.name);
    if (f.isDirectory()) walk(p);
    else if (f.name.endsWith(".html")) htmlFiles.push(p);
  }
})(SITE);

const urlOf = (f) => "/" + path.relative(SITE, f).replace(/index\.html$/, "").replace(/\\/g, "/");
const pages = {};
// /assets/ bevat demo- en labpagina's van de tasteskill-kit; die krijgen in vercel.json een noindex-header
for (const f of htmlFiles.filter((f) => !f.startsWith(path.join(SITE, "assets")))) {
  const html = fs.readFileSync(f, "utf8");
  const url = urlOf(f);
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || "";
  const canonical = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1] || "";
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  const noindex = /<meta name="robots" content="[^"]*noindex/.test(html);
  const links = [...html.matchAll(/<a [^>]*href="([^"#?]*)[^"]*"/g)].map((m) => m[1])
    .filter((h) => h.startsWith("/") && !h.startsWith("//")).map((h) => (h.endsWith("/") || h.includes(".") ? h : h + "/"));
  pages[url] = { title, canonical, h1, noindex, links: [...new Set(links)] };
}

const sitemap = fs.readFileSync(path.join(SITE, "sitemap.xml"), "utf8");
const inSitemap = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(BASE, "")));

const titles = {};
for (const [url, p] of Object.entries(pages)) {
  if (url === "/404/" || p.noindex) continue;
  if (!inSitemap.has(url)) fouten.push(`${url} staat niet in de sitemap`);
  if (p.h1 !== 1) fouten.push(`${url} heeft ${p.h1} H1's`);
  if (p.canonical !== BASE + url) fouten.push(`${url} canonical is "${p.canonical}"`);
  if (titles[p.title]) fouten.push(`${url} heeft dezelfde title als ${titles[p.title]}`);
  titles[p.title] = url;
  for (const l of p.links) {
    const doel = l.split("#")[0];
    if (!doel || doel.match(/\.(svg|png|jpg|webp|xml|txt|css|js|json)$/)) continue;
    if (!pages[doel]) fouten.push(`${url} linkt naar ${doel}, die niet bestaat`);
  }
}
for (const u of inSitemap) if (!pages[u]) fouten.push(`sitemap noemt ${u}, die niet bestaat`);

// orphans: geen inkomende link vanaf een andere pagina
for (const url of Object.keys(pages)) {
  if (url === "/" || url === "/404/") continue;
  const inkomend = Object.entries(pages).filter(([u, p]) => u !== url && p.links.includes(url)).length;
  if (!inkomend) fouten.push(`${url} heeft geen inkomende interne link`);
}

// blok "Geschikt voor / Sla over als" (veld oordeel): 1 tot 3 punten van hoogstens 12 woorden per rij, en elk "Sla over als" met een interne link
for (const url of Object.keys(pages)) {
  const f = path.join(SITE, url, "index.html");
  const h = fs.existsSync(f) ? fs.readFileSync(f, "utf8") : "";
  for (const [, soort, lijst] of h.matchAll(/oordeel__rij--(voor|over)"[\s\S]*?<ul[^>]*>([\s\S]*?)<\/ul>/g)) {
    const punten = [...lijst.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => m[1]);
    if (punten.length < 1 || punten.length > 3) fouten.push(`${url} oordeel "${soort}" heeft ${punten.length} punten, 1 tot 3 mag`);
    for (const p of punten) {
      const kaal = p.replace(/<span[^>]*>[\s\S]*?<\/span>|<a[\s\S]*?<\/a>/g, "").trim();
      if (!kaal || kaal.split(/\s+/).length > 12) fouten.push(`${url} oordeel "${soort}": punt is leeg of langer dan 12 woorden: ${kaal}`);
      if (soort === "over" && !/<a href="\/[^"]*">[^<]+<\/a>/.test(p)) fouten.push(`${url} oordeel "over": punt zonder interne link: ${kaal}`);
    }
  }
}

// elke link naar gloeilampgoedkoop.nl buiten "Bronnen en methode", gegevens en privacy draagt utm_source=ledvervanger
for (const [url, pg] of Object.entries(pages)) {
  if (url === "/privacy/") continue;
  const f = path.join(SITE, url, "index.html");
  if (!fs.existsSync(f)) continue;
  let h = fs.readFileSync(f, "utf8");
  const i = h.indexOf('id="bronnen-h"');
  if (i > 0) h = h.slice(0, h.lastIndexOf("<h2", i));
  h = h.replace(/<tr data-p=[\s\S]*?<\/tr>/g, ""); // agentdata: databronnen zijn uitgezonderd
  for (const [, href] of h.matchAll(/<a\s[^>]*href="(https?:\/\/(?:www\.)?gloeilampgoedkoop\.nl[^"]*)"/g))
    if (!/utm_source=ledvervanger/.test(href)) fouten.push(`${url}: shoplink zonder UTM: ${href}`);
}

// clusterregels
for (const [id, c] of Object.entries(clusters)) {
  const hub = pages[c.hub.href];
  if (!hub) { fouten.push(`hub ${c.hub.href} (${id}) bestaat niet`); continue; }
  for (const a of c.artikelen) {
    const p = pages[a.href];
    if (!p) { fouten.push(`clusterartikel ${a.href} (${id}) bestaat niet`); continue; }
    if (!hub.links.includes(a.href)) fouten.push(`hub ${c.hub.href} linkt niet naar ${a.href}`);
    if (!p.links.includes(c.hub.href)) fouten.push(`${a.href} linkt niet naar hub ${c.hub.href}`);
    const zus = c.artikelen.filter((x) => x.href !== a.href && p.links.includes(x.href)).length;
    if (zus < 2) waarschuwingen.push(`${a.href} linkt naar ${zus} zusterartikelen (minimaal 2)`);
    const html = fs.readFileSync(path.join(SITE, a.href, "index.html"), "utf8");
    if (!/gloeilampgoedkoop\.nl\/[^"]*utm_source=ledvervanger/.test(html)) fouten.push(`${a.href} heeft geen shoplink met UTM`);
  }
}

// blogtemplate: elke gids heeft In dit artikel, gegevens in tabelvorm (agentdata) en Bronnen en methode;
// elke begrippagina heeft agentdata; elk kenmerk in de kennisbank heeft een bron of een gids
const BRON_BASELINE = JSON.parse(fs.readFileSync(new URL("./check-bronnen.baseline.json", import.meta.url), "utf8"));
// geen dunne pagina's (besluit Guus, 21-12-2026): lopende tekst tussen "In dit artikel" en "Vragen"
// (zonder kort antwoord, vragen, tabellen in agentdata en bronnen) minstens MIN_WOORDEN, een hub minstens MIN_WOORDEN_HUB
const MIN_WOORDEN = 600, MIN_WOORDEN_HUB = 400;
const LENGTE_BASELINE = JSON.parse(fs.readFileSync(new URL("./check-lengte.baseline.json", import.meta.url), "utf8"));
const HUBS = new Set(Object.values(clusters).map((c) => c.hub.href));
const telWoorden = (h) => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ")
  .replace(/&[a-z#0-9]+;/g, " ").split(/\s+/).filter((x) => /[a-zA-Z0-9]/.test(x)).length;
const lopendeTekst = (html) => {
  const i = html.indexOf("</nav>", html.indexOf('class="toc"'));
  if (i < 0) return 0;
  const eind = ['aria-labelledby="vragen"', 'class="agentdata"', 'aria-labelledby="bronnen-h"'].map((m) => html.indexOf(m, i)).filter((x) => x > 0);
  // de kolomkaart (rechterkolom) en de productkaarten zijn geen lopende tekst
  const deel = html.slice(i, eind.length ? Math.min(...eind) : undefined);
  return telWoorden(deel.replace(/<aside[^>]*data-kolomkaart[\s\S]*?<\/aside>|<article class="pkaart[\s\S]*?<\/article>/g, " "));
};
const begrippen = (await import("../src/_data/begrippen.js")).default;
for (const f of htmlFiles.filter((f) => !f.startsWith(path.join(SITE, "assets")))) {
  const url = urlOf(f), html = fs.readFileSync(f, "utf8");
  const gids = /<meta property="og:type" content="article">/.test(html) && !url.startsWith("/kennisbank/");
  if (gids) {
    if (!/<nav class="toc"/.test(html)) fouten.push(`${url} mist "In dit artikel"`);
    if (!/"datePublished":"\d{4}-\d\d-\d\d"/.test(html)) fouten.push(`${url} mist de publicatiedatum: zet published: "JJJJ-MM-DD" in de front matter`);
    if (!/id="bronnen-h"/.test(html)) fouten.push(`${url} mist "Bronnen en methode"`);
    // een gids zonder bronnenlijst: fout, tenzij hij in de baseline staat (te herstellen door content)
    const bs = html.match(/<section class="prose bronnen"[\s\S]*?<\/section>/);
    if (!bs || !/<li>/.test(bs[0])) {
      if (BRON_BASELINE.includes(url)) waarschuwingen.push(`${url} heeft geen bronnenlijst (baseline)`);
      else fouten.push(`${url} heeft geen bronnenlijst in "Bronnen en methode"`);
    }
  }
  if (gids) {
    const min = HUBS.has(url) ? MIN_WOORDEN_HUB : MIN_WOORDEN, n = lopendeTekst(html);
    if (n < min) {
      if (LENGTE_BASELINE.includes(url)) waarschuwingen.push(`${url} heeft ${n} woorden lopende tekst, minimaal ${min} (baseline)`);
      else fouten.push(`${url} heeft ${n} woorden lopende tekst, minimaal ${min} (dunne pagina)`);
    }
  }
  if ((gids || /^\/kennisbank\/[^/]+\/$/.test(url)) && !/<section class="agentdata"[^>]*data-item="lv:/.test(html)) fouten.push(`${url} mist de gegevens in tabelvorm`);
  const auto = (html.match(/data-auto="/g) || []).length;
  if (gids && auto > 40) waarschuwingen.push(`${url} heeft ${auto} automatische links (max 40)`);
}
for (const b of begrippen.lijst) {
  if (!b.kort) fouten.push(`begrip ${b.slug} heeft geen definitie`);
  for (const g of b.gegevens) if (!g.bronLink) fouten.push(`begrip ${b.slug}: kenmerk "${g.p}" heeft geen bron`);
}
if (!fs.existsSync(path.join(SITE, "kennisgraaf.json"))) fouten.push("kennisgraaf.json ontbreekt");
if (!/SOP: gegevens in tabelvorm/.test(fs.readFileSync(path.join(SITE, "llms.txt"), "utf8"))) fouten.push("llms.txt mist de SOP voor gegevens in tabelvorm");

// IndexNow weigert meldingen als het sleutelbestand niet precies de sleutel bevat
const sleutelbestand = path.join(SITE, `${SLEUTEL}.txt`);
if (!fs.existsSync(sleutelbestand) || fs.readFileSync(sleutelbestand, "utf8").trim() !== SLEUTEL) fouten.push(`IndexNow-sleutelbestand /${SLEUTEL}.txt ontbreekt of klopt niet`);

console.log(`Pagina's: ${Object.keys(pages).length}, in sitemap: ${inSitemap.size}`);
for (const w of waarschuwingen) console.log("LET OP  " + w);
for (const f of fouten) console.log("FOUT    " + f);
console.log(fouten.length ? `\n${fouten.length} fout(en)` : "\nAlle controleregels groen");
process.exit(fouten.length ? 1 : 0);
