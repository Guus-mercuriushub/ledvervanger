export default {
  name: "Ledvervanger",
  // Het eigen domein. www is het hoofdadres; ledvervanger.nl stuurt in Vercel door naar www.
  url: "https://www.ledvervanger.nl",
  live: true,
  // Supabase: backend voor de metingen (tabel public.events). De publishable key mag in de pagina; de tabel laat alleen toevoegen toe.
  supabase: { url: "https://nsmlavwfthnaclusuqpq.supabase.co", key: "sb_publishable_wepdoFpYSEa7_XtF_b9I7A_5napMVAh" },
  owner: "Gloeilampgoedkoop",
  ownerUrl: "https://gloeilampgoedkoop.nl",
  parent: "Mercuriushub",
  city: "Nijmegen",
  updated: "2026-12-14",
  glgBlogHalogeen: "https://gloeilampgoedkoop.nl/blog/halogeen-vervangen-door-led?utm_source=ledvervanger&utm_medium=referral&utm_campaign=blog-halogeen&utm_content=uitleg",
  nav: [
    { label: "Fittingen", href: "/fittingen/" },
    { label: "Per plek in huis", href: "/per-plek-in-huis/" }
  ],
  gidsen: [
    { label: "TL-buis vervangen", href: "/tl-vervangen-door-led/", foto: "tl-led-aan", line: "T8 en T5, met of zonder starter" },
    { label: "PL-lamp vervangen", href: "/pl-lamp-vervangen-door-led/", foto: "pl-c", line: "G23, G24d en 2G11" },
    { label: "Halogeenspot vervangen", href: "/halogeen-vervangen-door-led/", foto: "spot-erin", line: "GU10 op 230 V, GU5.3 op 12 V" },
    // img: packshot van Gloeilampgoedkoop (er is nog geen eigen foto van een gloeilamp)
    { label: "Gloeilamp vervangen", href: "/gloeilamp-vervangen-door-led/", img: "https://gloeilampgoedkoop.nl/media/catalog/product/cache/74c1057f7991b4edb2bc7bdaa94de933/s/t/standaardlamp_helder_e27_ac67.jpg", line: "E27 en E14, ook filament" }
  ]
};
