import { change, chartScore, section, chartQuestion } from './set-chart.js';

function ferryOpening() {
  return [
    [change('A', 'm7', [0.5, 'A2 G3 |'], [0.5, '| E5'], [1.5, '| B4'], [0.5, '| C5'], [1, 'E3 | G4'])],
    [change('D', 'm7', [1.5, 'D3 C4 | A4'], [0.5, '| F4'], [1, 'A2 | E4'], [1, '| F4'])],
    [change('B', 'm7b5', [1, 'B2 A3 | D4'], [0.5, '| F4'], [1, '| A4'], [0.5, '| C5'], [1, 'F3 | B4'])],
    [change('E', '7', [1.5, 'E2 D3 | G#4'], [0.5, '| B4'], [1.5, 'B2 | D5'], [0.5, '| C5'])],
  ];
}

const nightFerry = chartScore('Night Ferry', 'A twenty-four-bar A–B–A′ bossa in A minor. Sing the displaced opening and listen for the lower, longer-breathed idea in the middle eight.', 108, 'Am', '4/4', 'bossa', [
  ...ferryOpening(),
  [change('A', 'm7', [1, 'A2 G3 | C5'], [0.5, '| E5'], [1.5, '| D5'], [1, 'E3 | B4'])],
  [change('F', 'maj7', [2, 'F2 E3 | A4'], [1, 'C3 | G4'], [1, '| F4'])],
  [change('B', 'm7b5', [0.5, 'B2 A3 | D4'], [1.5, '| F4']), change('E', '7', [1, 'E2 D3 | G#4'], [1, '| B4'])],
  [change('A', 'm6', [2, 'A2 F#3 | C5'], [1, 'E3 | A4'], [1])],

  [change('C', 'maj7', [2, 'C3 B3 | E4'], [1, 'G2 | G4'], [1, '| B4'])],
  [change('A', '7', [1.5, 'A2 G3 | C#5'], [0.5, '| E5'], [1, 'E3 | G5'], [1, '| E5'])],
  [change('D', 'm7', [2, 'D3 C4 | F5'], [0.5, '| E5'], [0.5, '| D5'], [1, 'A2 | C5'])],
  [change('G', '7', [1, 'G2 F3 | B4'], [0.5, '| D5'], [1.5, '| F5'], [1, 'D3 | D5'])],
  [change('C', 'maj7', [2.5, 'C3 B3 | E5'], [0.5, '| D5'], [1, 'G2 | B4'])],
  [change('F', 'maj7', [2, 'F2 E3 | A4'], [1, '| C5'], [1, 'C3 | E5'])],
  [change('B', 'm7b5', [2, 'B2 A3 | D5']), change('E', '7', [1.5, 'E2 D3 | G#4'], [0.5, '| B4'])],
  [change('E', '7', [1.5, 'E2 B2 | D5'], [0.5, '| B4'], [1, 'E3 | G#4'], [1])],

  ...ferryOpening(),
  [change('A', 'm7', [0.5, 'A2 G3 | C5'], [0.5, '| B4'], [1, '| A4'], [2, 'E3 | E5'])],
  [change('D', 'm7', [1.5, 'D3 C4 | F5'], [0.5, '| E5'], [1, 'A2 | D5'], [1, '| A4'])],
  [change('B', 'm7b5', [1, 'B2 A3 | F4'], [1, '| D4']), change('E', '7', [0.5, 'E2 D3 | B4'], [1.5, '| G#4'])],
  [change('A', 'm6', [3, 'A2 F#3 | A4'], [1])],
], [
  section('A · Offbeat opening', 1, 8),
  section('B · Relative-major answer', 9, 16),
  section('A′ · Return and cadence', 17, 24),
]);

const clayCourtyard = chartScore('Clay Courtyard', 'A sixteen-bar head in C minor over 2–3 son clave. Odd bars take the two-side. Even bars take the three-side.', 106, 'Cm', '4/4', 'son', [
  [change('C', 'm7', [1, 'C3 Bb3 |'], [1, '| Eb4'], [1, 'G2 | G4'], [0.5, '| Ab4'], [0.5, '| G4'])],
  [change('C', 'm7', [1.5, 'C3 Bb3 | Bb4'], [1.5, 'G2 | G4'], [1, 'C3 | Eb4'])],
  [change('F', 'm7', [0.5, 'F2 Eb3 |'], [0.5, '| Ab4'], [1, '| C5'], [1.5, 'C3 | Eb5'], [0.5, '| C5'])],
  [change('G', '7', [1.5, 'G2 F3 | B4'], [1.5, 'D3 | D5'], [1, 'G2 | F5'])],
  [change('C', 'm7', [0.5, 'C3 Bb3 | Eb5'], [0.5, '| D5'], [1, '| C5'], [1, 'G2 | G4'], [1, '| Bb4'])],
  [change('Ab', 'maj7', [1.5, 'Ab2 G3 | C5'], [1.5, 'Eb3 | Bb4'], [1, 'Ab2 | G4'])],
  [change('D', 'm7b5', [1, 'D3 C4 | F4'], [1, '| Ab4']), change('G', '7', [1, 'G2 F3 | B4'], [1, '| D5'])],
  [change('C', 'm6', [1.5, 'C3 A3 | C5'], [1.5, 'G2 | G4'], [1, 'C3 | Eb4'])],

  [change('Eb', 'maj7', [1.5, 'Eb3 D4 | G4'], [0.5, '| Bb4'], [1, 'Bb2 | D5'], [0.5, '| F5'], [0.5, '| Eb5'])],
  [change('Ab', 'maj7', [1.5, 'Ab2 G3 | C5'], [1.5, 'Eb3 | Eb5'], [1, 'Ab2 | G5'])],
  [change('F', 'm7', [1, 'F2 Eb3 |'], [1, '| Ab4'], [1, 'C3 | C5'], [1, '| Eb5'])],
  [change('Bb', '7', [1.5, 'Bb2 Ab3 | D5'], [1.5, 'F3 | Bb4'], [1, 'Bb2 | Ab4'])],
  [change('Eb', 'maj7', [1, 'Eb3 D4 | G4'], [0.5, '| Bb4'], [0.5, '| C5'], [1, 'Bb2 | D5'], [1, '| Bb4'])],
  [change('F', 'm7', [1.5, 'F2 Eb3 | Ab4'], [1.5, 'C3 | C5'], [1, 'F2 | Eb5'])],
  [change('D', 'm7b5', [1, 'D3 C4 | F5'], [1, '| Eb5']), change('G', '7', [1, 'G2 F3 | D5'], [1, '| B4'])],
  [change('C', 'm6', [1.5, 'C3 A3 | C5'], [1.5, 'G2 | G4'], [1, 'C3 | C5'])],
], [
  section('A · Call in C minor', 1, 8),
  section('B · Rising answer and return', 9, 16),
]);

function northboundOpening() {
  return [
    [change('D', 'm7', [1, 'D3 C4 | A4'], [2 / 3, '| F4'], [1 / 3, '| G4'], [1, 'A2 | B4'], [1, '| A4'])],
    [change('D', 'm7', [2, 'D3 C4 | D5'], [1, 'A2 | C5'], [1, '| A4'])],
  ];
}

function northboundFirstFour() {
  return [
    ...northboundOpening(),
    [change('G', '7', [1, 'G2 F3 | B4'], [1, '| D5'], [1.5, 'D3 | F5'], [0.5, '| D5'])],
    [change('E', 'm7', [2, 'E3 D4 | G4'], [1, 'B2 | B4'], [1, '| D5'])],
  ];
}

const northbound = chartScore('Northbound', 'A thirty-two-bar modal swing head. D Dorian frames a bridge that opens on A♭ major with a raised fourth and moves through G minor on its way back.', 122, 'Dm', '4/4', 'swing', [
  ...northboundFirstFour(),
  [change('C', 'maj7', [2, 'C3 B3 | E5'], [1, 'G2 | D5'], [1, '| B4'])],
  [change('G', '7', [1, 'G2 F3 | D5'], [1, '| A4'], [2, 'D3 | B4'])],
  [change('D', 'm7', [1, 'D3 C4 | F4'], [2 / 3, '| A4'], [1 / 3, '| C5'], [1, 'A2 | B4'], [1, '| G4'])],
  [change('D', 'm6', [2, 'D3 B3 | A4'], [1, 'F3 | D4'], [1])],

  ...northboundOpening(),
  [change('G', '7', [1, 'G2 F3 | B4'], [2 / 3, '| D5'], [1 / 3, '| E5'], [1, 'D3 | F5'], [1, '| E5'])],
  [change('E', 'm7', [1.5, 'E3 D4 | D5'], [0.5, '| B4'], [2, 'B2 | G4'])],
  [change('C', 'maj7', [1, 'C3 B3 | G4'], [1, '| B4'], [2, 'G2 | D5'])],
  [change('A', 'm7', [2, 'A2 G3 | E5'], [1, 'E3 | C5'], [1, '| B4'])],
  [change('G', '7', [1, 'G2 F3 | A4'], [1, '| B4'], [2, 'D3 | D5'])],
  [change('D', 'm6', [2, 'D3 B3 | F4'], [1, 'A2 | E4'], [1])],

  [change('Ab', 'maj7', [1, 'Ab2 G3 | C5'], [1, '| D5'], [2, 'Eb3 | Eb5'])],
  [change('Ab', 'maj7', [2, 'Ab2 G3 | G5'], [1, 'Eb3 | F5'], [1, '| D5'])],
  [change('Bb', '7', [1, 'Bb2 Ab3 | F5'], [1, '| D5'], [2, 'F3 | C5'])],
  [change('Ab', 'maj7', [2, 'Ab2 G3 | Eb5'], [1, 'Eb3 | D5'], [1, '| C5'])],
  [change('G', 'm7', [1, 'G2 F3 | Bb4'], [1, '| D5'], [2, 'D3 | E5'])],
  [change('C', '7', [1, 'C3 Bb3 | G4'], [2 / 3, '| Bb4'], [1 / 3, '| D5'], [1, 'G2 | E5'], [1, '| D5'])],
  [change('G', 'm7', [1, 'G2 F3 | Bb4'], [1, '| A4']), change('C', '7', [1, 'C3 Bb3 | G4'], [1, '| E4'])],
  [change('A', 'm7', [2, 'A2 G3 | E4'], [1, 'E3 | G4'], [1])],

  ...northboundFirstFour(),
  [change('C', 'maj7', [1, 'C3 B3 | E5'], [2 / 3, '| G5'], [1 / 3, '| E5'], [1, 'G2 | D5'], [1, '| B4'])],
  [change('E', 'm7', [1, 'E3 D4 | D5'], [1, '| B4'], [1, 'B2 | G4'], [1, '| E4'])],
  [change('G', '7', [1, 'G2 F3 | G4'], [1, '| B4']), change('D', 'm7', [1, 'D3 C4 | A4'], [1, '| F4'])],
  [change('D', 'm6', [3, 'D3 B3 | D4'], [1])],
], [
  section('A · Dorian opening', 1, 8),
  section('A′ · Second statement', 9, 16),
  section('B · A♭ and G minor', 17, 24),
  section('A″ · Return and close', 25, 32),
]);

function neonHook() {
  return [change('E', 'm7', [0.75, 'E2 |'], [0.25, '| G4'], [0.5, 'B2 | B4'], [0.5],
    [0.75, 'E3 | D5'], [0.25, '| B4'], [1, 'D3 | G4'])];
}

const neonSteps = chartScore('Neon Steps', 'A sixteen-bar jazz-funk head in E minor. Listen for the last sixteenth of beat 1, the paired upper notes in the middle, and a short final band hit.', 100, 'Em', '4/4', 'funk', [
  neonHook(),
  [change('E', 'm7', [0.5, 'E2 | E4'], [0.25], [0.25, '| G4'], [1, 'B2 | A4'], [0.5, 'D3 |'], [0.5, '| B4'], [0.5, 'E3 | D5'], [0.5])],
  [change('A', '7', [1, 'A2 G3 | C#5'], [0.5, '| B4'], [0.5, '| A4'], [0.75, 'E3 | G4'], [0.25, '| E4'], [1])],
  [change('E', 'm7', [0.5, 'E2 D3 | G4 B4'], [0.5], [1, 'B2 | E4'], [0.5, 'D3 | G4'], [0.5, '| F#4'], [1, 'E3 | E4'])],

  neonHook(),
  [change('E', 'm7', [0.5, 'E2 | E4'], [0.25], [0.25, '| G4'], [1, 'B2 | B4'], [0.5, 'D3 |'], [0.5, '| A4'], [0.5, 'E3 | G4'], [0.5])],
  [change('D', '7', [1, 'D3 C4 | F#4'], [0.5, '| A4'], [0.5, '| C5'], [1, 'A2 | D5'], [1])],
  [change('B', '7', [1, 'B2 A3 | D#5'], [0.5, '| B4'], [0.5, '| A4'], [1, 'F#3 | F#4'], [1])],

  [change('C', 'maj7', [0.5, 'C3 B3 | E5 G5'], [0.5], [1.5, '| B4 E5'], [0.5, 'G2 | D5'], [1, '| C5'])],
  [change('B', 'm7', [0.5, 'B2 A3 | D5 F#5'], [0.5], [1.5, '| A4 D5'], [0.5, 'F#3 | C#5'], [1, '| B4'])],
  [change('A', 'm7', [0.5, 'A2 G3 | C5 E5'], [0.5], [1.5, '| G4 C5'], [0.5, 'E3 | B4'], [1, '| A4'])],
  [change('B', '7', [0.5, 'B2 A3 | D#5 F#5'], [0.5], [1, 'F#3 | B4'], [1, '| A4'], [1])],

  neonHook(),
  [change('A', '7', [0.75, 'A2 G3 |'], [0.25, '| C#5'], [1, '| B4'], [0.5, 'E3 | A4'], [0.5, '| G4'], [1, '| E4'])],
  [change('B', '7', [0.75, 'B2 A3 | F#4'], [0.25, '| A4'], [1, 'F#3 | B4'], [0.5, 'B2 | A4'], [0.5, '| F#4'], [1, 'F#3 | D#4'])],
  [change('E', 'm7', [1, 'E2 D3 | G3 B3 E4'], [3])],
], [
  section('A · Sixteenth-note hook', 1, 4),
  section('A′ · Dominant reply', 5, 8),
  section('B · Paired upper notes', 9, 12),
  section('C · Hook and cutoff', 13, 16),
]);

export const setGrooves = [
  {
    id: 'set-night-ferry', track: 'repertoire', title: 'Perform “Night Ferry,” a minor-key bossa nova', minutes: 25,
    summary: 'Play a twenty-four-bar A–B–A′ head with an offbeat opening, a contrasting passage in the relative major and a half-diminished ii–V leading back to A minor.',
    explanation: [
      'Let the low A speak before the tune. In bar 1 the first right-hand E5 arrives on the and of 1, drops a fourth to B4 and stays there until C5 enters on the and of 3. Keep those eighth subdivisions even. Bar 9 changes register, harmony and timing together. Its E4 starts on beat 1 and lasts two beats over Cmaj7. Compare the two openings on piano, then sing them over the bass alone.',
      'In the middle eight, A7 points to Dm7 and G7 points back to Cmaj7. The Dm7 is easy to find by ear if you sing the C♯ in bar 10 first. Bars 17–20 restore the opening four measures. The last phrase takes its own route through Dm7 and B half-diminished. In bar 23 the melody settles on G♯ over E7 before rising to A4 on the last downbeat. Release the final Am6 on beat 4.',
    ],
    example: nightFerry,
    steps: ['Loop bars 1–2 and enter after the bass with straight eighths. Switch to bars 9–10 and sing the new downbeat entrance one octave lower.', 'Play only the roots through bars 9–16. Sing the thirds of A7 and E7 to hear where each dominant wants to go.', 'Record the full head at 108 bpm. Compare bars 1 and 17, then listen for the G♯–A resolution and the shared final release.'],
    check: 'Play all twenty-four bars from memory, keep both opening E5 entries on the and of 1, and land the final A4 with the bass before releasing on beat 4.',
    reading: { 'wp-latin-piano': 'Lesson 6, More Brazilian Styles, Samba and Bossa Nova', 'levine-theory': 'Chapter 19, Memorizing a Tune', 'omt-cadence': 'Tonicizing scale degrees and cadences in minor' },
    scoreChecks: [
      chartQuestion('What happens immediately after the bass starts bar 1?', ['The melody waits an eighth, then drops from E5 to B4', 'The melody starts with the bass and climbs from E4 to G4', 'A half-note C5 fills beats 1 and 2', 'The upper line waits two full beats before playing B4'], 'The upper staff is silent for the first eighth. E5 enters on the and of 1 and falls a perfect fourth to B4 on beat 2.', 1, 2),
      chartQuestion('Which upper pitch over the A bass in bar 10 identifies the chord leading toward D minor?', ['C♯5, the major third of A7', 'C5, the minor third of A', 'B4, the ninth of A', 'F5, the third of the following D minor'], 'Bar 10 opens with C♯5 over A and G. The next downbeat brings a D bass and F5 in the tune.', 9, 11),
      chartQuestion('How does the melody return after the pause at the end of bar 16?', ['Low A enters first in bar 17, then E5 on the and of 1', 'E4 enters on bar 17 beat 1 and lasts two beats', 'G♯4 repeats alone on bar 17 beat 1', 'A4 enters an eighth before the new A bass'], 'The last quarter of bar 16 is silent. The new A-minor bar restores the delayed E5 from the first statement.', 16, 17),
      chartQuestion('Which two upper notes carry the final dominant into the tonic?', ['G♯4 rises to A4', 'G4 rises to A4', 'B4 falls directly to A4', 'F4 falls to E4'], 'Bar 23 changes to E7 on beat 3. B4 is followed by G♯4, which stays until the final A4 arrives over Am6.', 23, 24),
    ],
  },
  {
    id: 'set-clay-courtyard', track: 'repertoire', title: 'Perform “Clay Courtyard” across two-sided son clave', minutes: 24,
    summary: 'Place a C-minor head around a 2–3 son-clave reference and keep its direction through a higher-register answering section.',
    explanation: [
      'Clap two bars before playing. In this arrangement the rim strikes 2 and 3 in each odd bar, followed by 1, the and of 2, and 4 in the next even bar. The tune meets both two-side strokes in bar 1 with E♭4 and G4, then adds two more notes around beat 4. In bar 2 the descending B♭–G–E♭ lands exactly on all three strokes of the other side. The written piano part lets you sing that relationship even with the backing muted.',
      'Bar 9 opens the answering section over E♭maj7. On the next three-side, C–E♭–G ascends above A♭maj7 using the same placements as the earlier descent. Keep counting pairs through the split change in bar 15. Its G7 arrives on beat 3 with D5, and B4 on beat 4 leads up to the C-minor downbeat. In the last bar the upper C5, G4 and C5 meet the three-side once more.',
    ],
    example: clayCourtyard,
    steps: ['Clap the two-bar rim pattern for four cycles. Sing the opening seven melody attacks across bars 1–2, counting where the line joins each side.', 'Loop bars 9–10. Play the bass roots with your left hand and sing the ascending three-side answer before adding the right hand.', 'Record the final four bars with the band. Check the G7 on bar 15 beat 3 and the three final upper attacks against the rim.'],
    check: 'Play sixteen bars without reversing the clave direction, place all three upper attacks in bars 2 and 10 with the reference, and land the last C5 on beat 4.',
    reading: { 'wp-latin-piano': 'Lesson 3, More Cuban Clave-Based Styles, Clave and Rhythmic Elements', 'levine-piano': 'Chapter 20, Salsa and Latin Jazz, son clave directions on p. 208' },
    scoreChecks: [
      chartQuestion('Which upper notes share the two-side strokes on beats 2 and 3 of the opening bar?', ['E♭4 then G4', 'G4 then A♭4', 'B♭4 then G4', 'C4 then E♭4'], 'The bass begins the first beat alone. E♭ and G enter on the next two quarters before the added beat-4 notes.', 1, 2),
      chartQuestion('Which three pitches does the melody place on 1, the and of 2, and 4 in bar 4?', ['B4, D5 and F5', 'A♭4, C5 and E♭5', 'C5, B♭4 and G4', 'D5, F5 and A♭5'], 'The three-side G7 bar has two dotted quarters and a quarter in the upper part. B, D and F give the third, fifth and seventh.', 3, 4),
      chartQuestion('What does the right hand build on the three-side in bar 10?', ['An ascending C-minor triad over an A♭ bass', 'A descending A♭ major triad over an E♭ bass', 'An ascending G7 arpeggio over a C bass', 'A single held E♭ across all three strokes'], 'C5, E♭5 and G5 form a C-minor triad. Against A♭ they supply the third, fifth and major seventh of the charted chord.', 9, 10),
      chartQuestion('How does the end of bar 15 point to the opening of bar 16?', ['B4 rises a semitone to C5 as G7 resolves to Cm6', 'B♭4 rises a whole step to C5 over a fixed G bass', 'F5 falls a semitone to E5 over C7', 'D5 continues unchanged onto the C-minor downbeat'], 'G7 occupies beats 3 and 4. Its last melody note is B natural, which rises to C over the new C bass.', 15, 16),
    ],
  },
  {
    id: 'set-northbound', track: 'repertoire', title: 'Navigate the modal bridge of “Northbound”', minutes: 27,
    summary: 'Keep a thirty-two-bar swing form oriented by its Dorian hook, the raised fourth over A♭ and a shorter G-Dorian passage before the return.',
    explanation: [
      'The opening melody turns through A–F–G–B–A. Its late G falls on the final triplet part of beat 2, giving B natural a clear landing on beat 3. B is the Dorian sixth above D. Across bars 3–6 the bass visits G, E and C while the tune continues to draw on the same D-Dorian pitches. For a solo chorus, sing that opening turn and use the changing roots to hear its notes in different roles.',
      'Start the bridge separately at bar 17. The bass settles on A♭ while the upper C–D–E♭ introduces D natural, its Lydian raised fourth. In bar 21 the bass drops to G and the melody states B♭–D–E, giving G minor a natural sixth of its own. The short Am7 bar before the return leaves beat 4 open. Bar 25 restores the D bass and the exact opening hook. After the final Dm6 releases, leave the fourth beat empty.',
    ],
    example: northbound,
    steps: ['Play bars 1–4 with a quarter-note click. Sing the B natural on bar 1 beat 3, then keep singing it against G7 and Em7 to hear its changing function.', 'Isolate bars 17–24. Alternate the first two bars of the bridge with bar 21 and name D over A♭, then E over G.', 'Play the entire thirty-two-bar head at 122 bpm. Record a second pass with the page covered for bars 16–25 and compare both bridge entrances.'],
    check: 'Locate bars 1, 17, 21 and 25 from memory, retain the opening swing placement on its return and identify both characteristic bridge tones by ear.',
    reading: { santisi: 'Chapter 16, Modal Melody and Harmony, Creating a Modal Melody and Using Modes in Improvisation, pp. 73–76', 'levine-theory': 'Chapter 3, Major Scale Harmony, p. 33', 'omt-swing': 'The basic swing groove and swing ratios' },
    scoreChecks: [
      chartQuestion('Which melody note on beat 3 of bar 1 identifies the natural sixth above D?', ['B4', 'B♭4', 'G4', 'A4'], 'After F4 and its late G4, the melody lands on B natural. Measured from D this is the Dorian major sixth.', 1, 2),
      chartQuestion('Which note in the bridge’s opening C–D–E♭ figure gives A♭ its Lydian color?', ['D5, the raised fourth', 'C5, the major third', 'E♭5, the fifth', 'G5, the major seventh'], 'The fourth degree of A♭ major is D♭. The written D natural sounds a semitone above it between C and E♭.', 17, 18),
      chartQuestion('Which melody pitch is held for beats 3–4 over the new G-minor bass in bar 21?', ['E5, the natural sixth', 'E♭5, the minor sixth', 'D5, the fifth', 'F5, the minor seventh'], 'The line begins B♭4–D5, then sustains E natural as a half note. The left hand has already established G minor.', 20, 21),
      chartQuestion('Which pitches identify the return of the opening hook at bar 25?', ['A4–F4–G4–B4–A4', 'C5–D5–E♭5–G5–F5', 'A4–F4–G4–B♭4–A4', 'D5–C5–A4–G4–F4'], 'After the rest at the end of bar 24, the original D bass and five-note right-hand turn return together. B natural lands on beat 3.', 24, 25),
    ],
  },
  {
    id: 'set-neon-steps', track: 'repertoire', title: 'Lock the funk hook and cutoff in “Neon Steps”', minutes: 23,
    summary: 'Play a compact sixteenth-note hook in E minor, answer it in upper dyads and cue an exact final release with the rhythm section.',
    explanation: [
      'Count bar 1 as “one-e-and-a.” The low E starts the beat and the right-hand G4 waits for its last sixteenth. B4 follows on beat 2. Listen for the same late-sixteenth gesture just before beat 4, where the melody moves from B4 to G4. Bars 5 and 13 repeat the entire bar. Keep those three statements at the same tempo even when the space after the short upper attacks feels unusually wide.',
      'In bars 9–11 the roots C, B and A support a descending set of upper dyads. Each first grip is followed by an eighth rest before the second grip enters on beat 2. This texture makes the return to a single-note hook in bar 13 audible. Bar 15 aims its last D♯4 up into E4. The final Em7 has just one quarter of sound. Release both hands on beat 2 and count the three silent beats with the band.',
    ],
    example: neonSteps,
    steps: ['Play bars 1, 5 and 13 back to back. Tap four sixteenths on beat 1 and place G4 on the last tap each time.', 'Record bars 9–12 pedal-free. Compare the release of every first upper dyad with the space before the beat-2 answer.', 'Loop bars 13–16, then perform the head once through. Listen for the final D♯–E resolution and a completely clear beat-2 cutoff.'],
    check: 'Make the three hook entrances coincide with the final sixteenth of beat 1 and leave all of beats 2–4 silent in the last bar.',
    reading: { 'wp-head-hunters': 'Head Hunters, listen to the interlocking keyboard and bass parts on Chameleon', santisi: 'Chapter 5, Syncopation, pp. 19–20, and chapter 6, Comping in Rhythm, p. 22' },
    scoreChecks: [
      chartQuestion('When does the right-hand G4 enter over the first low E?', ['On the last sixteenth of beat 1', 'On the downbeat with the bass', 'On the and of beat 1', 'On the last sixteenth of beat 2'], 'The lower E takes three sixteenths before G4 sounds. The following B4 has already arrived by beat 2.', 1, 2),
      chartQuestion('How do the first upper dyads of bars 9, 10 and 11 move?', ['E5–G5, then D5–F♯5, then C5–E5', 'E5–G5, then E5–A5, then F5–A5', 'C5–E5, then D5–F♯5, then E5–G5', 'B4–E5, then A4–D5, then G4–C5'], 'The first grip descends above the bass roots C–B–A. B4–E5 and its two following transpositions are the second grips of those measures.', 9, 11),
      chartQuestion('Which note changes from the B-minor downbeat grip in bar 10 to the B7 downbeat grip in bar 12?', ['D5 rises to D♯5 while F♯5 remains', 'F♯5 lowers to F5 while D5 remains', 'B4 rises to C5 while A4 remains', 'G5 falls to F♯5 while E5 remains'], 'Both downbeats have the same B2–A3 lower shell. Raising the upper D to D♯ gives B7 its major third.', 10, 12),
      chartQuestion('How does the band finish after the last D♯4 in bar 15?', ['The upper E4 lands with Em7 on beat 1 and everyone releases on beat 2', 'E4 waits until beat 2 and fills the rest of the bar', 'The final Em7 is sustained for all four beats', 'D♯4 is repeated over the final E bass until beat 4'], 'The written Em7 has a one-quarter attack followed by a three-quarter rest. D♯4 resolves upward into its top E4.', 15, 16),
    ],
  },
];
