/* ============================================================
   CASE STUDY — scroll reveals for [data-reveal] blocks.
   Same behaviour as the home page (app.js), without the rest of it.
   ============================================================ */
(function () {
  const els = Array.from(document.querySelectorAll('[data-reveal]'));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('in'));
    return;
  }
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.05 });
  els.forEach((el) => obs.observe(el));
  // Safety net, as on the home page: never leave content hidden.
  setTimeout(() => els.forEach((el) => el.classList.add('in')), 2600);
})();
