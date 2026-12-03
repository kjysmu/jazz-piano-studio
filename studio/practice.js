import { icon, esc, pageHead, openDialog, toast } from './ui.js';
import {
  setTempo,
  metro,
  toggleMetro,
  stopMetro,
  playKey,
  playSequence,
  stopSequence,
  noteName,
} from './audio.js';
import { addEvent } from './progress.js';
import { progressionStaff, highlightScore } from './score-view.js';
import { pitchClasses } from './content/score-study.js';

const keys = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B'];
const minorKeys = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'B♭', 'B'];
const activeKeys = () => (progression === 'minor' ? minorKeys : keys);
const tones = { I: [0, 0], ii: [1, 2], IV: [3, 5], V: [4, 7], vi: [5, 9] };
function chordName(root, degree, quality) {
  const [offset, semitones] = tones[degree],
    letters = 'CDEFGAB',
    nat = [0, 2, 4, 5, 7, 9, 11];
  const letter = (letters.indexOf(activeKeys()[root][0]) + offset) % 7;
  let accidental = (root + semitones - nat[letter] + 12) % 12;
  if (accidental > 6) accidental -= 12;
  return letters[letter] + (accidental > 0 ? '♯'.repeat(accidental) : '♭'.repeat(-accidental)) + quality;
}
const cadences = {
  major: {
    title: 'Major ii–V–I',
    hint: 'Sing the top voice as Dm9 moves through G13 to Cmaj9, then hear the same motion in another key.',
    chords: [
      ['ii', 'm9', 2, [38, 53, 60, 64]],
      ['V', '13', 2, [43, 53, 59, 64]],
      ['I', 'maj9', 4, [36, 52, 59, 62]],
    ],
  },
  minor: {
    title: 'Minor ii–V–i',
    hint: 'Hear the flat ninth of the dominant resolve into the minor tonic.',
    chords: [
      ['ii', 'm7♭5', 2, [38, 53, 56, 60]],
      ['V', '7♭9', 2, [43, 53, 59, 68]],
      ['I', 'm6', 4, [36, 51, 57, 67]],
    ],
  },
  turnaround: {
    title: 'Major turnaround',
    hint: 'Hear the secondary dominant lead to ii. The final V brings the loop back to the tonic.',
    chords: [
      ['I', 'maj7', 2, [36, 52, 55, 59]],
      ['vi', '7', 2, [45, 49, 55, 64]],
      ['ii', 'm7', 2, [38, 53, 57, 60]],
      ['V', '7', 2, [43, 53, 55, 59]],
    ],
  },
  blues: {
    title: '12-bar blues',
    hint: 'Count the bars aloud. Listen for IV in bar five and V in bar nine.',
    chords: ['I', 'I', 'I', 'I', 'IV', 'IV', 'I', 'I', 'V', 'IV', 'I', 'V'].map((degree) => [
      degree,
      '7',
      4,
      { I: [36, 52, 58, 67], IV: [41, 51, 57, 65], V: [43, 53, 59, 67] }[degree],
    ]),
  },
};
const shortcuts = [
  'a',
  'w',
  's',
  'e',
  'd',
  'f',
  't',
  'g',
  'y',
  'h',
  'u',
  'j',
  'k',
  'o',
  'l',
  'p',
  ';',
  "'",
  'z',
  'x',
  'c',
  'v',
  'b',
  'n',
  'm',
];
let root = 0,
  progression = 'major',
  base = 48,
  looping = false;
const held = new Map();
function exercise() {
  const tonic = activeKeys()[root],
    letters = 'CDEFGAB',
    letterShift = letters.indexOf(tonic[0]);
  const transposition = root > 6 ? root - 12 : root;
  // Spell the same voice in each key. In the C turnaround the third of A7 is C-sharp.
  const sourceLetters = ['C', 'C', 'D', 'E', 'E', 'F', 'F', 'G', 'A', 'A', 'B', 'B'];
  const spell = (source) => {
    const midi = source + transposition,
      letter = letters[(letters.indexOf(sourceLetters[source % 12]) + letterShift) % 7];
    let delta = (midi - pitchClasses[letter] + 12) % 12;
    if (delta > 6) delta -= 12;
    return (
      letter +
      (delta < 0 ? 'b' : '#').repeat(Math.abs(delta)) +
      ((midi - pitchClasses[letter] - delta) / 12 - 1)
    );
  };
  return {
    bpm: metro.bpm,
    key: tonic.replace('♭', 'b').replace('♯', '#') + (progression === 'minor' ? 'm' : ''),
    staff: 'grand',
    meter: '4/4',
    events: cadences[progression].chords.map(([degree, quality, beats, pitches]) => ({
      label: chordName(root, degree, quality),
      beats,
      notes: pitches.map((n) => n + transposition),
      pitches: pitches.map(spell),
      lowerCount: 1,
    })),
  };
}
export function keyboard(start = base) {
  const whites = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23, 24];
  const key = (delta, black, left) => {
    const n = start + delta,
      label = noteName(n);
    return `<button type="button" data-note="${n}" aria-label="Play ${esc(label)}" class="key ${black ? 'black' : 'white'}" style="${black ? `left:${(100 * left) / whites.length}%` : ''}"><span class="shortcut">${esc(shortcuts[delta]?.toUpperCase() || '')}</span>${black ? '' : `<span class="key-name">${esc(label)}</span>`}</button>`;
  };
  return `<div class="keyboard" data-piano-base="${start}" role="group" aria-label="Two-octave piano">${whites.map((d) => key(d, false)).join('')}${whites
    .slice(0, -1)
    .map((d, i) => (whites[i + 1] - d === 2 ? key(d + 1, true, i + 1) : ''))
    .join('')}</div>`;
}
export function tempoControls() {
  return `<div class="tempo-controls"><button class="icon-button" aria-label="Decrease tempo" data-action="tempo-down">${icon('minus', 16)}</button><label><span class="sr">Tempo in beats per minute</span><input class="number-tempo" type="number" min="35" max="240" value="${metro.bpm}" data-tempo-number> <span>BPM</span></label><button class="icon-button" aria-label="Increase tempo" data-action="tempo-up">${icon('plus', 16)}</button></div>`;
}
export function practicePage() {
  const ex = exercise();
  const hint =
    progression === 'major'
      ? `Play the guide tones of ${ex.events[0].label} and listen as they resolve through ${ex.events[1].label} to ${ex.events[2].label}.`
      : cadences[progression].hint;
  return `${pageHead('Practice room', 'Take a progression around the keys, play along, and log your time.', `<button class="button primary" data-action="log-practice">${icon('plus', 16)} Log practice</button>`)}
  <a class="practice-band" href="#/bandstand"><span class="practice-band-icon">${icon('bandstand', 26)}</span><span><strong>The bandstand</strong><small>Rehearse with bass and drums. Record and review a chorus.</small></span></a><section class="panel practice-panel"><div class="split-head"><div><span class="eyebrow accent">Play-along</span><h2>Progression player</h2></div><span class="stat-icon rose">${icon('vinyl', 20)}</span></div><div class="practice-controls"><label>Progression<select id="cadence">${Object.entries(
    cadences,
  )
    .map(
      ([id, c]) => `<option value="${id}" ${id === progression ? 'selected' : ''}>${c.title}</option>`,
    )
    .join('')}</select></label><label>Key<select id="tonic">${activeKeys()
    .map((k, i) => `<option value="${i}" ${root === i ? 'selected' : ''}>${k}</option>`)
    .join(
      '',
    )}</select></label><div><span class="field-label">Tempo</span>${tempoControls()}</div></div>${progressionStaff(ex)}<details class="practice-chord-chart"><summary>Chord chart</summary><div class="chord-line">${ex.events.map((e, i) => `<span data-chord="${i}"><strong>${esc(e.label)}</strong><small>${e.beats} beats</small></span>`).join('')}</div></details><p>${esc(hint)}</p><div class="actions"><button class="button primary" data-action="loop">${icon(looping ? 'stop' : 'play', 15)} ${looping ? 'Stop loop' : 'Play loop'}</button><button class="button secondary" data-action="toggle-metro" data-metro-full>${icon('tempo', 16)} ${metro.active ? 'Stop metronome' : 'Start metronome'}</button></div></section>
  <section class="panel practice-panel"><div class="split-head"><div><span class="eyebrow accent">Instrument</span><h2>Studio piano</h2></div><label class="inline-select"><span>Range</span><select id="key-range">${[36, 48, 60].map((n) => `<option value="${n}" ${base === n ? 'selected' : ''}>${noteName(n)}–${noteName(n + 24)}</option>`).join('')}</select></label></div><p>Play with the on-screen keys or the letter keys on your keyboard. Hold a key to sustain its note.</p>${keyboard()}<div class="keyboard-foot">${icon('volume', 16)} Sampled grand piano <span id="played-note" aria-live="off"></span></div></section>
  <a class="notation-entry piano-entry" href="#/play"><span class="notation-emblem">${icon('piano', 23)}</span><span><strong>Play your answer</strong><small>Use this keyboard to play a melody or voicing and check the notes against a score.</small></span><span class="notation-start">Open exercise</span></a>`;
}
function showLoop() {
  const b = document.querySelector('[data-action="loop"]');
  if (b) b.innerHTML = icon(looping ? 'stop' : 'play', 15) + (looping ? ' Stop loop' : ' Play loop');
}
function clearHighlights() {
  highlightScore('progression', null);
  document
    .querySelectorAll('.chord-line .current,.keyboard .sequence-note')
    .forEach((e) => e.classList.remove('current', 'sequence-note'));
}
function startLoop() {
  if (metro.active) stopMetro();
  stopSequence();
  looping = true;
  showLoop();
  void playSequence(exercise(), {
    loop: true,
    onEvent: (i, e) => {
      clearHighlights();
      highlightScore('progression', i);
      document.querySelector(`[data-chord="${i}"]`)?.classList.add('current');
      e.notes.forEach((n) =>
        document.querySelector(`[data-note="${n}"]`)?.classList.add('sequence-note'),
      );
    },
    onEnd: () => {
      looping = false;
      showLoop();
      clearHighlights();
    },
  }).catch(() => {
    looping = false;
    showLoop();
    toast('Audio could not start in this browser.');
  });
}
export function stopPractice() {
  stopSequence();
  looping = false;
  clearHighlights();
  for (const key of [...held.keys()]) releaseKey(key);
}
export function changePractice(id, value, redraw) {
  const restart = looping;
  if (id === 'cadence' && cadences[value]) progression = value;
  else if (id === 'tonic' && Number(value) >= 0 && Number(value) < 12) root = Number(value);
  else if (id === 'key-range' && [36, 48, 60].includes(+value)) base = +value;
  else return;
  stopPractice();
  redraw();
  if (restart) startLoop();
}
export function changeTempo(value) {
  const restart = looping;
  if (restart) stopPractice();
  setTempo(value);
  if (restart) startLoop();
}
export function practiceAction(action) {
  if (action === 'loop') {
    if (looping) {
      stopPractice();
      showLoop();
    } else startLoop();
  }
  if (action === 'toggle-metro') {
    if (looping) {
      stopPractice();
      showLoop();
    }
    try {
      toggleMetro();
    } catch {
      toast('Audio could not start in this browser.');
    }
  }
  if (action === 'tempo-down') changeTempo(metro.bpm - 1);
  if (action === 'tempo-up') changeTempo(metro.bpm + 1);
  if (action === 'tempo-dialog')
    openDialog(
      `<div class="dialog-body"><span class="quick-icon rose">${icon('tempo', 24)}</span><h2>Studio metronome</h2><p>Set a quarter-note pulse. Beat one has a higher click.</p>${tempoControls()}<div class="beat-dots">${[0, 1, 2, 3].map((n) => `<i data-beat="${n}"></i>`).join('')}</div><button class="button primary" data-action="toggle-metro" data-metro-full>${icon('tempo', 16)} ${metro.active ? 'Stop metronome' : 'Start metronome'}</button></div>`,
      'Metronome',
    );
  if (action === 'log-practice')
    openDialog(
      `<form id="practice-form" class="dialog-body"><span class="eyebrow accent">Practice log</span><h2>Log a session</h2><label>Minutes at the piano<input name="minutes" type="number" min="1" max="240" required value="10"></label><label>What did you practice?<input name="focus" maxlength="150" required value="${esc(cadences[progression].title)} in ${esc(activeKeys()[root])}"></label><button class="button primary">Save practice session</button></form>`,
      'Log a practice session',
    );
}
export function savePractice(form) {
  const data = new FormData(form),
    focus = String(data.get('focus') || '').trim(),
    mins = Number(data.get('minutes'));
  if (!focus || !Number.isInteger(mins) || mins < 1 || mins > 240) return;
  addEvent('practice', focus, { minutes: mins });
  document.getElementById('modal').close();
  toast(`${mins} practice minute${mins === 1 ? '' : 's'} saved.`);
}
let onPianoNote;
export function pressKey(key, midi, velocity = 1, timestamp = performance.now()) {
  if (held.has(key)) return;
  try {
    held.set(key, {
      midi,
      release:
        key.startsWith('midi-') && document.getElementById('coach-silent')?.checked
          ? () => {}
          : playKey(midi, velocity),
    });
  } catch {
    held.set(key, { midi, release() {} });
    toast('Audio could not start in this browser.');
  }
  document.querySelector(`[data-note="${midi}"]`)?.classList.add('held');
  const label = document.querySelector('#played-note');
  if (label) label.textContent = noteName(midi);
  onPianoNote?.(midi, timestamp);
}
export function releaseKey(key) {
  const entry = held.get(key);
  if (!entry) return;
  entry.release();
  held.delete(key);
  if (![...held.values()].some((v) => v.midi === entry.midi))
    document.querySelector(`[data-note="${entry.midi}"]`)?.classList.remove('held');
}
export function bindKeyboard(onNote) {
  onPianoNote = onNote;
  document.addEventListener('pointerdown', (e) => {
    const el = e.target.closest('[data-note]');
    if (!el) return;
    e.preventDefault();
    el.setPointerCapture(e.pointerId);
    pressKey('pointer' + e.pointerId, +el.dataset.note, 1, e.timeStamp);
  });
  document.addEventListener('click', (e) => {
    const key = e.target.closest('[data-note]');
    if (key && e.detail === 0) {
      pressKey('activate', Number(key.dataset.note));
      releaseKey('activate');
    }
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'])
    document.addEventListener(type, (e) => releaseKey('pointer' + e.pointerId));
  document.addEventListener('keydown', (e) => {
    if (
      !document.querySelector('.keyboard') ||
      document.getElementById('modal').open ||
      e.altKey ||
      e.metaKey ||
      e.ctrlKey ||
      e.target.matches('input,select,textarea')
    )
      return;
    if (e.target.closest('[data-note]') && (e.key === ' ' || e.key === 'Enter')) {
      e.preventDefault();
      if (!e.repeat) pressKey('access' + e.code, +e.target.closest('[data-note]').dataset.note);
      return;
    }
    const i = shortcuts.indexOf(e.key.toLowerCase());
    if (i < 0) return;
    e.preventDefault();
    if (!e.repeat)
      pressKey(
        'keyboard' + e.code,
        Number(document.querySelector('.keyboard').dataset.pianoBase) + i,
        1,
        e.timeStamp,
      );
  });
  document.addEventListener('keyup', (e) => {
    releaseKey('keyboard' + e.code);
    releaseKey('access' + e.code);
  });
  window.addEventListener('blur', () => {
    for (const key of [...held.keys()]) releaseKey(key);
  });
}
