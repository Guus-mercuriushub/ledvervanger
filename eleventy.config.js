import fs from "node:fs";

// Breedte en hoogte uit de kop van een webp-bestand (VP8, VP8L of VP8X), zodat de browser ruimte vrijhoudt voor de foto
const maten = new Map();
function webpMaat(bestand) {
  if (!maten.has(bestand)) {
    let m = null;
    if (fs.existsSync(bestand)) {
      const b = fs.readFileSync(bestand), soort = b.toString("latin1", 12, 16);
      if (soort === "VP8 ") m = { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff };
      else if (soort === "VP8L") { const n = b.readUInt32LE(21); m = { w: (n & 0x3fff) + 1, h: ((n >>> 14) & 0x3fff) + 1 }; }
      else if (soort === "VP8X") m = { w: b.readUIntLE(24, 3) + 1, h: b.readUIntLE(27, 3) + 1 };
    }
    maten.set(bestand, m);
  }
  return maten.get(bestand);
}

export default function (cfg) {
  cfg.addPassthroughCopy({
    "src/css": "css", "src/js": "js", "src/assets": "assets", "src/img": "img", "src/fonts": "fonts",
    "src/favicon.svg": "favicon.svg", "src/favicon.ico": "favicon.ico", "src/favicon-96x96.png": "favicon-96x96.png", "src/apple-touch-icon.png": "apple-touch-icon.png", "src/merk": "merk", "src/share.jpg": "share.jpg", "src/robots.txt": "robots.txt", "src/d427b7f62576475e87e0337c3cdbfb69.txt": "d427b7f62576475e87e0337c3cdbfb69.txt"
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
  // Hoofdstukken: knipt de inhoud bij elke H2 in hoofdstukken (kop, rest), met open wrappers
  // (bijvoorbeeld div.prose) netjes gesloten en heropend. Een <figure class="kap-foto"> in een hoofdstuk komt naast de tekst;
  // de kolomkaart toont het product van het hoofdstuk (data-set uit de kaart-macro, anders dat van het vorige hoofdstuk,
  // anders het eerste van de pagina).
  cfg.addFilter("hoofdstukken", (html, kaarten, kaartset, slug) => {
    const VOID = new Set(["img", "br", "hr", "input", "meta", "link", "source", "wbr", "col", "area", "base", "embed", "track"]);
    const re = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][a-zA-Z0-9]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>/g;
    const stack = [];
    const segs = []; // { open, body, close, h2: id|null }
    let open = "", body = "", last = 0, inH2 = false, h2id = null, h2start = 0;
    const sluit = () => stack.slice().reverse().map((t) => `</${t.name}>`).join("");
    const heropen = () => stack.map((t) => t.raw).join("");
    const push = (kind) => { segs.push({ open, body, close: sluit(), kind, id: h2id }); };
    let m;
    while ((m = re.exec(html))) {
      if (!m[2]) continue;
      const [raw, slash, naam0, attrs] = m, naam = naam0.toLowerCase();
      if (!slash && naam === "h2") {
        body += html.slice(last, m.index); last = m.index;
        push(segs.some((x) => x.kind === "kop") || segs.length ? "rest" : "pre");
        // kop-segment begint hier
        open = heropen(); body = ""; inH2 = true;
        const idm = /\sid="([^"]+)"/.exec(attrs); h2id = idm ? idm[1] : null;
        continue;
      }
      if (slash && naam === "h2" && inH2) {
        body += html.slice(last, m.index + raw.length); last = m.index + raw.length;
        segs.push({ open, body, close: sluit(), kind: "kop", id: h2id });
        open = heropen(); body = ""; inH2 = false;
        continue;
      }
      if (slash) { const i = stack.map((t) => t.name).lastIndexOf(naam); if (i >= 0) stack.length = i; }
      else if (!VOID.has(naam) && !/\/\s*$/.test(attrs)) stack.push({ name: naam, raw });
    }
    body += html.slice(last);
    segs.push({ open, body, close: sluit(), kind: segs.length ? "rest" : "pre", id: h2id });
    const leeg = (b) => !b.replace(/\s+/g, "");
    const stuk = (x) => (leeg(x.body) ? "" : x.open + x.body + x.close);
    const pre = segs.filter((x) => x.kind === "pre").map(stuk).join("");
    const kapitels = [];
    for (const x of segs) {
      if (x.kind === "kop") kapitels.push({ id: x.id, tekst: kaal(x.body), kop: stuk(x), rest: "" });
      else if (x.kind === "rest" && kapitels.length) kapitels[kapitels.length - 1].rest += stuk(x);
    }
    // kaartset uit de front matter gaat voor: die kaart plaatst het sjabloon zelf onder het eerste hoofdstuk
    if (kaartset && !kaarten.sets[kaartset]) throw new Error(`kaartset "${kaartset}" bestaat niet in scripts/kaartregels.mjs`);
    const eerste = kaartset || (/data-set="([^"]+)"/.exec(html) || [])[1];
    let vorige = eerste, camp = (/data-campagne="([^"]+)"/.exec(html) || [])[1] || slug;
    for (const k of kapitels) {
      const alles = k.kop + k.rest;
      const f = /<figure class="kap-foto"[\s\S]*?<\/figure>/.exec(alles);
      if (f) { k.foto = f[0]; k.kop = k.kop.replace(f[0], ""); k.rest = k.rest.replace(f[0], ""); }
      const sm = /data-set="([^"]+)"/.exec(alles);
      k.set = sm ? sm[1] : vorige; vorige = k.set;
      const s = k.set && kaarten && kaarten.sets && kaarten.sets[k.set];
      if (s) k.product = { ...(s.items[0] || {}), cat: s.cat, meer: s.meer, campagne: camp || "gids" };
    }
    // Eén productblok per situatie voor de kolomkaart; de kaart wisselt ertussen (src/js/kolomkaart.js)
    const producten = [];
    for (const k of kapitels) if (k.product && !producten.some((p) => p.set === k.set)) producten.push({ ...k.product, set: k.set, kapId: k.id });
    // De knop in de kop springt naar de eerste productkaart in de tekst
    let heeftKaart = Boolean(kaartset && kaarten.sets[kaartset].items.length);
    if (!heeftKaart) for (const k of kapitels) {
      if (!/<article class="pkaart/.test(k.rest) || !/<div class="producten/.test(k.rest)) continue;
      k.rest = k.rest.replace('<div class="producten', '<div id="passende-led" class="producten');
      heeftKaart = true; break;
    }
    return { pre, kapitels, producten, heeftKaart, laatsteSet: kapitels.length ? kapitels[kapitels.length - 1].set : "" };
  });
  // "60 cm" en "€ 4,25" blijven bij elkaar; alleen in tekst, niet in attributen
  cfg.addFilter("eenheden", (html) => String(html).replace(/(?:^|>)[^<]+/g, (t) => t.replace(/(\d) (?=(?:cm|mm|W|V|K|kWh|lumen|uur)\b)/g, "$1\u00a0").replace(/€ (?=\d)/g, "€\u00a0")));
  // Een lang woord in de H1 (voorschakelapparaat) past op een telefoon alleen in een kleinere letter
  cfg.addFilter("langWoord", (t) => String(t).split(/[\s-]+/).some((w) => w.length > 16));
  // "TL-buis" en "LED-spot" breken in de H1 niet af op het streepje
  cfg.addFilter("koppel", (t) => String(t).replace(/[^\s<>]+-[^\s<>]+/g, (w) => (w.length > 14 ? w : `<span class="nb">${w}</span>`)));
  // Besparing op nacht: productkaarten in hetzelfde hoofdstuk blijven buiten het donkere vlak
  cfg.addFilter("knipProducten", (html) => { const i = String(html).search(/<div [^>]*class="producten/); return i < 0 ? { voor: html, na: "" } : { voor: html.slice(0, i), na: html.slice(i) }; });
  // "Lees ook": wat al in het clusterblok staat valt weg
  cfg.addFilter("clusterUrls", (c) => (c ? [c.hub.href, ...c.artikelen.map((a) => a.href)] : []));
  cfg.addFilter("zonderUrls", (lijst, urls, zelf) => (lijst || []).filter((r) => r.href !== zelf && !urls.includes(r.href)));
  // "G13, T8, T5 en 4 andere"
  cfg.addFilter("opsomming", (lijst, sleutel, n = 3) => { const t = lijst.map((x) => x[sleutel]), r = t.length - n; return r > 0 ? `${t.slice(0, n).join(", ")} en ${r} ${r === 1 ? "ander" : "andere"}` : t.join(", "); });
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
    const maat = opts.w ? opts : webpMaat(`src/img/${name}-1600.webp`);
    const attrs = [
      `src="/img/${name}-1600.webp"`, `srcset="${srcset}"`, `sizes="${sizes}"`, `alt="${alt}"`,
      opts.cls ? `class="${opts.cls}"` : "", opts.eager ? `fetchpriority="high"` : `loading="lazy" decoding="async"`,
      maat ? `width="${maat.w}" height="${maat.h}"` : "", opts.style ? `style="${opts.style}"` : "",
      opts.extra || ""
    ].filter(Boolean).join(" ");
    return `<img ${attrs}>`;
  });

  // Deelbeeld (og:image): de eigen foto van de gids. Uitsnede 1200 x 630 in img/deel, anders de foto zelf, anders share.jpg
  cfg.addFilter("deelbeeld", (foto) => {
    if (foto && fs.existsSync(`src/img/deel/${foto}.jpg`)) return { src: `/img/deel/${foto}.jpg`, w: 1200, h: 630 };
    if (foto && fs.existsSync(`src/img/${foto}-1600.webp`)) return { src: `/img/${foto}-1600.webp` };
    return { src: "/share.jpg?v=2", w: 1200, h: 630, standaard: true };
  });

  // JSON-LD voor zoekmachines en AI-antwoorden: organisatie, website, en per pagina artikel, stappen, FAQ en kruimelpad
  cfg.addShortcode("jsonld", (url, title, description, faq, steps, crumbs, ogType, howtoName, updated, published, heroFoto) => {
    const base = "https://www.ledvervanger.nl";
    const org = {
      "@type": "Organization", "@id": `${base}/#organisatie`, name: "Ledvervanger", url: `${base}/`, logo: `${base}/favicon.svg`,
      description: "Uitleg over het vervangen van gloeilampen, halogeen-, TL- en PL-lampen door LED. Een initiatief van Gloeilampgoedkoop.",
      parentOrganization: { "@type": "Organization", name: "Gloeilampgoedkoop", url: "https://gloeilampgoedkoop.nl",
        parentOrganization: { "@type": "Organization", name: "Mercuriushub", address: { "@type": "PostalAddress", addressLocality: "Nijmegen", addressCountry: "NL" } } }
    };
    const graph = [org, { "@type": "WebSite", "@id": `${base}/#website`, name: "Ledvervanger", url: `${base}/`, inLanguage: "nl-NL", publisher: { "@id": `${base}/#organisatie` } }];
    // Voorkeursbeeld voor het vierkante plaatje in Google (zonder tekst); share.jpg blijft voor gedeelde links
    if (url === "/") graph.push({
      "@type": "WebPage", "@id": `${base}/#webpagina`, url: `${base}/`, name: title, description, inLanguage: "nl-NL", isPartOf: { "@id": `${base}/#website` },
      primaryImageOfPage: { "@type": "ImageObject", url: `${base}/img/zoek/led-lamp-e27.jpg`, contentUrl: `${base}/img/zoek/led-lamp-e27.jpg`, width: 1200, height: 1200, caption: "Brandende LED-lamp met E27-fitting" }
    });
    if (ogType === "article") graph.push({
      "@type": "Article", headline: title.replace(/ \| Ledvervanger$/, ""), description, inLanguage: "nl-NL",
      url: base + url, mainEntityOfPage: base + url, image: heroFoto && fs.existsSync(`src/img/${heroFoto}-1600.webp`) ? `${base}/img/${heroFoto}-1600.webp` : `${base}/share.jpg`,
      // publicatiedatum uit de front matter (published); zonder veld liever geen datum dan een onjuiste
      ...(published ? { datePublished: published } : {}), dateModified: updated,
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
    templateFormats: ["njk", "md", "11ty.js"], htmlTemplateEngine: "njk", markdownTemplateEngine: "njk"
  };
}
