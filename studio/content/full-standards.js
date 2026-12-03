import { advancedStandards, alternateChecks } from './advanced-standards.js';
import { earlyStandards } from './early-standards.js';
import { extendedStandards } from './extended-standards.js';
import { addInner, cells, readLine, compile, startingState, reharmonized } from './arranger-model.js';

const checks = {
  'after-youve-gone': [
    [
      1,
      'Which borrowed chord follows F major?',
      ['F minor sixth', 'A dominant', 'C diminished', 'B minor'],
      'A♭ darkens the fourth chord before the return to C.',
    ],
    [
      17,
      'Which roots lead back to C?',
      ['D and G', 'D♭ and G♭', 'E and A', 'F and B'],
      'D7 points to G7. Keep their guide tones quiet while the melody rises.',
    ],
  ],
  'someone-to-watch': [
    [
      1,
      'Which note crowns the opening climb?',
      ['F5', 'C6', 'G5', 'A♭4'],
      'The pickup reaches E♭ before the next downbeat rises to F.',
    ],
    [
      17,
      'How does the second chord change the fourth harmony?',
      [
        'The third drops a semitone',
        'The root rises a fifth',
        'The third rises a whole step',
        'The bass stops',
      ],
      'C becomes C♭ in A♭ minor. Compare the two colors under the high line.',
    ],
  ],
  'it-had-to-be-you': [
    [
      1,
      'Which pickup note carries into the tonic?',
      ['F♯', 'B♭', 'E♭', 'C♯'],
      'The melody anticipates the major seventh of G and keeps it through the downbeat.',
    ],
    [
      25,
      'What makes the second harmony sound minor?',
      ['E becomes E♭ over C', 'G rises to A', 'The melody stops', 'The bass goes to B♭'],
      'Lower the third of C. Keep the upper phrase connected as the harmony changes.',
    ],
  ],
  'st-louis-blues': [
    [
      1,
      'Where does the quick change occur?',
      ['Bar two', 'Only in bar four', 'On every beat', 'Only in the pickup'],
      'C7 arrives early and gives way to G7 again.',
    ],
    [
      13,
      'Which minor tonic opens this strain?',
      ['G minor', 'E minor', 'D minor', 'A minor'],
      'B♭ defines the minor third above G. D7 supplies its dominant.',
    ],
  ],
  indiana: [
    [
      9,
      'Where does the G dominant point?',
      ['C major', 'B major', 'E♭ minor', 'F♯ minor'],
      'G is the dominant of C. The melody lands on C before the bass arrives there.',
    ],
    [
      25,
      'What turns the fourth chord of the key minor?',
      ['E falls to E♭', 'C falls to B', 'G rises to A', 'D rises to E'],
      'The third of C changes. Keep the root steady and listen to the color against the continuing line.',
    ],
  ],
  margie: [
    [
      1,
      'Which note is held into the next melodic phrase?',
      ['A', 'C', 'E', 'F'],
      'The opening C gives way to A. Hold A through the barline before continuing to C.',
    ],
    [
      25,
      'How does the harmony darken under the second bar?',
      ['B♭6 becomes B♭m6', 'The bass rises to B', 'The tune changes to three', 'F becomes F augmented'],
      'D falls to D♭ inside the chord. Both chords can keep G as the sixth.',
    ],
  ],
  sheik: [
    [
      1,
      'What does the repeated G contribute over F7?',
      ['Ninth', 'Major seventh', 'Minor third', 'Flat fifth'],
      'Count a compound second above F. Keep that G clear above the accompaniment.',
    ],
    [
      25,
      'What changes while the high figure repeats?',
      [
        'The IV chord turns minor',
        'The bass stops',
        'The melody moves up an octave',
        'The meter changes',
      ],
      'G♭ replaces G in the E♭ harmony, preparing the descent toward F.',
    ],
  ],
  'some-days': [
    [
      1,
      'Which interval does the melody A form over the opening B7?',
      ['Minor seventh', 'Major third', 'Perfect fifth', 'Flat ninth'],
      'A is a whole step below B in pitch class. Sing its descent to G over E minor.',
    ],
    [
      9,
      'How does the sustained C color E7?',
      ['Flat thirteenth', 'Natural ninth', 'Sharp eleventh', 'Major seventh'],
      'C is eight semitones above E. The G♯ inside the dominant makes the tension clear.',
    ],
  ],
  'blue-skies': [
    [
      1,
      'Which line should the bass player bring out?',
      ['E–D♯–D–C♯', 'E–F–F♯–G', 'E–B–E–B', 'Four repeated roots'],
      'The slash bass descends by semitones below the same minor harmony.',
    ],
    [
      17,
      'What gives the bridge its borrowed minor color?',
      ['E♭ above C', 'D♯ above B', 'B♭ above G', 'C♯ above A'],
      'The melody supplies the minor third of Cm6. Listen for its fall back to D.',
    ],
  ],
  'tea-for-two': [
    [
      9,
      'Where does this new ii–V resolve?',
      ['C major', 'A♭ major', 'D major', 'B♭ minor'],
      'D minor and G dominant establish C. Hear the natural B in the tune.',
    ],
    [
      25,
      'Which harmony follows D♭maj7?',
      ['D♭m6', 'G7', 'B♭7', 'A♭m7'],
      'The major fourth chord turns minor. Sing the change from F to F♭.',
    ],
  ],
  'i-got-rhythm': [
    [
      9,
      'Which substitute dominant leads down to C minor?',
      ['D♭7', 'G7', 'F7', 'A7'],
      'D♭ is a semitone above C. Its third and seventh share piano keys with the seventh and third of G7.',
    ],
    [
      17,
      'Which two roots begin the bridge?',
      ['D and G', 'F and B♭', 'C and F', 'A and D'],
      'Allow two measures for each dominant. Continue with C and F.',
    ],
  ],
  'sweet-georgia-brown': [
    [
      1,
      'How long does the opening E dominant area last?',
      ['Four bars', 'One beat', 'Two bars', 'Eight bars'],
      'Extensions and left-hand attacks change, but A7 waits until the fifth bar.',
    ],
    [
      25,
      'Which two roots alternate here?',
      ['E and B', 'E and A', 'B and F', 'G and D'],
      'B7 leads to E minor. Sing D♯ resolving to E against the two roots.',
    ],
  ],
};
export const standardSources = [...earlyStandards, ...advancedStandards].map((t) => ({
  id: 'print-' + t.id,
  type: 'web',
  title: t.title + ' · published sheet music',
  author: t.credit,
  detail: t.print,
  url: t.url || 'https://levysheetmusic.mse.jhu.edu/collection/' + t.levy,
}));
// Compare the shell setting with a distinctive moment in the performance.
const listening = {
  indiana: [
    17,
    'What gives the returning high D extra weight in B?',
    [
      'Two notes fill in below D',
      'D moves up an octave',
      'D is repeated in triplets',
      'The right hand rests',
    ],
    'G and B join the high D. The left hand also separates its low attack from the chord.',
  ],
  margie: [
    25,
    'What follows the alternating melody in B?',
    [
      'A quieter parallel line underneath',
      'A steady drone on F',
      'A repeated high octave',
      'A delayed echo one bar later',
    ],
    'Listen for A and B♭ moving below C and D. Try singing the added line.',
  ],
  sheik: [
    17,
    'How does the left hand divide the opening bar of B?',
    [
      'Low bass, then a higher chord',
      'A single held pair',
      'Four steady ascending notes',
      'Two identical high octaves',
    ],
    'The bass arrives on one. The chord answers on three, giving the call a stride pulse.',
  ],
  'some-days': [
    9,
    'What rubs against the sung C in B?',
    [
      'G♯ directly beneath it',
      'A doubling two octaves higher',
      'A repeated high D',
      'A descending scale',
    ],
    'The right hand adds G♯ to both C attacks. Play that pair over E to hear the flat thirteenth against the third.',
  ],
  'blue-skies': [
    9,
    'What changes at the leap up to B in B?',
    [
      'G joins B underneath',
      'The melody rests for a beat',
      'The top note moves to C',
      'The melody repeats in octaves',
    ],
    'The right hand plays G and B together. Keep G quieter and sing B through the barline.',
  ],
  'tea-for-two': [
    17,
    'What happens to the short melody attacks in B?',
    [
      'An inner voice moves with them',
      'Each short note disappears',
      'The melody shifts a beat later',
      'A low octave doubles every note',
    ],
    'Listen for F under A♭ and D♭ under F. Play the inner line by itself, then restore the top.',
  ],
  'i-got-rhythm': [
    17,
    'What thickens the repeated D in B at the bridge?',
    ['A below the D', 'An extra high F', 'A descending bass scale', 'A longer pickup rest'],
    'A sounds below both D attacks. It is the fifth of D7. Keep the delayed melody entrance intact.',
  ],
  'sweet-georgia-brown': [
    19,
    'What changes at the high E in B?',
    [
      'A triad supports the top note',
      'The melody jumps another octave',
      'Both hands fall silent',
      'The high E becomes a trill',
    ],
    'G♯ and B fill out the E major triad. The rest of the melodic descent returns to single notes.',
  ],
  'after-youve-gone': [
    13,
    'How does B color the two long upper notes?',
    [
      'A descending line in thirds',
      'A rising chromatic bass run',
      'Repeated staccato octaves',
      'A single high pedal',
    ],
    'D under F moves to C under E. Let the lower third follow the shape of the melody.',
  ],
  'someone-to-watch': [
    2,
    'What moves with the descending high line in B?',
    [
      'A lower harmony in the right hand',
      'An octave above every note',
      'A bass note on every eighth',
      'A delayed copy of the melody',
    ],
    'The supporting line starts on D below F, then moves through C to B♭. Follow it without losing the top.',
  ],
  'it-had-to-be-you': [
    26,
    'How does B broaden the arrival on D?',
    [
      'G and B join it below',
      'D moves to the bass alone',
      'D becomes a repeated octave',
      'The right hand skips D',
    ],
    'The right hand lands on a G triad and carries it across the barline. Listen for all three notes continuing together.',
  ],
  'st-louis-blues': [
    13,
    'What changes on the two D attacks in B?',
    [
      'B♭ sounds below each D',
      'Both notes move up a fifth',
      'The first attack is silent',
      'The left hand plays a fast scale',
    ],
    'The added B♭ highlights the minor third of G. Let it ring quietly below D.',
  ],
};
// Supporting right-hand notes, indexed by chorus bar and melody attack.
// A dash leaves that melody note single. Ties carry the entire right hand.
const harmony = {
  'after-youve-gone': { 13: 'D5 C5', 17: '- - - C5', 20: 'G4' },
  'someone-to-watch': { 2: 'D5 D5 C5 Bb4', 18: 'Ab4 Ab4 Ab4', 26: 'D5 D5 C5 Bb4' },
  'it-had-to-be-you': { 8: '- - - - G4', 24: '- - - - G4+B4', 26: '- - - G4+B4' },
  'st-louis-blues': { 1: 'G4 B4 - -', 13: 'Bb4 Bb4', 21: 'Bb4 Bb4' },
  indiana: { 1: 'B4', 9: '- - G4', 17: 'G4+B4', 29: '- - G4', 31: 'D4' },
  margie: { 1: 'A4', 17: 'F4+A4', 25: 'A4 Bb4 A4 Bb4', 27: 'A4 Bb4 A4 Bb4', 28: 'A4+C5 C5' },
  sheik: { 7: 'F4+Bb4', 23: 'F4+Bb4', 25: 'Bb4 Bb4', 26: 'Bb4 Bb4', 27: 'F4+Bb4', 31: 'F4' },
  'some-days': { 9: 'G#4 G#4', 15: 'F#4+A4', 19: 'G4 G4', 25: 'G4 G4', 27: 'G4 -' },
  'tea-for-two': {
    7: 'Ab4',
    15: 'G4+C5',
    17: 'F4 Db4 Eb4 Db4',
    18: 'F4 Db4 Eb4 C4',
    23: 'Ab4+C5',
    25: 'Db5 Db5 C5 C5',
    31: 'Eb4',
  },
  'blue-skies': { 9: '- G4', 11: 'G4', 17: '- - - - B4', 21: '- - - - B4', 25: '- G4', 27: 'G4' },
  'i-got-rhythm': {
    6: '- - C5 C5',
    14: '- - C5 C5',
    17: 'A4 A4',
    30: '- - C5 C5',
    32: 'B4+D5 B4 -',
    34: 'F4',
  },
  'sweet-georgia-brown': {
    3: 'B4 - - -',
    7: 'A4 - - -',
    19: 'G#4+B4 - - -',
    23: 'A4+C#5 - - -',
    25: 'G4',
    30: 'B4 B4 B4 -',
  },
};
function makeTune(t) {
  const sections = [],
    melody = [],
    bars = [];
  if (t.pickup) {
    melody.push(readLine(t.pickup));
    bars.push(cells(t.sections[0][2].split(' ')[0].split(',')[0], 'n'));
    sections.push({
      name: 'Pickup in the count-in',
      firstBar: 1,
      lastBar: 1,
      tip: 'Count four and fit the pickup into that bar. The band enters on the following downbeat.',
    });
  }
  for (const [name, lines, harmony, texture, tip] of t.sections) {
    const firstBar = bars.length + 1;
    if (lines.length !== texture.length || lines.length !== harmony.split(' ').length)
      throw Error(t.id + ' ' + name);
    melody.push(...lines.map(readLine));
    bars.push(...harmony.split(' ').map((s, i) => cells(s, texture[i])));
    sections.push({ name, firstBar, lastBar: bars.length, tip });
  }
  const inner = {};
  addInner({ ...t, melody }, inner, t.inner || harmony[t.id]);
  return {
    ...t,
    inner,
    sections,
    melody,
    bars,
    pickup: !!t.pickup,
    source: t.source || standardSources.find((s) => s.id === 'print-' + t.id),
    id: 'standard-' + t.id,
  };
}
export const fullTunes = [...earlyStandards, ...extendedStandards, ...advancedStandards].map(makeTune);
export const fullLessons = fullTunes.map((t) => {
  const offset = Number(t.pickup),
    first = offset + 1;
  const editions = [
    ['Lead sheet', 'Follow the single melody line. The chord symbols are silent.', 'silent'],
    ['Bass and shells', 'Hear the low bass note and one supporting chord tone at each change.', 'shell'],
    [
      'Rootless colors',
      'Listen for the closer middle notes. The bassist can supply the roots.',
      'color',
    ],
    ['Performance', 'Follow the changes in density and attack from phrase to phrase.', 'written'],
  ].map(([title, guide, style], i) => {
    const state = startingState(t, style);
    if (t.pickup) state.bars[0] = t.bars[0];
    return { title, guide, score: compile(t, state, !i).score };
  });
  const [where, prompt, choices, explanation] = t.listening || listening[t.id.slice(9)];
  const extra = [];
  if (t.alternate) {
    const [bar, question, options, reason] = alternateChecks[t.id.slice(9)];
    editions.push({
      title: 'Reharmonized',
      guide: t.alternate.title,
      score: compile(t, reharmonized(t)).score,
    });
    extra.push({
      id: 'reharm',
      from: 3,
      to: 4,
      firstBar: bar,
      lastBar: bar + 1,
      prompt: question,
      choices: options,
      explanation: reason,
    });
  }
  const scoreChecks = (t.checks || checks[t.id.slice(9)]).map(([bar, prompt, choices, explanation]) => ({
    version: 3,
    firstBar: bar + offset,
    lastBar: bar + offset + 3,
    prompt,
    choices,
    explanation,
  }));
  return {
    id: t.id,
    title: 'Full chorus · ' + t.title,
    track: 'repertoire',
    minutes: 40,
    level: t.level,
    study: t.study,
    editions,
    reharmTitle: t.alternate?.title,
    summary: t.summary,
    edition: { label: t.credit + ' · Published score', url: t.source.url },
    example: editions[3].score,
    explanation: [
      t.print,
      ...(t.alternate
        ? [
            t.alternate.title +
              '. Open Reharmonized in the Arranging Studio and use Compare bar to hear both settings.',
          ]
        : []),
      ...t.sections.map(
        (s, i) =>
          'Bars ' +
          s.firstBar +
          '–' +
          s.lastBar +
          '. ' +
          s.tip +
          (t.alternate?.tips[i - offset]
            ? ' Switch to Reharmonized. ' + t.alternate.tips[i - offset]
            : ''),
      ),
    ],
    steps: [
      'Sing the head over bass and drums. Count the length of each phrase before looking back at the score.',
      'Open the Arranging Studio and compare the shells with the rootless version. Change one chord and listen to the bar before and after it.',
      'Record three choruses on the Bandstand. Play the head, improvise one chorus, then return to the melody and cue the ending.',
    ],
    check:
      'Play the complete form without losing a phrase. Explain one voicing choice and repeat the closing cadence in a second key.',
    reading: {
      [t.source.id]: t.print,
      'levine-piano': 'Chapters 3 and 7 on three-note shapes and left-hand voicings.',
    },
    scoreChecks,
    comparisons: [
      {
        id: 'support',
        from: 0,
        to: 1,
        firstBar: first,
        lastBar: first + 1,
        prompt: 'What enters beneath the melody in take B?',
        choices: [
          'Low roots or bass notes with a supporting tone',
          'A second melody an octave above',
          'A drum pickup',
          'Only a repeated high note',
        ],
        explanation:
          'The shell adds a bass foundation and a second chord tone. Sing the original melody while playing that lower part.',
      },
      {
        id: 'color',
        from: 1,
        to: 3,
        firstBar: where + offset,
        lastBar: where + offset + 1,
        prompt,
        choices,
        explanation,
      },
      ...extra,
    ],
  };
});
