import { arrangement, question, compare } from './arrangement-score.js';

export const watch = arrangement({
  id: 'someone-to-watch',
  tune: 'Someone to Watch Over Me',
  credit: 'George and Ira Gershwin · 1926',
  key: 'Eb',
  bpm: 64,
  level: 'intermediate',
  technique: 'Ballad spacing and a pedal point',
  source: 'print-watch',
  print:
    'Printed pp. 5–6, first eight refrain bars. Retain the dotted pickup figures and the long final G.',
  reading: {
    berkman: 'Chapter 19, pedal points.',
    'levine-piano': 'Chapter 3, building a three-note voicing.',
  },
  summary:
    'Shape a ballad around the singer’s breaths. Hear how a bass pedal changes the tension of the cadence, then release it into a moving inner line.',
  melody: [
    '-:1 Eb4:0.75 F4:0.25 G4:0.75 Bb4:0.25 C5:0.75 Eb5:0.25',
    'F5:0.5 F5:1 Eb5:0.5 D5:2',
    'Eb5:0.5 Eb5:1 D5:0.5 C5:2',
    'D5:0.5 D5:1 C5:0.5 Bb4:2',
    '- C5 Bb4 Ab4',
    'Eb5:2 Eb4:0.5 F4:1.5',
    'G4',
    '~G4',
  ],
  changes: ['E♭6', 'Dm7 G7', 'Cm7 F7', 'Fm7 B♭7', 'Fm7', 'B♭7', 'E♭6', 'E♭6'],
  lead: 'Give the opening rest a full beat. The next three short notes lean into longer ones. Sing the three descending phrase endings D, C and B♭.',
  tips: [
    [1, 2, 'Keep the sixteenths light. Arrive at F with enough breath for the descent.'],
    [
      5,
      6,
      'Locate both E♭s of the octave drop before playing. Let the lower note sing just as clearly.',
    ],
  ],
  versions: [
    {
      title: 'Quiet shells',
      guide:
        'Place one soft pair under each change. Let the fourth finger or little finger sing the high note. Clear the pedal on each bass change.',
      left: [
        'Eb3+C4',
        'D3+C4 G2+F3',
        'C3+Bb3 F2+Eb3',
        'F2+Eb3 Bb2+Ab3',
        'F2+Ab2',
        'Bb2+Ab3',
        'Eb3+C4',
        'Eb3+C4',
      ],
      tips: [
        [
          2,
          4,
          'Play just the first and last melody note of each bar above these shells. Hear the descending line before putting the faster notes back.',
        ],
        [
          6,
          7,
          'Move the bass from B♭ to E♭ underneath the low pickup. Delay the new pedal until the arrival sounds clean.',
        ],
      ],
    },
    {
      title: 'Dominant pedal',
      guide:
        'Keep B♭ in the bass through bars 4–6. Change the upper note of the left hand to create motion while the floor stays still.',
      changes: ['E♭6', 'Dm7 G7', 'Cm7 F7', 'Fm/B♭ B♭7', 'Fm/B♭', 'B♭7sus B♭7', 'E♭maj7', 'E♭6'],
      left: [
        'Eb3+G3+C4',
        'D3+F3+C4 G2+F3',
        'C3+Bb3 F2+Eb3',
        'Bb2+Ab3 Bb2+D3',
        'Bb2+Ab3',
        'Bb2+Eb3 Bb2+D3',
        'Eb3+D4',
        'Eb3+C4',
      ],
      tips: [
        [
          4,
          6,
          'Hold the bass B♭ in your ear. The E♭ in the last suspended shape falls to D while the melody drops an octave.',
        ],
        [
          7,
          8,
          'Finally move the bass to E♭. D moves to C under the sustained G, softening the major seventh into a sixth.',
        ],
      ],
    },
    {
      title: 'Spread the ending',
      guide:
        'Move the bass again, add a lower right-hand harmony at long melody targets, and answer the final sustained note with a four-step inner line.',
      changes: ['E♭6', 'Dm7 G7', 'Cm7 F9', 'Fm7 B♭7', 'Fm9', 'B♭7sus B♭7', 'E♭maj7 E♭6', 'E♭ E♭6'],
      left: [
        'Eb2+Bb2',
        'D3+A3 G2+F3',
        'C3+G3 F2+Eb3',
        'F2+Eb3 Bb2+Ab3',
        'F2+Eb3',
        'Bb2+Ab3 Bb2+D3',
        'Eb3+D4 Eb3+C4',
        'Eb3+Bb3 Eb3+C4',
      ],
      right: {
        2: 'F5:0.5 F5:1 Eb5:0.5 B4+D5:2',
        3: 'Eb5:0.5 Eb5:1 D5:0.5 A4+C5:2',
        4: 'D5:0.5 D5:1 C5:0.5 D4+Bb4:2',
        6: 'Eb4+Eb5:2 Eb4:0.5 F4:1.5',
      },
      tips: [
        [
          2,
          4,
          'Add the lower right-hand note only on the half-note arrival. Practice B under D, A under C and D under B♭ as soft landings.',
        ],
        [
          7,
          8,
          'Keep the melody finger down. Sing D–C–B♭–C in the left thumb and release the pedal between steps.',
        ],
      ],
    },
  ],
  explanation: [
    'Mark the longest note in each phrase. Those notes can carry richer harmony because the hand has time to settle. Leave the quick approach light and single.',
    'If you accompany a vocalist, let the singer own the high line. Try the left staff alone, then add just the lower right-hand harmony on the long notes. Listen for the place where the singer needs to breathe.',
  ],
  steps: [
    'Sing the top three arrivals against the quiet shells.',
    'Compare bars 4–7 with and without the B♭ pedal. Identify the beat where the bass finally releases.',
    'Invent a second inner line under the last G. Match its volume to a quiet sung answer.',
  ],
  check:
    'Accompany the phrase with three clear arrivals and sustain the final melody while the inner line moves independently.',
  questions: [
    question(
      2,
      6,
      7,
      'Which motion releases the suspension above B♭?',
      ['E♭ falls to D', 'D rises to E♭', 'F falls to E', 'B♭ rises to B'],
      'The fourth above B♭ resolves to its third before the tonic arrives.',
    ),
    question(
      3,
      7,
      8,
      'Which line moves below the sustained melody?',
      ['D–C–B♭–C', 'G–F–E♭–D', 'B♭–C–D–E♭', 'E♭–D–D♭–C'],
      'The left thumb carries a small answer while the right hand sustains G.',
    ),
  ],
  comparisons: [
    compare(
      'pedal',
      1,
      2,
      4,
      6,
      'What makes B feel suspended for longer?',
      ['A repeated B♭ bass', 'A higher melody octave', 'Faster sixteenths', 'A walking bass'],
      'The B♭ pedal delays the sense of arrival even as the upper notes move.',
    ),
    compare(
      'answer',
      1,
      3,
      7,
      8,
      'What enters beneath the last melody note in B?',
      ['A moving middle line', 'A second melody above it', 'A triplet bass figure', 'An empty bar'],
      'Listen between the held G and the low E♭ for four half-note changes.',
    ),
  ],
});

export const tea = arrangement({
  id: 'tea-for-two',
  tune: 'Tea for Two',
  credit: 'Vincent Youmans and Irving Caesar · 1924',
  key: 'Ab',
  bpm: 104,
  level: 'advanced',
  technique: 'Close harmony and drop 2',
  source: 'print-tea',
  print:
    'Printed pp. 3–4, opening eight bars of the refrain. The short final rest follows the release of C.',
  reading: {
    drop: 'Chapter 1, move the second voice from the top down an octave.',
    'levine-piano': 'Chapter 19 on block chords.',
  },
  summary:
    'Harmonize a repeated dotted figure in four parts. Hear the same notes in close position and drop 2, then thin the texture as the phrase settles.',
  melody: [
    'Ab4:1.5 F4:0.5 G4:1.5 F4:0.5',
    'Ab4:1.5 F4:0.5 G4:1.5 Eb4:0.5',
    'G4:1.5 Eb4:0.5 F4:1.5 Eb4:0.5',
    'G4:1.5 Eb4:0.5 F4:1.5 Eb4:0.5',
    'Ab4:1.5 F4:0.5 G4:1.5 F4:0.5',
    'Ab4:1.5 F4:0.5 G4:1.5 Eb4:0.5',
    'C5',
    '~C5:1 -:3',
  ],
  changes: ['B♭m7 E♭7', 'B♭m7 E♭7', 'A♭maj7', 'A♭6', 'B♭m7 E♭7', 'B♭m7 E♭7', 'A♭maj7', 'A♭6'],
  lead: 'Tap two large pulses. Each long note lasts three eighths and each short answer takes the last eighth. Keep that proportion through all four settings.',
  tips: [
    [
      1,
      2,
      'Find the one changed note at the end of the repeated figure. It drops to E♭ the second time.',
    ],
    [
      7,
      8,
      'Carry the high C into bar 8 for one quarter. Listen to how a quiet chord can ring in the remaining space.',
    ],
  ],
  versions: [
    {
      title: 'Light shells',
      guide:
        'Settle the harmony on beats 1 and 3. Keep the offbeat melody notes single so the rhythm stays buoyant.',
      left: [
        'Bb2+Ab3 Eb3+G3',
        'Bb2+Ab3 Eb3+G3',
        'Ab2+G3',
        'Ab2+F3',
        'Bb2+Ab3 Eb3+G3',
        'Bb2+Ab3 Eb3+G3',
        'Ab2+G3',
        'Ab2+F3:1 -:3',
      ],
      tips: [
        [
          1,
          3,
          'Follow the left thumb from A♭ to G. G is the third of E♭7, then the major seventh of the tonic.',
        ],
        [
          3,
          4,
          'Lower the left thumb from G to F while retaining A♭. Hear the difference between the major seventh and sixth.',
        ],
      ],
    },
    {
      title: 'Four-way close',
      guide:
        'Stack four neighboring chord tones below and including each melody note in the first bar. Divide the compact stack between the hands and lighten the three supporting voices.',
      left: [
        'Bb3+Db4:1.5 Ab3+Bb3:0.5 Bb3+Db4:1.5 G3+Bb3:0.5',
        'Bb3+Db4:1.5 Ab3+Bb3:0.5 Bb3+Db4:1.5 G3+Bb3:0.5',
        'Ab3+C4:1.5 Ab3+C4:2.5',
        'Ab3+C4',
        'Bb3+Db4 Eb3+Db4',
        'Bb3+Db4 Eb3+Db4',
        'Ab3+C4',
        'Ab3+C4:1 -:3',
      ],
      right: {
        1: 'F4+Ab4:1.5 Db4+F4:0.5 Eb4+G4:1.5 Db4+F4:0.5',
        2: 'F4+Ab4:1.5 Db4+F4:0.5 Eb4+G4:1.5 Db4+Eb4:0.5',
        3: 'Eb4+G4:1.5 Eb4:0.5 F4:1.5 Eb4:0.5',
        7: 'Eb4+G4+C5',
        8: '~Eb4+G4+C5:1 -:3',
      },
      tips: [
        [
          1,
          1,
          'Freeze the first chord. From the top down you have A♭, F, D♭ and B♭. Sing F, the voice you will move in the next version.',
        ],
        [
          2,
          3,
          'On the last short attack of bar 2 the top is E♭. Let the thicker first beat of bar 3 taper into single notes.',
        ],
      ],
    },
    {
      title: 'Drop 2',
      guide:
        'Lower the second-highest note of each opening stack by one octave. Keep the melody, rhythm and other two voices fixed. Redistribute the result between your hands.',
      left: [
        'F3+Bb3:1.5 Db3+Ab3:0.5 Eb3+Bb3:1.5 Db3+G3:0.5',
        'F3+Bb3:1.5 Db3+Ab3:0.5 Eb3+Bb3:1.5 Db3+G3:0.5',
        'Eb3+Ab3:1.5 Ab3+C4:2.5',
        'Ab3+C4',
        'F3+Bb3 Eb3+Db4',
        'F3+Bb3 Eb3+Db4',
        'G3+Ab3',
        'F3+Ab3:1 -:3',
      ],
      right: {
        1: 'Db4+Ab4:1.5 Bb3+F4:0.5 Db4+G4:1.5 Bb3+F4:0.5',
        2: 'Db4+Ab4:1.5 Bb3+F4:0.5 Db4+G4:1.5 Bb3+Eb4:0.5',
        3: 'C4+G4:1.5 Eb4:0.5 F4:1.5 Eb4:0.5',
        7: 'C4+Eb4+C5',
        8: '~C4+Eb4+C5:1 -:3',
      },
      tips: [
        [
          1,
          1,
          'Compare against Four-way close. F4 moves to F3 on the first hit. On the next hit D♭4 moves to D♭3. Play those two bass notes alone before rebuilding the stacks.',
        ],
        [
          5,
          6,
          'Keep just two supporting notes here. The thinner repeat gives your fingers a rest and makes the final chord sound larger.',
        ],
      ],
    },
  ],
  explanation: [
    'Start at the top of each chord and count down two voices, including the melody as voice one. Move voice two down exactly twelve semitones. Check that the three unshifted voices are still on the same keys. Practice this one attack at a time with no pedal.',
    'A full block treatment draws attention quickly. Try it for only the first two bars of a final chorus. With bass and drums, you can keep the new bottom line light and let the bass player define the roots.',
  ],
  steps: [
    'Loop bar 1 at half speed. Play the close chords and sing the second voice.',
    'Play only the four newly lowered notes. Add the two hands one at a time.',
    'Alternate two bars of drop 2 and two of single melody. Keep the same dotted pulse through the texture change.',
  ],
  check:
    'Convert all four attacks of bar 1 from close position to drop 2 without changing the melody, then play a lighter answer.',
  questions: [
    question(
      2,
      1,
      1,
      'Which opening pitch must move for a drop-2 conversion?',
      ['F4', 'A♭4', 'D♭4', 'B♭3'],
      'F is second from the top in B♭–D♭–F–A♭.',
    ),
    question(
      3,
      1,
      1,
      'Which bass note comes from the second close-position chord?',
      ['D♭3', 'F3', 'B♭2', 'A♭3'],
      'D♭4 sat immediately below F4. Lower it an octave for the new bass.',
    ),
  ],
  comparisons: [
    compare(
      'blocks',
      1,
      2,
      1,
      2,
      'What makes the opening rhythm more emphatic in B?',
      [
        'The whole chord follows each melody attack',
        'The melody doubles in speed',
        'The bass holds one note throughout',
        'A new pickup precedes beat 1',
      ],
      'Four-part attacks now articulate the short offbeats too.',
    ),
    compare(
      'drop',
      2,
      3,
      1,
      1,
      'What changes when the compact chords open out in B?',
      [
        'An inner voice moves down an octave',
        'The melody moves up an octave',
        'Every pitch falls a fourth',
        'A note disappears from every chord',
      ],
      'Only the second voice from the top moves. The opening F becomes the lowest note.',
    ),
  ],
});
