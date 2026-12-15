import fs from "node:fs";

export default function (cfg) {
  cfg.addPassthroughCopy({
    "src/css": "css", "src/js": "js", "src/assets": "assets", "src/img": "img", "src/fonts": "fonts",
    "src/favicon.svg": "favicon.svg", "src/apple-touch-icon.png": "apple-touch-icon.png", "src/merk": "merk", "src/share.jpg": "share.jpg", "src/robots.txt": "robots.txt", "src/llms.txt": "llms.txt"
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
