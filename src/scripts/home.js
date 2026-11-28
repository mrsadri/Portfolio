// Home page: Quick Recap dialog and testimonial scroller.
const dataEl = document.getElementById('recap-data');
const dialog = document.getElementById('recap-modal');

if (dataEl && dialog) {
  const { recaps, hrefs } = JSON.parse(dataEl.textContent || '{}');
  const headline = document.getElementById('recap-headline');
  const list = document.getElementById('recap-bullets');
  const link = document.getElementById('recap-link');

  document.querySelectorAll('[data-recap]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.recap;
      const recap = recaps[id];
      if (!recap) return;
      headline.textContent = recap.headline;
      list.replaceChildren(...recap.bullets.map((b) => {
        const li = document.createElement('li');
        li.className = 'modal-bullet';
        li.textContent = b;
        return li;
      }));
      if (hrefs[id]) { link.href = hrefs[id]; link.hidden = false; } else { link.hidden = true; }
      dialog.showModal();
      if (typeof window.clarity === 'function') window.clarity('event', 'recap_open_' + id);
    });
  });

  dialog.addEventListener('click', (e) => {
    if (e.target === dialog || e.target.closest('[data-close]')) dialog.close();
  });
}

// Testimonials: CSS scroll-snap; the buttons scroll by one card.
const scroller = document.getElementById('testimonial-scroller');
if (scroller) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-scroll]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = scroller.querySelector('.testimonial-card');
      const step = card ? card.getBoundingClientRect().width + 24 : scroller.clientWidth;
      scroller.scrollBy({ left: Number(btn.dataset.scroll) * step, behavior: reduce ? 'auto' : 'smooth' });
    });
  });
}
