const header = document.querySelector(".header");
const menu = document.querySelector(".mobile-menu");
const toggle = document.querySelector(".header__burger");
const body = document.querySelector("body");
const mobileMenuCloseBtn = document.querySelector(".mobile-menu__close");

export function initMobileMenu() {
  if (!menu || !header || !toggle) {
    console.warn("Missing required element");
    return;
  }

  // Setup menu height
  menu.style.paddingTop = `${header.getBoundingClientRect().height}px`;
  window.addEventListener("resize", () => {
    menu.style.paddingTop = `${header.getBoundingClientRect().height}px`;
  });

  // Setup toggle
  toggle.addEventListener("click", () => {
    if (menu.classList.contains("active")) {
      menu.classList.remove("active");
      toggle.classList.remove("active");
    } else {
      menu.classList.add("active");
      toggle.classList.add("active");
    }
  });

  // Close menu on link click
  menu.addEventListener("click", (e) => {
    if (
      e.target instanceof HTMLElement 
      && e.target.closest("a") || e.target === mobileMenuCloseBtn
    ) {
      menu.classList.remove("active");
      toggle.classList.remove("active");
    }
  });
}

export function initHeader() {
  if (!header || !body) {
    console.warn("Missing required element");
    return;
  }

  // Set css var so all elements can use it
  document.documentElement.style.setProperty(
    "--header-height",
    `${header.getBoundingClientRect().height}px`,
  );

  window.addEventListener("resize", () => {
    // Update global css var
    document.documentElement.style.setProperty(
      "--header-height",
      `${header.getBoundingClientRect().height}px`,
    );
  });
}