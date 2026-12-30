/* Cashless · pages services × pays : onglets des pays, convertisseur, boutons « Copier » */
(function () {
  "use strict";
  var fr = (document.documentElement.lang || "fr").slice(0, 2) === "fr";

  // onglets « Où Cashless fonctionne »
  document.querySelectorAll(".px-where").forEach(function (box) {
    var tabs = [].slice.call(box.querySelectorAll('[role="tab"]'));
    function pick(t, focus) {
      tabs.forEach(function (b) {
        var on = b === t;
        b.setAttribute("aria-selected", on);
        b.tabIndex = on ? 0 : -1;
        var p = document.getElementById(b.getAttribute("aria-controls"));
        if (p) p.hidden = !on;
      });
      if (focus) t.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { pick(t); });
      t.addEventListener("keydown", function (e) {
        var k = e.key, n = null;
        if (k === "ArrowRight") n = tabs[(i + 1) % tabs.length];
        else if (k === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (k === "Home") n = tabs[0];
        else if (k === "End") n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); pick(n, true); }
      });
    });
  });

  // convertisseur FCFA ⇄ Naïra (taux indicatif de la maquette)
  document.querySelectorAll(".px-conv").forEach(function (cv) {
    var R = 2.265, dir = 1, loc = fr ? "fr-FR" : "en-US";
    var inp = cv.querySelector("input"), out = cv.querySelector("output"), sw = cv.querySelector(".px-sw button"), rl = cv.querySelector("[data-rate]"), curs = cv.querySelectorAll(".px-cur");
    function fmt(x, d) { return x.toLocaleString(loc, { maximumFractionDigits: d }); }
    function calc() {
      var s = String(inp.value).replace(/[^\d.,]/g, "");
      var v = parseFloat(fr ? s.replace(/\./g, "").replace(",", ".") : s.replace(/,/g, "")) || 0;
      out.value = fmt(dir === 1 ? v * R : v / R, 0);
      rl.textContent = dir === 1 ? "1 FCFA ≈ " + fmt(R, 3) + " NGN" : "1 NGN ≈ " + fmt(1 / R, 3) + " FCFA";
    }
    inp.addEventListener("input", calc);
    if (sw) sw.addEventListener("click", function () {
      dir = -dir;
      var a = curs[0].innerHTML; curs[0].innerHTML = curs[1].innerHTML; curs[1].innerHTML = a;
      inp.value = out.value; calc();
    });
    calc();
  });

  // boutons « Copier » (démonstration)
  document.querySelectorAll(".px-copy button").forEach(function (b) {
    b.addEventListener("click", function () {
      var t = b.textContent; b.classList.add("ok"); b.textContent = fr ? "Copié" : "Copied";
      setTimeout(function () { b.classList.remove("ok"); b.textContent = t; }, 1400);
    });
  });
})();
