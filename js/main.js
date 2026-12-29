/* ============================================================================
   MAIN.JS — small enhancements. The page still works without any of them.
     1. Light / dark theme toggle (remembers the choice)
     2. Measure the header so the hero can sit underneath it
     3. Condense the header on scroll
     4. Mobile menu (burger opens, close button + Esc + link click closes)
     5. Scroll-reveal animations
     6. Reservation form -> pre-filled WhatsApp message (no backend)
   ========================================================================== */
(function () {
  "use strict";

  /* ===== BRAND: the only values to change here =========================
     WHATSAPP_NUMBER — digits only, country code, no + or spaces.
                       0300 1234567  ->  923001234567
     THEME_DARK / THEME_LIGHT — any two presets from css/theme.css
     =================================================================== */
  var WHATSAPP_NUMBER = "";   // empty while this is a pitch: every contact button is a placeholder
  var RESTAURANT_NAME = "FortVista";
  var THEME_DARK  = "mughal";
  var THEME_LIGHT = "ivory";

  var STORAGE_KEY = "fv-theme";
  var root   = document.documentElement;
  var header = document.getElementById("header");
  var burger = document.getElementById("burger");
  var nav    = document.getElementById("nav");


  /* ---- 1. Theme toggle ------------------------------------------------
     The inline script in <head> has already applied the right theme so the
     page never flashes. This just handles clicks and system changes.
     ------------------------------------------------------------------- */
  var toggle = document.getElementById("themeToggle");

  function currentIsLight() {
    return root.getAttribute("data-theme") === THEME_LIGHT;
  }
  function applyTheme(light) {
    root.setAttribute("data-theme", light ? THEME_LIGHT : THEME_DARK);
    if (toggle) toggle.setAttribute("aria-pressed", String(light));
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content",
        getComputedStyle(root).getPropertyValue("--bg").trim() || "#071310");
    }
  }

  applyTheme(currentIsLight());

  if (toggle) {
    toggle.addEventListener("click", function () {
      var light = !currentIsLight();
      applyTheme(light);
      try { localStorage.setItem(STORAGE_KEY, light ? "light" : "dark"); } catch (e) {}
    });
  }

  // Follow the OS if the visitor has never chosen explicitly.
  var mq = window.matchMedia("(prefers-color-scheme: light)");
  var onSystemChange = function (e) {
    var saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (err) {}
    if (!saved) applyTheme(e.matches);
  };
  if (mq.addEventListener) mq.addEventListener("change", onSystemChange);
  else if (mq.addListener) mq.addListener(onSystemChange);


  /* ---- 2. Header height -> CSS, so the hero can tuck under it ---------- */
  function measureHeader() {
    if (!header) return;
    root.style.setProperty("--header-h", header.offsetHeight + "px");
  }
  measureHeader();
  window.addEventListener("resize", measureHeader, { passive: true });


  /* ---- 3. Condense the header once we're past the fold ---------------- */
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      if (header) header.classList.toggle("is-stuck", window.scrollY > 40);
      var wa = document.getElementById("waFloat");
      if (wa) wa.classList.toggle("is-in", window.scrollY > 500);
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();


  /* ---- 4. Mobile menu -------------------------------------------------- */
  var navClose = document.getElementById("navClose");

  function setMenu(open) {
    if (!nav || !burger) return;
    nav.classList.toggle("is-open", open);
    // Flagged on <html> so CSS can strip the stuck header's backdrop-filter,
    // which would otherwise trap the fixed overlay inside the header's box.
    root.classList.toggle("nav-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
    if (open && navClose) navClose.focus();
    else if (!open) burger.focus();
  }

  if (burger) {
    burger.addEventListener("click", function () {
      setMenu(!nav.classList.contains("is-open"));
    });
  }
  if (navClose) {
    navClose.addEventListener("click", function () { setMenu(false); });
  }
  if (nav) {
    // Any link (including the Reserve CTA) closes the menu
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav && nav.classList.contains("is-open")) setMenu(false);
  });


  /* ---- 5. Scroll reveal ------------------------------------------------ */
  var items = document.querySelectorAll(".reveal");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.08 });

    items.forEach(function (el) { io.observe(el); });
  }


  /* ---- 6. Reservation form -> WhatsApp ---------------------------------
     Lahore restaurants confirm bookings on WhatsApp, not by email. This
     turns the form into a pre-written message rather than needing a server,
     a database or a mail provider.
     -------------------------------------------------------------------- */
  var form = document.getElementById("reserveForm");
  if (form) {
    // Default the date picker to today, and stop past dates being picked.
    var dateInput = form.querySelector('input[type="date"]');
    if (dateInput) {
      var today = new Date();
      var iso = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
                  .toISOString().slice(0, 10);
      dateInput.value = iso;
      dateInput.min = iso;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var data = new FormData(form);
      var get = function (k) { return (data.get(k) || "").toString().trim(); };

      var lines = [
        "Assalam o Alaikum! I'd like to book a table at " + RESTAURANT_NAME + ".",
        "",
        "Name: "    + get("name"),
        "Mobile: "  + get("phone"),
        "Seating: " + get("seating"),
        "Guests: "  + get("guests"),
        "Date: "    + get("date"),
        "Time: "    + get("time")
      ];

      var note = get("note");
      if (note) lines.push("Note: " + note);

      var url = "https://wa.me/" + WHATSAPP_NUMBER +
                "?text=" + encodeURIComponent(lines.join("\n"));

      if (!WHATSAPP_NUMBER) return;
      window.open(url, "_blank", "noopener");
    });
  }

  /* ---- 7. Placeholder links -------------------------------------------
     While the page is a pitch, call / WhatsApp / email / Facebook links
     point at "#". Swallow the tap so it does not jump to the top.        */
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest && e.target.closest('a[href="#"]');
    if (a) e.preventDefault();
  }, true);

})();
