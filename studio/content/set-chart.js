import { example, hit } from './score-study.js';

// Derive both the piano score and the band's changes from the same written attacks.
export function change(root, quality, ...entries) {
  const label = (root + quality).replaceAll('b', '♭').replaceAll('#', '♯');
  return {
    root,
    quality,
    events: entries.map(([beats, hands = '|'], i) => hit(i === 0 ? label : '', beats, hands)),
  };
}

export function section(name, firstBar, lastBar) {
  return { name, firstBar, lastBar };
}

export function chartScore(title, description, bpm, key, meter, feel, measures, sections) {
  const events = measures.flatMap((bar) => bar.flatMap((chord) => chord.events));
  const bars = measures.map((bar) =>
    bar.map(({ root, quality, events: notes }) => [
      root,
      quality,
      notes.reduce((sum, note) => sum + note.beats, 0),
    ]),
  );
  return example(title, description, bpm, events, { key, meter, sections, band: { feel, bars } });
}

export function chartQuestion(prompt, choices, explanation, firstBar, lastBar = firstBar) {
  return { prompt, choices, explanation, firstBar, lastBar };
}
