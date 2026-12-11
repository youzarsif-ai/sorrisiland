/* SorrisiLand · small enhancements (no dependencies) */
(function () {
  "use strict";

  /* ---------- Mobile menu ---------- */
  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");
  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Chiudi il menu" : "Apri il menu");
  }
  burger.addEventListener("click", function () {
    setMenu(!nav.classList.contains("is-open"));
  });
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });

  /* ---------- Header shadow on scroll ---------- */
  var topbar = document.querySelector(".topbar");
  function onScroll() { topbar.classList.toggle("is-scrolled", window.scrollY > 10); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Reveal on scroll ---------- */
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- Open / closed now (Europe/Rome) ---------- */
  // Opening hours in minutes from midnight. 0 = Sunday … 6 = Saturday.
  // A closing time above 1440 means the venue closes after midnight, on the next calendar day.
  var HOURS = {
    0: [660, 1470],   // Domenica          11:00 – 00:30
    1: null,          // Lunedì            chiuso
    2: [1020, 1410],  // Martedì           17:00 – 23:30
    3: [960, 1410],   // Mercoledì         16:00 – 23:30
    4: [960, 1410],   // Giovedì           16:00 – 23:30
    5: [960, 1500],   // Venerdì           16:00 – 01:00
    6: [960, 1500]    // Sabato            16:00 – 01:00
  };
  var DAY_NAMES = ["domenica", "lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato"];

  function romeNow() {
    var parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Rome", hour: "2-digit", minute: "2-digit", hourCycle: "h23", weekday: "short"
    }).formatToParts(new Date());
    var p = {};
    parts.forEach(function (x) { p[x.type] = x.value; });
    var wd = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[p.weekday];
    return { wd: wd, min: (+p.hour) * 60 + (+p.minute) };
  }

  function fmt(min) {
    var h = Math.floor(min / 60) % 24, m = min % 60;
    return (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m;
  }

  // Returns { open, businessDay, closes } or { open: false, nextDay, opens, inDays }.
  function openState(t) {
    var yesterday = (t.wd + 6) % 7;
    var y = HOURS[yesterday];
    if (y && y[1] > 1440 && t.min < y[1] - 1440) {
      return { open: true, businessDay: yesterday, closes: y[1] };
    }
    var today = HOURS[t.wd];
    if (today && t.min >= today[0] && t.min < today[1]) {
      return { open: true, businessDay: t.wd, closes: today[1] };
    }
    for (var i = 0; i < 7; i++) {
      var d = (t.wd + i) % 7, h = HOURS[d];
      if (h && (i > 0 || t.min < h[0])) return { open: false, nextDay: d, opens: h[0], inDays: i };
    }
    return { open: false };
  }

  var status = document.getElementById("status");
  var statusText = document.getElementById("status-text");
  try {
    var t = romeNow();
    var st = openState(t);

    if (st.open) {
      status.classList.add("is-open");
      statusText.textContent = "Aperto ora · fino alle " + fmt(st.closes);
    } else if (st.nextDay !== undefined) {
      status.classList.add("is-closed");
      var when = st.inDays === 0 ? "oggi" : st.inDays === 1 ? "domani" : DAY_NAMES[st.nextDay];
      statusText.textContent = "Chiuso ora · apriamo " + when + " alle " + fmt(st.opens);
    }

    var day = st.open ? st.businessDay : t.wd;
    var row = document.querySelector('#hours tr[data-days*="' + day + '"]');
    if (row) row.classList.add("is-today");
  } catch (err) {
    /* leave the neutral label */
  }

  /* ---------- Footer year ---------- */
  var y = document.getElementById("year");
  if (y) y.textContent = String(new Date().getFullYear());
})();
