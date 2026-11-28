document.addEventListener('DOMContentLoaded', () => {
  // ——— Case Study Recap Modals ———
  const recapData = {
    divar: {
      headline: "How a proxy-calling system cut harassment reports on Divar by 60%",
      bullets: [
        "Solo designer; connected seller interviews with SQL analysis to find how harassers got phone numbers.",
        "Rejected VoIP (47% of users on older Android) and shipped intermediary proxy numbers instead.",
        "Recovered from a 56% pilot call failure with two-way mapping, a number pool and a voice intro.",
      ],
    },
    'setare-yek': {
      headline: "How I redesigned SetareYek's bill payment to grow its payment share from 6% to 47%",
      bullets: [
        "Sole designer; research found six frustrations, not one, so I reframed bill payment as an inventory of saved bills.",
        "Iteration 1 was rolled back after 24 hours (latency); iterations 2 and 3 fixed the architecture and the trust gaps.",
        "Payment share grew from 6% to 47% in 4.5 months; a self-proposed auto-referral feature added ~20K active users.",
      ],
    },
    'physical-receipt': {
      headline: "How a cohort analysis showed that cutting physical letters cost 6 points of renewal",
      bullets: [
        "Company wanted to reduce costs by motivating users to skip physical receipts.",
        "My SQL cohort analysis found a 6-percentage-point renewal gap (34% vs 28%) for customers who stopped receiving them.",
        "I presented the findings to leadership, who reversed the decision.",
      ],
    },
    morph: {
      headline: "How I co-led Morph, the most-adopted RTL design system on Figma Community",
      bullets: [
        "Co-led with the UX manager and managed 3 new hires personally, interviewing 40+ candidates.",
        "Built HSL-based theming before Figma had variables; the system mapped onto Figma's later abstractions cleanly.",
        "8,700+ designers globally have copied Morph; still growing four years after launch under CC BY 4.0.",
      ],
    },
  };

  const modal = document.getElementById('recap-modal');
  const modalOverlay = document.getElementById('recap-modal-overlay');
  const modalHeadline = document.getElementById('recap-headline');
  const modalBullets = document.getElementById('recap-bullets');
  const modalClose = document.getElementById('recap-modal-close');

  let lastTrigger = null;

  function openModal(id, trigger) {
    const data = recapData[id];
    if (!data) return;
    lastTrigger = trigger || null;

    modalHeadline.textContent = data.headline;
    modalBullets.innerHTML = data.bullets
      .map(b => `<li class="modal-bullet">${b}</li>`)
      .join('');

    modalOverlay.classList.add('open');
    modalOverlay.removeAttribute('aria-hidden');
    modalOverlay.inert = false;
    document.body.style.overflow = 'hidden';
    setTimeout(() => modalClose.focus(), 50);
    if (typeof window.clarity === 'function') window.clarity('event', 'recap_open_' + id);
  }

  function closeModal() {
    modalOverlay.classList.remove('open');
    modalOverlay.setAttribute('aria-hidden', 'true');
    modalOverlay.inert = true;
    document.body.style.overflow = '';
    if (lastTrigger) lastTrigger.focus();
    lastTrigger = null;
  }

  // Keep keyboard focus inside the open modal
  modalOverlay?.addEventListener('keydown', e => {
    if (e.key !== 'Tab' || !modalOverlay.classList.contains('open')) return;
    const focusables = modalOverlay.querySelectorAll('button, a[href]');
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  document.querySelectorAll('[data-recap]').forEach(btn => {
    btn.addEventListener('click', () => openModal(btn.dataset.recap, btn));
  });

  modalClose?.addEventListener('click', closeModal);
  modalOverlay?.addEventListener('click', e => {
    if (e.target === modalOverlay) closeModal();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modalOverlay?.classList.contains('open')) closeModal();
  });

  // ——— Testimonial Carousel ———
  const track = document.getElementById('testimonial-track');
  if (!track) return;

  const cards = track.querySelectorAll('.testimonial-card');
  const totalCards = cards.length;
  const dotsWrap = document.querySelector('.carousel-dots');
  if (dotsWrap) {
    dotsWrap.innerHTML = Array.from(cards, (_, i) =>
      `<button type="button" class="carousel-dot" aria-label="Go to testimonial ${i + 1}"></button>`
    ).join('');
  }
  let dots = document.querySelectorAll('.carousel-dot');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');

  let currentIndex = 0;

  function getVisibleCount() {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
  }

  function getMaxIndex() {
    return Math.max(0, totalCards - getVisibleCount());
  }

  function updateCarousel() {
    const cardWidth = cards[0]?.offsetWidth || 0;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 24;
    const offset = currentIndex * (cardWidth + gap);
    track.style.transform = `translateX(-${offset}px)`;

    // Update dots: only as many as there are scroll positions
    const maxIndex = getMaxIndex();
    dots.forEach((dot, i) => {
      dot.hidden = i > maxIndex;
      dot.classList.toggle('active', i === currentIndex);
      if (i === currentIndex) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });

    // Update buttons
    if (prevBtn) prevBtn.disabled = currentIndex === 0;
    if (nextBtn) nextBtn.disabled = currentIndex >= getMaxIndex();
  }

  prevBtn?.addEventListener('click', () => {
    if (currentIndex > 0) { currentIndex--; updateCarousel(); }
  });

  nextBtn?.addEventListener('click', () => {
    if (currentIndex < getMaxIndex()) { currentIndex++; updateCarousel(); }
  });

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { currentIndex = i; updateCarousel(); });
  });

  // Auto-play: off for reduced motion; pauses on hover and keyboard focus
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let autoplay = null;

  function step() {
    currentIndex = currentIndex >= getMaxIndex() ? 0 : currentIndex + 1;
    updateCarousel();
  }

  function startAutoplay() {
    if (reduceMotion || autoplay) return;
    autoplay = setInterval(step, 5000);
  }

  function stopAutoplay() {
    clearInterval(autoplay);
    autoplay = null;
  }

  const carouselArea = track.closest('.testimonials-section') || track.parentElement;
  carouselArea?.addEventListener('mouseenter', stopAutoplay);
  carouselArea?.addEventListener('mouseleave', startAutoplay);
  carouselArea?.addEventListener('focusin', stopAutoplay);
  carouselArea?.addEventListener('focusout', startAutoplay);
  startAutoplay();

  // Touch swipe support
  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0 && currentIndex < getMaxIndex()) { currentIndex++; updateCarousel(); }
      if (diff < 0 && currentIndex > 0) { currentIndex--; updateCarousel(); }
    }
  });

  window.addEventListener('resize', () => updateCarousel());
  updateCarousel();
});
