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
    langMissing: 'Deutsche Version dieser Seite folgt – zur deutschen Startseite',
    footer: '© 2026 Masih Sadri. Built from scratch by Masih.',
    privacy: 'Privacy',
    imprint: null as string | null,
    modalTitle: "Let's connect",
    modalDesc: 'Email is the best way to reach me. I usually reply within 24–48 hours.',
    modalEmail: 'Email me',
    modalAlt: 'Or message me on LinkedIn or Telegram',
    close: 'Close',
    consentText: 'I use Microsoft Clarity to see how visitors use this site, so I can improve it. May it store cookies?',
    consentAccept: 'Accept',
    consentDecline: 'Decline',
    consentMore: 'Privacy',
  },
  de: {
    skip: 'Zum Inhalt springen',
    nav: { home: 'Start', story: 'Über mich', work: 'Fallstudien', contact: 'Kontakt', resume: 'Lebenslauf' },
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
    imprint: 'Impressum',
    modalTitle: 'Kontakt',
    modalDesc: 'Am besten erreichen Sie mich per E-Mail. Ich antworte in der Regel innerhalb von 24–48 Stunden.',
    modalEmail: 'E-Mail schreiben',
    modalAlt: 'Oder per LinkedIn bzw. Telegram',
    close: 'Schließen',
    consentText: 'Ich nutze Microsoft Clarity, um zu verstehen, wie Besucher diese Website nutzen, und sie zu verbessern. Darf Clarity dafür Cookies speichern?',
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
