// Maakt src/share.jpg (1200 x 630), het beeld bij een gedeelde link. Draai: node scripts/deelbeeld.mjs
// Apps snijden de zijkanten af (tot zo'n 105 px): tekst en lamp blijven daarom binnen x 140 tot 1080.
// Foto: AI-beeld (Higgsfield f6dcb016), links een oude gloeilamp uit, rechts een LED-filamentlamp aan.
// Beeld gewijzigd? Hoog dan ?v= op bij og:image in src/_includes/base.njk, anders tonen apps het oude beeld uit hun cache.
import { chromium } from "playwright-core";
import fs from "node:fs";

const data = (pad, type) => `data:${type};base64,${fs.readFileSync(pad).toString("base64")}`;
const logo = fs.readFileSync("src/_includes/logo.njk", "utf8").match(/<svg[\s\S]*?<\/svg>/)[0];

const html = `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: "Mona Sans"; src: url(${data("src/fonts/mona-sans-latin.woff2", "font/woff2")}); font-weight: 400 600; font-stretch: 75% 125%; }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; overflow: hidden; position: relative; background: #0f1720; color: #fff; font-family: "Mona Sans"; }
.foto { position: absolute; inset: 0; background: url(${data("scripts/deelbeeld-foto.webp", "image/webp")}) -46px -46px / 1310px auto; }
.tekst { position: absolute; inset: 72px auto 72px 146px; display: flex; flex-direction: column; justify-content: space-between; }
.logo { display: flex; align-items: center; gap: 14px; font-size: 38px; font-weight: 600; font-stretch: 108%; letter-spacing: -.02em; }
.logo svg { width: 58px; }
.brand__top { fill: #fff; } .brand__bolt { fill: #c8f04d; } .lime { color: #c8f04d; }
h1 { font-weight: 400; font-stretch: 104%; font-size: 88px; line-height: 1.02; letter-spacing: -.04em; margin-left: -5px; }
</style>
<div class="foto"></div>
<div class="tekst"><div class="logo">${logo}<span>LEDvervanger<span class="lime">.nl</span></span></div>
<h1>Welke <span class="lime">LED</span><br>past in je<br>oude lamp?</h1></div>`;

const kandidaten = [process.env.CHROME_PATH, "/opt/google/chrome/chrome", "/usr/bin/google-chrome", "/opt/pw-browsers/chromium"];
const browser = await chromium.launch({ executablePath: kandidaten.find((p) => p && fs.existsSync(p)) });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: "src/share.jpg", type: "jpeg", quality: 88 });
await browser.close();
console.log(`src/share.jpg: ${Math.round(fs.statSync("src/share.jpg").size / 1024)} kB`);
