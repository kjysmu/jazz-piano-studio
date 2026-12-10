import { library, readDraft } from './arranger-library.js';
import { compile, startingState, reharmonized, pretty } from './content/arranger-model.js';
import { charts, getChart, chartFor, scoreLine, usesPickup } from './band-arrangements.js';
import { playBand, readyAudio } from './band-audio.js';
import { noteName, primePiano, stopMetro, stopSequence, playSequence } from './audio.js';
import { renderKeyboard, shortcutLabel } from './piano-keyboard.js';
import { midiControls, refreshMidi } from './midi-input.js';
import { updateEntryScore, highlightScore } from './score-view.js';
import { esc, link, icon, plural, toast } from './ui.js';
import { accountKey, addEvent } from './progress.js';
import { targets, scoreSelection, passageKeyboardRange, evaluate, summarize, advice } from './coach-model.js';

const $ = (id) => document.getElementById('coach-' + id);
const tunes = [...library, ...charts.filter((c) => !library.some((t) => t.id === c.id))];
const hands = { both: 'Both hands', left: 'Left hand', right: 'Right hand' };
const written = (row, n) => {
  const p = row?.pitches?.[row.notes.indexOf(n)];
  return p ? pretty(p) : noteName(n);
};
const names = (ns, row) => ns.map((n) => written(row, n)).join(' · ');
const number = (n) => Number(n.toFixed(2));
const barLabel = ({ first, last }) =>
  first === last ? 'bar ' + (first + 1) : 'bars ' + (first + 1) + '–' + (last + 1);
// Existing history entries use the full range as their comparison key.
const displayPassLabel = (label) => String(label).replace(/ · bars (\d+)–\1 · /, ' · bar $1 · ');
const signed = (n) =>
  n === null ? '—' : n === 0 ? 'On time' : Math.abs(n) + ' ms ' + (n < 0 ? 'early' : 'late');
const button = (action, label, primary = false, attrs = '') =>
  `<button type="button" class="button ${primary ? 'primary' : 'secondary'}" data-action="coach-${action}" ${attrs}>${label}</button>`;
const select = (id, title, map, current) =>
  `<label>${title}<select id="coach-${id}" data-coach="${id}">${Object.entries(map)
    .map(
      ([k, v]) =>
        `<option value="${esc(k)}" ${String(current) === k ? 'selected' : ''}>${esc(v)}</option>`,
    )
    .join('')}</select></label>`;
const input = (id, title, value, min, max) =>
  `<label>${title}<input type="number" min="${min}" max="${max}" value="${value}" data-coach="${id}" id="coach-${id}"></label>`;
const check = (id, title, on) =>
  `<label class="mc-check"><input type="checkbox" data-coach="${id}" id="coach-${id}" ${on ? 'checked' : ''}>${title}</label>`;
const scope = () => encodeURIComponent(accountKey());
const store = (id) => 'offbeat.coach.v1.' + scope() + '.' + id;
function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
let lineSize = 4;
let tune,
  versions,
  version,
  chart,
  range,
  groups,
  run,
  report,
  drill,
  page,
  pageBeats,
  selected,
  preview,
  keyRange,
  shortcutBase,
  bpm,
  hand = 'both',
  tolerance = 90,
  offset = 0,
  bass = true,
  drums = true,
  guide = false;
function choose(request) {
  const t = library.find((x) => x.id === tune.id),
    band = getChart(tune.id);
  versions = {};
  if (t) {
    const draft =
      readDraft(t, JSON.stringify(read('offbeat.arranger.v1.' + scope() + '.' + t.id, null))) ||
      startingState(t);
    const make = (d) => chartFor({ id: t.id, example: compile(t, d).score });
    versions.draft = ['My arrangement', make(draft)];
    versions.lead = [
      'Lead sheet',
      chartFor({
        id: t.id,
        example: compile(
          t,
          { ...startingState(t), key: draft.key, bpm: draft.bpm, feel: draft.feel },
          true,
        ).score,
      }),
    ];
    versions.model = [
      'Studio model',
      make({ ...startingState(t), key: draft.key, bpm: draft.bpm, feel: draft.feel }),
    ];
    if (t.alternate)
      versions.reharm = [
        'Reharmonization',
        make({ ...reharmonized(t), key: draft.key, bpm: draft.bpm, feel: draft.feel }),
      ];
  }
  if (band) versions.band = ['Bandstand chart', band];
  version = Object.hasOwn(versions, request) ? request : Object.keys(versions)[0];
  chart = versions[version][1];
  bpm = Math.max(45, Math.min(220, Math.round(chart.score.bpm)));
  range = { first: 0, last: Math.min(3, chart.bars.length - 1) };
  hand = chart.score.events.some((e) => e.lowerCount) ? 'both' : 'right';
}
export function coachPage(route = '') {
  leaveCoach();
  drill = null;
  const [id, qs] = route.split('?'),
    params = new URLSearchParams(qs);
  tune =
    tunes.find((x) => x.id === (id || read(store('last'), ''))) ||
    tunes.find((x) => x.id === 'standard-the-man-i-love') ||
    tunes[0];
  choose(params.get('version'));
  const bar = Number(params.get('bar')) - 1;
  if (Number.isInteger(bar) && bar >= 0 && bar < chart.bars.length)
    range = { first: bar, last: Math.min(bar + 3, chart.bars.length - 1) };
  save(store('last'), tune.id);
  offset = Number(read(store('offset'), 0)) || 0;
  return `<div class="mc" id="coach-root"><header class="mc-head"><div><span class="eyebrow accent">At the piano</span><h1>MIDI performance coach</h1><p>Learn the notes at your own pace, then play in time with the band.</p></div><div class="actions">${versions.draft ? link('arranger/' + tune.id, 'Arranging Studio', 'text-link', 'piano') : ''}${versions.band ? link('bandstand/' + tune.id, 'Bandstand', 'text-link', 'bandstand') : ''}</div></header>
 <section class="panel mc-settings"><fieldset id="coach-fields" aria-label="Practice settings"></fieldset>
 <div class="mc-input">${midiControls() || '<small>Web MIDI is unavailable here. Use the piano below or open this page in a browser with Web MIDI.</small>'}<span>Last key <b id="played-note">—</b></span></div></section>
 <div class="mc-grid"><section class="panel mc-music" data-score-id="coach" aria-label="Passage practice" tabindex="-1"><div class="mc-drill" id="coach-drill" hidden></div><div class="mc-line"><span class="eyebrow accent" id="coach-bars"></span><div class="actions">${button('prev', 'Previous')}${button('next', 'Next')}</div></div>
 <div class="mc-transport" id="coach-buttons"></div><p role="status" id="coach-status"></p>
 <div class="mc-meter"><i id="coach-fill"></i></div><div class="score-paper" id="coach-paper" data-score-paper="coach" aria-label="Practice score"></div>
 </section><aside class="panel mc-target"><span class="eyebrow" id="coach-position"></span><h2 id="coach-chord"></h2><div id="coach-stack" data-score-paper="coach-stack" class="score-paper"></div><div id="coach-notes"></div><p id="coach-hint"></p><div class="actions">${button('hear', 'Hear these notes', false, 'id="coach-hear"')}${button('drill', 'Practice this bar', false, 'id="coach-isolate" hidden')}</div></aside></div>
 <section id="coach-review" hidden class="panel" tabindex="-1"></section>
 <section class="panel mc-piano" id="coach-keys"><div class="mc-line"><h2>Practice keyboard</h2><div class="mc-key-legend"><span id="coach-key-target"><i aria-hidden="true">●</i> To play</span><span id="coach-key-found"><i aria-hidden="true">✓</i> Found</span></div></div>
 <div id="coach-keyboard"></div><div class="mc-line mc-key-controls"><span>Computer keys <b id="coach-key-range"></b></span><div class="actions">${button('down', '− Octave', false, 'id="coach-down" aria-label="Move computer keys down an octave"')}${button('up', '+ Octave', false, 'id="coach-up" aria-label="Move computer keys up an octave"')}${button('fit', 'Reset range', false, 'id="coach-fit"')}</div></div>
 <p>Tap the piano or type the shortcuts shown. The octave buttons move the shortcuts. In Step practice you can enter a chord one note at a time.</p></section>
 <section class="panel"><h2>Recent passes</h2><div id="coach-history"></div></section>
 <details class="panel mc-info"><summary>How the coach listens</summary><p>Play the written pitches in their written octaves. Select the part you are playing. The coach checks key attacks, including repeated notes, and skips tied continuations. When you start inside a tie, play the note once. Keep your own time in Step practice. The next shape appears after you find all its notes.</p><p>In a timed take, wait for the count. A pickup gets a separate count before its own bar. Notes are matched to the piano guide’s clock even when the guide is muted. Notes far from their cue can count as both a miss and an extra. Note accuracy divides correct attacks by expected attacks plus extras. Timing measures matched attacks inside your selected window. A complete chord lands together when the keys arrive within 75 ms.</p><p>This is a score-reading exercise. Intentional rolls, substitutions and expressive delays can lower the result. The coach does not grade dynamics, pedaling, release length or improvisation. Edit the score first to practice a different voicing.</p><p>Use wired audio when possible. If you consistently measure 60 ms late while playing with the click, try a timing offset of +60 ms. Positive values subtract delay. MIDI permission is requested only when you connect. Raw notes stay in memory. Recent summaries stay in this browser for the current profile. Only minutes you explicitly log enter your regular progress.</p></details></div>`;
}
export function attachCoach() {
  refreshMidi();
  reset();
  history();
}
function settings() {
  const presets = {
    first: 'Opening four bars',
    all: 'Full score',
    ...Object.fromEntries(
      chart.sections.map((s, i) => ['s' + i, s.name + ' · ' + s.firstBar + '–' + s.lastBar]),
    ),
    custom: 'Custom bars',
  };
  const preset =
    Object.keys(presets).find((k) => {
      const p = span(k);
      return p && p.first === range.first && p.last === range.last;
    }) || 'custom';
  $('fields').innerHTML =
    `<div class="mc-fields">${select('tune', 'Tune', Object.fromEntries(tunes.map((t) => [t.id, t.title + (t.short ? ' · excerpt' : '')])), tune.id)}${select('version', 'Score · ' + pretty(chart.score.key || 'C'), Object.fromEntries(Object.entries(versions).map(([k, v]) => [k, v[0]])), version)}${select('hand', 'Play', chart.score.events.some((e) => e.lowerCount) ? hands : { right: 'Written part' }, hand)}${input('bpm', 'Tempo (BPM)', bpm, 45, 220)}</div>
 <div class="mc-fields mc-range">${select('range', 'Passage', presets, preset)}${input('first', 'From bar', range.first + 1, 1, chart.bars.length)}${input('last', 'To bar', range.last + 1, 1, chart.bars.length)}<div class="mc-mix">${check('bass', 'Bass', bass)}${check('drums', 'Drums', drums)}${check('guide', 'Piano guide', guide)}</div></div>
 <details id="coach-options"><summary>Timing and MIDI sound</summary><div class="mc-mix">${select('tolerance', 'Timing window', { 140: 'Relaxed · ±140 ms', 90: 'Standard · ±90 ms', 55: 'Precise · ±55 ms' }, tolerance)}${input('offset', 'Timing offset (ms)', offset, -300, 300)}${check('silent', 'Mute MIDI echo for a keyboard with its own sound', read(store('silent'), false))}</div></details>`;
}
function span(k) {
  if (k === 'all') return { first: 0, last: chart.bars.length - 1 };
  if (k === 'first') return { first: 0, last: Math.min(3, chart.bars.length - 1) };
  const s = chart.sections[Number(k.slice(1))];
  return k.startsWith('s') && s ? { first: s.firstBar - 1, last: s.lastBar - 1 } : null;
}
export function coachChange(el) {
  if (run) return;
  const k = el.dataset.coach,
    v = el.value;
  if (k === 'tune') {
    location.hash = '/coach/' + v;
    return;
  }
  if (k === 'version' && Object.hasOwn(versions, v)) {
    const wasLead = version === 'lead';
    version = v;
    chart = versions[v][1];
    if (!chart.score.events.some((e) => e.lowerCount)) hand = 'right';
    else if (wasLead) hand = 'both';
    range.first = Math.min(range.first, chart.bars.length - 1);
    range.last = Math.min(range.last, chart.bars.length - 1);
  }
  if (k === 'hand') hand = v;
  if (k === 'bpm') bpm = Math.max(45, Math.min(220, Math.round(+v || bpm)));
  if (k === 'range') {
    const p = span(v);
    if (!p) {
      $('first').focus();
      return;
    }
    range = p;
  }
  if (k === 'first' || k === 'last') {
    range[k] = Math.max(0, Math.min(chart.bars.length - 1, Math.round(+v) - 1));
    if (range.first > range.last) range[k === 'first' ? 'last' : 'first'] = range[k];
  }
  if (k === 'bass') {
    bass = el.checked;
    return;
  }
  if (k === 'drums') {
    drums = el.checked;
    return;
  }
  if (k === 'guide') {
    guide = el.checked;
    return;
  }
  if (k === 'silent') {
    save(store('silent'), el.checked);
    return;
  }
  if (k === 'tolerance') {
    tolerance = +v;
    return;
  }
  if (k === 'offset') {
    offset = Math.max(-300, Math.min(300, Math.round(+v)));
    el.value = offset;
    save(store('offset'), offset);
    return;
  }
  if (drill && (k === 'version' || range.first !== drill.bar || range.last !== drill.bar)) drill = null;
  reset();
}
function practiceSettings() {
  return { range: { ...range }, hand, bpm, tolerance, bass, drums, guide };
}
function restoreSettings(settings) {
  ({ hand, bpm, tolerance, bass, drums, guide } = settings);
  range = { ...settings.range };
}
function focusMusic() {
  const music = $('paper').closest('section');
  music.focus({ preventScroll: true });
  music.scrollIntoView({ block: 'start' });
}
function practiceBar(bar, fromReview) {
  if (run || drill || !Number.isInteger(bar) || bar < range.first || bar > range.last) return;
  if (report) {
    report.minutes = $('minutes').value;
    report.moreBarsOpen = $('more-bars')?.open;
    report.attacksOpen = $('attack-list').open;
  }
  const settings = fromReview && report ? report.settings : practiceSettings();
  drill = { bar, settings, selected, preview, shortcutBase, report, fromReview };
  restoreSettings(settings);
  range = { first: bar, last: bar };
  reset();
  if (groups.length) void start('step');
  focusMusic();
}
function returnToPassage(retry) {
  if (!drill) return;
  const origin = drill;
  cancel();
  drill = null;
  restoreSettings(origin.settings);
  reset();
  if (shortcutBase !== origin.shortcutBase) {
    shortcutBase = origin.shortcutBase;
    keys();
  }
  if (retry && origin.report) {
    void start(origin.report.result.tolerance === null ? 'step' : 'timed');
    focusMusic();
    return;
  }
  show(origin.selected, origin.preview);
  report = origin.report;
  status('Back to ' + barLabel(range) + ' at ' + bpm + ' BPM.');
  if (report) drawReport(false);
  if (report && origin.fromReview) {
    const choice = $('review').querySelector(`[data-action="coach-drill"][data-bar="${origin.bar}"]`);
    (choice || $('review')).focus();
  } else focusMusic();
}
function reset() {
  stopSequence();
  lineSize = window.matchMedia('(max-width:570px)').matches
    ? 1
    : window.matchMedia('(max-width:1050px)').matches
      ? 2
      : 4;
  report = null;
  $('review').hidden = true;
  groups = targets(chart, range, hand);
  selected = 0;
  preview = null;
  page = null;
  keyRange = passageKeyboardRange(groups);
  shortcutBase = keyRange.shortcutBase;
  const banner = $('drill');
  banner.hidden = !drill;
  if (drill) {
    const original = drill.settings;
    banner.innerHTML = `<div><strong>Practicing bar ${drill.bar + 1}</strong><small>Original passage · ${barLabel(original.range)} · ${hands[original.hand]} · ${original.bpm} BPM</small></div>${button('return', drill.fromReview ? 'Back to results' : 'Back to passage')}`;
  } else banner.replaceChildren();
  settings();
  keys();
  controls();
  show(0);
  status(
    groups.length
      ? 'Listen first, find the shapes in Step practice, or start a timed take.'
      : 'No attacks for this hand here. Change the part or passage.',
  );
}
function status(s) {
  $('status').textContent = s;
}
function keys() {
  const first = Math.min(keyRange.first, Math.max(21, 12 * Math.floor(shortcutBase / 12)));
  const last = Math.max(keyRange.last, Math.min(108, 12 * Math.ceil((shortcutBase + 24) / 12)));
  const panel = $('keyboard');
  const extent = first + '-' + last;
  if (panel.dataset.extent !== extent) {
    panel.innerHTML = renderKeyboard(first, { last, shortcutBase, wrap: true });
    panel.dataset.extent = extent;
  } else {
    panel.firstElementChild.dataset.pianoBase = shortcutBase;
    for (const key of panel.querySelectorAll('[data-note]'))
      key.querySelector('.shortcut').textContent = shortcutLabel(Number(key.dataset.note), shortcutBase);
  }
  $('key-range').textContent = noteName(shortcutBase) + '–' + noteName(shortcutBase + 24);
  $('down').disabled = shortcutBase <= 21;
  $('up').disabled = shortcutBase >= 84;
  $('fit').disabled = shortcutBase === keyRange.shortcutBase;
  markKeys();
}
function controls() {
  $('fields').disabled = !!run;
  $('buttons').innerHTML = run
    ? button('stop', run.mode === 'listen' ? 'Stop' : 'Cancel pass', true)
    : button('listen', icon('play', 15) + ' Listen') +
      button('step', 'Step practice', false, groups.length ? '' : 'disabled') +
      button('timed', 'Start timed take', true, groups.length ? '' : 'disabled');
  $('hear').disabled = !!run && run.mode !== 'step';
}
function currentTarget() {
  return preview ? preview.target : groups[selected];
}
function paint() {
  const position = preview || groups[selected];
  const onPage = position && position.bar >= page && position.bar < page + lineSize;
  const index = onPage ? pageBeats.findLastIndex((beat) => beat <= position.beat + 1e-6) : null;
  highlightScore('coach', index, onPage ? position.bar - page : null);
}
function selectBar(bar, beatInBar) {
  const choice = scoreSelection(chart, range, hand, groups, bar, beatInBar);
  show(choice.index, choice.preview);
}
function sheet(start) {
  page = start;
  const end = Math.min(page + lineSize - 1, range.last);
  $('bars').textContent = barLabel({ first: page, last: end }) + ' of ' + chart.bars.length;
  for (const [k, off] of [
    ['prev', page <= range.first],
    ['next', end >= range.last],
  ])
    $('root').querySelector('[data-action=coach-' + k + ']').disabled = off || !!run;
  const line = scoreLine(chart, page, end);
  let beat = (page - range.first) * chart.meter;
  pageBeats = line.events.map((event) => {
    const startBeat = beat;
    beat += event.beats;
    return startBeat;
  });
  updateEntryScore($('paper'), line, {
    labels: true,
    onDraw: paint,
    onSelect: (i, localBar) => {
      if (run) return;
      const bar = page + localBar;
      selectBar(bar, Math.max(0, pageBeats[i] - (bar - range.first) * chart.meter));
      if (currentTarget()) hear();
      else stopSequence();
    },
  });
}
function show(i, inspection = null) {
  selected = i;
  preview = inspection;
  const g = currentTarget();
  const bar = preview?.bar ?? g?.bar ?? range.first;
  const pulse = preview?.pulse ?? g?.pulse ?? 1;
  const start = range.first + lineSize * Math.floor((bar - range.first) / lineSize);
  if (page !== start) sheet(start);
  else paint();
  $('fill').style.width = (groups.length ? (100 * Math.max(0, i)) / groups.length : 0) + '%';
  const location = 'Bar ' + (bar + 1) + ' · Beat ' + number(pulse);
  $('position').textContent = preview
    ? location + (g ? ' · Tied from the previous bar' : ' · Rest')
    : g ? location + ' · ' + (i + 1) + ' of ' + groups.length : 'No notes';
  const chords = chart.bars[bar];
  let pos = 0;
  $('chord').textContent = pretty(
    (
      chords.find((c) => {
        pos += c.beats;
        return pos > pulse - 1 + 0.00001;
      }) || chords[0]
    ).label,
  );
  $('stack').hidden = !g;
  if (g)
    updateEntryScore(
      $('stack'),
      {
        key: chart.score.key,
        meter: '4/4',
        staff: hand === 'both' ? 'grand' : hand === 'left' ? 'bass' : 'treble',
        events: [{ beats: 4, notes: g.notes, pitches: g.pitches, lowerCount: g.lowerCount }],
      },
      { compact: true },
    );
  else $('stack').replaceChildren();
  chips();
}
function chips() {
  const row = run?.mode === 'step' ? run.rows[selected] : null;
  const g = currentTarget();
  $('hear').disabled = !g || (!!run && run.mode !== 'step');
  const isolate = $('isolate');
  isolate.hidden = !!run || !!drill || !g || range.first === range.last;
  if (!isolate.hidden) {
    isolate.dataset.bar = g.bar;
    isolate.textContent = 'Practice bar ' + (g.bar + 1);
  }
  $('notes').innerHTML = (g?.notes || [])
    .map(
      (n, i) =>
        `<b class="${row?.hit.some((h) => h.midi === n) ? 'found' : ''}">${g.pitches?.[i] ? esc(pretty(g.pitches[i])) : noteName(n)}</b>`,
    )
    .join('');
  $('hint').textContent = row
    ? 'Play the marked keys in any order.'
    : preview
      ? g ? 'Keep these notes held in the passage. Play them once when starting this bar.' : 'This hand rests in this bar.'
      : 'Play these new attacks. Keep tied notes down.';
  markKeys();
}
function markKeys() {
  const group = currentTarget();
  const hits = run?.mode === 'step' ? run.rows[selected]?.hit : null;
  for (const key of $('keyboard').querySelectorAll('[data-note]')) {
    const midi = Number(key.dataset.note);
    const target = group?.notes.includes(midi);
    if (!target && !key.dataset.cue) continue;
    if (target) {
      const cue = hits?.some((hit) => hit.midi === midi) ? 'found' : 'target';
      if (cue !== key.dataset.cue) {
        key.dataset.cue = cue;
        key.setAttribute('aria-describedby', 'coach-key-' + cue);
      }
    } else {
      delete key.dataset.cue;
      key.removeAttribute('aria-describedby');
    }
    const name = target ? written(group, midi) : noteName(midi);
    const label = key.querySelector('.key-name');
    if (label.textContent !== name) {
      label.textContent = name;
      key.setAttribute('aria-label', 'Play ' + name);
    }
  }
}
function hear() {
  const g = currentTarget();
  if (!g) return;
  void playSequence({ bpm: 80, events: [{ beats: 1.5, notes: g.notes }] }).catch(() =>
    toast('Could not start piano audio.'),
  );
}

function cancel() {
  const old = run;
  run = null;
  old?.transport?.stop();
  clearTimeout(old?.timer);
  stopSequence();
}
export function leaveCoach() {
  if (run && $('root')) idle('Pass stopped. Start again when ready.');
  else if (run || $('root')) cancel();
}
function idle(message) {
  cancel();
  controls();
  sheet(page);
  chips();
  status(message);
}
async function start(mode) {
  cancel();
  stopMetro();
  report = null;
  $('review').hidden = true;
  const job = {
    mode,
    played: [],
    start: performance.now(),
    rows: groups.map((g) => ({ ...g, hit: [], extra: [] })),
  };
  run = job;
  controls();
  page = null;
  show(0);
  if (mode === 'step') {
    status('Play the first shape. Take as long as you need.');
    return;
  }
  status('Preparing the band…');
  try {
    const graph = await readyAudio();
    if (mode === 'listen' || guide) await primePiano(groups.flatMap((g) => g.notes));
    if (run !== job) return;
    job.context = graph.context;
    job.pickup = usesPickup(chart, range) ? chart.meter : 0;
    job.transport = playBand(graph, chart, range, bpm, 1, {
      guide: mode === 'listen' || guide ? 'all' : 'off',
      mix: { hand, bass, drums },
      countBeforePickup: true,
      onPosition: (beat) => {
        if (run !== job) return;
        const now = beat + job.pickup;
        if (now < 0) {
          status('Count in · ' + (chart.meter + Math.floor(now) + 1) + ' of ' + chart.meter);
          return;
        }
        const i = groups.findLastIndex((g) => g.beat <= now + 0.00001);
        if (i >= 0 && i !== selected) show(i);
        const bar = Math.min(range.last, range.first + Math.floor(now / chart.meter));
        if (bar < page || bar >= page + lineSize)
          sheet(range.first + lineSize * Math.floor((bar - range.first) / lineSize));
        const msg =
          (mode === 'listen' ? 'Listen' : 'Play') +
          ' · Bar ' +
          (bar + 1) +
          ' · Beat ' +
          (1 + Math.floor(now % chart.meter)) +
          (mode === 'timed' ? ' · ' + job.played.length + ' keys heard' : '');
        if ($('status').textContent !== msg) status(msg);
      },
      onFinish: () => {
        if (run !== job) return;
        if (mode === 'listen') {
          idle('Ready to play.');
          show(0);
          return;
        }
        job.timer = setTimeout(
          () => {
            if (run === job) finish(evaluate(groups, job.played, bpm, tolerance));
          },
          Math.max(180, offset + 150),
        );
      },
    });
  } catch {
    if (run === job) idle('Audio could not start. Check your audio output and try again.');
  }
}
// MIDI timestamps and DOM event timestamps share the performance clock. Map the
// event to audible output time, independently of drawing and scheduling delays.
function audioTime(ac, stamp) {
  const now = performance.now();
  const ts = ac.getOutputTimestamp?.();
  if (ts?.performanceTime > 0 && now - ts.performanceTime < 1000)
    return ts.contextTime + (stamp - ts.performanceTime) / 1000;
  return ac.currentTime + (stamp - now) / 1000 - (ac.outputLatency || 0);
}
export function coachNote(midi, stamp = performance.now()) {
  if (!run) return;
  if (run.mode === 'step') {
    const row = run.rows[selected];
    if (row.notes.includes(midi) && !row.hit.some((h) => h.midi === midi)) row.hit.push({ midi });
    else {
      row.extra.push(midi);
      status(noteName(midi) + ' is extra. Keep the notes you found and add the remaining pitches.');
      return;
    }
    chips();
    if (row.hit.length === row.notes.length) {
      if (selected === groups.length - 1) {
        finish(summarize(run.rows));
        return;
      }
      show(selected + 1);
      status('Shape found. Continue with the next attack.');
    } else
      status(
        'Still to play · ' +
          names(
            row.notes.filter((n) => !row.hit.some((h) => h.midi === n)),
            row,
          ),
      );
  } else if (run.mode === 'timed' && run.transport) {
    const ms =
      (audioTime(run.context, stamp) - run.transport.downbeat) * 1000 +
      (run.pickup * 60000) / bpm -
      offset;
    if (ms >= -Math.min(360, 33000 / bpm)) run.played.push({ midi, ms });
  }
}
const setting = () =>
  versions[version][0] +
  ' · ' +
  pretty(chart.score.key || 'C') +
  ' · ' +
  hands[hand] +
  ' · bars ' +
  (range.first + 1) +
  '–' +
  (range.last + 1);
function history() {
  const entries = read(store(tune.id), []);
  $('history').innerHTML =
    Array.isArray(entries) && entries.length
      ? entries
          .map(
            (x) =>
              `<div class="mc-pass"><div><b>${esc(x.score)}</b><small>${esc(displayPassLabel(x.label))}</small></div><small>${esc(new Date(x.at).toLocaleString())}</small></div>`,
          )
          .join('')
      : '<p>Finish a pass to see your last eight results for this tune on this device.</p>';
}
function finish(r) {
  const timed = r.tolerance !== null,
    minutes = Math.min(240, Math.max(1, Math.round((performance.now() - run.start) / 60000)));
  idle(timed ? 'Take complete. Review the notes below.' : 'Pass complete. Try the same phrase in time.');
  const label = setting() + ' · ' + (timed ? bpm + ' BPM · ±' + r.tolerance + ' ms' : 'Step practice');
  const score =
    r.accuracy +
    '% notes' +
    (timed && r.timing !== null ? ' · ' + r.timing + '% on time' : '') +
    ' · ' +
    r.clean +
    '/' +
    r.rows.length +
    ' clean attacks';
  const prior = read(store(tune.id), []);
  const previous = Array.isArray(prior)
    ? prior.find((x) => x.label === label && Number.isFinite(x.accuracy))
    : null;
  const delta = previous ? r.accuracy - previous.accuracy : 0;
  const trend = previous
    ? 'Previous pass with these settings · ' +
      previous.accuracy +
      '% notes' +
      (delta ? ' (' + (delta > 0 ? '+' : '') + delta + ' points this time)' : '') +
      (timed && previous.timing != null ? ' · ' + previous.timing + '% on time' : '')
    : '';
  const saved = save(
    store(tune.id),
    [
      { label, score, accuracy: r.accuracy, timing: r.timing, at: Date.now() },
      ...(Array.isArray(prior) ? prior : []),
    ].slice(0, 8),
  );
  history();
  report = { result: r, settings: practiceSettings(), label, trend, saved, minutes, logged: false };
  drawReport();
}
function barsToRevisit(bars) {
  if (!bars.length || drill) return '';
  const choices = (items) => items.map((bar) => {
    const issues = [
      bar.missing && plural(bar.missing, 'missing note'),
      bar.extra && plural(bar.extra, 'extra note'),
      bar.early && bar.early + ' early',
      bar.late && bar.late + ' late',
      bar.spread && plural(bar.spread, 'spread chord'),
    ].filter(Boolean).join(' · ');
    return `<button type="button" class="mc-bar-choice" data-action="coach-drill" data-bar="${bar.bar}"><strong>Practice bar ${bar.bar + 1}</strong><small>${issues}</small></button>`;
  }).join('');
  const more = bars.slice(3);
  return `<section class="mc-revisit" aria-label="Bars to revisit"><h3>Bars to revisit</h3><p>Choose a bar for Step practice.</p><div class="mc-bar-list">${choices(bars.slice(0, 3))}</div>${more.length ? `<details id="coach-more-bars" ${report.moreBarsOpen ? 'open' : ''}><summary>${plural(more.length, 'more bar')}</summary><div class="mc-bar-list">${choices(more)}</div></details>` : ''}</section>`;
}
function drillReturnButton() {
  if (!drill) return '';
  const passage = barLabel(drill.settings.range);
  if (!drill.report) return button('return', 'Back to ' + passage, true);
  const label = drill.report.result.tolerance === null
    ? 'Repeat steps for ' + passage
    : 'Retry ' + passage + ' at ' + drill.settings.bpm + ' BPM';
  return button('retry-passage', label, true);
}
function drawReport(moveFocus = true) {
  const { result: r, label, trend, saved, minutes, logged, settings } = report;
  const timed = r.tolerance !== null;
  const metric = (n, title, detail) =>
    `<div><small>${title}</small><strong>${n}</strong><small>${detail}</small></div>`;
  const timing = r.timing === null ? '—' : r.timing + '%';
  $('fill').style.width = '100%';
  $('review').hidden = false;
  $('review').innerHTML =
    `<span class="eyebrow accent">${timed ? 'Timed take' : 'Step practice'} · ${esc(tune.title)}</span><h2>${!r.hits && !r.extra ? 'No notes received' : r.weak === null ? 'Clean pass' : 'Your next practice target'}</h2><p>${esc(displayPassLabel(label))}</p>
 <div class="mc-metrics">${metric(r.accuracy + '%', 'Notes', r.expected - r.hits + ' missing · ' + r.extra + ' extra')}${metric(r.clean + '/' + r.rows.length, 'Clean attacks', r.hits + ' of ' + r.expected + ' notes found')}${r.chords ? metric(r.together + '/' + r.chords, timed ? 'Chords together' : 'Exact shapes', timed ? 'All notes within 75 ms' : 'No extra keys') : ''}${timed ? metric(timing, 'On time', 'Within ±' + r.tolerance + ' ms') + metric(signed(r.offset), 'Median placement', r.absolute === null ? 'No matched notes' : r.absolute + ' ms median absolute error') : ''}</div>
 ${trend ? '<p>' + esc(trend) + '</p>' : ''}<p class="mc-advice">${esc(advice(r, settings.bpm))}</p>${barsToRevisit(r.problemBars)}<div class="actions">${drillReturnButton()}${drill && !timed ? button('timed', 'Play this bar in time') : ''}${button('again', timed ? 'Retry timed take' : 'Repeat steps')}${button('slow', 'Try 15% slower', false, bpm <= 45 ? 'disabled' : '')}</div>
 <details id="coach-attack-list" ${report.attacksOpen === false ? '' : 'open'}><summary>Attack by attack</summary><div class="mc-breakdown">${r.rows
   .map((row, i) => {
     const issues = [
       row.missing.length ? 'Missing ' + names(row.missing, row) : '',
       row.extra.length ? 'Extra ' + names(row.extra) : '',
       row.spread > 75 ? 'Spread ' + row.spread + ' ms' : '',
     ].filter(Boolean);
     const times = timed
       ? row.hit.map((h) => written(row, h.midi) + ' ' + signed(h.delta)).join(' · ')
       : '';
     return `<div class="mc-row ${row.clean ? 'ok' : ''}"><button class="text-link" data-action="coach-review" data-index="${i}">Bar ${row.bar + 1} · ${number(row.pulse)}</button><div>${names(row.notes, row)}<small>${times}</small></div><b>${issues.join(' · ') || (row.outside ? 'Outside timing window' : 'Clean')}</b></div>`;
   })
   .join('')}</div></details>
 <p>${saved ? 'Summary saved on this device.' : 'Local history unavailable.'} Select a beat above to see and hear its written notes.</p>
 <div class="mc-mix"><label>Practice minutes<input type="number" id="coach-minutes" min="1" max="240" value="${esc(minutes)}" ${logged ? 'disabled' : ''}></label>${button('log', logged ? 'Added to My progress' : 'Add to My progress', false, logged ? 'disabled' : '')}</div>`;
  if (moveFocus) {
    $('review').focus({ preventScroll: true });
    $('review').scrollIntoView({ block: 'start' });
  }
}
export function coachAction(action, el) {
  if (action === 'return' || action === 'retry-passage') {
    returnToPassage(action === 'retry-passage');
    return;
  }
  if (action === 'stop') {
    idle('Stopped. This pass was not scored.');
    return;
  }
  if (action === 'hear') {
    hear();
    return;
  }
  if (['up', 'down', 'fit'].includes(action)) {
    shortcutBase = action === 'fit'
      ? keyRange.shortcutBase
      : Math.min(84, Math.max(21, shortcutBase + (action === 'up' ? 12 : -12)));
    keys();
    return;
  }
  if (run) return;
  if (action === 'prev' || action === 'next') {
    const next = page + (action === 'next' ? lineSize : -lineSize);
    if (next < range.first || next > range.last) return;
    const i = groups.findIndex((g) => g.bar >= next && g.bar < next + lineSize);
    if (i >= 0) show(i);
    else selectBar(next, 0);
    return;
  }
  if (action === 'review' && report) {
    show(+el.dataset.index);
    hear();
    focusMusic();
    return;
  }
  if (action === 'drill') {
    practiceBar(Number(el.dataset.bar), !!el.closest('#coach-review'));
    return;
  }
  if (action === 'slow') {
    bpm = Math.max(45, Math.round(bpm * 0.85));
    reset();
    focusMusic();
    return;
  }
  if (action === 'log') {
    if (!report || report.logged) return;
    const minutes = Number($('minutes').value);
    if (!Number.isInteger(minutes) || minutes < 1 || minutes > 240) {
      toast('Enter 1 to 240 minutes.');
      return;
    }
    addEvent('practice', tune.id, { minutes });
    report.minutes = minutes;
    report.logged = true;
    $('minutes').disabled = true;
    el.disabled = true;
    el.textContent = 'Added to My progress';
    return;
  }
  if (action === 'again' && report) {
    action = report.result.tolerance === null ? 'step' : 'timed';
  }
  if (['step', 'timed', 'listen'].includes(action)) {
    void start(action);
    focusMusic();
  }
}
