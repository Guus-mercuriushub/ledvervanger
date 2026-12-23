// Eerst npm run build. node labs/zoeken/toets.mjs a|b|kw [-v]  meet hoe vaak het eerste antwoord klopt
import fs from "node:fs"; import { maakZoeker } from "../../src/js/zoeken/zoek.js";
const D = import.meta.dirname + "/", zoek = maakZoeker(JSON.parse(fs.readFileSync(D + "../../_site/zoek-index.json")));
for (const s of process.argv.slice(2).filter((a) => a !== "-v")) {
  const t = JSON.parse(fs.readFileSync(`${D}toets-${s}.json`)); let een = 0, drie = 0, sit = 0, nSit = 0; const fout = [];
  for (const v of t) {
    const r = zoek(v.q), g = r.gidsen.map((x) => x.u), buiten = v.soort === "buiten";
    const raak = (n) => (buiten ? !!r.buiten : !r.buiten || v.ok.length ? g.slice(0, n).some((u) => v.ok.includes(u)) : false);
    const a = raak(1), b = raak(3); een += a; drie += b;
    if (v.sit && v.sit !== "klein") { nSit++; if (r.situatie === v.sit) sit++; else fout.push(`  SIT ${v.q} -> ${r.situatie} (${v.sit})`); } else if (!v.sit && r.situatie && !buiten) fout.push(`  sit? ${v.q} -> ${r.situatie}`);
    if (!a) fout.push(`${b ? "3" : "X"} [${v.soort}] ${v.q} -> ${g.slice(0, 3).join(" ") || "-"}${r.buiten ? " buiten:" + r.buiten.id : ""} | goed: ${v.ok.join(" ")} | ${Object.keys(r.begrippen)}`);
    if (!buiten && r.buiten) fout.push(`  BUITEN? ${v.q} ${r.buiten.id}`);
  }
  const p = (n, d) => Math.round((n / d) * 100) + "%";
  console.log(`${s}: ${t.length} vragen, eerste antwoord goed ${p(een, t.length)}, bij de eerste drie ${p(drie, t.length)}${nSit ? `, maat en wattage goed ${sit}/${nSit}` : ""}`);
  if (process.argv.includes("-v")) console.log(fout.join("\n"));
}
