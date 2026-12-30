(() => {
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');

  const viewer = document.querySelector('.viewer');
  const cover = viewer ? viewer.querySelector('.viewer__cover') : null;
  const image = viewer ? viewer.querySelector('.viewer__image') : null;
  const replies = viewer ? [...viewer.querySelectorAll('.viewer__reply')] : [];
  const restoreButton = document.querySelector('.viewer__restore');
  const status = document.querySelector('#viewer-status');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  let viewerOpen = false;
  let viewerTimer = null;

  function clearViewerTimer() {
    if (viewerTimer === null) return;
    window.clearTimeout(viewerTimer);
    viewerTimer = null;
  }

  function settleDuration() {
    return reducedMotion.matches ? 0 : 1100;
  }

  function setStatus(text) {
    if (status) status.textContent = text;
  }

  function openDrawing() {
    if (!viewer || viewerOpen) return;
    viewerOpen = true;
    clearViewerTimer();

    viewer.classList.add('is-open');
    root.classList.remove('theme-dark');
    if (themeColor) themeColor.setAttribute('content', '#e0e0e0');
    if (restoreButton) restoreButton.hidden = true;
    replies.forEach((button) => {
      button.disabled = true;
    });
    setStatus('The full drawing is now visible.');

    viewerTimer = window.setTimeout(() => {
      if (cover) {
        cover.setAttribute('inert', '');
        cover.setAttribute('aria-hidden', 'true');
      }
      if (image) image.focus({ preventScroll: true });
      if (restoreButton) restoreButton.hidden = false;
      viewerTimer = null;
    }, settleDuration());
  }

  function restoreDrawing() {
    if (!viewer || !viewerOpen) return;
    viewerOpen = false;
    clearViewerTimer();

    viewer.classList.remove('is-open');
    root.classList.add('theme-dark');
    if (themeColor) themeColor.setAttribute('content', '#000000');
    if (restoreButton) restoreButton.hidden = true;
    replies.forEach((button) => {
      button.disabled = true;
    });
    setStatus('The dark greeting screen is back.');

    viewerTimer = window.setTimeout(() => {
      if (cover) {
        cover.removeAttribute('inert');
        cover.removeAttribute('aria-hidden');
      }
      replies.forEach((button) => {
        button.disabled = false;
      });
      const firstReply = replies[0];
      if (firstReply) firstReply.focus();
      viewerTimer = null;
    }, settleDuration());
  }

  replies.forEach((button) => {
    button.addEventListener('click', openDrawing);
  });

  if (restoreButton) {
    restoreButton.addEventListener('click', restoreDrawing);
  }

  /* Works tabs */
  function setupTabs(tablist) {
    const tabs = [...tablist.querySelectorAll('[role="tab"]')];
    if (tabs.length === 0) return;
    const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));

    function activate(tab, focus) {
      tabs.forEach((item, index) => {
        const selected = item === tab;
        item.setAttribute('aria-selected', String(selected));
        item.tabIndex = selected ? 0 : -1;
        const panel = panels[index];
        if (panel) panel.hidden = !selected;
      });
      if (focus) tab.focus();
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activate(tab, false));
      tab.addEventListener('keydown', (event) => {
        let nextIndex = index;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
          nextIndex = (index + 1) % tabs.length;
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
          nextIndex = (index - 1 + tabs.length) % tabs.length;
        } else if (event.key === 'Home') {
          nextIndex = 0;
        } else if (event.key === 'End') {
          nextIndex = tabs.length - 1;
        } else {
          return;
        }
        event.preventDefault();
        activate(tabs[nextIndex], true);
      });
    });
  }

  document.querySelectorAll('.works-tabs, .works-subtabs').forEach(setupTabs);

  /* Side navigation */
  const sideNav = document.querySelector('.side-nav');
  const sideNavToggle = sideNav ? sideNav.querySelector('.side-nav__toggle') : null;
  const sideNavPanel = sideNav ? sideNav.querySelector('.side-nav__panel') : null;
  let sideNavOpen = false;

  function setSideNav(open, returnFocus) {
    if (!sideNav) return;
    sideNavOpen = open;
    sideNav.classList.toggle('is-open', open);
    if (sideNavToggle) {
      sideNavToggle.setAttribute('aria-expanded', String(open));
      sideNavToggle.setAttribute(
        'aria-label',
        open ? 'Close side navigation' : 'Open side navigation'
      );
      sideNavToggle.title = open ? 'Close side navigation' : 'Open side navigation';
    }
    if (sideNavPanel) {
      sideNavPanel.setAttribute('aria-hidden', String(!open));
      if (open) {
        sideNavPanel.removeAttribute('inert');
      } else {
        sideNavPanel.setAttribute('inert', '');
      }
    }
    if (!open && returnFocus && sideNavToggle) {
      sideNavToggle.focus({ preventScroll: true });
    }
  }

  if (sideNavToggle) {
    sideNavToggle.addEventListener('click', () => {
      setSideNav(!sideNavOpen, false);
    });
  }

  if (sideNav && sideNavPanel) {
    sideNavPanel.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        setSideNav(false, true);
      });
    });

    document.addEventListener('click', (event) => {
      if (!sideNavOpen || sideNav.contains(event.target)) return;
      setSideNav(false, false);
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (sideNavOpen) {
      event.preventDefault();
      setSideNav(false, true);
      return;
    }
    if (viewerOpen) {
      event.preventDefault();
      restoreDrawing();
    }
  });
})();
