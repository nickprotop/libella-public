// System / Light / Dark for the site, remembered in this browser only (localStorage, no cookie).
// Loaded in <head> without defer, so a chosen theme applies before the page draws.
(function () {
  "use strict";
  var KEY = "tr-theme";
  var root = document.documentElement;

  function saved() {
    try { var t = localStorage.getItem(KEY); return t === "light" || t === "dark" ? t : null; } catch (e) { return null; }
  }

  function save(t) {
    try { if (t) localStorage.setItem(KEY, t); else localStorage.removeItem(KEY); } catch (e) { /* private mode: this page only */ }
  }

  // Screenshots and the browser bar follow the chosen theme, not only the device's.
  function syncMedia(t) {
    var sources = document.querySelectorAll("source[data-dark]");
    for (var i = 0; i < sources.length; i++) {
      sources[i].media = t === "dark" ? "all" : t === "light" ? "not all" : "(prefers-color-scheme: dark)";
    }
    var metas = document.querySelectorAll('meta[name="theme-color"]');
    for (var j = 0; j < metas.length; j++) {
      var m = metas[j];
      if (!m.dataset.media) m.dataset.media = m.media;
      var isDark = m.dataset.media.indexOf("dark") >= 0;
      m.media = !t ? m.dataset.media : (t === "dark") === isDark ? "all" : "not all";
    }
  }

  function apply(t) {
    if (t) root.setAttribute("data-theme", t); else root.removeAttribute("data-theme");
  }

  apply(saved());

  document.addEventListener("DOMContentLoaded", function () {
    var current = saved();
    syncMedia(current);
    var menu = document.getElementById("theme-menu");
    if (!menu) return;
    var buttons = menu.querySelectorAll("button[data-theme-choice]");
    function mark(t) {
      for (var i = 0; i < buttons.length; i++) {
        buttons[i].setAttribute("aria-pressed", String(buttons[i].getAttribute("data-theme-choice") === (t || "system")));
      }
    }
    mark(current);
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function (ev) {
        var c = ev.currentTarget.getAttribute("data-theme-choice");
        var t = c === "light" || c === "dark" ? c : null;
        save(t); apply(t); syncMedia(t); mark(t);
        menu.open = false;
        menu.querySelector("summary").focus();
      });
    }
    document.addEventListener("click", function (ev) { if (menu.open && !menu.contains(ev.target)) menu.open = false; });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary").focus(); }
    });
    menu.hidden = false;
  });
})();
