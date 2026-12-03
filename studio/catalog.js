import { collectionTitles, lessons, tracks } from './content/curriculum.js';
import { getChart } from './band-arrangements.js';
import { savedLessons } from './progress.js';
import { esc, icon, pageHead, link, plural } from './ui.js';

const labels = { ...collectionTitles, bandstand: 'Bandstand tunes' };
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
  band: Boolean(getChart(l.id)),
  collection: l.collection,
  title: normalize(l.title),
  text: normalize(
    [
      l.title,
      l.summary,
      l.example.title,
      l.technique,
      l.credit,
      ...(l.versions || []).map((v) => v.title),
      trackNames.get(l.track),
      ...l.explanation,
      ...l.steps,
    ].join(' '),
  ),
}));
const pageSize = 18;
let shown, matches;
const option = (id, title, value) =>
  '<option value="' + esc(id) + '"' + (id === value ? ' selected' : '') + '>' + esc(title) + '</option>';

export function catalogPage(route) {
  const [area, query] = route.split('?');
  const params = new URLSearchParams(query);
  const collection = Object.hasOwn(labels, area) ? area : params.get('collection');
  shown = pageSize;
  return `${pageHead('Lesson catalog', 'Find a playable score by topic, learning path, or collection.', link('paths', 'Learning paths', 'button secondary', 'paths'))}
    <section id="advanced-intro" class="panel advanced-intro" ${collection === 'advanced' ? '' : 'hidden'}>
      <div><h2>Advanced piano studies</h2><p>Read both hands, loop a phrase, and listen for the difference between two takes.</p></div>
      <a href="#/quiz/advanced" data-open-quiz="advanced" class="button secondary">${icon('quiz', 16)} Take an advanced quiz</a>
    </section>
    <div class="filter-bar catalog-filters"><label class="search-field">${icon('search', 17)}<input id="catalog-search" type="search" aria-label="Search lessons" value="${esc(params.get('q') || '')}" placeholder="Search lessons, styles, or techniques"></label>
    <select id="catalog-track" aria-label="Filter learning path">${option('', 'All paths', params.get('track'))}${tracks.map((t) => option(t.id, t.title, params.get('track'))).join('')}</select>
    <select id="catalog-collection" aria-label="Filter lesson collection">${option('', 'All collections', collection)}${Object.entries(
      labels,
    )
      .map(([id, title]) => option(id, title, collection))
      .join(
        '',
      )}</select><label class="saved-filter"><input type="checkbox" id="catalog-saved" ${area === 'saved' || params.get('saved') === '1' ? 'checked' : ''}> ${icon('bookmark', 15)} Saved lessons</label></div>
    <p class="catalog-total" id="catalog-total" aria-live="polite"></p><div class="panel lesson-list" id="catalog-results"></div>
    <div class="catalog-more"><button type="button" class="button secondary" data-action="catalog-more">Show more lessons</button></div>`;
}
export function searchLessons(term, track = '', collection = '', saved) {
  const words = normalize(term.trim()).split(/\s+/).filter(Boolean);
  const rows = index.filter(
    (row) =>
      (!track || row.lesson.track === track) &&
      (!collection || (collection === 'bandstand' ? row.band : row.collection === collection)) &&
      (!saved || saved.has(row.lesson.id)) &&
      words.every((w) => row.text.includes(w)),
  );
  if (words.length)
    rows.sort(
      (a, b) =>
        Number(words.every((w) => b.title.includes(w))) -
        Number(words.every((w) => a.title.includes(w))),
    );
  return rows;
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
      html ||
      (document.getElementById('catalog-saved').checked && !savedLessons().size
        ? '<p class="empty-state">Your practice list is empty. Open a lesson and select Save lesson to keep its score here.</p>'
        : '<p class="empty-state">No lessons match. Try a shorter search or a different path.</p>');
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
  const term = input.value.trim();
  const track = document.getElementById('catalog-track').value;
  const collection = document.getElementById('catalog-collection').value;
  const onlySaved = document.getElementById('catalog-saved').checked;
  document.getElementById('advanced-intro').hidden = collection !== 'advanced';
  matches = searchLessons(term, track, collection, onlySaved ? savedLessons() : undefined);
  shown = pageSize;
  if (share) {
    const params = new URLSearchParams();
    if (term) params.set('q', term);
    if (track) params.set('track', track);
    if (collection) params.set('collection', collection);
    if (onlySaved) params.set('saved', '1');
    history.replaceState(null, '', '#/catalog' + (params.size ? '/find?' + params.toString() : ''));
  }
  showResults();
}
