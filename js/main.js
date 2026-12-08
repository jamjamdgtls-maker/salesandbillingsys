(function () {
  "use strict";
  var cfg = window.SITE_CONFIG || {};
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- contact / demo link ---------- */
  var mailBtn = document.querySelector("[data-mail]");
  if (mailBtn && cfg.contactEmail) {
    mailBtn.href = "mailto:" + cfg.contactEmail + "?subject=" + encodeURIComponent(cfg.demoSubject || "Demo request");
  }
  var contact = document.querySelector("[data-contact]");
  if (contact) {
    var parts = [];
    if (cfg.contactName) parts.push(cfg.contactName);
    if (cfg.contactEmail) parts.push('<a href="mailto:' + cfg.contactEmail + '">' + cfg.contactEmail + "</a>");
    if (cfg.contactPhone) parts.push('<a href="tel:' + cfg.contactPhone.replace(/\s+/g, "") + '">' + cfg.contactPhone + "</a>");
    contact.innerHTML = parts.join("<br>");
  }

  /* ---------- mobile nav ---------- */
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  function setNav(open) {
    toggle.setAttribute("aria-expanded", String(open));
    header.classList.toggle("nav-open", open);
  }
  toggle.addEventListener("click", function () {
    setNav(toggle.getAttribute("aria-expanded") !== "true");
  });
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) setNav(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && header.classList.contains("nav-open")) { setNav(false); toggle.focus(); }
  });

  /* ---------- header shadow on scroll ---------- */
  var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- scroll spy ---------- */
  var links = Array.prototype.slice.call(nav.querySelectorAll('ul a[href^="#"]'));
  if ("IntersectionObserver" in window) {
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (a) { a.removeAttribute("aria-current"); });
          var a = byId[en.target.id];
          if (a) a.setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(byId).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) spy.observe(s);
    });
  }

  /* ---------- hero: one orchestrated reveal ---------- */
  var trail = document.querySelector(".trail");
  if (trail) {
    if (reduceMotion) trail.classList.add("is-done");
    else requestAnimationFrame(function () { trail.classList.add("is-playing"); });
  }

  /* ---------- tabs (WAI-ARIA tabs pattern) ---------- */
  var tablist = document.querySelector(".tour-tabs");
  if (tablist) {
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));
    var select = function (tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
      });
      if (focus) tab.focus();
      // keep the chosen tab visible in the horizontally scrolling row (mobile) without moving the page
      if (tablist.scrollWidth > tablist.clientWidth) {
        var l = tab.offsetLeft - tablist.offsetLeft, r = l + tab.offsetWidth;
        var target = null;
        if (l < tablist.scrollLeft) target = l - 16;
        else if (r > tablist.scrollLeft + tablist.clientWidth) target = r - tablist.clientWidth + 16;
        if (target !== null) tablist.scrollTo({ left: target, behavior: reduceMotion ? "auto" : "smooth" });
      }
    };
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(t, false); });
      t.addEventListener("keydown", function (e) {
        var n = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") n = tabs[(i + 1) % tabs.length];
        if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === "Home") n = tabs[0];
        if (e.key === "End") n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });
  }

  /* ---------- screenshot thumbnails ---------- */
  document.querySelectorAll("[data-shots]").forEach(function (box) {
    var main = box.querySelector(".shot-main img");
    var cap = box.querySelector(".shot-main figcaption");
    box.querySelectorAll(".shot-thumbs button").forEach(function (b) {
      b.addEventListener("click", function () {
        box.querySelectorAll(".shot-thumbs button").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        main.src = b.dataset.src;
        main.alt = b.dataset.alt;
        main.setAttribute("aria-label", "Enlarge: " + b.dataset.alt);
        cap.textContent = b.dataset.caption;
      });
    });
  });

  /* ---------- lightbox ---------- */
  var dlg = document.getElementById("lightbox");
  var dlgImg = dlg && dlg.querySelector("img");
  var openLightbox = function (src, alt) {
    if (!dlg || typeof dlg.showModal !== "function") { window.open(src, "_blank", "noopener"); return; }
    dlgImg.src = src;
    dlgImg.alt = alt || "";
    dlg.showModal();
  };
  document.querySelectorAll(".shot-main img").forEach(function (img) {
    img.tabIndex = 0;
    img.setAttribute("role", "button");
    img.setAttribute("aria-label", "Enlarge: " + img.alt);
    var go = function () { openLightbox(img.src, img.alt); };
    img.addEventListener("click", go);
    img.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
  });
  document.querySelectorAll("[data-zoom]").forEach(function (b) {
    b.addEventListener("click", function () { openLightbox(b.dataset.zoom, b.dataset.alt); });
  });
  if (dlg) {
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", function () { dlgImg.src = ""; });
  }
})();
