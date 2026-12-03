import { arrangement, question, compare } from './arrangement-score.js';

export const bill = arrangement({
  id: 'bill-bailey',
  tune: 'Bill Bailey, Won’t You Please Come Home?',
  credit: 'Hughie Cannon · 1902',
  key: 'G',
  bpm: 96,
  level: 'beginner',
  technique: 'Two-beat bass and offbeat comping',
  bandLesson: 'set-bill-bailey',
  source: 'set-source-bill-bailey',
  print:
    'Refrain, opening eight studio bars. As in the full Bandstand arrangement, two printed 2/4 measures make one 4/4 bar.',
  reading: {
    'levine-piano': 'Chapters 17 and 21, stride and comping.',
    'omt-swing': 'Compare pulse placement with the written syncopations.',
  },
  summary:
    'Make a simple tonic and dominant swing with placement and space. Start in two, move the second chord off the beat, then walk into a compact turnaround.',
  melody: [
    'D4:0.5 E4:1 G4:0.5 B4:0.75 A#4:0.25 B4:0.5 D5:0.5',
    'D4:0.5 E4:1 G4:0.5 B4:2',
    'D4:0.5 E4:1 G4:0.5 B4:1 D5:1',
    'D5:0.5 F#4:2.5 -:1',
    'D4:0.5 F#4:1 A4:0.5 C5:0.5 B4:0.5 C5:0.5 D5:0.5',
    'D4:0.5 F#4:1 A4:0.5 C5:1 -:1',
    'D4:0.5 F#4:1 A4:0.5 C5:1 E5:1',
    'E5:0.5 B4:2.5 -:1',
  ],
  changes: ['G6', 'G6', 'G6', 'D7', 'D7', 'D7', 'D7', 'G6'],
  lead: 'Tap only beats 1 and 3. The first three bars begin with the same gesture. Find the first different ending in each one.',
  tips: [
    [
      1,
      2,
      'Keep A♯ brief as it returns to B. Practice the dotted eighth and sixteenth slowly before adding bass.',
    ],
    [
      4,
      5,
      'Count the last silent beat of bar 4. That space gives the dominant answer a clean entrance.',
    ],
  ],
  versions: [
    {
      title: 'Bass in two',
      guide:
        'Alternate root and fifth on the two large pulses. Let the melody and the change of bass root tell the story.',
      left: ['G2 D3', 'G2 D3', 'G2 D3', 'D3 A2', 'D3 A2', 'D3 A2', 'D3 A2', 'G2:3 -:1'],
      tips: [
        [
          1,
          3,
          'Play the two half notes evenly. The quick A♯ belongs to the melody and can pass without its own bass note.',
        ],
        [7, 8, 'Aim A in the bass downward to G. Keep the final beat empty in both hands.'],
      ],
    },
    {
      title: 'Offbeat chords',
      guide:
        'With a bass player, use short middle-register pairs. Place one on beat 1 and the next on the and of 2. The rest after the offbeat is part of the groove.',
      left: [
        'B2+E3:1 -:0.5 B2+E3:0.5 -:2',
        'B2+E3:1 -:0.5 B2+E3:0.5 -:2',
        'B2+E3:1 -:0.5 B2+E3:0.5 -:2',
        'F#3+C4:1 -:3',
        'F#3+C4:1 -:0.5 F#3+C4:0.5 -:2',
        'F#3+C4:1 -:0.5 F#3+C4:0.5 -:2',
        'F#3+C4:1 -:0.5 F#3+C4:0.5 -:2',
        'B2+E3:2 -:2',
      ],
      tips: [
        [
          1,
          2,
          'Count “one, two-and, three, four.” Lift the second chord exactly on 3. Let the right hand continue into the gap.',
        ],
        [
          4,
          5,
          'Drop the second hit in bar 4. Hear how one missing chord makes the next downbeat feel stronger.',
        ],
      ],
    },
    {
      title: 'Solo turnaround',
      guide:
        'Bring the bass back. Alternate single roots and light answers, then split bar 7 between A minor and D7 for a ii–V into G.',
      changes: ['G6', 'G6', 'G6', 'D7', 'D9', 'D7', 'Am7 D9', 'G6'],
      left: [
        'G2 B2+E3 D3 B2+E3',
        'G2 B2+E3 D3 B2+E3',
        'G2 B2+E3 D3 C#3',
        'D3 F#3+C4 A2 -',
        'D3 F#3+C4 A2 F#3+C4',
        'D3 F#3+C4 A2 -',
        'A2 C3+G3 D3 F#3+C4',
        'G2:1 B2+E3:2 -:1',
      ],
      right: { 8: 'E5:0.5 D4+B4:2.5 -:1' },
      tips: [
        [
          3,
          4,
          'The final C♯ in the bass points up to D. Shorten the chord on beat 2 so the hand has time to travel.',
        ],
        [
          7,
          8,
          'Say ii, V, I as the bass plays A, D, G. The high E becomes a ninth over D and a sixth over G without moving to a different key.',
        ],
      ],
    },
  ],
  explanation: [
    'Choose a role before adding notes. Solo piano usually needs a bass reference. With a bassist already playing in two, short guide tones leave room for the low line and the drums.',
    'The score plays the written subdivisions evenly so you can locate each attack. Once the two hands agree, try leaning the offbeat a little later with a swing rhythm section. Keep the next downbeat fixed.',
  ],
  steps: [
    'Tap two half notes per bar and sing the complete phrase.',
    'Loop bar 1 and play the offbeat chords against right-hand playback. Lift on beat 3.',
    'Play the solo turnaround and carry its pulse into the complete Bandstand chart.',
  ],
  check:
    'Switch between solo bass and offbeat comping for eight bars while the upper line keeps the same entrances and rests.',
  questions: [
    question(
      2,
      1,
      1,
      'When does the second lower chord start?',
      ['The and of 2', 'Beat 2', 'Beat 3', 'The and of 4'],
      'A quarter chord and an eighth rest place the second attack halfway through beat 2.',
    ),
    question(
      3,
      7,
      8,
      'Which roots turn the last two bars into a cadence?',
      ['A–D–G', 'G–C–D', 'D–E–A', 'C–F–G'],
      'A minor and D7 share bar 7 before G arrives in bar 8.',
    ),
  ],
  comparisons: [
    compare(
      'offbeat',
      1,
      2,
      1,
      2,
      'What replaces the low half notes in B?',
      [
        'Short pairs with an offbeat second hit',
        'A sustained high octave',
        'Continuous sixteenths',
        'A slower melody',
      ],
      'The second chord arrives on the and of 2, leaving the second half of each bar open.',
    ),
    compare(
      'solo',
      2,
      3,
      7,
      8,
      'How does B make the cadence more self-contained?',
      [
        'It puts bass roots between chord responses',
        'It removes the entire lower part',
        'It adds an extra measure',
        'It plays the melody in unison throughout',
      ],
      'The low A, D and G make the cadence audible without a bassist.',
    ),
  ],
});

const shuffle = (fifth, sixth) =>
  Array(4)
    .fill(fifth + ':0.75 ' + sixth + ':0.25')
    .join(' ');
export const louis = arrangement({
  id: 'st-louis-blues',
  tune: 'St. Louis Blues',
  credit: 'W. C. Handy · 1914',
  key: 'G',
  bpm: 84,
  level: 'beginner',
  technique: 'Blues thirds, quick IV and shuffle',
  source: 'print-louis',
  print:
    'Printed p. 2, first eight bars after the introduction. The studio doubles the printed 2/4 values into 4/4, folds the opening grace into the main attack and keeps the vocal B♭ inflection.',
  reading: {
    'omt-blues': 'Compare basic and jazz blues changes.',
    'berklee-harmony': 'Blues harmony and the role of dominant seventh chords.',
  },
  summary:
    'Keep the blues inflection in the top line while changing the accompaniment. Try a quick move to IV, then set a long–short bass pattern underneath.',
  melody: [
    'B4:0.5 D5:0.5 B4:0.5 G4:2.5',
    '-:0.5 D#4:0.5 E4:0.5 G4:0.5 Bb4:0.5 A4:1.5',
    'G4',
    '~G4:3 -:1',
    '-:0.5 E4:0.5 G4:0.5 A4:2.5',
    '-:0.5 E4:0.5 G4:0.5 A4:0.5 Bb4:0.5 A4:1.5',
    'G4',
    '~G4:3 -:1',
  ],
  changes: ['G7', 'G7', 'G7', 'G7', 'C7', 'C7', 'G7', 'G7'],
  lead: 'These are the first two lines of a twelve-bar blues. Hear B natural in the first call and B♭ in the answer. Sing both before adding chords.',
  tips: [
    [
      1,
      2,
      'The D♯ slides into E in bar 2. Give that passing note half a beat and avoid stopping on it.',
    ],
    [
      5,
      6,
      'Compare the two endings on A. The second reaches B♭ and turns back, giving the repeated line a different accent.',
    ],
  ],
  versions: [
    {
      title: 'Open sevenths',
      guide:
        'Use just the root and flat seventh. Leaving the third open makes room for the melody to bend between major and minor colors.',
      left: ['G2+F3', 'G2+F3', 'G2+F3', 'G2+F3:3 -:1', 'C3+Bb3', 'C3+Bb3', 'G2+F3', 'G2+F3:3 -:1'],
      tips: [
        [1, 2, 'Play G and F under B, then under B♭. Keep the left hand equally quiet for both.'],
        [
          5,
          7,
          'Listen for the change of root in bar 5 and the return in bar 7. Those two moves locate you in the blues form.',
        ],
      ],
    },
    {
      title: 'Quick IV',
      guide:
        'Visit C7 as early as bar 2 and return to G7 in bar 3. Bring the third into the left-hand shape so the change is easy to hear.',
      changes: ['G7', 'C7', 'G7', 'G7', 'C7', 'C7', 'G7', 'G7'],
      left: [
        'G2+B2+F3',
        'C3+E3+Bb3',
        'G2+B2+F3',
        'G2+B2+F3:3 -:1',
        'C3+E3+Bb3',
        'C3+E3+Bb3',
        'G2+B2+F3',
        'G2+B2+F3:3 -:1',
      ],
      tips: [
        [
          1,
          3,
          'On C7, the melody B♭ becomes a chord tone. Sing the left-hand connections B to B♭ and F to E, allowing for octave shifts in the score.',
        ],
        [
          5,
          6,
          'Keep the planned two bars of IV here even after the early visit. The quick change adds contrast to the first line.',
        ],
      ],
    },
    {
      title: 'Long–short bass',
      guide:
        'Use dotted eighths and sixteenths in the lower part for a deliberately loping feel. Move the top of the bass pair from fifth to sixth, then release for the breath.',
      changes: ['G7', 'C7', 'G7', 'G7', 'C7', 'C7', 'G7', 'G7'],
      left: [
        shuffle('G2+D3', 'G2+E3'),
        shuffle('C3+G3', 'C3+A3'),
        'G2+D3 G2+E3 G2+F3 G2+E3',
        'G2+D3:1 G2+E3:1 G2+F3:1 -:1',
        shuffle('C3+G3', 'C3+A3'),
        'C3+G3 C3+A3 C3+Bb3 C3+A3',
        'G2+D3 G2+E3 G2+F3 G2+E3',
        'G2+D3:1 G2+E3:1 G2+F3:1 -:1',
      ],
      tips: [
        [
          1,
          2,
          'Keep the repeated root light. The short upper note is a spring into the next beat. Start with a relaxed wrist at half speed.',
        ],
        [
          3,
          4,
          'Change to plain quarters under the long melody G. Lift both hands for the final beat of bar 4 and breathe with the singer.',
        ],
      ],
    },
  ],
  explanation: [
    'A blues melody can use a lowered third over a major or dominant backing. Listen to the same B♭ against the open G seventh and against C7. Choose the setting that best supports the line you want to sing.',
    'The written long–short pattern is a precise starting exercise. With a drummer, move the short note toward a triplet subdivision or straighten it to match the ride pattern. Keep the quarter-note pulse steady.',
  ],
  steps: [
    'Sing the major and lowered thirds over the open seventh.',
    'Alternate the plain and quick-change forms and call out bar 5 on both passes.',
    'Play the moving bass against the right hand. Continue the blues with four bars of your own and return to the opening.',
  ],
  check:
    'Play the two vocal lines with the early IV change, then repeat with the long–short figure. Keep the two written breaths silent.',
  questions: [
    question(
      2,
      2,
      2,
      'What role does the high B♭ have over the quick IV?',
      ['Minor seventh of C7', 'Major third of C', 'Root of G7', 'Fifth of C7'],
      'The early C bass turns B♭ into the seventh of the local chord.',
    ),
    question(
      3,
      3,
      4,
      'How does the accompaniment make space at the end of bar 4?',
      [
        'Both hands release on beat 4',
        'The bass fills the final beat',
        'The melody jumps up an octave',
        'The right hand repeats the tonic',
      ],
      'Count the silent quarter so the next pickup stays in time.',
    ),
  ],
  comparisons: [
    compare(
      'four',
      1,
      2,
      1,
      3,
      'Where does B make an early move away from the opening root?',
      [
        'Bar 2, then back in bar 3',
        'Only the last beat of bar 3',
        'Before the first melody note',
        'The bass root stays fixed',
      ],
      'C7 briefly replaces G7 in bar 2.',
    ),
    compare(
      'pulse',
      2,
      3,
      1,
      2,
      'Which lower rhythm drives B?',
      [
        'Repeated long–short pairs',
        'One held chord per bar',
        'Three equal notes per beat',
        'Only two offbeats per bar',
      ],
      'Each beat divides into a dotted eighth and a sixteenth. The root repeats as the upper note alternates.',
    ),
  ],
});
