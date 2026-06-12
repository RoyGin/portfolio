/* =====================================================================
   script.js — animations au scroll (minimal)
   Révèle les éléments .reveal lorsqu'ils entrent dans le viewport.
   Respecte prefers-reduced-motion et fonctionne sans IntersectionObserver.
   ===================================================================== */
(function () {
  "use strict";

  var items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  var prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Repli : pas d'observer ou mouvement réduit → tout afficher d'emblée.
  if (prefersReduced || !("IntersectionObserver" in window)) {
    items.forEach(function (el) {
      el.classList.add("is-visible");
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        // Léger décalage pour un effet en cascade au sein d'un même groupe.
        var siblings = Array.prototype.slice.call(
          el.parentElement.querySelectorAll(":scope > .reveal")
        );
        var delay = Math.min(siblings.indexOf(el), 4) * 80;
        el.style.transitionDelay = delay + "ms";
        el.classList.add("is-visible");
        obs.unobserve(el);
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -10% 0px" }
  );

  items.forEach(function (el) {
    observer.observe(el);
  });
})();
