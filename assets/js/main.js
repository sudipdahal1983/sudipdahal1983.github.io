/* =============================================================
   Sudip Dahal — Portfolio JavaScript
   Vanilla JS only, no dependencies. Organised into small modules
   so each behaviour is independently readable.
     1.  Sticky header + scroll progress
     2.  Mobile navigation toggle
     3.  Active link highlight (intersection observer)
     4.  Footer year auto-update
     5.  Contact form -> mailto upgrade
   ============================================================= */
(function () {
  "use strict";

  // ---------------------------------------------------------------
  // 1. Sticky header + scroll progress indicator
  // ---------------------------------------------------------------
  const header = document.getElementById("site-header");
  const progressBar = document.getElementById("scroll-progress-bar");

  function onScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-scrolled", y > 8);

    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (y / docHeight) * 100 : 0;
      progressBar.style.width = Math.min(100, Math.max(0, pct)) + "%";
    }
  }
  // rAF throttle
  let ticking = false;
  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          onScroll();
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );
  onScroll(); // run once on load


  // ---------------------------------------------------------------
  // 2. Mobile navigation toggle
  // ---------------------------------------------------------------
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      const open = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute(
        "aria-label",
        open ? "Close navigation menu" : "Open navigation menu"
      );
    });

    // Close the mobile menu after tapping a link
    navMenu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        if (navMenu.classList.contains("is-open")) {
          navMenu.classList.remove("is-open");
          navToggle.setAttribute("aria-expanded", "false");
          navToggle.setAttribute("aria-label", "Open navigation menu");
        }
      });
    });

    // Close on Escape
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && navMenu.classList.contains("is-open")) {
        navMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.focus();
      }
    });
  }


  // ---------------------------------------------------------------
  // 3. Active link highlight via IntersectionObserver
  // ---------------------------------------------------------------
  const sections = Array.prototype.slice.call(
    document.querySelectorAll("main section[id]")
  );
  const navLinks = navMenu
    ? Array.prototype.slice.call(navMenu.querySelectorAll('a[href^="#"]'))
    : [];

  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    const linkById = navLinks.reduce(function (acc, link) {
      const id = link.getAttribute("href").slice(1);
      acc[id] = link;
      return acc;
    }, {});

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          const id = entry.target.id;
          const link = linkById[id];
          if (!link) return;
          if (entry.isIntersecting) {
            navLinks.forEach(function (l) { l.classList.remove("is-active"); });
            link.classList.add("is-active");
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach(function (s) { observer.observe(s); });
  }


  // ---------------------------------------------------------------
  // 4. Footer year auto-update
  // ---------------------------------------------------------------
  const yearEl = document.getElementById("footer-year");
  const updatedEl = document.getElementById("footer-updated");
  const year = new Date().getFullYear();
  if (yearEl) yearEl.textContent = String(year);
  if (updatedEl) updatedEl.textContent = String(year);


  // ---------------------------------------------------------------
  // 5. Contact form -> mailto upgrade
  //    Builds a properly URL-encoded mailto: link instead of relying
  //    on the browser's default form encoding (which is unreliable).
  // ---------------------------------------------------------------
  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      const name = (form.elements.namedItem("name") || {}).value || "";
      const email = (form.elements.namedItem("email") || {}).value || "";
      const subject = (form.elements.namedItem("subject") || {}).value || "";
      const message = (form.elements.namedItem("message") || {}).value || "";

      if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
        // Let native validation handle empty fields
        return;
      }

      e.preventDefault();

      const subj = encodeURIComponent("[Portfolio] " + subject);
      const body = encodeURIComponent(
        "Name: " + name + "\n" +
        "Email: " + email + "\n\n" +
        message
      );
      window.location.href =
        "mailto:sudipdahal1983@gmail.com?subject=" + subj + "&body=" + body;
    });
  }
})();
