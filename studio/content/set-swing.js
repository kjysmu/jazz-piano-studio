import { change, chartScore, section, chartQuestion } from './set-chart.js';

// These two values form one quarter-note beat and sound as the outer eighths of a triplet.
const long = 2 / 3;
const short = 1 / 3;

function newsprintOpening() {
  return [
    [change('Bb', '6', [1, 'Bb2 G3 |'], [long, '| F4'], [short, '| G4'], [1, 'F3 | D5'], [1, '| Bb4'])],
    [change('G', 'm7', [2, 'G2 F3 | A4'], [long, '| Bb4'], [short, '| A4'], [1, 'D3 | F4'])],
    [change('C', 'm7', [1, 'C3 Bb3 | Eb4'], [long, '| G4'], [short, '| Bb4'], [2, 'G2 | C5'])],
    [change('F', '7', [2, 'F2 Eb3 | A4'], [1, 'C3 | G4'], [1])],
  ];
}

const newsprint = chartScore('Newsprint', 'A 32-bar AABA head in B-flat. A one-beat piano shell launches each A. The bridge opens in E-flat with longer melody notes.', 152, 'Bb', '4/4', 'swing', [
  ...newsprintOpening(),
  [change('D', 'm7', [1, 'D3 C4 | F4'], [long, '| A4'], [short, '| C5'], [1, 'A2 | D5'], [1, '| A4'])],
  [change('G', '7', [2, 'G2 F3 | B4'], [1, 'D3 | D5'], [1, '| F5'])],
  [change('C', 'm7', [1, 'C3 Bb3 | Eb5'], [1, '| G4']), change('F', '7', [long, 'F2 Eb3 | C5'], [short, '| Bb4'], [1, '| A4'])],
  [change('Bb', '6', [2, 'Bb2 G3 | Bb4']), change('F', '7', [1, 'F2 Eb3 | C5'], [1, '| A4'])],

  ...newsprintOpening(),
  [change('Eb', 'maj7', [2, 'Eb3 D4 | G4'], [long, '| Bb4'], [short, '| C5'], [1, 'Bb2 | D5'])],
  [change('Eb', 'm6', [2, 'Eb3 C4 | Gb4'], [1, 'Bb2 | Bb4'], [1, '| C5'])],
  [change('Bb', '6/F', [1, 'F2 Bb2 | G4 D5'], [1, '| Bb4']), change('F', '7', [1, 'F2 Eb3 | A4'], [1, '| C5'])],
  [change('Bb', '7', [2, 'Bb2 Ab3 | D5'], [1, 'F3 | C5'], [1, '| Bb4'])],

  [change('Eb', 'maj7', [3, 'Eb3 D4 | G5'], [1, '| F5'])],
  [change('Eb', 'maj7/D', [2, 'D3 Bb3 | Eb5'], [1, '| D5'], [1, 'Bb2 | Bb4'])],
  [change('D', 'm7b5', [1, 'D3 C4 | Ab4'], [1, '| F4'], [2, 'Ab2 | C5'])],
  [change('G', '7b9', [2, 'G2 F3 | B4'], [long, '| D5'], [short, '| F5'], [1, 'D3 | Ab5'])],
  [change('C', 'm7', [2, 'C3 Bb3 | G5'], [1, '| Eb5'], [1, 'G2 | C5'])],
  [change('Eb', 'm6', [2, 'Eb3 C4 | Gb4'], [1, '| Bb4'], [1, 'Bb2 | Eb5'])],
  [change('Bb', '6/F', [2, 'F2 Bb2 | G4 D5']), change('G', 'm7', [1, 'G2 F3 | Bb4'], [1, '| A4'])],
  [change('C', 'm7', [1, 'C3 Bb3 | G4'], [1, '| Eb4']), change('F', '7', [1, 'F2 Eb3 | A4'], [1])],

  ...newsprintOpening(),
  [change('D', 'm7', [1, 'D3 C4 | F4'], [long, '| A4'], [short, '| C5'], [1, 'A2 | D5'], [1, '| F5'])],
  [change('G', '7', [1, 'G2 F3 | D5'], [1, '| B4'], [long, 'D3 | G4'], [short, '| A4'], [1, '| B4'])],
  [change('C', 'm7', [1, 'C3 Bb3 | Eb5'], [1, '| D5']), change('F', '7', [1, 'F2 Eb3 | C5'], [1, '| A4'])],
  [change('Bb', '6', [3, 'Bb2 F3 | D4 G4 Bb4'], [1])],
], [
  section('A · First edition', 1, 8),
  section('A · Second ending', 9, 16),
  section('B · Bridge in E-flat', 17, 24),
  section('A · Closing chorus phrase', 25, 32),
]);

function copperCall() {
  return [change('Eb', '7', [long, 'Eb2 Db3 |'], [short, '| G4'], [1, '| Bb4'], [long, 'Bb2 | Db5'], [short, '| C5'], [1, '| Bb4'])];
}

const copperWire = chartScore('Copper Wire', 'A twelve-bar riff blues in E-flat. The answer at IV raises the call a fourth, and a two-hit tonic sign-off closes the shuffle.', 104, 'Eb', '4/4', 'shuffle', [
  copperCall(),
  [change('Eb', '7', [1, 'Eb2 Db3 | G4'], [1], [long, 'Bb2 | Gb4'], [short, '| G4'], [1, '| Eb4'])],
  copperCall(),
  [change('Eb', '7', [2, 'Eb2 Db3 | Bb4'], [long, 'Bb2 | G4'], [short, '| Bb4'], [1, '| Db5'])],

  [change('Ab', '7', [long, 'Ab2 Gb3 |'], [short, '| C5'], [1, '| Eb5'], [long, 'Eb3 | Gb5'], [short, '| F5'], [1, '| Eb5'])],
  [change('Ab', '7', [1, 'Ab2 Gb3 | C5'], [1], [long, 'Eb3 | B4'], [short, '| C5'], [1, '| Ab4'])],
  [change('Eb', '7', [1, 'Eb2 Db3 | Bb3 Eb4 G4'], [1], [long, 'Bb2 | Bb4'], [short, '| C5'], [1, '| Db5'])],
  [change('Eb', '7', [1, 'Eb2 Db3 | C5'], [1, '| Bb4'], [1, 'Bb2 | G4'], [1])],

  [change('Bb', '7', [1, 'Bb2 Ab3 | D5'], [long, '| F5'], [short, '| Ab5'], [1, 'F3 | F5'], [1, '| D5'])],
  [change('Ab', '7', [long, 'Ab2 Gb3 | Gb5'], [short, '| Eb5'], [1, '| C5'], [1, 'Eb3 | Ab4'], [1, '| Gb4'])],
  [change('Eb', '7', [long, 'Eb2 Db3 | Gb4'], [short, '| G4'], [1, '| Bb4'], [1, 'Bb2 | G4'], [1, '| Eb4'])],
  [change('Eb', '6', [1, 'Eb2 C3 | G3 Bb3 Eb4'], [1], [1, 'Eb2 Bb2 | G3 C4 Eb4'], [1])],
], [
  section('Call · Stay on I', 1, 4),
  section('Answer · IV and I', 5, 8),
  section('V–IV and sign-off', 9, 12),
]);

const switchyard = chartScore('Switchyard', 'Sixteen bars of bop swing in G. The head uses a wide opening drop, two half-bar changes and a short rest before its final phrase.', 164, 'G', '4/4', 'swing', [
  [change('G', 'maj7', [long, 'G2 F#3 | B4'], [short, '| D5'], [1, '| F#4'], [long, 'D3 | G4'], [short, '| A4'], [1, '| B4'])],
  [change('B', 'm7', [1, 'B2 A3 | D5'], [long, '| C#5'], [short, '| B4'], [1, 'F#3 | A4'], [1, '| F#4'])],
  [change('E', 'm7', [long, 'E3 D4 | G4'], [short, '| B4'], [1, '| D5'], [1, 'B2 | G5'], [1, '| F#5'])],
  [change('A', '7', [1, 'A2 G3 | E5'], [long, '| G5'], [short, '| E5'], [1, 'E3 | B4'], [1, '| C#5'])],

  [change('A', 'm7', [1, 'A2 G3 | C5'], [long, '| E5'], [short, '| G5'], [1, 'E3 | E5'], [1, '| C5'])],
  [change('D', '7', [long, 'D3 C4 | A4'], [short, '| C5'], [1, '| F#4'], [1, 'A2 | A4'], [1, '| D5'])],
  [change('G', 'maj7', [2, 'G2 F#3 | B4'], [long, 'D3 | A4'], [short, '| G4'], [1, '| E4'])],
  [change('C#', 'm7b5', [1, 'C#3 B3 | E4'], [1, '| G4']), change('F#', '7b9', [1, 'F#2 E3 | A#4'], [1, '| G4'])],

  [change('B', 'm7', [long, 'B2 A3 | F#4'], [short, '| A4'], [1, '| D5'], [long, 'F#3 | C#5'], [short, '| B4'], [1, '| A4'])],
  [change('E', '7', [1, 'E3 D4 | G#4'], [1, '| B4'], [long, 'B2 | D5'], [short, '| B4'], [1, '| G#4'])],
  [change('A', 'm7', [long, 'A2 G3 | A4'], [short, '| C5'], [1, '| E5'], [1, 'E3 | G5'], [1, '| E5'])],
  [change('D', '7', [long, 'D3 C4 | F#5'], [short, '| E5'], [1, '| D5'], [1, 'A2 | A4'], [1])],

  [change('E', 'm7', [long, 'E3 D4 | B4'], [short, '| D5'], [1, '| G4'], [long, 'B2 | A4'], [short, '| B4'], [1, '| D5'])],
  [change('A', '7', [1, 'A2 G3 | C#5'], [1, '| E5'], [long, 'E3 | G5'], [short, '| E5'], [1, '| C#5'])],
  [change('A', 'm7', [long, 'A2 G3 | C5'], [short, '| B4'], [1, '| A4']), change('D', '7', [long, 'D3 C4 | C5'], [short, '| A4'], [1, '| F#4'])],
  [change('G', '6/9', [3, 'G2 D3 | A3 B3 E4 G4'], [1])],
], [
  section('A · Opening leap', 1, 4),
  section('B · Turn toward B minor', 5, 8),
  section('C · Answer in B minor', 9, 12),
  section('A′ · Descent home', 13, 16),
]);

function lastTrainOpening() {
  return [
    [change('F', '6', [2, 'F2 D3 | C5'], [long, '| A4'], [short, '| G4'], [1, 'C3 | F4'])],
    [change('D', 'm7', [3, 'D3 C4 | A4'], [1, '| F4'])],
    [change('G', 'm7', [1, 'G2 F3 | Bb4'], [1, '| A4'], [2, 'D3 | G4'])],
    [change('C', '7', [2, 'C3 Bb3 | E4'], [1, '| G4'], [1])],
  ];
}

function lastTrainTag() {
  return [
    [change('G', 'm7', [2, 'G2 F3 | Bb4'], [long, '| A4'], [short, '| G4'], [1, 'D3 | D4'])],
    [change('C', '7', [2, 'C3 Bb3 | G4'], [1, '| F4'], [1, 'G2 | E4'])],
  ];
}

const lastTrain = chartScore('Last Train Home', 'A thirty-two-bar swing closer in F. The last eight measures introduce a two-bar tag, echo it once, then hold and release the final tonic together.', 108, 'F', '4/4', 'swing', [
  ...lastTrainOpening(),
  [change('A', 'm7', [2, 'A2 G3 | C5'], [1, '| B4'], [1, 'E3 | A4'])],
  [change('D', '7b9', [2, 'D3 C4 | F#4'], [long, '| A4'], [short, '| C5'], [1, 'A2 | Eb5'])],
  [change('G', 'm7', [1, 'G2 F3 | D5'], [1, '| Bb4']), change('C', '7', [1, 'C3 Bb3 | G4'], [1, '| E4'])],
  [change('F', '6', [3, 'F2 D3 | A4'], [1, '| C5'])],

  [change('Bb', 'maj7', [3, 'Bb2 A3 | F5'], [1, '| D5'])],
  [change('Bb', 'maj7/A', [2, 'A2 F3 | F5'], [1, '| D5'], [1, 'F3 | C5'])],
  [change('G', 'm7', [2, 'G2 F3 | Bb4'], [1, '| D5'], [1, '| F5'])],
  [change('C', '7', [1, 'C3 Bb3 | E5'], [long, '| G5'], [short, '| F5'], [2, 'G2 | E5'])],
  [change('D', 'm7', [2, 'D3 C4 | F5'], [1, '| E5'], [1, 'A2 | D5'])],
  [change('Eb', '7', [2, 'Eb3 Db4 | G4'], [1, '| Bb4'], [1, 'Bb2 | Db5'])],
  [change('F', 'maj7/A', [2, 'A2 E3 | C5']), change('G', 'm7', [1, 'G2 F3 | Bb4'], [1, '| A4'])],
  [change('C', '7', [2, 'C3 Bb3 | G4'], [1, '| E4'], [1])],

  ...lastTrainOpening(),
  [change('Bb', 'maj7', [2, 'Bb2 A3 | D5'], [1, '| C5'], [1, 'F3 | Bb4'])],
  [change('Bb', 'm6', [2, 'Bb2 G3 | Db5'], [1, '| C5'], [1, 'F3 | Bb4'])],
  [change('F', '6/C', [2, 'C3 A3 | A4']), change('C', '7', [1, 'C3 Bb3 | G4'], [1, '| E4'])],
  [change('F', '6', [3, 'F2 D3 | F4'], [1])],

  [change('D', 'm7', [2, 'D3 C4 | A4'], [long, '| F4'], [short, '| E4'], [1, 'A2 | D4'])],
  [change('G', '7', [2, 'G2 F3 | B3'], [1, '| D4'], [1, 'D3 | F4'])],
  ...lastTrainTag(),
  ...lastTrainTag(),
  [change('F', '6', [2, 'F2 D3 | A4'], [1, '| G4'], [1, 'C3 | F4'])],
  [change('F', '6/9', [3, 'F2 C3 | G3 A3 D4 F4'], [1])],
], [
  section('A · Opening call', 1, 8),
  section('B · Higher answer', 9, 16),
  section('A′ · Return through minor iv', 17, 24),
  section('C · Set up the tag', 25, 28),
  section('Tag · Echo and release', 29, 32),
]);

export const setSwing = [
  {
    id: 'set-newsprint', track: 'repertoire', title: 'Perform “Newsprint”', minutes: 32,
    summary: 'Memorize a medium-up B-flat AABA head and distinguish its three A endings from the longer-breathed E-flat bridge.',
    explanation: [
      'Bar 1 begins with the left hand alone. Sing F–G on the long and short parts of beat 2, then jump up to D on beat 3 and settle on B-flat. This four-bar opening returns at bars 9 and 25. The first ending puts F7 on the second half of bar 8 to launch the next A. The second ending starts differently in bars 13–14. Over an E-flat bass, the melody’s G falls to G-flat as the harmony changes from major seventh to minor sixth. B-flat7 then leads you into the bridge.',
      'Use the three-beat G5 in bar 17 as your bridge landmark. The head has climbed into a higher register over E-flat major, and the longer notes give the ride cymbal room to speak. The G7 flat ninth in bar 20 briefly reaches A-flat5 before G5 lands over C minor. Leave beat 4 of bar 24 empty before the original opening returns. In bars 31–32, A4 over F7 rises a half step to the closing B-flat4, which releases with both hands on beat 4.'
    ],
    example: newsprint,
    steps: ['Sing the four-bar opening without accompaniment. Add the one-beat left-hand shell and place each of the three A entrances from a count-in.', 'Start directly at bars 5, 13 and 29. Play to each eight-bar boundary and identify the chord that follows it. Then rehearse the bridge once without the melody, using bass roots and thirds.', 'At a comfortable tempo play one complete head, one chorus of improvisation and the head again. Raise the tempo toward 152 only after both bridge entrances and the last cutoff land together.'],
    check: 'Complete the 32-bar head without losing a section, enter all three A melodies on beat 2, sustain the bridge’s opening note for three beats and leave the last quarter silent.',
    reading: { terefenko: 'Workbook chapter 22, The AABA Song Form', 'levine-theory': 'Chapters 17 and 19, song form and memorizing a tune', 'omt-swing': 'Swing eighth-note placement and the basic groove' },
    scoreChecks: [
      chartQuestion('Which upper notes lead into the first D5, and where does that D arrive?', ['F4 then G4, with D5 on beat 3', 'G4 then F4, with D5 on beat 2', 'A4 then B-flat4, with D5 on beat 4', 'F4 then A4, with D5 on beat 1'], 'There is a full beat of left hand before F and G divide beat 2. D5 is the next quarter-note attack.', 1, 2),
      chartQuestion('Which change in the right-hand downbeat distinguishes the two E-flat-root measures?', ['G4 becomes G-flat4', 'D5 becomes D-flat5', 'B-flat4 becomes B4', 'A4 becomes A-flat4'], 'The melody begins bar 13 on the major third of E-flat. It begins bar 14 on the minor third over the same bass root.', 13, 14),
      chartQuestion('How long does the high opening note of the bridge sound before the melody moves down to F5?', ['Three quarter beats', 'Two quarter beats', 'One quarter beat', 'Four quarter beats'], 'The first bridge note is a dotted-half G5. F5 takes the remaining beat of bar 17.', 17, 18),
      chartQuestion('What happens after the last A4 of the dominant bar?', ['It rises to B-flat4 and both hands leave beat 4 silent', 'It falls to G4 and the bass continues alone on beat 4', 'It stays as A4 for a full final measure', 'It rises to C5 and is released on beat 3'], 'Bar 31 ends on A4. The final B-flat chord, with B-flat4 at the top, lasts three beats and is followed by a quarter rest.', 31, 32)
    ]
  },
  {
    id: 'set-copper-wire', track: 'repertoire', title: 'Play “Copper Wire”', minutes: 24,
    summary: 'Lock a late-entry riff to an E-flat shuffle, move it to IV and cue two short tonic hits at the end of twelve bars.',
    explanation: [
      'Count the shuffle beat in three parts. On beat 1 of bar 1, the left-hand E-flat and D-flat occupy the first two parts. The right-hand G enters on the third part. B-flat lands on beat 2, D-flat and C share beat 3, and B-flat finishes on 4. The call returns in bar 3 and moves up a perfect fourth in bar 5. The altered register lets you follow the answer even while the rhythm stays identical.',
      'The tonic stays for the whole opening four-bar phrase. A-flat7 takes bars 5–6, then the band returns to E-flat7. At the start of the closing phrase, B-flat7 in bar 9 moves down a whole step to A-flat7 in bar 10. Let the G-flat-to-G inflection in bar 11 announce the last tonic. Bar 12 contains two E-flat6 attacks, each one beat long, with silence on 2 and 4. Give the players a visible cutoff if you take the head as an ending.'
    ],
    example: copperWire,
    steps: ['Speak the first beat as three syllables and clap only its last one. Add G4 to that clap, then play the complete bar twice without rushing the next B-flat.', 'Trade the E-flat riff and its A-flat answer with another player. Keep their rhythm identical and check the D-flat and G-flat seventh colors in the upper register.', 'Loop the full chorus twice with the shuffle backing. Improvise once with only the riff rhythm, then return to the head and make the two closing releases audible.'],
    check: 'Play all twelve bars at 104 bpm, place the first right-hand note on the final triplet subdivision of beat 1 and release both closing hits after one quarter each.',
    reading: { 'wp-shuffle': 'Jazz shuffle and the quarter-note bass pulse', 'omt-blues': 'Basic blues form and the V–IV closing phrase', terefenko: 'Workbook chapter 9, The Blues' },
    scoreChecks: [
      chartQuestion('When does the first right-hand note enter relative to the opening bass?', ['On the last triplet subdivision of beat 1', 'Together on beat 1', 'On the middle triplet subdivision of beat 1', 'On beat 2'], 'The opening shell lasts two thirds of a quarter. G4 enters in the remaining third before the B-flat on beat 2.', 1, 1),
      chartQuestion('Which high note starts beat 3 in the first A-flat answer, and what is it above A-flat?', ['G-flat5, the minor seventh', 'G5, the major seventh', 'F5, the major sixth', 'E-flat5, the perfect fifth'], 'The first answering measure puts G-flat5 on beat 3 before F5. G-flat supplies the seventh of A-flat7.', 5, 5),
      chartQuestion('Which root route is written at the beginnings of the first two bars of the closing four-bar phrase?', ['B-flat followed by A-flat', 'A-flat followed by B-flat', 'E-flat followed by A-flat', 'C followed by F'], 'The lower staff opens bar 9 on B-flat2 and bar 10 on A-flat2, the V and IV roots in E-flat.', 9, 10),
      chartQuestion('On which pulses do both hands release into notated rests in the last bar?', ['Beats 2 and 4', 'Beats 1 and 3', 'Only beat 3', 'The last third of every beat'], 'The tonic is attacked on beats 1 and 3 for one quarter each. Each attack is followed by a full quarter rest.', 12, 12)
    ]
  },
  {
    id: 'set-switchyard', track: 'repertoire', title: 'Play “Switchyard”', minutes: 28,
    summary: 'Navigate an angular sixteen-bar bop head in G, with half-bar harmonic switches into B minor and back into home.',
    explanation: [
      'Play the first three upper notes slowly. B4 and D5 share beat 1, then F-sharp4 arrives on beat 2. The drop from D5 to F-sharp4 is a minor sixth. That register change is the sound to keep as the tempo rises. Bar 4 ends on C-sharp5 over A7 and bar 5 answers with C natural above Am7. The two notes occupy neighboring keys but belong to two distinct chords.',
      'Only bars 8 and 15 divide their harmony at beat 3. The first takes C-sharp half-diminished to F-sharp7 flat nine before the Bm7 arrival. Its A-sharp and G are the third and flat ninth of the dominant. The G on beat 4 falls to F-sharp4 at the next downbeat. The second switch takes Am7 to D7 in bar 15. Its last F-sharp rises to G4 in the final six-nine voicing. Keep the bass changes on the beat while the right-hand pairs swing around them.'
    ],
    example: switchyard,
    steps: ['Practice the opening long–short B–D followed by the downward leap. Set the two hands separately, then repeat the complete four-bar phrase at a tempo where F-sharp4 lands cleanly.', 'Play bars 7–9 with just bass and melody, then bars 14–16. Sing G–F-sharp at the first arrival and F-sharp–G at the second before filling the inner voices.', 'Play one chorus as written and improvise a second chorus using a wide leap only at four-bar phrase openings. Return to the head and keep bars 8 and 15 in the correct half-bar slots.'],
    check: 'Perform a sixteen-bar head at a steady tempo, accurately place both beat-3 chord changes and make the opposing semitone arrivals into bars 9 and 16.',
    reading: { terefenko: 'Workbook chapter 15, Bebop, and chapter 21, Phrase Models', berkman: 'Chapter 3, secondary dominants and related ii minor-seven chords', 'levine-theory': 'Chapter 6, From Scales to Music' },
    scoreChecks: [
      chartQuestion('What interval does the melody cross from the last note of beat 1 to the first note of beat 2?', ['A descending minor sixth', 'An ascending minor sixth', 'A descending perfect fourth', 'An ascending major third'], 'The short D5 on the end of beat 1 drops to F-sharp4 on beat 2, eight semitones lower.', 1, 1),
      chartQuestion('Which bass and melody pair announces the second half of bar 8?', ['F-sharp2 with A-sharp4', 'C-sharp3 with E4', 'B2 with F-sharp4', 'F-sharp2 with A4'], 'The first two beats belong to C-sharp half-diminished. Beat 3 places A-sharp, the new dominant third, above F-sharp2.', 8, 8),
      chartQuestion('Where does the last upper G4 in the first split bar resolve?', ['Down a semitone to F-sharp4 over B minor', 'Up a whole step to A4 over B minor', 'Up a semitone to G-sharp4 over E7', 'Down a fourth to D4 over G major'], 'Read across the barline. G4, the flat ninth of F-sharp7, moves to F-sharp4 above the new B bass.', 8, 9),
      chartQuestion('Which note ends the final dominant and which note tops the closing tonic?', ['F-sharp4 then G4', 'C5 then D5', 'A4 then B4', 'B4 then G4'], 'The D7 half of bar 15 ends on its third, F-sharp4. The final G6/9 chord places G4 at the top.', 15, 16)
    ]
  },
  {
    id: 'set-last-train', track: 'repertoire', title: 'Close the set with “Last Train Home”', minutes: 30,
    summary: 'Shape a lyrical swing head in F, echo its two-bar tag exactly once and bring the band to a measured final release.',
    explanation: [
      'The opening call holds C5 for the first two beats before A4–G4 shares beat 3 and F4 arrives on 4. Give the long note as much attention as the short ones. At bar 9 the upper note rises to F5 over B-flat; it returns on the next downbeat while the bass descends to A. Bars 17–20 bring back the original opening. The change from B-flat major in bar 21 to B-flat minor sixth in bar 22 lowers the first melody note from D5 to D-flat5.',
      'The closing eight bars use a literal echo. Dm7 and G7 in bars 25–26 lead to a Gm7–C7 figure in bars 27–28. Play that entire two-bar figure once more in bars 29–30, including the low D4 that closes the Gm7 measure. After the second C7, A4–G4–F4 settles the melody in bar 31. Hold the last F6/9 through beat 3 of bar 32 and release on 4 so every player can hear where the set ends.'
    ],
    example: lastTrain,
    steps: ['Sing the opening four bars, then the bridge entrance on F5. Keep the long notes in time and let the descending bass in bars 9–10 carry their motion.', 'Rehearse bars 21–24 with just the bass and the top note. Hear D natural become D-flat, then play the two half-bar chords in bar 23.', 'Lead a head, a solo chorus, and a closing head. On the final return, cue the tag echo before bar 29 and give a single release on beat 4 of bar 32.'],
    check: 'Complete the 32-bar closer, play the two-bar tag exactly twice in succession and leave the final beat silent with the band.',
    reading: { 'levine-theory': 'Chapters 17–19, song form, lead sheets and memorizing tunes', berkman: 'Chapter 4, jazz cadences and turnarounds', 'berklee-course': 'Solo piano arranging, introductions and endings' },
    scoreChecks: [
      chartQuestion('Which upper pitch follows the two-beat opening C5, and on which beat does it enter?', ['A4 on beat 3', 'G4 on beat 2', 'F4 on beat 3', 'A4 on beat 4'], 'The opening half-note C ends at beat 3. A begins the long–short A–G pair and F follows on beat 4.', 1, 1),
      chartQuestion('What happens to the downbeat melody when the lower B-flat repeats across bars 21–22?', ['D5 becomes D-flat5', 'F5 becomes E5', 'C5 becomes B4', 'B-flat4 becomes B4'], 'The upper downbeats give the major third and then the minor third of the repeated B-flat root.', 21, 22),
      chartQuestion('What relationship do the last two measures of this four-bar excerpt have to its first two?', ['They repeat the same pitches, rhythms and bass roots', 'They repeat the line a whole step higher', 'They keep the rhythm and exchange the two chords', 'They omit the G-minor measure and hold C7'], 'Bars 29–30 echo bars 27–28 exactly, including B-flat–A–G–D over G minor and G–F–E over C7.', 27, 30),
      chartQuestion('How do the hands finish the last measure?', ['Both sustain three beats and release on beat 4', 'The right hand releases on 3 and the bass on 4', 'Both hold for four beats with no written rest', 'Both play short attacks on beats 1 and 3'], 'The final F6/9 is a dotted-half chord on both staves. A quarter rest fills the fourth beat.', 31, 32)
    ]
  }
];
