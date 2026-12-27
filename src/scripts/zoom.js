// Case studies: charts, diagrams and screenshots open larger. Photos are left alone, and so is
// anything inside a link. The picture is wrapped in a real button, so keyboard and touch work too;
// the native <dialog> closes with Escape and gives the focus back.
const PHOTOS = /interview|introduction/;
const de = document.documentElement.lang === 'de';

const targets = [
  ...document.querySelectorAll('.cs-hero-visual img, .cs-content img'),
  ...document.querySelectorAll('.flowchart-svg, .line-chart-wrap svg'),
].filter((el) => !el.closest('a, button') && !PHOTOS.test(el.currentSrc || el.src || ''));

if (targets.length) {
  const dialog = document.createElement('dialog');
  dialog.className = 'zoom-dialog';
  dialog.setAttribute('aria-label', de ? 'Vergrößertes Bild' : 'Enlarged image');
  dialog.innerHTML = '<button type="button" class="zoom-close">×</button><div class="zoom-scroll"></div>';
  dialog.querySelector('.zoom-close').setAttribute('aria-label', de ? 'Schließen' : 'Close');
  const stage = dialog.querySelector('.zoom-scroll');
  dialog.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => stage.replaceChildren());
  document.body.append(dialog);

  for (const el of targets) {
    const name = el.getAttribute('alt') || el.getAttribute('aria-label') || '';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'zoom-trigger';
    button.setAttribute('aria-label', `${de ? 'Vergrößern' : 'Enlarge'}: ${name || (de ? 'Diagramm' : 'chart')}`);
    el.replaceWith(button);
    button.append(el);
    button.addEventListener('click', () => {
      const copy = el.cloneNode(true);
      copy.removeAttribute('loading');
      copy.removeAttribute('style');
      if (copy.tagName === 'IMG') {
        copy.sizes = '100vw'; // a file for the whole window, not for the column
        stage.replaceChildren(copy);
      } else {
        // A drawing takes its colours from the wrapper it sits in
        const figure = document.createElement('div');
        figure.className = `${button.parentElement.className} zoom-figure`;
        figure.append(copy);
        stage.replaceChildren(figure);
      }
      dialog.showModal();
      if (typeof window.clarity === 'function') window.clarity('event', 'image_zoom');
    });
  }
}
