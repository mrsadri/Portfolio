// Site-wide helpers and constants
export const SITE_URL = 'https://mrsadri.github.io/Portfolio/';
export const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/'); // always ends with "/"
export const CLARITY_ID = 'umgef0oawe';
export const EMAIL = 'sadrimasih@gmail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/msadri/';
export const TELEGRAM = 'https://t.me/masihsadri';
export const GITHUB = 'https://github.com/mrsadri';
/** Google Calendar booking page: "Intro call with Masih Sadri (20 min)", Google Meet, Sun/Mon/Thu 14–17 Berlin time */
export const INTRO_CALL_URL =
  'https://calendar.google.com/calendar/appointments/schedules/AcZssZ0gfydXEbPhI-qBfMuuKLvOH5K-qgl3Geo_qtxNKn7hINH_5T0M9NnLkuk52Q9kjCCVxbtva1qh';

/** Absolute path inside the site, e.g. url('resume.html') -> /Portfolio/resume.html */
export function url(path = ''): string {
  return BASE + path.replace(/^\//, '');
}

/** Full URL for canonical / Open Graph tags */
export function absUrl(path = ''): string {
  return SITE_URL + path.replace(/^\//, '');
}

/** Who is responsible for the site, shown in the privacy notice. */
export const LEGAL = {
  name: 'Masih Sadri',
  email: EMAIL,
};
