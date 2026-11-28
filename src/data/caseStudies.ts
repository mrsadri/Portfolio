// One number, one source: home cards, Quick Recaps, 60-second summaries and "next case study"
// links all read from here. Change a number here and it changes everywhere.

export interface Result { value: string; label: string; how: string }

export interface CaseStudy {
  slug: string;
  href: string; // path inside the site
  status: 'published' | 'nda';
  tag: string;
  title: string;
  company: string;
  companyDetail: string;
  cardStat: string;
  chips: string[];
  readTime?: string;
  recap: { headline: string; bullets: string[] };
  summary?: {
    problem: string;
    role: string;
    insight: string;
    decision: string;
    results: Result[];
    jump: { research: string; solution: string; impact: string };
  };
  /** German 60-second summary (only for case studies that have a German page) */
  summaryDe?: CaseStudy['summary'];
  heroImage?: { src: string; alt: string; altDe?: string; width: number; height: number };
  /** Optional 16:10 crop for the home card; falls back to heroImage */
  cardImage?: { src: string; width: number; height: number };
  /** Shown while no hero image exists (dev only) */
  heroTodo?: string;
  next: string; // slug of the next case study
  /** German card text (the case studies themselves are English for now) */
  de?: { tag: string; title: string; cardStat: string; companyDetail: string; thumbValue?: string; thumbLabel?: string };
  midpointBefore?: string; // id of the section the midpoint "next case study" card goes before
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'divar',
    href: 'case-studies/divar-secure-call.html',
    status: 'published',
    tag: 'Trust & Safety',
    title: 'The Story of Reducing Harassment by 60%',
    company: 'Divar',
    companyDetail: 'Classified ads marketplace',
    cardStat: 'A feature used by 1.2 million users per week',
    chips: ['trust & safety', 'SQL research', 'impact at scale'],
    readTime: '8 min read',
    recap: {
      headline: 'How a proxy-calling system cut harassment reports on Divar by 60%',
      bullets: [
        'Solo designer; connected seller interviews with SQL analysis to find how harassers got phone numbers.',
        'Rejected VoIP (47% of users on older Android) and shipped intermediary proxy numbers instead.',
        'Recovered from a 56% pilot call failure with two-way mapping, a number pool and a voice intro.',
      ],
    },
    summary: {
      problem:
        "Harassment reports flooded customer care in Divar's clothing category. Sellers deleted listings or left, and the calls continued because their numbers were already exposed.",
      role: 'Senior UX Designer, the only designer on the project, with a product manager and the dev team. May–June 2023.',
      insight:
        'Harassers matched phone numbers to WhatsApp profiles, and experienced sellers were already protecting themselves by hiding their numbers.',
      decision:
        'I rejected user education and VoIP (47% of users were on older Android) and chose intermediary proxy numbers. A 3-hour pilot failed 56% of calls, so I fixed it with two-way mapping, a 100-number pool and a voice intro.',
      results: [
        { value: '▼60%', label: 'harassment reports', how: 'Harassment-tagged call-centre reports, within 8 weeks of launch' },
        { value: '600→240', label: 'harassment calls per day', how: 'Daily harassment-tagged calls before vs after' },
        { value: '1.2M', label: 'users protected every week', how: 'Distinct weekly users of the secure call system' },
      ],
      jump: { research: '#digging', solution: '#solution', impact: '#impact' },
    },
    heroImage: { src: 'images/divar-secure-call-hero.png', alt: 'The secure call screen: buyers see a Divar proxy number instead of the seller’s real number', width: 860, height: 900 },
    cardImage: { src: 'images/divar-secure-call-card.png', width: 1376, height: 860 },
    de: { tag: 'Trust & Safety', title: 'Wie die Belästigungsmeldungen um 60 % sanken', cardStat: 'Eine Funktion, die 1,2 Mio. Nutzer pro Woche verwenden', companyDetail: 'Kleinanzeigen-Marktplatz', thumbValue: '▼60 %', thumbLabel: 'Belästigungsmeldungen' },
    next: 'setare-yek',
    midpointBefore: 'solution',
  },
  {
    slug: 'setare-yek',
    href: 'case-studies/setare-yek-bill-payment.html',
    status: 'published',
    tag: 'Product Design & Growth',
    title: 'From 6% to 47%: Turning a Failing Feature Into Core Value',
    company: 'Setare Aval',
    companyDetail: 'SetareYek fintech app',
    cardStat: '6%→47% bill payment share growth',
    chips: ['fintech', 'user research', 'growth'],
    readTime: '10 min read',
    recap: {
      headline: "How I redesigned SetareYek's bill payment to grow its payment share from 6% to 47%",
      bullets: [
        'Sole designer; research found six frustrations, not one, so I reframed bill payment as an inventory of saved bills.',
        'Iteration 1 was rolled back after 24 hours (latency); iterations 2 and 3 fixed the architecture and the trust gaps.',
        'Payment share grew from 6% to 47% in 4.5 months; a self-proposed auto-referral feature added ~20K active users.',
      ],
    },
    summary: {
      problem:
        'Bill payment existed in SetareYek but carried only 6% of in-app payment volume. Users kept paying through banks, ATMs and other apps.',
      role: 'Sole designer, working with PM Ali YaseriPour. 4.5 months from design to peak adoption.',
      insight:
        'There was no single blocker but six frustrations: re-entering 29 digits every month, no proof for landlords, lost paper bills, no reminders, no history. Bill payment had to work like an inventory of saved bills.',
      decision:
        'Iteration 1 was rolled back after 24 hours because loading every live price was too slow. I rebuilt it around saved bills with “Update price”, then added landlord-verifiable receipts, due-date ordering and history, and tested it with users before development.',
      results: [
        { value: '6%→47%', label: 'bill payment share', how: 'Share of SetareYek in-app payment volume vs other payment categories' },
        { value: '~20K', label: 'new active users', how: 'From the self-proposed auto-referral feature, first 2 months' },
        { value: '4.5 mo', label: 'design to peak adoption', how: '2.5 months design and development, 2 months ramp' },
      ],
      jump: { research: '#discovery', solution: '#iter3', impact: '#impact' },
    },
    heroImage: { src: 'images/setare-yek-hero.png', alt: 'Diagram: the paper habits users already had (notebook of bill codes, reminders, photocopied receipts) mapped to the saved-bill inventory, due-date sorting and shareable receipts', altDe: 'Diagramm: die Papier-Gewohnheiten der Nutzer (Notizbuch mit Rechnungscodes, Erinnerungen, kopierte Belege) und ihre digitale Entsprechung: gespeicherte Rechnungen, Sortierung nach Fälligkeit, teilbare Belege', width: 1800, height: 1350 },
    de: { tag: 'Produktdesign & Wachstum', title: 'Von 6 % auf 47 %: Wie eine kaum genutzte Funktion zum Kernangebot wurde', cardStat: 'Anteil der Rechnungszahlungen von 6 % auf 47 % gesteigert', companyDetail: 'Fintech-App SetareYek', thumbValue: '6 % → 47 %', thumbLabel: 'Anteil der Rechnungszahlungen' },
    next: 'morph',
    midpointBefore: 'iter1',
  },
  {
    slug: 'morph',
    href: 'case-studies/morph-design-system.html',
    status: 'published',
    tag: 'Design Systems Leadership',
    title: 'Morph: Building the Most-Adopted RTL Design System on Figma Community',
    company: 'Setare Aval',
    companyDetail: 'Open source · CC BY 4.0',
    cardStat: '8,700+ designers have copied Morph from Figma Community, still growing four years after launch.',
    chips: ['design system', 'RTL', 'open source', 'leadership'],
    readTime: '7 min read',
    recap: {
      headline: 'How I co-led Morph, the most-adopted RTL design system on Figma Community',
      bullets: [
        'Co-led with the UX manager and managed 3 new hires personally, interviewing 40+ candidates.',
        "Built HSL-based theming before Figma had variables; the system mapped onto Figma's later abstractions cleanly.",
        '8,700+ designers globally have copied Morph; still growing four years after launch under CC BY 4.0.',
      ],
    },
    summary: {
      problem:
        'In 2019 the team worked in Adobe XD with painful handoff and no shared design language, and there was no serious Persian/RTL design system to start from.',
      role: 'Design System Lead, co-led with UX manager Hossein Mahmoudvand. I ran the architecture and hired and onboarded 3 junior designers.',
      insight:
        'RTL had to be the primary mode, not a mirrored afterthought, and colours defined in HSL could theme the whole system before Figma had variables.',
      decision:
        'HSL over RGB, cutting the Jalali calendar and clock from v1 to ship on time, and arguing for an open CC BY 4.0 licence so anyone could use it.',
      results: [
        { value: '8.7K+', label: 'designers using Morph', how: 'Copies on Figma Community, still growing' },
        { value: '677', label: 'hearts on Figma Community', how: 'Public file, plus 22 comments' },
        { value: '4,000+', label: 'icons shipped', how: 'Plus 864 buttons, 1,488 text fields, 240 modals' },
      ],
      jump: { research: '#origin', solution: '#decisions', impact: '#results' },
    },
    heroImage: { src: 'images/morph-hero.png', alt: 'Morph Design System cover from Figma Community: version 2.0, auto layout, multi-variational components', altDe: 'Titelbild des Morph-Designsystems aus der Figma Community: Version 2.0, Auto Layout, Komponenten mit vielen Varianten', width: 1440, height: 960 },
    de: { tag: 'Designsysteme & Führung', title: 'Morph: das meistgenutzte RTL-Designsystem in der Figma Community', cardStat: 'Mehr als 8.700 Designer haben Morph aus der Figma Community übernommen.', companyDetail: 'Open Source · CC BY 4.0', thumbValue: '8.700+', thumbLabel: 'Designer nutzen Morph' },
    next: 'divar',
    midpointBefore: 'decisions',
  },
  {
    slug: 'setare-aval',
    href: 'case-studies/setare-aval-engagement.html',
    status: 'published',
    tag: 'Retention & Growth',
    title: 'Turning One-Time Visitors into Lifelong Customers at Setare Aval',
    company: 'Setare Aval',
    companyDetail: 'Lifecycle and referral design',
    cardStat: 'Doubled retained revenue in 6 months with lifecycle messaging and a gamified referral journey.',
    chips: ['retention', 'growth'],
    readTime: '3 min read',
    heroImage: { src: 'images/setare-aval-interview-session.avif', alt: 'Setare Aval customer engagement interview session', width: 955, height: 1024 },
    summary: {
      problem: 'Growth had plateaued because the funnel leaked after the first purchase. Activation treated every user the same, and referral loops went unrewarded, so users churned after their first benefit.',
      role: 'End-to-end product designer, bridging product, marketing, customer success and engineering. Feb 2021 – Jan 2022.',
      insight: 'Users wanted tangible milestones, and high-intent cohorts responded to educational nudges more than to promotions.',
      decision: 'Lifecycle messaging by intent (explorers, earners, loyalists), a gamified referral journey with tiered rewards, and a growth guild with a 2-week experiment cadence.',
      results: [
        { value: '2×', label: 'retained revenue', how: 'Within 6 months of staged rollout' },
        { value: '+60K', label: 'daily active users', how: 'Referral program participants who became daily actives' },
      ],
      jump: { research: '#insights', solution: '#solution', impact: '#solution' },
    },
    recap: {
      headline: 'How lifecycle messaging and a gamified referral journey doubled retained revenue',
      bullets: [
        'Segmented activation by intent (explorers, earners, loyalists).',
        'Shipped a gamified referral journey with tiered rewards.',
        'Set up a cross-functional growth guild with a 2-week experiment cadence.',
      ],
    },
    de: { tag: 'Bindung & Wachstum', title: 'Aus Einmalkunden werden Stammkunden bei Setare Aval', cardStat: 'Wiederkehrender Umsatz in 6 Monaten verdoppelt, durch Lifecycle-Kommunikation und ein spielerisches Empfehlungsprogramm.', companyDetail: 'Lifecycle- und Empfehlungsdesign' },
    next: 'divar',
  },
  {
    slug: 'portfolio',
    href: 'case-studies/portfolio-as-a-product.html',
    status: 'published',
    tag: 'Product thinking · Analytics',
    title: 'Designing My Portfolio Like a Product',
    company: 'This portfolio',
    companyDetail: 'Research with Microsoft Clarity',
    cardStat: '21 days of visitor data showed people read one screen and leave. I redesigned the site for a 60-second reader.',
    chips: ['analytics', 'UX research', 'redesign'],
    readTime: '6 min read',
    recap: {
      headline: 'What 21 days of real visitor data taught me about my own portfolio',
      bullets: [
        'Clarity showed 1.08 pages per session and 80% of desktop readers leaving the Divar case study before 10% of the page.',
        'Hero tags looked clickable but were not, and Quick Recaps contradicted the case studies.',
        'I fixed measurement and trust first, then rebuilt the case studies around a 60-second summary.',
      ],
    },
    summary: {
      problem:
        'My portfolio has one job: get a hiring manager in the EU to invite me to an interview. In 21 days, 75 sessions produced 1 contact click and 1 CV download.',
      role: 'Product owner, designer, front-end builder and researcher, using Microsoft Clarity for heatmaps, scroll maps and recordings.',
      insight:
        'I wrote deep case studies for a reader with 10 minutes; my real reader has about one. They arrive on a case study from a link, read one screen and leave.',
      decision:
        'Treat the portfolio as a product: fix measurement first, then trust leaks and dead clicks, then put a 60-second summary and a next step on every case study.',
      results: [
        { value: '1.08', label: 'pages per session (baseline)', how: 'Clarity, 7–28 Nov 2026, 75 sessions' },
        { value: '80%', label: 'left Divar before 10% (desktop)', how: 'Clarity scroll map, 15 desktop views' },
        { value: '2 of 75', label: 'sessions with contact or CV', how: 'Target after redesign: 8% of sessions' },
      ],
      jump: { research: '#measuring', solution: '#changes', impact: '#results' },
    },
    summaryDe: {
      problem:
        'Mein Portfolio hat eine Aufgabe: Hiring Manager in der EU sollen mich zu einem Gespräch einladen. In 21 Tagen führten 75 Sitzungen zu 1 Kontaktklick und 1 Lebenslauf-Download.',
      role: 'Product Owner, Designer, Frontend-Entwickler und Researcher, mit Microsoft Clarity für Heatmaps, Scroll-Maps und Aufzeichnungen.',
      insight:
        'Ich hatte ausführliche Fallstudien für Leser mit 10 Minuten geschrieben; meine echten Leser haben etwa eine. Sie kommen über einen Link direkt auf eine Fallstudie, lesen einen Bildschirm und gehen.',
      decision:
        'Das Portfolio wie ein Produkt behandeln: zuerst die Messung reparieren, dann Widersprüche und tote Klicks beheben, dann jede Fallstudie mit einer 60-Sekunden-Zusammenfassung und einem klaren nächsten Schritt beginnen.',
      results: [
        { value: '1,08', label: 'Seiten pro Sitzung (Ausgangswert)', how: 'Clarity, 7.–28. Nov. 2026, 75 Sitzungen' },
        { value: '80 %', label: 'verließen Divar vor 10 % (Desktop)', how: 'Clarity-Scroll-Map, 15 Desktop-Aufrufe' },
        { value: '2 von 75', label: 'Sitzungen mit Kontakt oder Lebenslauf', how: 'Ziel nach dem Redesign: 8 % der Sitzungen' },
      ],
      jump: { research: '#measuring', solution: '#changes', impact: '#results' },
    },
    heroImage: { src: 'images/portfolio/chart-01-scroll-dropoff.png', alt: 'Chart: scroll drop-off by page. Most desktop readers leave the case studies on the first screen.', altDe: 'Diagramm: Scroll-Abbruch je Seite. Die meisten Desktop-Leser verlassen die Fallstudien auf dem ersten Bildschirm.', width: 1797, height: 1152 },
    de: { tag: 'Produktdenken · Analyse', title: 'Mein Portfolio als Produkt gestaltet', cardStat: '21 Tage Besucherdaten zeigten: Besucher lesen einen Bildschirm und gehen. Ich habe die Website für Leser mit 60 Sekunden neu gestaltet.', companyDetail: 'Analyse mit Microsoft Clarity' },
    next: 'divar',
  },
  {
    slug: 'bimebazar',
    href: '',
    status: 'nda',
    tag: 'SQL Cohort Analysis',
    title: 'Reversing a Cost-Cutting Decision with SQL Cohort Analysis',
    company: 'BimeBazar',
    companyDetail: 'Analyst work, presented to leadership',
    cardStat: 'A cohort analysis showed that stopping physical insurance letters cost 6 points of renewal (34% vs 28%). Leadership reversed the decision.',
    chips: ['SQL', 'retention', 'NDA'],
    recap: {
      headline: 'How a cohort analysis showed that cutting physical letters cost 6 points of renewal',
      bullets: [
        'Company wanted to reduce costs by motivating users to skip physical receipts.',
        'My SQL cohort analysis found a 6-percentage-point renewal gap (34% vs 28%) for customers who stopped receiving them.',
        'I presented the findings to leadership, who reversed the decision.',
      ],
    },
    de: { tag: 'SQL-Kohortenanalyse', title: 'Eine Sparmaßnahme mit SQL-Kohortenanalyse rückgängig gemacht', cardStat: 'Ohne gedruckte Versicherungsbriefe sank die Verlängerungsquote um 6 Prozentpunkte (34 % vs. 28 %). Die Geschäftsführung nahm die Entscheidung zurück.', companyDetail: 'Analyse, der Geschäftsführung präsentiert' },
    next: 'divar',
  },
];

export const bySlug = (slug: string) => {
  const cs = caseStudies.find((c) => c.slug === slug);
  if (!cs) throw new Error(`Unknown case study: ${slug}`);
  return cs;
};
