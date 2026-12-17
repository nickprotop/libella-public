// A link to a closed question (support.html#delete-account) opens it and scrolls to it.
(function () {
  "use strict";
  function openFromHash() {
    var id = decodeURIComponent(window.location.hash.slice(1));
    var el = id && document.getElementById(id);
    if (el && el.tagName === "DETAILS") {
      el.open = true;
      el.scrollIntoView();
    }
  }
  window.addEventListener("hashchange", openFromHash);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", openFromHash);
  else openFromHash();
})();

// The sticky header turns to frosted glass once the page has scrolled (site.css .site-header.scrolled).
(function () {
  "use strict";
  var header = document.querySelector(".site-header");
  if (!header) return;
  var ticking = false;
  function update() {
    ticking = false;
    header.classList.toggle("scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
  }, { passive: true });
  update();
})();
