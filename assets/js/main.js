import "./style.css";
import { initAnchors } from "./modules/anchors.js";
import { initMobileMenu, initHeader } from "./modules/header.js";
import { initModal } from "./modules/modal.js";

// Run
document.addEventListener('DOMContentLoaded', () => {

  initAnchors();
  initHeader();
  initMobileMenu();
  initModal();
});
