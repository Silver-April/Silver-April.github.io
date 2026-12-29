(() => {
  const viewer = document.querySelector('.viewer');
  if (!viewer) return;

  const shutter = viewer.querySelector('.viewer__shutter');
  const handle = viewer.querySelector('.viewer__handle');

  let reveal = 0;
  let drag = null;
  let animationTimer = 0;

  const clamp = (value) => Math.min(1, Math.max(0, value));

  function update(next, { animate = false } = {}) {
    reveal = clamp(next);

    if (animate) {
      viewer.classList.add('is-animating');
      window.clearTimeout(animationTimer);
      animationTimer = window.setTimeout(() => {
        viewer.classList.remove('is-animating');
      }, 650);
    } else {
      viewer.classList.remove('is-animating');
      window.clearTimeout(animationTimer);
    }

    viewer.style.setProperty('--shutter-shift', `${reveal * 100}%`);
    viewer.style.setProperty('--handle-left', `${50 + reveal * 50}%`);
    viewer.style.setProperty('--effect-opacity', String(1 - reveal));

    const percent = Math.round(reveal * 100);
    reader(handle, percent);

    viewer.classList.toggle('is-open', reveal > 0.995);
  }

  function reader(node, percent) {
    node.setAttribute('aria-valuenow', String(percent));
    node.setAttribute('aria-valuetext', percent === 0 ? 'Half hidden' : percent === 100 ? 'Fully revealed' : 'Partly revealed');
  }

  function toggle() {
    update(reveal < 0.5 ? 1 : 0, { animate: true });
  }

  function startDrag(event) {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    event.preventDefault();
    handle.focus({ preventScroll: true });
    drag = {
      id: event.pointerId,
      startX: event.clientX,
      startReveal: reveal,
      moved: false
    };
    viewer.classList.remove('is-animating');
    window.clearTimeout(animationTimer);
    handle.setPointerCapture(event.pointerId);
  }

  function moveDrag(event) {
    if (!drag || event.pointerId !== drag.id) return;
    const dx = event.clientX - drag.startX;
    if (Math.abs(dx) > 4) drag.moved = true;
    const width = viewer.getBoundingClientRect().width;
    update(drag.startReveal + dx / (width * 0.5));
    event.preventDefault();
  }

  function endDrag(event) {
    if (!drag || event.pointerId !== drag.id) return;
    const wasDrag = drag.moved;
    drag = null;
    try {
      handle.releasePointerCapture(event.pointerId);
    } catch (error) {
      /* pointer capture can already be gone */
    }

    if (!wasDrag) {
      toggle();
    } else if (reveal < 0.035) {
      update(0, { animate: true });
    } else if (reveal > 0.965) {
      update(1, { animate: true });
    }
  }

  handle.addEventListener('pointerdown', startDrag);
  handle.addEventListener('pointermove', moveDrag);
  handle.addEventListener('pointerup', endDrag);
  handle.addEventListener('pointercancel', endDrag);

  handle.addEventListener('keydown', (event) => {
    const step = event.shiftKey ? 0.2 : 0.08;
    let target = null;

    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowUp':
        target = reveal + step;
        break;
      case 'ArrowLeft':
      case 'ArrowDown':
        target = reveal - step;
        break;
      case 'Home':
        target = 0;
        break;
      case 'End':
        target = 1;
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        toggle();
        return;
      default:
        return;
    }

    event.preventDefault();
    update(target, { animate: true });
  });

  shutter.addEventListener('click', toggle);

  update(0);
})();
