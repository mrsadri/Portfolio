// UI strings for the shared layout (header, footer, modals). Page content lives in the pages.
export type Lang = 'en' | 'de';

export const ui = {
  en: {
    skip: 'Skip to main content',
    nav: { home: 'Home', story: 'My Story', work: 'Case Studies', contact: 'Contact', resume: 'Resume' },
    navLabel: 'Main navigation',
    navigate: 'Navigate',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    theme: 'Dark mode',
    themeTitle: 'Toggle dark/light mode',
    langSwitch: 'Deutsch',
    langSwitchShort: 'DE',
    langSwitchTitle: 'Diese Seite auf Deutsch',
    langMissing: 'Keine deutsche Version dieser Seite: zur deutschen Startseite',
    footer: '© 2026 Masih Sadri. Built from scratch by Masih.',
    privacy: 'Privacy',
    mentoring: 'Mentoring',
    imprint: null as string | null,
    modalTitle: "Let's connect",
    modalDesc: 'Book a 20-minute intro call on Google Meet, or email me. I usually reply within 24–48 hours.',
    modalCall: 'Book a 20-min call',
    modalEmail: 'Email me',
    copyEmail: 'Copy email address',
    copied: 'Copied',
    modalAlt: 'Or use',
    close: 'Close',
    consentText: 'May I use Microsoft Clarity, with cookies, to see how this site is used? It loads only if you accept.',
    consentAccept: 'Accept',
    consentDecline: 'Decline',
    consentMore: 'Privacy',
  },
  de: {
    skip: 'Zum Inhalt springen',
    nav: { home: 'Start', story: 'Über mich (EN)', work: 'Fallstudien', contact: 'Kontakt', resume: 'Lebenslauf' },
    navLabel: 'Hauptnavigation',
    navigate: 'Navigation',
    openMenu: 'Menü öffnen',
    closeMenu: 'Menü schließen',
    theme: 'Dunkelmodus',
    themeTitle: 'Hell/Dunkel umschalten',
    langSwitch: 'English',
    langSwitchShort: 'EN',
    langSwitchTitle: 'This page in English',
    langMissing: 'This page in English',
    footer: '© 2026 Masih Sadri. Von Masih selbst gebaut.',
    privacy: 'Datenschutz',
    mentoring: 'Mentoring',
    imprint: 'Impressum',
    modalTitle: 'Kontakt',
    modalDesc: 'Buchen Sie ein 20-minütiges Kennenlerngespräch per Google Meet oder schreiben Sie mir. Ich antworte in der Regel innerhalb von 24–48 Stunden.',
    modalCall: '20-Min.-Gespräch buchen',
    modalEmail: 'E-Mail schreiben',
    copyEmail: 'E-Mail-Adresse kopieren',
    copied: 'Kopiert',
    modalAlt: 'Oder über',
    close: 'Schließen',
    consentText: 'Darf ich mit Microsoft Clarity und Cookies auswerten, wie diese Website genutzt wird? Es wird nur geladen, wenn Sie zustimmen.',
    consentAccept: 'Akzeptieren',
    consentDecline: 'Ablehnen',
    consentMore: 'Datenschutz',
  },
} as const;

/**
 * Pages that exist in both languages: English path -> German path.
 * Pages missing here have no German version yet; the switcher then goes to the German home page.
 */
export const translations: Record<string, string> = {
  '': 'de/',
  'resume.html': 'de/resume.html',
  'contact.html': 'de/contact.html',
  'mentoring.html': 'de/mentoring.html',
  'privacy.html': 'de/datenschutz.html',
  'case-studies/portfolio-as-a-product.html': 'de/case-studies/portfolio-as-a-product.html',
};

export function alternateFor(path: string, lang: Lang): { href: string; exists: boolean } {
  if (lang === 'en') {
    const de = translations[path];
    return de !== undefined ? { href: de, exists: true } : { href: 'de/', exists: false };
  }
  const en = Object.keys(translations).find((k) => translations[k] === path);
  return en !== undefined ? { href: en, exists: true } : { href: '', exists: false };
}
