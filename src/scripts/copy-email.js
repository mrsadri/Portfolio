// Copy-to-clipboard for any [data-copy] button (used by CopyEmail.astro).
document.addEventListener('click', async (e) => {
  const btn = e.target.closest('[data-copy]');
  if (!btn) return;
  const value = btn.dataset.copy;
  let ok = false;
  try {
    await navigator.clipboard.writeText(value);
    ok = true;
  } catch {
    // Fallback for browsers or contexts without the async clipboard API
    const ta = document.createElement('textarea');
    ta.value = value;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    ta.remove();
  }
  if (!ok) return;
  btn.classList.add('is-copied');
  const status = btn.parentElement?.querySelector('.copy-email-status');
  if (status) status.textContent = btn.dataset.copiedLabel || 'Copied';
  if (typeof window.clarity === 'function') window.clarity('event', 'contact_email_copy');
  clearTimeout(btn._copyTimer);
  btn._copyTimer = setTimeout(() => {
    btn.classList.remove('is-copied');
    if (status) status.textContent = '';
  }, 2000);
});
