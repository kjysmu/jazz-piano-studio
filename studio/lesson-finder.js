import { openDialog, esc, icon } from './ui.js';
import { searchLessons } from './catalog.js';
import { savedLessons } from './progress.js';

export function showFinder() {
  openDialog(
    `<div class="lesson-finder"><h2>Find a lesson</h2><label class="finder-input">${icon('search', 20)}<input type="search" id="finder-term" placeholder="Try minor blues, left hand, or bossa" aria-label="Search all lessons" autocomplete="off" aria-controls="finder-results"></label><span id="finder-count" class="finder-count" role="status"></span><div id="finder-results"></div></div>`,
    'Find a lesson',
  );
  updateFinder();
  document.getElementById('finder-term').focus();
}
export function updateFinder() {
  const q = document.getElementById('finder-term').value.trim(),
    saved = savedLessons();
  const rows = searchLessons(q, '', '', !q && saved.size ? saved : undefined);
  const shown = rows.slice(0, 7);
  document.getElementById('finder-count').textContent = q
    ? rows.length
      ? (rows.length > 7 ? 'Showing 7 of ' : '') +
        rows.length +
        ' matching lesson' +
        (rows.length === 1 ? '' : 's')
      : 'No lessons match this search.'
    : saved.size
      ? 'From your saved lessons'
      : 'Start with these scores';
  const list = document.getElementById('finder-results');
  list.innerHTML =
    shown
      .map(
        ({ lesson: l, track }) =>
          `<a href="#/lesson/${l.id}"><span>${esc(l.title)}<small>${esc(track)}</small></span><small>${l.minutes} min</small></a>`,
      )
      .join('') +
    `<a class="finder-catalog" href="#/catalog/find?q=${encodeURIComponent(q)}">Open the full catalog ${icon('book', 15)}</a>`;
}
export function finderKey(e) {
  const modal = e.target.closest?.('.lesson-finder');
  if (!modal) return;
  const links = [...modal.querySelectorAll('#finder-results a')],
    input = modal.querySelector('input'),
    pos = links.indexOf(document.activeElement);
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    const next = e.key === 'ArrowDown' ? Math.min(links.length - 1, pos + 1) : pos - 1;
    (next < 0 ? input : links[next]).focus();
  } else if (e.key === 'Enter' && e.target === input) {
    e.preventDefault();
    links[0]?.click();
  }
}
