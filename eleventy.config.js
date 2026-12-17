import fs from "node:fs";

export default function (cfg) {
  cfg.addPassthroughCopy({
    "src/css": "css", "src/js": "js", "src/assets": "assets", "src/img": "img", "src/fonts": "fonts",
    "src/favicon.svg": "favicon.svg", "src/apple-touch-icon.png": "apple-touch-icon.png", "src/merk": "merk", "src/share.jpg": "share.jpg", "src/robots.txt": "robots.txt"
  });

  // Shoplink naar Gloeilampgoedkoop met UTM per pagina en blok
  cfg.addFilter("shop", (path, campaign, content) =>
    `https://gloeilampgoedkoop.nl/${path}?utm_source=ledvervanger&utm_medium=referral&utm_campaign=${campaign}&utm_content=${content}`);

  // Bedrag in euro's, Nederlandse notatie: 16.425 -> "16,43"
  cfg.addFilter("euro", (n) => Number(n).toLocaleString("nl-NL", { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
  // Besparing per jaar: (oud - nieuw) W x uren x 365 / 1000 x prijs x aantal
  cfg.addFilter("besparing", (oud, nieuw, aantal = 1, uren = 3, prijs = 0.3) => (oud - nieuw) * uren * 365 / 1000 * prijs * aantal);
  cfg.addFilter("nlnum", (n) => String(n).replace(".", ","));
  cfg.addFilter("optie", (lijst, id) => (lijst || []).find((o) => o.id === id));
  cfg.addFilter("json", (v) => JSON.stringify(v));
  cfg.addFilter("datumNL", (d) => new Date(d + "T12:00:00").toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" }));
  cfg.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));

  // ---------------------------------------------------------------- blogtemplate: inhoudsnavigatie en agentdata
  const kaal = (s) => String(s || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  const slugify = (s) => kaal(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  cfg.addFilter("kaal", kaal);
  cfg.addFilter("bevat", (s, x) => String(s || "").includes(x));
  // Elke H2 in de inhoud krijgt een id (voor "In dit artikel" en om naar te linken)
  cfg.addFilter("h2ids", (html) => String(html).replace(/<h2(?![^>]*\sid=)([^>]*)>([\s\S]*?)<\/h2>/g, (m, attrs, txt) => `<h2 id="${slugify(txt)}"${attrs}>${txt}</h2>`));
  // "In dit artikel": de H2's uit de inhoud, in volgorde
  cfg.addFilter("toc", (html) => [...String(html).matchAll(/<h2[^>]*\sid="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => ({ id: m[1], tekst: kaal(m[2]) })));

  // Agentdata in Wikidata-stijl: uitspraken (eigenschap, waarde, kwalificatie, bron) per pagina. Eigenschappen in src/_data/eigenschappen.js.
  const BASE = "https://www.ledvervanger.nl";
  const itemId = (url) => "lv:" + (url.replace(/^\/|\/$/g, "") || "home");
  cfg.addFilter("itemId", itemId);
  const TYPE = { hub: "gids (hub van een cluster)", gids: "gids", vergelijking: "vergelijking", koopgids: "koopgids", uitleg: "uitleg", howto: "stappenplan" };
  cfg.addFilter("stellingen", (url, d, clusters, termen) => {
    const s = [];
    const add = (p, waarde, extra = {}) => s.push({ p, waarde: kaal(waarde), ...extra });
    add("LVP1", TYPE[d.paginatype] || d.paginatype || "gids");
    const cl = d.cluster && clusters && clusters[d.cluster];
    if (cl && cl.hub.href !== url) add("LVP2", cl.hub.label, { href: cl.hub.href, item: itemId(cl.hub.href) });
    if (d.keyword) add("LVP3", d.keyword);
    for (const t of termen || []) add("LVP4", t.term, { href: t.href, item: "lv:kennisbank/" + t.slug });
    for (const k of d.kort || []) add("LVP5", k);
    (d.steps || []).forEach((st, i) => add("LVP6", st.t, { kwal: `volgnummer ${i + 1}` }));
    for (const q of d.faq || []) add("LVP7", q.v, { href: "#vragen" });
    for (const g of d.gegevens || []) add("LVP13", g.w, { kwal: g.p, bron: g.bron });
    if (d.reken) add("LVP8", "(oud W - LED W) x uren per dag x 365 / 1000 x € 0,30 per kWh; standaard 3 uur per dag");
    for (const b of d.bronnen || []) add("LVP9", b.label, { href: b.href, kwal: b.wat });
    add("LVP10", d.updated);
    add("LVP17", BASE + url, { href: url });
    return s;
  });
  cfg.addFilter("stellingenBegrip", (b, cats) => {
    const s = [];
    const add = (p, waarde, extra = {}) => s.push({ p, waarde: kaal(waarde), ...extra });
    add("LVP1", "begrip");
    add("LVP11", (cats.find((c) => c.id === b.cat) || {}).naam);
    add("LVP12", b.kort);
    for (const g of b.gegevens) add("LVP13", g.w, { kwal: g.p, bron: g.bronLink });
    if (b.artikel) add("LVP14", b.artikel, { href: b.artikel, item: itemId(b.artikel) });
    for (const v of b.verwantItems) add("LVP15", v.term, { href: v.href, item: "lv:kennisbank/" + v.slug });
    for (const g of b.genoemd) add("LVP16", g.titel, { href: g.href, item: itemId(g.href) });
    add("LVP17", BASE + b.href, { href: b.href });
    return s;
  });

  // Responsieve foto: <picture> met WebP-breedtes uit src/img (gemaakt door de beeldscript)
  cfg.addShortcode("foto", (name, alt, opts = {}) => {
    const sizes = opts.sizes || "100vw";
    const widths = (opts.widths || [960, 1600, 2400]).filter((w) => fs.existsSync(`src/img/${name}-${w}.webp`));
    const srcset = widths.map((w) => `/img/${name}-${w}.webp ${w}w`).join(", ");
    const attrs = [
      `src="/img/${name}-1600.webp"`, `srcset="${srcset}"`, `sizes="${sizes}"`, `alt="${alt}"`,
      opts.cls ? `class="${opts.cls}"` : "", opts.eager ? `fetchpriority="high"` : `loading="lazy" decoding="async"`,
      opts.w ? `width="${opts.w}" height="${opts.h}"` : "", opts.style ? `style="${opts.style}"` : "",
      opts.extra || ""
    ].filter(Boolean).join(" ");
    return `<img ${attrs}>`;
  });

  // JSON-LD voor zoekmachines en AI-antwoorden: organisatie, website, en per pagina artikel, stappen, FAQ en kruimelpad
  cfg.addShortcode("jsonld", (url, title, description, faq, steps, crumbs, ogType, howtoName, updated) => {
    const base = "https://www.ledvervanger.nl";
    const org = {
      "@type": "Organization", "@id": `${base}/#organisatie`, name: "Ledvervanger", url: `${base}/`, logo: `${base}/favicon.svg`,
      description: "Uitleg over het vervangen van gloeilampen, halogeen-, TL- en PL-lampen door LED. Een initiatief van Gloeilampgoedkoop.",
      parentOrganization: { "@type": "Organization", name: "Gloeilampgoedkoop", url: "https://gloeilampgoedkoop.nl",
        parentOrganization: { "@type": "Organization", name: "Mercuriushub", address: { "@type": "PostalAddress", addressLocality: "Nijmegen", addressCountry: "NL" } } }
    };
    const graph = [org, { "@type": "WebSite", "@id": `${base}/#website`, name: "Ledvervanger", url: `${base}/`, inLanguage: "nl-NL", publisher: { "@id": `${base}/#organisatie` } }];
    if (ogType === "article") graph.push({
      "@type": "Article", headline: title.replace(/ \| Ledvervanger$/, ""), description, inLanguage: "nl-NL",
      url: base + url, mainEntityOfPage: base + url, image: `${base}/share.jpg`,
      datePublished: "2026-12-14", dateModified: updated || "2026-12-14",
      author: { "@id": `${base}/#organisatie` }, publisher: { "@id": `${base}/#organisatie` }
    });
    if (steps && steps.length) graph.push({
      "@type": "HowTo", name: howtoName || title, inLanguage: "nl-NL",
      step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.t, text: s.p }))
    });
    if (faq && faq.length) graph.push({
      "@type": "FAQPage", mainEntity: faq.map((q) => ({ "@type": "Question", name: q.v, acceptedAnswer: { "@type": "Answer", text: q.a } }))
    });
    if (crumbs && crumbs.length) graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [{ name: "Home", href: "/" }, ...crumbs].map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: base + c.href }))
    });
    return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  });

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    templateFormats: ["njk", "md"], htmlTemplateEngine: "njk", markdownTemplateEngine: "njk"
  };
}
