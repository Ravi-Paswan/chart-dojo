// Dark (the default) / light / match device. The root always gets the resolved data-theme="light"|"dark".
// The toggle switch flips between dark and light; the settings menu also offers "match device".
import { get, setSetting } from './progress.js';

export const isLight = () => document.documentElement.dataset.theme === 'light';

export function applyTheme() {
  const t = get().settings.theme || 'dark';
  const light = t === 'light' || (t === 'system' && matchMedia('(prefers-color-scheme: light)').matches);
  document.documentElement.dataset.theme = light ? 'light' : 'dark';
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', light ? '#fbfbfe' : '#0a0b0d');
  for (const b of document.querySelectorAll('[data-theme-toggle]')) {
    b.setAttribute('aria-checked', String(light));
    b.title = light ? 'Switch to dark' : 'Switch to light';
  }
  window.dispatchEvent(new Event('themechange'));
}

export function toggleTheme() {
  setSetting('theme', isLight() ? 'dark' : 'light');
  applyTheme();
}

const MOON = '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>';
const SUN = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/>';
const svg = (p, c) => `<svg class="i ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;

/** A dark/light switch: moon on the left, sun on the right, the knob sits on the active one. */
export function themeToggle(cls = '') {
  const light = isLight();
  return `<button type="button" class="theme-tog ${cls}" role="switch" data-theme-toggle aria-label="Light theme" aria-checked="${light}" title="${light ? 'Switch to dark' : 'Switch to light'}">${svg(MOON, 'tt-moon')}${svg(SUN, 'tt-sun')}</button>`;
}

document.addEventListener('click', (e) => {
  if (e.target.closest?.('[data-theme-toggle]')) toggleTheme();
});
matchMedia('(prefers-color-scheme: light)').addEventListener?.('change', applyTheme);
