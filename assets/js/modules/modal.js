export const initModal = () => {
  const containers = document.querySelectorAll('.modal');
  const openBtnList = document.querySelectorAll('[data-action="open-modal"][data-target]');

  openBtnList.forEach((openBtn) => {

    const openTarget = document.querySelector(`.modal.${openBtn.dataset.target}`);

    openBtn.addEventListener('click', () =>
      openTarget?.setAttribute('data-active', true)
    );
  })

  containers.forEach((container) => {
    // Hanlde close
    const closeButtons = container.querySelectorAll('[data-action="close"]');
    closeButtons.forEach(close => {
      close.addEventListener('click', () => container.dataset.active = false);
    })
  })
}