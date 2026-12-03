import { arrangement, question, compare } from './arrangement-score.js';

export const rhythm = arrangement({
  id: 'i-got-rhythm',
  tune: 'I Got Rhythm',
  credit: 'George and Ira Gershwin · 1930',
  key: 'Bb',
  bpm: 116,
  level: 'advanced',
  technique: 'Rhythm changes and substitute dominants',
  source: 'print-rhythm',
  print:
    'Printed p. 4, first eight bars of the refrain. The lead sheet uses a common practice turnaround. Compare it with the guitar symbols in the print.',
  reading: {
    berkman: 'Chapter 7 on tritone substitutions.',
    'levine-piano': 'Chapters 6–8 on substitutions and left-hand voicings.',
  },
  summary:
    'Fit two changes per bar under the syncopated refrain. Keep the melody steady as a diatonic turnaround turns into a chromatic sequence.',
  melody: [
    '-:1 F4:1.5 G4:1.5',
    'Bb4:1.5 C5:2.5',
    '-:1 C5:1.5 Bb4:1.5',
    'G4:1.5 F4:2.5',
    '-:1 F4:1.5 G4:1.5',
    'Bb4:1.5 C5:1 F5:1 Eb5:0.5',
    'D5:1 D5:1 C5:0.5 D5:0.5 C5:1',
    'Bb4:3 -:1',
  ],
  changes: ['B♭6 Gm7', 'Cm7 F7', 'Dm7 G7', 'Cm7 F7', 'B♭6 B♭7', 'E♭6 E♭m6', 'B♭/F F7', 'B♭6'],
  lead: 'Count the rest on beat 1. The first F starts on 2 and the G lands on the and of 3. Keep singing through the half-bar chord changes.',
  tips: [
    [
      1,
      2,
      'Clap only the melody attacks. Then tap beats 1 and 3 underneath them. The two patterns rarely coincide.',
    ],
    [
      6,
      7,
      'Follow the high F to E♭ to D. Keep this contour clear as the underlying E♭ harmony turns minor.',
    ],
  ],
  versions: [
    {
      title: 'Half-bar shells',
      guide:
        'Place a two-note shape on 1 and 3. Let the right hand enter late while the left hand makes the form obvious.',
      left: [
        'Bb2+D3 G2+F3',
        'C3+Bb3 F2+Eb3',
        'D3+C4 G2+F3',
        'C3+Bb3 F2+Eb3',
        'Bb2+D3 Bb2+Ab3',
        'Eb3+G3 Eb3+Gb3',
        'F2+D3 F2+Eb3',
        'Bb2+G3',
      ],
      tips: [
        [
          1,
          2,
          'Shorten each pair to a quarter while learning. Restore the written lengths once the right hand can enter between changes.',
        ],
        [
          5,
          7,
          'The shift from G to G♭ makes E♭ minor audible. Hold the lower E♭ steady as the top finger moves.',
        ],
      ],
    },
    {
      title: 'Guide-tone comping',
      guide:
        'Give the bassist the roots. Repeat a compact left-hand shape after a rest and leave the initial melody pickup exposed.',
      changes: ['B♭6 G7', 'Cm9 F13', 'Dm7 G7', 'Cm9 F13', 'B♭6 B♭9', 'E♭maj7 E♭m6', 'B♭/F F9', 'B♭6'],
      left: [
        'D3+G3:1 -:1 F3+B3:1 -:1',
        'Eb3+Bb3+D4 A3+D4+Eb4',
        'F3+C4:1 -:1 F3+B3:1 -:1',
        'Eb3+Bb3+D4 A3+D4+Eb4',
        'D3+G3 D3+Ab3+C4',
        'G3+Bb3+D4 Gb3+Bb3+C4',
        'D3+Bb3 Eb3+A3+C4',
        'D3+G3+Bb3',
      ],
      tips: [
        [
          1,
          2,
          'B natural makes G a dominant. Sing B up to C while the printed left hand places the minor third E♭ in the next chord.',
        ],
        [
          3,
          4,
          'Listen for the tight D–E♭ pair inside F13. The melody F is already present, so use the left hand for the third, thirteenth and seventh.',
        ],
      ],
    },
    {
      title: 'Chromatic turnaround',
      guide:
        'Replace G7 with D♭7 and F7 with B7 in the opening. The new bass moves by semitone into its next target. Return to familiar harmony for the second half.',
      changes: [
        'B♭6 D♭7(♯11)',
        'Cm7 B7',
        'B♭6 D♭7',
        'Cm7 B7(♯11)',
        'B♭6 B♭7',
        'E♭6 E♭m6',
        'B♭/F F7',
        'B♭6',
      ],
      left: [
        'Bb2+D3 Db3+Cb4',
        'C3+Bb3 B2+D#3+A3',
        'Bb2+D3 Db3+F3+Cb4',
        'C3+Bb3 B2+D#3+A3',
        'Bb2+G3 Bb2+Ab3',
        'Eb3+G3 Eb3+Gb3',
        'F2+D3 F2+Eb3',
        'Bb2+G3',
      ],
      right: {
        1: '-:1 F4:1.5 F4+G4:1.5',
        5: '-:1 F4:1.5 D4+G4:1.5',
        7: 'F4+D5:1 F4+D5:1 C5:0.5 D5:0.5 A4+C5:1',
        8: 'D4+Bb4:3 -:1',
      },
      tips: [
        [
          1,
          2,
          'G above D♭7 is the sharp eleventh. Keep F beneath G to hear the major third. Resolve D♭ bass to C and C♭ to B♭.',
        ],
        [
          4,
          5,
          'The written F above B7 sounds like E♯, the sharp eleventh. Play the B–B♭ bass resolution alone, then add the held F without striking it again on beat 3.',
        ],
      ],
    },
  ],
  explanation: [
    'A practical first chorus needs a reliable half-bar pulse. Practice the shells under the melody until the first rest feels as strong as a sounded beat. Then use the rootless part with a bassist.',
    'A substitute dominant keeps the original tritone with the guide tones exchanging jobs. G7 has B and F. D♭7 has F and C♭, the same piano keys. Check the sustained melody against the substitute before using it on a gig. Agree on the bass route with the band.',
  ],
  steps: [
    'Count the two half-bar changes while singing the refrain.',
    'Alternate the shell and rootless versions for bars 1–4. Play the melody against the left hand alone.',
    'Record a plain A section, then a substituted A. Rejoin the same harmony at bar 5.',
  ],
  check:
    'Keep the opening syncopation intact through both turnarounds and explain why the high G works against D♭7.',
  questions: [
    question(
      3,
      1,
      2,
      'What color does the upper G supply above D♭7?',
      ['Sharp eleventh', 'Flat ninth', 'Major seventh', 'Natural fifth'],
      'D♭ to G is an augmented fourth. The sustained F below it supplies the third.',
    ),
    question(
      1,
      6,
      7,
      'What makes the second half of bar 6 sound minor?',
      [
        'G moves to G♭ over E♭',
        'The bass rises to E',
        'The melody falls to C♭',
        'A new B natural appears',
      ],
      'Lowering the third changes the quality while the root stays fixed.',
    ),
  ],
  comparisons: [
    compare(
      'space',
      1,
      2,
      3,
      4,
      'Which change opens space in the first bar of B?',
      [
        'Two short lower chords with rests',
        'A bass note on every eighth',
        'A sustained low octave',
        'A silent right hand',
      ],
      'The two short left-hand attacks leave room for the displaced melody.',
    ),
    compare(
      'sub',
      1,
      3,
      4,
      5,
      'Which bass route leads into the return in B?',
      ['C–B–B♭', 'C–F–B♭', 'D–G–C', 'B♭ held throughout'],
      'B7 substitutes for F7 and slides down to the tonic.',
    ),
  ],
});

export const georgia = arrangement({
  id: 'sweet-georgia-brown',
  tune: 'Sweet Georgia Brown',
  credit: 'Ben Bernie, Maceo Pinkard and Kenneth Casey · 1925',
  key: 'G',
  bpm: 118,
  level: 'intermediate',
  technique: 'Dominant color and stride',
  source: 'print-georgia',
  print: 'Printed p. 4, first two systems of the chorus. The first eight bars sit on E7 and A7.',
  reading: {
    'levine-piano': 'Chapter 17 on stride and related bass styles.',
    santisi: 'Open voicings and the relationship between bass and chord attacks.',
  },
  summary:
    'Keep four bars of one dominant interesting. Alternate bass and chords, then use a short chromatic approach to announce the next dominant.',
  melody: [
    'E4:0.5 F#4:1 G#4:2 E4:0.5',
    'B4:0.5 G#4:1 C#5:2 B4:0.5',
    'E5:2 B4:0.5 G#4:1 E4:0.5',
    '~E4:3 -:1',
    'E4:0.5 F#4:1 G4:2 E4:0.5',
    'B4:0.5 G4:1 C#5:2 A4:0.5',
    'E5:2 C#5:0.5 B4:1 A4:0.5',
    '~A4:3 -:1',
  ],
  changes: ['E7', 'E7', 'E7', 'E7', 'A7', 'A7', 'A7', 'A7'],
  lead: 'Sing the first four bars, then sing the answer. G♯ becomes G natural. That small melodic difference tells you when the harmony moves.',
  tips: [
    [1, 2, 'Count the held notes across beat 3. Resist accenting the middle of each hold.'],
    [4, 5, 'Use the final rest of bar 4 to hear the next bass root internally.'],
  ],
  versions: [
    {
      title: 'Root and seventh',
      guide:
        'Alternate a root pair with the guide tones. Let the melody supply ninths and thirteenths as it passes.',
      left: ['E3+D4', 'G#3+D4', 'E3+D4', 'G#3+D4:3 -:1', 'A2+G3', 'G3+C#4', 'A2+G3', 'G3+C#4:3 -:1'],
      tips: [
        [
          1,
          2,
          'C♯ held over E7 is the thirteenth. Hear that color in the tune before adding any more notes.',
        ],
        [
          4,
          6,
          'Resolve G♯ down to G and D down to C♯. Both fingers can move by a single semitone between the two guide pairs.',
        ],
      ],
    },
    {
      title: 'Ninths in the middle',
      guide:
        'Move the chord into the middle register. Keep the root out when bass is covered and let the two compact three-note shapes answer each other.',
      changes: ['E9', 'E13', 'E9', 'E9', 'A9', 'A9', 'A9', 'A9'],
      left: [
        'D3+F#3+G#3',
        'G#3+C#4+D4',
        'D3+F#3+G#3',
        'D3+F#3+G#3:3 -:1',
        'C#3+G3+B3',
        'G3+B3+C#4',
        'C#3+G3+B3',
        'G3+B3+C#4:3 -:1',
      ],
      tips: [
        [
          1,
          2,
          'Play F♯ and G♯ together quietly. The second adds bite. Shift the cluster up to C♯ and D as the melody reaches its thirteenth.',
        ],
        [
          5,
          6,
          'B supplies the ninth of A. Add F♯ above the left hand on a repeat to test a thirteenth against the melody.',
        ],
      ],
    },
    {
      title: 'Stride and approach',
      guide:
        'Play a low single note on 1 and 3, a light chord on 2 and 4. In the last bar of each four-bar group, walk into the next root.',
      left: [
        'E2 G#3+D4 B2 G#3+D4',
        'E2 G#3+D4 B2 F#3+G#3+D4',
        'E2 G#3+D4 B2 G#3+D4',
        'E2 G#3+D4 B2 Bb2',
        'A2 G3+C#4 E2 G3+C#4',
        'A2 G3+C#4 E2 G3+B3+C#4',
        'A2 G3+C#4 E2 G3+C#4',
        'A2 G3+C#4 E3 Eb3',
      ],
      tips: [
        [
          1,
          2,
          'Practice the jumps silently. Look at the bass target while your hand is still on the upper chord. Let the arm carry the hand sideways.',
        ],
        [
          4,
          5,
          'B and B♭ walk down to A. At the end of bar 8, E and E♭ suggest D, the root of the next phrase in the print. For a loop, return to E instead.',
        ],
      ],
    },
  ],
  explanation: [
    'A four-bar dominant gives you time to vary register and rhythm while preserving the function. Start with two notes, add a ninth, and save the larger stride gesture for the repeat.',
    'For a small hand, play the chord immediately above its bass note for a few passes. Move the bass down an octave only when the offbeats feel light. Change pedal on every bass attack or practice dry.',
  ],
  steps: [
    'Sing the two guide-tone pairs and play their semitone resolutions.',
    'Loop bar 1 slowly and play only the left-hand jumps. Add the tune without speeding up on 4.',
    'Make a new two-note approach to A in bar 4. Compare it with the printed descending one.',
  ],
  check:
    'Play eight bars in time, keep the melody above the stride chords, and signal the change to A with a deliberate approach.',
  questions: [
    question(
      1,
      1,
      2,
      'What extension does the long C♯ add over E7?',
      ['Thirteenth', 'Flat ninth', 'Sharp eleventh', 'Minor seventh'],
      'C♯ is the major sixth above E, heard as a thirteenth in this dominant setting.',
    ),
    question(
      3,
      4,
      5,
      'Which bass notes lead into the first A?',
      ['B and B♭', 'D and D♭', 'G and G♯', 'E and E♭'],
      'Two descending semitones land squarely on A.',
    ),
  ],
  comparisons: [
    compare(
      'inside',
      1,
      2,
      1,
      2,
      'Which sound is added under the tune in B?',
      [
        'A close pair inside a three-note chord',
        'An octave above the tune',
        'A low note on every beat',
        'A drum backbeat',
      ],
      'Listen for F♯ rubbing against G♯ and then C♯ against D.',
    ),
    compare(
      'stride',
      2,
      3,
      3,
      5,
      'What makes B sound like stride?',
      [
        'Low singles alternate with higher chords',
        'Both hands double the melody',
        'All notes land on beat 1',
        'The pulse changes to three',
      ],
      'The register jumps on consecutive beats, then the bass walks into A.',
    ),
  ],
});
