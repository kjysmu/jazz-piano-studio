import { midiForPitch } from './content/score-study.js';
import { lessons, sources } from './content/curriculum.js';
import { fullTunes } from './content/full-standards.js';
import { getChart } from './band-arrangements.js';
import {
  leadBars,
  parseChord,
  startingState,
  majorKeys,
  minorKeys,
  qualities,
  roots,
  shapes,
  rhythms,
} from './content/arranger-model.js';

function adapt(l) {
  const chart = getChart(l.id),
    score = l.example,
    melody = leadBars(score);
  const bars = chart
    ? chart.bars.map((bar) =>
        bar.map((c) => ({ ...parseChord(c.label), beats: c.beats, shape: 'shell', rhythm: 'hold' })),
      )
    : melody.map((line) => {
        const changes = [];
        for (const e of line) {
          if (e.chord)
            changes.push({ ...parseChord(e.chord), beats: 0, shape: 'guides', rhythm: 'hold' });
          changes.at(-1).beats += e.beats;
        }
        return changes;
      });
  if (chart?.pickupBar) bars[0][0].shape = 'silent';
  const source = sources.find((s) => s.id === l.sources[0]);
  return {
    id: l.id,
    title: chart?.title || l.title,
    credit: l.credit || l.edition.label,
    key: score.key,
    bpm: score.bpm,
    feel: chart?.feel || 'swing',
    pickup: !!chart?.pickupBar,
    summary: l.summary,
    source,
    melody,
    bars,
    short: !chart,
    sections: chart?.sections || [
      { name: 'Eight-bar study', firstBar: 1, lastBar: 8, tip: l.explanation[0] },
    ],
  };
}
export const library = [
  ...fullTunes,
  ...['set-avalon', 'set-bill-bailey'].map((id) => adapt(lessons.find((l) => l.id === id))),
  ...lessons.filter((l) => l.versions).map(adapt),
];
export const keysFor = (t) => (t.key.endsWith('m') ? minorKeys : majorKeys);
export const feels = ['swing', 'ballad', 'bossa', 'shuffle', 'funk', 'son'];
export function editorFor(id) {
  const lesson = lessons.find((l) => l.id === id);
  return (
    fullTunes.find((t) => t.study === id)?.id ||
    lesson?.bandLesson ||
    (library.some((t) => t.id === id) ? id : null)
  );
}
export function readDraft(t, raw) {
  try {
    const d = JSON.parse(raw);
    if (
      !keysFor(t).includes(d.key) ||
      !Number.isInteger(d.bpm) ||
      d.bpm < 45 ||
      d.bpm > 220 ||
      !feels.includes(d.feel) ||
      d.bars.length !== t.bars.length
    )
      return null;
    if (
      !d.bars.every(
        (bar) =>
          Array.isArray(bar) &&
          bar.reduce((n, c) => n + c.beats, 0) === 4 &&
          bar.every(
            (c) =>
              [1, 2, 3, 4].includes(c.beats) &&
              roots.includes(c.root) &&
              (!c.bass || roots.includes(c.bass)) &&
              Object.hasOwn(qualities, c.quality) &&
              Object.hasOwn(shapes, c.shape) &&
              Object.hasOwn(rhythms, c.rhythm) &&
              (!c.custom ||
                (Array.isArray(c.custom) &&
                  c.custom.length <= 5 &&
                  c.custom.every(
                    (n, i) => Number.isInteger(n) && n >= 16 && n <= 90 && (!i || n > c.custom[i - 1]),
                  ))),
          ),
      )
    )
      return null;
    d.inner ??= {};
    for (const [id, notes] of Object.entries(d.inner)) {
      const [bar, i] = id.split('-').map(Number),
        m = t.melody[bar]?.[i];
      if (
        !m?.pitch ||
        m.tie ||
        !Array.isArray(notes) ||
        notes.length > 4 ||
        !notes.every(
          (n, j) =>
            Number.isInteger(n) &&
            n < midiForPitch(m.pitch) &&
            n >= midiForPitch(m.pitch) - 12 &&
            (!j || n > notes[j - 1]),
        )
      )
        return null;
    }
    return d;
  } catch {
    return null;
  }
}
export function applyStyle(t, d, style) {
  const template = startingState(t, style);
  return {
    ...d,
    style,
    inner: template.inner,
    bars:
      style === 'written'
        ? template.bars
        : d.bars.map((bar, i) =>
            i === 0 && t.pickup
              ? bar
              : bar.map((c) => ({ ...c, shape: style, rhythm: 'hold', custom: undefined })),
          ),
  };
}
