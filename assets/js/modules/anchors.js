/**
 * Handles page smooth scroll to element on <a href="#el-id"> click
 * Respects header height offset
 */
export function initAnchors() {

  const navigateToHash = (href) => {

    const hash = URL.canParse(href) ? (new URL(href)).hash : href.startsWith('#') ? href : `#${href}`;

    if (!hash) return null;

    const target = document.querySelector(`${hash}`);
    const header = document.querySelector('.header');

    if (target && header) {
      const yCoord = target.offsetTop - header.offsetHeight;
      window.scrollTo(0, yCoord);
    } else {
      window.location = href;
    }
  }

  window.themeUtils = {
    navigateToHash
  };

  if (window.location.hash) {
    navigateToHash(window.location.href);
  }

  const anchors = document.querySelectorAll('a[href*="#"]');
  anchors?.forEach(anchor => {
    anchor.addEventListener('click', (ev) => {
      ev.preventDefault();
      navigateToHash(anchor.href);
    })
  });
}
