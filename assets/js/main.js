(() => {
  const viewer = document.querySelector('.viewer');
  if (!viewer) return;

  const cover = viewer.querySelector('.viewer__cover');
  const image = viewer.querySelector('.viewer__image');
  const replies = [...viewer.querySelectorAll('.viewer__reply')];
  const status = document.querySelector('#viewer-status');
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');

  let opened = false;

  function openDrawing() {
    if (opened) return;
    opened = true;

    viewer.classList.add('is-open');
    root.classList.remove('theme-dark');
    if (themeColor) themeColor.setAttribute('content', '#e0e0e0');
    replies.forEach((button) => {
      button.disabled = true;
    });

    if (status) {
      status.textContent = 'The full drawing is now visible.';
    }

    window.setTimeout(() => {
      cover.setAttribute('inert', '');
      cover.setAttribute('aria-hidden', 'true');
      if (image) image.focus({ preventScroll: true });
    }, 1100);
  }

  replies.forEach((button) => {
    button.addEventListener('click', openDrawing);
  });
})();
