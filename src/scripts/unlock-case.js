// Password form of a locked case study. Decrypts the text written by scripts/lock-case.mjs in the browser.
const form = document.getElementById('unlock-form');
const payload = document.getElementById('locked-payload');

if (form && payload) {
  const input = form.querySelector('input');
  const button = form.querySelector('button');
  const status = document.getElementById('unlock-status');
  const bytes = (b64) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));

  async function decrypt(password) {
    const { iterations, salt, iv, data } = JSON.parse(payload.textContent);
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey(
      { name: 'PBKDF2', hash: 'SHA-256', salt: bytes(salt), iterations }, base,
      { name: 'AES-GCM', length: 256 }, false, ['decrypt'],
    );
    return new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(iv) }, key, bytes(data)));
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (button.disabled) return;
    if (!window.crypto?.subtle) {
      status.textContent = 'This browser cannot open the page. Please use a current browser over https.';
      return;
    }
    button.disabled = true;
    status.textContent = 'Checking…';
    try {
      // Passwords are often pasted with a stray space or line break
      const html = await decrypt(input.value.trim());
      const root = document.getElementById('locked-root');
      root.innerHTML = html;
      const heading = root.querySelector('h1');
      heading?.setAttribute('tabindex', '-1');
      window.scrollTo(0, 0);
      heading?.focus({ preventScroll: true });
    } catch {
      status.textContent = 'That password is not correct. Please check it and try again.';
      input.setAttribute('aria-invalid', 'true');
      input.select();
      button.disabled = false;
    }
  });
  input.addEventListener('input', () => {
    input.removeAttribute('aria-invalid');
    status.textContent = '';
  });
}
