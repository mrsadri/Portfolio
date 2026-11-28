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
  title: 'Senior Product Designer',
  email: 'sadrimasih@gmail.com',
  linkedin: { label: 'linkedin.com/in/msadri', href: 'https://www.linkedin.com/in/msadri/' },
  portfolio: { label: 'mrsadri.github.io/Portfolio', href: SITE },
  figma: { label: 'Figma Community', href: 'https://www.figma.com/@msadri' },
  phone: { label: '+98 912 565 4675', href: 'tel:+989125654675', note: 'WhatsApp' },
  telegram: { label: '@masihsadri', href: 'https://t.me/masihsadri' },
  location: 'Yerevan, Armenia',
  availability: 'Relocating to Germany · also open to Austria, the EU and the UK',
  permit: 'Work permit via the EU Blue Card (needs a job offer; no sponsorship fees for the employer)',
  summary:
    'Senior Product Designer with **7+ years** building trust, safety, and conversion experiences for digital products at regional consumer scale (**50M+ users**). I work end-to-end across research, design, and usability testing, and validate decisions with my own **SQL and behavioural analysis**. Domain depth across fintech, marketplaces, classifieds, and insurance. Co-led an open-source design system (Morph) adopted by **8.7K+ designers globally**.',

  experience: [
    {
      company: 'BimeBazar',
      context: 'B2B/B2B2C insurance marketplace · Nationwide scale',
      about: 'Main designer across the B2B product lines; reports to the PM and the business line manager.',
      role: 'Senior Product Designer (B2B/B2B2C)',
      type: 'Remote, full-time',
      period: 'Aug 2025 – Present',
      highlights: [
        { theme: 'Retention Analysis', text: 'Conducted SQL cohort analysis on the renewal pipeline; identified a **6-percentage-point gap (34% vs 28%)** caused by discontinuing physical insurance letters. Presented findings to leadership; the cost-cutting decision was reversed despite the $0.50–$1/customer mailing cost, given the $4/customer re-engagement spend it offset.' },
        { theme: 'Campaign Design', text: 'Designed a gamified Wheel of Fortune campaign end-to-end (strategic brief → final-pixel delivery); **28% sales lift** across two run-cycles during peak car-insurance renewal seasons (Q4 2025 + Feb 2026).' },
        { theme: 'AI-Driven Efficiency', text: 'Architected and shipped a comprehensive digital Brand Book using AI-assisted workflows (Claude, Cursor); deployed as a documented public reference on GitHub.' },
        { theme: 'End-to-End Ownership', text: 'Sole designer across both B2B and B2B2C product lines; runs discovery, stakeholder workshops, contextual inquiry, and design alignment with cross-functional teams.' },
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
      role: 'Senior UX Designer',
      type: 'Hybrid, full-time',
      period: 'Apr 2022 – Sep 2024',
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
        { theme: 'Market Share', text: 'Solo designer on the bill payment redesign; grew payment share **from 6% to 47%** of internal payment volume in 4.5 months across 3 design iterations and 2 weeks of solo usability testing. Reframed bill payment from a transaction to an inventory system after mapping 6 distinct user frustrations.', link: { label: 'case study', href: SITE + 'case-studies/setare-yek-bill-payment.html' } },
        { theme: 'Growth Features', text: 'Self-proposed two growth features outside the PM brief: family package visibility and gift-payment auto-referral. Auto-referral acquired **~20,000 new active users** in the first 2 months (~1 in 3 referral conversion).' },
        { theme: 'Design System', text: 'Co-led Morph Design System: RTL-first, HSL-based theming (before Figma had variables), accessibility-tested on every component. Open-sourced under CC BY 4.0; **8.7K+ designers** have adopted it on Figma Community, still growing four years after launch. Hired and onboarded 3 junior designers from 40+ candidates.', link: { label: 'case study', href: SITE + 'case-studies/morph-design-system.html' } },
      ],
    },
  ] as Job[],

  teaching: [
    { org: 'MarziUXD', role: 'Product Design Mentor', type: 'Remote (Barcelona)', period: 'Dec 2024 – Present', text: 'Mentored 90+ designers on UI fundamentals, Figma workflows, and defending design decisions in stakeholder reviews.' },
    { org: 'Rahnema College', role: 'Design Mentor / Course Instructor', type: 'Seasonal', period: '2022 – Present', text: 'Twice awarded Top Course Instructor for bridging theory and industry practice; mentored 200+ designers using gamified pedagogy.' },
  ],

  skills: [
    { title: 'Design Craft', items: ['Figma', 'Framer', 'Interaction Design', 'Responsive UI', 'Design Systems', 'Brand Systems', 'Typography', 'Prototyping'] },
    { title: 'Discovery & Research', items: ['User Research', 'Usability Testing', 'Contextual Inquiry', 'Funnel Analysis', 'A/B Testing', 'Stakeholder Workshops', 'Journey Mapping', 'Service Design'] },
    { title: 'Data & Analysis', items: ['SQL', 'Microsoft Clarity', 'Google Analytics', 'Hotjar', 'Python (Basic)', 'Cohort Analysis'] },
    { title: 'Accessibility', items: ['WCAG-Aware Practice', 'a11y Plugin Testing', 'Screen Reader & Tab Order', 'Contrast & HSL Theming'] },
    { title: 'Domain Depth', items: ['Trust & Safety', 'Privacy-First Design', 'Conversion Optimisation', 'Fintech', 'Marketplace', 'Insurance'] },
    { title: 'Languages', items: ['English — C1 (IELTS 7.5 speaking)', 'German — B1 (ÖSD, Feb 2027)', 'Persian — Native'] },
  ],

  recognition: [
    { theme: 'Harassment Reduction', text: '60% fewer harassment reports; Secure Call System used by 1.2M users every week.' },
    { theme: 'Morph Design System', text: '8.7K+ adoptions on Figma Community, 677 hearts; adopted unofficially by other regional companies including Blu Bank.' },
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
