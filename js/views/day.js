import { setChrome, view, pageHead } from '../ui.js';
export function day() {
  setChrome('main', 'practice');
  view().innerHTML = pageHead('Trade the Day', 'Coming in the next build step.');
}
