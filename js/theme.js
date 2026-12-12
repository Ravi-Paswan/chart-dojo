// Dark (the default) / light / match device. The root always gets the resolved data-theme="light"|"dark".
import { get } from './progress.js';

export function applyTheme() {
  const t = get().settings.theme || 'dark';
  const light = t === 'light' || (t === 'system' && matchMedia('(prefers-color-scheme: light)').matches);
  document.documentElement.dataset.theme = light ? 'light' : 'dark';
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', light ? '#eef1f8' : '#070a14');
}
matchMedia('(prefers-color-scheme: light)').addEventListener?.('change', applyTheme);
