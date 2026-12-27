// Microsoft Clarity. Nothing is requested from clarity.ms until the visitor presses "Accept".
// It also stays off: on every host except the live site (localhost, previews), on pages without the
// consent banner, and in browsers that opened any page once with ?notrack=1 (undo with ?notrack=0).
import { CLARITY_ID, SITE_URL } from '../site';

const KEY = 'clarity-consent';
const root = document.documentElement;
const banner = document.getElementById('consent-banner');

function load() {
  if (!banner || root.dataset.notrack || location.hostname !== new URL(SITE_URL).hostname || window.clarity) return;
  window.clarity = function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
  window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.clarity.ms/tag/${CLARITY_ID}`;
  document.head.append(script);
  document.dispatchEvent(new Event('analytics-ready'));
}

// The stored choice is copied to <html data-consent> before the first paint (Base.astro)
if (root.dataset.consent === 'granted') load();

banner?.addEventListener('click', (e) => {
  const value = e.target.closest('[data-consent]')?.dataset.consent;
  if (!value) return;
  try { localStorage.setItem(KEY, value); } catch {}
  root.dataset.consent = value;
  if (value === 'granted') load();
});

// Privacy notice: "reset cookie choice" also removes the cookies Clarity has set
document.querySelector('[data-consent-reset]')?.addEventListener('click', () => {
  try { localStorage.removeItem(KEY); } catch {}
  for (const name of ['_clck', '_clsk']) {
    for (const domain of ['', `; domain=${location.hostname}`, `; domain=.${location.hostname}`]) {
      document.cookie = `${name}=; max-age=0; path=/${domain}`;
    }
  }
  location.reload();
});
