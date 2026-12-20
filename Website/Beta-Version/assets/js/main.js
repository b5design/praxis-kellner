/* Arztpraxis Kellner – Website-Dummy v2 */
(function () {
  var root = document.documentElement;
  var defaults = { font: "instrument", accent: "yellow", corners: "soft", menu: "mega", notice: "grey", hero: "flur", form: "side", herobtn: "off", acc: "box", txt: "mix", news: "off", foot: "mid" }; /* Runde 12: neue Grundeinstellung */
  var keys = Object.keys(defaults);
  var fixed = { accent: 1, acc: 1, herobtn: 1, form: 1, foot: 1, notice: 1 }; /* Runde 11: Akzent und FAQ-Variante fest */
  function get(k) { if (fixed[k]) return defaults[k]; var v; try { v = localStorage.getItem("pk5-" + k); } catch (e) {} if (k === "font" && (v === "manrope" || v === "figtree")) v = null; if (k === "txt" && v === "grid") v = null; if (k === "foot" && v === "brown") v = null; if (k === "news" && v === "card") v = null; return v || defaults[k]; }
  function apply() {
    keys.forEach(function (k) {
      root.setAttribute("data-" + k, get(k));
      document.querySelectorAll('.dp__o[data-k="' + k + '"] button').forEach(function (b) { b.classList.toggle("is-active", b.dataset.v === get(k)); });
    });
  }
  apply();

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.addEventListener("DOMContentLoaded", function () {
    apply();
    /* Karussell Praxisräume */
    document.querySelectorAll(".carousel").forEach(function (c) {
      var tr = c.querySelector(".carousel__track"), figs = tr.querySelectorAll("figure"), cnt = c.querySelector(".carousel__count b");
      var btns = c.querySelectorAll(".carousel__btn");
      function idx() { var x = tr.scrollLeft, best = 0; figs.forEach(function (f, i) { if (Math.abs(f.offsetLeft - tr.offsetLeft - x) < Math.abs(figs[best].offsetLeft - tr.offsetLeft - x)) best = i; }); return best; }
      function upd() { var i = idx(); if (cnt) cnt.textContent = i + 1; btns[0].disabled = tr.scrollLeft <= 2; btns[1].disabled = tr.scrollLeft + tr.clientWidth >= tr.scrollWidth - 2; }
      btns.forEach(function (b) { b.onclick = function () { var i = Math.max(0, Math.min(figs.length - 1, idx() + (+b.dataset.dir))); tr.scrollTo({ left: figs[i].offsetLeft - tr.offsetLeft, behavior: reduce ? "auto" : "smooth" }); }; });
      tr.addEventListener("scroll", function () { window.requestAnimationFrame(upd); }, { passive: true });
      upd();
    });

    /* Stichwort-Zähler */
    var kw = document.getElementById("kw");
    if (kw) { var cnt = kw.parentNode.querySelector(".field__count span"); kw.addEventListener("input", function () { cnt.textContent = kw.value.length; }); }
    var body = document.body;

    /* Dummy-Panel */
    var dp = document.querySelector(".dp");
    if (dp) {
      dp.querySelector(".dp__toggle").onclick = function () { dp.classList.toggle("is-open"); };
      dp.querySelectorAll(".dp__o button").forEach(function (b) {
        b.onclick = function () { try { localStorage.setItem("pk5-" + b.parentNode.dataset.k, b.dataset.v); } catch (e) {} apply(); placeHeader(); };
      });
    }

    /* News-Karte im Startbild: schließen (für die Sitzung) */
    var nc = document.querySelector(".newscard");
    if (nc) {
      try { if (sessionStorage.getItem("pk5-news-off")) nc.classList.add("is-hidden"); } catch (e) {}
      nc.querySelector(".newscard__x").onclick = function () { nc.classList.add("is-hidden"); try { sessionStorage.setItem("pk5-news-off", "1"); } catch (e) {} };
      document.querySelectorAll('.dp__o[data-k="news"] button').forEach(function (b) { b.addEventListener("click", function () { nc.classList.remove("is-hidden"); try { sessionStorage.removeItem("pk5-news-off"); } catch (e) {} }); });
    }

    /* Hero-Einstieg */
    var heroImg = document.querySelector(".hero__img img");
    function loaded() { body.classList.add("is-loaded"); }
    if (heroImg && !heroImg.complete) { heroImg.addEventListener("load", loaded); heroImg.addEventListener("error", loaded); setTimeout(loaded, 1800); }
    else setTimeout(loaded, 60);

    /* Praxis-Hinweis */
    var notice = document.querySelector(".notice");
    if (notice) {
      try { if (sessionStorage.getItem("pk5-notice-off")) notice.classList.add("is-hidden"); } catch (e) {}
      notice.querySelector("button").onclick = function () {
        notice.classList.add("is-hidden"); try { sessionStorage.setItem("pk5-notice-off", "1"); } catch (e) {} placeHeader();
      };
    }

    /* Header: transparent auf dem Motiv, beim Scrollen weißer Streifen */
    var header = document.querySelector(".header");
    var hasHero = body.classList.contains("has-hero");
    function placeHeader() {
      if (!hasHero) return;
      var nh = notice && !notice.classList.contains("is-hidden") ? notice.offsetHeight : 0;
      if (!header.classList.contains("is-fixed")) header.style.top = nh + "px";
    }
    function onScrollHeader() {
      if (!hasHero) return;
      var y = window.scrollY;
      if (y > 140 && !header.classList.contains("is-fixed")) { header.classList.add("is-fixed", "is-solid"); header.style.top = "0px"; }
      else if (y <= 140 && header.classList.contains("is-fixed")) { header.classList.remove("is-fixed", "is-solid"); placeHeader(); }
    }
    placeHeader();

    /* Mega-Menü */
    var megas = document.querySelectorAll(".mega");
    var links = document.querySelectorAll(".nav__link[data-mega]");
    var closeT, hold = false;
    function closeMega() { megas.forEach(function (m) { m.classList.remove("is-open"); }); links.forEach(function (l) { l.classList.remove("is-open"); l.setAttribute("aria-expanded", "false"); }); header.classList.remove("is-mega"); }
    function openMega(id, link) {
      clearTimeout(closeT); closeMega();
      var m = document.getElementById(id); if (!m) return;
      m.classList.add("is-open"); link.classList.add("is-open"); link.setAttribute("aria-expanded", "true"); header.classList.add("is-mega");
      m.querySelectorAll(".mega__list a").forEach(function (a, i) { a.style.transitionDelay = (reduce ? 0 : 40 + i * 35) + "ms"; });
    }
    links.forEach(function (l) {
      l.addEventListener("mouseenter", function () { if (!hold) openMega(l.dataset.mega, l); });
      l.addEventListener("click", function (e) { e.preventDefault(); if (l.classList.contains("is-open")) closeMega(); else openMega(l.dataset.mega, l); });
    });
    document.querySelectorAll(".nav__link:not([data-mega]), .nav .btn").forEach(function (l) { l.addEventListener("mouseenter", closeMega); });
    if (header) header.addEventListener("mouseleave", function () { hold = false; closeT = setTimeout(closeMega, 180); });
    /* Klick auf einen Link im Dropdown: Menü schließen und erst nach Verlassen der Navigation wieder per Hover öffnen */
    document.querySelectorAll(".mega a").forEach(function (a) { a.addEventListener("click", function () { hold = true; closeMega(); }); });
    document.querySelectorAll(".drawer a").forEach(function (a) { a.addEventListener("click", function () { closeDrawer(); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeMega(); closeDrawer(); } });

    /* Panel rechts (Variante + Mobil) */
    var mb = document.querySelector(".menu-btn");
    function closeDrawer() { body.classList.remove("drawer-open"); mb && mb.setAttribute("aria-expanded", "false"); }
    mb && (mb.onclick = function () { body.classList.add("drawer-open"); mb.setAttribute("aria-expanded", "true"); });
    document.querySelectorAll(".drawer__close, .drawer-bg").forEach(function (x) { x.onclick = closeDrawer; });
    document.querySelectorAll(".drawer__toggle").forEach(function (t) {
      t.onclick = function () { var g = t.parentNode, open = !g.classList.contains("is-open"); document.querySelectorAll(".drawer__group.is-open").forEach(function (o) { if (o !== g) { o.classList.remove("is-open"); o.querySelector(".drawer__toggle").setAttribute("aria-expanded", "false"); } }); g.classList.toggle("is-open", open); t.setAttribute("aria-expanded", open); };
    });

    /* Akkordeon: Inhalt schiebt sich weich auf, immer nur eine Frage offen */
    document.querySelectorAll(".faq").forEach(function (list) {
      var items = Array.prototype.slice.call(list.querySelectorAll(":scope > details"));
      items.forEach(function (d) {
        var box = d.querySelector(":scope > div");
        if (!box) return;
        box.classList.add("faq__a");
        box.innerHTML = '<div class="faq__in">' + box.innerHTML + "</div>";
        d._box = box;
        d.querySelector("summary").addEventListener("click", function (ev) {
          ev.preventDefault();
          if (d.open) close(d); else { items.forEach(function (o) { if (o !== d && o.open) close(o); }); open(d); }
        });
      });
      function open(d) {
        var box = d._box;
        d.open = true; d.classList.add("is-open");
        if (reduce) return;
        box.style.height = "0px";
        requestAnimationFrame(function () { box.style.height = box.scrollHeight + "px"; });
        var done = function () { if (d.classList.contains("is-open")) box.style.height = ""; };
        box.addEventListener("transitionend", function te(e) { if (e.propertyName !== "height") return; box.removeEventListener("transitionend", te); done(); });
        setTimeout(done, 650);
      }
      function close(d) {
        var box = d._box;
        d.classList.remove("is-open");
        if (reduce) { d.open = false; return; }
        box.style.height = box.scrollHeight + "px";
        requestAnimationFrame(function () { requestAnimationFrame(function () { box.style.height = "0px"; }); });
        var done = function () { if (!d.classList.contains("is-open")) { d.open = false; box.style.height = ""; } };
        box.addEventListener("transitionend", function te(e) { if (e.propertyName !== "height") return; box.removeEventListener("transitionend", te); done(); });
        setTimeout(done, 650);
      }
    });

    /* Statement: Wörter färben sich beim Scrollen ein */
    var stmt = document.querySelector(".statement .big");
    var words = stmt ? stmt.querySelectorAll(".sw") : [];

    /* Gestapelte Leistungs-Karten */
    var cases = Array.prototype.slice.call(document.querySelectorAll(".stack .case"));
    var pars = document.querySelectorAll(".parallax");

    var ticking = false;
    function frame() {
      ticking = false;
      onScrollHeader();
      var vh = window.innerHeight;
      if (words.length) {
        var r = stmt.getBoundingClientRect();
        var p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
        var n = reduce ? words.length : Math.round(p * words.length);
        for (var i = 0; i < words.length; i++) words[i].classList.toggle("on", i < n);
      }
      if (!reduce && window.innerWidth > 860) {
        for (var c = 0; c < cases.length - 1; c++) {
          var next = cases[c + 1].getBoundingClientRect();
          var cur = cases[c].getBoundingClientRect();
          var prog = Math.min(1, Math.max(0, (cur.bottom - next.top) / cur.height));
          cases[c].style.transform = "scale(" + (1 - prog * 0.06) + ")";
          cases[c].style.filter = "brightness(" + (1 - prog * 0.12) + ")";
        }
      }
      if (!reduce) pars.forEach(function (el) {
        var rr = el.getBoundingClientRect();
        if (rr.bottom < 0 || rr.top > vh) return;
        var q = (rr.top + rr.height / 2 - vh / 2) / vh;
        el.style.setProperty("--py", (q * -60).toFixed(1) + "px");
      });
    }
    function req() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
    window.addEventListener("scroll", req, { passive: true });
    window.addEventListener("resize", function () { placeHeader(); req(); });
    frame();

    /* Einblenden */
    var els = document.querySelectorAll(".rv, .rv-img");
    if ("IntersectionObserver" in window && !reduce) {
      var io = new IntersectionObserver(function (en) {
        en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
      els.forEach(function (el) { io.observe(el); });
    } else els.forEach(function (el) { el.classList.add("in"); });

    /* Wissensmagazin-Filter */
    var chips = document.querySelectorAll(".chip");
    chips.forEach(function (ch) {
      ch.onclick = function () {
        chips.forEach(function (c) { c.classList.remove("is-active"); }); ch.classList.add("is-active");
        document.querySelectorAll(".post[data-cat]").forEach(function (p) { p.classList.toggle("is-hidden", ch.dataset.cat !== "all" && p.dataset.cat !== ch.dataset.cat); });
      };
    });
    var q = new URLSearchParams(location.search).get("thema");
    if (q) { var t = document.querySelector('.chip[data-cat="' + q + '"]'); t && t.click(); }

    /* Formular (Dummy) */
    var form = document.querySelector(".form");
    form && form.querySelectorAll("[required]").forEach(function (i) { i.addEventListener("input", function () { if (i.checkValidity() && i.value.trim()) i.closest(".field").classList.remove("is-error"); }); });
    form && form.addEventListener("submit", function (e) { e.preventDefault();
      /* Runde 32: Pflichtfelder Vorname, Nachname, E-Mail, Telefon */
      var bad = []; form.querySelectorAll("[required]").forEach(function (i) { var ok = i.value.trim() && i.checkValidity(); i.closest(".field").classList.toggle("is-error", !ok); i.setAttribute("aria-invalid", ok ? "false" : "true"); if (!ok) bad.push(i); });
      if (bad.length) { bad[0].focus({ preventScroll: true }); bad[0].scrollIntoView({ behavior: "smooth", block: "center" }); return; }
      var m = document.querySelector(".form-msg"); m.classList.add("is-visible"); m.scrollIntoView({ behavior: "smooth", block: "center" }); });
  });
})();
