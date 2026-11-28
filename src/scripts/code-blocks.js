// Collapsible SQL blocks in case studies: click or keyboard (Enter/Space) toggles, Copy copies the query.
document.querySelectorAll('.code-block').forEach((block) => {
  const header = block.querySelector('.code-block-header');
  const hint = block.querySelector('.hint-text');
  const copy = block.querySelector('.code-block-copy');
  const code = block.querySelector('code');
  if (!header) return;

  header.setAttribute('role', 'button');
  header.setAttribute('tabindex', '0');
  header.setAttribute('aria-expanded', 'false');

  const toggle = () => {
    const open = block.classList.toggle('is-open');
    header.setAttribute('aria-expanded', String(open));
    if (hint) hint.textContent = open ? 'Hide query' : 'Show query';
  };

  header.addEventListener('click', (e) => {
    if (e.target.closest('.code-block-copy')) return;
    toggle();
  });
  header.addEventListener('keydown', (e) => {
    if (e.target !== header) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle();
    }
  });

  copy?.addEventListener('click', (e) => {
    e.stopPropagation();
    const label = copy.querySelector('.copy-label');
    navigator.clipboard.writeText(code ? code.innerText : '').then(() => {
      if (label) label.textContent = 'Copied!';
      setTimeout(() => { if (label) label.textContent = 'Copy'; }, 2000);
    });
  });
});
