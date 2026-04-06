(function () {
  const header = document.querySelector(".site-header");
  const toggle = document.getElementById("menu-toggle");
  const panel = document.getElementById("menu-dropdown");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function setNavOpen(open) {
    if (!toggle || !panel) return;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    panel.classList.toggle("is-open", open);
    panel.setAttribute("aria-hidden", open ? "false" : "true");
  }

  if (toggle && panel) {
    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = toggle.getAttribute("aria-expanded") === "true";
      setNavOpen(!open);
    });

    panel.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setNavOpen(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setNavOpen(false);
    });

    document.addEventListener("click", (e) => {
      if (!panel.classList.contains("is-open")) return;
      if (header && header.contains(e.target)) return;
      setNavOpen(false);
    });
  }

  /* #top lives on a fixed header — native fragment scroll often does nothing */
  document.querySelectorAll('a[href="#top"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      setNavOpen(false);
      const instant = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      window.scrollTo({ top: 0, behavior: instant ? "auto" : "smooth" });
      if (history.replaceState) {
        history.replaceState(null, "", "#top");
      }
    });
  });

  let lastScrollY = window.scrollY;
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (!header) return;
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        header.classList.toggle("is-scrolled", y > 24);

        if (
          panel &&
          panel.classList.contains("is-open") &&
          y > lastScrollY + 6
        ) {
          setNavOpen(false);
        }
        lastScrollY = y;
        ticking = false;
      });
      ticking = true;
    }
  });

  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  const ambientAudio = document.getElementById("ambient-audio");
  if (ambientAudio) {
    ambientAudio.volume = 0.24;

    function kickAmbient() {
      if (!ambientAudio.paused) return;
      void ambientAudio.play().catch(() => {});
    }

    kickAmbient();
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", kickAmbient);
    }
    window.addEventListener("load", kickAmbient);
    ["loadedmetadata", "loadeddata", "canplay", "canplaythrough"].forEach(
      (ev) => {
        ambientAudio.addEventListener(ev, kickAmbient);
      }
    );
    window.addEventListener("pageshow", kickAmbient);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) kickAmbient();
    });
  }
})();
