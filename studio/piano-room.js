import {
  pianoSkills,
  pianoExercise,
  pianoItem,
  pianoHistory,
  nextPianoKey,
  gradePiano,
  tonicName,
} from './content/piano-exercises.js';
import { example, hit, midiForPitch, pitchForMidi } from './content/score-study.js';
import { prettyPitch, keyLabel } from './score-model.js';
import { scoreCard, updateEntryScore } from './score-view.js';
import { keyboard } from './practice.js';
import { events, accountKey, addEvent } from './progress.js';
import { midiControls, refreshMidi, toggleMidi } from './midi-input.js';
import { stopSequence } from './audio.js';
import { esc, icon, link, meter, pageHead } from './ui.js';

const memory = new Map();
let current, round, storageKey;
const fresh = () => ({ id: crypto.randomUUID(), notes: [], submitted: false });
export const pianoRoute = (skill, key = 0) => 'play/' + skill.id + '?key=' + key;

function save() {
  memory.set(storageKey, round);
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(round));
  } catch {}
}
function getRound() {
  let saved = memory.get(storageKey);
  try {
    saved ??= JSON.parse(sessionStorage.getItem(storageKey));
  } catch {}
  if (
    saved &&
    typeof saved.id === 'string' &&
    saved.id.length <= 80 &&
    Array.isArray(saved.notes) &&
    saved.notes.length <= current.notes.length &&
    saved.notes.every((n) => Number.isInteger(n) && n >= 21 && n <= 108) &&
    typeof saved.submitted === 'boolean' &&
    (!saved.submitted || saved.notes.length === current.notes.length)
  )
    return saved;
  return fresh();
}
function writtenAnswer() {
  return round.notes.map((note) => {
    const match = current.pitches.find((p) => (midiForPitch(p) - note) % 12 === 0);
    return match
      ? match.replace(/-?\d+$/, (n) => String(Number(n) + (note - midiForPitch(match)) / 12))
      : pitchForMidi(note, current.signature);
  });
}
function entryScore() {
  const pitches = writtenAnswer();
  let notes;
  if (current.skill.kind === 'chord')
    notes = [hit('', 4, pitches.sort((a, b) => midiForPitch(a) - midiForPitch(b)).join(' '))];
  else notes = current.model.events.map(({ beats }, i) => hit('', beats, pitches[i] || ''));
  return example('Your answer', '', 80, notes, { key: current.signature });
}
function updateEntry() {
  const el = document.getElementById('piano-answer');
  if (!el) return;
  const count = round.notes.length,
    max = current.notes.length;
  el.querySelector('[data-note-count]').textContent = count + ' of ' + max + ' notes';
  el.querySelector('[data-note-list]').textContent = writtenAnswer()
    .map(prettyPitch)
    .join(current.skill.kind === 'chord' ? ' + ' : ' → ');
  for (const action of ['undo', 'clear', 'check']) {
    const button = el.querySelector('[data-action="keys-' + action + '"]');
    if (button) button.disabled = round.submitted || (action === 'check' ? count !== max : count === 0);
  }
  updateEntryScore(el.querySelector('[data-score-paper="piano-response"]'), entryScore());
}
export function capturePiano(note) {
  if (
    !current ||
    !document.getElementById('piano-answer') ||
    round.submitted ||
    round.notes.length >= current.notes.length
  )
    return;
  if (current.skill.kind === 'chord' && round.notes.some((n) => (n - note) % 12 === 0)) {
    document.querySelector('[data-note-count]').textContent =
      'That chord tone is already in your answer.';
    return;
  }
  round.notes.push(note);
  save();
  updateEntry();
}
function result() {
  if (!round.submitted) return '';
  const graded = gradePiano(current, round.notes);
  const next = nextPianoKey(current.key, pianoHistory(events(), current.skill));
  return `<section class="panel pane piano-result" tabindex="-1" id="piano-result"><span class="eyebrow accent">Feedback</span>
    <h2>${graded.correct ? 'You played it' : 'Compare your answer'}</h2><p>${esc(graded.feedback)}</p><p>${esc(current.skill.explanation)}</p>
    <div class="actions"><button type="button" class="button secondary" data-action="keys-retry">Play this one again</button>${link(pianoRoute(current.skill, next), 'Try in ' + prettyPitch(tonicName(current.skill, next)), 'button primary', 'next')}</div>
    ${scoreCard('piano-model', current.model, { title: 'Model answer', kind: 'reference' })}</section>`;
}
export function pianoPage(route = '') {
  const [id, query] = route.split('?');
  const skill = id ? pianoSkills.find((s) => s.id === id) : pianoSkills[0];
  const root = new URLSearchParams(query).get('key') ?? '0';
  if (!skill || !/^(?:[0-9]|1[01])$/.test(root)) {
    current = undefined;
    return (
      pageHead('Piano exercise not found', 'Choose a skill to open its playable cue and keyboard.') +
      link('play', 'Choose an exercise', 'button primary')
    );
  }
  current = pianoExercise(skill, +root);
  storageKey = 'offbeat.piano.' + encodeURIComponent(accountKey()) + '.' + pianoItem(skill, +root);
  round = getRound();
  const base = 12 * Math.floor(Math.min(...current.notes) / 12);
  const chord = skill.kind === 'chord';
  const history = pianoHistory(events(), skill);
  return `${pageHead('Play your answer', 'Read the cue, play your answer on the piano, then compare it with the model.', link('quizzes', 'Quiz room', 'button secondary', 'quiz'))}
    <div class="piano-selectors practice-controls"><label>Skill<select id="piano-skill">${pianoSkills.map((s) => '<option value="' + s.id + '"' + (s === skill ? ' selected' : '') + '>' + esc(s.title) + '</option>').join('')}</select></label>
    <label>Key<select id="piano-key">${Array.from({ length: 12 }, (_, k) => '<option value="' + k + '"' + (k === +root ? ' selected' : '') + '>' + esc(prettyPitch(tonicName(skill, k)) + (skill.minor ? ' minor' : ' major')) + '</option>').join('')}</select></label>
    <span class="piano-tally">${history.passed.size} of 12 keys passed</span></div>
    <section class="piano-task"><span class="eyebrow accent">${chord ? 'Voicing' : 'Melody'} · ${esc(keyLabel(current.signature))}</span><h2>${esc(skill.title)}</h2><p>${esc(current.prompt)}</p></section>
    <div class="piano-workspace">${scoreCard('piano-cue', current.cue, { title: 'Piano cue', kind: 'lesson' })}
    <section class="panel practice-panel" id="piano-answer"><div class="split-head"><div><span class="eyebrow accent">At the keyboard</span><h2>Your answer</h2></div><span class="note-count" data-note-count role="status"></span></div>
    <p>${chord ? 'Play each chord tone once, together or one at a time. Any inversion or octave works.' : 'Play the notes in order. Start in any octave and keep the melodic direction.'} Use the piano or the letter keys shown.</p>
    <div class="response-staff"><div class="score-paper compact" data-score-paper="piano-response" aria-label="Your answer in staff notation"></div><small data-note-list></small></div>
    ${keyboard(base)}<div class="piano-input-footer">${midiControls()}</div>
    <div class="actions piano-actions"><button type="button" class="button primary" data-action="keys-check">Check answer</button><button type="button" class="button secondary" data-action="keys-undo">Undo</button><button type="button" class="text-link" data-action="keys-clear">Clear</button></div></section></div>
    ${result()}<p class="piano-lesson">${link('lesson/' + skill.lesson, 'Study the related score', 'text-link', 'book')}</p>`;
}
export function attachPiano() {
  updateEntry();
  refreshMidi();
}
export function refreshPianoHistory() {
  const tally = document.querySelector('.piano-tally');
  if (!tally || !current) return;
  const history = pianoHistory(events(), current.skill);
  tally.textContent = history.passed.size + ' of 12 keys passed';
  const next = document.querySelector('#piano-result .actions a');
  if (next) {
    const key = nextPianoKey(current.key, history);
    next.href = '#/' + pianoRoute(current.skill, key);
    next.innerHTML =
      icon('next', 16) + ' ' + esc('Try in ' + prettyPitch(tonicName(current.skill, key)));
  }
}
export function changePiano(el) {
  if (!current) return;
  if (el.id === 'piano-key') location.hash = '/' + pianoRoute(current.skill, Number(el.value));
  if (el.id === 'piano-skill') {
    const skill = pianoSkills.find((s) => s.id === el.value);
    if (skill) location.hash = '/' + pianoRoute(skill, current.key);
  }
}
export function pianoAction(action, redraw) {
  if (!current || !document.getElementById('piano-answer')) return;
  if (action === 'keys-midi') {
    void toggleMidi();
    return;
  }
  if (action === 'keys-retry' && round.submitted) {
    round = fresh();
  } else if (
    action === 'keys-check' &&
    !round.submitted &&
    round.notes.length === current.notes.length
  ) {
    const { correct } = gradePiano(current, round.notes);
    addEvent('keyboard', pianoItem(current.skill, current.key), { correct }, 'piano-' + round.id);
    round.submitted = true;
  } else if (!round.submitted && (action === 'keys-undo' || action === 'keys-clear')) {
    if (action === 'keys-undo') round.notes.pop();
    else round.notes.length = 0;
    save();
    updateEntry();
    return;
  } else return;
  save();
  stopSequence();
  redraw();
  if (round.submitted) document.getElementById('piano-result')?.focus();
  else document.querySelector('#piano-answer [data-note]')?.focus({ preventScroll: true });
}

export function pianoProgress(list) {
  const rows = pianoSkills
    .map((skill) => ({ skill, history: pianoHistory(list, skill) }))
    .filter((row) => row.history.attempts);
  const count = rows.reduce((n, row) => n + row.history.passed.size, 0);
  return `<section class="panel pane piano-progress"><div class="split-head"><div><h2>Piano skills</h2><p>${count} of ${pianoSkills.length * 12} skill and key combinations passed.</p></div>${link('play', 'Play your answer', 'text-link', 'piano')}</div>
  ${rows.length ? '<div class="coverage-grid">' + rows.map(({ skill, history }) => `<a class="track-meter" href="#/${pianoRoute(skill, nextPianoKey(-1, history))}"><span>${esc(skill.title)}<small>${history.passed.size} / 12 keys</small></span>${meter(history.passed.size, 12, skill.title + ' keys passed')}</a>`).join('') + '</div>' : ''}</section>`;
}
export function pianoActivity(item) {
  const [id, k] = item.split('/');
  const skill = pianoSkills.find((s) => s.id === id);
  return skill && /^\d+$/.test(k) && +k < 12
    ? skill.title + ' · ' + prettyPitch(tonicName(skill, +k))
    : 'Piano exercise';
}
