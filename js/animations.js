/**
 * ============================================================================
 * MVCR INTERACTIONS & SCROLL ANIMATIONS
 * Lightweight IntersectionObserver reveals, sticky navbar state & mobile menu.
 * ============================================================================
 */
window.MVCR = window.MVCR || {};

window.MVCR.initInteractions = function () {
  // Sticky Navbar Scroll State
  const navbar = document.getElementById("navbar");
  if (navbar) {
    const onScroll = () => {
      navbar.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Mobile Menu Toggle
  const toggleBtn = document.getElementById("nav-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  if (toggleBtn && mobileMenu) {
    toggleBtn.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      mobileMenu.setAttribute("aria-hidden", String(!isOpen));
      toggleBtn.innerHTML = isOpen ? window.MVCR.icons.close : window.MVCR.icons.menu;
      document.body.style.overflow = isOpen ? "hidden" : "";
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("is-open");
        toggleBtn.setAttribute("aria-expanded", "false");
        mobileMenu.setAttribute("aria-hidden", "true");
        toggleBtn.innerHTML = window.MVCR.icons.menu;
        document.body.style.overflow = "";
      });
    });
  }

  // Keyboard accessibility for clickable cards
  document.querySelectorAll('[role="link"][tabindex="0"]').forEach((card) => {
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        card.click();
      }
    });
  });

  // Scroll Reveal Observer
  window.MVCR.observeReveals();
};

window.MVCR.observeReveals = function () {
  const elements = document.querySelectorAll("[data-reveal]:not(.is-visible)");
  if (!elements.length) return;

  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
};
