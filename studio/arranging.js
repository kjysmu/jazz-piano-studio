import { lessons } from './content/curriculum.js';
import { levelNames } from './content/quiz-levels.js';
import { excerpt } from './content/arrangement-questions.js';
import { splitPitch, pitchClasses } from './content/score-study.js';
import { prettyPitch, keyLabel } from './score-model.js';
import {
  scoreCard,
  shortScore,
  playStudyBars,
  updateEntryScore,
  inspectionPoint,
} from './score-view.js';
import { getStats } from './progress.js';
import { stopSequence } from './audio.js';
import { esc, icon, link, pageHead } from './ui.js';
import { setMode } from './quiz-planner.js';

const studies = lessons.filter((l) => l.collection === 'arranging');
const settings = new Map();
export function arrangingPage() {
  const { done } = getStats();
  const quiz = setMode({ lesson: studies.map((l) => l.id), format: 'takes' }, 10);
  return `${pageHead('Arranging standards', 'Take eight bars from each standard. Play the lead sheet, then hear three ways to arrange the same melody at the piano.', link('quiz/' + quiz, 'Take a listening quiz', 'button secondary', 'headphones'))}
    <a class="notation-entry" href="#/arranger"><span class="notation-emblem">${icon('piano', 24)}</span><span><strong>Interactive Arranging Studio</strong><small>Edit voicings, substitute chords and play full refrains in all 12 keys with bass and drums.</small></span><span class="notation-start">Open studio</span></a>
    <div class="actions" style="margin:12px 0 22px">${link('catalog/standards', 'Full standard lessons', 'text-link', 'book')}${link('sets/standards', 'Play the standards set', 'text-link', 'bandstand')}</div>
    <details class="panel arrange-method"><summary>How to arrange an unfamiliar lead sheet</summary>
      <ol class="drill">
        <li>Sing the melody and mark breaths, pickups and tied notes. Play just the top line with a steady pulse. Circle the notes that last long enough for harmony to move underneath.</li>
        <li>Add a bass note at each change. Sing these two outside lines separately. With a bassist, agree on the roots and leave that register open.</li>
        <li>Find the third and seventh between the outside notes. Keep common tones still. Move the other fingers to the nearest useful note in the next chord. Omit a duplicated fifth when the hand feels crowded.</li>
        <li>Name the melody’s role. If it already supplies the ninth, use the free finger for a guide tone. Test one new color at a time against the actual top note. Open a dense chord by dropping an inner voice an octave.</li>
        <li>Give the phrase a rhythm. Try two bass attacks per bar, a short offbeat reply, or silence after a busy pickup. Leave space where a singer would breathe.</li>
        <li>Plan the performance. Play the first statement simply, change register or harmony on the repeat, and agree on a cue for the last chord. Record both passes. Check that you can still sing every entrance over the accompaniment.</li>
      </ol>
    </details>
    <div class="section-head"><h2>Choose a standard</h2><span class="muted">${studies.filter((l) => done.has(l.id)).length} of ${studies.length} complete</span></div>
    <div class="arrange-grid">${studies
      .map(
        (l) => `<article class="panel arrange-card">
      <div class="eyebrow accent">${levelNames[l.level]} · ${esc(keyLabel(l.example.key))}${done.has(l.id) ? ' · Complete' : ''}</div>
      <h2><a href="#/lesson/${l.id}">${esc(l.title)}</a></h2><p>${esc(l.technique)}</p>
      ${shortScore('preview-' + l.id, excerpt(l.example, 1, 2), 'opening')}
      ${link('lesson/' + l.id, 'Arrange this tune', 'text-link', 'next')}
    </article>`,
      )
      .join('')}</div>`;
}

function degree(chord, pitch) {
  const root = /^([A-G])([♭♯]?)/.exec(chord);
  const letters = Object.keys(pitchClasses);
  const note = splitPitch(pitch);
  const step = (letters.indexOf(note.letter) - letters.indexOf(root[1]) + 7) % 7;
  const rootPitch = pitchClasses[root[1]] + (root[2] === '♭' ? -1 : root[2] === '♯' ? 1 : 0);
  const expected = [0, 2, 4, 5, 7, 9, 11][step];
  const offset = ((pitchClasses[note.letter] + note.alteration - rootPitch - expected + 18) % 12) - 6;
  if (!step && !offset) return 'root';
  if (step === 6 && !offset) return 'major 7';
  if (step === 4 && offset === -1 && chord.includes('♯11')) return '♭5, heard as ♯11';
  const accidental = (offset < 0 ? '♭' : '♯').repeat(Math.abs(offset));
  return accidental + (step + 1) + ([1, 3, 5].includes(step) ? ' / ' + accidental + (step + 8) : '');
}
function moments(score) {
  let beat = 0,
    chord = '';
  const rows = [];
  for (const [eventIndex, event] of score.events.entries()) {
    if (event.chord) chord = event.chord;
    if (event.notes.length)
      rows.push({ eventIndex, event, chord, bar: Math.floor(beat / 4) + 1, beat: (beat % 4) + 1 });
    beat += event.beats;
  }
  return rows;
}
function frozen(score, row) {
  return {
    key: score.key,
    meter: '4/4',
    staff: 'grand',
    bpm: 76,
    events: [{ ...row.event, chord: row.chord, beats: 4, holdLeft: false, holdRight: false }],
  };
}
function voicingNotes({ event, chord }) {
  const rows = event.pitches.map((pitch, i) => {
    const left = i < event.lowerCount;
    const role = left ? 'Left' : i === event.pitches.length - 1 ? 'Right · top' : 'Right';
    return `<tr><td>${role}</td><th scope="row">${prettyPitch(pitch)}</th><td>${degree(chord, pitch)}</td></tr>`;
  });
  return `<table><thead><tr><th>Hand</th><th>Note</th><th>Role in ${esc(chord)}</th></tr></thead><tbody>${rows.join('')}</tbody></table>`;
}
function inspector(lesson, score, index) {
  const rows = moments(score);
  const first = Math.max(
    0,
    rows.findIndex((r) => r.event.lowerCount && r.event.notes.length > r.event.lowerCount),
  );
  const selected = settings.get(lesson.id)?.moment ?? first;
  return `<div class="voicing-inspector"><h2>Build the voicing</h2>
    <p>Choose a moment below or press Inspect voicing during playback to stop on a chord. Play the bass and top note first, then add the inner voices softly. The table measures each note from the chord root, including passing notes.</p>
    <label>Moment <select data-arrange-moment="${lesson.id}" data-version="${index}">${rows.map((row, i) => `<option value="${i}" ${selected === i ? 'selected' : ''}>Bar ${row.bar} · beat ${row.beat} · ${esc(row.chord)}</option>`).join('')}</select></label>
    <div class="voicing-detail">${shortScore('frozen-' + lesson.id, frozen(score, rows[selected]), 'voicing')}<div data-voicing-notes>${voicingNotes(rows[selected])}</div></div><button type="button" class="text-link" data-action="arrange-return">Back to the score</button></div>`;
}
export function changeMoment(el) {
  const id = el.dataset.arrangeMoment,
    index = Number(el.dataset.version),
    moment = Number(el.value);
  const score = studies.find((l) => l.id === id).versions[index].score;
  const row = moments(score)[moment];
  stopSequence();
  settings.set(id, { index, moment });
  const panel = el.closest('.voicing-inspector');
  panel.querySelector('[data-voicing-notes]').innerHTML = voicingNotes(row);
  updateEntryScore(panel.querySelector('[data-score-paper]'), frozen(score, row), {
    compact: true,
    labels: true,
  });
}
export function arrangementPanel(lesson) {
  const index = settings.get(lesson.id)?.index ?? 0;
  const version = lesson.versions[index];
  return `<p class="arrange-hint">Choose a score. Each setting keeps the melody and uses Offbeat’s own chord changes and piano parts. Select a passage to compare the same bars in two versions.</p><div class="arrangement-versions" role="group" aria-label="Choose a score">${lesson.versions.map((v, i) => `<button type="button" data-action="arrange-version" data-version="${i}" aria-pressed="${i === index}">${esc(v.title)}</button>`).join('')}</div>
    ${scoreCard('lesson-' + lesson.id, version.score, { kind: 'lesson', arrangement: { versions: lesson.versions, index } })}
    <div class="arrange-listen"><h2>Listen closely</h2>${version.tips.map(([first, last, tip]) => `<div><button type="button" class="button secondary" data-action="arrange-bars" data-first="${first}" data-last="${last}">${icon('play', 14)} ${first === last ? 'Bar ' + first : 'Bars ' + first + '–' + last}</button><p>${esc(tip)}</p></div>`).join('')}</div>
    ${index ? inspector(lesson, version.score, index) : '<p class="arrange-hint">Choose a two-hand score above to inspect individual voicings and hear either hand alone.</p>'}`;
}
export function arrangementAction(el, id, redraw) {
  if (el.dataset.action === 'arrange-return') {
    const panel = document.querySelector('.arrangement-score');
    panel.querySelector('[data-score-action="play"]').focus({ preventScroll: true });
    panel.scrollIntoView({ block: 'start' });
    return;
  }
  if (el.dataset.action === 'arrange-inspect') {
    const { index, eventIndex } = inspectionPoint('lesson-' + id);
    const score = studies.find((l) => l.id === id).versions[index].score;
    const rows = moments(score);
    // On a rest, show the next sounding notes, or the last chord at the end.
    const next = rows.findIndex((row) => row.eventIndex >= eventIndex);
    const moment = next < 0 ? rows.length - 1 : next;
    stopSequence();
    if (settings.get(id)?.index !== index) {
      settings.set(id, { index, moment });
      redraw();
    }
    const select = document.querySelector('[data-arrange-moment]');
    select.value = String(moment);
    changeMoment(select);
    select.focus({ preventScroll: true });
    select.closest('.voicing-inspector').scrollIntoView({ block: 'start' });
    return;
  }
  if (el.dataset.action === 'arrange-bars') {
    playStudyBars('lesson-' + id, Number(el.dataset.first), Number(el.dataset.last));
    return;
  }
  stopSequence();
  settings.set(id, { index: Number(el.dataset.version) });
  redraw();
  document
    .querySelector('[data-action="arrange-version"][aria-pressed="true"]')
    ?.focus({ preventScroll: true });
}
