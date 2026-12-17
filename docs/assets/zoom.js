// Screenshots open larger on tap or Enter, in a dialog that Esc, the close button or a tap outside closes.
// Without JavaScript (or <dialog>) they simply stay as they are.
(function () {
  "use strict";
  if (typeof HTMLDialogElement !== "function") return;
  var imgs = document.querySelectorAll(".phone img, .browser img");
  if (!imgs.length) return;

  var dialog = document.createElement("dialog");
  dialog.className = "zoom";
  var close = document.createElement("button");
  close.type = "button";
  close.className = "close";
  close.setAttribute("aria-label", "Close");
  close.textContent = "×";
  var big = document.createElement("img");
  big.alt = "";
  dialog.appendChild(close);
  dialog.appendChild(big);
  document.body.appendChild(dialog);

  var opener = null;
  function open(img) {
    opener = img;
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    dialog.classList.toggle("wide", !!img.closest(".browser"));
    dialog.showModal();
    close.focus();
  }
  close.addEventListener("click", function () { dialog.close(); });
  // A click on the backdrop lands on the dialog itself, not on its picture.
  dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener("close", function () { big.removeAttribute("src"); if (opener) opener.focus(); });

  Array.prototype.forEach.call(imgs, function (img) {
    img.classList.add("zoomable");
    img.tabIndex = 0;
    img.setAttribute("role", "button");
    img.setAttribute("aria-label", "Show larger: " + img.alt);
    img.addEventListener("click", function () { open(img); });
    img.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(img); }
    });
  });
})();
