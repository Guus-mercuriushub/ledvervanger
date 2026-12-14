// Vervangwijzer: oude lamp -> passende LED, ombouw ja/nee en besparing per jaar.
(async () => {
  const form = document.getElementById("wijzer");
  if (!form) return;
  const data = await fetch("/js/lampen.json").then((r) => r.json());
  const $ = (s) => form.querySelector(s);
  const panels = [...form.querySelectorAll("[data-panel]")];
  const steps = [...form.querySelectorAll("[data-step]")];
  const nl = (n, d = 0) => n.toLocaleString("nl-NL", { minimumFractionDigits: d, maximumFractionDigits: d });
  const shop = (path, id) => `https://gloeilampgoedkoop.nl/${path}?utm_source=ledvervanger&utm_medium=referral&utm_campaign=vervangwijzer&utm_content=${id}`;
  const blog = "https://gloeilampgoedkoop.nl/blog/halogeen-vervangen-door-led";
  let type, opt;

  function show(n) {
    panels.forEach((p) => (p.hidden = p.dataset.panel !== String(n)));
    steps.forEach((s) => (s.dataset.step === String(n) ? s.setAttribute("aria-current", "step") : s.removeAttribute("aria-current")));
    const target = panels[n - 1].querySelector("legend, h3");
    if (target) { target.tabIndex = -1; target.focus({ preventScroll: true }); }
    if (form.getBoundingClientRect().top < 0) form.scrollIntoView({ block: "start" });
  }

  const label = (o) => (o.oudW ? `${o.code} ${o.maat}, ${nl(o.oudW)} W` : `${o.code}`);

  form.addEventListener("change", (e) => {
    const t = e.target;
    if (t.name === "type") {
      type = t.value;
      const g = data[type];
      $("#vraag2").textContent = g.vraag;
      $("#opties").innerHTML = g.opties.map((o) => `<label class="pick"><input type="radio" name="lamp" value="${o.id}"><strong class="mono">${label(o)}</strong>${o.oudW ? "" : `<small>${o.maat}</small>`}</label>`).join("");
      $("#starterq").hidden = true;
      form.querySelectorAll('[name="starter"]').forEach((r) => (r.checked = false));
      show(2);
    }
    if (t.name === "lamp") {
      opt = data[type].opties.find((o) => o.id === t.value);
      if (type === "tl" && opt.starter && opt.nieuwW) { $("#starterq").hidden = false; return; }
      result();
    }
    if (t.name === "starter") result(t.value);
    if (t.closest("#resultaat")) savings();
  });
  form.addEventListener("input", (e) => { if (e.target.closest("#resultaat")) savings(); });
  form.addEventListener("click", (e) => {
    if (e.target.matches("[data-back]")) {
      const p = e.target.closest("[data-panel]").dataset.panel;
      show(p === "3" && type ? 2 : 1);
    }
  });

  const ICON = {
    past: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="var(--signal)"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="var(--on-signal)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    ombouw: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M12 7v6M12 16.5v.01" stroke="var(--ink)" stroke-width="2.4" stroke-linecap="round"/></svg>'
  };
  ICON.niet = ICON.ombouw;

  function verdict(starter) {
    if (opt.blog) return { state: "niet", title: "Hier hebben we een aparte uitleg voor", text: `Voor steeklampjes (G4, G9) en staaflampen (R7s) lees je de <a href="${blog}" rel="noopener">uitleg op de blog van Gloeilampgoedkoop</a>.` };
    if (!opt.nieuwW) return { state: "niet", title: "Nog geen passende LED bij Gloeilampgoedkoop", text: `Voor de ${opt.code} ${opt.maat} hebben we nu geen LED-vervanger in het assortiment. We zetten hem hier zodra die er is.` };
    if (type === "tl" && opt.code === "T5") return { state: "ombouw", title: "Past, maar je armatuur moet om", text: "T5-armaturen werken met een elektronisch voorschakelapparaat. Deze LED-buizen zijn voor een conventioneel voorschakelapparaat of netspanning (EM/Mains). Ombouwen naar netspanning is werk voor een installateur." };
    if (type === "tl" && starter === "nee") return { state: "ombouw", title: "Waarschijnlijk ombouwen", text: "Geen starter betekent meestal een elektronisch (HF) voorschakelapparaat. Deze LED-buizen werken daar niet op: de armatuur moet om naar netspanning. Laat dat een installateur doen." };
    if (type === "tl" && starter === "onbekend") return { state: "ombouw", title: "Kijk eerst naar de starter", text: "Zit er een starter in? Dan vervang je hem door een LED-starter en past de buis direct. Geen starter? Dan moet de armatuur meestal om." };
    if (type === "tl") return { state: "past", title: "Past direct", text: "Oude starter eruit, LED-starter erin, buis erin. Kijk in de productinfo of de LED-starter is meegeleverd." };
    if (opt.check) return { state: "ombouw", title: "Past waarschijnlijk, controleer je armatuur", text: "Vier pinnen betekent een elektronisch voorschakelapparaat of een losse starter. Kijk in de productinfo of deze LED op jouw armatuur werkt." };
    if (type === "pl") return { state: "past", title: "Past direct", text: "Oude lamp eruit, LED erin. Bij 2 pinnen zit de starter in de voet." };
    if (opt.trafo) return { state: "past", title: "Past, als je trafo meewerkt", text: "Een oude 12V-trafo heeft vaak een minimale belasting. Met LED kan de spot dan flikkeren. Staat er LED of 0 W minimum op de trafo, dan zit je goed. Let op: kies 12 V, niet 24 V." };
    return { state: "past", title: "Past direct", text: "Draaien en eruit, LED erin. Geen trafo nodig." };
  }

  function result(starter) {
    const v = verdict(starter);
    const ok = opt.nieuwW && !opt.blog;
    $("#resultaat").innerHTML = `
      <div class="sheet">
        <h3 class="sheet__status" data-state="${v.state}">${ICON[v.state]}${v.title}</h3>
        ${ok ? `<div class="sheet__swap"><div><span>Je oude lamp</span><b>${label(opt)}</b></div><svg class="sheet__arrow" width="28" height="16" viewBox="0 0 28 16" aria-label="wordt"><path d="M1 8h24M19 2l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><div><span>Vervangen door</span><b>${opt.nieuw}</b></div></div>` : ""}
        <dl class="sheet__rows"><div><dt>Wat je doet</dt><dd>${v.text}</dd></div></dl>
        ${ok ? `<div class="sheet__save">
          <div class="sheet__inputs">
            <label class="field">Aantal<input type="number" name="aantal" min="1" max="99" value="1" inputmode="numeric"></label>
            <label class="field">Uur per dag aan<input type="number" name="uren" min="0.5" max="24" step="0.5" value="3" inputmode="decimal"></label>
            <label class="field">Stroomprijs per kWh<input type="number" name="prijs" min="0.05" max="1" step="0.01" value="0.30" inputmode="decimal"></label>
          </div>
          <p id="bespaar"></p>
          <small>Aanname: ${nl(opt.oudW)} W oud tegen ${nl(opt.nieuwW, opt.nieuwW % 1 ? 1 : 0)} W LED${opt.schatting ? " (geschat, de LED-spots verbruiken 3 tot 7 W)" : ""}. Verlies in het voorschakelapparaat niet meegerekend, dus voorzichtig geschat. Pas de velden aan naar jouw situatie.</small>
        </div>` : ""}
        <div class="sheet__cta">
          ${opt.blog ? `<a class="btn" href="${blog}" rel="noopener">Naar de uitleg</a>` : `<a class="btn" href="${shop(opt.path, "wijzer-" + opt.id)}" rel="sponsored noopener">${ok ? "Bekijk bij Gloeilampgoedkoop" : "Bekijk het LED-assortiment"}</a>`}
          <small>Je gaat naar gloeilampgoedkoop.nl, de eigenaar van deze site.</small>
        </div>
      </div>`;
    if (ok) savings();
    show(3);
  }

  function savings() {
    const out = form.querySelector("#bespaar");
    if (!out || !opt) return;
    const n = Math.max(1, +form.aantal.value || 1), h = Math.min(24, Math.max(0, +form.uren.value || 0)), p = Math.max(0, +form.prijs.value || 0);
    const euro = ((opt.oudW - opt.nieuwW) * h * 365 / 1000) * p * n;
    out.innerHTML = `Je bespaart ca. <b>€ ${nl(euro, 2)}</b> per jaar${n > 1 ? ` met ${n} stuks` : ""}.`;
  }
})();
