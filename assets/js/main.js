(() => {
  const viewer = document.querySelector('.viewer');
  if (!viewer) return;

  const cover = viewer.querySelector('.viewer__cover');
  const image = viewer.querySelector('.viewer__image');
  const replies = [...viewer.querySelectorAll('.viewer__reply')];
  const restoreButton = document.querySelector('.viewer__restore');
  const status = document.querySelector('#viewer-status');
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  let opened = false;
  let transitionTimer = null;

  function clearTransition() {
    if (transitionTimer === null) return;
    window.clearTimeout(transitionTimer);
    transitionTimer = null;
  }

  function settleDuration() {
    return reducedMotion.matches ? 0 : 1100;
  }

  function setStatus(text) {
    if (status) status.textContent = text;
  }

  function openDrawing() {
    if (opened) return;
    opened = true;
    clearTransition();

    viewer.classList.add('is-open');
    root.classList.remove('theme-dark');
    if (themeColor) themeColor.setAttribute('content', '#e0e0e0');
    if (restoreButton) restoreButton.hidden = true;
    replies.forEach((button) => {
      button.disabled = true;
    });
    setStatus('The full drawing is now visible.');

    transitionTimer = window.setTimeout(() => {
      cover.setAttribute('inert', '');
      cover.setAttribute('aria-hidden', 'true');
      if (image) image.focus({ preventScroll: true });
      if (restoreButton) restoreButton.hidden = false;
      transitionTimer = null;
    }, settleDuration());
  }

  function restoreDrawing() {
    if (!opened) return;
    opened = false;
    clearTransition();

    viewer.classList.remove('is-open');
    root.classList.add('theme-dark');
    if (themeColor) themeColor.setAttribute('content', '#000000');
    if (restoreButton) restoreButton.hidden = true;
    replies.forEach((button) => {
      button.disabled = true;
    });
    setStatus('The dark greeting screen is back.');

    transitionTimer = window.setTimeout(() => {
      cover.removeAttribute('inert');
      cover.removeAttribute('aria-hidden');
      replies.forEach((button) => {
        button.disabled = false;
      });
      const firstReply = replies[0];
      if (firstReply) firstReply.focus();
      transitionTimer = null;
    }, settleDuration());
  }

  replies.forEach((button) => {
    button.addEventListener('click', openDrawing);
  });

  if (restoreButton) {
    restoreButton.addEventListener('click', restoreDrawing);
  }

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !opened) return;
    event.preventDefault();
    restoreDrawing();
  });
})();
