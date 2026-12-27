// Microsoft Clarity custom events and tags.
// Events show up in Clarity under Filters → Custom events, and can be used in funnels.
(() => {
  function send(name) {
    if (typeof window.clarity === 'function') window.clarity('event', name);
  }

  function tag(key, value) {
    if (typeof window.clarity === 'function') window.clarity('set', key, value);
  }

  // Page type tag, so sessions can be segmented
  const path = window.location.pathname;
  let pageType = 'home';
  if (path.includes('/case-studies/')) pageType = 'case_study';
  else if (path.endsWith('resume.html')) pageType = 'resume';
  else if (path.endsWith('contact.html')) pageType = 'contact';
  else if (path.endsWith('my-story.html')) pageType = 'my_story';
  else if (document.querySelector('.not-found')) pageType = '404';
  // Clarity loads only after consent, which can be long after this script ran
  document.addEventListener('analytics-ready', () => {
    tag('page_type', pageType);
    tag('theme', document.documentElement.getAttribute('data-theme') || 'unknown');
    if (pageType === 'case_study') tag('case_study', path.split('/').pop().replace('.html', ''));
  });

  // Click events. An explicit data-track attribute wins; otherwise the link target decides.
  document.addEventListener('click', e => {
    const el = e.target.closest('a, button');
    if (!el) return;

    if (el.dataset.track) {
      send(el.dataset.track);
      return;
    }

    const href = el.getAttribute('href') || '';
    if (href.endsWith('.pdf')) send('resume_pdf_download');
    else if (href.startsWith('mailto:')) send('contact_email_click');
    else if (href.includes('linkedin.com')) send('contact_linkedin_click');
    else if (href.includes('t.me/')) send('contact_telegram_click');
    else if (href.includes('resume.html')) send('resume_view_click');
    else if (href.includes('contact.html')) send('contact_page_click');
    else if (href.includes('case-studies/') || (pageType === 'case_study' && href.endsWith('.html') && !href.includes('/'))) {
      send('case_study_open');
    }
  }, { capture: true });
})();
