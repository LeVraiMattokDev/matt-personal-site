import { site } from './site.config.js';

const toggle = document.querySelector('.theme-toggle');
const media = window.matchMedia('(prefers-color-scheme: dark)');
let preference;
try { preference = localStorage.getItem('matt-theme'); } catch { /* Le site fonctionne sans stockage. */ }
const applyTheme = (dark) => {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  toggle.setAttribute('aria-pressed', String(dark));
  toggle.setAttribute('aria-label', `Activer le thème ${dark ? 'clair' : 'sombre'}`);
  document.querySelector('meta[name="theme-color"]').content = dark ? '#222620' : '#f3f0e8';
};
applyTheme(preference === 'dark' || (preference !== 'light' && media.matches));
toggle.hidden = false;
toggle.addEventListener('click', () => {
  preference = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(preference === 'dark');
  try { localStorage.setItem('matt-theme', preference); } catch { /* Stockage facultatif. */ }
});
media.addEventListener('change', ({ matches }) => {
  if (preference !== 'light' && preference !== 'dark') applyTheme(matches);
});

const contactLinks = document.querySelector('#contact-links');
function addLink(label, href) {
  const link = document.createElement('a');
  link.className = 'text-link';
  link.textContent = `${label} ↗`;
  link.href = href;
  contactLinks.append(link);
}
if (typeof site.email === 'string' && /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(site.email)) {
  addLink('Écrire à Matt', `mailto:${site.email}`);
}
for (const link of site.links ?? []) {
  try {
    const url = new URL(link.url);
    if (url.protocol === 'https:' && !url.username && !url.password && link.label?.trim()) {
      addLink(link.label, url.href);
    }
  } catch { /* Les URL non valides ne sont pas affichées. */ }
}
if (contactLinks.children.length) document.querySelector('#contact-note').textContent = 'Un message, une idée, un simple bonjour.';
