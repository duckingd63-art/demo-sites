/* Лёгкие анимации без библиотек. При prefers-reduced-motion ничего не прячем и не двигаем. */
(function (global) {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("js");
  if (reduce) document.documentElement.classList.add("rm");

  var io = null;

  function ensureIO() {
    if (reduce || !("IntersectionObserver" in window)) return null;
    if (io) return io;
    io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          show(entry.target);
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -32px 0px", threshold: 0.01 }
    );
    return io;
  }

  function show(el) {
    el.classList.add("is-in");
    if (typeof global.siteMotion.onReveal === "function") global.siteMotion.onReveal(el);
    function done(event) {
      if (event.target !== el) return;
      if (event.propertyName !== "transform" && event.animationName !== "rise") return;
      el.classList.add("is-settled");
      el.style.removeProperty("--i");
      el.removeEventListener("transitionend", done);
      el.removeEventListener("animationend", done);
    }
    el.addEventListener("transitionend", done);
    el.addEventListener("animationend", done);
  }

  function prepare(el, index) {
    if (!el || el.nodeType !== 1 || el.dataset.watched === "1" || el.hidden) return;
    el.dataset.watched = "1";
    el.classList.add("reveal");
    el.style.setProperty("--i", String(index || 0));
    var observer = ensureIO();
    if (!observer) {
      el.classList.add("is-in", "is-settled");
      if (typeof global.siteMotion.onReveal === "function") global.siteMotion.onReveal(el);
      return;
    }
    observer.observe(el);
  }

  var parallaxBound = false;

  function bindParallax() {
    if (parallaxBound || reduce) return;
    if (!window.matchMedia("(min-width: 900px) and (hover: hover)").matches) return;
    var nodes = document.querySelectorAll("[data-parallax]");
    if (!nodes.length) return;
    parallaxBound = true;
    var ticking = false;
    function update() {
      var y = window.scrollY || 0;
      nodes.forEach(function (node) {
        var factor = Number(node.dataset.parallax);
        if (!factor) factor = 0.05;
        var shift = Math.max(-32, Math.min(32, y * factor));
        node.style.translate = "0 " + shift.toFixed(1) + "px";
      });
      ticking = false;
    }
    window.addEventListener(
      "scroll",
      function () {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(update);
      },
      { passive: true }
    );
    update();
  }

  function refresh() {
    document.querySelectorAll(".section").forEach(function (section) {
      var bits = [];
      section.querySelectorAll(".section-head, .kicker, h2, .lead").forEach(function (el) {
        if (el.closest(".section-head") && !el.classList.contains("section-head")) return;
        bits.push(el);
      });
      bits.forEach(function (el, index) {
        prepare(el, index);
      });
      section.querySelectorAll(".filters, .facts, .map").forEach(function (el, index) {
        prepare(el, index + 1);
      });
    });
    [".catalog-grid", ".cards", ".service-list", ".master-scroller", ".steps", ".review-grid", ".faq"].forEach(
      function (selector) {
        document.querySelectorAll(selector).forEach(function (group) {
          Array.prototype.forEach.call(group.children, function (el, index) {
            prepare(el, index);
          });
        });
      }
    );
    bindParallax();
  }

  global.siteMotion = {
    onReveal: null,
    refresh: refresh,
  };
})(window);
