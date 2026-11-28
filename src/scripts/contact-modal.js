// Opens the "Get in touch" <dialog> for any element with [data-contact-modal].
// Native <dialog> gives focus trapping, Escape to close and focus return for free.
const dialog = document.getElementById('contact-modal');

if (dialog) {
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-contact-modal]');
    if (!trigger) return;
    e.preventDefault();
    dialog.showModal();
    if (typeof window.clarity === 'function') window.clarity('event', 'contact_modal_open');
  });

  dialog.addEventListener('click', (e) => {
    // Close on backdrop click or on the close button
    if (e.target === dialog || e.target.closest('[data-close]')) dialog.close();
  });
}
