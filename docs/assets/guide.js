// The guide's contents (guide.html .toc): on a wide screen it sits beside the text, and the entry for the part being
// read is marked (aria-current) and kept in view inside the list.
(function () {
  "use strict";
  var toc = document.querySelector(".toc");
  if (!toc || !("IntersectionObserver" in window)) return;
  var links = Array.prototype.slice.call(toc.querySelectorAll('a[href^="#"]'));
  var byId = {};
  var heads = [];
  links.forEach(function (a) {
    var h = document.getElementById(a.getAttribute("href").slice(1));
    if (h) { byId[h.id] = a; heads.push(h); }
  });
  if (!heads.length) return;
  var current = null;
  function mark(a) {
    if (a === current) return;
    if (current) current.removeAttribute("aria-current");
    current = a;
    if (!a) return;
    a.setAttribute("aria-current", "true");
    // Only the list scrolls (when it is the sticky sidebar), never the page.
    if (toc.scrollHeight > toc.clientHeight) {
      var top = a.offsetTop - toc.clientHeight / 3;
      toc.scrollTop = Math.max(0, top);
    }
  }
  // The part being read: the last heading above a line a quarter down the window.
  function update() {
    var line = window.innerHeight / 4, last = null;
    for (var i = 0; i < heads.length; i++) {
      if (heads[i].getBoundingClientRect().top <= line) last = heads[i]; else break;
    }
    mark(last ? byId[last.id] : null);
  }
  var ticking = false;
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(function () { ticking = false; update(); }); }
  }, { passive: true });
  window.addEventListener("resize", update);
  update();
})();
