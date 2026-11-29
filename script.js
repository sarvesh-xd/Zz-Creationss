const projects = {
  roblox: {
    title: "Roblox LIVE — Friend vs. Monster",
    category: "Roblox · Gaming thumbnail",
    description: "A Roblox LIVE thumbnail built around expressive characters, a spooky creature reveal, and a bold live badge.",
    services: "YouTube thumbnail design"
  },
  battle: {
    title: "Minecraft — Arena Battle",
    category: "Minecraft · Gaming thumbnail",
    description: "A Minecraft battle thumbnail featuring a central hero, bright armor, and an action-packed arena scene.",
    services: "YouTube thumbnail design"
  },
  wanted: {
    title: "Minecraft — $1,000,000 Wanted",
    category: "Minecraft · Gaming thumbnail",
    description: "A Minecraft wanted-challenge thumbnail pairing a western-style reward poster with a high-value hook.",
    services: "YouTube thumbnail design"
  }
};

const themeToggle = document.querySelector(".theme-toggle");
const menuToggle = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector(".mobile-nav");
const dialog = document.querySelector(".project-dialog");
const closeDialog = document.querySelector(".dialog-close");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

themeToggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark-theme");
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
  document.querySelector('meta[name="theme-color"]').content = isDark ? "#20201d" : "#f5f3ed";
});

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
  mobileNav.hidden = isOpen;
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  });
});

const navAnimationTargets = {
  "#work": ".section-heading",
  "#about": ".about-content",
  "#contact": ".contact-section h2"
};
document.querySelectorAll(".desktop-nav a, .mobile-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    const selector = navAnimationTargets[link.hash];
    const target = selector ? document.querySelector(selector) : null;
    if (!target || reducedMotion) return;
    target.classList.remove("nav-arrive");
    void target.offsetWidth;
    target.classList.add("nav-arrive");
    const onAnimationEnd = (event) => {
      if (event.target !== target) return;
      target.classList.remove("nav-arrive");
      target.removeEventListener("animationend", onAnimationEnd);
    };
    target.addEventListener("animationend", onAnimationEnd);
  });
});

document.querySelectorAll(".filter-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const filter = chip.dataset.filter;
    document.querySelectorAll(".filter-chip").forEach((item) => {
      const active = item === chip;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    let visibleIndex = 0;
    document.querySelectorAll(".project-card").forEach((card) => {
      const isVisible = filter === "all" || card.dataset.category.split(" ").includes(filter);
      card.hidden = !isVisible;
      if (!isVisible || reducedMotion) return;
      card.classList.remove("filter-enter");
      void card.offsetWidth;
      card.style.animationDelay = `${visibleIndex * 90}ms`;
      card.classList.add("filter-enter");
      visibleIndex += 1;
      const onAnimationEnd = (event) => {
        if (event.target !== card) return;
        card.classList.remove("filter-enter");
        card.style.removeProperty("animation-delay");
        card.removeEventListener("animationend", onAnimationEnd);
      };
      card.addEventListener("animationend", onAnimationEnd);
    });
  });
});

document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("click", () => {
    const project = projects[card.dataset.project];
    if (!project) return;
    dialog.querySelector(".dialog-kicker span").textContent = project.category.toUpperCase();
    dialog.querySelector("#dialog-title").textContent = project.title;
    dialog.querySelector(".dialog-description").textContent = project.description;
    dialog.querySelector(".dialog-services").textContent = project.services;
    dialog.showModal();
  });
});

closeDialog.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !dialog.open && menuToggle.getAttribute("aria-expanded") === "true") {
    mobileNav.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  }
});

document.querySelector(".back-top").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" });
});

if ("IntersectionObserver" in window && !reducedMotion) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".section-heading, .project-card, .about-content, .contact-section h2").forEach((item) => {
    item.classList.add("reveal");
    observer.observe(item);
  });
}
