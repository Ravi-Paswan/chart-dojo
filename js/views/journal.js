import { setChrome, view, pageHead } from '../ui.js';
export function journal() {
  setChrome('main', 'journal');
  view().innerHTML = pageHead('Journal', 'Coming in the next build step.');
}
