import { lessons, tracks } from './content/curriculum.js';
import { levelNames, lessonLevel } from './content/quiz-levels.js';
import { accountKey, getStats } from './progress.js';
import { savedRun } from './quiz-session.js';
import { esc, icon, openDialog, plural } from './ui.js';
import {
  defaultFilter,
  formatNames,
  historyNames,
  latestAnswers,
  lessonById,
  parseSet,
  poolMatching,
  selectedValues,
  selectionOf,
  setMode,
  validLength,
} from './quiz-planner.js';

const topicNames = Object.fromEntries(tracks.map((track) => [track.id, track.title]));
const numberLabel = (n) => n.toLocaleString('en-US');
const profiles = new Map();
let lessonDraft = [];
let manualCount = '10';
let allMatching = false;
let filter = { ...defaultFilter };
let owner;

function storageKey() {
  return 'offbeat.quiz-builder.v1.' + encodeURIComponent(accountKey());
}
function applySettings(set) {
  const { count, ...settings } = set;
  filter = { ...settings };
  const formats = selectedValues(filter.format).flatMap((format) =>
    format === 'written' ? ['notation', 'theory'] : format === 'listening' ? ['ear', 'takes'] : [format],
  );
  filter.format = selectionOf(formats);
  allMatching = count === 'all';
  manualCount = allMatching ? '10' : String(count);
}
function configuredMode() {
  if (!allMatching && !validLength(manualCount)) return null;
  return setMode(filter, allMatching ? 'all' : Number(manualCount));
}
function showAddress(mode) {
  if (!mode) return;
  const hash = mode === 'set?count=10' ? '#/quizzes' : '#/quizzes/' + mode;
  if (location.hash !== hash) {
    try {
      window.history.replaceState(null, '', hash);
    } catch {}
  }
}
function remember() {
  const key = storageKey();
  const mode = configuredMode();
  if (!mode) return;
  profiles.set(key, mode);
  try {
    localStorage.setItem(key, mode);
  } catch {}
  showAddress(mode);
}
export function enterBuilder(mode = '') {
  const key = storageKey();
  const linked = parseSet(mode);
  if (linked) {
    owner = key;
    applySettings(linked);
    remember();
  } else if (owner !== key) {
    owner = key;
    let saved = profiles.get(key);
    try {
      saved = localStorage.getItem(key) || saved;
    } catch {}
    applySettings(parseSet(saved || '') || { ...defaultFilter, count: 10 });
  }
}
function eligibleLessons() {
  const paths = selectedValues(filter.track),
    levels = selectedValues(filter.level);
  return lessons.filter(
    (lesson) =>
      (!paths.length || paths.includes(lesson.track)) &&
      (!levels.length || levels.includes(lessonLevel(lesson))),
  );
}
function toggle(values, id) {
  if (id === 'all') return [];
  return values.includes(id) ? values.filter((value) => value !== id) : [...values, id];
}
function selectionButtons(field, title, allLabel, names) {
  const values = selectedValues(filter[field]);
  return `<fieldset class="builder-group" data-group="${field}"><legend>${esc(title)}</legend><div class="builder-chips">${[
    ['all', allLabel],
    ...Object.entries(names),
  ]
    .map(
      ([id, label]) =>
        `<button type="button" data-action="builder-select" data-field="${field}" data-value="${id}" aria-pressed="${id === 'all' ? !values.length : values.includes(id)}">${esc(label)}</button>`,
    )
    .join('')}</div></fieldset>`;
}
function lessonSummary() {
  const ids = selectedValues(filter.lesson);
  return ids.length === 1
    ? lessonById.get(ids[0]).title
    : ids.length
      ? plural(ids.length, 'lesson')
      : 'All lessons';
}
function moreSummary() {
  const names = selectedValues(filter.format).map((key) => formatNames[key]);
  if (filter.lesson !== 'all') names.push(lessonSummary());
  if (filter.history && filter.history !== 'all') names.push(historyNames[filter.history]);
  return names.join(' · ');
}
function matchInfo() {
  const history = latestAnswers(getStats().list);
  const pool = poolMatching(filter, history);
  const available = pool.length;
  const unseen = pool.reduce((count, q) => count + Number(!history.has(q.id)), 0);
  const amount = allMatching ? available : Number(manualCount);
  let error = '';
  if (!available) error = 'Choose a different topic, level, or filter to find questions.';
  else if (!allMatching && (!/^\d+$/.test(manualCount) || amount < 1))
    error = 'Enter a whole number of at least 1.';
  else if (amount > available)
    error = `Enter ${numberLabel(available)} or fewer, or choose All matching.`;
  return { available, unseen, amount, error };
}
function summaryText({ available, unseen }) {
  return `${numberLabel(available)} matching ${available === 1 ? 'question' : 'questions'} · ${numberLabel(unseen)} unanswered`;
}
function resumeLink() {
  const mode = configuredMode();
  const run = mode && savedRun(mode);
  if (!run || run.done) return '';
  return `<a class="button secondary" href="#/quiz/${esc(mode)}">Resume ${run.index + 1} of ${numberLabel(run.ids.length)}</a>`;
}
function buttonText({ amount, error }) {
  return error
    ? 'Start practice'
    : `Start ${numberLabel(amount)} ${amount === 1 ? 'question' : 'questions'}`;
}
export function builderMode() {
  return matchInfo().error ? null : configuredMode();
}
export function setBuilder() {
  enterBuilder();
  showAddress(configuredMode());
  const info = matchInfo(),
    more = moreSummary();
  return `<section class="panel set-builder" aria-labelledby="builder-title">
    <div class="builder-heading"><span class="quick-icon green">${icon('list', 23)}</span><div><h2 id="builder-title">Build a practice set</h2><p>Select one or more topics and levels.</p></div></div>
    <form id="quiz-builder" novalidate>
      <div class="builder-main"><div class="builder-filters">
        ${selectionButtons('track', 'Topics', 'All topics', topicNames)}
        ${selectionButtons('level', 'Levels', 'All levels', levelNames)}
      </div><div class="builder-length">
        <label for="builder-count">Questions in your set</label>
        <input type="number" inputmode="numeric" id="builder-count" name="count" min="1" max="${info.available}" step="1" required aria-invalid="${Boolean(info.error && info.available)}" aria-describedby="builder-status builder-error" value="${esc(allMatching ? info.available : manualCount)}">
        <div class="builder-presets" aria-label="Set length shortcuts" role="group">${['5', '10', '20', 'all'].map((id) => `<button type="button" data-action="builder-size" data-value="${id}" aria-pressed="${allMatching ? id === 'all' : id === manualCount}">${id === 'all' ? 'All matching' : id}</button>`).join('')}</div>
      </div></div>
      <details class="builder-more" ${more ? 'open' : ''}><summary>${icon('down', 15)}<strong>More filters</strong><span data-more-summary>${esc(more)}</span></summary>
        <div class="builder-extra">${selectionButtons('format', 'Question formats', 'All formats', formatNames)}
        <div class="builder-narrow"><div><span id="builder-lessons-label">Lessons</span><button type="button" class="builder-picker" data-action="builder-lessons" aria-haspopup="dialog" aria-labelledby="builder-lessons-label builder-lessons-value"><span id="builder-lessons-value">${esc(lessonSummary())}</span>${icon('down', 15)}</button></div>
        <label for="builder-history">Practice history<select id="builder-history">${Object.entries(
          historyNames,
        )
          .map(
            ([id, label]) =>
              `<option value="${id}" ${(filter.history || 'all') === id ? 'selected' : ''}>${esc(label)}</option>`,
          )
          .join('')}</select></label></div></div>
      </details>
      <div class="builder-footer"><div><div id="builder-status" data-pool-size role="status">${esc(summaryText(info))}</div><div id="builder-error" aria-live="polite">${esc(info.error)}</div></div>
      <div class="builder-actions"><button type="button" class="text-link" data-action="builder-reset">Reset</button><span data-resume-set>${resumeLink()}</span><button type="submit" class="button primary" ${info.error ? 'disabled' : ''}>${esc(buttonText(info))}</button></div></div>
    </form></section>`;
}
function updateBuilder(form) {
  const info = matchInfo();
  for (const chip of form.querySelectorAll('[data-action="builder-select"]')) {
    const values = selectedValues(filter[chip.dataset.field]);
    chip.setAttribute(
      'aria-pressed',
      String(chip.dataset.value === 'all' ? !values.length : values.includes(chip.dataset.value)),
    );
  }
  for (const chip of form.querySelectorAll('[data-action="builder-size"]'))
    chip.setAttribute(
      'aria-pressed',
      String(allMatching ? chip.dataset.value === 'all' : chip.dataset.value === manualCount),
    );
  const input = form.elements.count;
  const display = allMatching ? String(info.available) : manualCount;
  if (input.value !== display) input.value = display;
  input.max = String(info.available);
  input.setAttribute('aria-invalid', String(Boolean(info.error && info.available)));
  form.querySelector('#builder-history').value = filter.history || 'all';
  form.querySelector('#builder-lessons-value').textContent = lessonSummary();
  form.querySelector('[data-more-summary]').textContent = moreSummary();
  form.querySelector('#builder-status').textContent = summaryText(info);
  form.querySelector('#builder-error').textContent = info.error;
  form.querySelector('[data-resume-set]').innerHTML = resumeLink();
  const submit = form.querySelector('[type="submit"]');
  submit.disabled = Boolean(info.error);
  submit.textContent = buttonText(info);
  remember();
}
function fillLessonList() {
  const term = document.getElementById('builder-lesson-search').value.trim().toLowerCase();
  const eligible = eligibleLessons();
  const list = document.getElementById('builder-lesson-list');
  const rows = eligible.filter((l) =>
    (l.title + ' ' + topicNames[l.track]).toLowerCase().includes(term),
  );
  list.innerHTML =
    tracks
      .map((track) => {
        const group = rows.filter((lesson) => lesson.track === track.id);
        if (!group.length) return '';
        return `<fieldset><legend>${esc(track.title)}</legend>${group
          .map(
            (l) =>
              `<label><input type="checkbox" data-builder-lesson="${esc(l.id)}" ${lessonDraft.includes(l.id) ? 'checked' : ''}><span>${esc(l.title)}</span></label>`,
          )
          .join('')}</fieldset>`;
      })
      .join('') || '<p>No lessons match your search.</p>';
  updateLessonSelection();
}
function updateLessonSelection() {
  document
    .querySelector('[data-action="builder-all-lessons"]')
    .setAttribute('aria-pressed', String(!lessonDraft.length));
  document.getElementById('builder-lesson-status').textContent = lessonDraft.length
    ? plural(lessonDraft.length, 'lesson') + ' selected'
    : 'All lessons selected';
}
function openLessons() {
  lessonDraft = [...selectedValues(filter.lesson)];
  const dialog = openDialog(
    `<div class="dialog-body builder-dialog"><h2>Choose lessons</h2>
    <label for="builder-lesson-search">Search lessons<input id="builder-lesson-search" type="search" placeholder="Search by title or topic" autocomplete="off"></label>
    <div class="builder-lesson-tools"><button type="button" class="builder-all-lessons" data-action="builder-all-lessons">All lessons</button><span id="builder-lesson-status" role="status"></span></div>
    <div id="builder-lesson-list"></div>
    <div class="builder-dialog-actions"><button type="button" class="button secondary" data-action="close-dialog">Cancel</button><button type="button" class="button primary" data-action="builder-apply-lessons">Apply lessons</button></div></div>`,
    'Choose lessons',
  );
  fillLessonList();
  dialog.querySelector('#builder-lesson-search').focus();
}
export function builderAction(el) {
  const form = document.getElementById('quiz-builder');
  if (!form) return;
  const { action, field, value } = el.dataset;
  if (action === 'builder-lessons') return openLessons();
  if (action === 'builder-all-lessons') {
    lessonDraft = [];
    document.querySelectorAll('[data-builder-lesson]:checked').forEach((box) => {
      box.checked = false;
    });
    return updateLessonSelection();
  }
  if (action === 'builder-apply-lessons') {
    filter.lesson = selectionOf(lessonDraft);
    document.getElementById('modal').close();
  }
  if (action === 'builder-select') {
    const values = toggle(selectedValues(filter[field]), value);
    const options = { track: topicNames, level: levelNames, format: formatNames };
    filter[field] = values.length === Object.keys(options[field]).length ? 'all' : selectionOf(values);
    if (field === 'track' || field === 'level') {
      const eligible = new Set(eligibleLessons().map((l) => l.id));
      filter.lesson = selectionOf(selectedValues(filter.lesson).filter((id) => eligible.has(id)));
    }
  }
  if (action === 'builder-size') {
    allMatching = value === 'all';
    if (!allMatching) manualCount = value;
  }
  if (action === 'builder-reset') {
    applySettings({ ...defaultFilter, count: 10 });
    form.querySelector('.builder-more').open = false;
  }
  updateBuilder(form);
}
export function builderInput(el) {
  if (el.id === 'builder-lesson-search') return fillLessonList();
  if (el.id !== 'builder-count') return;
  allMatching = false;
  manualCount = el.value;
  updateBuilder(el.form);
}
export function builderChange(el) {
  if (el.dataset.builderLesson) {
    lessonDraft = toggle(lessonDraft, el.dataset.builderLesson);
    updateLessonSelection();
  } else if (el.id === 'builder-history') {
    filter.history = el.value;
    updateBuilder(el.form);
  }
}
