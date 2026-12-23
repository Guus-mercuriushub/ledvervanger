// Automatische fotocontrole voor de productkaarten: afmeting en of de foto op wit (of transparant) staat.
// Draaien: node scripts/fotocheck.mjs. Schrijft scripts/fotocheck.json (sku -> { foto, b, h, wit }); daarna committen.
// Meet alleen kandidaten van de kaartsets waarvan de foto nieuw of veranderd is. De build leest het bestand alleen.
import fs from "node:fs";
import { chromium } from "playwright-core";
import { catalogus } from "./glg-catalogus.mjs";
import { SETS, kies } from "./kaartregels.mjs";

const UIT = "scripts/fotocheck.json";
const oud = fs.existsSync(UIT) ? JSON.parse(fs.readFileSync(UIT, "utf8")) : {};
const { cats } = await catalogus();
const lijst = new Map();
for (const s of Object.values(SETS)) for (const p of kies(s, cats, { max: 25 })) if (p.foto) lijst.set(p.sku, p.foto);
const uit = {}, wacht = [];
for (const [sku, foto] of lijst) if (oud[sku]?.foto === foto) uit[sku] = oud[sku]; else wacht.push([sku, foto]);

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const page = await browser.newPage();
let fout = 0;
await Promise.all([1, 2, 3, 4].map(async () => {
  while (wacht.length) {
    const [sku, foto] = wacht.shift();
    try {
      const r = await fetch(foto, { signal: AbortSignal.timeout(15000) });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const data = `data:${r.headers.get("content-type")};base64,${Buffer.from(await r.arrayBuffer()).toString("base64")}`;
      const m = await page.evaluate(async (src) => {
        const im = new Image(); im.src = src; await im.decode();
        const c = document.createElement("canvas"), n = 60; c.width = c.height = n;
        const x = c.getContext("2d"); x.drawImage(im, 0, 0, n, n);
        const d = x.getImageData(0, 0, n, n).data;
        let rand = 0, wit = 0;
        for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i < 2 || j < 2 || i >= n - 2 || j >= n - 2) {
          const k = (i * n + j) * 4; rand++;
          if (d[k + 3] < 20 || (d[k] > 243 && d[k + 1] > 243 && d[k + 2] > 243)) wit++;
        }
        return { b: im.naturalWidth, h: im.naturalHeight, wit: wit / rand > 0.85 };
      }, data);
      uit[sku] = { foto, ...m };
    } catch (e) { fout++; console.warn(`${sku}: ${e.message}`); }
  }
}));
await browser.close();
fs.writeFileSync(UIT, JSON.stringify(Object.fromEntries(Object.entries(uit).sort(([a], [b]) => (a < b ? -1 : 1))), null, 1) + "\n");
console.log(`Fotocontrole: ${Object.keys(uit).length} producten, ${Object.values(uit).filter((x) => x.wit).length} op wit, ${fout} niet gelukt`);
