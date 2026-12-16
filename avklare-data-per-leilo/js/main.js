// Felles skript: budsjettslider, filterfaner og «Meld interesse»-knapper.

(function () {
  "use strict";

  var EUR_KURS = 10.6955; // Norges Bank, 8.12.2026

  function formaterKr(tall) {
    // 5500000 -> "5 500 000"
    return String(Math.round(tall)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  }

  /* ---------- Budsjettslider ---------- */

  var slider = document.getElementById("budsjett-slider");

  if (slider) {
    var boble = document.getElementById("slider-boble");
    var belop = document.getElementById("slider-belop");
    var euro = document.getElementById("slider-euro");
    var antall = document.getElementById("budsjett-antall");
    var kort = Array.prototype.slice.call(document.querySelectorAll("[data-pris]"));
    var seksjoner = Array.prototype.slice.call(document.querySelectorAll("[data-budsjettseksjon]"));
    var TOMMEL = 28; // bredden på dotten i px

    function plasserBoble(andel) {
      var bredde = slider.offsetWidth;
      var midt = TOMMEL / 2 + andel * (bredde - TOMMEL);
      var halv = boble.offsetWidth / 2;
      // Hold boblen innenfor slideren
      var venstre = Math.min(Math.max(midt, halv), bredde - halv);
      boble.style.left = venstre + "px";
    }

    function oppdater() {
      var verdi = Number(slider.value);
      var min = Number(slider.min);
      var max = Number(slider.max);
      var andel = (verdi - min) / (max - min);

      belop.textContent = formaterKr(verdi) + " kr";
      euro.textContent = "≈ " + formaterKr(Math.round(verdi / EUR_KURS / 1000) * 1000) + " EUR";
      slider.style.setProperty("--fyll", andel * 100 + "%");
      slider.setAttribute("aria-valuetext", formaterKr(verdi) + " kroner");
      plasserBoble(andel);

      var passer = 0;
      kort.forEach(function (k) {
        var ok = Number(k.getAttribute("data-pris")) <= verdi;
        k.classList.toggle("skjult", !ok);
        if (ok) passer++;
      });
      antall.textContent = passer + " av " + kort.length + " passer budsjettet";

      seksjoner.forEach(function (s) {
        var synlige = s.querySelectorAll("[data-pris]:not(.skjult)").length;
        var tom = s.querySelector(".tom-melding");
        if (tom) tom.classList.toggle("skjult", synlige > 0);
      });
    }

    slider.addEventListener("input", oppdater);
    window.addEventListener("resize", oppdater);
    oppdater();
  }

  /* ---------- Filterfaner på forsiden ---------- */

  var faner = Array.prototype.slice.call(document.querySelectorAll(".fane[data-filter]"));

  faner.forEach(function (fane) {
    fane.addEventListener("click", function () {
      var filter = fane.getAttribute("data-filter");
      faner.forEach(function (f) {
        f.setAttribute("aria-pressed", String(f === fane));
      });
      document.querySelectorAll("[data-kategori]").forEach(function (seksjon) {
        var vis = filter === "alle" || seksjon.getAttribute("data-kategori") === filter;
        seksjon.classList.toggle("skjult", !vis);
      });
    });
  });

  /* ---------- «Meld interesse» (kun demo, sender ingenting) ---------- */

  document.querySelectorAll("[data-interesse]").forEach(function (knapp) {
    var original = knapp.innerHTML;
    knapp.setAttribute("aria-pressed", "false");
    knapp.addEventListener("click", function (e) {
      e.preventDefault();
      var pa = knapp.getAttribute("aria-pressed") !== "true";
      knapp.setAttribute("aria-pressed", String(pa));
      knapp.innerHTML = pa ? "✓ Interesse meldt" : original;
    });
  });
})();
