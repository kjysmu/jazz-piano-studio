import { change, chartScore, section, chartQuestion } from './set-chart.js';

function lanternPhrase() {
  return [
    [change('Db', 'maj7', [1.5, 'Db3 Ab3 | F4'], [0.5, '| Ab4'], [1.5, 'C3 Ab3 | Eb5'], [0.5, '| Db5'])],
    [change('Bb', 'm7', [2, 'Bb2 Ab3 | C5'], [1, 'F3 | Ab4'], [0.5, '| F4'], [0.5])],
    [change('Eb', 'm7', [1, 'Eb3 Gb3 | Gb4'], [1, '| Bb4'], [2, 'Bb2 Db3 | Db5'])],
    [change('Ab', '7sus4', [2, 'Ab2 Gb3 | Bb4 Db5']), change('Ab', '7', [1.5, 'Eb3 Gb3 | C5'], [0.5, '| Ab4'])],
    [change('Gb', 'maj7', [1.5, 'Gb2 Db3 | Bb4'], [0.5, '| Db5'], [1.5, 'F3 Bb3 | F5'], [0.5, '| Eb5'])],
    [change('F', 'm7', [1.5, 'F3 Ab3 | Eb5'], [0.5, '| C5'], [2, 'C3 Eb3 | Ab4'])],
  ];
}

const lanternGlass = chartScore('Lantern Glass',
  'A 32-bar D-flat ballad. Sing each dotted quarter and its following eighth as one gesture. The three A sections have different endings.',
  64, 'Db', '4/4', 'ballad', [
    ...lanternPhrase(),
    [change('Eb', 'm7', [2, 'Eb3 Db4 | Bb4']), change('Ab', '7', [1, 'Ab2 Gb3 | C5'], [1, '| Eb5'])],
    [change('Db', '6', [3, 'Db3 Ab3 | F4 Bb4 Db5'], [1])],

    ...lanternPhrase(),
    [change('Ab', 'm7', [1.5, 'Ab2 Gb3 | Cb5'], [0.5, '| Bb4']), change('Db', '7', [1, 'Db3 F3 | Ab4'], [1, '| Cb5'])],
    [change('Db', '7', [2, 'Db3 F3 | Ab4'], [1.5, 'Ab2 F3 | Cb5'], [0.5])],

    [change('Gb', 'maj7', [2, 'Gb2 Db3 | F4 Bb4'], [1.5, 'Bb2 | Db5'], [0.5, '| F5'])],
    [change('Ab', 'm7', [1, 'Ab2 Gb3 | Eb5'], [1, '| Gb5'], [1.5, 'Eb3 Cb4 | Eb5'], [0.5, '| Db5'])],
    [change('Bb', 'm7', [1.5, 'Bb2 F3 | Db5'], [0.5, '| F5'], [2, 'Ab3 | Ab5'])],
    [change('Eb', '7', [1, 'Eb3 Db4 | G5'], [1, '| F5'], [1.5, 'Bb2 G3 | Eb5'], [0.5])],
    [change('Ab', 'm7', [2.5, 'Ab2 Gb3 | Cb5'], [0.5, '| Db5'], [1, 'Eb3 | Eb5'])],
    [change('Db', '7', [1, 'Db3 Ab3 | F5'], [1, '| Eb5'], [1.5, 'F3 Cb4 | Cb5'], [0.5, '| Ab4'])],
    [change('Eb', 'm7', [1.5, 'Eb3 Bb3 | Gb4'], [0.5, '| Bb4'], [2, 'Gb3 Db4 | Db5'])],
    [change('Ab', '7', [2, 'Ab2 Gb3 | C5'], [1, 'Eb3 | Bb4'], [1, '| Gb4'])],

    ...lanternPhrase(),
    [change('Eb', 'm7', [1, 'Eb3 Db4 | Bb4'], [1, '| Gb4']), change('Ab', '7', [1.5, 'Ab2 Gb3 | C5'], [0.5, '| Bb4'])],
    [change('Db', '6/9', [2, 'Db3 Ab3 | F4 Bb4 Eb5'], [1, 'F3 Bb3 | Db5'], [1])],
  ], [
    section('A · First statement', 1, 8),
    section('A · Turn toward G-flat', 9, 16),
    section('B · Bridge', 17, 24),
    section('A · Return and close', 25, 32),
  ]);

function postcardOpening() {
  return [
    [change('A', 'm7', [1, 'A2 E3 |'], [1, '| C5'], [0.5, 'G3 | B4'], [0.5, '| A4'])],
    [change('D', 'm7', [1.5, 'D3 A3 | F4 A4'], [0.5, '| C5'], [1, '| A4'])],
    [change('B', 'm7b5', [1, 'B2 F3 | D5'], [1, '| F5'], [1, 'A3 | E5'])],
    [change('E', '7b9', [1.5, 'E3 D4 | F5'], [0.5, '| E5'], [1, 'B2 G#3 | G#4'])],
  ];
}

const threePostcards = chartScore('Three Postcards',
  'Three eight-bar phrases in A minor. Keep a one-bar waltz pulse while the melody moves from beat 2 to the downbeat and back.',
  106, 'Am', '3/4', 'waltz', [
    ...postcardOpening(),
    [change('A', 'm7', [1, 'A2 G3 |'], [1, '| E5'], [0.5, 'C4 | D5'], [0.5, '| C5'])],
    [change('F', 'maj7', [1, 'F3 C4 | A4'], [1.5, '| G4'], [0.5, 'E3 | F4'])],
    [change('B', 'm7b5', [2, 'B2 F3 | A4 D5']), change('E', '7', [1, 'E3 D4 | G#4'])],
    [change('A', 'm7', [2, 'A2 G3 | C4 E4 A4'], [1])],

    [change('F', 'maj7', [2, 'F3 C4 | E5'], [1, 'A3 | C5'])],
    [change('G', '7', [1, 'G2 D3 | B4'], [1, '| D5'], [1, 'F3 | B4'])],
    [change('C', 'maj7', [1.5, 'C3 G3 | B4'], [0.5, '| G4'], [1, 'E3 | E5'])],
    [change('C', 'maj7', [1, 'C3 B3 | E5']), change('A', '7', [1, 'A2 G3 | C#5'], [1, '| A4'])],
    [change('D', 'm7', [2, 'D3 A3 | F5'], [1, 'C4 | E5'])],
    [change('G', '7', [1, 'G2 F3 |'], [2, 'B3 | D5'])],
    [change('B', 'm7b5', [2, 'B2 F3 | D5'], [0.5, 'A3 | F5'], [0.5, '| D5'])],
    [change('E', '7b9', [1, 'E3 D4 | F5'], [1, '| D5'], [1, 'B2 G#3 | B4'])],

    ...postcardOpening(),
    [change('F', 'maj7', [1.5, 'F3 E4 | C5'], [0.5, '| G4'], [0.5, 'A3 | B4'], [0.5, '| A4'])],
    [change('D', 'm7', [1, 'D3 A3 | F4'], [1, 'F3 C4 | A4'], [1, '| D5'])],
    [change('B', 'm7b5', [1, 'B2 F3 | D5']), change('E', '7b9', [1.5, 'E3 D4 | F5'], [0.5, '| G#4'])],
    [change('A', 'm7', [3, 'A2 G3 | C4 E4 A4'])],
  ], [
    section('First postcard', 1, 8),
    section('Second postcard · Cross-rhythm', 9, 16),
    section('Third postcard · Reply', 17, 24),
  ]);

function blueHourCall() {
  return [change('G', 'm6', [2, 'G2 D3 | Bb4 D5'], [1.5, 'Bb3 | E5'], [0.5, '| F#5'])];
}

const blueHour = chartScore('Blue Hour Letter',
  'A 16-bar G minor ballad. The same rising phrase receives two different answers. The top note of the final chord is the sixth.',
  60, 'Gm', '4/4', 'ballad', [
    blueHourCall(),
    [change('G', 'm6/9', [2.5, 'G3 | Bb4 G5'], [0.5, '| E5'], [1, 'D3 A3 | D5'])],
    [change('C', 'm7', [1, 'C3 Bb3 | Eb5'], [1, '| D5'], [1.5, 'G2 Eb3 | Bb4'], [0.5, '| G4'])],
    [change('D', '7b9', [2, 'D3 A3 | Eb4 F#4 A4'], [1, 'F#3 C4 | C5'], [1, '| A4'])],

    [change('Eb', 'maj7', [1.5, 'Eb3 Bb3 | G4'], [0.5, '| Bb4'], [2, 'G3 | D5'])],
    [change('Bb', 'maj7', [2, 'Bb2 F3 | D5'], [1, 'A3 | C5'], [1, '| Bb4'])],
    [change('A', 'm7b5', [1.5, 'A2 Eb3 | C5'], [0.5, '| Eb5'], [2, 'G3 | G5'])],
    [change('D', '7b9', [1, 'D3 C4 | F#5'], [1, '| Eb5'], [1.5, 'A2 F#3 | D5'], [0.5])],

    blueHourCall(),
    [change('C', '7', [2, 'C3 Bb3 | E5'], [1, 'G3 | D5'], [1, '| Bb4'])],
    [change('C', 'm7', [2, 'C3 G3 | Bb4 Eb5'], [1, 'Eb3 | C5'], [1, '| G4'])],
    [change('F', '7', [1.5, 'F2 Eb3 | A4'], [0.5, '| C5'], [2, 'A3 | Eb5'])],

    [change('Bb', 'maj7', [2, 'Bb2 F3 | A4 D5'], [0.5, 'A3 | C5'], [0.5, '| Bb4'], [1, '| F4'])],
    [change('A', 'm7b5', [1, 'A2 Eb3 | C5'], [0.5, '| Bb4'], [0.5, '| A4'], [2, 'G3 | Eb5'])],
    [change('D', '7b9', [1, 'D3 C4 | F#5'], [1, '| Eb5'], [2, 'A2 F#3 | D5'])],
    [change('G', 'm6', [3, 'G2 D3 | G4 Bb4 E5'], [1])],
  ], [
    section('Opening line', 1, 4),
    section('Answer through B-flat', 5, 8),
    section('Rewritten return', 9, 12),
    section('Final cadence', 13, 16),
  ]);

const paperKite = chartScore('Paper Kite',
  'A Brazilian bossa nova–inspired head in A-flat. Its four-note figure anticipates the next chord by an eighth. The second eight begins a fourth higher.',
  112, 'Ab', '4/4', 'bossa', [
    [change('Ab', '6/9', [1.5, 'Ab2 Eb3 | Bb4 C5'], [0.5, '| Eb5'], [1.5, 'F3 | C5'], [0.5, '| D5'])],
    [change('Bb', '7', [1, 'Bb2 Ab3 | D5'], [0.5, '| F5'], [0.5, '| Eb5'], [1, 'F3 | D5'], [1, '| Bb4'])],
    [change('Bb', 'm7', [1.5, 'Bb2 F3 | Db5'], [0.5, '| Bb4'], [0.5, 'Ab3 | F4'], [0.5], [1, '| Ab4'])],
    [change('Eb', '9', [0.5, 'Eb3 Db4 | G4'], [0.5, '| Bb4'], [1, '| F5'], [1.5, 'G3 Db4 | Eb5'], [0.5])],
    [change('Ab', 'maj7', [1, 'Ab2 G3 | C5'], [1.5, '| Bb4'], [0.5, 'Eb3 | G4'], [1, '| Eb4'])],
    [change('F', 'm7', [0.5, 'F3 Ab3 |'], [1, '| Ab4'], [0.5, '| C5'], [1.5, 'C3 Eb3 | Eb5'], [0.5, '| C5'])],
    [change('Bb', 'm7', [1.5, 'Bb2 Ab3 | Db5'], [0.5, '| F5']), change('Eb', '7', [1, 'Eb3 Db4 | G4'], [1, '| Bb4'])],
    [change('Ab', '6', [2, 'Ab2 Eb3 | C4 F4 Ab4'], [1, 'C3 | Eb4'], [1])],

    [change('Db', 'maj7', [1.5, 'Db3 Ab3 | C5 F5'], [0.5, '| Ab5'], [1.5, 'F3 | F5'], [0.5, '| G5'])],
    [change('Eb', '7', [1, 'Eb3 Db4 | G5'], [1, '| F5'], [1.5, 'Bb2 G3 | Eb5'], [0.5, '| Bb4'])],
    [change('Ab', 'maj7', [1, 'Ab2 G3 | C5'], [0.5, '| Bb4'], [0.5, '| C5'], [2, 'Eb3 | Eb5'])],
    [change('A', 'dim7', [1.5, 'A2 Gb3 | C5'], [0.5, '| Eb5'], [1, 'C3 | Gb5'], [1, '| Eb5'])],
    [change('Bb', 'm7', [1.5, 'Bb2 Ab3 | Db5'], [0.5, '| Bb4'], [1, 'F3 | F4'], [1, '| Db4'])],
    [change('Eb', '7sus4', [1.5, 'Eb3 Db4 | Ab4'], [1, '| Bb4']), change('Eb', '7', [1, 'G3 Db4 | G4 Bb4'], [0.5, '| G4'])],
    [change('Db', 'maj7', [2, 'Db3 C4 | Ab4 F5']), change('Db', 'm6', [1.5, 'Db3 Ab3 | Bb4 Fb5'], [0.5, '| Eb5'])],
    [change('Ab', '6/9', [2, 'Ab2 Eb3 | C4 F4 Bb4'], [1.5, 'C3 F3 | Ab4'], [0.5])],
  ], [
    section('First eight · Lift', 1, 8),
    section('Second eight · Upper answer', 9, 16),
  ]);

export const setLyrical = [
  {
    id: 'set-lantern-glass', track: 'repertoire', title: 'Lantern Glass', minutes: 28,
    summary: 'Shape a four-note D-flat ballad motif, steer its second A section into the bridge, and give the ninth of the closing tonic room to resolve.',
    explanation: [
      'Sing F–A♭–E♭–D♭ over the two broad pulses of bar 1. F and E♭ each take a dotted quarter. The short A♭ lifts toward the high E♭, while the short D♭ lets that ninth settle back onto the root. Keep the left hand quieter than the top line. In bar 4 give the suspended D♭ its full half note before C replaces it on beat 3.',
      'The first A comes home in bar 8. At the second ending, bars 15–16 turn D♭ into a dominant. Its C♭ at the end of bar 16 falls to B♭ over G♭maj7, the first chord of the bridge. The bridge reaches high A♭ in bar 19 before working its way back to the opening F in bar 25. Save one more resolution for the close. In bar 32 the top E♭ gives way to D♭, and beat 4 belongs to the silence.',
    ],
    example: lanternGlass,
    steps: [
      'Tap beats 1 and 3 while singing bar 1. Play the bass and the four melody pitches alone, then restore the written voicing and match the same breath.',
      'Start at bar 13 and play through bar 19. Sing C♭ into B♭ across the bridge entrance and listen for the later high A♭ before looking at the keys.',
      'Play the full AABA with the brushed ballad accompaniment. On a second pass, leave the lower staff to the bassist at each section entrance and keep the melody in the same place.',
    ],
    check: 'Perform 32 measures at a steady ballad pulse, land in G-flat at bar 17, restore the opening motif at bar 25, and release both hands on beat 4 of the final measure.',
    reading: { terefenko: 'Workbook chapter 22, The AABA Song Form', 'wp-brushes': 'Peter Erskine, Developing a Legato Sound' },
    scoreChecks: [
      chartQuestion('Which part of the first four-note motif gives the tonic chord its ninth and then resolves it?', [
        'E♭5 on beat 3 moving to D♭5 on the and of 4', 'F4 on beat 1 moving to A♭4 on beat 2',
        'D♭5 on beat 3 moving to C5 on beat 4', 'A♭4 on beat 1 moving to F4 on the and of 2',
      ], 'E♭ is a ninth above D♭. It lasts a dotted quarter from beat 3. The final eighth of the measure brings the root.', 1, 1),
      chartQuestion('A player keeps D♭5 on top throughout bar 4. Which written change would that cover up?', [
        'The suspension falls to C5 on beat 3 as A♭7 replaces A♭7sus4', 'A♭ rises to B♭ on beat 2 as the root changes',
        'The top drops to G♭ on beat 4 as the seventh arrives', 'The suspension rises to E♭5 on beat 3 over a new E♭ bass',
      ], 'The first two beats have D♭ above A♭. The last two have the dominant’s major third C in the melody before the final A♭.', 4, 4),
      chartQuestion('What melodic movement carries the end of the second A into the G-flat bridge?', [
        'C♭5 over D♭7 falls by semitone to B♭4 over G♭maj7', 'C5 over D♭maj7 rises to D♭5 over G♭maj7',
        'F4 over A♭7 rises to G♭4 over D♭maj7', 'B♭4 over G♭maj7 rises to C♭5 over D♭7',
      ], 'C♭ is the minor seventh of D♭7. After a short breath the melody arrives on the major third of G♭maj7.', 16, 17),
      chartQuestion('How should the last top voice and cutoff sound in the D♭6/9 measure?', [
        'E♭5 for two beats, D♭5 for one, then one beat of rest', 'D♭5 for two beats, E♭5 for one, then one beat of rest',
        'E♭5 held for all four beats', 'D♭5 on beats 1 and 3, followed by a pickup on beat 4',
      ], 'The upper ninth takes the first half of bar 32. The root enters on beat 3 and releases with the lower voicing at the start of beat 4.', 31, 32),
    ],
  },
  {
    id: 'set-three-postcards', track: 'repertoire', title: 'Three Postcards', minutes: 27,
    summary: 'Give three eight-bar waltz phrases different accents while preserving the same three-beat measure throughout.',
    explanation: [
      'The piano begins bar 1 with a low A and E. The right hand waits a quarter, then plays C on beat 2 and B–A on the two eighths of beat 3. Bar 5 uses the same timing a third higher. At bar 9 the middle section gives its E melody the downbeat over Fmaj7. Let that early entrance distinguish the second postcard even if you keep the dynamic unchanged.',
      'Count two whole waltz bars under the F–E–D in bars 13–14. The upper attacks are on beat 1 of bar 13, beat 3 of bar 13 and beat 2 of bar 14. The bass still marks the second downbeat while the right hand takes a breath. The opening arrives again at bar 17. In bar 23 the dominant enters on beat 2, leaving room for a last G♯ pickup to the A on the final downbeat.',
    ],
    example: threePostcards,
    steps: [
      'Play just the first bar with a click on beat 1. Let the first click go by in the upper hand, then sing and play C–B–A. Repeat with the higher answer in bar 5.',
      'Tap a three-beat pulse with one hand and the three upper attacks of bars 13–14 with the other. Play those two bars on the keys and bring back the lower G on the second downbeat.',
      'Rehearse bars 7–8 and 23–24 side by side. Say the count where E7 enters each time, then perform the three eight-bar phrases with the waltz backing.',
    ],
    check: 'Play all 24 bars in three, place the three equally spaced upper attacks across bars 13–14, and sustain the final tonic for the entire measure.',
    reading: { terefenko: 'Workbook chapters 2 and 21, Jazz Rhythm and Phrase Models', 'wt-meter': 'Simple meter, beat grouping and subdivision' },
    scoreChecks: [
      chartQuestion('The low A starts the tune. How should the right hand enter against it?', [
        'C5 on beat 2, then B4 and A4 on beat 3 and its upbeat', 'C5 on beat 1, then B4 and A4 on beats 2 and 3',
        'A4 on the upbeat of 1, followed by two dotted quarters', 'C5 on beat 3 and the remaining notes in the next bar',
      ], 'The first quarter belongs to the left hand. C takes the second quarter and B–A divide the third.', 1, 2),
      chartQuestion('Where does the harmony change in the first closing phrase, just before the A minor arrival in bar 8?', [
        'B half-diminished lasts two beats and E7 enters on beat 3', 'E7 lasts two beats and B half-diminished enters on beat 3',
        'B half-diminished lasts one beat and E7 enters on beat 2', 'E7 enters on beat 1 and holds until bar 8',
      ], 'The lower B–F and the upper A–D last a half note in bar 7. Low E and the melody G♯ enter together on its last beat.', 7, 8),
      chartQuestion('Which count reproduces the spacing of the three upper notes F5–E5–D5?', [
        'Bar 13 beats 1 and 3, then bar 14 beat 2', 'Bar 13 beat 1, then bar 14 beats 1 and 3',
        'Bar 13 beats 1, 2 and 3', 'Bar 13 beat 3, then bar 14 beats 1 and 2',
      ], 'The three attacks are two quarter beats apart. The low G on beat 1 of bar 14 lies between the second and third melody attacks.', 13, 14),
      chartQuestion('Which last upbeat sets up the sustained A4 of the final measure?', [
        'G♯4 on the and of 3 over E7♭9', 'G4 on the and of 3 over B half-diminished',
        'B4 on beat 2 over Am7', 'F5 on the and of 2 over Dm7',
      ], 'F5 sounds with the dominant on beat 2 of bar 23. Its dotted-quarter duration leaves one eighth for G♯, a semitone below A.', 23, 24),
    ],
  },
  {
    id: 'set-blue-hour', track: 'repertoire', title: 'Blue Hour Letter', minutes: 24,
    summary: 'Hear the major sixth of a minor tonic as a melody note and give one rising call two different answers.',
    explanation: [
      'On the first downbeat, bring out D5 above the quieter B♭4. The melody rises through E natural and F♯ to G in bar 2. E is the major sixth of G minor and F♯ leads up to the tonic. With the bass and brushes holding the slow pulse, keep E audible for the full dotted quarter. Bar 3 replaces its bright color with E♭, the third over C minor.',
      'Bar 9 calls with the same D–E–F♯. This time the answer falls from F♯ to E over C7. The C root remains in bar 11 while its third drops to E♭. The closing D7♭9 gives its last two beats to D5. Play the E5 above Gm6 as a quiet answer to that D, then lift with the rest of the chord on beat 4. Sing the last E against the low G to hear the sixth from the opening again.',
    ],
    example: blueHour,
    steps: [
      'Hold G and B♭ while singing the top line of bars 1–2. Find E by ear against that minor third before adding F♯ and the high G.',
      'Alternate bars 1–2 with bars 9–10. Stop just after the second downbeat each time and sing the two different answers from memory.',
      'Record bars 13–16 against the ballad backing, then record the whole head. Listen for a clear E above B♭ in the last chord and for the shared fourth-beat release.',
    ],
    check: 'Lead the first call into G and its repeat into E, lower the third over the repeated C root, and finish with E on top of Gm6 for three beats.',
    reading: { 'levine-theory': 'Chapter 3, melodic minor scale harmony', 'omt-cadence': 'The ii–V–I in minor' },
    scoreChecks: [
      chartQuestion('Which half-step crosses the first barline and completes the opening ascent?', [
        'F♯5 rises to G5 from the last eighth of bar 1', 'F5 rises to F♯5 on beat 3 of bar 2',
        'E5 falls to E♭5 across the barline', 'B♭4 rises to B4 on the and of 4',
      ], 'E5 begins beat 3 of bar 1. Its dotted quarter leaves a final eighth for F♯5, which resolves to the upper G of the next chord.', 1, 2),
      chartQuestion('The E♭ that opens bar 3 also appears inside the next right-hand chord. What does its role become?', [
        'The third of Cm7 becomes the flat ninth of D7', 'The seventh of Cm7 becomes the third of D7',
        'The ninth of Cm7 becomes the fifth of D7', 'The fifth of Cm7 becomes the seventh of D7',
      ], 'E♭5 states the minor third over C. The same pitch class appears an octave lower above the D bass, next to F♯ and A in the upper hand.', 3, 4),
      chartQuestion('What happens to the downbeat melody over the repeated C bass in bars 10 and 11?', [
        'E5 lowers to E♭5 as C7 becomes Cm7', 'E♭5 rises to E5 as Cm7 becomes C7',
        'F♯5 resolves to G5 as Gm6 returns', 'E5 stays fixed while the bass moves to B♭',
      ], 'Both measures begin on C3. E natural is the dominant chord’s third. The following E♭ makes the same-root chord minor.', 10, 11),
      chartQuestion('Which pitch should remain on top for the first three beats of the final Gm6?', [
        'E5, the major sixth above G', 'E♭5, the minor sixth above G', 'F♯5, the major seventh above G', 'D5, the perfect fifth above G',
      ], 'D5 ends the dominant bar. The closing right hand voices G4–B♭4–E5, with E as the highest note until the rest.', 15, 16),
    ],
  },
  {
    id: 'set-paper-kite', track: 'repertoire', title: 'Paper Kite', minutes: 23,
    summary: 'Play a straight-eighth bossa melody that anticipates two dominant thirds, then bring the last phrase home through a borrowed minor chord.',
    explanation: [
      'Sing the bar-1 tune as C–E♭–C–D. C and E♭ begin on 1 and the and of 2, then C and D on 3 and the and of 4. D has a bright sound against the A♭ bass. The pianist strikes it again on the downbeat of bar 2, where the new B♭7 makes D its major third. The same four-note shape returns a fourth higher in bar 9. Its last G points into E♭7.',
      'The last four measures shorten the distance between chord changes. In bar 14 the suspended E♭ chord lasts two and a half beats. G natural enters on the and of 3 as the major third of E♭7. In bar 15 follow the top F down to F♭ while the bass stays on D♭. That borrowed D♭m6 leads into the final A♭6/9. Keep the eighths even and listen to the bass and percussion as separate parts of the bossa.',
    ],
    example: paperKite,
    steps: [
      'Tap quarters and sing C–E♭–C–D with the notated eighths. Play bars 1–2 with a light second attack on D when the bass changes.',
      'Alternate bars 1–2 with bars 9–10. Sing both anticipated thirds before playing them and check that the two hooks have identical timing.',
      'Loop bars 13–16 with the bossa accompaniment. Play the offbeat change in bar 14, the descending semitone in bar 15, and the last eighth of silence in tempo.',
    ],
    check: 'Play sixteen bars with even eighths, place both anticipations just ahead of the new bass, and change the D-flat chord from major to minor without slowing the ending.',
    reading: { 'wp-latin-piano': 'Lesson 6, Samba and Bossa Nova', berkman: 'Chapter 6, Modal Interchange' },
    scoreChecks: [
      chartQuestion('Why does the D5 at the end of bar 1 sound more settled when the pianist strikes it again?', [
        'The new B♭7 makes D its major third', 'The new B♭m7 makes D its minor third',
        'The bass moves to D and the note becomes a root', 'The harmony stays on A♭ and D becomes its fifth',
      ], 'D arrives an eighth before the bass change. The following B♭ and A♭ in the left hand give the repeated D a clear dominant-chord context.', 1, 2),
      chartQuestion('At the end of the higher hook, which note anticipates the third of E♭7?', [
        'G5 on the and of 4 in bar 9', 'A♭5 on beat 3 in bar 9',
        'F5 on beat 4 in bar 10', 'B♭4 on the and of 2 in bar 10',
      ], 'The four pitches of the second hook are F–A♭–F–G. G fills the last eighth over D♭maj7 and starts the E♭7 bar again.', 9, 10),
      chartQuestion('When does the E-flat suspension give way to the written dominant third in bar 14?', [
        'On the and of 3, after two and a half beats', 'On beat 3, after exactly two beats',
        'On beat 4, after exactly three beats', 'On the and of 2, after one and a half beats',
      ], 'The first E♭ change takes a dotted quarter and a quarter. The next voicing includes G natural with B♭ above it.', 14, 14),
      chartQuestion('Which top-note change makes the borrowed D-flat minor harmony audible before the final A-flat?', [
        'F5 lowers to F♭5 while D♭ remains the bass root', 'F♭5 rises to F5 while D♭ moves to D natural',
        'A♭4 lowers to G4 while the bass moves to G', 'B♭4 rises to C5 while the bass stays on E♭',
      ], 'The first D♭ chord uses its major third F. On beat 3 its third lowers to F♭, and B♭ in the upper voicing supplies the sixth of D♭m6.', 15, 16),
    ],
  },
];
