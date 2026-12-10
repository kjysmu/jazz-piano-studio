import { esc, icon, toast } from './ui.js';
import { playSequence, stopSequence } from './audio.js';
import { notate, keyLabel, prettyPitch, writtenPitches, beatsPerBar, passage } from './score-model.js';

const entries = new Map();
let library,
  observer,
  active,
  rate = 1;
const revealed = new Set();
const loops = new Set();
const measures = new Map();

function engraver() {
  if (window.ABCJS) return Promise.resolve(window.ABCJS);
  if (!library) {
    library = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = new URL('./vendor/abcjs/abcjs-basic-min.js', import.meta.url).href;
      script.onload = () => resolve(window.ABCJS);
      script.onerror = () => {
        library = undefined;
        script.remove();
        reject(new Error('Score library could not load'));
      };
      document.head.append(script);
    });
  }
  return library;
}
export function beginScoreLayout() {
  observer?.disconnect();
  entries.clear();
}
export function leaveScores() {
  if (active) stopSequence();
  revealed.clear();
  loops.clear();
  measures.clear();
}

function eventText(e, key) {
  const pitches = writtenPitches(e, key).map(prettyPitch).join(' + ') || 'Rest';
  const n = Math.round(e.beats * 100) / 100;
  const duration = Math.abs(e.beats - 1 / 3) < 0.001 ? '⅓' : Math.abs(e.beats - 2 / 3) < 0.001 ? '⅔' : n;
  const held = [
    e.holdLeft && e.lowerCount ? 'hold left' : '',
    e.holdRight && e.notes.length > (e.lowerCount || 0) ? 'hold right' : '',
  ].filter(Boolean);
  return [e.chord, pitches, ...held, duration + (n === 1 ? ' beat' : ' beats')]
    .filter(Boolean)
    .join(' · ');
}
function textAlternative(score) {
  const notes = score.events.map((e) => `<li>${esc(eventText(e, score.key))}</li>`).join('');
  return `<details class="score-transcript"><summary>Text version of the score</summary><ol>${notes}</ol></details>`;
}
function paper(id) {
  return `<div class="score-paper" data-score-paper="${esc(id)}" role="group" aria-label="Staff notation"></div>`;
}
export async function printStaff(el, score) {
  const abcjs = await engraver();
  const { abc } = notate(score, { width: 880, labels: true });
  abcjs.renderAbc(el, abc, {
    oneSvgPerLine: true,
    responsive: 'resize',
    staffwidth: 845,
    format: { stretchlast: 1, sysstaffsep: 45 },
    foregroundColor: '#171311',
  });
  // Keep the engraver's cross-system ties, but let the browser paginate between systems.
  const lines = Array.from(el.querySelectorAll('svg'), (svg) => {
    const row = document.createElement('div');
    svg.style.cssText = 'display:block;position:static;width:100%;height:auto';
    row.append(svg);
    return row;
  });
  el.removeAttribute('style');
  el.replaceChildren(...lines);
}
export function progressionStaff(score) {
  entries.set('progression', { score, labels: true, external: true });
  return `<div class="progression-score" data-score-id="progression">${paper('progression')}</div>`;
}
export function scoreChoice(id, score, description) {
  entries.set(id, { score, compact: true, labels: Boolean(score.showChords) });
  return `<span class="score-answer"><span class="sr">${esc(description)}</span><span class="score-paper compact" data-score-paper="${esc(id)}" aria-hidden="true"></span></span>`;
}
export function updateEntryScore(el, score, options = { compact: true }) {
  const id = el.dataset.scorePaper;
  entries.set(id, { score, ...options });
  delete el.dataset.width;
  observer?.observe(el);
  void drawPaper(el);
}
function measurePicker(id, score) {
  const beats = score.events.reduce((n, e) => n + e.beats, 0);
  const bars = Math.ceil(beats / beatsPerBar(score) - 0.000001);
  if (bars < 2) return '';
  const selected = measures.get(id)?.value;
  const options = Array.from(
    { length: bars },
    (_, i) => `<option value="${i}" ${selected === String(i) ? 'selected' : ''}>Bar ${i + 1}</option>`,
  ).join('');
  const sections = (score.sections || [])
    .map(
      ({ name, firstBar, lastBar }, i) =>
        `<option value="section-${i}" ${selected === 'section-' + i ? 'selected' : ''}>${esc(name)} · bars ${firstBar}–${lastBar}</option>`,
    )
    .join('');
  const choices = sections
    ? `<optgroup label="Form sections">${sections}</optgroup><optgroup label="Individual bars">${options}</optgroup>`
    : options;
  return `<label class="measure-picker"><span>Passage</span><select data-score-measure aria-label="Practice passage"><option value="">Full score</option>${choices}</select></label>`;
}
const scoreLabels = {
  lesson: 'Piano score',
  read: 'Read the score',
  listen: 'Listening study',
  reference: 'Related score',
  voicing: 'Chord reference',
};
function playButton(id, label, style = 'secondary') {
  const running = active?.id === id;
  return `<button type="button" class="button ${style}" data-score-action="play" data-label="${esc(label)}" aria-pressed="${running}">${icon(running ? 'stop' : 'play', 15)} ${running ? 'Stop' : 'Play'} ${esc(label)}</button>`;
}
export function shortScore(id, score, label) {
  entries.set(id, { score, compact: true, labels: true });
  return `<div class="short-score" data-score-id="${esc(id)}">${paper(id)}${playButton(id, label)}</div>`;
}
export function playStudyBars(id, first, last) {
  const panel = box(id);
  const picker = panel?.querySelector('[data-score-measure]');
  if (!picker) return;
  const value =
    first === last
      ? String(first - 1)
      : 'section-' +
        entries
          .get(id)
          .score.sections.findIndex((section) => section.firstBar === first && section.lastBar === last);
  picker.value = value;
  measures.set(id, { value, start: first - 1, count: last - first + 1 });
  refreshArrangement(id);
  void startScore(id);
  panel.scrollIntoView({ block: 'start' });
}
function speedPicker() {
  const speeds = [0.5, 0.75, 1]
    .map((n) => `<option value="${n}" ${n === rate ? 'selected' : ''}>${n * 100}%</option>`)
    .join('');
  return `<label class="score-rate"><span class="sr">Playback speed</span><select data-score-rate aria-label="Playback speed">${speeds}</select></label>`;
}
export function comparisonCard(id, question, graded) {
  const takes = [question.score, question.alternateScore].map((score, i) => {
    const letter = i === 0 ? 'A' : 'B';
    const entryId = id + '-' + letter;
    entries.set(entryId, { score, labels: Boolean(score.showChords) });
    return `<div class="comparison-take" data-score-id="${esc(entryId)}">${playButton(entryId, 'take ' + letter)}
      ${graded ? paper(entryId) + textAlternative(score) : ''}</div>`;
  });
  return `<section class="score-card quiz-score take-comparison" aria-label="Compare piano takes">
    <div class="score-caption"><div><span class="eyebrow accent">Compare piano takes</span><p class="comparison-caption">${esc(question.scoreCaption)}</p></div>${speedPicker()}</div>
    ${graded ? '' : '<p class="score-guide">Listen to A, then B. Check your answer to see both piano parts.</p>'}
    <div class="comparison-takes ${graded ? 'with-scores' : ''}">${takes.join('')}</div></section>`;
}
export function scoreCard(
  id,
  score,
  {
    title = '',
    description = '',
    kind = 'read',
    graded = false,
    earTest = false,
    arrangement = null,
  } = {},
) {
  const lesson = kind === 'lesson',
    listening = kind === 'listen',
    blind = earTest && !graded;
  entries.set(id, { score, labels: lesson || Boolean(score.showChords), arrangement });
  const label = listening ? 'audio' : 'score';
  let sheet;
  if (blind) {
    sheet =
      '<p class="score-guide">Listen to the piano. The source score appears after you check your answer.</p>';
  } else {
    const printed =
      paper(id) + textAlternative(arrangement ? displayedPassage(id, entries.get(id)).score : score);
    sheet = listening
      ? `<details data-reveal-score="${esc(id)}" class="score-reveal" ${graded || revealed.has(id) ? 'open' : ''}><summary>Staff notation</summary>${printed}</details>`
      : printed;
  }
  const signature = blind
    ? ''
    : `<span class="score-signature" title="Printed key and meter">${score.key ? esc(keyLabel(score.key)) + ' <span>·</span> ' : ''}${esc(score.meter || '4/4')}</span>`;
  if (arrangement) return arrangementCard(id, arrangement, signature, sheet);
  return `<section class="score-card ${lesson ? 'lesson-score' : 'quiz-score'}" data-score-id="${esc(id)}">
    <div class="score-caption"><div><span class="eyebrow accent">${scoreLabels[kind]}</span>${title ? '<h2>' + esc(title) + '</h2>' : ''}</div>${signature}</div>
    ${description ? '<p class="score-guide">' + esc(description) + '</p>' : ''}${sheet}
    <div class="score-controls">
      ${playButton(id, label, lesson ? 'primary' : 'secondary')}
      ${speedPicker()}
      <button type="button" class="score-loop" data-score-action="loop" aria-pressed="${loops.has(id)}">${icon('repeat', 15)} Loop</button>
      ${lesson ? measurePicker(id, score) : ''}<span class="score-tempo">♩ = ${score.bpm}</span>
    </div></section>`;
}
function arrangementCard(id, { versions, index }, signature, sheet) {
  const current = versions[index];
  const other = index === 0 ? 1 : index - 1;
  const options = versions
    .map((version, i) =>
      i === index
        ? ''
        : `<option value="${i}" ${i === other ? 'selected' : ''}>${esc(version.title)}</option>`,
    )
    .join('');
  return `<section class="score-card lesson-score arrangement-score" data-score-id="${id}">
    <div class="score-caption"><h2 data-playing-title aria-live="polite">${esc(current.title)}</h2>${signature}</div>
    <p class="score-guide" data-playing-guide>${esc(current.guide)}</p>
    <div class="score-controls">
      ${playButton(id, 'score', 'primary')}${speedPicker()}
      <button type="button" class="score-loop" data-score-action="loop" aria-pressed="${loops.has(id)}">${icon('repeat', 15)} Loop</button>
      ${measurePicker(id, current.score)}
      ${index ? '<label>Hands <select data-score-hand><option value="both">Both hands</option><option value="left">Left only</option><option value="right">Right only</option></select></label>' : ''}
      <button type="button" class="button secondary" data-action="arrange-inspect" ${index ? '' : 'hidden'} title="Stop on the sounding voicing, or inspect the start of the selected passage">Inspect voicing</button>
      <span class="score-tempo">♩ = ${current.score.bpm}</span>
    </div>
    <div class="arrange-compare"><label>Play this, then <select data-compare-version>${options}</select></label>
      <button type="button" class="button secondary" data-score-action="compare">${icon('play', 14)} Compare versions</button><small>Both hands, one beat between versions</small></div>
    ${sheet}</section>`;
}
function showVersion(id, index) {
  const entry = entries.get(id);
  const panel = box(id);
  if (!entry?.arrangement || !panel || entry.showing === index) return;
  entry.showing = index;
  refreshArrangement(id);
}
function displayedPassage(id, entry) {
  const version = entry.arrangement.versions[entry.showing ?? entry.arrangement.index];
  const selection = measures.get(id);
  if (!selection) return { version, score: version.score, offset: 0 };
  const { events, indices } = passage(version.score, selection.start, 0, selection.count);
  return {
    version,
    score: { ...version.score, events, startBar: selection.start + 1 },
    indices,
    offset: selection.start,
  };
}
export function inspectionPoint(id) {
  const entry = entries.get(id);
  const index = entry.showing ?? entry.arrangement.index;
  const first = displayedPassage(id, entry).indices?.[0] ?? 0;
  return { index, eventIndex: active?.id === id ? Math.max(first, active.index ?? first) : first };
}
function refreshArrangement(id) {
  const entry = entries.get(id);
  const panel = box(id);
  if (!entry?.arrangement || !panel) return;
  const { version, score } = displayedPassage(id, entry);
  panel.querySelector('[data-action="arrange-inspect"]').hidden =
    version === entry.arrangement.versions[0];
  panel.querySelector('[data-playing-title]').textContent = version.title;
  panel.querySelector('[data-playing-guide]').textContent = version.guide;
  panel.querySelector('.score-transcript').outerHTML = textAlternative(score);
  const el = panel.querySelector('[data-score-paper]');
  delete el.dataset.width;
  void drawPaper(el);
}
function box(id) {
  return document.querySelector('[data-score-id="' + CSS.escape(id) + '"]');
}
export function highlightScore(id, index, onlyBar = null) {
  const panel = box(id);
  if (!panel) return;
  for (const el of panel.querySelectorAll('.score-current')) el.classList.remove('score-current');
  if (index == null) return;
  const selection = measures.get(id);
  for (const el of panel.querySelectorAll('[data-score-event="' + index + '"], [data-score-through]')) {
    if (
      Number(el.dataset.scoreEvent) !== index &&
      (index < Number(el.dataset.scoreEvent) || index > Number(el.dataset.scoreThrough))
    )
      continue;
    const bar = Number(el.dataset.scoreBar);
    if (onlyBar !== null && bar !== onlyBar) continue;
    if (!selection || (bar >= selection.start && bar < selection.start + selection.count))
      el.classList.add('score-current');
  }
}
function controls(id) {
  const button = box(id)?.querySelector('[data-score-action="play"]');
  if (!button) return;
  const running = active?.id === id;
  const compare = box(id)?.querySelector('[data-score-action="compare"]');
  if (compare) {
    const comparing = running && active.compare;
    compare.setAttribute('aria-pressed', String(comparing));
    compare.innerHTML = comparing
      ? icon('stop', 14) + ' Stop comparison'
      : icon('play', 14) + ' Compare versions';
  }
  button.setAttribute('aria-pressed', String(running));
  button.innerHTML =
    icon(running ? 'stop' : 'play', 15) + ' ' + (running ? 'Stop ' : 'Play ') + button.dataset.label;
}
async function startScore(id, start = 0, compare = false) {
  const entry = entries.get(id);
  if (!entry) return;
  stopSequence();
  const session = { id, index: start, compare };
  active = session;
  controls(id);
  const finished = () => {
    if (active !== session) return;
    active = null;
    if (compare) showVersion(id, entry.arrangement.index);
    highlightScore(id, null);
    controls(id);
  };
  try {
    const selection = measures.get(id);
    const part = passage(entry.score, selection?.start, start, selection?.count);
    let split = Infinity,
      other,
      second;
    if (compare) {
      other = Number(box(id).querySelector('[data-compare-version]').value);
      second = passage(entry.arrangement.versions[other].score, selection?.start, 0, selection?.count);
      split = part.events.length + 1;
      const gap = { notes: [], beats: 1 };
      part.events.push(
        gap,
        ...second.events.map((e, i) => (i ? e : { ...e, holdLeft: false, holdRight: false })),
        gap,
      );
    }
    await playSequence(
      { ...entry.score, bpm: entry.score.bpm * rate, events: part.events },
      {
        loop: loops.has(id),
        hand: compare ? 'both' : box(id)?.querySelector('[data-score-hand]')?.value || 'both',
        onEvent: (i) => {
          if (compare) showVersion(id, i >= split ? other : entry.arrangement.index);
          session.index = i >= split ? second.indices[i - split] : part.indices[i];
          highlightScore(id, session.index);
        },
        onEnd: finished,
      },
    );
  } catch {
    stopSequence();
    finished();
    toast('The piano could not start. Try playing the score again.');
  }
}
export function scoreClick(target) {
  const panel = target.closest('[data-score-id]');
  if (!panel) return false;
  const id = panel.dataset.scoreId;
  const select = entries.get(id)?.onSelect;
  if (select) {
    const note = target.closest('[data-score-event]');
    if (!note) return false;
    select(Number(note.dataset.scoreEvent), Number(note.dataset.scoreBar));
    return true;
  }
  if (entries.get(id)?.external) return false;
  const control = target.closest('[data-score-action]');
  if (control?.dataset.scoreAction === 'compare') {
    if (active?.id === id && active.compare) stopSequence();
    else void startScore(id, 0, true);
    return true;
  }
  if (control?.dataset.scoreAction === 'play') {
    if (active?.id === id) stopSequence();
    else void startScore(id);
    return true;
  }
  if (control?.dataset.scoreAction === 'loop') {
    if (loops.has(id)) loops.delete(id);
    else loops.add(id);
    control.setAttribute('aria-pressed', String(loops.has(id)));
    if (active?.id === id) void startScore(id, 0, active.compare);
    return true;
  }
  const note = target.closest('[data-score-event]');
  if (note) {
    if (
      active?.id === id &&
      active.compare &&
      entries.get(id).showing !== entries.get(id).arrangement.index
    ) {
      const index = entries.get(id).showing;
      document.querySelector(`[data-action="arrange-version"][data-version="${index}"]`)?.click();
    }
    if (!entries.get(id)?.arrangement) {
      measures.delete(id);
      const select = panel.querySelector('[data-score-measure]');
      if (select) select.value = '';
    }
    void startScore(id, Number(note.dataset.scoreEvent));
    return true;
  }
  return false;
}
export function scoreRate(target) {
  if (target.matches('[data-score-hand], [data-compare-version]')) {
    const id = target.closest('[data-score-id]').dataset.scoreId;
    if (active?.id === id) void startScore(id, 0, active.compare);
    return true;
  }
  if (target.matches('[data-score-measure]')) {
    const id = target.closest('[data-score-id]').dataset.scoreId;
    const value = target.value;
    if (value === '') measures.delete(id);
    else if (value.startsWith('section-')) {
      const section = entries.get(id)?.score.sections?.[Number(value.slice(8))];
      if (!section) return true;
      measures.set(id, {
        value,
        start: section.firstBar - 1,
        count: section.lastBar - section.firstBar + 1,
      });
    } else measures.set(id, { value, start: Number(value), count: 1 });
    refreshArrangement(id);
    if (active?.id === id) void startScore(id, 0, active.compare);
    return true;
  }
  if (!target.matches('[data-score-rate]')) return false;
  rate = Number(target.value);
  document.querySelectorAll('[data-score-rate]').forEach((el) => {
    el.value = String(rate);
  });
  if (active) void startScore(active.id, 0, active.compare);
  return true;
}

async function drawPaper(el) {
  const id = el.dataset.scorePaper,
    entry = entries.get(id);
  if (!entry) return;
  const width = Math.floor(el.getBoundingClientRect().width);
  if (width < 25 || el.dataset.width === String(width)) return;
  el.dataset.width = String(width);
  try {
    const abcjs = await engraver();
    if (!el.isConnected || entries.get(id) !== entry || el.dataset.width !== String(width)) return;
    const { compact, labels } = entry;
    const { score, indices, offset = 0 } = entry.arrangement ? displayedPassage(id, entry) : entry;
    const { abc, ranges, expressive, staff, measures } = notate(score, { width, labels });
    const [tune] = abcjs.renderAbc(el, abc, {
      add_classes: true,
      responsive: 'resize',
      staffwidth: Math.max(width - 18, 180),
      scale: 1,
      paddingleft: 8,
      paddingright: 8,
      paddingtop: 6,
      paddingbottom: 6,
      stafftopmargin: 0,
      format: {
        gchordfont: 'sans-serif 12',
        staffsep: 46,
        sysstaffsep: 43,
        stretchlast: compact ? 0.45 : 0.82,
      },
      foregroundColor: '#292520',
      selectTypes: undefined,
    });
    el.setAttribute(
      'aria-label',
      (staff === 'grand' ? 'Piano grand staff' : staff + ' staff') +
        ', ' +
        measures +
        (measures === 1 ? ' measure' : ' measures'),
    );
    if (compact) return;
    const focusEvents = new Set();
    if (!entry.external) el.querySelector('svg')?.setAttribute('role', 'group');
    for (const { absEl, svgEl } of tune.getSelectableArray()) {
      const item = absEl.abcelem;
      if (item?.el_type !== 'note') continue;
      const range = ranges.find((r) => r.start < item.endChar && r.end > item.startChar);
      if (!range) continue;
      svgEl.dataset.scoreEvent = indices?.[range.event] ?? range.event;
      svgEl.dataset.scoreBar = range.bar + offset;
      if (range.through > range.event)
        svgEl.dataset.scoreThrough = indices?.[range.through] ?? range.through;
      if (entry.external) continue;
      // Noteheads and stems are thin. An invisible surface also catches a tap between the notes of a chord.
      const bounds = svgEl.getBBox(),
        rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      for (const [attr, value] of Object.entries({
        x: bounds.x - 3,
        y: bounds.y - 3,
        width: bounds.width + 6,
        height: bounds.height + 6,
        fill: 'transparent',
        'pointer-events': 'all',
      }))
        rect.setAttribute(attr, value);
      svgEl.prepend(rect);
      const focusKey = entry.onSelect ? range.bar + '/' + range.event : range.event;
      if (!focusEvents.has(focusKey)) {
        svgEl.setAttribute('tabindex', focusEvents.size ? '-1' : '0');
        svgEl.setAttribute('role', 'button');
        svgEl.setAttribute(
          'aria-label',
          (entry.onSelect ? 'Edit at ' : 'Play from ') + eventText(score.events[range.event], score.key) +
            (entry.onSelect ? ' · Bar ' + ((score.startBar || 1) + range.bar) : ''),
        );
        focusEvents.add(focusKey);
      }
    }
    if (expressive && !el.nextElementSibling?.classList.contains('timing-note')) {
      const note = document.createElement('p');
      note.className = 'timing-note';
      note.textContent =
        'The staff shows the nearest sixteenth notes. Playback keeps the performed timing.';
      el.after(note);
    }
    entry.onDraw?.();
    if (active?.id === id) highlightScore(id, active.index);
  } catch (error) {
    delete el.dataset.width;
    if (el.isConnected)
      el.innerHTML =
        '<span class="score-load-error">Staff notation could not load. <button class="text-link" type="button" data-retry-score>Retry</button></span>';
  }
}
export function attachScores() {
  if (active && !entries.has(active.id)) stopSequence();
  const papers = document.querySelectorAll('[data-score-paper]');
  if (!papers.length) return;
  observer ??= new ResizeObserver((changes) => {
    for (const { target } of changes) void drawPaper(target);
  });
  for (const el of papers) {
    observer.observe(el);
    void drawPaper(el);
  }
}
document.addEventListener(
  'toggle',
  (event) => {
    const el = event.target;
    if (!el.matches('details')) return;
    if (el.dataset.revealScore) {
      if (el.open) revealed.add(el.dataset.revealScore);
      else revealed.delete(el.dataset.revealScore);
    }
    if (el.open) for (const p of el.querySelectorAll('[data-score-paper]')) void drawPaper(p);
  },
  true,
);
document.addEventListener('click', (e) => {
  if (e.target.matches('[data-retry-score]')) void drawPaper(e.target.closest('[data-score-paper]'));
});
document.addEventListener('keydown', (e) => {
  const group = e.target.closest('[data-score-event][role="button"]');
  if (!group) return;
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    scoreClick(group);
    return;
  }
  if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
  const options = [
    ...group.closest('[data-score-paper]').querySelectorAll('[data-score-event][role="button"]'),
  ];
  const next = options[options.indexOf(group) + (e.key === 'ArrowRight' ? 1 : -1)];
  if (next) {
    e.preventDefault();
    group.setAttribute('tabindex', '-1');
    next.setAttribute('tabindex', '0');
    next.focus();
  }
});
