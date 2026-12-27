// The resume, once. Feeds /resume.html (web) and /cv.html, which is printed to
// Masih-Sadri-Resume.pdf on every build (scripts/build-cv-pdf.mjs).
// Change a fact here and both the page and the PDF change.

export interface Highlight { theme: string; text: string; link?: { label: string; href: string } }
export interface Job {
  company: string;
  context: string;
  about?: string;
  role: string;
  type: string;
  period: string;
  highlights: Highlight[];
}

const SITE = 'https://mrsadri.github.io/Portfolio/';

export const resume = {
  name: 'Masih Sadri',
  title: 'Design Lead',
  email: 'sadrimasih@gmail.com',
  linkedin: { label: 'linkedin.com/in/msadri', href: 'https://www.linkedin.com/in/msadri/' },
  portfolio: { label: 'mrsadri.github.io/Portfolio', href: SITE },
  figma: { label: 'Figma Community', href: 'https://www.figma.com/@msadri' },
  phone: { label: '+98 912 565 4675', href: 'tel:+989125654675', note: 'WhatsApp' },
  telegram: { label: '@masihsadri', href: 'https://t.me/masihsadri' },
  availability: 'Relocating to Germany · also open to Austria, the EU and the UK · 4 weeks notice',
  permit: 'EU Blue Card route. My degree is listed as equivalent in anabin. I need a job offer.',
  summary:
    'Design lead with **7+ years** shipping to real users at regional consumer scale: **53M+ annual users** at a classifieds platform and 2.8M+ installs in fintech, across B2C, B2B and B2B2C. I lead a design team, own a product area as its PM, and do my own **product analytics in SQL**. I came into design from iOS development and project management, so I run delivery with engineering myself. Co-led Morph, an open-source design system used by **9K+ designers**.',

  experience: [
    {
      company: 'BimeBazar',
      context: 'Insurance marketplace · B2B and B2B2C · Nationwide scale',
      about: 'Design lead for Shoraka, the B2B portal for insurance sales partners. Promoted to Design Lead in Dec 2026 after joining as Senior Product Designer.',
      role: 'Design Lead, B2B and B2B2C',
      type: 'Remote, full-time',
      period: 'Aug 2025 – Present',
      highlights: [
        { theme: 'Team Leadership', text: 'Lead **two designers**, with a monthly review for each on the 15-competency, 7-level ladder I wrote. One was promoted **from junior to mid level in 4 months**. Hired a senior and a junior designer and wrote their 90-day onboarding program.' },
        { theme: 'Design System', text: 'Own the Shoraka Design System end to end: token-driven on Figma Variables with theme modes, versioned by an **AI agent I wrote** that diffs the live Figma file and drafts the release note.', link: { label: 'case study', href: SITE + 'case-studies/shoraka-design-system.html' } },
        { theme: 'Product Ownership', text: 'Official PM for Customer Management, the partner CRM: wrote the PRD, business rules and Jira tasks, and aligned design, engineering and QA. Launched in December 2026.', link: { label: 'case study', href: SITE + 'case-studies/partner-crm.html' } },
        { theme: 'Retention Analysis', text: 'Ran a SQL cohort analysis on renewals: **29% of customers who got a mailed policy renewed, against 25%** of those who did not. Took it to leadership, who reversed a decision to cut the mailing.', link: { label: 'case study', href: SITE + 'case-studies/retention-analysis.html' } },
        { theme: 'Dashboards', text: 'Build and own the Metabase dashboards that product, operations and business teams decide with, from partner wallets to sales health.' },
        { theme: 'Payments, Loyalty and Renewals', text: 'Designed and shipped partner payment, wallet and loyalty modules. A mini calendar of upcoming renewals raised renewals **12% in relative terms**, measured by the data team; **two in three active partners** played a gamified campaign in its 17-day run.' },
      ],
    },
    {
      company: 'Persol',
      context: 'B2B/B2C marketplace, early-stage growth',
      about: 'Early-stage marketplace for sourcing high-quality raw materials. Sole product designer.',
      role: 'Senior Product Designer',
      type: 'Hybrid, full-time',
      period: 'Oct 2024 – Aug 2025',
      highlights: [
        { theme: 'Funnel Optimization', text: 'Redesigned the sign-up flow through funnel analysis and discovery research; **1.8x increase in lead generation** within 3 months.' },
        { theme: 'Design System', text: 'Built the design system in Figma from scratch (component library, design tokens, documented handoff patterns), standardising UI across the product and reducing engineering rework.' },
      ],
    },
    {
      company: 'Divar',
      context: 'Leading regional classifieds platform · 53M+ annual users',
      about: 'Joined as UX Designer; Senior UX Designer from June 2023.',
      role: 'Senior UX Designer',
      type: 'Hybrid, full-time',
      period: 'Apr 2022 – Nov 2024',
      highlights: [
        { theme: 'Trust & Safety', text: 'Solo designer on the Secure Call System, a proxy-call infrastructure that protects sellers from harassment. Reduced harassment-tagged calls **60% (600 → 240/day)** within 8 weeks; **1.2M weekly users** now rely on it. Validated the hypothesis with SQL and a 1,000-seller behavioural sample.', link: { label: 'case study', href: SITE + 'case-studies/divar-secure-call.html' } },
        { theme: 'Search Experience', text: 'Designed the Nearby Cities search feature from concept to launch in 2 weeks; reduced search bounce rate **25%** with a phased nationwide rollout over 2 months.' },
        { theme: 'Agile Collaboration', text: 'Embedded in agile squads to facilitate design reviews, define interaction logic, and ship across responsive digital touchpoints.' },
      ],
    },
    {
      company: 'IR-MCI · Setare Aval',
      context: 'Tier-1 regional mobile telecom · Payment subsidiary · Nationwide scale',
      about: 'SetareYek fintech app: 2.8M+ installs (all app stores). Co-led the design system across a 4-person team.',
      role: 'Product Designer',
      type: 'On-site, full-time',
      period: 'Jun 2019 – Mar 2022',
      highlights: [
        { theme: 'Share of In-App Payments', text: 'Solo designer on the bill payment redesign; grew payment share **from 6% to 47%** of internal payment volume in 4.5 months across 3 design iterations and 2 weeks of solo usability testing. Reframed bill payment from a transaction to an inventory system after mapping 6 distinct user frustrations.', link: { label: 'case study', href: SITE + 'case-studies/setare-yek-bill-payment.html' } },
        { theme: 'Growth Features', text: 'Self-proposed two growth features outside the PM brief: family package visibility and gift-payment auto-referral. Auto-referral acquired **~20,000 new active users** in the first 2 months (~1 in 3 referral conversion).' },
        { theme: 'Design System', text: 'Co-led Morph Design System: RTL-first, HSL-based theming (before Figma had variables), accessibility-tested on every component. Open-sourced under CC BY 4.0; **9K+ designers** have adopted it on Figma Community, still growing four years after launch. Hired and onboarded 4 junior designers from 40+ candidates.', link: { label: 'case study', href: SITE + 'case-studies/morph-design-system.html' } },
      ],
    },
  ] as Job[],

  /** Separate from `experience`: the German resume points at experience rows by index. */
  projects: [
    { name: 'DaF Leitner Box', period: '2026', context: 'Open-source web app for learning German vocabulary · React, TypeScript, Supabase', text: 'Designed and built with Claude, from database to interface: **3,420 words** on spaced repetition and **60 graded stories**; 35 registered learners. Written rules for AI agents, a gallery of shared components, and unit, database and browser tests on every pull request.', links: [{ label: 'Live app', href: 'https://daf-leitner-box.vercel.app' }, { label: 'Code', href: 'https://github.com/mrsadri/daf-leitner-box' }] },
  ],

  teaching: [
    { org: 'MarziUXD', role: 'Product Design Mentor', type: 'Remote (Barcelona)', period: 'Dec 2024 – Jun 2026', text: 'Mentored 90+ designers on UI fundamentals, Figma workflows, and defending design decisions in stakeholder reviews.' },
    { org: 'Rahnema College', role: 'Design Mentor / Course Instructor', type: 'Seasonal', period: '2022 – Present', text: 'Twice awarded Top Course Instructor for bridging theory and industry practice; mentored 200+ designers using gamified pedagogy.' },
  ],

  skills: [
    { title: 'Design Craft', items: ['Figma', 'Framer', 'Interaction Design', 'Responsive UI', 'Design Systems', 'Brand Systems', 'Typography', 'Prototyping'] },
    { title: 'Discovery & Research', items: ['User Research', 'Usability Testing', 'Contextual Inquiry', 'Funnel Analysis', 'A/B Testing', 'Stakeholder Workshops', 'Journey Mapping', 'Service Design'] },
    { title: 'Data & Analysis', items: ['SQL', 'Metabase', 'Microsoft Clarity', 'Google Analytics', 'Hotjar', 'Python (Basic)', 'Cohort Analysis'] },
    { title: 'Code & AI', items: ['React and Supabase with AI', 'HTML, CSS', 'Git', 'Claude Code', 'Cursor', 'MCP and Figma MCP', 'Own Claude agents', 'Swift (earlier)'] },
    { title: 'Product', items: ['PRDs', 'Business Rules', 'Jira Backlog', 'Prioritisation', 'Stakeholder Alignment'] },
    { title: 'Accessibility', items: ['WCAG-Aware Practice', 'a11y Plugin Testing', 'Screen Reader & Tab Order', 'Contrast & HSL Theming'] },
    { title: 'Domain Depth', items: ['Trust & Safety', 'Privacy-First Design', 'Conversion Optimisation', 'Fintech', 'Marketplace', 'Insurance'] },
    { title: 'Languages', items: ['English: C1 (IELTS 7.0 overall, 2022)', 'German: learning, B1 level, exam in February 2027', 'Persian: native'] },
  ],

  recognition: [
    { theme: 'Harassment Reduction', text: '60% fewer harassment-tagged calls; Secure Call System used by 1.2M users every week.' },
    { theme: 'Morph Design System', text: '9K+ adoptions on Figma Community, 692 hearts; adopted unofficially by other regional companies including Blu Bank.' },
    { theme: 'Bill Payment Growth', text: '6% → 47% of internal payment volume; verifiable through PM Ali YaseriPour reference.' },
    { theme: 'Rahnema College', text: 'Twice awarded Top Course Instructor.' },
  ],

  certifications: [
    { date: 'July 2025', name: 'Data Analysis BootCamp', issuer: 'Rahnema College', details: '170h · Data Preprocessing, Business Metrics, BI Tools, Introductory Python, A/B Testing.' },
    { date: 'July 2021', name: 'Conducting Usability Testing', issuer: 'Interaction Design Foundation' },
    { date: 'July 2019', name: 'UI/UX Design BootCamp', issuer: 'Rahnema College', details: '150h intensive bootcamp.' },
    { date: 'May 2019', name: 'Product Design and Advanced UX Design', issuer: 'Sharif University + University of Tehran', details: '98h dual-institution training.' },
  ],

  education: [
    { period: '2015 – 2018', title: 'BSc. in Project Management Engineering', institution: 'Payame Noor University' },
  ],
  background: 'Background in project management and iOS development.',
};

/** Turns **bold** markers into <strong> (input is trusted, from this file). */
export function md(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

// ── German version (same structure). Feeds /de/resume.html and Masih-Sadri-Lebenslauf.pdf.
export const resumeDe: typeof resume = {
  ...resume,
  title: 'Design Lead',
  phone: { ...resume.phone, note: 'WhatsApp' },
  availability: 'Umzug nach Deutschland geplant · auch offen für Österreich, die übrige EU und Großbritannien · Kündigungsfrist 4 Wochen',
  permit: 'Blaue Karte EU. Mein Abschluss ist laut anabin gleichwertig. Voraussetzung ist ein Jobangebot.',
  summary:
    'Design Lead mit **über 7 Jahren** Erfahrung mit Produkten großer Reichweite: **über 53 Mio. Nutzer pro Jahr** auf einer Kleinanzeigen-Plattform und 2,8 Mio. Installationen im Fintech, in B2C, B2B und B2B2C. Ich führe ein Designteam, verantworte einen Produktbereich als PM und mache meine **Produktanalysen in SQL** selbst. Mein Weg ins Design führte über iOS-Entwicklung und Projektmanagement. Mitverantwortlich für das Open-Source-Designsystem Morph, mit **über 9.000 Übernahmen**.',
  experience: [
    {
      company: 'BimeBazar',
      context: 'Versicherungsmarktplatz · B2B und B2B2C · landesweit',
      about: 'Design Lead für Shoraka, das B2B-Portal für Vertriebspartner. Einstieg als Senior Product Designer, seit Dez. 2026 Design Lead.',
      role: 'Design Lead, B2B und B2B2C',
      type: 'Remote, Vollzeit',
      period: 'Aug. 2025 – heute',
      highlights: [
        { theme: 'Teamführung', text: 'Führe ein **zweiköpfiges Designteam**, mit monatlichem Feedback auf Basis des von mir entwickelten Kompetenzmodells (15 Kompetenzen, 7 Stufen). Eine Person stieg **in 4 Monaten von Junior auf Mid-Level** auf. Zwei Personen eingestellt und ihr 90-Tage-Onboarding geschrieben.' },
        { theme: 'Designsystem', text: 'Verantworte das Shoraka Design System: Tokens auf Basis von Figma-Variablen mit Themes, versioniert von einem **selbst geschriebenen KI-Agenten**, der die Figma-Datei vergleicht und die Release Note entwirft.', link: { label: 'Fallstudie', href: resume.experience[0].highlights[1].link!.href } },
        { theme: 'Produktverantwortung', text: 'Produktmanager für das Partner-CRM: PRD, Geschäftsregeln und Jira-Aufgaben geschrieben, Design, Entwicklung und QA abgestimmt. Launch im Dezember 2026.', link: { label: 'Fallstudie', href: resume.experience[0].highlights[2].link!.href } },
        { theme: 'Kundenbindung', text: 'SQL-Kohortenanalyse der Vertragsverlängerungen: **29 % der Kunden mit zugeschickter Police verlängerten, ohne nur 25 %**. Die Geschäftsführung nahm daraufhin die Entscheidung zurück, den Versand einzustellen.', link: { label: 'Fallstudie', href: resume.experience[0].highlights[3].link!.href } },
        { theme: 'Dashboards', text: 'Baue und verantworte Metabase-Dashboards, mit denen Produkt, Operations und Business entscheiden.' },
        { theme: 'Zahlungen, Loyalität und Verlängerungen', text: 'Zahlungs-, Wallet- und Loyalitätsmodule für Partner gestaltet. Ein kleiner Verlängerungskalender steigerte die Verlängerungen **relativ um 12 %** (gemessen vom Datenteam); **zwei von drei aktiven Partnern** spielten bei einer 17-tägigen Kampagne mit.' },
      ],
    },
    {
      company: 'Persol',
      context: 'B2B/B2C-Marktplatz in früher Wachstumsphase',
      about: 'Junger Marktplatz für hochwertige Rohstoffe. Einziger Produktdesigner.',
      role: 'Senior Product Designer',
      type: 'Hybrid, Vollzeit',
      period: 'Okt. 2024 – Aug. 2025',
      highlights: [
        { theme: 'Funnel-Optimierung', text: 'Registrierung auf Basis von Funnel-Analyse und Nutzerforschung neu gestaltet; **1,8-mal so viele Leads** innerhalb von 3 Monaten.' },
        { theme: 'Designsystem', text: 'Designsystem in Figma von Grund auf aufgebaut (Komponentenbibliothek, Design Tokens, dokumentierte Übergaben); einheitliche Oberfläche im ganzen Produkt und weniger Nacharbeit in der Entwicklung.' },
      ],
    },
    {
      company: 'Divar',
      context: 'Führende Kleinanzeigen-Plattform der Region · über 53 Mio. Nutzer pro Jahr',
      about: 'Einstieg als UX Designer; ab Juni 2023 Senior UX Designer.',
      role: 'Senior UX Designer',
      type: 'Hybrid, Vollzeit',
      period: 'Apr. 2022 – Nov. 2024',
      highlights: [
        { theme: 'Trust & Safety', text: 'Einziger Designer des Secure-Call-Systems, einer Proxy-Anruf-Infrastruktur, die Verkäufer vor Belästigung schützt. Belästigungsanrufe innerhalb von 8 Wochen um **60 % gesenkt (600 → 240 pro Tag)**; **1,2 Mio. Nutzer pro Woche** verlassen sich heute darauf. Hypothese mit SQL und einer Verhaltensstichprobe von 1.000 Verkäufern validiert.', link: { label: 'Fallstudie', href: resume.experience[2].highlights[0].link!.href } },
        { theme: 'Suche', text: 'Die Suchfunktion „Städte in der Nähe“ in 2 Wochen vom Konzept bis zum Launch gestaltet; Absprungrate der Suche um **25 %** gesenkt, landesweiter Rollout in Phasen über 2 Monate.' },
        { theme: 'Agile Zusammenarbeit', text: 'In agilen Teams eingebunden: Design-Reviews moderiert, Interaktionslogik definiert und für responsive Kanäle ausgeliefert.' },
      ],
    },
    {
      company: 'IR-MCI · Setare Aval',
      context: 'Führender Mobilfunkanbieter der Region · Zahlungstochter · landesweit',
      about: 'Fintech-App SetareYek: über 2,8 Mio. Installationen (alle App-Stores). Designsystem in einem 4-köpfigen Team mitverantwortet.',
      role: 'Product Designer',
      type: 'Vor Ort, Vollzeit',
      period: 'Juni 2019 – März 2022',
      highlights: [
        { theme: 'Anteil an den In-App-Zahlungen', text: 'Alleiniger Designer beim Redesign der Rechnungszahlung: Anteil am internen Zahlungsvolumen in 4,5 Monaten **von 6 % auf 47 %** gesteigert, mit 3 Iterationen und 2 Wochen eigenen Usability-Tests. Nach der Analyse von 6 Nutzerproblemen wurde die Zahlung als Verwaltung gespeicherter Rechnungen neu gedacht.', link: { label: 'Fallstudie', href: resume.experience[3].highlights[0].link!.href } },
        { theme: 'Wachstumsfunktionen', text: 'Zwei Wachstumsfunktionen über das Briefing hinaus selbst vorgeschlagen: Übersicht über Familientarife und automatische Empfehlung bei Geschenkzahlungen. Letztere brachte in 2 Monaten **rund 20.000 neue aktive Nutzer** (etwa jede dritte Empfehlung konvertierte).' },
        { theme: 'Designsystem', text: 'Designsystem Morph mitverantwortet: RTL-first, Farbthemen auf HSL-Basis (vor Figma-Variablen), jede Komponente auf Barrierefreiheit getestet. Open Source unter CC BY 4.0; **über 9.000 Übernahmen** in der Figma Community. 4 Junior-Kräfte aus über 40 Bewerbungen eingestellt und eingearbeitet.', link: { label: 'Fallstudie', href: resume.experience[3].highlights[2].link!.href } },
      ],
    },
  ],
  projects: [
    { ...resume.projects[0], context: 'Open-Source-Web-App zum Deutschlernen · React, TypeScript, Supabase', text: 'Mit Claude entworfen und gebaut, von der Datenbank bis zur Oberfläche: **3.420 Wörter** mit Spaced Repetition und **60 Geschichten** nach Niveau; 35 registrierte Lernende. Schriftliche Regeln für KI-Agenten, eine Galerie gemeinsamer Komponenten sowie Unit-, Datenbank- und Browser-Tests bei jedem Pull Request.', links: [{ ...resume.projects[0].links[0], label: 'Live-App' }, resume.projects[0].links[1]] },
  ],
  teaching: [
    { org: 'MarziUXD', role: 'Mentor für Produktdesign', type: 'Remote (Barcelona)', period: 'Dez. 2024 – Juni 2026', text: 'Über 90 Mentees begleitet: UI-Grundlagen, Figma-Workflows und das Vertreten von Designentscheidungen gegenüber Stakeholdern.' },
    { org: 'Rahnema College', role: 'Design-Mentor / Kursleiter', type: 'saisonal', period: '2022 – heute', text: 'Zweimal als bester Kursleiter ausgezeichnet, weil ich Theorie und Praxis verbinde; über 200 Mentees mit spielerischen Lehrmethoden begleitet.' },
  ],
  skills: [
    { title: 'Gestaltung', items: ['Figma', 'Framer', 'Interaktionsdesign', 'Responsive UI', 'Designsysteme', 'Markensysteme', 'Typografie', 'Prototyping'] },
    { title: 'Discovery & Forschung', items: ['Nutzerforschung', 'Usability-Tests', 'Contextual Inquiry', 'Funnel-Analyse', 'A/B-Tests', 'Stakeholder-Workshops', 'Journey Mapping', 'Service Design'] },
    { title: 'Daten & Analyse', items: ['SQL', 'Metabase', 'Microsoft Clarity', 'Google Analytics', 'Hotjar', 'Python (Grundlagen)', 'Kohortenanalyse'] },
    { title: 'Code & KI', items: ['React und Supabase mit KI', 'HTML, CSS', 'Git', 'Claude Code', 'Cursor', 'MCP und Figma MCP', 'Eigene Claude-Agenten', 'Swift (früher)'] },
    { title: 'Produkt', items: ['PRDs', 'Geschäftsregeln', 'Jira-Backlog', 'Priorisierung', 'Stakeholder-Abstimmung'] },
    { title: 'Barrierefreiheit', items: ['Arbeit nach WCAG', 'Tests mit a11y-Plugins', 'Screenreader & Tab-Reihenfolge', 'Kontrast & HSL-Farbthemen'] },
    { title: 'Branchen', items: ['Trust & Safety', 'Privacy by Design', 'Conversion-Optimierung', 'Fintech', 'Marktplätze', 'Versicherungen'] },
    { title: 'Sprachen', items: ['Deutsch: im Lernen, Niveau B1, Prüfung im Februar 2027', 'Englisch: C1 (IELTS 7,0 gesamt, 2022)', 'Persisch: Muttersprache'] },
  ],
  recognition: [
    { theme: 'Weniger Belästigung', text: '60 % weniger als Belästigung markierte Anrufe; das Secure-Call-System nutzen jede Woche 1,2 Mio. Menschen.' },
    { theme: 'Designsystem Morph', text: 'Mehr als 9.000 Übernahmen in der Figma Community, 692 Likes; inoffiziell auch von Unternehmen der Region genutzt, darunter Blu Bank.' },
    { theme: 'Wachstum Rechnungszahlung', text: '6 % → 47 % des internen Zahlungsvolumens; bestätigt durch Referenz von PM Ali YaseriPour.' },
    { theme: 'Rahnema College', text: 'Zweimal als bester Kursleiter ausgezeichnet.' },
  ],
  certifications: [
    { date: 'Juli 2025', name: 'Data Analysis BootCamp', issuer: 'Rahnema College', details: '170 Std. · Datenaufbereitung, Business-Kennzahlen, BI-Tools, Python-Einführung, A/B-Tests.' },
    { date: 'Juli 2021', name: 'Conducting Usability Testing', issuer: 'Interaction Design Foundation' },
    { date: 'Juli 2019', name: 'UI/UX Design BootCamp', issuer: 'Rahnema College', details: '150 Std. Intensiv-Bootcamp.' },
    { date: 'Mai 2019', name: 'Product Design and Advanced UX Design', issuer: 'Sharif University + University of Tehran', details: '98 Std., gemeinsames Programm beider Universitäten.' },
  ],
  education: [
    { period: '2015 – 2018', title: 'Bachelor im Fach Ingenieurwesen für Projektmanagement', institution: 'Payame Noor University (anabin: H+, Abschluss „entspricht“ Bachelor)' },
  ],
  background: 'Hintergrund in Projektmanagement und iOS-Entwicklung.',
};

/** Section labels for the web resume and the PDF. */
export const resumeLabels = {
  en: { experience: 'Professional Experience', experienceShort: 'Experience', projects: 'Independent Product', teaching: 'Mentorship & Teaching', skills: 'Skills', recognition: 'Selected Recognition', certs: 'Certifications', certsEdu: 'Certifications & Education', education: 'Education', summary: 'Summary', languages: 'Languages: English C1 (IELTS 7.0 overall, 2022), German (learning, B1 level, exam in February 2027), Persian (native).', read: 'Read the', download: 'Download Resume (PDF)', downloadShort: 'Download PDF', pdf: 'Masih-Sadri-Resume.pdf', talkEyebrow: 'Open to Opportunities', talkTitle: "Let's Work Together", talkText: "Interested in bringing me onto your team? Let's discuss how I can help drive impact for your product.", talkCta: 'Get in Touch', contactHref: 'contact.html', telegram: 'Telegram' },
  de: { experience: 'Berufserfahrung', experienceShort: 'Berufserfahrung', projects: 'Eigenes Produkt', teaching: 'Mentoring & Lehre', skills: 'Kenntnisse', recognition: 'Auszeichnungen & Anerkennung', certs: 'Zertifikate', certsEdu: 'Zertifikate & Ausbildung', education: 'Ausbildung', summary: 'Profil', languages: 'Sprachen: Deutsch (im Lernen, Niveau B1, Prüfung im Februar 2027), Englisch C1 (IELTS 7,0 gesamt, 2022), Persisch (Muttersprache).', read: 'Zur', download: 'Lebenslauf herunterladen (PDF)', downloadShort: 'PDF herunterladen', pdf: 'Masih-Sadri-Lebenslauf.pdf', talkEyebrow: 'Offen für neue Aufgaben', talkTitle: 'Sprechen wir miteinander', talkText: 'Sie suchen Verstärkung für Ihr Team? Sprechen wir darüber, wie ich Ihr Produkt voranbringen kann.', talkCta: 'Kontakt aufnehmen', contactHref: 'de/contact.html', telegram: 'Telegram' },
} as const;

export const resumeFor = (lang: 'en' | 'de') => (lang === 'de' ? resumeDe : resume);
