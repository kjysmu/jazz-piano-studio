import { pianoAttacks } from './audio.js';
import { qualities } from './content/arranger-model.js';
import { lessons } from './content/curriculum.js';
import { midiForPitch } from './content/score-study.js';
import { beatsPerBar, passage } from './score-model.js';

const originals = {
  'minor-blues-low-water': 'swing',
  'abac-the-typesetter': 'swing',
  'footbridge-waltz-performance': 'waltz',
  'market-after-dark-performance': 'funk',
};
export const feelNames = {
  swing: 'Swing',
  waltz: 'Jazz waltz',
  funk: 'Jazz funk',
  bossa: 'Bossa nova',
  ballad: 'Brush ballad',
  shuffle: 'Blues shuffle',
  son: '2–3 son clave',
};
const intervals = {
  ...qualities,
  '': [0, 4, 7],
  maj7: [0, 4, 7, 11],
  m7: [0, 3, 7, 10],
  7: [0, 4, 7, 10],
  m7b5: [0, 3, 6, 10],
  dim7: [0, 3, 6, 9],
  6: [0, 4, 7, 9],
  m6: [0, 3, 7, 9],
  sus7: [0, 5, 7, 10],
  '7sus4': [0, 5, 7, 10],
  '7b9': [0, 4, 7, 10],
  '7#9': [0, 4, 7, 10],
  9: [0, 4, 7, 10],
  '6/9': [0, 4, 7, 9],
  'm6/9': [0, 3, 7, 9],
};
function chord(label, beats) {
  const name = label.replaceAll('♭', 'b').replaceAll('♯', '#');
  const match = /^([A-G][b#]?)(.*?)(?:\/([A-G][b#]?))?$/.exec(name);
  if (!match || !Object.hasOwn(intervals, match[2])) throw new Error('Unsupported band chord ' + name);
  const root = midiForPitch(match[1] + '2');
  return {
    label: name.replaceAll('b', '♭').replaceAll('#', '♯'),
    beats,
    root,
    bass: match[3] ? midiForPitch(match[3] + '2') : root,
    tones: intervals[match[2]],
  };
}
export function chartFor(lesson) {
  const score = lesson.example,
    meter = beatsPerBar(score);
  let bars;
  if (score.band)
    bars = score.band.bars.map((bar) =>
      bar.map(([root, quality, beats]) => chord(root + quality, beats)),
    );
  else {
    const count = Math.round(score.events.reduce((n, e) => n + e.beats, 0) / meter);
    bars = Array.from({ length: count }, (_, i) => {
      const slice = passage(score, i);
      const changes = [];
      for (const event of slice.events) {
        if (event.label) changes.push(chord(event.label, event.beats));
        else changes.at(-1).beats += event.beats;
      }
      return changes;
    });
  }
  const trailingRest = score.events.at(-1).notes.length ? 0 : score.events.at(-1).beats;
  return {
    id: lesson.id,
    title: score.title,
    edition: lesson.edition,
    score,
    feel: score.band?.feel || originals[lesson.id],
    meter,
    bars,
    trailingRest,
    pickupBar: score.band?.introBars === 1,
    sections: score.sections || [{ name: 'Full form', firstBar: 1, lastBar: bars.length }],
  };
}
export const charts = lessons.filter((l) => originals[l.id] || l.example.band).map(chartFor);
export const getChart = (id) => charts.find((c) => c.id === id);

export function rangeFor(chart, index) {
  const part = Number.isInteger(index) && index >= 0 && chart.sections[index];
  return part
    ? { first: part.firstBar - 1, last: part.lastBar - 1 }
    : { first: 0, last: chart.bars.length - 1 };
}

// The score labels bars from one. The playback functions use zero-based inclusive bounds.
export function customRange(chart, firstBar, lastBar) {
  const count = chart.bars.length;
  const barNumber = (value, fallback) => {
    const n = typeof value === 'string' && value.trim() ? Number(value) : value;
    return Number.isInteger(n) ? Math.max(1, Math.min(n, count)) : fallback;
  };
  const first = barNumber(firstBar, 1) - 1;
  const last = Math.max(first, barNumber(lastBar, first + 1) - 1);
  // A mid-form ending has no space reserved for the next pickup. Give the
  // written pickup its own bar on each pass so it cannot cover the ending.
  return chart.pickupBar && first === 0 && last > 0 && last < count - 1
    ? { first, last, pickupInCountIn: false }
    : { first, last };
}
// In full-form playback a written pickup occupies the count-in. Later choruses start on the downbeat.
export function usesPickup(chart, range) {
  return chart.pickupBar && range.first === 0 && range.last > 0 && range.pickupInCountIn !== false;
}
export function chorusBeats(chart, range) {
  return (range.last - range.first + 1 - Number(usesPickup(chart, range))) * chart.meter;
}
export function formPosition(chart, range, beat) {
  const span = chorusBeats(chart, range);
  const local = Math.max(0, beat) % span,
    bar = range.first + Number(usesPickup(chart, range)) + Math.floor(local / chart.meter),
    within = local % chart.meter;
  let elapsed = 0;
  const changes = chart.bars[bar];
  const current =
    changes.find((change) => {
      elapsed += change.beats;
      return within < elapsed;
    }) || changes.at(-1);
  return {
    bar,
    within,
    chorus: 1 + Math.floor(Math.max(0, beat) / span),
    label: current.label,
    section: chart.sections.find((s) => bar + 1 >= s.firstBar && bar + 1 <= s.lastBar)?.name,
  };
}
export function scoreLine(chart, first, last) {
  return {
    ...chart.score,
    startBar: first + 1,
    sections: undefined,
    events: passage(chart.score, first, 0, last - first + 1).events,
  };
}
const bassRegister = (n) => (n < 34 ? n + 12 : n > 49 ? n - 12 : n);
function bassNotes(changes, next, feel) {
  const notes = [];
  let start = 0;
  for (const [i, c] of changes.entries()) {
    const root = bassRegister(c.bass),
      fifth = bassRegister(c.root + c.tones[2]);
    const push = (at, n, span, level = 1) => {
      if (at < c.beats)
        notes.push({
          type: 'bass',
          beat: start + at,
          note: n,
          length: Math.min(span, c.beats - at),
          level,
        });
    };
    if (feel === 'bossa') {
      push(0, root, 1.3);
      push(1.5, root, 0.42, 0.68);
      push(2, fifth, 1.25, 0.9);
      push(3.5, fifth, 0.42, 0.68);
    } else if (feel === 'ballad') {
      push(0, root, 1.85, 0.82);
      push(2, fifth, 1.7, 0.68);
    } else if (feel === 'son') {
      push(0, root, 1.22, 0.9);
      push(1.5, fifth, 1.25, 0.83);
      push(3, root, 0.9, 0.94);
    } else if (feel === 'shuffle') {
      const sixth = bassRegister(c.root + 9);
      push(0, root, 0.84);
      push(1, fifth, 0.8, 0.83);
      push(2, sixth, 0.79, 0.9);
      push(3, fifth, 0.75, 0.79);
    } else if (feel === 'funk') {
      push(0, root, 0.72);
      push(0.75, root, 0.23, 0.72);
      push(1.5, fifth, 0.41, 0.84);
      push(2.5, root, 0.7);
      push(3.5, bassRegister(c.root + c.tones[1]), 0.39, 0.8);
    } else {
      for (let n = 0; n < c.beats; n++) {
        const target = bassRegister((changes[i + 1] || next).bass);
        const note =
          n === 0
            ? root
            : n === c.beats - 1 && c.beats >= 3
              ? target + (target > root ? -1 : 1)
              : n === 2
                ? fifth
                : bassRegister(c.root + c.tones[1]);
        push(n, note, 0.86, n === 0 ? 1 : 0.84);
      }
    }
    start += c.beats;
  }
  return notes;
}
function drumNotes(feel, meter, bar) {
  const hits = [];
  const hit = (type, beat, level = 1) => hits.push({ type, beat, level });
  if (feel === 'bossa') {
    for (let i = 0; i < 8; i++) hit('hat', i / 2, i % 2 ? 0.32 : 0.48);
    for (const t of bar % 2 ? [1, 2, 3.5] : [0, 1.5, 3]) hit('rim', t, 0.7);
    hit('kick', 0, 0.7);
    hit('kick', 2, 0.57);
  } else if (feel === 'son') {
    for (let i = 0; i < 8; i++) hit('hat', i / 2, i % 2 ? 0.28 : 0.43);
    for (const t of bar % 2 === 0 ? [1, 2] : [0, 1.5, 3]) hit('rim', t, 0.96);
    hit('kick', 0, 0.54);
    hit('kick', 2.5, 0.47);
  } else if (feel === 'ballad') {
    hit('brush', 0, 0.72);
    hit('brush', 2, 0.6);
    hit('hat', 1, 0.35);
    hit('hat', 3, 0.4);
    hit('kick', 0, 0.34);
  } else if (feel === 'shuffle') {
    for (let i = 0; i < 4; i++) {
      hit('hat', i, i % 2 ? 0.78 : 0.6);
      hit('hat', i + 2 / 3, 0.4);
    }
    hit('kick', 0, 0.81);
    hit('kick', 2, 0.72);
    hit('snare', 1, 0.85);
    hit('snare', 3, 0.9);
  } else if (feel === 'funk') {
    for (let i = 0; i < 8; i++) hit('hat', i / 2, i % 2 ? 0.46 : 0.72);
    for (const t of [0, 1.5, 2.5]) hit('kick', t, 0.84);
    hit('snare', 1, 0.9);
    hit('snare', 3, 0.95);
    if (bar % 2) hit('snare', 2.75, 0.22);
  } else {
    for (let i = 0; i < meter; i++) hit('ride', i, i % 2 ? 0.8 : 0.58);
    hit('kick', 0, 0.55);
    if (feel === 'waltz') {
      hit('hat', 1, 0.55);
      hit('ride', 2 + 2 / 3, 0.47);
    } else {
      hit('hat', 1, 0.72);
      hit('hat', 3, 0.76);
      hit('ride', 1 + 2 / 3, 0.48);
      hit('ride', 3 + 2 / 3, 0.53);
      if (bar % 2 === 1) hit('snare', 2 + 2 / 3, 0.28);
    }
  }
  return hits;
}
// Beat zero is the first written downbeat. Count-in clicks occupy negative beats.
function addPianoPass(items, events, start, hand) {
  let at = start;
  const independent = hand !== 'both' || events.some((e) => e.holdLeft || e.holdRight || e.chordMelody);
  const attacks = independent ? pianoAttacks(events, hand) : null;
  for (const [i, event] of events.entries()) {
    if (attacks) {
      for (const n of attacks[i])
        items.push({ type: 'piano', beat: at, notes: [n.midi], length: n.beats, level: n.gain });
    } else if (event.notes.length)
      items.push({ type: 'piano', beat: at, notes: event.notes, length: event.beats });
    at += event.beats;
  }
}

export function bandPlan(
  chart,
  range,
  choruses = 1,
  guide = 'off',
  { hand = 'both', bass = true, drums = true } = {},
) {
  const items = [];
  for (let i = 0; i < chart.meter; i++)
    items.push({ type: 'count', beat: i - chart.meter, level: i === 0 ? 1 : 0.7 });
  const pickup = usesPickup(chart, range);
  const first = range.first + Number(pickup);
  // Keep a pickup and its downbeat in one pass so ties can cross that boundary.
  const guideEvents =
    guide === 'off' ? [] : passage(chart.score, range.first, 0, range.last - range.first + 1).events;
  let offset = 0;
  for (let chorus = 0; chorus < choruses; chorus++) {
    if (guide === 'all' || (guide === 'heads' && (chorus === 0 || chorus === choruses - 1))) {
      addPianoPass(items, guideEvents, offset - (pickup ? chart.meter : 0), hand);
    }
    for (let bar = first; bar <= range.last; bar++) {
      if (chart.pickupBar && bar === 0) {
        offset += chart.meter;
        continue;
      }
      const changes = chart.bars[bar],
        next = chart.bars[bar === range.last ? first : bar + 1][0];
      const playable = chart.meter - (bar === chart.bars.length - 1 ? chart.trailingRest : 0);
      const sounds = [
        ...(bass ? bassNotes(changes, next, chart.feel) : []),
        ...(drums ? drumNotes(chart.feel, chart.meter, bar) : []),
      ];
      for (const sound of sounds)
        if (sound.beat < playable)
          items.push({
            ...sound,
            beat: offset + sound.beat,
            ...(sound.length ? { length: Math.min(sound.length, playable - sound.beat) } : {}),
          });
      offset += chart.meter;
    }
  }
  return { items: items.sort((a, b) => a.beat - b.beat), beats: offset };
}
