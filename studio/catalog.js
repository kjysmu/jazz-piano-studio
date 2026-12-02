import { lessons, tracks } from './content/curriculum.js';
import { esc, icon, pageHead, link, plural } from './ui.js';

const labels = { core: 'Core studies', further: 'Further studies', workshops: 'Workshops' };
const normalize = (str) =>
  str
    .toLowerCase()
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replaceAll('♭', 'b')
    .replaceAll('♯', '#')
    .replace(/[’']/g, '')
    .replaceAll('–', '-');
const trackNames = new Map(tracks.map((t) => [t.id, t.title]));
const index = lessons.map((l) => ({
  lesson: l,
  track: trackNames.get(l.track),
  collection: l.workshop ? 'workshops' : l.extended ? 'further' : 'core',
  title: normalize(l.title),
  text: normalize(
    [l.title, l.summary, l.example.title, trackNames.get(l.track), ...l.explanation, ...l.steps].join(
      ' ',
    ),
  ),
}));
const pageSize = 18;
let shown, matches;
const option = (id, title, value) =>
  '<option value="' + esc(id) + '"' + (id === value ? ' selected' : '') + '>' + esc(title) + '</option>';

export function catalogPage(route) {
  const [area, query] = route.split('?');
  const params = new URLSearchParams(query);
  const collection = area === 'workshops' ? 'workshops' : params.get('collection');
  shown = pageSize;
  return `${pageHead('Lesson catalog', 'Find a playable score by topic, learning path, or collection.', link('paths', 'Learning paths', 'button secondary', 'paths'))}
    <div class="filter-bar catalog-filters"><label class="search-field">${icon('search', 17)}<input id="catalog-search" type="search" aria-label="Search lessons" value="${esc(params.get('q') || '')}" placeholder="Search lessons, styles, or techniques"></label>
    <select id="catalog-track" aria-label="Filter learning path">${option('', 'All paths', params.get('track'))}${tracks.map((t) => option(t.id, t.title, params.get('track'))).join('')}</select>
    <select id="catalog-collection" aria-label="Filter lesson collection">${option('', 'All collections', collection)}${Object.entries(
      labels,
    )
      .map(([id, title]) => option(id, title, collection))
      .join('')}</select></div>
    <p class="catalog-total" id="catalog-total" aria-live="polite"></p><div class="panel lesson-list" id="catalog-results"></div>
    <div class="catalog-more"><button type="button" class="button secondary" data-action="catalog-more">Show more lessons</button></div>`;
}
function resultRow({ lesson: l, track, collection }) {
  return `<a class="lesson-row catalog-row" href="#/lesson/${l.id}"><div><small>${esc(track)} · ${labels[collection]}</small><h3>${esc(l.title)}</h3><p>${esc(l.summary)}</p></div><span class="lesson-time">${icon('time', 15)} ${l.minutes} min</span></a>`;
}
function showResults(append = false) {
  const list = document.getElementById('catalog-results');
  const items = matches.slice(append ? shown - pageSize : 0, shown);
  const html = items.map(resultRow).join('');
  if (append) {
    const first = list.children.length;
    list.insertAdjacentHTML('beforeend', html);
    list.children[first]?.focus({ preventScroll: true });
  } else
    list.innerHTML =
      html || '<p class="empty-state">No lessons match. Try a shorter search or a different path.</p>';
  document.getElementById('catalog-total').textContent =
    plural(matches.length, 'lesson') + (matches.length > shown ? ' · Showing ' + shown : '');
  document.querySelector('[data-action="catalog-more"]').hidden = shown >= matches.length;
}
export function moreCatalog() {
  shown += pageSize;
  showResults(true);
}
export function updateCatalog(share = false) {
  const input = document.getElementById('catalog-search');
  if (!input) return;
  const term = input.value.trim(),
    words = normalize(term).split(/\s+/).filter(Boolean);
  const track = document.getElementById('catalog-track').value;
  const collection = document.getElementById('catalog-collection').value;
  matches = index.filter(
    (row) =>
      (!track || row.lesson.track === track) &&
      (!collection || row.collection === collection) &&
      words.every((w) => row.text.includes(w)),
  );
  if (words.length)
    matches.sort(
      (a, b) =>
        Number(words.every((w) => b.title.includes(w))) -
        Number(words.every((w) => a.title.includes(w))),
    );
  shown = pageSize;
  if (share) {
    const params = new URLSearchParams();
    if (term) params.set('q', term);
    if (track) params.set('track', track);
    if (collection) params.set('collection', collection);
    history.replaceState(null, '', '#/catalog' + (params.size ? '/find?' + params.toString() : ''));
  }
  showResults();
}
