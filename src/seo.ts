// Link preview pictures and schema.org data, worked out from the page path so no page has to repeat them.
import { caseStudies } from './data/caseStudies';
import { translations } from './i18n';
import { absUrl, SITE_URL, LINKEDIN, GITHUB } from './site';

const person = {
  '@type': 'Person',
  name: 'Masih Sadri',
  jobTitle: 'Design Lead',
  url: SITE_URL,
  image: absUrl('images/og-image.png'),
  sameAs: [LINKEDIN, GITHUB, 'https://www.figma.com/@msadri'],
};

interface Meta { image: string; imageAlt: string; jsonLd?: Record<string, unknown> }

export function metaFor(path: string, lang: string, title: string, description: string): Meta {
  const site: Meta = { image: absUrl('images/og-image.png'), imageAlt: 'Masih Sadri, Design Lead. I bring order to messy products.' };
  if (path === '' || path === 'de/') return { ...site, jsonLd: person };

  const cs = caseStudies.find((c) => c.href === path || translations[c.href] === path);
  if (!cs?.heroImage || cs.status === 'locked') return site;
  const imageUrl = absUrl(`og/${cs.slug}.jpg`); // src/pages/og/[slug].jpg.ts
  return {
    image: imageUrl,
    imageAlt: cs.heroImage.alt,
    jsonLd: {
      '@type': 'Article',
      headline: title.replace(' | Masih Sadri', ''),
      description,
      image: imageUrl,
      inLanguage: lang,
      url: absUrl(path),
      author: person,
    },
  };
}
