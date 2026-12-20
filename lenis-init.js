(function () {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }
  if (typeof Lenis === "undefined") return;
  window.lenis = new Lenis({
    autoRaf: true,
    anchors: false,
    lerp: 0.16,
    wheelMultiplier: 1.0,
    smoothWheel: true,
    syncTouch: false,
  });
})();