// Generated sitemap with en/de alternates. Submit https://mrsadri.github.io/Portfolio/sitemap.xml in Search Console.
import type { APIRoute } from 'astro';
import { absUrl } from '../site';
import { translations } from '../i18n';

const pages = [
  '',
  'my-story.html',
  'resume.html',
  'contact.html',
  'mentoring.html',
  'privacy.html',
  'case-studies/german-learning-app.html',
  'case-studies/shoraka-design-system.html',
  'case-studies/partner-crm.html',
  'case-studies/divar-secure-call.html',
  'case-studies/setare-yek-bill-payment.html',
  'case-studies/morph-design-system.html',
  'case-studies/setare-aval-engagement.html',
  'case-studies/portfolio-as-a-product.html',
];

export const GET: APIRoute = () => {
  const today = new Date().toISOString().slice(0, 10);
  const entry = (path: string, alt?: { en: string; de: string }) => `  <url>
    <loc>${absUrl(path)}</loc>
    <lastmod>${today}</lastmod>${alt ? `
    <xhtml:link rel="alternate" hreflang="en" href="${absUrl(alt.en)}"/>
    <xhtml:link rel="alternate" hreflang="de" href="${absUrl(alt.de)}"/>` : ''}
  </url>`;
  const urls: string[] = [];
  for (const p of pages) {
    const de = translations[p];
    urls.push(entry(p, de !== undefined ? { en: p, de } : undefined));
    if (de !== undefined) urls.push(entry(de, { en: p, de }));
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
