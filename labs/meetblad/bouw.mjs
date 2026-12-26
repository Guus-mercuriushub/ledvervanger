// Zet de lampvoeten als SVG in index.html. Eén eenheid in de tekening is 1 mm.
// Gebruik: node labs/meetblad/bouw.mjs
import fs from "node:fs";
const V = [
  { groep: "draad", code: "E27", maat: 27, tekst: "27 mm", volt: "230 V", href: "/e27-fitting/", br: 31, wat: "breedte van de schroefdraad" },
  { groep: "draad", code: "E14", maat: 14, tekst: "14 mm", volt: "230 V", href: "/e14-fitting/", br: 18, wat: "breedte van de schroefdraad" },
  { groep: "pin", code: "GU10", maat: 10, tekst: "10 mm", volt: "230 V", href: "/gu10-fitting/", br: 18, wat: "afstand tussen de pinnen" },
  { groep: "pin", code: "G9", maat: 9, tekst: "9 mm", volt: "230 V", href: "/g9-led/", br: 15, wat: "afstand tussen de lusjes" },
  { groep: "pin", code: "GU5.3", maat: 5.33, tekst: "5,3 mm", volt: "12 V, met trafo", href: "/gu5-3-led/", br: 12, wat: "afstand tussen de pinnen" },
  { groep: "pin", code: "G4", maat: 4, tekst: "4 mm", volt: "Meestal 12 V", href: "/g4-led/", br: 10, wat: "afstand tussen de pinnen" },
];
const n = (x) => +x.toFixed(2);
function svg(v) {
  const m = v.br / 2, l = n(m - v.maat / 2), r = n(m + v.maat / 2);
  let d = "";
  if (v.groep === "draad") {
    // windingen: de buitenrand ligt precies op de maat, de spoed is schematisch
    const top = 2, st = v.maat > 20 ? 3.6 : 2.8, k = 5, in_ = v.maat > 20 ? 1.2 : 0.9;
    let R = `M${n(l + in_)} ${top}`, L = "";
    for (let i = 0; i < k; i++) {
      const y = top + i * st;
      R += ` Q${n(l - in_)} ${n(y + st / 2)} ${n(l + in_)} ${n(y + st)}`;
      L = ` Q${n(r + in_)} ${n(y + st / 2)} ${n(r - in_)} ${n(y)}` + L;
    }
    const b = top + k * st, p = v.maat * 0.2;
    d = `<path class="metaal" d="${R} L${n(m - p)} ${n(b + 3)} H${n(m + p)} L${n(r - in_)} ${n(b)}${L} Z"/>`;
    for (let i = 1; i < k; i++) d += `<path class="groef" d="M${n(l + in_)} ${n(top + i * st)} L${n(r - in_)} ${n(top + i * st - st * 0.35)}"/>`;
  } else {
    const w = Math.min(v.br - 1, v.maat + 5.5), a = n(m - w / 2), z = n(m + w / 2);
    d = `<path class="huis" d="M${a} 2 V11 Q${a} 13 ${n(+a + 2)} 13 H${n(z - 2)} Q${z} 13 ${z} 11 V2"/>`;
    for (const x of [l, r]) {
      if (v.code === "GU10") d += `<path class="metaal" d="M${n(x - 1.4)} 13 V17 H${n(x - 2.5)} V21 H${n(x + 2.5)} V17 H${n(x + 1.4)} V13 Z"/>`;
      if (v.code === "G9") d += `<path class="lus" d="M${n(x - 1.1)} 13 V19 A1.1 1.1 0 0 0 ${n(x + 1.1)} 19 V13"/>`;
      if (v.code === "GU5.3") d += `<rect class="metaal" x="${n(x - 0.76)}" y="13" width="1.52" height="8"/>`;
      if (v.code === "G4") d += `<rect class="metaal" x="${n(x - 0.35)}" y="13" width="0.7" height="8"/>`;
    }
  }
  d += `<path class="lijn" d="M${l} 24 V38 M${r} 24 V38"/><path class="maat" d="M${l} 31 H${r}"/>`;
  return `<svg viewBox="0 0 ${v.br} 39" style="--b:${v.br}" aria-hidden="true" focusable="false">${d}</svg>`;
}
const rij = (g) => V.filter((v) => v.groep === g).map((v) => `
        <li><a href="${v.href}" data-voet="${v.code}">${svg(v)}
          <span class="voet__code">${v.code}</span>
          <span class="voet__maat"><span class="vh">${v.wat} </span>${v.tekst}</span>
          <span class="voet__volt">${v.volt}</span></a></li>`).join("");
const f = new URL("index.html", import.meta.url);
let h = fs.readFileSync(f, "utf8");
for (const g of ["draad", "pin"]) h = h.replace(new RegExp(`(<!--${g}-->)[\\s\\S]*?(\\s*<!--/${g}-->)`), (_, a, b) => a + rij(g) + b);
fs.writeFileSync(f, h);
