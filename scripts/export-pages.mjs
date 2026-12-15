// Exporteert elke gebouwde pagina naar JSON voor de Supabase-tabel public.pages.
// Gebruik na `npm run build`: node scripts/export-pages.mjs > pages.json
// Velden: url, title, description, h1, cluster, paginatype, keyword, updated, word_count, html (de <main>), text (platte tekst).
import fs from "node:fs";
import path from "node:path";

const SITE = "_site", SRC = "src";
const fm = {};
for (const f of fs.readdirSync(SRC).filter((f) => f.endsWith(".njk"))) {
  const s = fs.readFileSync(path.join(SRC, f), "utf8");
  const m = s.match(/^---\n([\s\S]*?)\n---/);
  if (!m) continue;
  const get = (k) => ((m[1].match(new RegExp(`^${k}:\\s*"?([^"\\n]*)"?`, "m")) || [])[1] || null);
  const permalink = get("permalink") || (f === "index.njk" ? "/" : null);
  if (!permalink || permalink.endsWith(".xml")) continue;
  fm[permalink] = { bron: `src/${f}`, cluster: get("cluster"), paginatype: get("paginatype"), keyword: get("keyword"), updated: get("updated") };
}

const decode = (t) => t.replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&rsquo;/g, "'");
const out = [];
for (const [url, meta] of Object.entries(fm)) {
  const file = path.join(SITE, url, "index.html");
  if (!fs.existsSync(file)) continue;
  const html = fs.readFileSync(file, "utf8");
  const main = (html.match(/<main[^>]*>([\s\S]*?)<\/main>/) || [])[1] || "";
  const text = decode(main.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
  out.push({
    url,
    title: decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || ""),
    description: decode((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || ""),
    h1: decode(((main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || "").replace(/<[^>]+>/g, "").trim()),
    cluster: meta.cluster, paginatype: meta.paginatype || (url === "/" ? "home" : "pagina"), keyword: meta.keyword,
    updated: meta.updated, source_file: meta.bron, word_count: text.split(" ").length, html: main.trim(), text
  });
}
if (process.argv[1] && import.meta.url.endsWith(path.basename(process.argv[1]))) process.stdout.write(JSON.stringify(out));
export default out;
