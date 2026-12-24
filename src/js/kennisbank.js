// Kennisbank: zoeken op code of woord, en het onderwerp in beeld aangeven. Zonder JavaScript staan alle begrippen gewoon op de pagina.
const form = document.querySelector("[data-kb-zoek]");
if (form) {
  const q = form.querySelector("[data-kb-q]");
  const opdruk = document.querySelector("[data-kb-opdruk]");
  const uit = document.querySelector("[data-kb-uit]");
  const lijst = uit.querySelector("[data-kb-lijst]");
  const teller = uit.querySelector("[data-kb-teller]");
  const leeg = uit.querySelector("[data-kb-leeg]");
  const plat = (s) => s.toLowerCase().replace(/[.,\-']/g, "");
  const items = [...document.querySelectorAll("[data-kb-item]")].map((el) => {
    const kort = el.querySelector("[data-kb-kort]").textContent;
    return { term: el.dataset.kbTerm, kort, href: el.querySelector(".kb__verder a")?.getAttribute("href") || "#" + el.id, namen: [el.dataset.kbTerm, ...el.dataset.kbAlias.split("|")].map(plat), tekst: plat(kort) };
  });
  // opdruk vertalen: 36W is watt, 4000K is kelvin, 827 tot 965 is een lichtkleurcode, G24d-3 is G24d
  const vertaal = (w) => (/^\d+w$/.test(w) ? "watt" : /^\d{4}k$/.test(w) ? "kelvin" : /^[789]\d{2}$/.test(w) ? "lichtkleur" : /^\d+lm$/.test(w) ? "lumen" : w.replace(/^(g24[dq])\d$/, "$1"));
  const score = (it, w) => (it.namen.includes(w) ? 0 : it.namen.some((n) => n.startsWith(w)) ? 1 : it.namen.some((n) => n.includes(w)) ? 2 : w.length > 2 && it.tekst.includes(w) ? 3 : 9);
  function zoek(tekst) {
    const woorden = plat(tekst.trim()).replace(/\b(gu|gy|g|e|t|b|r) (?=\d)/g, "$1").split(/[\s/]+/).filter(Boolean).map(vertaal);
    if (!woorden.length) return null;
    const met = items.map((it) => ({ it, s: woorden.map((w) => score(it, w)) }));
    let r = met.filter((x) => x.s.every((s) => s < 9));
    if (!r.length) r = met.filter((x) => x.s.some((s) => s < 3)); // hele opdruk, zoals 36W/840: elk deel apart
    return r.sort((a, b) => Math.min(...a.s) - Math.min(...b.s)).map((x) => x.it);
  }
  let timer;
  function toon() {
    const r = zoek(q.value);
    opdruk.hidden = !!r;
    uit.hidden = !r;
    const u = new URL(location.href);
    r ? u.searchParams.set("q", q.value.trim()) : u.searchParams.delete("q");
    history.replaceState(null, "", u);
    clearTimeout(timer);
    if (!r) return;
    teller.textContent = `${r.length} ${r.length === 1 ? "begrip" : "begrippen"}${r.length > 5 ? ", de eerste 5" : ""}`;
    leeg.hidden = r.length > 0;
    lijst.replaceChildren(...r.slice(0, 5).map((it) => {
      const li = document.createElement("li"), a = document.createElement("a"), p = document.createElement("p");
      a.href = it.href; a.textContent = it.term; p.textContent = it.kort;
      li.append(a, p);
      return li;
    }));
    timer = setTimeout(() => window.lvTrack && window.lvTrack("kennisbank_zoek", { tekens: q.value.trim().length, n: r.length, onderwerp: "" }), 1200);
  }
  q.addEventListener("input", toon);
  form.addEventListener("submit", (e) => { e.preventDefault(); toon(); lijst.querySelector("a")?.focus(); });

  const params = new URLSearchParams(location.search);
  if (params.get("q")) { q.value = params.get("q"); toon(); }
  const start = params.get("onderwerp");
  if (start) document.getElementById(start)?.scrollIntoView();
}

const nav = document.querySelector("[data-kb-nav]");
if (nav) {
  const links = new Map([...nav.querySelectorAll("a")].map((a) => [a.hash.slice(1), a]));
  const rij = nav.querySelector("ul");
  const kijk = new IntersectionObserver((es) => {
    for (const e of es) {
      const a = links.get(e.target.getAttribute("aria-labelledby"));
      if (!a) continue;
      if (e.isIntersecting) { a.setAttribute("aria-current", "true"); rij.scrollTo({ left: a.offsetLeft - rij.offsetLeft - 24 }); } else a.removeAttribute("aria-current");
    }
  }, { rootMargin: "-30% 0px -70% 0px" });
  document.querySelectorAll("[data-kb-cat]").forEach((s) => kijk.observe(s));
}

// Meten of "Zo lees je de opdruk" gebruikt wordt: welke lamp er gekozen is (een keer per lamp) en op welke uitleg er geklikt is
const opdrukBlok = document.querySelector("[data-kb-opdruk]");
if (opdrukBlok) {
  const gemeld = new Set();
  opdrukBlok.addEventListener("change", (e) => {
    if (e.target.name !== "opdruk" || gemeld.has(e.target.value)) return;
    gemeld.add(e.target.value);
    window.lvTrack?.("kennisbank_opdruk", { actie: "kies", lamp: e.target.value });
  });
  opdrukBlok.addEventListener("click", (e) => {
    const a = e.target.closest("dl a");
    if (a) window.lvTrack?.("kennisbank_opdruk", { actie: "klik", lamp: a.closest("dl").dataset.k, naar: a.getAttribute("href") }, true);
  });
}
