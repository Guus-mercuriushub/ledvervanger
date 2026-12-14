export default function (cfg) {
  cfg.addPassthroughCopy({ "src/css": "css", "src/js": "js", "src/assets": "assets", "src/favicon.svg": "favicon.svg", "src/robots.txt": "robots.txt" });
  const f = "node_modules/@fontsource";
  for (const w of [400, 500, 700]) cfg.addPassthroughCopy({ [`${f}/archivo/files/archivo-latin-${w}-normal.woff2`]: `fonts/archivo-${w}.woff2` });
  for (const w of [400, 500]) cfg.addPassthroughCopy({ [`${f}/ibm-plex-mono/files/ibm-plex-mono-latin-${w}-normal.woff2`]: `fonts/plex-mono-${w}.woff2` });
  // Shoplink naar Gloeilampgoedkoop met UTM per pagina en blok
  cfg.addFilter("shop", (path, campaign, content) =>
    `https://gloeilampgoedkoop.nl/${path}?utm_source=ledvervanger&utm_medium=referral&utm_campaign=${campaign}&utm_content=${content}`);
  return { dir: { input: "src", output: "_site", includes: "_includes", data: "_data" }, templateFormats: ["njk", "md"], htmlTemplateEngine: "njk", markdownTemplateEngine: "njk" };
}
