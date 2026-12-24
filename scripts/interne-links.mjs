// Interne links in Wikipedia-stijl, na de Eleventy-build.
// 1. Legt in de lopende tekst van elke gids en begrippagina automatisch links bij de EERSTE vermelding van een begrip
//    (src/_data/begrippen.js) of een woord uit de linkkaart (src/_data/linkkaart.js). Elk doel hoogstens één keer per pagina,
//    nooit naar de pagina zelf, nooit in koppen, knoppen, navigatie, productkaarten, de agentdata of bestaande links.
// 2. Schrijft een rapport voor het team Interne links: _site/agent/links.json (per pagina uitgaand, inkomend, automatisch
//    gelegd, genoemd maar niet gelinkt) en drukt een samenvatting af.
// Gebruik: node scripts/interne-links.mjs            (na eleventy; schrijft de html en het rapport)
//          node scripts/interne-links.mjs --droog    (alleen rapport, html blijft zoals hij is)
import fs from "node:fs";
import path from "node:path";
import begrippen from "../src/_data/begrippen.js";
import linkkaart from "../src/_data/linkkaart.js";

const SITE = "_site";
const DROOG = process.argv.includes("--droog");
const MAX_AUTO = 40; // per pagina, tegen overlinken
const OVERSLAAN = new Set(["/", "/kennisbank/", "/privacy/", "/404/"]);
const GEEN_TAGS = new Set(["a", "h1", "h2", "h3", "h4", "h5", "h6", "button", "script", "style", "nav", "header", "footer", "label",
  "select", "option", "textarea", "code", "pre", "svg", "caption", "th", "summary", "figcaption", "time", "title", "noscript", "template", "form", "s"]);
const GEEN_KLASSEN = /\b(pkaart\w*|prod|prod__\w*|producten|wijzer\w*|crumbs|toc|agentdata\w*|begrippen\w*|cluster\w*|verwant\w*|kb__\w*|btn\w*|menu-card|art-meta|result\w*|calc\w*|winst\w*|moment\w*|mo-\w*)\b/;
const VOID = new Set(["img", "br", "hr", "input", "meta", "link", "source", "wbr", "col", "area", "base", "embed", "track", "param"]);

// ---------------------------------------------------------------- kandidaten: woord -> doel
const pad = (href) => href.split("#")[0] || "/";
const kandidaten = [];
for (const b of begrippen.lijst) for (const a of b.alias) kandidaten.push({ woord: a, re: begrippen.patroon(a), href: b.href, title: b.kort, soort: "begrip", slug: b.slug });
for (const r of linkkaart) for (const w of r.woorden) kandidaten.push({ woord: w, re: begrippen.patroon(w), href: r.href, soort: "linkkaart" });
kandidaten.sort((x, y) => y.woord.length - x.woord.length);
// sleutel voor "al gelinkt": een anker op het kennisbankoverzicht telt apart, anders het pad
const sleutel = (href) => (pad(href) === "/kennisbank/" ? href : pad(href));

const escAttr = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function bestanden() {
  const uit = [];
  (function walk(d) {
    for (const f of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, f.name);
      if (f.isDirectory()) { if (!["assets", "agent", "img", "css", "js", "fonts", "merk"].includes(f.name)) walk(p); }
      else if (f.name === "index.html") uit.push(p);
    }
  })(SITE);
  return uit;
}
const urlVan = (f) => "/" + path.relative(SITE, f).replace(/index\.html$/, "").replace(/\\/g, "/");

function verwerk(html, url) {
  const m = html.match(/(<main\b[^>]*>)([\s\S]*?)(<\/main>)/);
  if (!m) return { html, auto: [], genoemdNietGelinkt: [], tekstLinks: [] };
  const main = m[2];
  const tokens = main.split(/(<[^>]+>)/);
  // per token: ligt het in lopende tekst (true) of in een zone zonder automatische links (false)?
  const lopend = new Array(tokens.length).fill(false);
  const bestaand = new Set(); // links die al in de lopende tekst staan (navigatie en blokken tellen niet mee)
  const stapel = [];
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (!t || t.startsWith("<!--")) continue;
    const ouderGeen = !stapel.length || stapel[stapel.length - 1].geen;
    if (!t.startsWith("<")) { lopend[i] = !ouderGeen; continue; }
    const tm = t.match(/^<\/?([a-zA-Z0-9-]+)/);
    if (!tm) continue;
    const naam = tm[1].toLowerCase();
    if (t.startsWith("</")) {
      const j = stapel.map((s) => s.naam).lastIndexOf(naam);
      if (j >= 0) stapel.length = j;
    } else {
      if (naam === "a" && !ouderGeen) { const h = (t.match(/\shref="([^"]+)"/) || [])[1]; if (h) bestaand.add(sleutel(h)); }
      if (!VOID.has(naam) && !t.endsWith("/>")) {
        const klasse = (t.match(/\bclass="([^"]*)"/) || [])[1] || "";
        const geen = ouderGeen && stapel.length > 0 || GEEN_TAGS.has(naam) || /\sdata-nolink\b/.test(t) || GEEN_KLASSEN.test(klasse) || /\sdata-kaart\b/.test(t);
        stapel.push({ naam, geen });
      }
    }
  }
  const gebruikt = new Set(bestaand);
  gebruikt.add(sleutel(url));
  const auto = [];
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (!lopend[i] || !t.trim() || auto.length >= MAX_AUTO) continue;
    // tekstknoop: steeds de vroegste treffer van een nog niet gebruikt doel linken
    let rest = t, uit = "";
    while (rest && auto.length < MAX_AUTO) {
      let beste = null;
      for (const k of kandidaten) {
        if (gebruikt.has(sleutel(k.href))) continue;
        const r = k.re.exec(rest);
        if (r && (!beste || r.index < beste.index || (r.index === beste.index && r[0].length > beste.len))) beste = { index: r.index, len: r[0].length, k };
      }
      if (!beste) break;
      const { index, len, k } = beste;
      const woord = rest.slice(index, index + len);
      uit += rest.slice(0, index) + `<a class="ilink" href="${k.href}" data-auto="${k.soort}"${k.title ? ` title="${escAttr(k.title)}"` : ""}>${woord}</a>`;
      rest = rest.slice(index + len);
      gebruikt.add(sleutel(k.href));
      auto.push({ woord, href: k.href });
    }
    tokens[i] = uit + rest;
  }
  const nieuw = tokens.join("");
  // begrippen die in de tekst staan maar nergens naartoe gelinkt zijn (niet automatisch, want bv. alleen in een kop)
  const tekst = main.replace(/<[^>]+>/g, " ");
  const alleLinks = new Set([...nieuw.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map((x) => sleutel(x[1])));
  const genoemdNietGelinkt = begrippen.lijst.filter((b) => !alleLinks.has(sleutel(b.href)) && sleutel(b.href) !== sleutel(url) && b.alias.some((a) => begrippen.patroon(a).test(tekst))).map((b) => b.slug);
  const tekstLinks = [...new Set([...bestaand, ...auto.map((a) => sleutel(a.href))].map(pad).filter((h) => h.startsWith("/") && h !== url))];
  return { html: html.replace(m[0], m[1] + nieuw + m[3]), auto, genoemdNietGelinkt, tekstLinks };
}

const rapport = { gemaakt: new Date().toISOString(), paginas: {} };
const uitgaand = {}, tekst = {};
for (const f of bestanden()) {
  const url = urlVan(f);
  let html = fs.readFileSync(f, "utf8");
  let res = { auto: [], genoemdNietGelinkt: [], tekstLinks: [] };
  if (!OVERSLAAN.has(url) && /<main\b/.test(html)) {
    res = verwerk(html, url);
    if (!DROOG && res.auto.length) fs.writeFileSync(f, res.html);
    html = res.html;
  }
  const main = (html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/) || [])[1] || "";
  const links = [...new Set([...main.matchAll(/<a\b[^>]*href="(\/[^"#?]*)/g)].map((x) => x[1]).filter((h) => h.endsWith("/") && h !== url))];
  uitgaand[url] = links;
  tekst[url] = res.tekstLinks;
  rapport.paginas[url] = { uitgaand: links.length, uitgaand_tekst: res.tekstLinks.length, automatisch: res.auto, genoemd_niet_gelinkt: res.genoemdNietGelinkt };
}
for (const [url, p] of Object.entries(rapport.paginas)) {
  p.inkomend = Object.entries(uitgaand).filter(([u, l]) => u !== url && l.includes(url)).map(([u]) => u);
  p.inkomend_tekst = Object.entries(tekst).filter(([u, l]) => u !== url && l.includes(url)).map(([u]) => u);
}
const totaal = Object.values(rapport.paginas).reduce((s, p) => s + p.automatisch.length, 0);
rapport.samenvatting = {
  paginas: Object.keys(rapport.paginas).length,
  automatische_links: totaal,
  zonder_inkomend: Object.entries(rapport.paginas).filter(([u, p]) => u !== "/" && !p.inkomend.length).map(([u]) => u),
  minder_dan_5_uitgaand_tekst: Object.entries(rapport.paginas).filter(([u, p]) => !OVERSLAAN.has(u) && !u.startsWith("/kennisbank/") && p.uitgaand_tekst < 5).map(([u]) => u),
  minder_dan_3_inkomend_tekst: Object.entries(rapport.paginas).filter(([u, p]) => !OVERSLAAN.has(u) && p.inkomend_tekst.length < 3).map(([u]) => u)
};
fs.mkdirSync(path.join(SITE, "agent"), { recursive: true });
fs.writeFileSync(path.join(SITE, "agent", "links.json"), JSON.stringify(rapport, null, 1));
console.log(`[links] ${totaal} automatische links op ${Object.values(rapport.paginas).filter((p) => p.automatisch.length).length} pagina's${DROOG ? " (droog)" : ""}; zonder inkomend: ${rapport.samenvatting.zonder_inkomend.length}; <5 uitgaand in tekst: ${rapport.samenvatting.minder_dan_5_uitgaand_tekst.length}; <3 inkomend in tekst: ${rapport.samenvatting.minder_dan_3_inkomend_tekst.length}`);
