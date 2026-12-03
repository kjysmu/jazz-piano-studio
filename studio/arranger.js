import { library, keysFor, feels, readDraft, applyStyle } from './arranger-library.js';
import {
  compile,
  startingState,
  reharmonized,
  parseChord,
  symbol,
  transposeChord,
  shiftBetween,
  pretty,
  qualities,
  roots,
  shapes,
  rhythms,
  role,
  chordPitch,
  suggestedChanges,
} from './content/arranger-model.js';
import { midiForPitch, pitchForMidi } from './content/score-study.js';
import { chartFor, feelNames, usesPickup } from './band-arrangements.js';
import { readyAudio, playBand } from './band-audio.js';
import { primePiano, playSequence, stopSequence } from './audio.js';
import { updateEntryScore, highlightScore, printStaff } from './score-view.js';
import { passage, keyLabel } from './score-model.js';
import { accountKey, addEvent } from './progress.js';
import { esc, link, icon, toast } from './ui.js';

const $ = (id) => document.getElementById('ar-' + id);
const opt = (value, text, current) =>
  `<option value="${esc(value)}" ${String(value) === String(current) ? 'selected' : ''}>${esc(text)}</option>`;
const options = (map, current) =>
  Object.entries(map)
    .map(([k, v]) => opt(k, v, current))
    .join('');
const field = (id, name, html) =>
  `<label>${name}<select data-ar="${id}" id="ar-${id}">${html}</select></label>`;
const btn = (act, text, glyph = '', cls = 'secondary', attrs = '') =>
  `<button type="button" class="button ${cls}" data-action="ar-${act}" ${attrs}>${glyph ? icon(glyph, 15) : ''}${text}</button>`;
const tabs = (id, map, value) =>
  `<div class="ar-tabs" role="group" aria-label="${id}">${Object.entries(map)
    .map(([k, v]) => btn(id, v, '', '', `data-value="${k}" aria-pressed="${value === k}"`))
    .join('')}</div>`;
const views = { lead: 'Lead sheet', model: 'Model', reharm: 'Reharmonized', mine: 'My arrangement' };
const piano = { both: 'Both hands', left: 'Left only', right: 'Right only', off: 'No piano' };
const prefs = { hand: 'both', bass: true, drums: true, loop: false, count: false, range: 'all' };
const storage = (t) => 'offbeat.arranger.v1.' + encodeURIComponent(accountKey()) + '.' + t.id;
let hand = 'left',
  attackId;
let tune,
  draft,
  view,
  bar,
  cell,
  music,
  undo,
  redo,
  player,
  notice,
  storageOK,
  highlight,
  shownStart,
  keyboardBase;
const count = () => tune.bars.length;
const sectionAt = (b) => tune.sections.find((s) => b + 1 >= s.firstBar && b + 1 <= s.lastBar);
const lineAt = (b) => {
  const start = sectionAt(b).firstBar - 1;
  return start + Math.floor((b - start) / 4) * 4;
};
const lineLast = (b) => Math.min(lineAt(b) + 3, sectionAt(b).lastBar - 1);
const activeSlot = () =>
  music.slots.find((s) => s.bar === bar && s.i === cell) || music.slots.find((s) => s.bar === bar);
function read(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function save() {
  try {
    localStorage.setItem(storage(tune), JSON.stringify(draft));
    localStorage.setItem(storage({ id: 'last' }), tune.id);
    storageOK = true;
  } catch {
    storageOK = false;
  }
}
function rebuild() {
  const state =
    view === 'mine'
      ? draft
      : {
          ...(view === 'reharm' ? reharmonized(tune) : startingState(tune)),
          key: draft.key,
          bpm: draft.bpm,
          feel: draft.feel,
        };
  music = compile(tune, state, view === 'lead');
  if (!music.slots.some((s) => s.bar === bar && s.i === cell)) cell = 0;
}
export function arrangerPage(route = '') {
  leaveArranger();
  const [id, query] = route.split('?');
  tune =
    library.find((t) => t.id === (id || read(storage({ id: 'last' })))) ||
    library.find((t) => t.id === 'standard-tea-for-two');
  draft = readDraft(tune, read(storage(tune))) || startingState(tune);
  hand = 'left';
  attackId = null;
  bar = Number(tune.pickup);
  cell = 0;
  undo = [];
  redo = [];
  view = tune.alternate && new URLSearchParams(query).get('version') === 'reharm' ? 'reharm' : 'mine';
  notice = '';
  keyboardBase = null;
  highlight = null;
  save();
  rebuild();
  return `<div class="ar" id="ar-root"><div class="ar-heading"><div><span class="eyebrow accent">Interactive arranging studio</span><h1>${esc(tune.title)}</h1><p>${esc(tune.credit)} · ${count() - Number(tune.pickup)} bars${tune.pickup ? ' + pickup' : ''} · ${tune.short ? 'Workshop excerpt' : 'Full refrain'}</p></div><div class="actions">${link('coach/' + tune.id + '?version=draft', 'MIDI coach', 'button secondary', 'tempo')}${link('lesson/' + tune.id, 'Lesson', 'text-link', 'book')}${!tune.short ? link('bandstand/' + tune.id, 'Bandstand', 'text-link', 'bandstand') : ''}${btn('print', 'Print score', 'book')}</div></div>
 <div id="ar-controls" class="ar-transport panel"></div>
 <div class="ar-work"><div class="ar-main"><section class="ar-sheet panel" data-score-id="arranger"><div id="ar-sheet-head"></div>
 <div id="ar-paper" class="score-paper" data-score-paper="arranger" role="group" aria-label="Piano arrangement"></div>
 <div id="ar-strip"></div></section><div id="ar-cue" class="ar-cue"></div></div>
 <aside class="ar-edit panel" id="ar-editor" aria-label="Edit voicing"></aside></div>
 <section class="ar-map panel"><div class="split-head"><h2>Song form</h2><span class="muted">Choose any chord to work on it.</span></div><div id="ar-form"></div></section>
 <div class="ar-bottom"><div><h2>Take it to the piano</h2><p>${esc(tune.summary)}</p><p>Start with the lead sheet. Sing the melody over bass and drums, then listen to the model. In My arrangement, choose a chord and change one note. Compare the bar before moving on.</p>
 <p>${tune.short ? 'This editor starts from the workshop lead sheet with a new guide-tone part.' : tune.study || tune.id.startsWith('standard-') ? 'The model is the full lesson arrangement. The Bandstand plays that fixed chart. Hear your edits here with the same rhythm section.' : 'This editable version uses the full tune melody with a fresh shell accompaniment. The Bandstand keeps its original piano part.'} ${esc(tune.print || '')}</p>
 <div class="actions"><a class="text-link" target="_blank" rel="noopener noreferrer" href="${esc(tune.source.url)}">Published score ${icon('external', 13)}</a>${tune.study ? link('lesson/' + tune.study, 'Eight-bar workshop', 'text-link') : ''}${tune.short ? '' : link('quiz/tune-' + tune.id, 'Take the tune quiz', 'text-link', 'quiz')}</div></div>
 <div class="panel ar-log"><h3>Practice log</h3><p>Record time spent arranging or playing this tune.</p><label>Minutes <input id="ar-minutes" type="number" min="1" max="240" value="10"></label>${btn('log', 'Log practice', 'check')}<p id="ar-logged" role="status"></p></div></div></div>`;
}
function controls() {
  const group = (short, name) =>
    `<optgroup label="${name}">${library
      .filter((t) => !!t.short === short)
      .map((t) => opt(t.id, t.title, tune.id))
      .join('')}</optgroup>`;
  const check = (id, name) =>
    `<label class="ar-check"><input type="checkbox" data-ar="${id}" ${prefs[id] ? 'checked' : ''}>${name}</label>`;
  $('controls').innerHTML =
    `<div class="ar-fields">${field('tune', 'Standard', group(false, 'Full refrains') + group(true, 'Eight-bar workshops'))}
 ${field(
   'key',
   'Key',
   keysFor(tune)
     .map((k) => opt(k, keyLabel(k) + (k === tune.key ? ' · original' : ''), draft.key))
     .join(''),
 )}
 ${field('feel', 'Groove', feels.map((f) => opt(f, feelNames[f], draft.feel)).join(''))}
 <label>Tempo (BPM)<input type="number" data-ar="bpm" id="ar-bpm" min="45" max="220" value="${draft.bpm}"></label>
 ${field('range', 'Play', options({ all: 'Full score', section: 'This section', line: 'Visible bars', bar: 'Selected bar' }, prefs.range))}</div>
 <div class="ar-playrow">${btn('play', player ? 'Stop' : 'Play', '' + (player ? 'stop' : 'play'), 'primary', 'id="ar-play"')}
 <select aria-label="Piano part" data-ar="hand">${options(piano, prefs.hand)}</select>${check('bass', 'Bass')}${check('drums', 'Drums')}${check('loop', 'Loop')}${check('count', 'Count in')}
 <span role="status" class="ar-status" id="ar-status">${tune.pickup ? 'Pickup in the count-in' : 'Ready'}</span></div>`;
}
function chordButtons(b) {
  return `<div class="ar-bar"><small>${b + 1}</small><div>${music.slots
    .filter((s) => s.bar === b)
    .map(
      (s) =>
        `<button type="button" data-action="ar-select" data-bar="${b}" data-cell="${s.i}" aria-label="Bar ${b + 1}, beat ${s.start + 1}, ${esc(pretty(symbol(s.chord)))}" aria-pressed="${s.bar === bar && s.i === cell}">${esc(pretty(symbol(s.chord)))}</button>`,
    )
    .join('')}</div></div>`;
}
function bars(first, last) {
  return Array.from({ length: last - first + 1 }, (_, i) => chordButtons(first + i)).join('');
}
function form() {
  $('form').innerHTML = tune.sections
    .map(
      (s) =>
        `<div class="ar-section"><button data-action="ar-select" data-bar="${s.firstBar - 1}" data-cell="0">${esc(s.name)}</button><div class="ar-measures">${bars(s.firstBar - 1, s.lastBar - 1)}</div></div>`,
    )
    .join('');
}
function mark() {
  for (const el of $('root').querySelectorAll('.ar-bar button'))
    el.setAttribute('aria-pressed', String(+el.dataset.bar === bar && +el.dataset.cell === cell));
  highlightScore('arranger', highlight);
}
function sheet() {
  const first = (shownStart = lineAt(bar)),
    last = lineLast(bar),
    section = sectionAt(bar);
  $('sheet-head').innerHTML =
    `${tabs('view', tune.alternate ? views : { lead: views.lead, model: views.model, mine: views.mine }, view)}<div class="ar-line"><div><small class="eyebrow accent">Bars ${first + 1}${first === last ? '' : '–' + (last + 1)} of ${count()}</small><h2>${esc(section.name)}</h2></div><div>${btn('prev', '', 'previous', 'secondary', `aria-label="Previous score line" ${first === 0 ? 'disabled' : ''}`)}${btn('next', '', 'next', 'secondary', `aria-label="Next score line" ${last === count() - 1 ? 'disabled' : ''}`)}</div></div>`;
  const { events, indices } = passage(music.score, first, 0, last - first + 1);
  updateEntryScore(
    $('paper'),
    { ...music.score, startBar: first + 1, events },
    {
      labels: true,
      onDraw: mark,
      onSelect: (i) => {
        const s = music.slots.findLast((s) => s.event <= indices[i]);
        attackId = music.score.events[indices[i]].attackId;
        select(s.bar, s.i);
        hear();
      },
    },
  );
  $('strip').innerHTML =
    `<div class="ar-measures">${bars(first, last)}</div><p class="ar-help">${events[0].holdRight && events[0].notes.length > events[0].lowerCount ? 'Carry the opening right-hand notes over from the previous line. ' : ''}Tap a note or a chord to select its harmony. The number above each group is the bar.</p>${btn('jump-edit', 'Edit selected chord', 'piano', 'secondary ar-mobile')}`;
  $('cue').innerHTML =
    `<span class="eyebrow">At the piano</span><p>${esc(view === 'reharm' ? tune.alternate.tips[tune.sections.indexOf(section) - Number(tune.pickup)] || section.tip : section.tip || tune.summary)}</p>`;
}
const attack = (s) => s.attacks.find((a) => a.id === attackId) || s.attacks[0];
const selectedNotes = (s) => (hand === 'left' ? s.notes : attack(s)?.inner || []);
function keyStart(s) {
  const anchor =
    hand === 'left' ? (s.notes[0] ?? 45) : attack(s) ? midiForPitch(attack(s).top) - 12 : 48;
  return keyboardBase ?? Math.max(24, Math.min(60, 12 * Math.floor(anchor / 12)));
}
function keyboard(s) {
  const a = attack(s),
    right = hand === 'right';
  const low = keyStart(s);
  const choose = tabs('hand', { left: 'Left hand', right: 'Right hand' }, hand);
  if (right && !a)
    return choose + '<p>The melody rests here. Select a change with a melody note to add harmony.</p>';
  const top = right ? midiForPitch(a.top) : null;
  const picker = right
    ? field(
        'attack',
        'Melody note',
        s.attacks
          .map((m) =>
            opt(m.id, 'Beat ' + m.beat + ' · ' + pretty(m.top) + (m.continued ? ' · held' : ''), a.id),
          )
          .join(''),
      )
    : '';
  const keys = Array.from({ length: 25 }, (_, i) => low + i);
  let whites = 0;
  return `${choose}${picker}<div class="ar-key-head"><span>${right ? 'Harmonize ' + pretty(a.top) : 'Build the left hand'}</span><div>${btn('down', '−8ve', '', 'plain', low <= 24 ? 'disabled' : '')}${btn('up', '+8ve', '', 'plain', low >= 60 ? 'disabled' : '')}</div></div><div class="ar-keys" role="group" aria-label="Left hand piano">${keys
    .map((n) => {
      const black = [1, 3, 6, 8, 10].includes(n % 12);
      const pos = whites - (black ? 0.32 : 0);
      if (!black) whites++;
      const name = pretty(chordPitch(n, s.chord, draft.key));
      return `<button type="button" class="${black ? 'black' : ''}" style="left:${(pos * 100) / 15}%" aria-label="${name}" title="${name}" data-action="ar-note" data-value="${n}" aria-pressed="${selectedNotes(s).includes(n)}" ${right && (n >= top || n < top - 12) ? 'disabled' : ''} ${n === top ? 'data-melody="true"' : ''}>${n % 12 === 0 ? name : ''}</button>`;
    })
    .join('')}</div>`;
}
function voicingStaff(s) {
  const pitches = [
    ...s.notes.map((n) => chordPitch(n, s.chord, draft.key)),
    ...(attack(s)?.pitches || []),
  ];
  updateEntryScore(
    $('stack'),
    {
      key: draft.key,
      staff: 'grand',
      meter: '4/4',
      events: [{ beats: 4, pitches, notes: pitches.map(midiForPitch), lowerCount: s.notes.length }],
    },
    { compact: true },
  );
}
function editor() {
  const coach = $('root').querySelector('a[href^="#/coach/"]');
  if (coach)
    coach.href =
      '#/coach/' + tune.id + '?version=' + ({ mine: 'draft' }[view] || view) + '&bar=' + (bar + 1);
  const s = activeSlot(),
    c = s.chord;
  const saved = storageOK ? 'Draft saved on this device' : 'Storage unavailable. Keep this tab open.';
  const history = `<div class="ar-history">${btn('undo', 'Undo', '', 'plain', undo.length ? '' : 'disabled')}${btn('redo', 'Redo', '', 'plain', redo.length ? '' : 'disabled')}<small>${saved}</small></div>`;
  const heading = `<div class="ar-line"><div><span class="eyebrow accent">Bar ${bar + 1} · Beat ${s.start + 1}</span><h2>${esc(pretty(symbol(c)))}</h2></div>${btn('hear', 'Hear voicing', 'play')}</div>`;
  const a = attack(s);
  const notes = `<div class="ar-stack"><div class="score-paper" id="ar-stack" data-score-paper="arranger-stack" aria-label="Voicing held on the grand staff"></div><div><div class="ar-tones"><small>Left</small>${s.notes.map((n) => `<span>${pretty(chordPitch(n, c, draft.key))} <small>${role(n, c)}</small></span>`).join('') || '<small>Rest</small>'}</div>${a ? `<div class="ar-tones"><small>Right</small>${a.pitches.map((p) => `<span>${pretty(p)} <small>${role(midiForPitch(p), c)}</small></span>`).join('')}</div>` : ''}
 <p class="ar-help">Melody · ${[...new Set(s.melody)].map((n) => pretty(pitchForMidi(n, draft.key)) + ' (' + role(n, c) + ')').join(', ') || 'rest'}</p></div></div>`;
  if (player) {
    // Keep the stop button in place while the highlighted notes change under the pointer.
    if (!$('now'))
      $('editor').innerHTML = btn('play', 'Stop to edit', 'stop') + '<div id="ar-now"></div>';
    $('now').innerHTML =
      `<span class="eyebrow accent">Bar ${bar + 1} · Beat ${s.start + 1}</span><h2>${esc(pretty(symbol(c)))}</h2>` +
      notes;
    voicingStaff(s);
    return;
  }
  if (view !== 'mine') {
    $('editor').innerHTML =
      heading +
      notes +
      (view === 'reharm'
        ? `<h3>${esc(tune.alternate.title)}</h3><p>${esc(tune.alternate.tips[tune.sections.indexOf(sectionAt(bar)) - Number(tune.pickup)] || 'Count the pickup into the first phrase.')}${draft.key !== tune.key ? ' Pitch names in the lesson refer to the original key.' : ''}</p><div class="actions">${btn('compare', 'Compare bar', 'headphones', 'primary')}${btn('copy-reharm', 'Copy to my arrangement', 'piano')}</div><p class="ar-help">Compare plays the model first. Copy replaces the whole draft. Undo restores it.</p>`
        : `<p>${view === 'lead' ? 'The melody plays alone on the piano. Listen for space between its phrases.' : 'This is the starting piano arrangement. Your edits are saved separately.'}</p>${btn('view', 'Edit my arrangement', 'piano', 'primary', 'data-value="mine"')}`);
    voicingStaff(s);
    return;
  }
  const item = draft.bars[bar][cell];
  const next = music.slots[music.slots.indexOf(s) + 1]?.chord;
  const subs = suggestedChanges(c, next);
  const rootOptions = (selected) => roots.map((n) => opt(n, pretty(n), selected)).join('');
  const warnings = [];
  if (s.attacks.some((a) => a.inner.length && a.inner[0] <= s.notes.at(-1)))
    warnings.push('The hands overlap. Lower the left hand or move the right-hand harmony up.');
  if (s.notes.length && s.notes.at(-1) - s.notes[0] > 12)
    warnings.push('This shape spans more than an octave. Try moving an outer note inward.');
  if (s.notes.at(-1) >= s.ceiling && s.melody.length)
    warnings.push('The left hand reaches into the melody. Try a lower inversion.');
  if (s.melody.some((m) => s.notes.some((n) => Math.abs(m - n) === 1 || m - n === 13)))
    warnings.push(
      'Listen for a half step or minor ninth against the melody. Keep the tension if it resolves the way you want.',
    );
  const shapeMap = { ...shapes, ...(item.custom ? { custom: 'My notes' } : {}) };
  $('editor').innerHTML =
    heading +
    `<div class="ar-fields ar-harmony">
 ${field('root-note', 'Root', rootOptions(c.root))}${field(
   'quality',
   'Chord',
   Object.keys(qualities)
     .map((q) => opt(q, q ? pretty(q) : 'Major', c.quality))
     .join(''),
 )}
 ${field('bass-note', 'Bass', opt('', 'Root', c.bass) + rootOptions(c.bass))}</div>
 <div class="ar-fields ar-pair">${field('shape', 'Voicing', options(shapeMap, item.custom ? 'custom' : item.shape))}${field('rhythm', 'Rhythm', options(rhythms, item.rhythm))}</div>
 ${keyboard(s)}${notes}<p class="ar-help">${hand === 'right' ? 'Add up to four notes within an octave below the green melody key. Tied notes keep their harmony.' : 'Tap keys to add or remove notes. Switch to Right hand to harmonize the melody.'}</p>
 ${warnings.map((w) => `<p class="ar-warning">${w}</p>`).join('')}
 <div class="actions">${btn('compare', 'Compare bar', 'headphones', 'secondary', 'title="Play the model, then your bar"')}${btn('split', 'Split chord', 'plus', 'plain', item.beats < 2 ? 'disabled' : '')}${draft.bars[bar].length > 1 ? btn('join', 'Join chords', '', 'plain') : ''}</div>
 <p class="ar-feedback" role="status">${esc(notice)}</p>
 <details class="ar-sub" ${subs.length ? 'open' : ''}><summary>Try a substitution</summary>${subs.map(([name, value, hint]) => `<button data-action="ar-sub" data-value="${esc(value)}"><strong>${pretty(value)}</strong>${esc(name)}</button><p>${esc(hint)}</p>`).join('') || '<p>Choose a root and chord quality above to replace this harmony.</p>'}</details>
 <details class="ar-whole"><summary>Change the whole arrangement</summary><p>Apply a left-hand shape throughout and return the right hand to single melody notes. Restore model also resets the chords. Undo brings your edits back.</p><div class="actions">${['shell', 'guides', 'color', 'open', 'silent'].map((k) => btn('style', shapes[k], '', 'secondary', 'data-value="' + k + '"')).join('')}${btn('style', 'Restore model', '', 'plain', 'data-value="written"')}</div></details>
 ${history}${btn('jump-score', 'Back to score', 'previous', 'secondary ar-mobile')}`;
  voicingStaff(s);
}
export function attachArranger() {
  controls();
  form();
  sheet();
  editor();
  mark();
}
function focusAfter(fn) {
  const el = document.activeElement;
  const selector = el?.id
    ? '#' + CSS.escape(el.id)
    : el?.dataset.action
      ? '[data-action="' +
        el.dataset.action +
        '"]' +
        (el.dataset.value !== undefined ? '[data-value="' + CSS.escape(el.dataset.value) + '"]' : '')
      : null;
  const open = $('editor').querySelector('.ar-whole')?.open;
  fn();
  if (open && $('editor').querySelector('.ar-whole')) $('editor').querySelector('.ar-whole').open = true;
  if (selector) $('root').querySelector(selector)?.focus({ preventScroll: true });
}
function redraw() {
  rebuild();
  focusAfter(attachArranger);
}
function select(b, i = 0) {
  stop();
  bar = b;
  cell = i;
  notice = '';
  keyboardBase = null;
  if (shownStart !== lineAt(bar)) sheet();
  editor();
  mark();
}
function commit(change, message = '', audition = false) {
  stop();
  undo.push(draft);
  if (undo.length > 80) undo.shift();
  redo = [];
  draft = structuredClone(draft);
  change();
  notice = message;
  save();
  redraw();
  if (audition) hear();
}
function hear() {
  stop();
  const s = activeSlot();
  const notes = [...s.notes, ...(attack(s)?.pitches.map(midiForPitch) || [])];
  if (!notes.length) {
    toast('This moment is silent.');
    return;
  }
  void playSequence({ bpm: 80, events: [{ beats: 1.8, notes }] }).catch(() =>
    toast('The piano could not start.'),
  );
}
function stop() {
  stopSequence();
  const was = player;
  player = null;
  was?.transport?.stop();
  highlight = null;
  if (!was || !$('controls')) return;
  if (was.compare) {
    view = was.returnView;
    bar = was.bar;
    cell = was.cell;
    redraw();
  } else {
    controls();
    mark();
    editor();
  }
}
export function leaveArranger() {
  stop();
}
function range() {
  const section = sectionAt(bar);
  switch (prefs.range) {
    case 'bar':
      return { first: bar, last: bar };
    case 'line':
      return { first: lineAt(bar), last: lineLast(bar) };
    case 'section':
      return { first: section.firstBar - 1, last: section.lastBar - 1 };
    default:
      return { first: 0, last: count() - 1 };
  }
}
async function start(compare = false) {
  stop();
  const job = { compare, bar, cell, returnView: view };
  player = job;
  const span = compare ? { first: bar, last: bar } : range();
  const play = async (stage) => {
    if (player !== job) return;
    if (compare) {
      view = stage;
      redraw();
    } else {
      controls();
      editor();
    }
    const chart = chartFor({ id: tune.id, example: music.score });
    const pickup = usesPickup(chart, span);
    const guide = prefs.hand === 'off' && !compare ? 'off' : 'all';
    const mix = { ...prefs, hand: compare ? 'both' : prefs.hand };
    if (guide === 'off' && !mix.bass && !mix.drums) {
      stop();
      toast('Turn on at least one part.');
      return;
    }
    $('status').textContent = 'Preparing the band…';
    const [graph] = await Promise.all([
      readyAudio(),
      guide === 'off' ? null : primePiano(music.score.events.flatMap((e) => e.notes)),
    ]);
    if (player !== job) return;
    const starts = [];
    let time = 0;
    for (const e of music.score.events) {
      starts.push(time);
      time += e.beats;
    }
    const base = 4 * (span.first + Number(pickup));
    job.transport = playBand(graph, chart, span, draft.bpm, 1, {
      guide,
      mix,
      loop: !compare && prefs.loop,
      countIn: !compare && (prefs.count || pickup),
      onPosition: (beat) => {
        if (player !== job) return;
        const at = base + beat;
        if (beat < 0 && !pickup) {
          $('status').textContent = 'Count in · ' + (5 + Math.floor(beat));
          return;
        }
        const index = starts.findLastIndex((t) => t <= at);
        const slot = music.slots.findLast((s) => s.event <= index);
        if (!slot) return;
        const playingAttack = music.score.events[index].attackId;
        const changed = bar !== slot.bar || cell !== slot.i || playingAttack !== attackId;
        attackId = playingAttack;
        bar = slot.bar;
        cell = slot.i;
        highlight = index - music.slots.find((s) => s.bar === lineAt(bar)).event;
        if (shownStart !== lineAt(bar)) sheet();
        if (changed) {
          keyboardBase = null;
          editor();
        }
        mark();
        $('status').textContent =
          (compare ? views[stage] + ' · ' : '') +
          'Bar ' +
          (bar + 1) +
          ' · ' +
          pretty(symbol(slot.chord));
      },
      onFinish: () => {
        if (player !== job) return;
        if (compare && stage === 'model') void play(job.returnView).catch(failed);
        else stop();
      },
    });
  };
  function failed() {
    if (player === job) {
      stop();
      toast('Playback could not start. Try again.');
    }
  }
  try {
    await play(compare ? 'model' : view);
  } catch {
    failed();
  }
}
async function print() {
  stop();
  $('print')?.remove();
  const paper = document.createElement('article');
  paper.id = 'ar-print';
  paper.innerHTML = `<h1>${esc(tune.title)}</h1><p>${esc(tune.credit)} · ${keyLabel(draft.key)} · ${draft.bpm} BPM · ${feelNames[draft.feel]} · ${views[view]}</p>`;
  document.body.append(paper);
  try {
    const guide = document.createElement('p');
    guide.textContent = tune.sections.map((s) => s.firstBar + ' · ' + s.name).join('   /   ');
    paper.append(guide);
    const lines = document.createElement('div');
    lines.className = 'printed-lines';
    paper.append(lines);
    await printStaff(lines, music.score);
    await document.fonts.ready;
    window.addEventListener('afterprint', () => paper.remove(), { once: true });
    window.print();
  } catch {
    paper.remove();
    toast('Could not prepare the printed score.');
  }
}
export function arrangerChange(el) {
  const k = el.dataset.ar,
    v = el.type === 'checkbox' ? el.checked : el.value;
  if (k === 'attack') {
    stop();
    attackId = v;
    keyboardBase = null;
    focusAfter(editor);
    hear();
    return;
  }
  if (k === 'tune') {
    location.hash = '/arranger/' + v;
    return;
  }
  if (Object.hasOwn(prefs, k)) {
    stop();
    prefs[k] = v;
    controls();
    return;
  }
  if (k === 'bpm') {
    if (!Number.isInteger(+v) || +v < 45 || +v > 220) {
      el.value = draft.bpm;
      toast('Choose a tempo from 45 to 220 BPM.');
      return;
    }
    commit(() => (draft.bpm = +v));
    return;
  }
  if (k === 'key' || k === 'feel') {
    keyboardBase = null;
    commit(() => (draft[k] = v));
    return;
  }
  const c = { ...activeSlot().chord };
  if (['quality', 'root-note', 'bass-note'].includes(k)) {
    c[{ 'root-note': 'root', 'bass-note': 'bass', quality: 'quality' }[k]] = v;
    replaceChord(c);
    return;
  }
  commit(
    () => {
      const item = draft.bars[bar][cell];
      item[k] = v;
      if (k === 'shape') delete item.custom;
    },
    '',
    true,
  );
}
function replaceChord(c) {
  const transposed = transposeChord(c, draft.key, tune.key);
  commit(
    () => {
      const item = draft.bars[bar][cell];
      Object.assign(item, { root: transposed.root, quality: transposed.quality, bass: transposed.bass });
      delete item.custom;
    },
    'The bass follows the new harmony. Compare the bar to hear the change.',
    true,
  );
}
export function arrangerAction(action, el) {
  const v = el.dataset.value;
  if (action === 'jump-edit' || action === 'jump-score') {
    const target = action === 'jump-edit' ? $('editor') : $('controls');
    target.scrollIntoView({ block: 'start' });
    target.querySelector('button,select')?.focus({ preventScroll: true });
    return;
  }
  if (action === 'play') {
    if (player) stop();
    else void start();
    return;
  }
  if (action === 'compare') {
    void start(true);
    return;
  }
  if (action === 'hear') {
    hear();
    return;
  }
  if (action === 'print') {
    void print();
    return;
  }
  if (action === 'log') {
    const minutes = Number($('minutes').value);
    if (!Number.isInteger(minutes) || minutes < 1 || minutes > 240) {
      toast('Enter 1 to 240 minutes.');
      return;
    }
    addEvent('practice', tune.id, { minutes });
    $('logged').textContent = minutes + ' min added to My progress.';
    return;
  }
  if (action === 'select') {
    select(+el.dataset.bar, +el.dataset.cell);
    if (el.closest('#ar-form')) $('root').scrollIntoView({ block: 'start' });
    return;
  }
  if (action === 'prev' || action === 'next') {
    select(action === 'prev' ? shownStart - 1 : lineLast(bar) + 1);
    return;
  }
  if (action === 'view') {
    stop();
    view = v;
    notice = '';
    redraw();
    return;
  }
  if (action === 'undo' || action === 'redo') {
    stop();
    const from = action === 'undo' ? undo : redo,
      to = action === 'undo' ? redo : undo;
    if (!from.length) return;
    to.push(draft);
    draft = from.pop();
    save();
    notice = '';
    keyboardBase = null;
    redraw();
    return;
  }
  if (action === 'copy-reharm' && tune.alternate) {
    commit(() => {
      draft = { ...reharmonized(tune), key: draft.key, bpm: draft.bpm, feel: draft.feel };
      view = 'mine';
      cell = 0;
    }, 'Copied the full reharmonization. Undo restores the previous draft.');
    return;
  }
  if (action === 'style') {
    commit(() => {
      draft = applyStyle(tune, draft, v);
      cell = 0;
    }, 'Updated the whole score. Undo restores your previous arrangement.');
    return;
  }
  if (action === 'sub') {
    replaceChord(parseChord(v));
    return;
  }
  const s = activeSlot();
  if (action === 'hand') {
    stop();
    hand = v;
    keyboardBase = null;
    focusAfter(editor);
    return;
  }
  if (action === 'up' || action === 'down') {
    keyboardBase = Math.max(24, Math.min(60, keyStart(s) + (action === 'up' ? 12 : -12)));
    editor();
    return;
  }
  if (action === 'note') {
    const n = +v;
    const notes = selectedNotes(s);
    if (!notes.includes(n) && notes.length >= (hand === 'left' ? 5 : 4)) {
      toast('Remove a note before adding another.');
      return;
    }
    const edited = notes.includes(n)
      ? notes.filter((p) => p !== n)
      : [...notes, n].sort((a, b) => a - b);
    keyboardBase = keyStart(s);
    const original = edited.map((p) => p - shiftBetween(tune.key, draft.key));
    commit(
      () => {
        if (hand === 'right') draft.inner[attack(s).id] = original;
        else draft.bars[bar][cell].custom = original;
      },
      '',
      true,
    );
    return;
  }
  if (action === 'split')
    commit(() => {
      const row = draft.bars[bar],
        c = row[cell],
        left = Math.ceil(c.beats / 2);
      row.splice(cell, 1, { ...c, beats: left }, { ...c, beats: c.beats - left });
      cell++;
    }, 'Choose a new harmony for the second part.');
  if (action === 'join')
    commit(() => {
      const row = draft.bars[bar],
        first = cell === row.length - 1 ? cell - 1 : cell;
      row.splice(first, 2, { ...row[cell], beats: row[first].beats + row[first + 1].beats });
      cell = first;
    }, 'Kept the selected harmony across both changes.');
}
