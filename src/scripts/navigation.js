document.addEventListener('DOMContentLoaded', () => {
  // ——— Active nav link ———
  // Compare resolved URLs so it works under the /Portfolio/ sub-path too.
  const normalise = p => p.replace(/index\.html$/, '').replace(/\/$/, '');
  const here = normalise(window.location.pathname);

  document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
    const href = link.getAttribute('href') || '';
    if (href.includes('#')) return; // section links are never "active"
    const target = normalise(new URL(href, window.location.href).pathname);
    if (target === here) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  // ——— Mobile drawer ———
  const overlay = document.getElementById('mobile-drawer-overlay');
  const drawer = document.getElementById('mobile-drawer');
  const openBtn = document.getElementById('nav-mobile-open');
  const closeBtn = document.getElementById('nav-mobile-close');

  let drawerOpen = false;

  function openDrawer() {
    drawerOpen = true;
    openBtn?.setAttribute('aria-expanded', 'true');
    overlay?.classList.add('open');
    drawer?.classList.add('open');
    drawer?.removeAttribute('inert');
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  }

  function closeDrawer() {
    if (!drawerOpen) return;
    drawerOpen = false;
    openBtn?.setAttribute('aria-expanded', 'false');
    overlay?.classList.remove('open');
    drawer?.classList.remove('open');
    document.body.style.overflow = '';
    openBtn?.focus();
    drawer?.setAttribute('inert', '');
  }

  openBtn?.addEventListener('click', openDrawer);
  closeBtn?.addEventListener('click', closeDrawer);
  overlay?.addEventListener('click', closeDrawer);

  // Close on nav link click
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });

  // Escape closes the drawer; Tab stays inside it while it is open
  document.addEventListener('keydown', e => {
    if (!drawerOpen) return;
    if (e.key === 'Escape') closeDrawer();
    if (e.key !== 'Tab') return;
    const items = [...drawer.querySelectorAll('a[href], button')];
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey ? document.activeElement === first : document.activeElement === last) {
      e.preventDefault();
      (e.shiftKey ? last : first).focus();
    }
  });

  // The menu button disappears on wide screens, so an open drawer must close with it
  window.addEventListener('resize', () => {
    if (drawerOpen && openBtn && getComputedStyle(openBtn).display === 'none') closeDrawer();
  });

  // ——— Smooth scroll for same-page hash links ———
  document.querySelectorAll('a[href*="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const url = new URL(link.getAttribute('href') || '', window.location.href);
      if (!url.hash || normalise(url.pathname) !== here) return;
      const target = document.getElementById(url.hash.slice(1));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.replaceState(null, '', url.hash);
        closeDrawer();
      }
    });
  });
});
