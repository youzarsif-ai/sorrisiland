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
  var HOURS = {
    0: [630, 1440],                 // Domenica 10:30 – 24:00
    1: null,                        // Lunedì chiuso
    2: [960, 1440], 3: [960, 1440], 4: [960, 1440], 5: [960, 1440], 6: [960, 1440] // 16:00 – 24:00
  };
  var HOLIDAY_HOURS = [630, 1440];  // Festivi: come la domenica

  function romeNow() {
    var parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Rome", year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23", weekday: "short"
    }).formatToParts(new Date());
    var p = {};
    parts.forEach(function (x) { p[x.type] = x.value; });
    var wd = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[p.weekday];
    return { y: +p.year, m: +p.month, d: +p.day, wd: wd, min: (+p.hour) * 60 + (+p.minute) };
  }

  function easter(y) { // Gregorian computus → [month, day]
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4,
        f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30,
        i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7,
        m = Math.floor((a + 11 * h + 22 * l) / 451), month = Math.floor((h + l - 7 * m + 114) / 31),
        day = ((h + l - 7 * m + 114) % 31) + 1;
    return [month, day];
  }

  function isHoliday(t) {
    var fixed = ["1-1", "1-6", "4-25", "5-1", "6-2", "8-15", "11-1", "12-8", "12-25", "12-26"];
    if (fixed.indexOf(t.m + "-" + t.d) !== -1) return true;
    var e = easter(t.y);
    var mon = new Date(Date.UTC(t.y, e[0] - 1, e[1] + 1)); // Pasquetta
    return mon.getUTCMonth() + 1 === t.m && mon.getUTCDate() === t.d;
  }

  function fmt(min) {
    var h = Math.floor(min / 60) % 24, m = min % 60;
    return (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m;
  }

  var status = document.getElementById("status");
  var statusText = document.getElementById("status-text");
  try {
    var t = romeNow();
    var holiday = isHoliday(t);
    var today = holiday ? HOLIDAY_HOURS : HOURS[t.wd];

    if (today && t.min >= today[0] && t.min < today[1]) {
      status.classList.add("is-open");
      statusText.textContent = "Aperto ora · fino a mezzanotte";
    } else if (today && t.min < today[0]) {
      status.classList.add("is-closed");
      statusText.textContent = "Chiuso ora · apriamo oggi alle " + fmt(today[0]);
    } else {
      // Every open day runs until midnight, so the only remaining case is the Monday closure.
      status.classList.add("is-closed");
      statusText.textContent = "Oggi chiuso · riapriamo martedì alle 16:00";
    }

    var row = holiday
      ? document.querySelector('#hours tr[data-days="0"]')
      : document.querySelector('#hours tr[data-days*="' + t.wd + '"]');
    if (row) row.classList.add("is-today");
  } catch (err) {
    /* leave the neutral label */
  }

  /* ---------- Footer year ---------- */
  var y = document.getElementById("year");
  if (y) y.textContent = String(new Date().getFullYear());
})();
