import { example, hit, midiForPitch, pitchClasses, pitchForMidi, splitPitch } from './score-study.js';
import { prettyPitch } from '../score-model.js';

const major = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
const minor = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'G#', 'A', 'Bb', 'B'];
const letters = 'CDEFGAB';
const pc = (n) => ((n % 12) + 12) % 12;
export const keyCycle = [0, 5, 10, 3, 8, 1, 6, 11, 4, 9, 2, 7];
export const tonicName = (skill, key) => (skill.minor ? minor : major)[key];

function skill(id, title, lesson, kind, answer, prompt, explanation, cue, minor = false) {
  return { id, title, lesson, kind, answer: answer.split(' '), prompt, explanation, cue, minor };
}
// Cue voicings, prompts, and solutions share a reference tonic of C.
// Roots in braces transpose with the written staff, preserving their harmonic spelling.
export const pianoSkills = [
  skill(
    'resolve-seventh',
    'Resolve the dominant seventh',
    'major-cadence',
    'line',
    'F4 E4',
    'Play the seventh of {G}7, then resolve it down to the third of {C}maj7.',
    'The dominant seventh falls a half step. Hold the first note against the first bass, then sing the arrival before playing it.',
    [
      ['{G}7', 'G2 | B3 D4'],
      ['{C}maj7', 'C3 | G3 B3'],
    ],
  ),
  skill(
    'leading-tone',
    'Find the leading tone',
    'major-cadence',
    'line',
    'B3 C4',
    'Over {G}7, play its major third. Take the smallest upward step to the root of {C}maj7.',
    'The major third of the dominant lies a half step below the tonic. Hear both notes against the bass.',
    [
      ['{G}7', 'G2 | D4 F4'],
      ['{C}maj7', 'C3 | E4 G4'],
    ],
  ),
  skill(
    'minor-flat-nine',
    'Release a flat ninth',
    'minor-cadence',
    'line',
    'Ab4 G4',
    'Place a flat ninth on {G}7, then move it down to the fifth of {C} minor.',
    'The tension sits a half step above the dominant root. The same root becomes the fifth when the minor tonic arrives.',
    [
      ['{G}7', 'G2 | B3 F4'],
      ['{C}m', 'C3 | Eb4 Bb4'],
    ],
    true,
  ),
  skill(
    'minor-guide-pair',
    'Voice a minor guide-tone pair',
    'shell-voicings',
    'chord',
    'F4 C5',
    'Add just the minor third and minor seventh of {D}m7 above the written bass.',
    'The guide tones tell you both the quality of the third and the quality of the seventh. Reverse their order and hear the same harmony.',
    [['{D}m7', 'D3 | A3']],
  ),
  skill(
    'dominant-guide-pair',
    'Find a dominant tritone',
    'shell-voicings',
    'chord',
    'B3 F4',
    'Supply the third and the seventh of {G}7. Leave the root and fifth to the score.',
    'The major third and minor seventh sit a tritone apart. Sing each one over the sustained root.',
    [['{G}7', 'G2 | D4']],
  ),
  skill(
    'major-shell',
    'Build a major-seventh shell',
    'shell-voicings',
    'chord',
    'C4 E4 B4',
    'Voice the root, third, and major seventh of {C}maj7.',
    'Start with the root and major seventh. Insert the major third and listen for the chord quality to come into focus.',
    [['{C}maj7', 'C3 | G3']],
  ),
  skill(
    'half-diminished',
    'Spell the minor ii chord',
    'minor-cadence',
    'chord',
    'D4 F4 Ab4 C5',
    'Build all four chord tones of {D}m7♭5, the opening harmony in this minor cadence.',
    'From the root, stack a minor third, another minor third, and a major third. Hear how the lowered fifth colors the approach to the dominant.',
    [
      ['{D}m7♭5', 'D3 | C4'],
      ['{G}7', 'G2 | B3 F4'],
    ],
    true,
  ),
  skill(
    'sus-release',
    'Release a suspension',
    'suspended-dominant-voices',
    'line',
    'C4 B3',
    'Play the suspended fourth over {G}, then release it to the major third over the same bass.',
    'Keep the bass and seventh in your ear. The half step in the inner voice changes the quality of the chord.',
    [
      ['{G}7sus', 'G2 | D4 F4'],
      ['{G}7', 'G2 | D4 F4'],
    ],
  ),
  skill(
    'enclosure',
    'Enclose a major third',
    'enclosures',
    'line',
    'F4 D#4 E4',
    'Target the third of {C}maj7. Start a diatonic step above it, go a half step below it, then land on the target.',
    'The first two notes surround the third. Let the last note last longer so the ear hears which pitch they decorate.',
    [['{C}maj7', 'C3 | G3 B3']],
  ),
  skill(
    'blues-inflection',
    'Play a blues inflection',
    'blues-language',
    'line',
    'Eb4 E4 G4',
    'Over {C}7, move from the minor third into the major third, then leap up to the fifth.',
    'Place the first two attacks close together when you play it in time. The third note gives the inflection a clear destination.',
    [['{C}7', 'C3 | G3 Bb3']],
  ),
  skill(
    'dorian-six',
    'Hear the Dorian sixth',
    'dorian-color',
    'line',
    'A4 B4 C5',
    'On {D}m7, play upward through scale degrees 5, 6, and ♭7 of {D} Dorian.',
    'Two steps connect the fifth to the minor seventh. Listen for the whole step into the natural sixth and the half step out of it.',
    [['{D}m7', 'D3 | F3 C4']],
  ),
  skill(
    'rootless-nine',
    'Build a rootless minor ninth',
    'rootless-voicings',
    'chord',
    'F3 A3 C4 E4',
    'Above the bassist’s {D}, play the third, fifth, seventh, and ninth of {D}m9.',
    'The four upper notes form a major-seventh chord on the minor third. The bass establishes their sound as a minor ninth.',
    [['{D}m9', 'D2 A2 |']],
  ),
  skill(
    'upper-triad',
    'Add an upper-structure triad',
    'upper-structures',
    'chord',
    'D4 F#4 A4',
    'Supply the natural ninth, sharp eleventh, and natural thirteenth over {C}7.',
    'These three colors form a major triad a whole step above the bass. Listen once to the shell alone, then play your triad over it.',
    [['{C}7', 'C3 | E3 Bb3']],
  ),
  skill(
    'backdoor',
    'Resolve a backdoor dominant',
    'backdoor-cadence-map',
    'line',
    'Ab4 G4',
    'Play the seventh of {Bb}7 and resolve it down by half step to the fifth of {C}6.',
    'This resolution reaches the fifth of the tonic. Try singing it again while your left hand plays the two bass notes.',
    [
      ['{Bb}7', 'Bb2 | D4 F4'],
      ['{C}6', 'C3 | E4 A4'],
    ],
  ),
  skill(
    'echo-cell',
    'Echo a four-note phrase',
    'sing-then-find',
    'line',
    'G4 A4 E4 D4',
    'Read or listen to the four-note piano call. Play it back with the same pitches and direction.',
    'Hear the whole step up, the perfect fourth down, and the last step down as a single shape. Start on another octave and keep that shape.',
    [
      ['Call', 'G4', 1],
      ['', 'A4', 1],
      ['', 'E4', 1],
      ['', 'D4', 1],
    ],
  ),
  skill(
    'sub-guides',
    'Voice the substitute dominant',
    'tritone-sub',
    'chord',
    'F4 Cb5',
    'Over {Db}7, play the major third and minor seventh of the substitute dominant.',
    'These are also the two guide-tone keys of the dominant a tritone away. The model spells them according to their roles above the substitute bass.',
    [
      ['{Db}7', 'Db3 | Ab3'],
      ['{C}maj7', 'C3 | E3 G3'],
    ],
  ),
];

export function transposePitch(written, tonic, key) {
  const midi = midiForPitch(written) + (key > 6 ? key - 12 : key);
  const letter = letters[(letters.indexOf(splitPitch(written).letter) + letters.indexOf(tonic[0])) % 7];
  let alteration = pc(midi - pitchClasses[letter]);
  if (alteration > 6) alteration -= 12;
  return (
    letter +
    (alteration < 0 ? 'b' : '#').repeat(Math.abs(alteration)) +
    ((midi - pitchClasses[letter] - alteration) / 12 - 1)
  );
}

export function pianoExercise(skill, key) {
  const tonic = tonicName(skill, key);
  const transpose = (p) => transposePitch(p, tonic, key);
  const inKey = (text) =>
    text.replace(/\{([A-G][b#]?)\}/g, (_, root) =>
      prettyPitch(transpose(root + '4').replace(/-?\d+$/, '')),
    );
  const pitches = skill.answer.map(transpose);
  const signature = tonic + (skill.minor ? 'm' : '');
  const cue = example(
    'Piano cue',
    '',
    80,
    skill.cue.map(([label, written, beats = 4]) =>
      hit(inKey(label), beats, written.replace(/[A-G][#b]*\d+/g, transpose)),
    ),
    { key: signature },
  );
  const chord = skill.kind === 'chord';
  const beats = { 2: [2, 2], 3: [1, 1, 2], 4: [1, 1, 1, 1] };
  const model = example(
    'Model answer',
    '',
    80,
    chord
      ? [hit('', 4, pitches.join(' '))]
      : pitches.map((p, i) => hit('', beats[pitches.length][i], p)),
    { key: signature },
  );
  return {
    skill,
    key,
    signature,
    prompt: inKey(skill.prompt),
    cue,
    model,
    pitches,
    notes: pitches.map(midiForPitch),
  };
}

export function gradePiano(exercise, notes) {
  const expected = exercise.notes;
  if (notes.length !== expected.length)
    return { correct: false, feedback: 'Enter all the notes before checking your answer.' };
  if (exercise.skill.kind === 'chord') {
    const played = new Set(notes.map(pc));
    const missing = exercise.pitches.filter((_, i) => !played.has(pc(expected[i])));
    if (!missing.length)
      return {
        correct: true,
        feedback: 'Every chord tone is present. Try the same tones in a different inversion.',
      };
    const extra = notes
      .filter((n) => !expected.some((m) => pc(n) === pc(m)))
      .map((n) => prettyPitch(pitchForMidi(n, exercise.signature)));
    return {
      correct: false,
      feedback:
        (extra.length ? 'You played ' + extra.join(' and ') + '. ' : '') +
        'Find ' +
        missing.map((p) => prettyPitch(p.replace(/-?\d+$/, ''))).join(' and ') +
        ' to complete this voicing.',
    };
  }
  const shift = 12 * Math.round((notes[0] - expected[0]) / 12);
  const index = expected.findIndex((n, i) => n + shift !== notes[i]);
  if (index < 0)
    return {
      correct: true,
      feedback: 'The pitches and melodic direction match. Sing the line once before repeating it.',
    };
  const delta = expected[index] + shift - notes[index];
  const target = exercise.pitches[index].replace(/-?\d+$/, (n) => String(Number(n) + shift / 12));
  const played = prettyPitch(pitchForMidi(notes[index], exercise.signature));
  return {
    correct: false,
    feedback: `Note ${index + 1} was ${played}. Move ${delta > 0 ? 'up' : 'down'} ${Math.abs(delta)} semitone${Math.abs(delta) === 1 ? '' : 's'} to ${prettyPitch(target)}.${index ? ' Keep the opening as you played it.' : ''}`,
  };
}

export const pianoItem = (skill, key) => skill.id + '/' + key;
export function pianoHistory(events, skill) {
  const attempted = new Set(),
    passed = new Set();
  let attempts = 0;
  for (const event of events) {
    if (event.type !== 'keyboard') continue;
    const [id, root] = event.item.split('/');
    if (id !== skill.id || !/^(?:[0-9]|1[01])$/.test(root)) continue;
    attempts++;
    attempted.add(+root);
    if (event.correct) passed.add(+root);
  }
  return { attempts, attempted, passed };
}
export function nextPianoKey(current, history) {
  const index = keyCycle.indexOf(current);
  const following = [...keyCycle.slice(index + 1), ...keyCycle.slice(0, index + 1)];
  return (
    following.find((n) => !history.attempted.has(n)) ??
    following.find((n) => !history.passed.has(n)) ??
    following[0]
  );
}
