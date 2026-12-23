// Leegt _site vóór elke build. Eleventy ruimt zelf niet op: een pagina die niet meer bestaat bleef staan
// en gaf dan een fout in `npm run check` (taak 113).
import fs from "node:fs";
fs.rmSync("_site", { recursive: true, force: true, maxRetries: 3 });
