import { arrangement, question, compare } from './arrangement-score.js';

export const avalon = arrangement({
  id: 'avalon',
  tune: 'Avalon',
  credit: 'Al Jolson and Vincent Rose · 1920',
  key: 'G',
  bpm: 112,
  level: 'beginner',
  technique: 'Guide tones and a walking bass',
  bandLesson: 'set-avalon',
  source: 'set-source-avalon',
  print:
    'Printed p. 4, first eight full bars of the chorus. Supply the two-beat D pickup when joining the complete Bandstand chart.',
  reading: {
    'levine-piano': 'Chapters 3 and 7, three-note shapes and left-hand voicings.',
    santisi: 'The walking bass and melody harmonization studies.',
  },
  summary:
    'Start with a two-note left hand. Turn a long melody note into room for a moving bass, then take the phrase to the band.',
  melody: ['A4 B4', 'C5 D5', 'C5:1 B4:1 A4:2', 'A4:1 -:1 D4:2', 'G4', '~G4 A4', 'B4', '~B4:1 -:1 D4:2'],
  changes: ['D7', 'Am7', 'D7', 'D7', 'G6', 'G6 C', 'G', 'G D7'],
  lead: 'Play the top line once and count four steady quarters per bar. Sing the long G across the barline. The chord symbols give one practical reading of the phrase.',
  tips: [
    [
      1,
      2,
      'Hear the four rising half notes as one breath. The bass can move independently beneath that even climb.',
    ],
    [5, 6, 'Count six beats on G. You have time for three two-beat bass notes before A enters.'],
  ],
  versions: [
    {
      title: 'Two-note shells',
      guide:
        'Put the root under a seventh or sixth. Keep the top louder and release the left wrist after each slow attack.',
      left: ['D3+C4', 'A2+G3', 'D3+C4', 'D3+F#3', 'G2+E3', 'G2+E3 C3+E3', 'G2+B2', 'G2+D3 D3+C4'],
      tips: [
        [
          3,
          5,
          'Isolate the left hand. C identifies the dominant seventh in bar 3. F♯ takes over in bar 4 and leads your ear up to the arriving G.',
        ],
        [
          5,
          6,
          'Leave the E finger down mentally as G bass moves to C. E changes job from the sixth of G to the third of C.',
        ],
      ],
    },
    {
      title: 'Rootless colors',
      guide:
        'Imagine a bassist playing the roots. Put the third and seventh near middle C and add one color only where the melody leaves room.',
      changes: ['D9', 'Am9', 'D13', 'D7', 'Gmaj9', 'Gmaj9 Cmaj7', 'G6', 'G6 D7'],
      left: [
        'F#3+C4+E4',
        'G3+B3+C4',
        'F#3+B3+C4',
        'F#3+C4',
        'F#3+A3+B3',
        'F#3+A3+B3 E3+G3+B3',
        'E3+G3+B3',
        'E3+G3+B3 F#3+C4',
      ],
      tips: [
        [
          2,
          3,
          'Hold the B and C fingers close together. Lower G to F♯. That single moving voice changes the minor sound into a dominant with a thirteenth.',
        ],
        [
          4,
          5,
          'Hear C resolve down to B as D7 gives way to G. Keep F♯ as the major seventh and fit A into the gap for a ninth.',
        ],
      ],
    },
    {
      title: 'Walk in four',
      guide:
        'For solo piano, trade the held shapes for four quiet bass notes per bar. Add a right-hand guide tone on selected melody attacks to keep the harmony clear.',
      left: [
        'D3 F#3 A3 Ab3',
        'A3 G3 E3 Eb3',
        'D3 F#3 A3 C4',
        'D3 A2 C3 F#2',
        'G2 B2 D3 E3',
        'G2 B2 C3 C#3',
        'D3 G2 A2 A#2',
        'B2 C3 D3 F#2',
      ],
      right: {
        1: 'C4+A4 B4',
        2: 'E4+C5 D5',
        3: 'F#4+C5:1 B4:1 A4:2',
        5: 'B3+G4',
        6: '~B3+G4 E4+A4',
        7: 'D4+B4',
        8: '~D4+B4:1 -:1 D4:2',
      },
      tips: [
        [
          1,
          3,
          'The last bass note of bar 2 is E♭. Land a half step lower on D exactly with the high C. Play the bass legato with little pedal.',
        ],
        [
          5,
          7,
          'Let the right hand hold its two notes while the bass walks. The C♯ in bar 6 points up to D under the next G harmony.',
        ],
      ],
    },
  ],
  explanation: [
    'Build the solo version from the outside in. Sing the printed melody and play only the first bass note of each bar. Fill beat 3 with a chord tone. Choose beat 4 by looking ahead to the next bass target. Add beat 2 last.',
    'In a trio, ask the bassist to walk while you use the middle-register shapes. With a singer, omit the upper melody and place a single quiet answer in the rest in bar 4.',
  ],
  steps: [
    'Loop bars 1–4 and play the melody against left-hand playback. Count the rest in bar 4 aloud.',
    'Alternate shells and rootless shapes. Sing the implied root before each change, especially the move back to G.',
    'Record one pass with two bass notes per bar and a second in four. Keep the long G at the same volume in both.',
  ],
  check:
    'Play the eight bars from the lead sheet with a continuous bass, then remove the roots for a bass player. Keep the six-beat G intact.',
  questions: [
    question(
      1,
      5,
      6,
      'Which inner pitch connects the two bass roots in bar 6?',
      ['E stays in place', 'D rises to E', 'B falls to A', 'F♯ rises to G'],
      'E is the sixth above G and the third above C. Keep the motion in the thumb small.',
    ),
    question(
      3,
      2,
      3,
      'Which bass approach sets up the first beat of bar 3?',
      ['E♭ down to D', 'C up to D', 'A down to D', 'F♯ down to E'],
      'The last quarter of bar 2 approaches the coming root from a semitone above.',
    ),
  ],
  comparisons: [
    compare(
      'roots',
      1,
      2,
      1,
      2,
      'How does the support under the rising melody change in B?',
      [
        'Higher, closer voicings replace the low root pairs',
        'A walking bass enters',
        'The melody drops an octave',
        'The left hand drops out completely',
      ],
      'B omits the low D and A. Listen for the compact group around middle C.',
    ),
    compare(
      'walk',
      1,
      3,
      5,
      6,
      'What creates forward motion under the long upper note in B?',
      ['Four bass attacks per bar', 'Repeated high melody notes', 'A faster tempo', 'A drum pickup'],
      'The upper G sustains while the lower line walks in quarters.',
    ),
  ],
});

export const blue = arrangement({
  id: 'blue-skies',
  tune: 'Blue Skies',
  credit: 'Irving Berlin · 1927 edition',
  key: 'Em',
  bpm: 84,
  level: 'intermediate',
  technique: 'A minor line cliché',
  source: 'print-blue',
  print:
    'Printed p. 4, first eight chorus bars. Follow the long ties in the vocal part. The chord symbols here are a practice reduction.',
  reading: {
    berkman: 'Chapter 13 on slash chords and chapter 19 on pedals.',
    'levine-piano': 'Chapter 16 on voicing movement.',
  },
  summary:
    'Hear one descending chromatic line in three places. Play it against a fixed root, move it into the bass, then leave room for the major-key arrival.',
  melody: [
    'E4 B4',
    '~B4:2 A4:0.5 G4:0.5 A4:1',
    'B4',
    '~B4:2 A4:0.5 G4:0.5 A4:1',
    'B4 D4',
    '~D4:2 D4:0.5 E4:1 G4:0.5',
    '~G4',
    '~G4',
  ],
  changes: ['Em', 'Em', 'Em', 'Em', 'G', 'D7', 'G', 'G'],
  lead: 'The first four bars alternate a long B with a short answer. Play the melody without filling the holds. Listen for the last G arriving an eighth early.',
  tips: [
    [
      1,
      4,
      'Tap the B rhythm with one finger. Its second entrance gives you another chance to harmonize exactly the same answer.',
    ],
    [6, 8, 'Count the last eighth of bar 6 as the arrival. Carry G through the next two bars.'],
  ],
  versions: [
    {
      title: 'Plain harmony',
      guide:
        'Establish the minor third over E. Give the change to G major a clear bass attack and keep the last chord quiet.',
      left: ['E3+G3', 'E3+G3', 'E3+G3', 'E3+G3', 'G2+B2', 'D3+C4', 'G2+B2', 'G2+B2'],
      tips: [
        [
          1,
          4,
          'The repeated E and G make a reference sound. Sing a descending line over those notes before adding it to your left hand.',
        ],
        [
          5,
          7,
          'Hear the same B as the fifth of E minor and then the third of G major. Listen for the change in the bass that explains it.',
        ],
      ],
    },
    {
      title: 'Inner descent',
      guide:
        'Hold E as the bass anchor. When the melody rises, add the octave and play E, D♯, D and C♯ above it, one note per bar. The right hand supplies G when it passes through the phrase.',
      changes: ['Em', 'Em(maj7)', 'Em7', 'Em6', 'G6', 'D7', 'G6', 'Gmaj7'],
      left: [
        'E3+G3 E3+G3+E4',
        'E3+G3+D#4',
        'E3+G3+D4',
        'E3+G3+C#4',
        'G2+E3',
        'D3+C4',
        'G2+E3',
        'G2+F#3',
      ],
      tips: [
        [
          1,
          4,
          'Listen to the top of the bass staff. Move one semitone at a time and let the bottom E stay soft. If the octave is wide, omit the bottom note on the second attack.',
        ],
        [
          7,
          8,
          'The bass stays G. E rises to F♯ beneath the held melody, changing a sixth into a major seventh. Lift the pedal just as the inner voice moves.',
        ],
      ],
    },
    {
      title: 'Descending bass',
      guide:
        'Make the moving line the lowest sound. Add a short turnaround under the last held G so the opening can come back.',
      changes: ['Em', 'Em(maj7)/D♯', 'Em7/D', 'Em6/C♯', 'G/B', 'D7/A', 'G6', 'Am7 B7(♭13)'],
      left: ['E3+G3', 'D#3+G3', 'D3+G3', 'C#3+G3', 'B2+G3', 'A2+F#3', 'G2+E3', 'A2+C3+G3 B2+D#3+A3'],
      right: { 3: 'E4+B4', 4: '~E4+B4:2 A4:0.5 G4:0.5 A4:1', 6: '~D4:2 D4:0.5 E4:1 G4:0.5' },
      tips: [
        [
          1,
          5,
          'The bottom notes now descend E–D♯–D–C♯–B. Sing just that contour. Keep G above it light enough to hear each small step.',
        ],
        [
          7,
          8,
          'Hold the melody G across the turnaround. It is the seventh of Am7, then the flat thirteenth of B7. Resolve the bass to E when you repeat.',
        ],
      ],
    },
  ],
  explanation: [
    'Choose the destination of the moving voice before choosing symbols. Over a minor triad, lowering the upper root by three semitones gives a major seventh, a minor seventh and a major sixth. Try each sonority against the sustained fifth.',
    'Move the line down an octave when you want the audience to follow the bass. In an ensemble, agree on the slash bass notes first. For a final ending, keep G6 under the last two bars and let the upper G decay.',
  ],
  steps: [
    'Play the first four bars of plain harmony and sing the chromatic descent.',
    'Switch between the inner and bass versions with the same tempo. Record which placement you hear more clearly.',
    'Use the turnaround on the first pass and the settled G6 ending on the second.',
  ],
  check:
    'Play both placements of the chromatic line from memory. Hold the final melody across a turnaround and finish the next pass on G6.',
  questions: [
    question(
      2,
      1,
      4,
      'Which upper voice changes over the repeated E bass?',
      ['E–D♯–D–C♯', 'E–F–F♯–G', 'G–F♯–E–D', 'B–A–G–F♯'],
      'The semitone descent colors the same minor chord four ways.',
    ),
    question(
      3,
      7,
      8,
      'What does the held top G become over the last B bass?',
      ['Flat thirteenth', 'Major third', 'Natural ninth', 'Perfect fifth'],
      'G is a minor sixth above B. In the dominant voicing it functions as the flat thirteenth.',
    ),
  ],
  comparisons: [
    compare(
      'line',
      1,
      2,
      2,
      4,
      'What changes under the sustained melody in B?',
      [
        'A chromatic inner line descends over E',
        'The bass walks in quarters',
        'The melody becomes staccato',
        'A second melody enters above B',
      ],
      'The inner notes descend D♯, D, C♯ while E anchors the bass.',
    ),
    compare(
      'ending',
      1,
      3,
      7,
      8,
      'How does B prepare another chorus?',
      [
        'Two new bass roots enter in the last bar',
        'It holds a single final chord',
        'It repeats the melody in octaves',
        'It inserts a bar of silence',
      ],
      'A and B in the bass lead back toward E minor while the high G stays put.',
    ),
  ],
});
