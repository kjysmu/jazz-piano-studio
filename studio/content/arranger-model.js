import { midiForPitch, pitchForMidi, pitchClasses } from './score-study.js';
import { passage } from '../score-model.js';

export const majorKeys = 'C Db D Eb E F Gb G Ab A Bb B'.split(' ');
export const minorKeys = 'Cm C#m Dm Ebm Em Fm F#m Gm G#m Am Bbm Bm'.split(' ');
export const roots = 'C C# Db D D# Eb E F F# Gb G G# Ab A A# Bb B Cb Fb E# B#'.split(' ');
const letters = 'CDEFGAB';
const pc = (n) => ((n % 12) + 12) % 12;
const tonic = (key) => key.replace(/m$/, '');
export const pretty = (s) => s.replaceAll('b', '♭').replaceAll('#', '♯');
export const plain = (s) => s.replaceAll('♭', 'b').replaceAll('♯', '#');
export const qualities = {
  '': [0, 4, 7],
  m: [0, 3, 7],
  6: [0, 4, 7, 9],
  m6: [0, 3, 7, 9],
  maj7: [0, 4, 7, 11],
  m7: [0, 3, 7, 10],
  7: [0, 4, 7, 10],
  m7b5: [0, 3, 6, 10],
  dim7: [0, 3, 6, 9],
  '7sus4': [0, 5, 7, 10],
  9: [0, 4, 7, 10, 14],
  m9: [0, 3, 7, 10, 14],
  maj9: [0, 4, 7, 11, 14],
  13: [0, 4, 7, 10, 21],
  '7b9': [0, 4, 7, 10, 13],
  '7#9': [0, 4, 7, 10, 15],
  '7#11': [0, 4, 7, 10, 18],
  '7b13': [0, 4, 7, 10, 20],
  'm(maj7)': [0, 3, 7, 11],
  '6/9': [0, 4, 7, 9, 14],
};
export const shapes = {
  shell: 'Bass + guide tone',
  guides: 'Third and seventh',
  color: 'Rootless color',
  open: 'Rooted chord',
  single: 'Bass only',
  silent: 'Melody alone',
};
export const rhythms = {
  hold: 'Hold',
  two: 'Two pulses',
  short: 'Short attack',
  answer: 'Offbeat reply',
  charleston: 'Charleston',
  stride: 'Bass then chord',
};
export function parseChord(raw) {
  const m = /^([A-G][b#]?)(.*?)(?:\/([A-G][b#]?))?$/.exec(plain(raw));
  if (!m || !Object.hasOwn(qualities, m[2])) throw Error('Unknown harmony ' + raw);
  return { root: m[1], quality: m[2], bass: m[3] || '' };
}
export const symbol = (c) => c.root + c.quality + (c.bass ? '/' + c.bass : '');
export function shiftBetween(from, to) {
  const distance = midiForPitch(tonic(to) + '4') - midiForPitch(tonic(from) + '4');
  return pc(distance + 5) - 5;
}
function spell(midi, letter, key) {
  const diff = pc(midi - pitchClasses[letter] + 6) - 6;
  if (Math.abs(diff) > 1) return pitchForMidi(midi, key);
  return (
    letter +
    (diff < 0 ? 'b' : '#').repeat(Math.abs(diff)) +
    ((midi - pitchClasses[letter] - diff) / 12 - 1)
  );
}
export function transposePitch(pitch, from, to) {
  if (from === to) return pitch;
  const offset = letters.indexOf(to[0]) - letters.indexOf(from[0]);
  return spell(
    midiForPitch(pitch) + shiftBetween(from, to),
    letters[(letters.indexOf(pitch[0]) + offset + 7) % 7],
    to,
  );
}
export const transposeRoot = (root, from, to) =>
  root ? transposePitch(root + '4', from, to).replace(/-?\d+$/, '') : '';
export const transposeChord = (c, from, to) => ({
  ...c,
  root: transposeRoot(c.root, from, to),
  bass: transposeRoot(c.bass, from, to),
});
const atOrAbove = (pitch, low) => low + pc(pitch - low);
const atOrBelow = (pitch, high) => high - pc(high - pitch);
const guide = (q, t) => t[3] ?? t[2];
function intervalsFor(shape, q) {
  const t = qualities[q],
    seventh = guide(q, t);
  if (shape === 'single') return [];
  if (shape === 'shell') return [t.length === 3 ? t[1] : seventh];
  if (shape === 'guides' || shape === 'open') return [t[1], seventh];
  return [t[1], seventh, t[4] ?? (q === 'dim7' || q === 'm7b5' ? t[2] : 14)];
}
export function chordPitch(n, c, key) {
  const root = midiForPitch(c.root + '3'),
    t = qualities[c.quality];
  const d = pc(n - root);
  const degree =
    d === 0
      ? 0
      : d === pc(t[1])
        ? c.quality === '7sus4'
          ? 3
          : 2
        : d === t[2]
          ? 4
          : d === t[3]
            ? c.quality.includes('6')
              ? 5
              : 6
            : { 1: 1, 2: 1, 3: 1, 6: 3, 8: 5, 9: 5 }[d];
  if (degree === undefined) return pitchForMidi(n, key);
  return spell(n, letters[(letters.indexOf(c.root[0]) + degree) % 7], key);
}
export function role(n, c) {
  const d = pc(n - midiForPitch(c.root + '3'));
  if (c.quality === 'dim7' && d === 9) return '𝄫7';
  if (c.quality === '7#9' && d === 3) return '♯9';
  if (d === 6 && qualities[c.quality][2] === 6) return '♭5';
  return ['root', '♭9', '9', '♭3', '3', '4 / 11', '♯11', '5', '♭13', '6 / 13', '♭7', 'major 7'][d];
}
export function suggestedChanges(c, next) {
  const root = midiForPitch(c.root + '3');
  const name = (n) => majorKeys[pc(n)];
  const options = [];
  if (qualities[c.quality][3] === 10 && qualities[c.quality][1] === 4)
    options.push([
      'Tritone substitute',
      name(root + 6) + '7',
      'Keep the third and seventh on the same two piano keys. Listen for the new bass approaching its destination by a half step.',
    ]);
  if (next)
    options.push([
      'Dominant into ' + pretty(next.root),
      name(midiForPitch(next.root + '3') + 7) + '7',
      'Aim the third of this dominant a half step up toward the next root. Check the held melody for tension.',
    ]);
  if (['', '6', 'maj7', 'maj9', '6/9'].includes(c.quality))
    options.push([
      'Relative minor',
      name(root + 9) + 'm7',
      'Keep the major triad above a bass a minor third lower. The sixth becomes the root.',
    ]);
  if (c.quality.startsWith('m') && !c.quality.startsWith('maj'))
    options.push([
      'Relative major',
      name(root + 3) + 'maj7',
      'Move the bass up a minor third. Sing the new major seventh against the melody.',
    ]);
  const color = { 7: '13', 9: '7b9', 13: '7#11', m7: 'm9', m: 'm7', '': '6', 6: 'maj9', maj7: 'maj9' }[
    c.quality
  ];
  if (color)
    options.push([
      'Change the color',
      c.root + color,
      'Try the rootless shape. Compare the added color with the melody before keeping it.',
    ]);
  return options.filter(
    ([, name], i, a) => name !== symbol(c) && a.findIndex((x) => x[1] === name) === i,
  );
}

// Store the melody independently so editing the accompaniment cannot reattack a tied note.
export function leadBars(score) {
  const bars = [];
  let beat = 0;
  const boundaries = score.events.map((e) => {
    const at = beat;
    beat += e.beats;
    return at;
  });
  for (let i = 0; i < beat / 4; i++) {
    const { events, indices } = passage(score, i);
    bars.push(
      events.map((e, j) => ({
        beats: e.beats,
        pitch: e.notes.length > (e.lowerCount ?? 0) ? e.pitches.at(-1) : null,
        tie: Boolean(e.holdRight || boundaries[indices[j]] < 4 * i),
        chord: e.chord || e.label || '',
      })),
    );
  }
  return bars;
}
export function readLine(line) {
  const parts = line.split(' ');
  const events = parts.map((token) => {
    const [value, d] = token.split(':');
    return {
      pitch: value === '-' ? null : value.replace(/^~/, ''),
      tie: value.startsWith('~'),
      beats: d ? Number(d) : 4 / parts.length,
    };
  });
  if (events.reduce((n, e) => n + e.beats, 0) !== 4) throw Error('Check bar duration ' + line);
  return events;
}
export const textures = {
  s: ['shell', 'hold'],
  g: ['guides', 'hold'],
  c: ['color', 'hold'],
  o: ['open', 'hold'],
  b: ['single', 'hold'],
  a: ['guides', 'answer'],
  p: ['color', 'charleston'],
  t: ['shell', 'two'],
  r: ['open', 'stride'],
  h: ['open', 'short'],
  n: ['silent', 'hold'],
};
export function cells(changes, texture = 's') {
  const parts = changes.split(',');
  return parts.map((token, i) => {
    const [name, beats] = token.split(':');
    const [shape, rhythm] = textures[texture[i] || texture[0]];
    return { ...parseChord(name), beats: beats ? Number(beats) : 4 / parts.length, shape, rhythm };
  });
}
export function startingState(tune, style = 'written') {
  return {
    key: tune.key,
    bpm: tune.bpm,
    feel: tune.feel,
    style,
    inner: style === 'written' ? structuredClone(tune.inner || {}) : {},
    bars: tune.bars.map((bar) =>
      bar.map((c) =>
        style === 'written' ? { ...c } : { ...c, shape: style, rhythm: 'hold', custom: undefined },
      ),
    ),
  };
}
export function pitchesFor(c, ceiling, previous = []) {
  if (c.custom) return c.custom;
  if (c.shape === 'silent') return [];
  const root = midiForPitch(c.root + '3'),
    bass = midiForPitch((c.bass || c.root) + '3');
  const rooted = ['open', 'shell', 'single'].includes(c.shape);
  const candidates = intervalsFor(c.shape, c.quality).map((d) => root + d);
  if (rooted) candidates.unshift(bass);
  const pcs = [...new Set(candidates.map(pc))];
  // Search inversions in a one-octave hand span, below the lowest melody in this change.
  let best,
    cost = Infinity;
  for (let low = 32; low <= Math.min(62, ceiling - 1); low++) {
    if (!pcs.includes(pc(low)) || (rooted && pc(low) !== pc(bass))) continue;
    const notes = pcs.map((p) => atOrAbove(p, low)).sort((a, b) => a - b);
    if (notes.at(-1) >= ceiling) continue;
    const center = (low + notes.at(-1)) / 2;
    const travel = previous.length
      ? notes.reduce((s, n) => s + Math.min(...previous.map((m) => Math.abs(n - m))), 0) / notes.length
      : 0;
    const tight = notes.some((n, i) => i && n - notes[i - 1] <= 2 && n < 48);
    const score = Math.abs(center - (rooted ? 49 : 54)) + travel * 0.45 + (tight ? 9 : 0);
    if (score < cost) {
      best = notes;
      cost = score;
    }
  }
  return best || pcs.map((p) => atOrBelow(p, ceiling - 1)).sort((a, b) => a - b);
}
function pattern(c, notes) {
  const d = c.beats;
  if (!notes.length) return [[d, []]];
  const pair = (a, x, y) => [
    [a, x],
    [d - a, y],
  ];
  if (c.rhythm === 'two') return pair(d / 2, notes, notes);
  if (c.rhythm === 'short') return pair(Math.min(1, d / 2), notes, []);
  if (c.rhythm === 'answer') return pair(0.5, [], notes);
  if (c.rhythm === 'stride') {
    const bass = atOrBelow(midiForPitch((c.bass || c.root) + '3'), 44);
    return pair(d / 2, [bass], notes);
  }
  if (c.rhythm === 'charleston' && d >= 2)
    return [[1, notes], [0.5, []], [0.5, notes], ...(d > 2 ? [[d - 2, []]] : [])];
  return [[d, notes]];
}
function spanMelody(line, start, end) {
  let beat = 0;
  return line.filter((e) => {
    const a = beat;
    beat += e.beats;
    return a < end && beat > start && e.pitch;
  });
}
export function compile(tune, state, lead = false) {
  const key = state.key,
    shift = shiftBetween(tune.key, key);
  const events = [],
    bands = [],
    slots = [];
  let previous = [],
    right = null;
  for (const [bar, changes] of state.bars.entries()) {
    const line = tune.melody[bar];
    let start = 0,
      melodyIndex = 0,
      melodyLeft = line[0].beats;
    const band = [];
    for (const [i, c] of changes.entries()) {
      const chord = transposeChord(c, tune.key, key);
      const melody = spanMelody(line, start, start + c.beats).map((e) => midiForPitch(e.pitch));
      const ceiling = melody.length ? Math.min(...melody) : 70;
      const base = pitchesFor(c, ceiling, previous);
      if (base.length) previous = base;
      const notes = lead ? [] : base.map((n) => n + shift);
      const slot = {
        bar,
        i,
        start,
        chord,
        notes,
        attacks: [],
        ceiling: ceiling + shift,
        melody: melody.map((n) => n + shift),
        event: events.length,
      };
      slots.push(slot);
      band.push([chord.root, chord.quality + (chord.bass ? '/' + chord.bass : ''), c.beats]);
      let first = true,
        patternRemaining = c.beats;
      for (const [span, voicing] of pattern(c, lead ? [] : base)) {
        let left = span;
        while (left > 0) {
          const m = line[melodyIndex];
          const beats = Math.min(left, melodyLeft);
          const pitches = voicing.map((n) => chordPitch(n + shift, chord, key));
          if (m.pitch) {
            if (!m.tie && melodyLeft === m.beats) {
              const id = bar + '-' + melodyIndex;
              const top = transposePitch(m.pitch, tune.key, key);
              const inner = lead ? [] : (state.inner?.[id] || []).map((n) => n + shift);
              right = { id, top, inner, pitches: [...inner.map((n) => chordPitch(n, chord, key)), top] };
            }
            if (!right || midiForPitch(right.top) !== midiForPitch(m.pitch) + shift)
              throw Error('Invalid melody tie in ' + tune.title + ' bar ' + (bar + 1));
            if (slot.attacks.at(-1)?.id !== right.id)
              slot.attacks.push({
                ...right,
                beat: 1 + start + c.beats - patternRemaining,
                continued: melodyLeft < m.beats || m.tie,
              });
            pitches.push(...right.pitches);
          }
          events.push({
            beats,
            pitches,
            notes: pitches.map(midiForPitch),
            lowerCount: voicing.length,
            attackId: m.pitch ? right.id : null,
            chord: first ? pretty(symbol(chord)) : '',
            holdLeft: left < span,
            holdRight: melodyLeft < m.beats || m.tie,
            chordMelody: true,
          });
          first = false;
          patternRemaining -= beats;
          left -= beats;
          melodyLeft -= beats;
          if (!melodyLeft) melodyLeft = line[++melodyIndex]?.beats;
        }
      }
      start += c.beats;
    }
    if (start !== 4 || melodyIndex !== line.length)
      throw Error('Incomplete measure ' + (bar + 1) + ' in ' + tune.title);
    bands.push(band);
  }
  return {
    slots,
    score: {
      title: tune.title,
      description: tune.summary,
      key,
      meter: '4/4',
      staff: lead ? 'treble' : 'grand',
      bpm: state.bpm,
      events,
      showChords: true,
      sections: tune.sections,
      band: { feel: state.feel, bars: bands, introBars: tune.pickup ? 1 : 0 },
    },
  };
}

// Examples use chorus bar numbers, excluding any written pickup.
export function addInner(t, inner, lines) {
  for (const [number, notes] of Object.entries(lines || {})) {
    const bar = Number(number) - 1 + Number(!!t.pickup);
    const attacks = t.melody[bar].flatMap((e, i) => (e.pitch && !e.tie ? [i] : []));
    for (const [i, s] of notes.split(' ').entries()) {
      if (s === '-') continue;
      if (attacks[i] === undefined) throw Error('Missing attack in ' + t.id + ' ' + number);
      inner[bar + '-' + attacks[i]] = s.split('+').map(midiForPitch);
    }
  }
}
export function reharmonized(t) {
  const d = startingState(t),
    alt = t.alternate;
  if (!alt) return d;
  d.style = 'reharm';
  d.inner = {};
  addInner(t, d.inner, alt.inner);
  const index = (n) => Number(n) - 1 + Number(t.pickup);
  for (const [n, chords] of Object.entries(alt.changes)) d.bars[index(n)] = cells(chords, 'c');
  for (const [n, notes] of Object.entries(alt.left)) {
    notes.split('|').forEach((shape, i) => {
      if (shape !== '-') d.bars[index(n)][i].custom = shape.split(' ').map(midiForPitch);
    });
  }
  return d;
}
