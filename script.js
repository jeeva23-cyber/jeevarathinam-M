/* ==========================================================================
   Portfolio Configuration
   --------------------------------------------------------------------------
   Fill in any URL below when ready. Any button whose link is empty ("")
   stays hidden automatically.
   ========================================================================== */
const PORTFOLIO_CONFIG = {
  // Place your photo at "assets/photo.jpg" and set profilePhoto to "assets/photo.jpg".
  // Leave empty ("") or if the image fails to load, the "JM" initials badge is shown.
  profilePhoto: "",

  // Personal links (leave "" to keep the button hidden)
  resumeUrl: "",
  githubUrl: "https://github.com/jeeva23-cyber",
  linkedinUrl: "",

  // Project links keyed by each project card's data-project attribute
  projects: {
    "smart-drainage-guard": {
      repoUrl: "",
      demoUrl: "",
    },
    "fear-less-travel-360": {
      repoUrl: "",
      demoUrl: "",
    },
    "resolve-x-ai": {
      repoUrl: "",
      demoUrl: "",
    },
  },
};

const THEME_STORAGE_KEY = "portfolio_theme";

document.addEventListener("DOMContentLoaded", () => {
  initFooterYear();
  initThemeToggle();
  initProfilePhoto();
  initConfiguredLinks();
  initMobileMenu();
  initActiveSectionHighlight();
  initFadeInObserver();
});

function initFooterYear() {
  const yearEl = document.getElementById("footer-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  const iconEl = document.getElementById("theme-icon");
  const labelEl = document.getElementById("theme-label");
  const root = document.documentElement;
  if (!toggleBtn || !iconEl || !labelEl) return;

  const getSystemTheme = () =>
    window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";

  const getSavedTheme = () => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved === "light" || saved === "dark" ? saved : null;
    } catch {
      return null;
    }
  };

  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    const isLight = theme === "light";
    toggleBtn.setAttribute("aria-pressed", String(isLight));
    toggleBtn.setAttribute(
      "aria-label",
      isLight ? "Switch to dark mode" : "Switch to light mode"
    );
    iconEl.textContent = isLight ? "☾" : "☀";
    labelEl.textContent = isLight ? "Dark" : "Light";
  };

  applyTheme(getSavedTheme() || getSystemTheme());

  toggleBtn.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    const next = current === "light" ? "dark" : "light";
    applyTheme(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  });

  if (window.matchMedia) {
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const onSystemChange = (event) => {
      if (!getSavedTheme()) {
        applyTheme(event.matches ? "light" : "dark");
      }
    };
    if (mq.addEventListener) {
      mq.addEventListener("change", onSystemChange);
    } else if (mq.addListener) {
      mq.addListener(onSystemChange);
    }
  }
}

function initProfilePhoto() {
  const img = document.getElementById("profile-photo");
  const initials = document.getElementById("avatar-initials");
  if (!img || !initials) return;

  const photoPath = (PORTFOLIO_CONFIG.profilePhoto || "").trim();
  if (!photoPath) {
    img.classList.add("is-hidden");
    initials.classList.remove("is-hidden");
    return;
  }

  img.addEventListener("load", () => {
    initials.classList.add("is-hidden");
    img.classList.remove("is-hidden");
  });

  img.addEventListener("error", () => {
    img.classList.add("is-hidden");
    initials.classList.remove("is-hidden");
  });

  img.src = photoPath;
}

function applyOptionalLink(elementId, url) {
  const el = document.getElementById(elementId);
  if (!el) return;
  const clean = (url || "").trim();
  if (clean) {
    el.href = clean;
    el.classList.remove("is-hidden");
  } else {
    el.removeAttribute("href");
    el.classList.add("is-hidden");
  }
}

function initConfiguredLinks() {
  applyOptionalLink("hero-resume-btn", PORTFOLIO_CONFIG.resumeUrl);
  applyOptionalLink("hero-github-btn", PORTFOLIO_CONFIG.githubUrl);
  applyOptionalLink("hero-linkedin-btn", PORTFOLIO_CONFIG.linkedinUrl);

  applyOptionalLink("contact-github-btn", PORTFOLIO_CONFIG.githubUrl);
  applyOptionalLink("contact-linkedin-btn", PORTFOLIO_CONFIG.linkedinUrl);
  applyOptionalLink("contact-resume-btn", PORTFOLIO_CONFIG.resumeUrl);

  const projectCards = document.querySelectorAll(".project-card[data-project]");
  projectCards.forEach((card) => {
    const key = card.getAttribute("data-project");
    const links = PORTFOLIO_CONFIG.projects[key] || {};
    const repoBtn = card.querySelector('[data-link="repo"]');
    const demoBtn = card.querySelector('[data-link="demo"]');

    if (repoBtn) {
      const repoUrl = (links.repoUrl || "").trim();
      if (repoUrl) {
        repoBtn.href = repoUrl;
        repoBtn.classList.remove("is-hidden");
      } else {
        repoBtn.classList.add("is-hidden");
      }
    }

    if (demoBtn) {
      const demoUrl = (links.demoUrl || "").trim();
      if (demoUrl) {
        demoBtn.href = demoUrl;
        demoBtn.classList.remove("is-hidden");
      } else {
        demoBtn.classList.add("is-hidden");
      }
    }

    const container = card.querySelector(".project-links");
    if (container) {
      const hasVisible = container.querySelector("a:not(.is-hidden)");
      container.classList.toggle("is-hidden", !hasVisible);
    }
  });
}

function initMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("nav-links");
  if (!toggle || !nav) return;

  const setOpen = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.contains("is-open");
    setOpen(!isOpen);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
}

function initActiveSectionHighlight() {
  const sections = document.querySelectorAll("main section[id]");
  const links = document.querySelectorAll(".nav-links a[href^='#']");
  if (!sections.length || !links.length) return;

  const setActive = (id) => {
    links.forEach((link) => {
      const isMatch = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("active", isMatch);
    });
  };

  if (!("IntersectionObserver" in window)) {
    setActive("hero");
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible.length > 0) {
        setActive(visible[0].target.id);
      }
    },
    { rootMargin: "-25% 0px -60% 0px", threshold: [0.1, 0.35] }
  );

  sections.forEach((section) => observer.observe(section));
}

function initFadeInObserver() {
  const items = document.querySelectorAll(".fade-in");
  if (!items.length) return;

  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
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
    { threshold: 0.12 }
  );

  items.forEach((el) => observer.observe(el));
}
