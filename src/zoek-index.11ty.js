// De index van het zoekscherm: gidsen, vragen, begrippen, plekken en per situatie de LED die past.
// Wordt bij elke build uit de pagina's zelf gemaakt, dus een nieuwe gids is meteen vindbaar. Gelezen door src/js/menu.js.
import fs from "node:fs";
import { sleutel, afstand } from "./js/zoeken/zoek.js";
import { BEGRIPPEN } from "./js/zoeken/woorden.js";

const kaal = (s) => String(s || "").replace(/<[^>]+>/g, "").replace(/\{\{.*?\}\}/g, "").replace(/\s+/g, " ").trim();

export default class {
  data() { return { permalink: "/zoek-index.json", eleventyExcludeFromCollections: true }; }
  render({ collections, begrippen, menu, lampen, kaarten }) {
    const paginas = [], vragen = [];
    const gidsen = collections.all.filter((p) => p.data.layout === "article.njk").sort((a, b) => (a.inputPath < b.inputPath ? -1 : 1));
    for (const { url: u, data: d } of gidsen) {
      paginas.push({ u, t: kaal(d.h1), l: kaal(d.lead), k: d.keyword });
      for (const v of d.faq || []) if (!/\{\{|\{%/.test(v.v + v.a)) vragen.push({ u, v: kaal(v.v), a: kaal(v.a) });
    }
    const lijst = begrippen.begrippen || begrippen.lijst || Object.values(begrippen).find(Array.isArray);
    for (const b of lijst) if (!b.artikel) paginas.push({ u: b.href, s: b.slug, t: b.term, l: kaal(b.kort), k: (b.alias || []).join(" "), kb: 1 });
    for (const p of menu.plekken) paginas.push({ u: `/per-plek-in-huis/#${p.id}`, t: `Welke lamp zit er in de ${p.naam.toLowerCase()}?`, l: "", k: p.naam });

    // per situatie: oud en nieuw wattage en het eerste product op voorraad, dezelfde keuze als op de startpagina
    const situaties = {};
    for (const [soort, g] of Object.entries(lampen)) for (const o of g.opties) if (o.oudW) {
      const p = [...(kaarten.sets[kaarten.wijzer[o.id]]?.items || [])].sort((a, b) => Math.abs(a.watt - o.nieuwW) - Math.abs(b.watt - o.nieuwW))[0];
      situaties[o.id] = { soort, code: o.code, maat: o.maat, oud: o.oudW, nieuw: o.nieuwW, ca: !!o.schatting, cat: o.path, p: p && { naam: p.naam, regel: p.regel, prijs: p.prijs, foto: p.foto, url: p.path, sku: p.sku } };
    }
    // maten die bestaan maar geen LED-buis hebben (tabel op /led-tl-buis-maten/)
    situaties["t8-45"] = { soort: "tl", code: "T8", maat: "45 cm", oud: 15, nieuw: null, cat: "led-tl.html" };
    situaties["t8-90"] = { soort: "tl", code: "T8", maat: "90 cm", oud: 30, nieuw: null, cat: "led-tl.html" };

    // gewone woorden uit de gidsen die op een vakwoord lijken: die mag de zoeker nooit als tikfout zien
    const vak = new Set(Object.values(BEGRIPPEN).join(" ").split(" ").map(sleutel));
    const tekst = fs.readdirSync("src").filter((f) => f.endsWith(".njk")).map((f) => fs.readFileSync(`src/${f}`, "utf8").replace(/<[^>]+>|\{[{%].*?[%}]\}/g, " ")).join(" ").toLowerCase();
    const gewoon = [...new Set(tekst.match(/(?<![\w./-])[a-z]{4,14}(?![\w/-])/g))]
      .filter((w) => { const k = sleutel(w); return !vak.has(k) && [...vak].some((v) => v.length > 3 && afstand(k, v, 2) <= 2); }).sort();
    return JSON.stringify({ paginas, vragen, gewoon, situaties, datum: kaarten.datum });
  }
}
