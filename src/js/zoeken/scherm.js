// Het zoekscherm. Bouwt HTML uit het antwoord; alle tekst gaat door esc().
import { maakZoeker } from "./zoek.js"; import { kiesAntwoord, LAMPEN, PLEKKEN } from "./antwoord.js";
const attr = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
// Getal en eenheid blijven bij elkaar op een regel
const esc = (s) => attr(s).replace(/(\d) (mm|cm|W|V|K|lumen)\b/g, "$1\u00a0$2");
const nl = (n) => String(n).replace(".", ",");
const shop = (pad, c) => `https://gloeilampgoedkoop.nl/${pad}?utm_source=ledvervanger&amp;utm_medium=referral&amp;utm_campaign=zoeken&amp;utm_content=${c}`;
const titel = (g) => esc(g.kb ? (/^(lumen|watt|dimmer|kwik|kleur)/i.test(g.t) ? `Wat is ${g.t.toLowerCase()}?` : `${g.t} in de kennisbank`) : g.t.split(":")[0]);
const zin = (s) => { const m = /^.*?[.?](?= |$)/.exec(s); return m ? m[0] : s; };

export function startZoeken({ wortel, index, basis = "", beeld, meet = () => {}, bewaar = () => {} }) {
  const $ = (s) => wortel.querySelector(s), veld = $("[data-q]"), uit = $("[data-uit]"), stem = $("[data-stem]"), wis = $("[data-wis]"), leeg = uit.innerHTML;
  const zoek = maakZoeker(index), byU = new Map(index.paginas.map((p) => [p.u, p]));
  const link = (g) => `<li><a href="${basis + g.u}"><b>${titel(g)}</b>${g.l ? `<span>${esc(zin(g.l))}</span>` : ""}</a></li>`;
  const gidsen = (l, kop = "Gidsen") => { l = l.filter(Boolean).slice(0, 4); return l.length ? `<aside class="zg"><h3>${kop}</h3><ul>${l.map(link).join("")}</ul></aside>` : ""; };
  const metGids = (l, u) => [byU.get(u), ...l.filter((g) => g.u !== u)];
  const knoppen = (o) => `<div class="zo">${o.map(([t, q]) => `<button type="button" data-zoek="${attr(q)}">${esc(t)}</button>`).join("")}</div>`;
  const duo = (k, oud, nieuw, ca) => `<div class="zd${k ? "" : " zk"}">${[["oud", oud, "Oud"], ["led", nieuw, "LED"]].map(([s, w, t]) => `<div class="${s}">${k ? `<img alt="" src="${beeld(`${s}-${k}`)}">` : ""}<strong>${w ? `${ca && s === "led" ? "<i>ca. </i>" : ""}${nl(w)} W` : s === "led" ? "Geen" : "&nbsp;"}</strong><span>${t}</span></div>`).join("")}</div>`;
  const product = (p, id) => `<a class="zp" href="${shop(p.url, "product-" + id)}"><img alt="" src="${beeld("p-" + p.sku, p.foto)}"><span><b>${esc(p.naam)}</b><small>${esc(p.regel)}</small><strong>${esc(p.prijs)}</strong></span></a>`;
  const kortNaam = (k) => LAMPEN[k].naam.replace(/^(Gloeilamp|Kaarslamp|Spot|Steeklampje|Staaflamp) /, "");
  const lampRij = (l, kop) => `<div class="zl${l.length < 4 ? " zl2" : ""}"><h2>${kop}</h2><ul>${l.map((k) => { const x = LAMPEN[k]; return `<li><button type="button" data-zoek="${attr(x.naam)}"><span class="zv">${x.beeld || x.foto ? `<img alt="" src="${beeld("voet-" + k)}">` : ""}</span><b>${kortNaam(k)}</b><span>${esc(x.herken || "Lange buis met pinnen aan beide kanten")}</span></button></li>`; }).join("")}</ul></div>`;
  const ALLE = ["tl", "e27", "e14", "gu10", "gu53", "g9", "pl"];

  // Teruglezen wat we begrepen: zo ziet iemand meteen of het klopt
  function begrepen(a, r) {
    if (a.soort === "niets" || a.soort === "welke") return "";
    const l = a.keuze ? (a.keuze.length < 4 ? [a.keuze.map(kortNaam).join(" of ")] : []) : r.begrepen.filter((n) => (n !== "fitting" || r.begrepen.length < 2) && !(n === "PL-lamp" && r.begrepen.some((m) => m.startsWith("PL-") && m !== n)));
    return l.length ? `Begrepen als: ${l.join(", ")}` : "";
  }

  function teken(a, r) {
    const lampen = a.lamp && LAMPEN[a.lamp];
    switch (a.soort) {
      case "situatie": { const s = a.s, L = LAMPEN[a.lamp] || LAMPEN.tl, naam = s.soort === "tl" ? `TL-buis ${s.code}, ${s.maat}` : s.soort === "pl" ? `PL-lamp ${s.code}, ${nl(s.oud)} W` : `${L.naam}, ${nl(s.oud)} W`;
        const k = s.soort === "pl" ? (/^G24/.test(s.code) ? "pl" : null) : L.beeld;
        return `<div class="za">${duo(k, s.oud, s.nieuw, s.ca)}<div class="zt"><h2>${esc(naam)}</h2><p class="zj">${esc(a.tekst[0])}</p><p>${esc(a.tekst[1])}</p>${/^e27-(25|40)$/.test(a.id) && !r.begrippen.e27 ? `<p>Smalle schroefdraad van 14\u00a0mm? <button type="button" class="lk" data-zoek="Kaarslamp E14 ${s.oud} W">Kijk bij E14</button></p>` : ""}${s.p ? product(s.p, a.id) : ""}<div class="zx"><a class="mn__bt" href="${shop(s.cat, "situatie-" + a.id)}">${s.nieuw ? `Bekijk alle ${esc(L.cat[1].replace(/ (E27|E14|GU10|GU5\.3)$/, ""))}` : "Bekijk wat er wel is"}</a></div></div></div>${gidsen(metGids(a.gidsen, L.gids))}`; }
      case "lamp": { const l = a.l;
        return `<div class="za${l.beeld || l.foto ? "" : " zn"}">${l.beeld ? `<div class="zd"><div class="oud"><img alt="" src="${beeld("oud-" + l.beeld)}"></div><div class="led"><img alt="" src="${beeld("led-" + l.beeld)}"></div></div>` : l.foto ? `<div class="zd zf1"><div><img alt="" src="${beeld("voet-" + a.lamp)}"></div></div>` : ""}<div class="zt"><h2>${esc(l.naam)}</h2>${l.vraag ? `<p class="zj">${l.vraag}</p>${knoppen(l.opties)}` : l.herken ? `<p class="zj">${l.herken}</p>` : ""}<div class="zx"><a class="mn__bt" href="${shop(l.cat[0], "lamp-" + a.lamp)}">Bekijk ${esc(l.cat[1])}</a></div></div></div>${gidsen(metGids(a.gidsen, l.gids))}`; }
      case "keuze": return `<div class="za zn">${lampRij(a.keuze, a.keuze.length > 3 ? "Kijk naar de voet. Welke lijkt erop?" : "Welke lijkt erop?")}</div>${gidsen(a.gidsen)}`;
      case "plek": return `<div class="za zpl"><img alt="" src="${beeld("plek-" + a.plek)}"><div class="zt"><h2>${esc(a.naam)}</h2><p class="zj">Deze lampen hangen er vaak</p>${knoppen(a.lampen.map((k) => [LAMPEN[k].naam, LAMPEN[k].naam]))}<div class="zx"><a class="mn__bt" href="${basis}/per-plek-in-huis/#${a.plek}">LED voor de ${esc(a.naam.toLowerCase())}</a></div></div></div>${gidsen(a.gidsen)}`;
      case "vraag": case "gids": { const g = a.hoofd, t = a.vraag ? a.vraag.v : g.t.split(":")[0];
        return `<div class="za zn"><div class="zt zq"><h2>${esc(g.kb && !a.vraag ? titel(g).replace(/ in de kennisbank$/, "") : t)}</h2><p>${esc(a.vraag ? a.vraag.a : g.l)}</p><div class="zx"><a class="mn__bt" href="${basis + g.u}">Lees de gids</a>${lampen ? `<a class="lk" href="${shop(lampen.cat[0], "vraag-" + a.lamp)}">Bekijk ${esc(lampen.cat[1])}</a>` : ""}</div></div>${!lampen && (r.begrippen.spot || r.begrippen.halogeen) ? lampRij(["gu10", "gu53"], "Welke spot heb je?") : ""}</div>${gidsen(a.gidsen, "Ook handig")}`; }
      case "buiten": return `<div class="za zn"><div class="zt zq"><h2>${esc(a.naam)}: daar hebben we geen gids over</h2><p>${a.gidsen.length || a.lamp ? "Kies de lamp die je hebt, of bekijk de gids die er het dichtst bij komt." : "Wel over deze lampen. Kies de lamp die je hebt."}</p></div>${lampRij(ALLE, "Welke lamp heb je?")}</div>${gidsen(a.lamp ? metGids(a.gidsen, lampen.gids) : a.gidsen)}`;
      case "welke": return `<div class="za zn">${lampRij(ALLE, "Om welke lamp gaat het?")}</div>${gidsen(a.gidsen)}`;
      default: return `<div class="za zn">${lampRij(ALLE, "Dit herkennen we niet. Lijkt je lamp op een van deze?")}</div>`;
    }
  }
  let tijd, meetTijd, vorige = "", getypt = true, klaar = null;
  // een vraag is af als iemand even stopt met typen of een resultaat kiest; elke vraag telt een keer
  const rondAf = () => { clearTimeout(meetTijd); const f = klaar; klaar = null; if (f) f(); };
  function toon() {
    const q = veld.value.trim(); wis.hidden = !q; if (q === vorige) return; vorige = q;
    clearTimeout(meetTijd); klaar = null;
    if (q.length < 2) { uit.innerHTML = leeg; stem.textContent = ""; $("[data-begrepen]").textContent = ""; return; }
    const r = zoek(q), a = kiesAntwoord(r, index);
    uit.innerHTML = teken(a, r); uit.scrollTop = 0;
    $("[data-begrepen]").textContent = begrepen(a, r);
    const h = uit.querySelector("h2"), n = uit.querySelectorAll(".zg li").length; stem.textContent = `${h ? h.textContent : ""}. ${n ? `${n} gidsen.` : ""}`;
    // het event bevat nooit de zoektekst; bewaar() zet alleen getypte vragen los in een eigen tabel, zonder bezoek
    const zelf = getypt;
    klaar = () => { meet("zoek", { soort: a.soort, lamp: a.lamp || null, situatie: r.situatie, gidsen: r.gidsen.length, tekens: q.length, hersteld: r.hersteld.length > 0 }); if (zelf) bewaar(q, a.soort); };
    meetTijd = setTimeout(rondAf, 1200);
  }
  veld.addEventListener("input", () => { getypt = true; clearTimeout(tijd); tijd = setTimeout(toon, 60); });
  wis.addEventListener("click", () => { veld.value = ""; toon(); veld.focus(); });
  uit.addEventListener("click", (e) => { if (e.target.closest("a[href], [data-zoek]")) rondAf(); });
  wortel.addEventListener("click", (e) => { const b = e.target.closest("[data-zoek]"); if (!b) return; getypt = false; veld.value = b.dataset.zoek; toon(); (matchMedia("(pointer: coarse)").matches ? uit : veld).focus({ preventScroll: true }); wortel.scrollTop = 0; });
  $("form").addEventListener("submit", (e) => { e.preventDefault(); clearTimeout(tijd); toon(); rondAf(); const f = uit.querySelector("a, button"); if (f) f.focus(); });
  // pijltjes: van het veld naar de resultaten en terug
  wortel.addEventListener("keydown", (e) => { if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return; const l = [veld, ...uit.querySelectorAll("a, button")], i = l.indexOf(document.activeElement); if (i < 0) return; const n = l[i + (e.key === "ArrowDown" ? 1 : -1)]; if (n) { e.preventDefault(); n.focus(); } });
  return { open(q) { if (q !== undefined) veld.value = q; toon(); veld.focus(); veld.setSelectionRange(veld.value.length, veld.value.length); }, toon };
}
