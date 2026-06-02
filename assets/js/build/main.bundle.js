function initAnchors() {
  const navigateToHash = (href) => {
    const hash = URL.canParse(href) ? new URL(href).hash : href.startsWith("#") ? href : `#${href}`;
    if (!hash) return null;
    const target = document.querySelector(`${hash}`);
    const header2 = document.querySelector(".header");
    if (target && header2) {
      const yCoord = target.offsetTop - header2.offsetHeight;
      window.scrollTo(0, yCoord);
    } else {
      window.location = href;
    }
  };
  window.themeUtils = {
    navigateToHash
  };
  if (window.location.hash) {
    navigateToHash(window.location.href);
  }
  const anchors = document.querySelectorAll('a[href*="#"]');
  anchors?.forEach((anchor) => {
    anchor.addEventListener("click", (ev) => {
      ev.preventDefault();
      navigateToHash(anchor.href);
    });
  });
}
const header = document.querySelector(".header");
const menu = document.querySelector(".mobile-menu");
const toggle = document.querySelector(".header__burger");
const body = document.querySelector("body");
const mobileMenuCloseBtn = document.querySelector(".mobile-menu__close");
function initMobileMenu() {
  if (!menu || !header || !toggle) {
    console.warn("Missing required element");
    return;
  }
  menu.style.paddingTop = `${header.getBoundingClientRect().height}px`;
  window.addEventListener("resize", () => {
    menu.style.paddingTop = `${header.getBoundingClientRect().height}px`;
  });
  toggle.addEventListener("click", () => {
    if (menu.classList.contains("active")) {
      menu.classList.remove("active");
      toggle.classList.remove("active");
    } else {
      menu.classList.add("active");
      toggle.classList.add("active");
    }
  });
  menu.addEventListener("click", (e) => {
    if (e.target instanceof HTMLElement && e.target.closest("a") || e.target === mobileMenuCloseBtn) {
      menu.classList.remove("active");
      toggle.classList.remove("active");
    }
  });
}
function initHeader() {
  if (!header || !body) {
    console.warn("Missing required element");
    return;
  }
  document.documentElement.style.setProperty(
    "--header-height",
    `${header.getBoundingClientRect().height}px`
  );
  window.addEventListener("resize", () => {
    document.documentElement.style.setProperty(
      "--header-height",
      `${header.getBoundingClientRect().height}px`
    );
  });
}
const initModal = () => {
  const containers = document.querySelectorAll(".modal");
  const openBtnList = document.querySelectorAll('[data-action="open-modal"][data-target]');
  openBtnList.forEach((openBtn) => {
    const openTarget = document.querySelector(`.modal.${openBtn.dataset.target}`);
    openBtn.addEventListener(
      "click",
      () => openTarget?.setAttribute("data-active", true)
    );
  });
  containers.forEach((container) => {
    const closeButtons = container.querySelectorAll('[data-action="close"]');
    closeButtons.forEach((close) => {
      close.addEventListener("click", () => container.dataset.active = false);
    });
  });
};
document.addEventListener("DOMContentLoaded", () => {
  initAnchors();
  initHeader();
  initMobileMenu();
  initModal();
});
