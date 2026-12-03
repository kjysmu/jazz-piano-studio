import { arrangement, question, compare } from './arrangement-score.js';

export const after = arrangement({
  id: 'after-youve-gone',
  tune: 'After You’ve Gone',
  credit: 'Turner Layton and Henry Creamer · 1918',
  key: 'C',
  bpm: 94,
  level: 'intermediate',
  technique: 'Borrowed minor IV and backdoor resolution',
  source: 'print-after',
  print:
    'Printed p. 3, opening two chorus systems. The practice changes emphasize the major-to-minor IV motion.',
  reading: {
    berkman: 'Chapters 5 and 6, passing chords and modal interchange.',
    'berklee-harmony': 'Modal interchange and dominant function.',
  },
  summary:
    'Turn a major subdominant into a minor one underneath the melody. Then compare a direct return to C with a backdoor dominant.',
  melody: [
    'A4:0.5 C5:0.5 D5:0.5 E5:2.5',
    '-:0.5 D5:0.5 E5:0.5 D5:0.5 E5:0.5 D5:1.5',
    'E4:0.5 G4:0.5 A4:0.5 B4:2.5',
    '-:0.5 A4:0.5 B4:0.5 A4:0.5 B4:0.5 A4:1.5',
    'A4:0.5 E5:1 E5:2.5',
    'A4:0.5 D5:1 D5:2.5',
    '-:0.5 G4:0.5 A4:0.5 G4:0.5 B4:0.5 G4:0.5 A4:0.5 G4:0.5',
    'C5:0.5 E4:1 G4:2.5',
  ],
  changes: ['F', 'Fm6', 'C', 'A7', 'D7', 'G7', 'C', 'C'],
  lead: 'Follow the two similar opening shapes. The first starts on A, the second on E. Try singing the held D of bar 2 over both major and minor subdominants.',
  tips: [
    [
      1,
      3,
      'The melody leaves the third of the F chord available in bar 2. Change that single supporting pitch and listen to the mood.',
    ],
    [
      5,
      6,
      'Repeat the high E and D as written. Make the second attack gentler so the long note sounds sung.',
    ],
  ],
  versions: [
    {
      title: 'Borrow one note',
      guide:
        'Hold F as the bass and lower A to A♭. Move the upper voice again to G over C. Let the melody contribute the sixth of F minor.',
      left: ['F2+A2', 'F2+Ab2', 'C3+G3', 'A2+G3', 'D3+C4', 'G2+F3', 'C3+G3', 'C3+E3'],
      tips: [
        [
          1,
          3,
          'Play A–A♭–G in one octave first. In the score the G jumps up for a clearer register above C. Hear the same resolution through that octave change.',
        ],
        [
          4,
          6,
          'Trace the roots A–D–G. Each moves by fourth or its inversion. Aim the next bass before releasing the current one.',
        ],
      ],
    },
    {
      title: 'Smooth inner line',
      guide:
        'Bring the borrowed third up an octave and put the chromatic descent in one register. Fill in the dominant thirds to sharpen the cadence.',
      changes: ['Fmaj7', 'Fm6', 'Cmaj7', 'A9', 'D9', 'G9', 'C6', 'C6'],
      left: ['F3+A3', 'F3+Ab3+D4', 'E3+G3', 'G3+C#4', 'F#3+C4', 'F3+B3', 'E3+A3', 'C3+A3'],
      tips: [
        [
          1,
          3,
          'The A–A♭–G line now fits under three neighboring fingers. Keep that strand audible while the top melody moves.',
        ],
        [
          4,
          6,
          'Hear C♯–C–B in the upper left-hand voice. Each dominant points to the next one through semitone motion.',
        ],
      ],
    },
    {
      title: 'Backdoor arrival',
      guide:
        'Divide the minor bar in two. Keep A♭ and D, but put B♭ beneath them for the second half. This makes B♭7 lead home to C.',
      changes: ['Fmaj7', 'Fm6 B♭7', 'Cmaj7', 'Em7 A7', 'D9', 'Dm7 G7', 'C6', 'C6'],
      left: [
        'F3+A3',
        'F3+Ab3+D4 Bb2+D3+Ab3',
        'C3+G3',
        'E3+D4 A2+G3',
        'D3+C4',
        'D3+C4 G2+F3',
        'C3+A3',
        'C3+E3',
      ],
      right: {
        2: '-:0.5 D5:0.5 E5:0.5 D5:0.5 E5:0.5 D5:1.5',
        3: 'E4:0.5 G4:0.5 A4:0.5 E4+B4:2.5',
        5: 'A4:0.5 E5:1 F#4+E5:2.5',
        6: 'A4:0.5 D5:1 D5:2.5',
      },
      tips: [
        [
          2,
          3,
          'On beat 3 move D down an octave between B♭ and A♭. The high E is a brief sharp eleventh. Let it fall back to D.',
        ],
        [
          5,
          7,
          'Keep F♯ under the repeated E in bar 5. Release it before the minor ii in bar 6. The minor sound clears the way for G7.',
        ],
      ],
    },
  ],
  explanation: [
    'An ordinary major IV can borrow its minor third from the parallel minor key. Check the melody first. A long A natural against F minor would need special treatment. Here D can sit comfortably over F minor as its sixth.',
    'Try the same A♭ and D over F, then over B♭. The lower note tells you whether you hear minor iv or a backdoor dominant. When accompanying a singer, move just the bass and keep the guide tones below the voice.',
  ],
  steps: [
    'Sing the descending semitones against the lead sheet.',
    'Loop bars 2–3. Alternate an F bass throughout bar 2 with the move to B♭ on beat 3.',
    'Transpose the three-bar idea to F major. Find the borrowed third over B♭ minor by ear.',
  ],
  check: 'Play both returns to C and explain how the same A♭ and D can serve two different roots.',
  questions: [
    question(
      2,
      1,
      3,
      'Which three-note descent makes the borrowed minor color audible?',
      ['A–A♭–G', 'E–E♭–D', 'F–F♯–G', 'D–C–B'],
      'The third of F lowers, then resolves down another semitone to G.',
    ),
    question(
      3,
      2,
      3,
      'Which bass move creates the backdoor arrival?',
      ['B♭ to C', 'G to C', 'F to E', 'D♭ to C'],
      'B♭7 is the dominant seventh a whole step below the tonic.',
    ),
  ],
  comparisons: [
    compare(
      'register',
      1,
      2,
      1,
      3,
      'Why is the chromatic supporting line easier to follow in B?',
      [
        'The three pitches stay in one register',
        'The melody is omitted',
        'Each chord is repeated four times',
        'The bass doubles the melody',
      ],
      'A, A♭ and G are neighbors in the second setting.',
    ),
    compare(
      'backdoor',
      2,
      3,
      2,
      3,
      'What happens halfway through the first bar of B?',
      [
        'A lower B♭ enters beneath the phrase',
        'The piano falls silent',
        'The tune moves up an octave',
        'A repeated C bass begins',
      ],
      'The new root turns the borrowed minor sound into B♭7 before C.',
    ),
  ],
});

export const had = arrangement({
  id: 'it-had-to-be-you',
  tune: 'It Had to Be You',
  credit: 'Isham Jones and Gus Kahn · 1924',
  key: 'G',
  bpm: 78,
  level: 'intermediate',
  technique: 'Pickup, secondary dominants and fills',
  source: 'print-had',
  print:
    'Printed pp. 3–4, chorus pickup and the first seven full measures. Bar 1 includes a quarter rest before the pickup. The last B continues in the song.',
  reading: {
    'berklee-harmony': 'Secondary dominants and the chords that precede them.',
    'levine-piano': 'Chapter 21 on comping.',
  },
  summary:
    'Turn a pickup into an entrance cue. Use a secondary dominant to support the raised melody note, then slip a short piano answer under a long hold.',
  melody: [
    '-:1 D4:1 E4:0.5 D4:0.5 E4:0.5 F#4:0.5',
    '~F#4',
    '~F#4:1 F#4:1 G4:0.5 F#4:0.5 G4:0.5 G#4:0.5',
    '~G#4',
    '~G#4:1 G#4:1 A4:0.5 G#4:0.5 A4:0.5 B4:0.5',
    '~B4:1.5 G4:0.5 A4:0.5 G#4:0.5 A4:0.5 B4:0.5',
    '~B4:1.5 G4:0.5 A4:0.5 G#4:0.5 A4:0.5 B4:0.5',
    '~B4',
  ],
  changes: ['D7', 'Gmaj7', 'Gmaj7', 'E7', 'E7', 'A9', 'A9', 'A9'],
  lead: 'Treat bar 1 as a count-in with melody. The last eighth anticipates the next harmony. Count across the tie before playing the next repeated pitch.',
  tips: [
    [
      1,
      2,
      'Sing the pickup without piano. Give the first long F♯ the weight of an arrival even though it starts before the barline.',
    ],
    [3, 4, 'The raised G anticipates E7. Let the changing support make that note sound inevitable.'],
  ],
  versions: [
    {
      title: 'Cue the roots',
      guide:
        'Leave room for the pickup. Land the new bass root under each tied target and keep the lower notes softer than the singer.',
      left: ['-', 'G2+D3', 'G2+B2', 'E3+D4', 'E3+D4', 'A2+G3', 'A2+G3', 'A2+G3'],
      tips: [
        [
          1,
          2,
          'There is no bass attack until bar 2. Count all four beats of the opening measure before playing the low G.',
        ],
        [
          4,
          6,
          'G♯ supplies the third of E7. The next long target, B, becomes the ninth of A7. Keep it on top.',
        ],
      ],
    },
    {
      title: 'Approach each dominant',
      guide:
        'Put a related minor seventh before each new dominant. Change the supporting harmony halfway through bars 3 and 5, leaving the vocal timing alone.',
      changes: ['D7', 'Gmaj7', 'Gmaj7 Bm7', 'E7', 'E7 Em7', 'A9', 'Em7 A9', 'A9'],
      left: [
        '-:2 D3+C4:2',
        'G2+F#3',
        'G2+F#3 B2+A3',
        'E3+D4',
        'E3+D4 E3+G3',
        'C#3+G3',
        'E3+D4 C#3+G3',
        'A2+G3',
      ],
      tips: [
        [
          3,
          4,
          'Hear B minor as the ii of the temporary destination A. The last G♯ in the melody anticipates E7, briefly rubbing against the earlier harmony.',
        ],
        [
          5,
          6,
          'G natural in the support changes E dominant into E minor. Its seventh D can lead down to C♯, the third of A7.',
        ],
      ],
    },
    {
      title: 'Answer the singer',
      guide:
        'Place a small left-hand answer in each long hold. Stop before the pickup resumes. Keep the fingers close and let the top note ring through the answer.',
      changes: ['D7', 'Gmaj7', 'Gmaj7', 'E7', 'E7', 'A9', 'A9', 'A9'],
      left: [
        '-:2 D3+C4:2',
        'G2+B2:2 D3:0.5 E3:0.5 F#3:0.5 -:0.5',
        'G2+B2',
        'E3+D4:2 B3:0.5 A3:0.5 G#3:0.5 -:0.5',
        'E3+D4 B2+G#3',
        'A2+G3',
        'C#3+G3',
        'A2+G3:2 E3:0.5 F#3:0.5 G3:1',
      ],
      tips: [
        [
          2,
          4,
          'Play a rising answer in bar 2 and a falling one in bar 4. Release on the last eighth each time. Check that the held melody is still audible.',
        ],
        [
          6,
          8,
          'Stay out of the way of the two busy vocal bars. Save the next answer until the long B has already sounded for two beats in bar 8.',
        ],
      ],
    },
  ],
  explanation: [
    'Write a small mark over each breath or held syllable on a working copy of a chart. These are possible openings for a fill. Play through once with all the spaces empty, then choose just one opening.',
    'A secondary dominant makes a temporary destination sound more important. Here E7 points to A. The tune supplies G♯ for you, so a simple E and D underneath will do. With a bassist, try the third and seventh higher up instead.',
  ],
  steps: [
    'Count the pickup, play the roots and sing the anticipations.',
    'Play the left-hand answers alone, then play them under the sustained melody at half speed.',
    'Invent a two-note answer for bar 8. Leave the final eighth clear to cue the next phrase.',
  ],
  check:
    'Cue the pickup, sustain each anticipated target and fit a quiet answer into a hold without disturbing the next entrance.',
  questions: [
    question(
      1,
      3,
      4,
      'What is the raised melody target over E7?',
      ['Its major third, G♯', 'Its fifth, B', 'Its seventh, D', 'Its ninth, F♯'],
      'G♯ arrives an eighth before the new E bass.',
    ),
    question(
      3,
      2,
      2,
      'Where does the first ascending answer leave space?',
      ['The last eighth', 'The entire third beat', 'The first half of beat 4', 'All of beat 4'],
      'D, E and F♯ occupy three eighths after beat 2. Release on the fourth.',
    ),
  ],
  comparisons: [
    compare(
      'approach',
      1,
      2,
      3,
      4,
      'How is the move toward E7 prepared in B?',
      [
        'A B-minor shell enters halfway through the first bar',
        'The bass disappears for both bars',
        'The pickup repeats twice',
        'The melody falls by an octave',
      ],
      'B and A add a related minor seventh before the dominant.',
    ),
    compare(
      'fill',
      1,
      3,
      2,
      2,
      'What happens under the sustained upper note in B?',
      [
        'A short rising answer and a rest',
        'A low octave repeated four times',
        'An immediate cutoff of both hands',
        'A descending chromatic scale',
      ],
      'Three quiet notes rise in the left hand after the initial pair.',
    ),
  ],
});
