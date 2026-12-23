// Startpagina: de stappen van de TL-buis lopen mee met het scrollen. De opmaak (vastzetten, stilstaande versie bij een laag venster
// of prefers-reduced-motion) staat in home.css; hier staat alleen welke stap aan de beurt is.
const baan = document.querySelector('[data-tl]');
if (baan) {
  const pin = baan.querySelector('[data-tl-pin]'), stappen = [...baan.querySelectorAll('li')];
  let vorige = '', bezig = false;
  const zet = () => {
    bezig = false;
    if (getComputedStyle(pin).position !== 'sticky') return;
    const ruimte = baan.offsetHeight - pin.offsetHeight;
    const p = Math.max(0, Math.min(.9999, (parseFloat(getComputedStyle(pin).top) - baan.getBoundingClientRect().top) / ruimte));
    const k = Math.floor(p * stappen.length), v = Math.min(1, (p * stappen.length - k) * 1.15).toFixed(3);
    if (vorige === k + v) return;
    vorige = k + v;
    stappen.forEach((li, i) => { li.classList.toggle('is-on', i === k); li.classList.toggle('was', i < k); });
    stappen[k].style.setProperty('--v', v);
  };
  const plan = () => { if (!bezig) { bezig = true; requestAnimationFrame(zet); } };
  // alleen luisteren als de stappen in beeld zijn
  new IntersectionObserver(([e]) => { if (e.isIntersecting) { addEventListener('scroll', plan, { passive: true }); plan(); } else removeEventListener('scroll', plan); }, { rootMargin: '50% 0px' }).observe(baan);
  addEventListener('resize', plan);
  zet();
}
