// Numbers and timeline for the "portfolio as a product" case study (EN + DE pages).
// Lighthouse: mobile, live site, 28 Nov 2026, before (morning) vs after (afternoon) the redesign.

export const lighthouse = [
  { page: { en: 'Home', de: 'Startseite' }, perf: [77, 94], lcp: [4.7, 3.0], kb: [487, 200] },
  { page: { en: 'Divar case study', de: 'Fallstudie Divar' }, perf: [86, 99], lcp: [3.2, 1.8], kb: [805, 193] },
  { page: { en: 'Bill Payment case study', de: 'Fallstudie Rechnungszahlung' }, perf: [78, 99], lcp: [4.5, 1.8], kb: [311, 176] },
  { page: { en: 'Resume', de: 'Lebenslauf' }, perf: [81, 99], lcp: [4.2, 1.6], kb: [301, 160] },
];

export const shippedTiles = {
  en: [
    { value: '77 → 94–99', label: 'Lighthouse performance', how: 'Mobile, live site, before vs after' },
    { value: '4.7 s → 1.6–3.0 s', label: 'Largest contentful paint', how: 'Main content appears up to 2.6× faster' },
    { value: '−76%', label: 'page weight (Divar)', how: '805 KB → 193 KB: optimised images, no icon font' },
    { value: '100', label: 'accessibility, both themes', how: 'Lighthouse + axe WCAG 2.2 AA; light mode failed contrast before' },
  ],
  de: [
    { value: '77 → 94–99', label: 'Lighthouse-Performance', how: 'Mobil, Live-Website, vorher vs. nachher' },
    { value: '4,7 s → 1,6–3,0 s', label: 'Largest Contentful Paint', how: 'Hauptinhalt erscheint bis zu 2,6-mal schneller' },
    { value: '−76 %', label: 'Seitengewicht (Divar)', how: '805 KB → 193 KB: optimierte Bilder, keine Icon-Schrift' },
    { value: '100', label: 'Barrierefreiheit, beide Themes', how: 'Lighthouse + axe WCAG 2.2 AA; vorher scheiterte der helle Modus am Kontrast' },
  ],
};

const REPO = 'https://github.com/mrsadri/Portfolio/pull/';

export const timeline = {
  en: [
    { when: 'Nov 7–28', title: 'Research', text: '21 days of Clarity data, plus a 5-aspect review of design, code, SEO/performance/accessibility, German readiness and analytics.' },
    { when: 'Phase 1', title: 'Trust, dead clicks, sharing', text: 'One set of numbers, clickable tags and metrics, working LinkedIn previews, contrast fixes, Clarity events.', pr: 1 },
    { when: 'Phase 2', title: 'Rebuild for the 60-second reader', text: 'Astro rebuild, 60-second summaries, sticky next step, German pages, privacy and consent, this case study.', pr: 2 },
    { when: 'Phase 3', title: 'Confirmed facts', text: 'German B1, EU Blue Card route, 7+ years, consistent Divar numbers, CI updates.', pr: 3 },
    { when: 'Phase 4', title: 'CV from the same data', text: 'The PDF CV is now printed from the website data on every deploy, so it can never contradict the site again.', pr: 4 },
  ],
  de: [
    { when: '7.–28. Nov.', title: 'Analyse', text: '21 Tage Clarity-Daten und ein Review in fünf Bereichen: Design, Code, SEO/Performance/Barrierefreiheit, Eignung für den deutschen Markt und Analytics.' },
    { when: 'Phase 1', title: 'Vertrauen, tote Klicks, Teilen', text: 'Einheitliche Zahlen, klickbare Tags und Kennzahlen, funktionierende LinkedIn-Vorschau, Kontrast-Korrekturen, Clarity-Events.', pr: 1 },
    { when: 'Phase 2', title: 'Neu gebaut für Leser mit 60 Sekunden', text: 'Neuaufbau mit Astro, 60-Sekunden-Zusammenfassungen, fester nächster Schritt, deutsche Seiten, Datenschutz und Einwilligung, diese Fallstudie.', pr: 2 },
    { when: 'Phase 3', title: 'Bestätigte Fakten', text: 'Deutsch B1, Weg über die Blaue Karte EU, über 7 Jahre Erfahrung, einheitliche Divar-Zahlen, CI-Updates.', pr: 3 },
    { when: 'Phase 4', title: 'Lebenslauf aus denselben Daten', text: 'Der PDF-Lebenslauf wird bei jedem Deploy aus den Website-Daten erzeugt und kann der Website nicht mehr widersprechen.', pr: 4 },
  ],
};

export const prUrl = (n: number) => REPO + n;
