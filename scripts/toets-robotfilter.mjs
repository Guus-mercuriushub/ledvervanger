// Toetst de robotregex uit src/js/track.js: bekende robots tellen niet mee, gewone browsers wel.
// Gebruik: node scripts/toets-robotfilter.mjs
import fs from "node:fs";
const bron = fs.readFileSync(new URL("../src/js/track.js", import.meta.url), "utf8");
const m = /navigator\.webdriver \|\| \/(.+?)\/i\.test/.exec(bron);
if (!m) throw new Error("robotregex niet gevonden in src/js/track.js");
const robot = (ua) => new RegExp(m[1], "i").test(ua.replace(/\bcubot/gi, ""));
const nexus = "Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Mobile Safari/537.36";
const wel = [
  `${nexus} (compatible; Googlebot/2.1; +http://www.google.com/bot.html)`, `${nexus} (compatible; Google-InspectionTool/1.0)`, "Mozilla/5.0 (compatible; Google-InspectionTool/1.0)",
  `${nexus} (compatible; GoogleOther)`, "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GoogleOther) Chrome/141.0.0.0 Safari/537.36",
  `${nexus} (compatible; Google-Read-Aloud; +https://support.google.com/webmasters/answer/1061943)`, "Mozilla/5.0 (X11; Linux x86_64; Storebot-Google/1.0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36",
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36 Chrome-Lighthouse",
  "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm) Chrome/141.0.0.0 Safari/537.36", "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/141.0.0.0 Safari/537.36",
];
const niet = [
  nexus, "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Mobile Safari/537.36",
  "Mozilla/5.0 (Linux; Android 11; CUBOT KINGKONG 5 Pro) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Mobile Safari/537.36",
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1",
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) GSA/340.0.0 Mobile/15E148 Safari/604.1",
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36 Edg/141.0.0.0", "Mozilla/5.0 (X11; Linux x86_64; rv:140.0) Gecko/20100101 Firefox/140.0",
];
const fout = [...wel.filter((u) => !robot(u)).map((u) => `robot telt mee: ${u}`), ...niet.filter(robot).map((u) => `bezoeker telt niet mee: ${u}`)];
fout.forEach((f) => console.error("FOUT", f));
console.log(`robotfilter: ${wel.length + niet.length} user-agents, ${fout.length} FOUT`);
process.exit(fout.length ? 1 : 0);
