// Setblok: aantal -> totaal wattage en besparing per jaar (3 uur/dag, € 0,30/kWh).
document.querySelectorAll(".setcalc").forEach((box) => {
  const oud = +box.dataset.old, nieuw = +box.dataset.new, input = box.querySelector("input"), out = box.querySelector("output");
  const nl = (n, d = 0) => n.toLocaleString("nl-NL", { minimumFractionDigits: d, maximumFractionDigits: d });
  const run = () => {
    const n = Math.max(1, Math.min(50, +input.value || 1));
    const euro = (oud - nieuw) * n * 3 * 365 / 1000 * 0.3;
    out.textContent = `${n} stuks: ${nl(oud * n)} W wordt ${nl(nieuw * n, (nieuw * n) % 1 ? 1 : 0)} W. Je bespaart ca. € ${nl(euro)} per jaar.`;
  };
  input.addEventListener("input", run); run();
});
