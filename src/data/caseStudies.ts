// One number, one source: home cards, Quick Recaps, 60-second summaries and "next case study"
// links all read from here. Change a number here and it changes everywhere.

export interface Result { value: string; label: string; how: string }

export interface CaseStudy {
  slug: string;
  href: string; // path inside the site
  status: 'published' | 'locked'; // locked: password page, no Quick Recap, never a "next" case
  tag: string;
  title: string;
  company: string;
  companyDetail: string;
  cardStat: string;
  /** Card labels: what field it is in, then what I did. German labels: tagsDe below. */
  tags: { domain: string[]; skills: string[] };
  readTime?: string;
  recap?: { headline: string; bullets: string[] };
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
  de?: { tag: string; title: string; cardStat: string; companyDetail: string; company?: string; thumbValue?: string; thumbLabel?: string };
  midpointBefore?: string; // id of the section the midpoint "next case study" card goes before
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'leitner',
    href: 'case-studies/german-learning-app.html',
    status: 'published',
    tag: 'AI and Code',
    title: 'I Built a German Learning App with AI Agents',
    company: 'DaF Leitner Box',
    companyDetail: 'Open-source web app',
    cardStat: 'A live React app with 3,420 words and 60 stories, in a repository set up so AI agents can work in it safely.',
    tags: { domain: ['EdTech'], skills: ['Product Builder', 'AI Agents', 'React and Supabase'] },
    readTime: '3 min read',
    recap: {
      headline: 'How I designed and built a live German learning app with AI agents',
      bullets: [
        'Live and open source: 3,420 words on spaced repetition and 60 graded stories.',
        'Agents work inside written rules, a component gallery, and tests on every pull request.',
        '35 people registered, 23 reviewed at least once, and 4 were active in the last 30 days.',
      ],
    },
    summary: {
      problem: 'My German class had 3,420 words to learn and no single place to review them.',
      role: 'Designer, builder and product owner. I built it with Claude, from the database to the interface.',
      insight: 'AI agents write code quickly. What they need from me is clear limits: what they may change, what to reuse and how their work is checked.',
      decision: 'I put those limits in the repository: written rules, a gallery of shared components, tests on every pull request, and no release without my explicit approval.',
      results: [
        { value: '3,420', label: 'words, plus 60 stories', how: 'Live in the app, on spaced repetition' },
        { value: '35', label: 'registered learners', how: '23 reviewed at least once, December 2026' },
        { value: '4', label: 'active in the last 30 days', how: 'Mostly friends, not the target users yet' },
      ],
      jump: { research: '#why', solution: '#agents', impact: '#numbers' },
    },
    heroImage: { src: 'images/leitner-hero.png', alt: 'The Stories page of DaF Leitner Box, as a visitor sees it without signing in', width: 1600, height: 1000 },
    de: { tag: 'KI und Code', title: 'Eine Deutsch-Lern-App, gebaut mit KI-Agenten', cardStat: 'Eine laufende React-App mit 3.420 Wörtern und 60 Geschichten, in einem Repository, in dem KI-Agenten sicher arbeiten können.', companyDetail: 'Open-Source-Web-App' },
    next: 'setare-yek',
  },
  {
    slug: 'sds',
    href: 'case-studies/shoraka-design-system.html',
    status: 'published',
    tag: 'Design Systems and AI',
    title: 'A Design System That Writes Its Own Release Notes',
    company: 'BimeBazar',
    companyDetail: 'Shoraka Design System',
    cardStat: 'A token-driven system with light and dark themes, and an AI agent that compares the Figma file and drafts each release note.',
    tags: { domain: ['Insurance', 'B2B'], skills: ['Design Systems', 'Figma Variables', 'AI Agents'] },
    readTime: '3 min read',
    recap: {
      headline: 'How an AI agent I wrote keeps our design system documented',
      bullets: [
        'Built on Figma Variables, with light and dark themes for desktop, tablet and mobile.',
        'The agent compares the live file with its last snapshot, flags breaking changes and drafts the note.',
        'It asks when it does not know why something changed, and waits for my confirmation.',
      ],
    },
    summary: {
      problem: 'Design changes were written as notes above each component. Front-end developers had to check them one by one, still missed some, and design and code drifted apart.',
      role: 'I own the Shoraka Design System end to end, and I wrote the agent.',
      insight: 'Notes only show what someone remembered to write. Comparing the whole file shows what changed, and the agent asks me why.',
      decision: 'The agent keeps its own snapshots, matches items by permanent ID, flags breaking changes and drafts the note. Nothing counts as released until I confirm it.',
      results: [
        { value: '373', label: 'design variables', how: 'In 6 collections, September 2026 export' },
        { value: '793', label: 'components compared', how: 'Per run, down to properties inside each variant' },
        { value: '0', label: 'false differences', how: 'Two runs on an unchanged file' },
      ],
      jump: { research: '#problem', solution: '#agent', impact: '#note' },
    },
    heroImage: { src: 'images/sds-hero.png', alt: 'Diagram: the agent compares the saved snapshot with the live Figma file, asks one question, and drafts a release note', width: 1600, height: 1000 },
    de: { tag: 'Designsysteme und KI', title: 'Ein Designsystem, das seine Release Notes selbst schreibt', cardStat: 'Ein tokenbasiertes System mit hellem und dunklem Theme und ein KI-Agent, der die Figma-Datei vergleicht und jede Release Note entwirft.', companyDetail: 'Shoraka Design System' },
    next: 'divar',
  },
  {
    slug: 'crm',
    href: 'case-studies/partner-crm.html',
    status: 'published',
    tag: 'Product Ownership · B2B',
    title: 'From Designer to Product Manager of a Partner CRM',
    company: 'BimeBazar',
    companyDetail: 'Customer Management module',
    cardStat: 'I wrote the PRD, the business rules and the launch dashboard for a CRM that insurance partners use. Launched in December 2026.',
    tags: { domain: ['Insurance', 'B2B'], skills: ['Business Rules', 'PRD', 'Analytics'] },
    readTime: '3 min read',
    recap: {
      headline: 'How I took a partner CRM from support complaints to launch as its product manager',
      bullets: [
        'About 15% of partner reports were about customers and their records.',
        'I wrote the PRD and its business rules before designing the screens, and split the work into phases.',
        'Launched in December 2026. The dashboard has a baseline; results are not in yet.',
      ],
    },
    summary: {
      problem: 'Insurance partners could not see their customers in one place. Details were scattered across orders, and partners kept their own lists outside the portal.',
      role: 'Product manager and design lead: PRD, business rules, Jira tasks, and alignment between design, engineering and QA.',
      insight: 'The product had no idea of “a customer”, only orders. A new page on top of that would not have fixed anything.',
      decision: 'Rules before screens, and data before the menu: every partner should find their past customers already there on day one.',
      results: [
        { value: '~15%', label: 'of partner reports', how: 'Were about customers and their records. Keyword count, about six months' },
        { value: '5', label: 'expectations to test', how: 'Each compared with a baseline from before launch' },
        { value: 'Jan 2027', label: 'first renewal numbers', how: 'Launched December 2026, no result claimed yet' },
      ],
      jump: { research: '#evidence', solution: '#rules', impact: '#measuring' },
    },
    heroImage: { src: 'images/crm-hero.png', alt: 'Simplified drawing of a customer profile with contact details, policies and notes, using invented data', width: 1600, height: 1000 },
    de: { tag: 'Produktverantwortung · B2B', title: 'Vom Designer zum Produktmanager eines Partner-CRM', cardStat: 'PRD, Geschäftsregeln und Launch-Dashboard für ein CRM, mit dem Versicherungspartner arbeiten. Launch im Dezember 2026.', companyDetail: 'Modul Kundenverwaltung' },
    next: 'leitner',
  },
  {
    slug: 'divar',
    href: 'case-studies/divar-secure-call.html',
    status: 'published',
    tag: 'Trust & Safety',
    title: 'The Story of Reducing Harassment by 60%',
    company: 'Divar',
    companyDetail: 'Classified ads marketplace',
    cardStat: 'A feature used by 1.2 million users per week',
    tags: { domain: ['Marketplace', 'Trust and Safety'], skills: ['UX Research', 'SQL', 'Piloting'] },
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
      role: 'UX Designer, the only designer on the project, with a product manager and the dev team. May–June 2023.',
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
    next: 'morph',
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
    tags: { domain: ['Fintech'], skills: ['Product Design', 'User Research', 'Usability Testing'] },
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
    next: 'sds',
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
    cardStat: '9,000+ designers have copied Morph from Figma Community, still growing four years after launch.',
    tags: { domain: ['Open Source'], skills: ['Design Systems', 'RTL', 'Accessibility', 'Hiring'] },
    readTime: '7 min read',
    recap: {
      headline: 'How I co-led Morph, the most-adopted RTL design system on Figma Community',
      bullets: [
        'Co-led with the UX manager and managed 4 new hires personally, interviewing 40+ candidates.',
        "Built HSL-based theming before Figma had variables; the system mapped onto Figma's later abstractions cleanly.",
        '9,000+ designers globally have copied Morph; still growing four years after launch under CC BY 4.0.',
      ],
    },
    summary: {
      problem:
        'In 2019 the team worked in Adobe XD with painful handoff and no shared design language, and there was no serious Persian/RTL design system to start from.',
      role: 'Design System Lead, co-led with UX manager Hossein Mahmoudvand. I ran the architecture and hired and onboarded 4 junior designers.',
      insight:
        'RTL had to be the primary mode, not a mirrored afterthought, and colours defined in HSL could theme the whole system before Figma had variables.',
      decision:
        'HSL over RGB, cutting the Jalali calendar and clock from v1 to ship on time, and arguing for an open CC BY 4.0 licence so anyone could use it.',
      results: [
        { value: '9K+', label: 'designers using Morph', how: 'Copies on Figma Community, still growing' },
        { value: '692', label: 'hearts on Figma Community', how: 'Public file, plus 22 comments' },
        { value: '4,000+', label: 'icons shipped', how: 'Plus 864 buttons, 1,488 text fields, 240 modals' },
      ],
      jump: { research: '#origin', solution: '#decisions', impact: '#results' },
    },
    heroImage: { src: 'images/morph-hero.png', alt: 'Morph Design System cover from Figma Community: version 2.0, auto layout, multi-variational components', altDe: 'Titelbild des Morph-Designsystems aus der Figma Community: Version 2.0, Auto Layout, Komponenten mit vielen Varianten', width: 1440, height: 960 },
    de: { tag: 'Designsysteme & Führung', title: 'Morph: das meistgenutzte RTL-Designsystem in der Figma Community', cardStat: 'Mehr als 9.000 Designer haben Morph aus der Figma Community übernommen.', companyDetail: 'Open Source · CC BY 4.0', thumbValue: '9.000+', thumbLabel: 'Designer nutzen Morph' },
    next: 'leitner',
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
    tags: { domain: ['Telecom', 'Fintech'], skills: ['Retention', 'Gamification', 'Lifecycle Messaging'] },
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
    next: 'leitner',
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
    tags: { domain: ['Personal Product'], skills: ['Web Analytics', 'Front-end with AI'] },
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
    de: { tag: 'Produktdenken · Analyse', title: 'Mein Portfolio als Produkt gestaltet', cardStat: '21 Tage Besucherdaten zeigten: Besucher lesen einen Bildschirm und gehen. Ich habe die Website für Leser mit 60 Sekunden neu gestaltet.', companyDetail: 'Analyse mit Microsoft Clarity', company: 'Dieses Portfolio' },
    next: 'leitner',
  },
  {
    // Under NDA. This repository is public: keep numbers, summary and page text out of it.
    // The page is encrypted with scripts/lock-case.mjs.
    slug: 'retention',
    href: 'case-studies/retention-analysis.html',
    status: 'locked',
    tag: 'SQL Cohort Analysis',
    title: 'A Retention Analysis That Changed a Leadership Decision',
    company: 'BimeBazar',
    companyDetail: '',
    cardStat: '',
    tags: { domain: ['Insurance'], skills: ['SQL', 'Cohort Analysis'] },
    heroImage: { src: 'images/locked-cover.jpg', alt: '', width: 1600, height: 1000 },
    de: { tag: 'SQL-Kohortenanalyse', title: 'Eine Analyse zur Kundenbindung, die eine Entscheidung der Geschäftsführung änderte', cardStat: '', companyDetail: '' },
    next: 'leitner',
  },
];

/** German labels for `tags`. A label that is the same in both languages is left out. */
export const tagsDe: Record<string, string> = {
  'AI Agents': 'KI-Agenten',
  'React and Supabase': 'React und Supabase',
  Insurance: 'Versicherung',
  'Design Systems': 'Designsysteme',
  'Figma Variables': 'Figma-Variablen',
  'Business Rules': 'Geschäftsregeln',
  Analytics: 'Analyse',
  Marketplace: 'Marktplatz',
  'UX Research': 'UX-Forschung',
  Piloting: 'Pilotierung',
  'Product Design': 'Produktdesign',
  'User Research': 'Nutzerforschung',
  'Usability Testing': 'Usability-Tests',
  Accessibility: 'Barrierefreiheit',
  Hiring: 'Recruiting',
  Telecom: 'Mobilfunk',
  Retention: 'Kundenbindung',
  'Lifecycle Messaging': 'Lifecycle-Messaging',
  'Personal Product': 'Eigenes Produkt',
  'Web Analytics': 'Webanalyse',
  'Front-end with AI': 'Frontend mit KI',
  'Cohort Analysis': 'Kohortenanalyse',
};

export const bySlug = (slug: string) => {
  const cs = caseStudies.find((c) => c.slug === slug);
  if (!cs) throw new Error(`Unknown case study: ${slug}`);
  return cs;
};
