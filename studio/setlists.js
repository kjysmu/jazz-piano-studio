import { charts, getChart, feelNames } from './band-arrangements.js';
import {
  programScores,
  customProgram,
  entrySeconds,
  possibleChoruses,
  programRoute,
  programSignature,
  setEntry,
} from './set-programs.js';
import { accountKey, addEvent, events } from './progress.js';
import { keyLabel } from './score-model.js';
import { esc, link, icon, pageHead, plural, toast } from './ui.js';

const memory = new Map();
const keyFor = (key, owner) => 'offbeat.setlist.v1.' + encodeURIComponent(owner) + '.' + key;
function read(key, owner = accountKey()) {
  const scope = keyFor(key, owner);
  if (memory.has(scope)) return memory.get(scope);
  try {
    const saved = localStorage.getItem(scope);
    if (saved !== null) return JSON.parse(saved);
  } catch {}
}
function store(key, value, owner = accountKey()) {
  const scope = keyFor(key, owner);
  try {
    localStorage.setItem(scope, JSON.stringify(value));
    memory.delete(scope);
    return true;
  } catch {
    memory.set(scope, value);
    return false;
  }
}
export function migrateGuestSets(owner) {
  for (const key of [
    'custom',
    'continuous',
    ...[...programScores, customProgram].map((p) => 'run.' + p.id),
  ]) {
    const guest = read(key, 'guest');
    if (guest === undefined) continue;
    const existing = read(key, owner);
    let merged = existing ?? guest;
    if (key === 'custom' && Array.isArray(existing) && Array.isArray(guest)) {
      // Preserve the order of a returning player's set and carry over unmatched guest entries.
      merged = existing.filter((entry) => entry && getChart(entry.id));
      const unmatched = [...merged];
      for (const entry of guest.filter((entry) => entry && getChart(entry.id))) {
        const i = unmatched.findIndex(
          (e) => e.id === entry.id && e.bpm === entry.bpm && e.choruses === entry.choruses,
        );
        if (i < 0) merged.push(entry);
        else unmatched.splice(i, 1);
      }
    }
    if (store(key, merged, owner)) {
      const scope = keyFor(key, 'guest');
      memory.delete(scope);
      try {
        localStorage.removeItem(scope);
      } catch {}
    }
  }
}
export function getProgram(id = 'club') {
  const plan = id === 'custom' ? customProgram : programScores.find((p) => p.id === id);
  if (!plan) return null;
  const saved = plan === customProgram ? read('custom') : undefined;
  const entries = Array.isArray(saved)
    ? saved.map((e) => e && setEntry(e.id, e.choruses, e.bpm)).filter(Boolean)
    : plan.tunes.map(([id, choruses]) => setEntry(id, choruses)).filter(Boolean);
  return { ...plan, entries };
}
function storedRun(program) {
  const run = read('run.' + program.id);
  return run && typeof run.id === 'string' && run.signature === programSignature(program) ? run : null;
}
function newRun(program) {
  const run = { id: crypto.randomUUID(), signature: programSignature(program), index: 0 };
  store('run.' + program.id, run);
  return run;
}
function doneSlots(run) {
  return new Set(
    run
      ? events()
          .filter((e) => e.type === 'set-tune' && e.run === run.id)
          .map((e) => e.slot)
      : [],
  );
}
export function setContext(chart, params) {
  if (!params.has('set')) return null;
  const program = getProgram(params.get('set')),
    index = Number(params.get('slot')) - 1;
  if (!program || !Number.isInteger(index) || program.entries[index]?.id !== chart.id) return null;
  const run = storedRun(program) || newRun(program);
  run.index = index;
  store('run.' + program.id, run);
  return { program, index, run, entry: program.entries[index] };
}
export const autoAdvance = () => read('continuous') !== false;
export const setAutoAdvance = (yes) => store('continuous', yes);
export function completeSetTune(context, seconds, recorded) {
  const { program, index, run, entry } = context;
  addEvent(
    'set-tune',
    entry.id,
    {
      run: run.id,
      program: program.id,
      slot: index,
      total: program.entries.length,
      bpm: entry.bpm,
      choruses: entry.choruses,
      seconds: Math.round(seconds * 10) / 10,
      recorded,
    },
    'set-tune-' + run.id + '-' + index,
  );
  const current = getProgram(program.id);
  const active = current && storedRun(current);
  if (active?.id === run.id && active.signature === run.signature) {
    const done = doneSlots(run);
    const next = program.entries.findIndex((_, i) => i > index && !done.has(i));
    const remaining = next >= 0 ? next : program.entries.findIndex((_, i) => !done.has(i));
    active.index = remaining >= 0 ? remaining : index;
    store('run.' + program.id, active);
    return true;
  }
  return false;
}
const chorusLabel = (n) => n + (n === 1 ? ' chorus' : ' choruses');
const duration = (seconds) => {
  const time = Math.round(seconds);
  return Math.floor(time / 60) + ':' + String(time % 60).padStart(2, '0');
};
export function tuneQuizLink(id, context, label = 'Tune quiz', className = 'text-link') {
  const route = 'tune-' + id;
  const suffix = context ? '?set=' + context.program.id + '&slot=' + (context.index + 1) : '';
  return `<a class="${className}" href="#/quiz/${esc(route + suffix)}" data-open-quiz="${esc(route)}" aria-label="${esc(label + ' for ' + getChart(id).title)}">${icon('quiz', 16)}${esc(label)}</a>`;
}

export function setDock(context) {
  const { program, index, entry, run } = context;
  const next = program.entries[index + 1],
    done = doneSlots(run);
  const previous = index > 0 ? link(programRoute(program, index - 1), 'Previous tune', 'text-link') : '';
  return `<section class="set-dock" aria-label="Set rehearsal"><div class="set-dock-title"><div>
    <a class="eyebrow accent" href="#/sets/${program.id}">${esc(program.title)}</a>
    <p><strong>Tune ${index + 1} of ${program.entries.length}</strong> · ${entry.bpm} BPM · ${chorusLabel(entry.choruses)}</p>
    </div><span class="set-tally">${done.size} / ${program.entries.length} played</span></div>
    <div class="set-dock-foot"><label class="set-continuous"><input type="checkbox" id="set-auto" ${autoAdvance() ? 'checked' : ''}> Play backing continuously</label>
    <nav aria-label="Move through the set">${previous}${next ? link(programRoute(program, index + 1), 'Next · ' + getChart(next.id).title, 'text-link') : link('sets/' + program.id, 'Review set', 'text-link')}</nav></div></section>`;
}

function row(program, entry, index, done) {
  const chart = getChart(entry.id),
    custom = program.id === 'custom';
  const title = esc(chart.title),
    played = done.has(index);
  const performance = programRoute(program, index);
  const detail = [
    feelNames[chart.feel],
    keyLabel(chart.score.key),
    chart.bars.length - Number(chart.pickupBar) + ' bars' + (chart.pickupBar ? ' + pickup' : ''),
  ]
    .map(esc)
    .join(' · ');
  const editor = custom
    ? `<details class="set-editor" ${editRow === index ? 'open' : ''}><summary>Edit <span class="sr">${title}</span></summary>
    <div class="set-edit-body"><label>Tempo (BPM)<input type="number" inputmode="numeric" data-set-field="bpm" min="45" max="220" value="${entry.bpm}" aria-label="Tempo for ${title}"></label>
    <label>Choruses<select data-set-field="choruses" aria-label="Choruses for ${title}">${possibleChoruses.map((n) => `<option value="${n}" ${n === entry.choruses ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
    <div class="set-order"><button class="text-link" data-action="set-earlier" ${index === 0 ? 'disabled' : ''}>Move earlier</button><button class="text-link" data-action="set-later" ${index === program.entries.length - 1 ? 'disabled' : ''}>Move later</button><button class="text-link" data-action="set-remove">Remove tune</button></div></div></details>`
    : '';
  return `<li class="set-row" data-slot="${index}"><div class="set-row-line"><span class="set-number ${played ? 'was-played' : ''}" aria-label="${played ? 'Played, ' : ''}tune ${index + 1}">${played ? icon('check', 18) : String(index + 1).padStart(2, '0')}</span>
    <div class="set-song"><a href="#/${esc(performance)}">${title}</a><small>${detail}</small></div>
    <div class="set-arrangement"><b>${entry.bpm} BPM</b><small>${chorusLabel(entry.choruses)}</small></div>
    <time class="set-duration" aria-label="Music time">${duration(entrySeconds(entry))}</time>
    ${tuneQuizLink(entry.id, { program, index }, 'Quiz', 'text-link set-row-quiz')}</div>${editor}</li>`;
}
let editRow = -1;
function plannerState(program) {
  const { entries } = program;
  const seconds = entries.reduce((sum, e) => sum + entrySeconds(e), 0);
  const run = storedRun(program),
    done = doneSlots(run);
  const complete = entries.length > 0 && done.size === entries.length;
  const last = Math.max(0, Math.min(entries.length - 1, Number(run?.index) || 0));
  const index = done.has(last) && !complete ? entries.findIndex((_, i) => !done.has(i)) : last;
  return {
    seconds,
    done,
    run,
    complete,
    index,
    startLabel: complete ? 'Play set again' : run ? 'Resume rehearsal' : 'Open rehearsal',
  };
}
export function setListPage(id = '') {
  const program = getProgram(id || 'club');
  if (!program)
    return pageHead('Set not found', '', link('sets', 'Browse set lists', 'button secondary'));
  const { entries } = program,
    custom = program.id === 'custom';
  const { seconds, done, run, complete, index, startLabel } = plannerState(program);
  const start = entries.length
    ? `<a class="button light" id="set-start" href="#/${esc(programRoute(program, complete ? 0 : index))}" ${complete ? 'data-action="set-restart"' : ''}>${icon('play', 15)}<span>${startLabel}</span></a>`
    : '';
  const tabs = [...programScores, customProgram]
    .map(
      (p) =>
        `<a href="#/sets/${p.id}" ${p.id === program.id ? 'aria-current="page"' : ''}>${esc(p.tab || p.title)}</a>`,
    )
    .join('');
  const add = custom
    ? `<form class="set-add" id="set-add"><label for="set-pick">Add a tune</label><div><select id="set-pick">${[
        ...charts,
      ]
        .sort((a, b) => a.title.localeCompare(b.title))
        .map((c) => `<option value="${c.id}">${esc(c.title)} · ${esc(feelNames[c.feel])}</option>`)
        .join(
          '',
        )}</select><button class="button secondary" type="submit">Add to set</button></div></form>`
    : '';
  return `<div id="set-planner" data-program="${esc(program.id)}" data-order="${esc(programSignature(program))}">${pageHead('Set lists', '', link('bandstand', 'The bandstand', 'button secondary', 'bandstand'))}
  <nav class="program-tabs" aria-label="Choose a set list">${tabs}</nav>
  <section class="program-cover"><div class="program-main"><span class="eyebrow">${custom ? 'Personal program' : 'Rehearsal program'}</span>
    <h2>${esc(program.title)}</h2><p>${esc(program.description)}</p><div class="program-actions">${start}${!custom ? link('catalog/bandstand', 'Browse all ' + charts.length + ' tunes', 'program-text') : '<span class="program-local">Set order saved on this device</span>'}</div></div>
  <div class="program-timing"><span>Music time</span><strong>${duration(seconds)}</strong><small>${plural(entries.length, 'tune')}${run ? ' · ' + done.size + ' played' : ''}</small></div></section>
  <section class="program-order"><div class="section-head"><h2>Running order</h2><span class="set-complete" ${complete ? '' : 'hidden'}>${icon('check', 16)}Set complete</span></div>
  ${add}${entries.length ? `<ol class="program-list">${entries.map((entry, i) => row(program, entry, i, done)).join('')}</ol><p class="set-help">Music time includes one bar of count-in per tune. Use the first chorus for the head, the middle choruses for solos, and the last for the return.</p>` : '<p class="set-help">Add your opener first. Use Edit on each tune to change its place, tempo, or choruses.</p>'}</section></div>`;
}

function updateEditedEntry(page, program, index, el) {
  const entry = program.entries[index],
    field = el.dataset.setField;
  if (field === 'bpm') {
    const value = el.valueAsNumber;
    if (Number.isFinite(value)) entry.bpm = Math.max(45, Math.min(220, Math.round(value)));
  } else if (field === 'choruses') entry.choruses = setEntry(entry.id, +el.value).choruses;
  else return;
  el.value = entry[field];
  store('custom', program.entries);
  page.dataset.order = programSignature(program);
  const row = el.closest('.set-row');
  row.querySelector('.set-arrangement b').textContent = entry.bpm + ' BPM';
  row.querySelector('.set-arrangement small').textContent = chorusLabel(entry.choruses);
  row.querySelector('.set-duration').textContent = duration(entrySeconds(entry));

  // Keep the focused input and the next click target in place while the rate is committed on blur.
  const state = plannerState(program),
    start = page.querySelector('#set-start');
  page.querySelector('.program-timing strong').textContent = duration(state.seconds);
  page.querySelector('.program-timing small').textContent =
    plural(program.entries.length, 'tune') + (state.run ? ' · ' + state.done.size + ' played' : '');
  page.querySelector('.set-complete').hidden = !state.complete;
  start.querySelector('span').textContent = state.startLabel;
  start.href = '#/' + programRoute(program, state.complete ? 0 : state.index);
  if (state.complete) start.dataset.action = 'set-restart';
  else delete start.dataset.action;
  for (const [i, number] of [...page.querySelectorAll('.set-number')].entries()) {
    const played = state.done.has(i);
    number.classList.toggle('was-played', played);
    number.setAttribute('aria-label', (played ? 'Played, ' : '') + 'tune ' + (i + 1));
    number.innerHTML = played ? icon('check', 18) : String(i + 1).padStart(2, '0');
  }
}

export function setListAction(action, el, redraw) {
  const page = document.getElementById('set-planner');
  if (!page) return;
  const program = getProgram(page.dataset.program);
  if (page.dataset.order !== programSignature(program)) {
    redraw();
    toast('This set changed in another tab. The current running order is open.');
    return;
  }
  if (action === 'set-restart' && program.entries.length) {
    newRun(program);
    location.hash = '/' + programRoute(program, 0);
    return;
  }
  if (program.id !== 'custom') return;
  const entries = program.entries,
    index = Number(el.closest('[data-slot]')?.dataset.slot);
  let focus;
  if (action === 'set-add') {
    const entry = setEntry(document.getElementById('set-pick').value);
    if (!entry) return;
    entries.push(entry);
    editRow = -1;
    focus = '#set-pick';
    toast(getChart(entry.id).title + ' added to your set.');
  } else {
    if (!entries[index]) return;
    if (action === 'set-remove') {
      const removed = entries.splice(index, 1)[0];
      editRow = -1;
      focus = entries.length
        ? '[data-slot="' + Math.min(index, entries.length - 1) + '"] summary'
        : '#set-pick';
      toast(getChart(removed.id).title + ' removed from this set.');
    } else if (action === 'set-earlier' || action === 'set-later') {
      const target = index + (action === 'set-earlier' ? -1 : 1);
      if (!entries[target]) return;
      [entries[index], entries[target]] = [entries[target], entries[index]];
      editRow = target;
      focus = '[data-slot="' + target + '"] summary';
    } else if (action === 'set-field') {
      updateEditedEntry(page, program, index, el);
      return;
    } else return;
  }
  store('custom', entries);
  redraw();
  if (action === 'set-add') document.getElementById('set-pick').value = entries.at(-1).id;
  document.querySelector(focus)?.focus({ preventScroll: true });
}
