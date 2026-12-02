// The same authored pitches drive the engraving and the sampled piano.
export const pitchClasses = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const majorKeys = ['Cb', 'Gb', 'Db', 'Ab', 'Eb', 'Bb', 'F', 'C', 'G', 'D', 'A', 'E', 'B', 'F#', 'C#'];
const minorKeys = [
  'Abm',
  'Ebm',
  'Bbm',
  'Fm',
  'Cm',
  'Gm',
  'Dm',
  'Am',
  'Em',
  'Bm',
  'F#m',
  'C#m',
  'G#m',
  'D#m',
  'A#m',
];
const keyCache = new Map();

export function keyAccidentals(key = 'C') {
  if (keyCache.has(key)) return keyCache.get(key);
  const index = (key.endsWith('m') ? minorKeys : majorKeys).indexOf(key);
  if (index < 0) throw new Error('Unsupported score key ' + key);
  const fifths = index - 7;
  const alterations = { C: 0, D: 0, E: 0, F: 0, G: 0, A: 0, B: 0 };
  for (const letter of (fifths < 0 ? 'BEADGCF' : 'FCGDAEB').slice(0, Math.abs(fifths))) {
    alterations[letter] = Math.sign(fifths);
  }
  keyCache.set(key, alterations);
  return alterations;
}

export function splitPitch(raw) {
  const match = /^([A-G])((?:#{1,2}|b{1,2})?)(-?\d+)$/.exec(raw);
  if (!match) throw new Error('Invalid written pitch ' + raw);
  return {
    letter: match[1],
    alteration: match[2].startsWith('b') ? -match[2].length : match[2].length,
    octave: Number(match[3]),
  };
}

export function midiForPitch(pitch) {
  const { letter, alteration, octave } = splitPitch(pitch);
  return 12 * (octave + 1) + pitchClasses[letter] + alteration;
}

export function pitchForMidi(midi, key = 'C') {
  const signature = keyAccidentals(key);
  const pc = midi % 12;
  const spell = Object.keys(signature).find(
    (letter) => (12 + pitchClasses[letter] + signature[letter]) % 12 === pc,
  );
  let letter, alteration;
  if (spell) {
    letter = spell;
    alteration = signature[spell];
  } else {
    const palette = Object.values(signature).includes(1)
      ? ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
      : ['C', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
    letter = palette[pc][0];
    alteration = palette[pc].endsWith('#') ? 1 : palette[pc].endsWith('b') ? -1 : 0;
  }
  const octave = (midi - pitchClasses[letter] - alteration) / 12 - 1;
  return letter + (alteration < 0 ? 'b' : '#').repeat(Math.abs(alteration)) + octave;
}

export function hit(label, beats, written = '') {
  const hands = written.split('|').map((hand) => (hand.trim() ? hand.trim().split(/\s+/) : []));
  const pitches = hands.flat();
  return {
    label,
    beats,
    notes: pitches.map(midiForPitch),
    pitches,
    ...(hands.length === 2 ? { lowerCount: hands[0].length } : {}),
  };
}

export function example(title, description, bpm, events, meterAndKey = {}) {
  return { title, description, bpm, events, key: 'C', meter: '4/4', ...meterAndKey };
}
