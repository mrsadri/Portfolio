(() => {
  const STORAGE_KEY = 'color-mode';

  function getInitialMode() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'light' || stored === 'dark') return stored;
    } catch {}
    // First visit: follow the visitor's OS setting
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function syncToggles(mode) {
    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(mode === 'dark'));
    });
  }

  function applyMode(mode, persist) {
    document.documentElement.setAttribute('data-theme', mode);
    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, mode); } catch {}
    }
    syncToggles(mode);
  }

  function toggleMode() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'light' ? 'dark' : 'light';
    applyMode(next, true);
    if (typeof window.clarity === 'function') {
      window.clarity('event', 'theme_toggle');
      window.clarity('set', 'theme', next);
    }
  }

  // Apply immediately to avoid a flash of the wrong theme
  applyMode(getInitialMode(), false);

  document.addEventListener('DOMContentLoaded', () => {
    syncToggles(document.documentElement.getAttribute('data-theme'));
    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      btn.addEventListener('click', toggleMode);
    });
  });
})();
