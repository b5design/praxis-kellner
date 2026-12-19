/* Praxis Kellner – Website-Dummy v1 */
(function () {
  var root = document.documentElement;

  /* Dummy-Optionen: Schrift, Akzentfarbe, Ecken (im Browser gespeichert) */
  var defaults = { font: "inter", accent: "yellow", corners: "soft" };
  function get(k) { try { return localStorage.getItem("pk-" + k) || defaults[k]; } catch (e) { return defaults[k]; } }
  function set(k, v) { try { localStorage.setItem("pk-" + k, v); } catch (e) {} apply(); }
  function apply() {
    ["font", "accent", "corners"].forEach(function (k) {
      root.setAttribute("data-" + k, get(k));
      document.querySelectorAll('.dp__opts[data-k="' + k + '"] button').forEach(function (b) {
        b.classList.toggle("is-active", b.dataset.v === get(k));
      });
    });
  }
  apply();

  document.addEventListener("DOMContentLoaded", function () {
    apply();

    var dp = document.querySelector(".dp");
    if (dp) {
      dp.querySelector(".dp__toggle").addEventListener("click", function () { dp.classList.toggle("is-open"); });
      dp.querySelectorAll(".dp__opts button").forEach(function (b) {
        b.addEventListener("click", function () { set(b.parentNode.dataset.k, b.dataset.v); });
      });
    }

    /* Hinweisleiste schließen */
    var notice = document.querySelector(".notice");
    if (notice) {
      try { if (sessionStorage.getItem("pk-notice") === "off") notice.classList.add("is-hidden"); } catch (e) {}
      var c = notice.querySelector(".notice__close");
      c && c.addEventListener("click", function () {
        notice.classList.add("is-hidden");
        try { sessionStorage.setItem("pk-notice", "off"); } catch (e) {}
      });
    }

    /* Mobile Navigation */
    var burger = document.querySelector(".burger");
    burger && burger.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      burger.setAttribute("aria-expanded", open);
    });
    document.querySelectorAll(".nav__item.has-dd > .nav__link").forEach(function (a) {
      a.addEventListener("click", function (e) {
        if (window.matchMedia("(max-width: 1080px)").matches) {
          e.preventDefault();
          a.parentNode.classList.toggle("is-open");
        }
      });
    });

    /* Wissen: Kategorie-Filter */
    var chips = document.querySelectorAll(".chip");
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        chips.forEach(function (c) { c.classList.remove("is-active"); });
        chip.classList.add("is-active");
        var cat = chip.dataset.cat;
        document.querySelectorAll(".post[data-cat]").forEach(function (p) {
          p.classList.toggle("is-hidden", cat !== "all" && p.dataset.cat !== cat);
        });
      });
    });
    var q = new URLSearchParams(location.search).get("kategorie");
    if (q) { var t = document.querySelector('.chip[data-cat="' + q + '"]'); t && t.click(); }

    /* Sprungmarken-Navigation hervorheben */
    var subLinks = document.querySelectorAll(".subnav a");
    if (subLinks.length && "IntersectionObserver" in window) {
      var io2 = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            subLinks.forEach(function (l) { l.classList.toggle("is-active", l.getAttribute("href") === "#" + en.target.id); });
          }
        });
      }, { rootMargin: "-40% 0px -55% 0px" });
      subLinks.forEach(function (l) { var s = document.querySelector(l.getAttribute("href")); s && io2.observe(s); });
    }

    /* Formular (Dummy – sendet nichts) */
    var form = document.querySelector(".form");
    form && form.addEventListener("submit", function (e) {
      e.preventDefault();
      document.querySelector(".form-msg").classList.add("is-visible");
      document.querySelector(".form-msg").scrollIntoView({ behavior: "smooth", block: "center" });
    });

    /* Dezentes Einblenden */
    var els = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
      }, { threshold: 0.12 });
      els.forEach(function (el) { io.observe(el); });
    } else { els.forEach(function (el) { el.classList.add("is-in"); }); }
  });
})();
