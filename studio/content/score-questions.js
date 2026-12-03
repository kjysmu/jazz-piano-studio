import { lessons, tracks } from './curriculum.js';
import { arrangementQuestions } from './arrangement-questions.js';
import { makeStudyQuestion } from './study-question.js';
import { passage } from '../score-model.js';
import { midiForPitch, pitchForMidi, splitPitch } from './score-study.js';

// Every source excerpt starts on an actual barline. A single event keeps its full duration,
// including a note or rest which the engraver will tie across a barline.
const close = (a, b) => Math.abs(a - b) < 0.00002;
const display = (pitch) =>
  pitch.replaceAll('bb', '𝄫').replaceAll('##', '𝄪').replaceAll('#', '♯').replaceAll('b', '♭');
const list = (values) => values.join(' – ');
const ordinals = [
  'first',
  'second',
  'third',
  'fourth',
  'fifth',
  'sixth',
  'seventh',
  'eighth',
  'ninth',
  'tenth',
];
function ordinal(index) {
  if (ordinals[index]) return ordinals[index];
  const n = index + 1,
    tail = n % 100;
  return n + (tail >= 11 && tail <= 13 ? 'th' : { 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] || 'th');
}
const trackTitles = Object.fromEntries(tracks.map((t) => [t.id, t.title]));

function prepare(lesson) {
  const example = lesson.example;
  const key = example.key || 'C',
    meter = example.meter || '4/4';
  const [numerator, denominator] = meter.split('/').map(Number);
  const events = example.events.map((event) => {
    const pitches = event.pitches || event.notes.map((n) => pitchForMidi(n, key));
    return {
      notes: [...event.notes],
      pitches: [...pitches],
      beats: event.beats,
      ...(Number.isInteger(event.lowerCount) ? { lowerCount: event.lowerCount } : {}),
    };
  });
  const starts = [];
  let elapsed = 0;
  for (const event of events) {
    starts.push(elapsed);
    elapsed += event.beats;
  }
  const score = { key, meter, bpm: example.bpm, events, startBar: 1 };
  if (example.staff) score.staff = example.staff;
  if (Number.isInteger(example.bassNotes)) score.bassNotes = example.bassNotes;
  return {
    score,
    barLength: (numerator * 4) / denominator,
    unit: 4 / denominator,
    denominator,
    elapsed,
    starts,
  };
}

function windows(source) {
  const { score, barLength, starts } = source;
  const downbeats = starts.flatMap((beat, i) =>
    close(beat / barLength, Math.round(beat / barLength)) ? [i] : [],
  );
  const sections = [];
  for (const [i, start] of downbeats.entries()) {
    let end = downbeats[i + 1] ?? score.events.length;
    let attacks = score.events.slice(start, end).filter((e) => e.notes.length).length;
    for (let next = i + 2; end < score.events.length && attacks < 3; next++) {
      if (starts[end] - starts[start] >= barLength * 3 && attacks >= 2) break;
      const nextEnd = downbeats[next] ?? score.events.length;
      attacks += score.events.slice(end, nextEnd).filter((e) => e.notes.length).length;
      end = nextEnd;
    }
    if (!attacks) continue;
    const bar = Math.round(starts[start] / barLength) + 1;
    const last = Math.max(bar, Math.ceil(((starts[end] ?? source.elapsed) - 0.00001) / barLength));
    sections.push({
      start,
      end,
      bar,
      last,
      score: { ...score, startBar: bar, events: score.events.slice(start, end) },
    });
  }
  if (sections.length <= 6) return sections;
  return Array.from({ length: 6 }, (_, i) => sections[Math.round(((sections.length - 1) * i) / 5)]);
}

function pitchesOf(event) {
  return event.notes
    .map((midi, i) => ({ midi, name: event.pitches[i] }))
    .sort((a, b) => a.midi - b.midi);
}
const edges = (event) => [event.tones[0], event.tones.at(-1)];

function makeStudy(lesson, studyNumber) {
  const source = prepare(lesson),
    groups = new Map();
  const context = trackTitles[lesson.track] + ' study ' + studyNumber;
  function offer(family, variant, section, mode, ask, choices, explanation, choiceScores) {
    if (choices.length !== 4 || new Set(choices).size !== 4) return;
    const fullFamily = 'score-' + family;
    if (!groups.has(fullFamily)) groups.set(fullFamily, new Map());
    const bucket = groups.get(fullFamily);
    if (bucket.has(variant) || bucket.size >= 32) return;
    const range =
      section.bar === section.last ? 'bar ' + section.bar : 'bars ' + section.bar + '–' + section.last;
    bucket.set(variant, {
      lesson: lesson.id,
      family: fullFamily,
      variant,
      score: section.score,
      mode,
      bar: section.bar,
      prompt: ask + ' (' + context + ', source ' + range + ')',
      questionText: ask,
      scoreCaption: 'Source ' + range + ' · ' + (mode === 'listen' ? context : lesson.title),
      choices,
      explanation,
      choiceScores,
    });
  }
  const sections = windows(source);
  // The opening, the end and the middle all get a turn before filling another item in a family.
  const orderedSections = [];
  for (let left = 0, right = sections.length - 1; left <= right; left++, right--) {
    orderedSections.push(sections[left]);
    if (left !== right) orderedSections.push(sections[right]);
  }
  for (const section of orderedSections) buildSection(offer, source, section);
  const candidates = [],
    useAt = new Map(),
    useBar = new Map(),
    useAnswer = new Set();
  // Spread the result across the actual piece. A bass-reading question and a spacing
  // question can assess different attacks even in the same short three-chord cadence.
  for (let depth = 0; depth < 32 && candidates.length < 22; depth++) {
    for (const bucket of groups.values()) {
      let best,
        bestRank = Infinity;
      for (const item of bucket.values()) {
        const anchor = item.variant.split('-to-')[0];
        const repeatedAnswer = useAnswer.has(item.family + '|' + item.choices[0]);
        const rank =
          (useAt.get(anchor) || 0) * 2 +
          (useBar.get(item.bar) || 0) * 0.6 +
          (repeatedAnswer ? 4 : 0) +
          stableFraction(item.lesson + '/' + item.family + '/' + item.variant);
        if (rank < bestRank) {
          best = item;
          bestRank = rank;
        }
      }
      if (best) {
        candidates.push(best);
        bucket.delete(best.variant);
        const anchor = best.variant.split('-to-')[0];
        useAt.set(anchor, (useAt.get(anchor) || 0) + 1);
        useBar.set(best.bar, (useBar.get(best.bar) || 0) + 1);
        useAnswer.add(best.family + '|' + best.choices[0]);
      }
      if (candidates.length === 22) break;
    }
  }
  const checks = lesson.scoreChecks ?? lesson.example.scoreChecks ?? existingChecks[lesson.id] ?? [];
  for (const [i, check] of checks.entries()) {
    const first = check.firstBar,
      last = check.lastBar ?? first;
    const caption = first
      ? first === last
        ? 'Bar ' + first
        : 'Bars ' + first + '–' + last
      : 'Full score';
    const score = first
      ? {
          ...source.score,
          startBar: first,
          events: passage(source.score, first - 1, 0, last - first + 1).events,
        }
      : source.score;
    candidates.push({
      lesson: lesson.id,
      family: 'score-interpret-the-study',
      variant: 'check-' + (i + 1),
      score,
      mode: 'read',
      prompt: check.prompt + ' (' + caption + ' from “' + lesson.title + '”.)',
      questionText: check.prompt,
      scoreCaption: caption + ' · ' + (first ? lesson.example.title : context),
      choices: check.choices,
      explanation: check.explanation,
    });
  }
  return candidates.map((item) => {
    const { score, mode, choiceScores, bar, questionText, scoreCaption, ...data } = item;
    const q = makeStudyQuestion({ ...data, ...(mode === 'listen' ? { audio: score } : {}) });
    q.score = score;
    q.scoreMode = mode;
    q.questionText = questionText;
    q.scoreCaption = scoreCaption;
    if (choiceScores) q.choiceScores = q.choices.map((text) => choiceScores[data.choices.indexOf(text)]);
    return q;
  });
}

function stableFraction(text) {
  let hash = 2166136261;
  for (const char of text) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619) >>> 0;
  return hash / 4294967296;
}

const fractions = [
  [0, ''],
  [0.125, '⅛'],
  [1 / 6, '⅙'],
  [0.25, '¼'],
  [1 / 3, '⅓'],
  [0.375, '⅜'],
  [0.5, '½'],
  [0.625, '⅝'],
  [2 / 3, '⅔'],
  [0.75, '¾'],
  [5 / 6, '⅚'],
  [0.875, '⅞'],
];
function beatText(value) {
  if (close(value, Math.round(value))) return String(Math.round(value));
  const whole = Math.floor(value),
    remainder = value - whole;
  const fraction = fractions.find(([v]) => close(v, remainder));
  return fraction ? (whole ? String(whole) : '') + fraction[1] : null;
}
const beatOptions = (value) => {
  const numbers = [value, 1, 2, 0.5, 1.5, 3, 4, 0.25, 2 / 3, 1 / 3, 0, 6, 8, 12];
  const options = [];
  for (const n of numbers) {
    const text = beatText(n);
    if (text !== null && !options.includes(text)) options.push(text);
    if (options.length === 4) break;
  }
  return options;
};
function pitchOptions(tone, key) {
  return [display(tone.name), ...[2, -1, 5].map((d) => display(pitchForMidi(tone.midi + d, key)))];
}
function pitchLine(names) {
  return list(names.map(display));
}
const intervalSounds = [
  '',
  'minor second',
  'major second',
  'minor third',
  'major third',
  'perfect fourth',
  'tritone',
  'perfect fifth',
  'minor sixth',
  'major sixth',
  'minor seventh',
  'major seventh',
  'octave',
];
function chromaticSize(distance) {
  const n = Math.abs(distance);
  if (n === 0) return 'The same pitch';
  const steps = n + ' semitone' + (n === 1 ? '' : 's');
  const named = intervalSounds[n]
    ? (n === 12 ? 'an ' : 'a ') + intervalSounds[n] + ' (' + steps + ')'
    : steps;
  return (distance > 0 ? 'Up ' : 'Down ') + named;
}
function motionOptions(interval) {
  const candidate = [
    interval,
    interval === 0 ? 1 : -interval,
    0,
    interval > 0 ? interval + 1 : interval - 1,
    2,
    -2,
    5,
  ];
  return [...new Set(candidate.map(chromaticSize))].slice(0, 4);
}
function spanText(distance) {
  return distance + ' semitone' + (distance === 1 ? '' : 's');
}
function comparisonStaff(names) {
  const sorted = names.map(midiForPitch).sort((a, b) => a - b);
  if (sorted[0] < 45 && sorted.at(-1) > 68) return 'grand';
  return sorted[Math.floor(sorted.length / 2)] < 56 ? 'bass' : 'treble';
}
function demonstrator(key, tones, beats, staff) {
  return {
    key,
    meter: '4/4',
    staff,
    bpm: 76,
    events: tones.map((name, i) => ({ pitches: [name], notes: [midiForPitch(name)], beats: beats[i] })),
  };
}
function transposedName(tone, letterStep, chromaticStep, key) {
  const letters = 'CDEFGAB',
    old = splitPitch(tone.name);
  const diatonicIndex = letters.indexOf(old.letter) + letterStep;
  const letter = letters[((diatonicIndex % 7) + 7) % 7],
    octave = old.octave + Math.floor(diatonicIndex / 7);
  const accidental = tone.midi + chromaticStep - midiForPitch(letter + octave);
  if (Math.abs(accidental) > 2) return pitchForMidi(tone.midi + chromaticStep, key);
  return letter + (accidental < 0 ? 'b' : '#').repeat(Math.abs(accidental)) + octave;
}
const eventTag = (item) => 'attack-' + (item.index + 1);
const countedSpot = (item) => 'the ' + ordinal(item.order) + ' sounding attack';
const eventSpot = (item) => item.landmark || countedSpot(item);

function printedLandmark(source, index) {
  const start = source.starts[index],
    bar = Math.floor((start + 0.00001) / source.barLength);
  const position = (start - bar * source.barLength) / source.unit;
  if (close(position, Math.round(position))) {
    const name = { 2: 'half-note beat', 4: 'beat', 8: 'eighth-note slot', 16: 'sixteenth-note slot' }[
      source.denominator
    ];
    if (name) return 'the attack on ' + name + ' ' + (Math.round(position) + 1) + ' of bar ' + (bar + 1);
  }
  if (source.denominator === 4 && close(position % 1, 0.5))
    return 'the attack on the “and” of ' + (Math.floor(position) + 1) + ' in bar ' + (bar + 1);
  return null;
}

function buildSection(offer, source, section) {
  const key = section.score.key;
  const exactRhythm = section.score.events.every(
    (e) => close(e.beats * 16, Math.round(e.beats * 16)) || close(e.beats * 3, Math.round(e.beats * 3)),
  );
  const attacks = [];
  section.score.events.forEach((event, i) => {
    if (!event.notes.length) return;
    const index = i + section.start;
    attacks.push({
      event,
      index,
      order: attacks.length,
      tones: pitchesOf(event),
      landmark: exactRhythm ? printedLandmark(source, index) : null,
    });
  });
  const s = (family, variant, mode, prompt, choices, explanation, scores) =>
    offer(family, variant, section, mode, prompt, choices, explanation, scores);
  const byFocus = [
    ...new Set([Math.floor(attacks.length / 2), 0, attacks.length - 1, 1, attacks.length - 2]),
  ].filter((i) => i >= 0 && i < attacks.length);
  for (const i of byFocus) {
    const a = attacks[i],
      [low, high] = edges(a),
      poly = a.tones.length > 1,
      tag = eventTag(a),
      spot = eventSpot(a);
    s(
      'read-top',
      tag,
      'read',
      'Read ' +
        spot +
        ' of this excerpt. Which key is ' +
        (poly ? 'the highest written note?' : 'sounded there?'),
      pitchOptions(high, key),
      'The written ' +
        (poly ? 'top voice' : 'line') +
        ' reaches ' +
        display(high.name) +
        '. Middle C is C4, so the octave is part of the answer.',
    );
    if (poly) {
      s(
        'read-bass',
        tag,
        'read',
        'Which exact pitch forms the bottom of ' + spot + '? Include the written octave.',
        pitchOptions(low, key),
        'The lowest key in that attack is ' +
          display(low.name) +
          '. Reading upward gives ' +
          pitchLine(a.tones.map((t) => t.name)) +
          '.',
      );
      const width = high.midi - low.midi;
      const distances = [...new Set([width, Math.abs(width - 1), width + 2, width + 12, 7, 12])].slice(
        0,
        4,
      );
      s(
        'voice-spacing',
        tag,
        'read',
        'How far apart are the outside notes of ' + spot + ' on the keyboard?',
        distances.map(spanText),
        'The outside notes are ' +
          display(low.name) +
          ' and ' +
          display(high.name) +
          '. The span is ' +
          spanText(width) +
          ' including any full octaves.',
      );
      arpeggioChoices(s, section, a);
      handChoices(s, section, a);
    }
    const time = beatText(a.event.beats);
    if (exactRhythm && time !== null) {
      s(
        'read-duration',
        tag,
        'read',
        'For how many quarter-note beats is ' +
          spot +
          ' written? Include any tied continuation of that attack.',
        beatOptions(a.event.beats),
        'The written value lasts ' +
          time +
          ' quarter-note beat' +
          (a.event.beats === 1 ? '' : 's') +
          '. A tie extends one attack across its full written duration.',
      );
    }
    const position = source.starts[a.index] / source.unit;
    const unitsPerBar = source.barLength / source.unit;
    let inBar = position % unitsPerBar;
    if (close(inBar, unitsPerBar) || close(inBar, 0)) inBar = 0;
    const offset = beatText(inBar),
      unitName = { 2: 'half-note', 4: 'quarter-note', 8: 'eighth-note', 16: 'sixteenth-note' }[
        source.denominator
      ];
    if (exactRhythm && offset !== null && unitName) {
      s(
        'locate-an-onset',
        tag,
        'read',
        'When ' +
          countedSpot(a) +
          ' begins, how many ' +
          unitName +
          ' units have elapsed since the most recent barline? Count the downbeat as zero.',
        beatOptions(inBar),
        'The attack begins ' +
          offset +
          ' ' +
          unitName +
          ' unit' +
          (inBar === 1 ? '' : 's') +
          ' into its measure. Count the silence as well as the notes before it.',
      );
    }
    const direction = a.index % 2 === 0 ? -12 : 12;
    const displaced = transposedName(high, (direction / 12) * 7, direction, key);
    const registerChoices = [
      displaced,
      high.name,
      transposedName(high, (-direction / 12) * 7, -direction, key),
      pitchForMidi(high.midi + direction + (direction > 0 ? -2 : 2), key),
    ].map(display);
    if (high.midi + direction >= 21 && high.midi + direction <= 108)
      s(
        'octave-transfer',
        tag,
        'read',
        'Move the highest pitch of ' +
          spot +
          ' exactly one octave ' +
          (direction > 0 ? 'up' : 'down') +
          '. Which key do you play?',
        registerChoices,
        display(high.name) +
          ' moves to ' +
          display(displaced) +
          '. Count twelve piano keys in the stated direction and keep its letter and accidental.',
      );
  }
  const pairOrder = [
    ...new Set([0, Math.floor((attacks.length - 2) / 2), attacks.length - 2, 1]),
  ].filter((i) => i >= 0 && i + 1 < attacks.length);
  for (const i of pairOrder) pairQuestions(s, source, section, attacks[i], attacks[i + 1], exactRhythm);
  if (attacks.length >= 2) {
    melodicChoices(s, source, section, attacks);
    transpositionChoices(s, section, attacks);
    if (exactRhythm && attacks.length >= 3) rhythmComparison(s, source, attacks);
  }
  const firstRest = section.score.events.findIndex((e) => !e.notes.length);
  if (exactRhythm && firstRest >= 0) {
    let end = firstRest,
      length = 0;
    while (end < section.score.events.length && !section.score.events[end].notes.length)
      length += section.score.events[end++].beats;
    const shown = beatText(length);
    if (shown !== null)
      s(
        'read-rest',
        'rest-' + (section.start + firstRest + 1),
        'read',
        'When the whole piano first falls silent in this excerpt, how many quarter-note beats pass before the next attack or the end of the score?',
        beatOptions(length),
        'Combine the rest values on both staves during this single silent interval. They occupy ' +
          shown +
          ' quarter-note beat' +
          (length === 1 ? '' : 's') +
          ' in total.',
      );
  }
}

function spellAlternativeStacks(notes, key) {
  const real = notes.map((t) => t.name),
    sets = [real];
  const indexes = [...new Set([notes.length - 1, 0, Math.floor(notes.length / 2)])];
  for (const index of indexes) {
    const low = notes[index - 1]?.midi ?? 20,
      high = notes[index + 1]?.midi ?? 109;
    const diffs = index % 2 === 0 ? [-1, 1, -2, 2] : [1, -1, 2, -2];
    const step = diffs.find((d) => notes[index].midi + d > low && notes[index].midi + d < high);
    if (step === undefined) continue;
    sets.push(real.map((p, i) => (i === index ? pitchForMidi(notes[index].midi + step, key) : p)));
  }
  for (const offset of [2, -2, 1]) {
    if (sets.length >= 4) break;
    const names = notes.map((t) => pitchForMidi(t.midi + offset, key));
    if (notes.every((t) => t.midi + offset >= 21 && t.midi + offset <= 108)) sets.push(names);
  }
  return sets.slice(0, 4);
}

function arpeggioChoices(offer, section, item) {
  const { key } = section.score,
    selected = spellAlternativeStacks(item.tones, key);
  if (selected.length !== 4) return;
  const real = selected[0],
    lengths = real.map(() => 0.5),
    staff = comparisonStaff(real);
  offer(
    'read-stack-as-arpeggio',
    eventTag(item),
    'read',
    'Play all pitches of ' +
      eventSpot(item) +
      ' separately from the bottom up, keeping their octaves. Which answer score matches that arpeggio?',
    selected.map(pitchLine),
    'Read all the simultaneous notes at the attack. The bottom-to-top order is ' +
      pitchLine(real) +
      '. The answer arpeggio gives every key the same eighth-note value.',
    selected.map((names) => demonstrator(key, names, lengths, staff)),
  );
}

function handChoices(offer, section, item) {
  const { key } = section.score,
    event = item.event;
  const authored = Number.isInteger(event.lowerCount);
  const split = authored ? event.lowerCount : section.score.bassNotes;
  if (!Number.isInteger(split) || split <= 0 || split >= event.notes.length || event.notes.length < 3)
    return;
  const written = authored
    ? event.notes.map((midi, i) => ({ midi, name: event.pitches[i] }))
    : item.tones;
  const left = split >= 2,
    part = (left ? written.slice(0, split) : written.slice(split)).sort((a, b) => a.midi - b.midi);
  if (part.length < 2) return;
  const alternatives = spellAlternativeStacks(part, key),
    hand = left ? 'left' : 'right';
  if (alternatives.length !== 4) return;
  const chordText = (names) => names.map(display).join(' + ');
  const diagrams = alternatives.map((pitches) => ({
    key,
    meter: '4/4',
    bpm: 76,
    staff: left ? 'bass' : 'treble',
    events: [{ pitches, notes: pitches.map(midiForPitch), beats: 2 }],
  }));
  offer(
    'isolate-a-written-hand',
    eventTag(item),
    'read',
    'At ' +
      eventSpot(item) +
      ', rehearse only the ' +
      hand +
      '-hand staff. Which answer score keeps every pitch assigned to that hand in its original octave?',
    alternatives.map(chordText),
    'The ' +
      hand +
      ' hand has ' +
      chordText(alternatives[0]) +
      '. The other staff supplies the remaining notes of the full sound.',
    diagrams,
  );
}

function melodicAnswer(section, attacks, names, staff) {
  const end = attacks.at(-1).index - section.start;
  let n = 0;
  const events = section.score.events.slice(0, end + 1).map((event) => {
    if (!event.notes.length) return { notes: [], pitches: [], beats: event.beats };
    const name = names[n++];
    return { notes: [midiForPitch(name)], pitches: [name], beats: event.beats };
  });
  return {
    key: section.score.key,
    meter: section.score.meter,
    bpm: section.score.bpm,
    startBar: section.bar,
    staff,
    events,
  };
}

function melodicChoices(offer, source, section, allAttacks) {
  const attacks = allAttacks.slice(0, 4),
    key = section.score.key;
  const tones = attacks.map((a) => edges(a)[1]),
    names = tones.map((t) => t.name);
  const last = tones.length - 1,
    mid = Math.max(1, Math.floor(last / 2));
  const changes = [
    [last, -1],
    [mid, 2],
    [last, 2],
    [mid, -2],
    [last, 1],
    [last, -3],
  ];
  const versions = [names];
  for (const [index, move] of changes) {
    const pitch = tones[index].midi + move;
    if (pitch < 21 || pitch > 108) continue;
    const copy = names.map((name, i) => (i === index ? pitchForMidi(pitch, key) : name));
    if (!versions.some((v) => pitchLine(v) === pitchLine(copy))) versions.push(copy);
    if (versions.length === 4) break;
  }
  if (versions.length !== 4) return;
  const count = attacks.length,
    staff = comparisonStaff(names);
  offer(
    'hear-and-choose-notation',
    eventTag(attacks[0]) + '-to-' + (attacks.at(-1).index + 1),
    'listen',
    'Which answer score transcribes the highest pitch on each of the first ' +
      count +
      ' sounding attacks? Each choice begins on ' +
      display(names[0]) +
      ' as a reference.',
    versions.map(pitchLine),
    'Sing the top line from the shared opening note. Its exact sequence is ' +
      pitchLine(names) +
      '. The choices preserve the source timing.',
    versions.map((notes) => melodicAnswer(section, attacks, notes, staff)),
  );
}

function transpositionChoices(offer, section, allAttacks) {
  const attacks = allAttacks.slice(0, 3),
    key = section.score.key;
  const high = attacks.map((a) => edges(a)[1]),
    size = attacks.length;
  const shifts = [
    [1, 2],
    [1, 1],
    [-1, -2],
    [2, 3],
  ];
  const desired = section.start % 2 === 0 ? 0 : 2;
  const all = shifts.map(([letters, semitones]) =>
    high.map((t) => transposedName(t, letters, semitones, key)),
  );
  const ordered = [all[desired], ...all.filter((_, i) => i !== desired)];
  if (ordered.some((names) => names.some((p) => midiForPitch(p) < 21 || midiForPitch(p) > 108))) return;
  const staff = comparisonStaff(all[desired]);
  offer(
    'transpose-the-written-line',
    eventTag(attacks[0]) + '-to-' + (attacks.at(-1).index + 1),
    'read',
    'Move the top notes of the first ' +
      size +
      ' attacks ' +
      (desired === 0 ? 'up' : 'down') +
      ' one whole tone. Which answer score puts every note on the transposed piano key?',
    ordered.map(pitchLine),
    'The printed line is ' +
      pitchLine(high.map((t) => t.name)) +
      '. Shift each key by two semitones in the same direction to get ' +
      pitchLine(all[desired]) +
      '.',
    ordered.map((notes) => melodicAnswer(section, attacks, notes, staff)),
  );
}

const intervalNumber = (pitch) => {
  const { letter, octave } = splitPitch(pitch);
  return octave * 7 + 'CDEFGAB'.indexOf(letter);
};
function pairQuestions(offer, source, section, a, b, exactRhythm) {
  const key = section.score.key;
  const [aLow, aHigh] = edges(a),
    [bLow, bHigh] = edges(b),
    bothPoly = a.tones.length > 1 && b.tones.length > 1;
  const which = ordinal(a.order) + ' and ' + ordinal(b.order) + ' sounding attacks',
    tag = eventTag(a) + '-to-' + (b.index + 1);
  const highMotion = bHigh.midi - aHigh.midi,
    lowMotion = bLow.midi - aLow.midi;
  const names = [aHigh.name, bHigh.name];
  const notesExplanation = 'The top pitches are ' + pitchLine(names) + '. ';
  offer(
    'hear-top-motion',
    tag,
    'listen',
    'Listen to the highest notes on the ' + which + '. How does the second move from the first?',
    motionOptions(highMotion),
    notesExplanation +
      (highMotion
        ? 'They are ' + spanText(Math.abs(highMotion)) + ' apart.'
        : 'Their register and pitch both stay fixed.'),
  );
  const diatonic = Math.abs(intervalNumber(bHigh.name) - intervalNumber(aHigh.name)) + 1;
  const numberOptions = [
    ...new Set([diatonic, Math.max(1, diatonic - 1), diatonic + 1, diatonic + 2, 1, 2, 7]),
  ]
    .slice(0, 4)
    .map(String);
  offer(
    'read-written-interval',
    tag,
    'read',
    'What is the written interval number between the highest notes of the ' +
      which +
      '? Count staff positions including both endpoints, with 1 for a unison.',
    numberOptions,
    notesExplanation +
      'Counting letter names with their written octaves gives interval number ' +
      diatonic +
      '. Accidentals affect its quality.',
  );
  const changing = bothPoly ? 'bottom' : 'top';
  const from = bothPoly ? aLow : aHigh,
    to = bothPoly ? bLow : bHigh;
  const choices = [
    [from.name, to.name],
    [pitchForMidi(from.midi + 2, key), to.name],
    [from.name, pitchForMidi(to.midi - 1, key)],
    [from.name, pitchForMidi(to.midi + 2, key)],
  ];
  offer(
    'read-an-outer-line',
    tag,
    'read',
    'Which pair gives the ' + changing + ' pitches in order on the ' + which + '?',
    choices.map(pitchLine),
    'Read the ' +
      (bothPoly ? 'lowest key in each vertical stack' : 'highest sounding key at each attack') +
      '. The two pitches are ' +
      pitchLine(choices[0]) +
      '.',
  );
  if (bothPoly) {
    offer(
      'hear-bass-motion',
      tag,
      'listen',
      'Listen underneath the chords at the ' +
        which +
        '. How far does the bass move, and in which direction?',
      motionOptions(lowMotion),
      'The bass goes ' +
        pitchLine([aLow.name, bLow.name]) +
        '. Listen to the bottom of each attack before bringing back the upper notes.',
    );
    const outside = [
      'Both outside pitches change',
      'Only the bottom pitch changes',
      'Only the top pitch changes',
      'Both outside pitches stay fixed',
    ];
    const correct = lowMotion ? (highMotion ? 0 : 1) : highMotion ? 2 : 3;
    offer(
      'hear-the-outer-voices',
      tag,
      'listen',
      'Compare the lowest and highest keys on the ' +
        which +
        '. Which description fits the second voicing?',
      [outside[correct], ...outside.filter((_, i) => i !== correct)],
      'Compare ' +
        display(aLow.name) +
        ' with ' +
        display(bLow.name) +
        ' in the bass, then ' +
        display(aHigh.name) +
        ' with ' +
        display(bHigh.name) +
        ' on top. Inner notes can change independently.',
    );
  }
  const shared = a.tones.filter((t) => b.tones.some((s) => s.midi === t.midi));
  if ((a.tones.length > 1 || b.tones.length > 1) && shared.length) {
    const keep = shared[Math.floor(shared.length / 2)],
      sharedMidis = new Set(shared.map((t) => t.midi));
    const others = new Map();
    for (const tone of [
      ...a.tones,
      ...b.tones,
      ...[1, -2, 3, -1, 5, -5].map((d) => ({
        midi: keep.midi + d,
        name: pitchForMidi(keep.midi + d, key),
      })),
    ]) {
      if (!sharedMidis.has(tone.midi) && tone.midi >= 21 && tone.midi <= 108)
        others.set(tone.midi, tone.name);
    }
    offer(
      'find-a-common-key',
      tag,
      'read',
      'Compare the ' + which + '. Which of these exact piano keys occurs in both, in the same octave?',
      [keep.name, ...[...others.values()].slice(0, 3)].map(display),
      'Locate ' +
        display(keep.name) +
        ' in both vertical collections. Matching just a letter name one octave away would give a different key.',
    );
  }
  const firstElapsed = source.starts[a.index],
    secondElapsed = source.starts[b.index];
  const n = secondElapsed - firstElapsed;
  if (exactRhythm && beatText(n) !== null && (b.index - a.index > 1 || !close(n, Math.round(n)))) {
    offer(
      'read-attack-distance',
      tag,
      'read',
      'How many quarter-note beats elapse from the onset of the ' +
        ordinal(a.order) +
        ' sounding attack to the onset of the next one?',
      beatOptions(n),
      'Count from one onset to the next, including any intervening silence. The gap is ' +
        beatText(n) +
        ' quarter-note beat' +
        (close(n, 1) ? '' : 's') +
        '.',
    );
  }
}

function greatestDivisor(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}
function rhythmComparison(offer, source, attacks) {
  const [a, b, c] = attacks,
    first = source.starts[b.index] - source.starts[a.index],
    second = source.starts[c.index] - source.starts[b.index];
  const x = Math.round(first * 24),
    y = Math.round(second * 24);
  if (!close(x, first * 24) || !close(y, second * 24) || !x || !y) return;
  const divisor = greatestDivisor(x, y),
    answer = x / divisor + ' to ' + y / divisor;
  const candidates = [
    ...new Set([answer, '1 to 1', '2 to 1', '1 to 2', '3 to 1', '2 to 3', '3 to 2']),
  ].slice(0, 4);
  offer(
    'hear-onset-proportions',
    eventTag(a) + '-to-' + (c.index + 1),
    'listen',
    'Tap the first three sounding attacks. What is the ratio of the first onset gap to the second onset gap?',
    candidates,
    'The first two gaps last ' +
      (beatText(first) ?? first.toFixed(2)) +
      ' and ' +
      (beatText(second) ?? second.toFixed(2)) +
      ' quarter-note beats. Reducing those durations gives ' +
      answer +
      '.',
  );
}

// These checks ask about a particular arranging, phrasing or harmonic decision in the
// original forty-two studies. The extended curriculum supplies its own checks beside its music.
const originalChecks = [
  [
    'seventh-chords',
    'Compare the last two blocks. Which note of the minor seventh chord is altered to make the final half-diminished sound?',
    [
      'Its fifth drops one semitone',
      'Its third rises one semitone',
      'Its seventh rises one semitone',
      'Its root drops a whole tone',
    ],
    'C, E♭ and B♭ stay in place. G4 moves onto the G♭4 key and turns the perfect fifth into a diminished fifth.',
  ],
  [
    'intervals-by-ear',
    'Compare the upper notes of the two broken-and-blocked intervals. What single keyboard move changes the first interval into the second?',
    [
      'F♯3 falls to F3 over D3',
      'D3 rises to E♭3 under F♯3',
      'F3 rises to F♯3 over D3',
      'Both notes rise by a whole tone',
    ],
    'The first pair, D3–F♯3, spans four semitones. The returning D3 supports F3, leaving a three-semitone third.',
  ],
  [
    'diatonic-family',
    'Read the bass and soprano of the final four-note stack. Which notes frame the leading-tone seventh chord?',
    ['B4 and A5', 'A4 and G5', 'G4 and F5', 'B4 and B5'],
    'The final stack reads B4–D5–F5–A5. Its outer interval is a minor seventh and its inner F gives the diminished fifth.',
  ],
  [
    'inversions',
    'When F4 first appears at the top of the rotating Dm7 voicing, which chord member is in the bass?',
    ['The fifth, A3', 'The root, D3', 'The third, F3', 'The seventh, C4'],
    'Find the attack with F4 on top, then read down its stack. A3–C4–D4–F4 puts the fifth in the bass.',
  ],
  [
    'lead-sheet-symbols',
    'On the attack with G2 in the bass, which four pitches make up the separate right-hand sonority?',
    ['D4–F4–A4–C5', 'D4–F♯4–A4–C5', 'F3–A3–C4–E4', 'D4–F4–A♭4–C5'],
    'The bass staff gives G2. Reading the notes above it gives a complete Dm7 and explains the slash symbol Dm7/G.',
  ],
  [
    'transpose-a-cell',
    'Compare the last single note of each four-note cell. Which pair shows that both versions land on their local major third?',
    [
      'A4 over F, then D4 over B♭',
      'C5 over F, then F4 over B♭',
      'G4 over F, then C4 over B♭',
      'F4 over F, then B♭3 over B♭',
    ],
    'Follow each line past its two short middle notes. The longer arrivals are A4 and D4, the thirds of the reference triads.',
  ],
  [
    'sing-then-find',
    'Which rhythm would reproduce the four pitched attacks before the quiet bar?',
    [
      'Quarter, eighth, eighth, half',
      'Eighth, eighth, quarter, half',
      'Quarter, quarter, eighth, dotted quarter',
      'Half, quarter, eighth, eighth',
    ],
    'G4 takes one beat, B♭4 and A4 share the next beat, and F4 receives the final two beats before the echo space.',
  ],
  [
    'major-cadence',
    'From the dominant into the final tonic, which upper note remains in place as the major seventh of the tonic?',
    ['B4', 'F4', 'C5', 'E4'],
    'The dominant has F4 and B4 above G2. F4 falls to E4 when C3 arrives, while B4 holds its keyboard position.',
  ],
  [
    'minor-cadence',
    'Track the top of the half-diminished chord and the dominant into the minor tonic. What motion does it make?',
    [
      'B♭4 repeats and then falls to A4',
      'A4 repeats and then rises to B♭4',
      'G4 falls to F4 and then to E4',
      'C♯4 rises to D4 and then to E4',
    ],
    'B♭4 functions as the diminished fifth over E and as the flat ninth over A. It resolves to the fifth of D minor, A4.',
  ],
  [
    'secondary-dominants',
    'The two chords over A2 prepare the same D-minor destination. Which inner pitches differ between those two A chords?',
    [
      'C4 on the first, C♯4 on the second',
      'E4 on the first, E♭4 on the second',
      'G3 on the first, G♯3 on the second',
      'A3 on the first, B♭3 on the second',
    ],
    'Read the shared A bass and compare the inside of each stack. The second copy raises the third to C♯, creating the applied dominant.',
  ],
  [
    'tritone-sub',
    'Compare the two middle dominants in the two cadences. Which pair of upper piano keys can your right hand keep while the bass changes?',
    ['F3 and B3', 'E3 and C4', 'F♯3 and A3', 'E♭3 and B♭3'],
    'The original G bass and the substitute D♭ bass both support the F3 and B3 keys. B can be understood as C♭ above D♭.',
  ],
  [
    'borrowed-minor-four',
    'Under the stationary top C4, which three-note line makes the borrowed subdominant audible?',
    ['A3–A♭3–G3', 'A3–B♭3–C4', 'G3–A3–B3', 'F3–F♯3–G3'],
    'Follow the note immediately below the common top. The major third of F drops to the minor third, then settles on the fifth of C.',
  ],
  [
    'turnaround',
    'At the change from the chord on G2 to the chord on C3, how does the top note announce the destination?',
    [
      'B3 rises a semitone to C4',
      'B♭3 rises a whole tone to C4',
      'F3 falls by semitone to E3',
      'D4 falls a whole tone to C4',
    ],
    'The upper B3 gives the G chord its major third. Its semitone rise to C4 outlines the tonicization of the ii chord.',
  ],
  [
    'diminished-passing',
    'The bass moves C–C♯–D. Which simultaneous top line travels in the opposite direction?',
    ['B4–B♭4–A4', 'B4–C5–D5', 'G4–F4–E4', 'C4–C♯4–D4'],
    'Read the outermost notes in each vertical stack. Each bass rise coincides with a semitone descent in the top voice.',
  ],
  [
    'shell-voicings',
    'At the first blues change the bass rises from F2 to B♭2. What happens to the two upper shell notes?',
    [
      'Both fall one semitone',
      'Both rise one semitone',
      'The lower rises and the upper falls',
      'Both stay on the same keys',
    ],
    'E♭4 goes to D4 while A4 goes to A♭4. Small upper-voice moves connect the shells even as the bass leaps a fourth.',
  ],
  [
    'rootless-voicings',
    'Ignore the bass for the first change. Which inner note moves while the three other upper keys stay in position?',
    ['C4 falls to B3', 'A3 rises to B♭3', 'E4 falls to E♭4', 'F3 rises to G3'],
    'The upper stacks are F3–A3–C4–E4 and F3–A3–B3–E4. Only the third key from the bottom changes.',
  ],
  [
    'choose-an-extension',
    'Read the last dominant-to-tonic pair. Which top-line resolution supplies the flat-nine color over G?',
    ['A♭4 down to G4', 'A4 down to G4', 'E4 up to G4', 'F4 down to E4'],
    'A♭ lies one semitone above the G root class. It then falls to G4, a chord tone of the C-major arrival.',
  ],
  [
    'drop-two',
    'In the first close/open pair, which pitch drops by an octave while the highest E4 remains fixed?',
    ['C4 becomes C3', 'A3 becomes A2', 'F3 becomes F2', 'E4 becomes E3'],
    'The first block is F3–A3–C4–E4. Lowering its second voice from the top produces C3–F3–A3–E4.',
  ],
  [
    'quartal-shapes',
    'Over the unchanged D2 pedal, which upper stack is heard on the second attack?',
    ['D3–G3–C4', 'E3–A3–D4', 'G3–C4–F4', 'D3–F3–A3'],
    'Read above the low pedal at the second block. Both D3 to G3 and G3 to C4 are perfect fourths.',
  ],
  [
    'upper-structures',
    'When the first right-hand shape returns above the C7 shell, which pitch stays on top and then rises a half step on the final chord?',
    ['F♯5, resolving to G5', 'A4, resolving to B♭4', 'D5, resolving to E♭5', 'E5, resolving to F5'],
    'A4–D5–F♯5 supplies a D-major triad. Its F♯5 gives C7 a sharp-eleven color and then rises to G5.',
  ],
  [
    'melody-on-top',
    'Play only the highest note of each chord. Which melody survives the three changes?',
    ['A4–G4–E4', 'F3–B3–G3', 'D3–G2–C3', 'C4–F4–B3'],
    'The highest written note of the D-minor voicing is A4. G4 and E4 continue that descending line over the next two bass notes.',
  ],
  [
    'swing-eighths',
    'Compare the second high note of each four-eighth figure with its preceding beat. Which statement matches the two versions?',
    [
      'The upbeat arrives halfway through a beat in the first, and two thirds through in the second',
      'The upbeat arrives earlier in the second version',
      'The second version moves all quarter notes to twice the tempo',
      'The second version changes the starting pitch',
    ],
    'D4 begins each figure. The first F4 arrives after a straight eighth, and the returning F4 follows a longer two-thirds-of-a-beat attack.',
  ],
  [
    'backbeat-click',
    'Which written pitch acts as the high click on beats 2 and 4 of both bars?',
    ['C6', 'F2', 'A3', 'E♭4'],
    'The isolated C6 alternates with the lower bass and shell attacks. Following the register separates the click part from the accompaniment.',
  ],
  [
    'charleston-cell',
    'Count beat 2 in three equal divisions. In which division does the second chord attack of the first bar occur?',
    [
      'The third division of beat 2',
      'The first division of beat 2',
      'The second division of beat 2',
      'The first division of beat 3',
    ],
    'The first chord lasts two thirds of a beat and the following rest lasts one beat. The next attack starts one and two thirds beats after the downbeat.',
  ],
  [
    'anticipate-a-change',
    'Which written pitches arrive in the last eighth of the first bar before the G bass enters?',
    ['F3 and B3', 'G2 and B3', 'F3 and C4', 'E3 and B3'],
    'The two-note shell F3–B3 already gives the next dominant’s seventh and third. The low G2 waits until the next downbeat.',
  ],
  [
    'bossa-texture',
    'Compare the repeated upper pairs on either side of the move to the F bass. Which pitch falls while E♭4 stays?',
    ['B♭4 falls to A4', 'A4 falls to A♭4', 'C5 falls to B4', 'G4 falls to F♯4'],
    'The first pair is E♭4–B♭4. The later F7 pair keeps E♭ and adds A, its major third.',
  ],
  [
    'walking-bass',
    'Which two written approach-and-arrival pairs connect the approaching bass to B♭ and then back to F?',
    ['B2–B♭2 and E3–F3', 'C3–B♭2 and D3–F3', 'A2–B♭2 and G3–F3', 'B♭2–B2 and F3–E3'],
    'The last note before B♭2 is B2, just above it. E3 approaches the final F3 from a semitone below.',
  ],
  [
    'comping-space',
    'Near the end of the second bar, which four pitches form the low answer after the high phrase?',
    ['G3–B♭3–D4–F4', 'F3–A3–C4–E4', 'G3–B3–D4–F4', 'F3–A♭3–C4–E♭4'],
    'The second answer sits below the preceding melodic register and spells Gm7. The half-beat rest after it releases space.',
  ],
  [
    'chord-tone-targets',
    'In the middle part of the study, which right-hand key against D3 identifies D7 by its major third?',
    ['F♯4', 'F4', 'A4', 'D4'],
    'The simultaneous D3 and F♯4 establish a major third across the octave. The line later lands on G4 with the new G bass.',
  ],
  [
    'enclosures',
    'Immediately before the final high E, from which sides do the two short notes approach it?',
    [
      'A semitone above, then a semitone below',
      'A semitone below, then a semitone above',
      'Two semitones below, then a semitone below',
      'Two semitones above, then a semitone below',
    ],
    'The short notes sit on F4 and the black key between D4 and E4. They surround the E4 heard with the tonic chord.',
  ],
  [
    'motif-development',
    'Compare the first and third statements of A4–C5–D5. What changes in the last statement?',
    [
      'Its start is delayed by one quarter-note beat within its bar',
      'Its three pitches move up a whole tone',
      'Each short note doubles in length',
      'Its first interval reverses direction',
    ],
    'The third bar begins with a quarter rest. The returning A–C–D has the original rhythm and pitches and enters on beat 2.',
  ],
  [
    'blues-language',
    'Compare the two appearances of A♭4 after the low F shell. How does the second differ?',
    [
      'It lasts longer and moves to F4',
      'It lasts the same time and moves to A4',
      'It immediately rises to A4 again',
      'It moves up to C5 after an eighth rest',
    ],
    'The first A♭ is brief and rises to A. The second lasts a dotted quarter and falls to F, giving the blue third a different expressive role.',
  ],
  [
    'dorian-color',
    'Which pair differs between the two otherwise matching four-attack phrases over D?',
    [
      'B4 in the first and B♭4 in the second',
      'A4 in the first and A♭4 in the second',
      'F4 in the first and F♯4 in the second',
      'C5 in the first and C♯5 in the second',
    ],
    'Follow the notes between A4 and C5. The natural sixth of D Dorian is lowered by a semitone on the repeat.',
  ],
  [
    'bebop-passing-tone',
    'Which note sits between the opening G5 and F5 on the descent, taking the first swung offbeat?',
    ['F♯5', 'E5', 'A♭5', 'D5'],
    'The first three piano keys are G5–F♯5–F5. Placing the chromatic middle note off the beat helps align the later line.',
  ],
  [
    'trade-two-bars',
    'Which note closes the written call immediately before the extended space for the answer?',
    ['C5 for two beats', 'D5 for one beat', 'F5 for two beats', 'E♭5 for one beat'],
    'The second half of the call descends E♭5–D5–C5. That last C receives two beats before the two-bar answer space.',
  ],
  [
    'twelve-bar-blues',
    'At bar 9 of the chorus, which outer notes identify the move to the dominant shell?',
    ['C3 below E4', 'F2 below A4', 'B♭2 below D4', 'C3 below G4'],
    'The ninth bar has C3–B♭3–E4. The high E is C7’s major third above the new C bass.',
  ],
  [
    'aaba-form',
    'Compare the first two written chords of the bridge. What are their bass notes in order?',
    ['D3, then G2', 'B♭2, then G2', 'C3, then F2', 'F2, then B♭2'],
    'Two eight-bar A sections precede the bridge. At bar 17 D3 starts the chain of dominants, followed two bars later by G2.',
  ],
  [
    'learn-a-head',
    'After the opening reference note and its rest, which single note begins the head itself?',
    ['F4', 'B♭3', 'G4', 'D4'],
    'The opening B♭3 and half rest establish home and leave a breath. F4 enters at the start of the next bar.',
  ],
  [
    'read-and-arrange',
    'Look at the consecutive voicings over F2. Which top-line move lets the register change while the bass note stays?',
    ['A♭4 down to G4', 'C5 down to B♭4', 'G4 up to A♭4', 'E♭4 down to D4'],
    'The first F-bass voicing places A♭4 on top. On the next attack A♭3 moves inside and G4 becomes the new highest note.',
  ],
  [
    'pedal-intro',
    'Which single pickup pitch breaks out of the sustained C-bass texture just before the F arrival?',
    ['G4', 'C2', 'F3', 'A4'],
    'The C pedal supports four upper shapes, with the last held for three beats. An isolated quarter-note G4 leads into the chord over F2.',
  ],
  [
    'tag-an-ending',
    'Read the last chord of the tag. Which pitch stays uppermost as a natural ninth over F?',
    ['G4', 'A3', 'D4', 'F2'],
    'The last voicing is F2–A3–D4–G4. Above its root, G supplies the ninth at the top of the arrangement.',
  ],
  [
    'last-light-performance',
    'What change does the melody make between the last two F-bass voicings of the complete head?',
    ['A4 rises to F5', 'G4 falls to F4', 'D5 rises to F5', 'F4 stays fixed'],
    'Find the final two F2 bass notes. A4 is highest on the first of those stacks, then F5 crowns the final voicing.',
  ],
];
const existingChecks = Object.fromEntries(
  originalChecks.map(([lesson, prompt, choices, explanation]) => [
    lesson,
    [{ prompt, choices, explanation }],
  ]),
);

const pathNumbers = new Map();
export const scoreQuestions = lessons.flatMap((lesson) => {
  const number = (pathNumbers.get(lesson.track) || 0) + 1;
  pathNumbers.set(lesson.track, number);
  return lesson.versions || lesson.editions ? arrangementQuestions(lesson) : makeStudy(lesson, number);
});
