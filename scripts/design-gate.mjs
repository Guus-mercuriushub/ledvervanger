// Designgate voor ledvervanger.nl. Draait in cloudsessies en lokaal, na `npm run build`.
// Gebruik:
//   node scripts/design-gate.mjs                    alle indexeerbare pagina's uit _site op 390, 768 en 1440 px
//   node scripts/design-gate.mjs /fittingen/ /      alleen deze URL's
//   node scripts/design-gate.mjs --labs labs/x/index.html   een losse prototype-pagina
//   node scripts/design-gate.mjs --update-baseline  huidige bevindingen als geaccepteerd vastleggen (alleen met akkoord van Guus)
// Uitkomst: .design-gate/report.json en screenshots (.design-gate/*.jpg, niet in git). Exitcode 1 bij een nieuwe FOUT.
// Een browser is nodig: Google Chrome (CHROME_PATH, anders /usr/bin/google-chrome) via playwright-core.
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { chromium } from "playwright-core";

const OUT = ".design-gate";
const BASELINE = "scripts/design-gate.baseline.json";
const WIDTHS = [390, 768, 1440];
const args = process.argv.slice(2);
const update = args.includes("--update-baseline");
const labsIdx = args.indexOf("--labs");
const labsFile = labsIdx >= 0 ? args[labsIdx + 1] : null;
const urls = args.filter((a) => a.startsWith("/"));

const MIME = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".txt": "text/plain", ".xml": "application/xml" };
const ROOT = labsFile ? path.resolve(path.dirname(labsFile)) : path.resolve("_site");
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (labsFile && p === "/") p = "/" + path.basename(labsFile);
  let f = path.join(ROOT, p);
  if (!f.startsWith(ROOT)) { res.writeHead(403).end(); return; }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  if (!fs.existsSync(f)) { res.writeHead(404).end("niet gevonden"); return; }
  res.writeHead(200, { "content-type": MIME[path.extname(f)] || "application/octet-stream" });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;

function indexable() {
  const sm = fs.readFileSync("_site/sitemap.xml", "utf8");
  return [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
}
const targets = labsFile ? ["/"] : urls.length ? urls : indexable();

// Regels uit DESIGN.md die een browser kan toetsen. Alles is een FOUT, tenzij WARN genoemd.

const pageCheck = () => {
  const VERBODEN_TEKST = [/\bde beste\b/i, /revolutionair/i, /bespaar tot\b/i, /scherpe prijs/i, /\bonafhankelijk\b/i];
  const EMOJI_RE = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
  const out = [];
  const add = (check, sev, sel, msg) => out.push({ check, sev, sel, msg });
  const sel = (el) => {
    let s = el.tagName.toLowerCase();
    if (el.id) s += "#" + el.id;
    else if (el.classList.length) s += "." + [...el.classList].slice(0, 2).join(".");
    return s;
  };
  const vis = (el) => {
    const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.display !== "none" && +cs.opacity > 0.05;
  };
  const rgb = (c) => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p[3] ?? 1 }; };
  const lum = ({ r, g, b }) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const hue = ({ r, g, b }) => { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; if (!d) return [0, 0]; let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h = (h * 60 + 360) % 360; const l = (mx + mn) / 2; return [h, d / (1 - Math.abs(2 * l - 1))]; };
  const bgOf = (el) => { for (let e = el; e; e = e.parentElement) { const c = rgb(getComputedStyle(e).backgroundColor); if (c && c.a > 0.9) return c; if (getComputedStyle(e).backgroundImage !== "none") return null; } return { r: 255, g: 255, b: 255 }; };

  const W = innerWidth;
  if (document.documentElement.scrollWidth > W + 1) add("overflow-x", "FOUT", "html", `pagina is ${document.documentElement.scrollWidth}px breed in een venster van ${W}px`);
  let n = 0;
  for (const el of document.querySelectorAll("body *")) {
    if (!vis(el)) continue;
    const cs = getComputedStyle(el), r = el.getBoundingClientRect();
    const eigenTekst = [...el.childNodes].filter((c) => c.nodeType === 3).map((c) => c.textContent.trim()).join(" ");
    if (r.right > W + 2 && cs.position !== "fixed" && n < 4) { let clipped = false; for (let p = el.parentElement; p; p = p.parentElement) { const o = getComputedStyle(p).overflowX; if (o !== "visible") { clipped = true; break; } } if (!clipped) { add("buiten-beeld", "WARN", sel(el), `rechterrand op ${Math.round(r.right)}px bij ${W}px breed`); n++; } }
    if (/gradient/.test(cs.backgroundImage) && el.tagName !== "A" && r.width * r.height > 6000 && !el.closest("[data-gate-ok~=gradient]")) add("verloop", "FOUT", sel(el), "kleurverloop is verboden in DESIGN.md");
    if (cs.boxShadow !== "none" && !/rgba?\(\d+, \d+, \d+, 0?\.\d+\)/.test(cs.boxShadow) && !cs.boxShadow.includes("inset")) add("schaduw", "WARN", sel(el), "andere schaduw dan --shadow-kaart");
    if (cs.textTransform === "uppercase" && parseFloat(cs.letterSpacing) > 0.04 * parseFloat(cs.fontSize) && eigenTekst) add("kapitalen-spatiering", "FOUT", sel(el), "kapitalen met spatiëring (eyebrow) zijn verboden");
    if (/eyebrow/.test(el.className)) add("eyebrow", "FOUT", sel(el), "eyebrows zijn verboden");
    if (parseFloat(cs.borderLeftWidth) >= 3 && parseFloat(cs.borderRightWidth) === 0 && parseFloat(cs.borderTopWidth) === 0 && !/^(LI)$/.test(el.tagName) && !el.closest("[data-gate-ok~=border-left]")) add("linkerrand", "FOUT", sel(el), "gekleurde linkerrand is verboden");
    if (el.matches("h1 em, h2 em, h3 em, h1 i, h2 i, h3 i") && cs.fontStyle === "italic") add("cursief-in-kop", "FOUT", sel(el), "cursief woord in een kop is verboden");
    if (eigenTekst) {
      for (const re of VERBODEN_TEKST) if (re.test(eigenTekst)) add("verboden-woord", "FOUT", sel(el), `"${eigenTekst.slice(0, 60)}"`);
      if (eigenTekst.includes("!")) add("uitroepteken", "FOUT", sel(el), `"${eigenTekst.slice(0, 60)}"`);
      if (EMOJI_RE.test(eigenTekst)) add("emoji", "FOUT", sel(el), `"${eigenTekst.slice(0, 60)}"`);
      if (el.matches("a, button, .btn") && /[→↗➜➔]/.test(eigenTekst)) add("pijl-in-knop", "FOUT", sel(el), "knoppen en links zonder pijl");
      const ff = cs.fontFamily.split(",")[0].replace(/["']/g, "").trim();
      if (!/Mona Sans/i.test(ff) && !/mono|code|pre/i.test(el.tagName + ff)) add("lettertype", "WARN", sel(el), `lettertype ${ff}`);
      const c = rgb(cs.color), bg = bgOf(el);
      if (c && bg) {
        const [h, s] = hue(c);
        if (h >= 255 && h <= 305 && s > 0.35) add("violet", "FOUT", sel(el), "violet tekstkleur is verboden");
        const L1 = lum(c), L2 = lum(bg), ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
        const groot = parseFloat(cs.fontSize) >= 24 || (parseFloat(cs.fontSize) >= 18.66 && +cs.fontWeight >= 700);
        if (ratio < (groot ? 3 : 4.5)) add("contrast", "FOUT", sel(el), `contrast ${ratio.toFixed(2)}:1 op "${eigenTekst.slice(0, 40)}"`);
      }
    }
    if (el.matches("a, button, summary, input, select") && (r.width < 24 || r.height < 24) && !el.closest("p, li, td, dd") && !el.matches(".skip-link") && r.width * r.height > 0) add("tikdoel", "WARN", sel(el), `${Math.round(r.width)}x${Math.round(r.height)}px (minimaal 24x24)`);
    if (el.tagName === "IMG") {
      if (!el.hasAttribute("alt")) add("alt", "FOUT", sel(el), "afbeelding zonder alt-attribuut");
      if (!el.getAttribute("width") || !el.getAttribute("height")) add("img-afmeting", "WARN", sel(el), "width en height ontbreken (layout shift)");
    }
  }
  const koppen = [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].filter(vis).map((h) => +h.tagName[1]);
  for (let i = 1; i < koppen.length; i++) if (koppen[i] - koppen[i - 1] > 1) { add("kopvolgorde", "WARN", "h" + koppen[i], `h${koppen[i - 1]} gevolgd door h${koppen[i]}`); break; }
  return out;
};

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome", args: ["--no-sandbox"] });
fs.mkdirSync(OUT, { recursive: true });
const alles = [];
const slug = (u) => (u === "/" ? "home" : u.replace(/^\/|\/$/g, "").replace(/\//g, "-"));
for (const w of WIDTHS) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w === 390 ? 844 : 900 }, deviceScaleFactor: 1, reducedMotion: "no-preference" });
  for (const u of targets) {
    const page = await ctx.newPage();
    await page.route((u) => !u.href.startsWith(base), (r) => r.abort());
    const fouten = [];
    page.on("pageerror", (e) => fouten.push({ check: "js-fout", sev: "FOUT", sel: "console", msg: String(e.message).slice(0, 160) }));
    page.on("response", (r) => { if (r.status() >= 400 && r.url().startsWith(base)) fouten.push({ check: "http", sev: "FOUT", sel: r.url().replace(base, ""), msg: "status " + r.status() }); });
    await page.goto(base + u, { waitUntil: "networkidle" });
    // scroll een keer door de pagina zodat lazy afbeeldingen en scroll-momenten rendert
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); });
    await page.waitForTimeout(300);
    const found = await page.evaluate(`(${pageCheck.toString()})()`);
    for (const f of [...found, ...fouten]) alles.push({ url: u, width: w, ...f });
    if (w !== 768) await page.screenshot({ path: path.join(OUT, `${slug(u)}-${w}.jpg`), type: "jpeg", quality: 55, fullPage: false });
    await page.close();
  }
  await ctx.close();
}
await browser.close(); server.close();

// samenvoegen: dezelfde bevinding op meerdere breedtes telt één keer
const key = (f) => [f.url, f.check, f.sel, f.msg.replace(/\d+(\.\d+)?px/g, "Npx")].join("|");
const uniek = new Map();
for (const f of alles) { const k = key(f); if (!uniek.has(k)) uniek.set(k, { ...f, widths: [f.width] }); else if (!uniek.get(k).widths.includes(f.width)) uniek.get(k).widths.push(f.width); }
const lijst = [...uniek.values()].map(({ width, ...r }) => ({ ...r, k: key({ ...r }) }));
fs.writeFileSync(path.join(OUT, "report.json"), JSON.stringify(lijst, null, 1));

if (update) {
  fs.writeFileSync(BASELINE, JSON.stringify(lijst.filter((f) => f.sev === "FOUT").map((f) => f.k).sort(), null, 1) + "\n");
  console.log(`Baseline bijgewerkt: ${lijst.filter((f) => f.sev === "FOUT").length} geaccepteerde bevindingen`);
  process.exit(0);
}
const baseline = new Set(fs.existsSync(BASELINE) ? JSON.parse(fs.readFileSync(BASELINE, "utf8")) : []);
const nieuw = lijst.filter((f) => f.sev === "FOUT" && !baseline.has(f.k));
const warn = lijst.filter((f) => f.sev === "WARN");
console.log(`Designgate: ${targets.length} pagina's x ${WIDTHS.length} breedtes, ${nieuw.length} nieuwe FOUT, ${warn.length} WARN, ${lijst.filter((f) => f.sev === "FOUT" && baseline.has(f.k)).length} FOUT in baseline`);
for (const f of nieuw.slice(0, 25)) console.log(`FOUT  ${f.url} [${f.widths.join("/")}] ${f.check} ${f.sel}: ${f.msg}`);
for (const f of warn.slice(0, 10)) console.log(`WARN  ${f.url} [${f.widths.join("/")}] ${f.check} ${f.sel}: ${f.msg}`);
if (nieuw.length > 25) console.log(`... en ${nieuw.length - 25} meer in ${OUT}/report.json`);
console.log(`Screenshots en rapport: ${OUT}/`);
process.exit(nieuw.length ? 1 : 0);
