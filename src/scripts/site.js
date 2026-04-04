const siteHeader = document.querySelector("[data-site-header]");
const menuButton = document.querySelector(".menu-button");
const mobileMenu = document.getElementById("mobile-menu");

function setHeaderState() {
  if (!siteHeader) {
    return;
  }

  if (window.scrollY > 16) {
    siteHeader.classList.add("is-scrolled");
  } else {
    siteHeader.classList.remove("is-scrolled");
  }
}

function openMenu() {
  if (!menuButton || !mobileMenu) {
    return;
  }

  document.body.classList.add("menu-open");
  menuButton.setAttribute("aria-expanded", "true");
  mobileMenu.setAttribute("aria-hidden", "false");
  mobileMenu.hidden = false;
}

function closeMenu() {
  if (!menuButton || !mobileMenu) {
    return;
  }

  document.body.classList.remove("menu-open");
  menuButton.setAttribute("aria-expanded", "false");
  mobileMenu.setAttribute("aria-hidden", "true");
  mobileMenu.hidden = true;
}

function setupMenu() {
  if (!menuButton || !mobileMenu) {
    return;
  }

  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";

    if (isExpanded) {
      closeMenu();
      return;
    }

    openMenu();
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      closeMenu();
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
}

function setupReveal() {
  const elements = document.querySelectorAll("[data-reveal]");

  if (!elements.length) {
    return;
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.2,
      rootMargin: "0px 0px -60px 0px",
    },
  );

  elements.forEach((element) => observer.observe(element));
}

window.addEventListener("scroll", setHeaderState, { passive: true });
window.addEventListener("load", () => {
  setHeaderState();
  setupReveal();
});

setHeaderState();
setupMenu();
