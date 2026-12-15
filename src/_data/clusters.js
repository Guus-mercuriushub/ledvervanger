// Clusters van de site: per onderwerp één hub en de artikelen eronder.
// Bron van de indeling: de keywordmap (Supabase-tabel keywords). Een artikel staat hier pas als het live is.
// article.njk toont per artikel het blok "Meer over ..." met de zusterartikelen, en de hub linkt naar alle artikelen.
export default {
  tl: {
    naam: "TL-buis",
    hub: { label: "TL-buis vervangen door LED", href: "/tl-vervangen-door-led/" },
    artikelen: [
      { label: "TL-buis vervangen", href: "/tl-buis-vervangen/", line: "Zo haal je een buis eruit en zet je een nieuwe erin", foto: "tl-eruit" },
      { label: "LED TL-buis kiezen", href: "/led-tl-buis-kiezen/", line: "Lengte, lichtkleur en lumen", foto: "tl-led-aan" },
      { label: "Maten van TL-buizen", href: "/led-tl-buis-maten/", line: "Van 45 tot 150 cm, met het wattage erbij", foto: "zolder" },
      { label: "T8 of T5?", href: "/t8-of-t5/", line: "Herken je buis aan de dikte", foto: "hobby" },
      { label: "Starter en LED-starter", href: "/led-starter/", line: "Wat hij doet en wanneer je hem wisselt", foto: "starter" },
      { label: "Voorschakelapparaat", href: "/voorschakelapparaat/", line: "Spoel of HF, en wat dat betekent voor LED", foto: "schuur" },
      { label: "Nieuw armatuur of alleen de buis?", href: "/led-tl-armatuur-of-buis/", line: "Wanneer een compleet LED-armatuur slimmer is", foto: "led-armatuur-garage" },
      { label: "TL-buis weggooien", href: "/tl-buis-weggooien/", line: "Waar je een oude buis inlevert", foto: "tl-inleveren" }
    ],
    footer: [
      { label: "TL-buis kiezen", href: "/led-tl-buis-kiezen/" },
      { label: "Maten", href: "/led-tl-buis-maten/" },
      { label: "T8 of T5", href: "/t8-of-t5/" },
      { label: "Starter", href: "/led-starter/" }
    ]
  },
  // Cluster 9 in de keywordmap; wordt direct na cluster 1 afgewerkt (besluit Guus, 15 dec 2026)
  gloeilamp: {
    naam: "gloeilamp",
    hub: { label: "Gloeilamp vervangen door LED", href: "/gloeilamp-vervangen-door-led/" },
    artikelen: [
      { label: "Gloeilamp kiezen", href: "/gloeilamp/", line: "Fitting, vorm en wattage van de gloeilamp", foto: "woonkamer" },
      { label: "LED-filamentlamp", href: "/led-filament-lamp/", line: "Lijkt op een gloeilamp, past in dezelfde fitting", foto: "gloeilamp-filament" }
    ],
    footer: []
  }
};
