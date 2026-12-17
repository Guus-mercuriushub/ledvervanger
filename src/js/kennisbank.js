// Kennisbank: zoeken en filteren op onderwerp. Zonder JavaScript staan alle begrippen gewoon op de pagina.
const form = document.querySelector("[data-kb-zoek]");
if (form) {
  const q = form.querySelector("[data-kb-q]");
  const filter = form.querySelector("[data-kb-filter]");
  const teller = form.querySelector("[data-kb-teller]");
  const leeg = document.querySelector("[data-kb-leeg]");
  const items = [...document.querySelectorAll("[data-kb-item]")];
  const cats = [...document.querySelectorAll("section[data-kb-cat]")];
  filter.hidden = false;

  const params = new URLSearchParams(location.search);
  if (params.get("q")) q.value = params.get("q");
  const start = params.get("onderwerp");
  if (start) { const r = filter.querySelector(`input[value="${CSS.escape(start)}"]`); if (r) r.checked = true; }

  let timer;
  function toon() {
    const woorden = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const cat = (filter.querySelector("input:checked") || {}).value || "";
    let n = 0;
    for (const it of items) {
      const ok = (!cat || it.dataset.kbCat === cat) && woorden.every((w) => it.dataset.kbTekst.includes(w));
      it.hidden = !ok;
      if (ok) n++;
    }
    for (const s of cats) s.hidden = !s.querySelector("[data-kb-item]:not([hidden])");
    leeg.hidden = n > 0;
    teller.textContent = `${n} ${n === 1 ? "begrip" : "begrippen"}`;
    const u = new URL(location.href);
    woorden.length ? u.searchParams.set("q", q.value.trim()) : u.searchParams.delete("q");
    cat ? u.searchParams.set("onderwerp", cat) : u.searchParams.delete("onderwerp");
    history.replaceState(null, "", u);
    clearTimeout(timer);
    if (woorden.length) timer = setTimeout(() => window.lvTrack && window.lvTrack("kennisbank_zoek", { tekens: q.value.trim().length, n, onderwerp: cat }), 1200);
  }
  q.addEventListener("input", toon);
  filter.addEventListener("change", toon);
  form.addEventListener("submit", (e) => { e.preventDefault(); toon(); });
  toon();
}
