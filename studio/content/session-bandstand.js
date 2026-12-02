import { example, hit } from './score-study.js';

export const sessionBandstandSources = [
  { id: 'sb-ride', type: 'web', title: 'Essential Elements for Jazz Ensemble · Drum Set', author: 'Hal Leonard', detail: 'The drum-set sample demonstrates a basic swing ride pattern and its relationship to the quarter-note bass line.', url: 'https://www.halleonard.com/dealers/bin/PromoBandOrchestraEejazzsampler.pdf' },
  { id: 'sb-pompe', type: 'web', title: 'Secrets of Gypsy Jazz / Swing Rhythm (La Pompe Manouche)', author: 'Denis Chang', detail: 'The guitarist demonstrates the sound and articulation of rhythm guitar in jazz manouche.', url: 'https://www.youtube.com/watch?v=ea4TSaSeRjU' },
  { id: 'sb-morton', type: 'web', title: 'The Spanish Tinge', author: 'Jelly Roll Morton and Alan Lomax · University of Michigan Press', detail: 'In this 1938 piano demonstration, hear how Morton keeps the left-hand pattern under New Orleans Blues and La Paloma while changing the right-hand phrasing.', url: 'https://www.fulcrum.org/concern/file_sets/r781wj417' },
  { id: 'sb-chart-navigation', type: 'web', title: 'Jumps and markers', author: 'MuseScore Studio Handbook', detail: 'The handbook distinguishes the segno, the instruction to jump to the coda, and the coda destination.', url: 'https://handbook.musescore.org/notation/repeats/jumps-and-markers' },
];

function question(prompt, choices, explanation) {
  return { prompt, choices, explanation };
}

// Each bracketed entry gives a duration in quarters and the written left and right hands.
function bar(label, ...entries) {
  return entries.map(([beats, hands = '|'], index) => hit(index === 0 ? label : '', beats, hands));
}

function piece(title, description, bpm, key, meter, measures) {
  return example(title, description, bpm, measures.flat(), { key, meter });
}

// The lead sheet and accompaniment share one sequence of actual chord changes.
function change(root, quality, ...entries) {
  const label = root.replace('b', '♭').replace('#', '♯') + quality;
  return { root, quality, events: bar(label, ...entries) };
}

function completeHead(title, description, bpm, key, feel, measures, sections) {
  const events = measures.flatMap((measure) => measure.flatMap((chord) => chord.events));
  const bars = measures.map((measure) => measure.map((chord) => [
    chord.root,
    chord.quality,
    chord.events.reduce((total, event) => total + event.beats, 0),
  ]));
  return example(title, description, bpm, events, { key, meter: '4/4', sections, band: { feel, bars } });
}

function windowSeatOpening() {
  return [
    [change('D', 'maj7', [0.5, 'D3 C#4 |'], [1, '| F#4'], [0.5, '| A4'], [1.5, 'A2 | B4'], [0.5, '| A4'])],
    [change('B', 'm7', [1.5, 'B2 A3 | F#4'], [0.5, '| D4'], [1, 'F#3 | E4'], [1, '| F#4'])],
  ];
}

const windowSeat = completeHead('Window Seat', 'Sixteen bars of bossa in D. The first two bars return at bar 9, then the second phrase takes a different harmonic route.', 104, 'D', 'bossa', [
  ...windowSeatOpening(),
  [change('E', 'm7', [1, 'E3 D4 | G4'], [0.5, '| B4'], [1.5, '| D5'], [1, 'B2 | B4'])],
  [change('A', '7', [0.5, 'A2 G3 |'], [1, '| C#5'], [0.5, '| B4'], [1, 'E3 | G4'], [1, '| E4'])],
  [change('F#', 'm7', [1.5, 'F#2 E3 | A4'], [0.5, '| C#5'], [1, 'C#3 | E5'], [1, '| C#5'])],
  [change('B', '7', [2, 'B2 A3 | D#5'], [1, 'F#3 | B4'], [1, '| A4'])],
  [change('E', 'm7', [1, 'E3 D4 | G4'], [1, '| B4']), change('A', '7', [1.5, 'A2 G3 | C#5'], [0.5, '| B4'])],
  [change('D', 'maj7', [2, 'D3 C#4 | A4'], [1, 'A2 | F#4'], [1])],
  ...windowSeatOpening(),
  [change('G', 'maj7', [1.5, 'G2 F#3 | B4'], [0.5, '| D5'], [1, 'D3 | F#5'], [1, '| E5'])],
  [change('G', 'm6', [1.5, 'G2 E3 | Bb4'], [0.5, '| D5'], [1, 'D3 | E5'], [1, '| D5'])],
  [change('F#', 'm7', [2, 'F#2 E3 | C#5'], [1, '| A4'], [1, '| F#4'])],
  [change('B', '7', [0.5, 'B2 A3 | D#4'], [1, '| F#4'], [0.5, '| A4'], [2, 'F#3 | B4'])],
  [change('E', 'm7', [1, 'E3 D4 | G4'], [1, '| B4']), change('A', '7', [1, 'A2 G3 | C#5'], [1, '| E5'])],
  [change('D', '6', [3, 'D3 B3 | D5'], [1])],
], [
  { name: 'A · First statement', firstBar: 1, lastBar: 8 },
  { name: 'A′ · Return and new ending', firstBar: 9, lastBar: 16 },
]);

function locksmithHook() {
  return [change('F', '7', [1, 'F2 Eb3 | A4'], [2 / 3, '| C5'], [1 / 3, '| Bb4'], [1, 'C3 | A4'], [1, '| F4'])];
}

const locksmith = completeHead('The Locksmith', 'A twelve-bar jazz blues in F with a quick IV, a diminished passing chord and two written chords in each turnaround bar.', 108, 'F', 'swing', [
  locksmithHook(),
  [change('Bb', '7', [1, 'Bb2 Ab3 | D4'], [1, '| F4'], [1, 'F3 | Ab4'], [1, '| F4'])],
  locksmithHook(),
  [change('F', '7', [2, 'F2 Eb3 | C5'], [2 / 3, '| A4'], [1 / 3, '| Bb4'], [1, '| C5'])],
  [change('Bb', '7', [1, 'Bb2 Ab3 | D5'], [2 / 3, '| F5'], [1 / 3, '| Eb5'], [1, 'F3 | D5'], [1, '| Bb4'])],
  [change('B', 'dim7', [2, 'B2 Ab3 | D5'], [1, 'F3 | F5'], [1, '| D5'])],
  [change('F', '7', [1, 'F2 Eb3 | A4'], [1, '| C5'], [1, 'C3 | F5'], [1, '| Eb5'])],
  [change('D', '7', [1, 'D3 C4 | D5'], [2 / 3, '| F#5'], [1 / 3, '| E5'], [1, 'A2 | C5'], [1, '| A4'])],
  [change('G', 'm7', [1, 'G2 F3 | Bb4'], [1, '| D5'], [1, 'D3 | F5'], [1, '| D5'])],
  [change('C', '7', [2, 'C3 Bb3 | E5'], [1, 'G2 | D5'], [1, '| Bb4'])],
  [change('F', '7', [1, 'F2 Eb3 | A4'], [1, '| F4']), change('D', '7', [1, 'D3 C4 | F#4'], [1, '| A4'])],
  [change('G', 'm7', [1, 'G2 F3 | Bb4'], [1, '| A4']), change('C', '7', [2 / 3, 'C3 Bb3 | G4'], [1 / 3, '| E4'], [1, '| C4'])],
], [
  { name: 'Opening · Quick IV', firstBar: 1, lastBar: 4 },
  { name: 'Answer · Passing diminished', firstBar: 5, lastBar: 8 },
  { name: 'Cadence and turnaround', firstBar: 9, lastBar: 12 },
]);

export const sessionBandstand = [
  {
    id: 'session-window-seat-bossa', track: 'repertoire', title: 'Perform “Window Seat,” a sixteen-bar bossa', minutes: 24,
    summary: 'Memorize a straight-eighth head in D, keep its offbeat entrance intact and cue the new ending in the second eight.',
    explanation: [
      'The bass begins bar 1 alone. Sing F♯ on the and of 1, then A on the and of 2, B on 3 and A on the and of 4. The same two-bar opening returns at bars 9–10. Give the entrance a little space and keep the eighth subdivisions even. In rehearsal the bassist can take the low notes while the pianist plays the upper part.',
      'The two eights diverge at bar 11. Gmaj7 supports melody B4. The next measure keeps the same bass root but changes B to B♭ and places E in the shell of Gm6. Bar 15 has two chords, Em7 for beats 1–2 and A7 for 3–4. The melody rises to the tonic D5 in the last bar, then the whole piano part releases on beat 4.',
    ],
    example: windowSeat,
    steps: ['Play the first two bars with just voice and bass. Count every eighth before singing the first F♯.', 'Start directly at bar 9, locate Gm6 in bar 12 and play through the two-chord measure and final release.', 'Record one complete head with the bossa backing. Compare the pickup timing at bars 1 and 9 and mark one attack to refine on the next take.'],
    check: 'Perform all sixteen bars without restarting, play the opening F♯ on the and of 1 both times and leave beat 4 of bar 16 silent.',
    reading: { 'wp-latin-piano': 'Brazilian piano styles, bossa nova and samba', 'levine-theory': 'Chapter 19, Memorizing a Tune' },
    scoreChecks: [
      question('How do the melody and harmony announce the change from bar 11 to bar 12?', ['B4 falls to B♭4 as Gmaj7 turns into Gm6', 'F♯4 rises to G4 as D changes to A7', 'C♯5 resolves to D5 over two D chords', 'The G root moves down to F♯ while B4 stays'], 'The bass remains on G. The head changes its downbeat third from B natural to B♭, while E supplies the sixth in the new minor harmony.'),
      question('Which chord and melody pitch arrive together on beat 3 of bar 15?', ['A7 with C♯5', 'Em7 with B4', 'D6 with D5', 'Gm6 with B♭4'], 'Em7 takes the first two beats. A7 enters with C♯, its major third, and the line continues up to E before the last D.'),
    ],
  },
  {
    id: 'session-locksmith-blues', track: 'repertoire', title: 'Play “The Locksmith,” a twelve-bar F blues', minutes: 24,
    summary: 'Perform a complete swing head with a quick move to IV, a passing diminished chord and a four-chord turnaround.',
    explanation: [
      'Learn the first phrase as a call that returns in bar 3. B♭7 appears as early as bar 2 and returns for the full answer at bar 5. There the opening hook moves from A–C–B♭–A–F to D–F–E♭–D–B♭. Keep its long–short pair together on beat 2. B°7 in bar 6 moves the bass from B♭ to B while D and F remain available to the melody.',
      'The last phrase begins with Gm7 and C7 for a bar each. Bars 11–12 compress F7, D7, Gm7 and C7 into two beats apiece. The F♯ on beat 3 of bar 11 identifies the D7 and leads into the next G minor chord. The chart finishes on C7 to point back to the opening. For a final take, agree to add a tonic after the written chorus.',
    ],
    example: locksmith,
    steps: ['Sing the five-note hook over F7, then over B♭7. Play just those two bars while tapping quarter notes.', 'Rehearse bars 8–12 with roots alone. Say the four turnaround chords out loud on beats 1 and 3.', 'Play the head, improvise a chorus, and bring the head back. Compare the placement of your two beat-2 swing pairs in bars 1 and 5.'],
    check: 'Play two complete twelve-bar passes, bring IV in on bar 2 and perform all four turnaround changes at their written two-beat spacing.',
    reading: { 'omt-blues': 'Jazz blues and turnaround progressions', 'levine-theory': 'Chapter 10, The Blues' },
    scoreChecks: [
      question('Which chord carries D5 and F5 over a B bass in bar 6?', ['B diminished seventh', 'B♭ dominant seventh', 'D minor seventh', 'G minor seventh'], 'B, D, F and A♭ spell B°7. In the written bar the left hand supplies B and A♭ before F returns in the bass.'),
      question('How does the written turnaround occupy bars 11 and 12?', ['F7–D7, then Gm7–C7, two beats per chord', 'F7 for bar 11, then C7 for bar 12', 'B♭7–B°7, then F7–D7, two beats per chord', 'Gm7–C7, then F7 held for four beats'], 'The bass roots fall on beats 1 and 3 in both bars. The last C7 sets up the F7 at the beginning of the next chorus.'),
    ],
  },
];

function rideBar(shell, answerInTheGap) {
  return answerInTheGap
    ? bar('', [1 / 3, 'D3 |'], [2 / 3, '| ' + shell], [2 / 3, 'D3 |'], [1 / 3, 'D3 |'], [1, 'D3 |'], [2 / 3, 'D3 |'], [1 / 3, 'D3 | ' + shell])
    : bar('', [1, 'D3 |'], [2 / 3, 'D3 |'], [1 / 3, 'D3 | ' + shell], [1, 'D3 |'], [2 / 3, 'D3 |'], [1 / 3, 'D3 |']);
}

function guitarBar(label, root, fifth, grip) {
  return bar(label, [0.5, root + ' | ' + grip], [0.5], [0.25, '| ' + grip], [0.75],
    [0.5, fifth + ' | ' + grip], [0.5], [0.25, '| ' + grip], [0.75]);
}

sessionBandstand.push(
  {
    id: 'session-ride-skip', track: 'rhythm', title: 'Place a chord against the ride cymbal’s skip note', minutes: 16,
    summary: 'Use a pitched cue for the drummer’s ride pattern and compare landing with a skip note to playing in a space inside the beat.',
    explanation: [
      'Repeated D3 on the lower staff represents a ride cymbal. Tap every quarter and notice the extra attack on the last triplet part of beats 2 and 4. Bar 1 puts F4–C5 exactly on the first of those late strokes. Spoken slowly, the placement is “two-trip-LET.” The recording uses even triplet subdivisions to make the two positions reproducible.',
      'Bar 2 gives the piano two different jobs. Its first chord enters on the middle triplet part of beat 1, between ride attacks. Its last chord joins the late stroke of beat 4. Bars 3–4 repeat the comparison with F–B above the same pitched drum cue. Ask a drummer to play the lower pattern and hear how a different ride articulation changes its feel.',
    ],
    example: piece('Inside the ride beat', 'The lower D is a keyboard stand-in for the ride. The upper staff shows only the comping responses.', 82, 'C', '4/4', [
      rideBar('F4 C5', false), rideBar('F4 C5', true), rideBar('F4 B4', false), rideBar('F4 B4', true),
    ]),
    steps: ['Play or tap only the ride rhythm. Say the three parts of beats 2 and 4 out loud.', 'Record the lower part alone, then comp the first two bars over it. Check one shared attack and one attack between strokes.', 'Repeat with a drummer or a new ride recording. Keep the placement audible first at 82 bpm, then ten beats faster.'],
    check: 'Play four bars with the ride pulse steady and locate both a shared skip-note attack and the independent middle triplet entry.',
    reading: { 'sb-ride': 'Drum-set sample, basic swing ride and quarter-note bass', 'omt-swing': 'The basic swing groove and swing ratios' },
    scoreChecks: [
      question('Where does the only right-hand chord in bar 1 meet the lower pattern?', ['On the last triplet part of beat 2', 'On beat 2 itself', 'On the middle triplet part of beat 1', 'On the last triplet part of beat 4'], 'The left D starts beat 2 and returns two thirds of a quarter later. F–C enters on that return.'),
      question('Which right-hand entrance in bar 2 falls between two lower D attacks?', ['The middle triplet part of beat 1', 'The late skip on beat 4', 'The downbeat of bar 2', 'The downbeat of bar 3'], 'The first D lasts a third of a beat before the upper chord enters alone. At the end of bar 2 both parts attack together.'),
    ],
  },
  {
    id: 'session-rhythm-guitar-releases', track: 'rhythm', title: 'Match the release of a rhythm guitar', minutes: 16,
    summary: 'Adapt the four-beat pulse of jazz manouche rhythm guitar to piano by distinguishing bass-supported strokes from clipped chord answers.',
    explanation: [
      'Listen to Denis Chang demonstrate la pompe, then use this keyboard reduction to practice its contrast of weight and release. Every beat has a chord. On 1 and 3 bass and chord sound for an eighth. On 2 and 4 the upper chord lasts a sixteenth, followed by three sixteenths of space. Release from the keys with the pedal up.',
      'In bar 2 G and D take the two bass positions while B♭–D–E supplies Gm6 above. In bar 3 A and E occupy the same positions under G–C♯–E. Try one take with all the releases equal and a second with the written durations. With a guitarist present, compare how well the two instruments leave space after beats 2 and 4.',
    ],
    example: piece('Four short strokes', 'The bass alternates root and fifth. Count four equal quarter beats while the chord releases vary.', 96, 'Dm', '4/4', [
      guitarBar('Dm6', 'D3', 'A2', 'F4 A4 B4'), guitarBar('Gm6', 'G2', 'D3', 'Bb3 D4 E4'),
      guitarBar('A7', 'A2', 'E3', 'G3 C#4 E4'), guitarBar('Dm6', 'D3', 'A2', 'F4 A4 B4'),
    ]),
    steps: ['Tap the four attacks with the recording and sing the bass only on 1 and 3.', 'Play one bar pedal-free, releasing the even-numbered strokes after one sixteenth. Keep the following downbeats in place.', 'Record the two durations against steady quarters. Compare them with the attack and decay in the guitar demonstration.'],
    check: 'Keep sixteen quarter-note entrances in time, give beats 2 and 4 their written shorter release and identify the two bass notes in the dominant bar.',
    reading: { 'sb-pompe': 'Denis Chang’s demonstration of rhythm guitar attack and release', santisi: 'Chapter 6, Comping in Rhythm, pp. 22–28' },
    scoreChecks: [
      question('Which strokes have a sixteenth of chord and three sixteenths of rest in the Gm6 bar?', ['Beats 2 and 4', 'Beats 1 and 3', 'All four quarter beats', 'Only beat 3'], 'The bass-supported first and third strokes last an eighth. The two upper-hand-only strokes release earlier.'),
      question('Which bass pair gives bar 3 its root–fifth motion?', ['A2 followed by E3', 'G2 followed by D3', 'D3 followed by A2', 'E3 followed by B3'], 'A7 begins with A2 under the grip, then E3 sounds on beat 3 as the alternate bass.'),
    ],
  },
  {
    id: 'session-habanera-tresillo', track: 'rhythm', title: 'Hear the bass difference between tresillo and habanera', minutes: 16,
    summary: 'Compare two early-jazz bass treatments on an eight-sixteenth grid and identify the single extra attack.',
    explanation: [
      'Count each 2/4 bar as “one-e-and-a, two-e-and-a.” The bass in bars 1–2 attacks on slots 1, 4 and 7. Its space divides into 3+3+2 sixteenths, a tresillo. In his Library of Congress sessions Jelly Roll Morton played early-jazz examples associated with what he called the Spanish tinge. This original pair of patterns gives the bass rhythm a close-up.',
      'In bars 3–4 keep slots 1, 4 and 7 and insert another attack on slot 5, the second quarter beat. The durations become 3+1+2+2, the habanera rhythm used here. Compare the E♭ bars directly. The extra G3 and B♭4 sound together on beat 2 of bar 3. The final B♭ bass still enters on the and of 2.',
    ],
    example: piece('One attack inside the tresillo', 'Read two bars of tresillo and then the same two roots with the added habanera attack.', 76, 'Eb', '2/4', [
      bar('E♭', [0.75, 'Eb2 | G4'], [0.75, 'Bb2 |'], [0.5, 'Bb2 | G4']),
      bar('A♭', [0.75, 'Ab2 | C5'], [0.75, 'Eb3 |'], [0.5, 'Eb3 | C5']),
      bar('E♭', [0.75, 'Eb2 | G4'], [0.25, 'Bb2 |'], [0.5, 'G3 | Bb4'], [0.5, 'Bb2 | G4']),
      bar('A♭', [0.75, 'Ab2 | C5'], [0.25, 'Eb3 |'], [0.5, 'C3 | Eb5'], [0.5, 'Eb3 | C5']),
    ]),
    steps: ['Clap eight sixteenths and accent 1, 4 and 7. Tap the two main beats with your foot.', 'Play bar 1 followed by bar 3. Say “two” as the extra G3 appears in the habanera.', 'Record both patterns on a single bass pitch. Have another player identify which one has four attacks before adding the written harmony.'],
    check: 'Alternate the two patterns for eight bars and preserve the placements of the three shared attacks across every change.',
    reading: { 'sb-morton': 'The Spanish Tinge, Morton’s comparison of New Orleans Blues and La Paloma', terefenko: 'Workbook chapter 2, Jazz Rhythm, rhythmic dictation' },
    scoreChecks: [
      question('Which sixteenth slot does the bass add in bar 3 compared with bar 1?', ['Slot 5, the start of beat 2', 'Slot 3, the and of beat 1', 'Slot 6, the e of beat 2', 'Slot 8, the a of beat 2'], 'The three shared attacks are on 1, 4 and 7. Adding slot 5 divides the second group of three into one plus two.'),
      question('Which two notes mark the new attack together in the first habanera bar?', ['G3 and B♭4', 'E♭2 and G4', 'B♭2 and G4', 'C3 and E♭5'], 'On beat 2 of bar 3 the bass moves to G3 and the upper part plays B♭4. The C3–E♭5 version occurs a bar later.'),
    ],
  },
);

sessionBandstand.push(
  {
    id: 'session-double-time-feel', track: 'rhythm', title: 'Enter double-time feel without shortening the form', minutes: 17,
    summary: 'Compare two takes of ii–V with a twice-as-active bass and upper line while both chords retain their original length.',
    explanation: [
      'First the bass enters on beats 1 and 3 while the upper line plays quarters. Fm7 lasts four quarter beats in bar 1 and B♭7 lasts four in bar 2. Bars 3–4 cover the very same harmonies. There the bass attacks on every quarter and the upper part makes eight equal attacks per bar. The written comparison isolates how twice the surface activity can change the felt pace.',
      'Track the lower notes of bar 4 as B♭–D–F–A♭. They spell B♭7 for the full measure, and the E♭6 downbeat still arrives at bar 5. Give the rhythm section one clear cue before changing feel and keep the time between consecutive downbeats the same. A soloist can continue longer notes through the busier texture.',
    ],
    example: piece('Two gears on ii–V', 'Keep the quarter click constant through the two arrangements and the final E♭ chord.', 80, 'Eb', '4/4', [
      bar('Fm7', [1, 'F2 | Ab4'], [1, '| G4'], [1, 'C3 | F4'], [1, '| Eb4']),
      bar('B♭7', [1, 'Bb2 | D4'], [1, '| F4'], [1, 'F3 | Ab4'], [1, '| F4']),
      bar('Fm7', [0.5, 'F2 | Ab4'], [0.5, '| C5'], [0.5, 'G2 | G4'], [0.5, '| Ab4'],
        [0.5, 'Ab2 | F4'], [0.5, '| G4'], [0.5, 'C3 | Eb4'], [0.5, '| F4']),
      bar('B♭7', [0.5, 'Bb2 | D4'], [0.5, '| F4'], [0.5, 'D3 | G4'], [0.5, '| Ab4'],
        [0.5, 'F3 | F4'], [0.5, '| D4'], [0.5, 'Ab3 | C4'], [0.5, '| D4']),
      bar('E♭6', [4, 'Eb3 C4 | G4']),
    ]),
    steps: ['Tap through four beats per bar and play only the roots of the two ii–V statements.', 'Play the lower staff and compare the two attacks in bar 2 with the four in bar 4.', 'Record both statements over a steady click. Keep the recording going through a full-measure E♭ arrival and check each change against the downbeats.'],
    check: 'Move between the two feels at 80 bpm, give each ii and V four beats and land together on the fifth downbeat.',
    reading: { terefenko: 'Workbook chapter 2, Jazz Rhythm', santisi: 'Chapter 7, Walking Bass Lines, pp. 29–32' },
    scoreChecks: [
      question('Which lower notes fill the more active B♭7 measure in bar 4?', ['B♭2–D3–F3–A♭3', 'B♭2–F3 only', 'F2–G2–A♭2–C3', 'E♭3–G3–B♭3–C4'], 'The four quarter-beat bass attacks spell root, third, fifth and minor seventh of B♭7.'),
      question('How long does Fm7 last in each version of the progression?', ['One four-quarter bar in both', 'Four beats first and two beats second', 'Two beats first and four beats second', 'Two full measures in both'], 'The density doubles between bars 1 and 3. Their next B♭7 downbeats remain one whole bar away.'),
    ],
  },
  {
    id: 'session-drum-fill-cue', track: 'rhythm', title: 'Leave a fill to the drummer and catch the landing', minutes: 16,
    summary: 'Read the rhythm of a drum fill from a lower-staff piano cue and come back in with the ensemble.',
    explanation: [
      'Treat the lower notes that run across the ends of bars 2 and 4 as a drummer’s toms, represented by piano pitches. Bar 2 has two uncluttered beats for the fill. The piano plays its last chord on beat 1 and releases well before the four eighths D3–F3–G3–A3 begin on beat 3. Low G and the upper chord land together in bar 3.',
      'The second fill begins earlier. In bar 4 its six eighth notes run from beat 2 to the barline. Leave the full three beats to its contour, even though the upper staff’s previous response might tempt you to add another chord. The final Gm6 attack makes a clear ensemble target on the next 1.',
    ],
    example: piece('Catch the kit on one', 'The short lower eighth-note runs are pitched drum cues. The upper chords are the piano part.', 90, 'Gm', '4/4', [
      bar('Gm7', [1, 'G2 | Bb3 D4 F4'], [0.5], [0.5, '| Bb3 D4'], [1, 'D3 |'], [1, '| F4']),
      bar('D7', [1, 'D2 | C4 F#4 A4'], [1], [0.5, 'D3 |'], [0.5, 'F3 |'], [0.5, 'G3 |'], [0.5, 'A3 |']),
      bar('Gm7', [2, 'G2 | Bb3 D4 F4'], [1, 'D3 |'], [1, '| F4']),
      bar('D7', [1, 'D2 | C4 F#4 A4'], [0.5, 'A3 |'], [0.5, 'G3 |'], [0.5, 'F3 |'], [0.5, 'D3 |'], [0.5, 'F3 |'], [0.5, 'A3 |']),
      bar('Gm6', [3, 'G2 D3 | Bb3 D4 E4'], [1]),
    ]),
    steps: ['Tap the first fill on a tabletop while counting beat 3 through the next downbeat.', 'Play only the upper piano part. Count the two-beat and three-beat fill windows without adding extra attacks.', 'Trade roles with a partner or layer two takes. Compare the first ensemble landing with the last and listen for late reentries.'],
    check: 'Leave exactly two then three beats for the two fills, and strike the following G chords together with their written bass downbeats.',
    reading: { 'sb-ride': 'Drum-set sample, ensemble time and drum variations', 'jazz-america': 'Performance Practices, the rhythm section' },
    scoreChecks: [
      question('When does the four-note pitched drum fill begin in bar 2?', ['Beat 3', 'Beat 2', 'The and of beat 3', 'Beat 4'], 'D3 begins a run of four consecutive eighth notes on beat 3, after the opening chord and one beat of silence.'),
      question('How much time does the piano leave the lower fill after its opening chord in bar 4?', ['Three beats, from beat 2 to the barline', 'Two beats, from beat 3 to the barline', 'One beat, on beat 4 only', 'A full four-beat bar'], 'The upper chord fills the first quarter. The six lower eighths then occupy beats 2, 3 and 4.'),
    ],
  },
  {
    id: 'session-one-click-return', track: 'rhythm', title: 'Keep an offbeat figure going when the reference drops out', minutes: 15,
    summary: 'Use a sparse low reference to check whether a repeated comping rhythm drifts through two unaccompanied bars.',
    explanation: [
      'Low C3 stands in for a click placed only on beat 1. In bars 1–2 play the upper figure on the and of 2 and on beat 4. The first attack lasts an eighth and the second a quarter. Transfer the downbeat pulse to your foot so the hands can leave beats 1 and 3 empty upstairs.',
      'The low reference disappears for all of bars 3–4. Keep the same two upper attacks at the same speed. Bar 5 restores C3 and adds a high G4 on its downbeat as a test of alignment. Record the lower part alone and listen back while you play the upper part. An early or late G4 points directly to the next thing to practice.',
    ],
    example: piece('Two bars without the marker', 'The low C markers leave for eight quarter beats. The high G and low C meet on their return.', 76, 'C', '4/4', [
      bar('Cmaj7', [0.5, 'C3 |'], [1], [0.5, '| E4 B4'], [1], [1, '| D4 G4']),
      bar('Cmaj7', [0.5, 'C3 |'], [1], [0.5, '| E4 B4'], [1], [1, '| D4 G4']),
      bar('Cmaj7', [1.5], [0.5, '| E4 B4'], [1], [1, '| D4 G4']),
      bar('Cmaj7', [1.5], [0.5, '| E4 B4'], [1], [1, '| D4 G4']),
      bar('Cmaj7', [0.5, 'C3 | G4'], [1], [0.5, '| E4 B4'], [1], [1, '| D4 G4']),
      bar('C6', [4, 'C3 | E4 A4']),
    ]),
    steps: ['Tap the marker only on successive downbeats while singing the upper attacks on the and of 2 and beat 4.', 'Record the lower part. Play the upper line against it and listen for whether the two notes on bar 5 beat 1 coincide.', 'Repeat after removing the reference for a third bar. Name the direction of any drift before adjusting the next take.'],
    check: 'Play two consecutive takes with the offbeat figure intact for both unmarked bars and a coincident G4 and C3 on the returning downbeat.',
    reading: { terefenko: 'Workbook chapter 2, Practicing Rhythm and Ear Training Drills, pp. 13–14', santisi: 'Chapter 5, Syncopation, pp. 19–20' },
    scoreChecks: [
      question('Which attacks remain in the upper part throughout both bars with no reference marker?', ['The and of 2 and beat 4', 'Beats 1 and 3', 'The and of 1 and the and of 3', 'Every quarter beat'], 'Bars 3–4 begin with one and a half beats of rest, then have an eighth-note chord, a quarter rest and a chord on beat 4.'),
      question('Which pair checks the return to the downbeat after the two missing markers?', ['C3 and G4 at the start of bar 5', 'E4 and B4 at the start of bar 4', 'D4 and G4 on beat 4 of bar 3', 'C3 and B4 on the and of 2 of bar 2'], 'The lower reference and the upper test note enter together on bar 5 beat 1. The familiar offbeat figure follows.'),
    ],
  },
);

sessionBandstand.push(
  {
    id: 'session-follow-the-bass-substitution', track: 'improvisation', title: 'Change one solo note when the bassist substitutes', minutes: 17,
    summary: 'Compare two passes through a cadence, retain their common melodic anchors and tune the middle of the phrase to the new bass.',
    explanation: [
      'The first take reaches G7 in bar 2. F4 opens the dominant phrase, A4 adds a ninth, and F4 returns before resolving to E4 over Cmaj7. The bass in bar 5 takes a different route, D♭ down to C. F4 fits both takes, first as the seventh of G7 and then as the third of D♭7.',
      'On beat 3 of bar 5 the solo responds to the bass by changing A4 to A♭4, the fifth of D♭. The last F–E resolution stays intact. Have the bassist choose one of the two written paths in rehearsal. Listen to the new bass note before choosing which version of the middle pitch to play.',
    ],
    example: piece('Two bass routes, one phrase ending', 'Listen to the bass on bars 2 and 5 and compare the note between the two upper Fs.', 82, 'C', '4/4', [
      bar('Dm7', [1, 'D3 C4 | A4'], [1, '| F4'], [1, '| E4'], [1, '| D4']),
      bar('G7', [2, 'G2 B2 | F4'], [1, '| A4'], [1, '| F4']),
      bar('Cmaj7', [3, 'C3 B3 | E4'], [1, '| G4']),
      bar('Dm7', [1, 'D3 C4 | A4'], [1, '| F4'], [1, '| E4'], [1, '| D4']),
      bar('D♭7', [2, 'Db3 Cb4 | F4'], [1, '| Ab4'], [1, '| F4']),
      bar('Cmaj7', [3, 'C3 B3 | E4'], [1, '| G4']),
    ]),
    steps: ['Sing F against G and D♭ in turn and name its two chord functions.', 'Loop bars 2–3 and 5–6. Play the common F–E ending with the same rhythm in both takes.', 'Record the two bass paths in an unpredictable order. Respond with A over G7 or A♭ over D♭7 and listen back to all four attempts.'],
    check: 'Recognize each of four bass choices, play the corresponding beat-3 note and reach E4 on the next C-major downbeat.',
    reading: { 'levine-piano': 'Chapter 6, Tritone Substitution', jazzology: 'Chapter 6, Voice Leading and the ii–V–I Cadence, p. 70' },
    scoreChecks: [
      question('Which note changes between beat 3 of bar 2 and beat 3 of bar 5?', ['A4 becomes A♭4', 'F4 becomes E4', 'G4 becomes G♭4', 'D4 becomes D♭4'], 'In the first take A is the ninth of G7. In the second, A♭ is the fifth of D♭7.'),
      question('What happens to the two-note upper resolution in both takes?', ['F4 descends to E4 on the C-major downbeat', 'A4 descends to A♭4 on the C-major downbeat', 'B4 rises to C5 on the C-major downbeat', 'D♭4 descends to C4 on the C-major downbeat'], 'Both dominant bars finish with F4, and both tonic bars open on E4. The bass route gives F a different role before the same resolution.'),
    ],
  },
  {
    id: 'session-pitch-the-drum-call', track: 'improvisation', title: 'Give a drummer’s call a melodic answer', minutes: 15,
    summary: 'Borrow the exact rhythm of a short percussion cue and choose different chord tones for its pitched answer.',
    explanation: [
      'The lower staff uses repeated G3 in bar 1 as a pitched stand-in for a single drum. Its opening two strokes occupy one beat as a dotted eighth and a sixteenth. Beat 2 is silent. In bar 2 D–F–G–B♭ gives the call four melody pitches over Gm7 while preserving every attack and release.',
      'The second call begins after beat 1. Its strokes arrive on 2, the and of 2, and 4. The upper line in bar 4 answers those positions with A, C and E♭ over F7. When playing with a drummer, choose pitches after recognizing the rhythm. Ask your partner to change either the first entrance or a release and compare your next answer with the cue.',
    ],
    example: piece('From drum strokes to three chord tones', 'Alternate single-note drum cues below with upper answers following the same rhythms.', 78, 'Bb', '4/4', [
      bar('First call', [0.75, 'G3 |'], [0.25, 'G3 |'], [1], [0.5, 'G3 |'], [0.5], [1, 'G3 |']),
      bar('Gm7', [0.75, 'G2 F3 | D4'], [0.25, '| F4'], [1], [0.5, '| G4'], [0.5], [1, '| Bb4']),
      bar('Second call', [1], [0.5, 'C3 |'], [1, 'C3 |'], [0.5], [1, 'C3 |']),
      bar('F7', [1, 'F2 Eb3 |'], [0.5, '| A4'], [1, '| C5'], [0.5], [1, '| Eb5']),
      bar('B♭6', [3, 'Bb2 G3 | D5'], [1]),
    ]),
    steps: ['Tap each call from memory before adding a note name. Match the short second stroke of the first call.', 'Play your own Gm7 pitches on the first call’s rhythm, then compare your attacks with the lower cue.', 'Exchange two one-bar calls with a partner. For each response, name one timing detail you matched and one detail to improve.'],
    check: 'Echo both written calls with new chord tones while preserving the first entrance, all intervening rests and the final attack.',
    reading: { 'jazz-elements': 'Improvisation and conversation', terefenko: 'Workbook chapter 2, rhythmic dictation' },
    scoreChecks: [
      question('Which upper note represents the short second stroke of the first call?', ['F4 on the last sixteenth of beat 1', 'D4 on beat 1', 'G4 on beat 3', 'B♭4 on beat 4'], 'The second G3 stroke lasts one sixteenth. Its pitch in the answer changes to F4 while its position and duration stay the same.'),
      question('How do the three upper attacks of the F7 answer line up with the second call?', ['On 2, the and of 2, and 4', 'On 1, the and of 1, and 3', 'On 2, 3, and the and of 4', 'On the ands of 1, 2 and 3'], 'The first beat has no upper attack. A4, C5 and E♭5 reproduce the three lower C attacks from bar 3.'),
    ],
  },
  {
    id: 'session-compare-solo-articulation', track: 'improvisation', title: 'Compare two takes by listening to the releases', minutes: 14,
    summary: 'Keep every melody pitch and onset in place, then shorten selected releases to hear how an improvised line changes shape.',
    explanation: [
      'Bars 1–2 present a two-bar line in D minor. Play D–F–A–G in quarters, followed by F–E–D. The first take connects the attacks with no written rest between them. Sing the full phrase once before playing it. The arrival notes on bars 2 and 4 should carry equal weight in both takes.',
      'Bars 3–4 keep all seven pitch attacks on the same beats. Only F4 and G4 in bar 3 and E4 in bar 4 release after an eighth, leaving the second half of each original quarter silent. In a recording, compare those three gaps without changing the tempo or the next attack. The two takes then isolate one real interpretive decision.',
    ],
    example: piece('Same attacks, three different releases', 'Compare the first two bars with the last two, checking the space after selected melody notes.', 80, 'Dm', '4/4', [
      bar('Dm7', [1, 'D3 C4 | D4'], [1, '| F4'], [1, '| A4'], [1, '| G4']),
      bar('Dm', [1, 'D3 A3 | F4'], [1, '| E4'], [2, '| D4']),
      bar('Dm7', [1, 'D3 C4 | D4'], [0.5, '| F4'], [0.5], [1, '| A4'], [0.5, '| G4'], [0.5]),
      bar('Dm', [1, 'D3 A3 | F4'], [0.5, '| E4'], [0.5], [2, '| D4']),
    ]),
    steps: ['Sing the first take in time and write down the seven pitch onsets as beat numbers.', 'Record the second take without pedal. Clap to both recordings and check whether their attacks coincide.', 'Keep the notes and tempo fixed for a third take. Choose one different release, then identify it by ear during playback.'],
    check: 'Produce two takes with matching pitch onsets and clearly distinguish the three intended eighth-note gaps in the second take.',
    reading: { terefenko: 'Appendix D, Guide to Making Transcriptions, p. 328', 'wv-solo-design': 'Developing a solo from a deliberate opening' },
    scoreChecks: [
      question('What changes for F4 and G4 in bar 3 compared with bar 1?', ['Each ends after an eighth and leaves an eighth of silence', 'Both begin an eighth later', 'Both move up an octave', 'Each lasts a dotted quarter'], 'Their quarter-beat attack positions stay on beats 2 and 4. The written sounding lengths shrink by half.'),
      question('Which note in the last bar follows a shortened E4 while keeping its original entrance?', ['D4 on beat 3', 'F4 on beat 1', 'D4 on the and of 2', 'G4 on beat 4'], 'E4 still begins on 2 and releases halfway through the beat. D4 returns on 3 for the same half-note landing as in bar 2.'),
    ],
  },
);

sessionBandstand.push(
  {
    id: 'session-blues-double-stops', track: 'improvisation', title: 'Answer a blues phrase with right-hand double stops', minutes: 17,
    summary: 'Turn a blues-third inflection into a two-note gesture by keeping its upper voice on the root.',
    explanation: [
      'A double stop gives two melody notes one attack. In bar 1 the highest pitch is F5 in the first two grips. Below it A♭4 rises to A4, moving from the blue minor third toward the major third of F7. Play only the moving notes first, then add the repeated top F with an even touch.',
      'Bar 3 applies the same idea to B♭7. D♭5 rises to D5 under a repeated B♭5. The hand spans a major sixth at its widest here. The last bar returns to F7 and ends on A4–C5, the major third and fifth. Listen for the difference between a two-note melody inflection and the accompanying low seventh shell.',
    ],
    example: piece('One finger stays on top', 'Hear the lower part of the right-hand pair change under a repeated top note on I and IV.', 82, 'F', '4/4', [
      bar('F7', [1, 'F2 Eb3 | Ab4 F5'], [2, '| A4 F5'], [1, '| C5 Eb5']),
      bar('F7', [1, 'F2 Eb3 | C5 Eb5'], [1], [1, '| A4 C5'], [1]),
      bar('B♭7', [1, 'Bb2 Ab3 | Db5 Bb5'], [2, '| D5 Bb5'], [1, '| F5 Ab5']),
      bar('F7', [1, 'F2 Eb3 | Ab4 F5'], [1, '| A4 F5'], [2, '| A4 C5']),
    ]),
    steps: ['Sing A♭–A and D♭–D over the I and IV basses. Hear each half step before adding the top note.', 'Play the first two double stops of bars 1 and 3. Listen for an even upper attack and a clearly moving lower voice.', 'Improvise a new two-bar answer on each chord. Keep one upper pitch fixed for two attacks, then resolve into a fresh double stop.'],
    check: 'Play both written inflections and transfer the idea to C7, preserving a repeated root above the moving minor-to-major third.',
    reading: { 'levine-theory': 'Chapter 10, The Blues', santisi: 'Chapter 3, Coupling Notes and Fingering for Coupling Notes, pp. 11–12' },
    scoreChecks: [
      question('Which notes move beneath the repeated F5 at the opening?', ['A♭4 rises to A4', 'B♭4 falls to A4', 'E♭5 rises to E5', 'C5 falls to B♭4'], 'The upper finger repeats F5. The lower note supplies the blues inflection into the major third of F7.'),
      question('Which two-note grip completes the same inflection on beat 2 of bar 3?', ['D5–B♭5', 'D♭5–B♭5', 'F5–A♭5', 'A4–F5'], 'D♭5 is in the opening B♭ grip. D5 arrives on beat 2 under the same B♭5 and gives the dominant its major third.'),
    ],
  },
  {
    id: 'session-diminished-cell-rotation', track: 'improvisation', title: 'Rotate one diminished cell over a dominant', minutes: 19,
    summary: 'Take a four-note idea up in minor thirds through the G half–whole diminished collection and resolve its last tension.',
    explanation: [
      'The first four eighths are G–A♭–B♭–B. Their internal distances are a half step, a whole step and a half step. Move the whole cell up a minor third to B♭–B–D♭–D for the second half of bar 1. The two starting pitches serve different functions over G7, but the shape is easy to recognize by ear.',
      'Bar 2 begins on D♭ and then on E. Taken together, all four cells use the eight pitches G, A♭, B♭, B, D♭, D, E and F. After the last A♭5, let the ear hear its semitone descent to G5 on C major at bar 3. The remaining tonic line slows to half notes and quarters, giving the resolution more time than the cells.',
    ],
    example: piece('Four starts inside G7', 'Each four-eighth group repeats an interval shape a minor third above the preceding start.', 82, 'C', '4/4', [
      bar('G7♭9', [0.5, 'G2 B2 F3 | G4'], [0.5, '| Ab4'], [0.5, '| Bb4'], [0.5, '| B4'],
        [0.5, '| Bb4'], [0.5, '| B4'], [0.5, '| Db5'], [0.5, '| D5']),
      bar('G7♭9', [0.5, 'G2 B2 F3 | Db5'], [0.5, '| D5'], [0.5, '| E5'], [0.5, '| F5'],
        [0.5, '| E5'], [0.5, '| F5'], [0.5, '| G5'], [0.5, '| Ab5']),
      bar('Cmaj7', [2, 'C3 B3 | G5'], [1, '| E5'], [1, '| C5']),
      bar('C6', [2, 'C3 A3 | A4'], [2, '| G4']),
    ]),
    steps: ['Sing the first cell and name its three distances. Play it from G and from B♭.', 'Loop both G7 bars, marking the four starting pitches with a gentle accent. Identify the bass pitch that stays the same.', 'Play the phrase in F over C7♭9. Choose a precise target on F major and give the final tension a measured resolution.'],
    check: 'Build all four cells over G and over C with the same internal distances, then resolve the last cell into a named tonic chord tone.',
    reading: { 'levine-theory': 'Chapter 3, Diminished Scale Harmony, p. 78', 'levine-piano': 'Chapter 9, Diminished Scale Harmony, p. 76' },
    scoreChecks: [
      question('Which notes begin the four successive two-beat cells in bars 1–2?', ['G4, B♭4, D♭5, E5', 'G4, A♭4, B♭4, B4', 'G4, B4, D5, F5', 'B♭4, D♭5, E5, G5'], 'Look at beats 1 and 3 of each dominant bar. Each cell starts three semitones above the previous one.'),
      question('Which note releases the last A♭5 tension into C major?', ['G5, the fifth of C', 'G4, the fifth an octave lower', 'A5, the sixth of C', 'B4, the major seventh of C'], 'A♭5 on the final eighth of bar 2 moves down a half step to a half-note G5 on the tonic.'),
    ],
  },
  {
    id: 'session-paraphrase-the-head', track: 'improvisation', title: 'Paraphrase a head while keeping its landmarks', minutes: 16,
    summary: 'Ornament a short tune in a second take while preserving its four harmonic targets and their exact placement.',
    explanation: [
      'Sing the original in bars 1–2 using only G4, B♭4, D5 and G4. Each starts on beat 1 or 3 and lasts two beats. The dominant enters underneath D5 on bar 2 beat 1 and the tonic returns under G4 on beat 3. Those four landmarks give a listener a clear outline to recognize.',
      'Bars 3–4 keep the four anchors on their original beats and fill the spaces around them. A♭4 and A4 climb into B♭4. The last measure gives D5 an upper neighbor E♭5, then circles G4 with F4. Make a third take using different passing notes. Compare the four anchor attacks first, then decide which decorations help the phrase.',
    ],
    example: piece('Four notes to remember', 'Play the plain two-bar head, then locate the same beat-one and beat-three targets in the embellished version.', 80, 'Eb', '4/4', [
      bar('E♭maj7', [2, 'Eb3 D4 | G4'], [2, '| Bb4']),
      [...bar('B♭7', [2, 'Bb2 Ab3 | D5']), ...bar('E♭maj7', [2, 'Eb3 D4 | G4'])],
      bar('E♭maj7', [1, 'Eb3 D4 | G4'], [0.5, '| Ab4'], [0.5, '| A4'], [1, '| Bb4'], [0.5, '| C5'], [0.5, '| Bb4']),
      [...bar('B♭7', [1, 'Bb2 Ab3 | D5'], [0.5, '| Eb5'], [0.5, '| D5']),
        ...bar('E♭maj7', [1, 'Eb3 D4 | G4'], [0.5, '| F4'], [0.5, '| G4'])],
    ]),
    steps: ['Memorize the four half-note landmarks, singing each against the written bass.', 'Play the decorated pass. Name the four beat positions that must still match the plain take.', 'Record your own paraphrase. Extract just the beat-1 and beat-3 attacks and compare them with the original melody.'],
    check: 'Create two different embellishments while preserving the four pitches G–B♭–D–G on beats 1 and 3 of the two-bar cadence.',
    reading: { terefenko: 'Workbook chapter 21, Phrase Models', 'levine-theory': 'Chapter 20, Heads, p. 415' },
    scoreChecks: [
      question('Which two new pitches lead to the unchanged B♭4 on beat 3 of bar 3?', ['A♭4 and A4', 'F4 and G4', 'C5 and B♭4', 'D5 and E♭5'], 'The two eighths on beat 2 climb by half steps through A♭ and A to the beat-3 target B♭.'),
      question('Which note sits on the tonic change on beat 3 in both takes?', ['G4, the third of E♭', 'D5, the third of B♭7', 'F4, the ninth of E♭', 'B♭4, the fifth of E♭'], 'Both bars 2 and 4 move from B♭7 to E♭maj7 on beat 3. G4 marks that move in the original and its paraphrase.'),
    ],
  },
);

function signPhrase() {
  return [
    bar('Dm7', [1, 'D3 C4 | F4'], [1, '| A4'], [2, '| C5']),
    bar('Gm7', [2, 'G2 F3 | Bb4'], [1, '| A4'], [1, '| G4']),
  ];
}

sessionBandstand.push(
  {
    id: 'session-head-out-pickup', track: 'repertoire', title: 'Hand the last solo bar to the head-out pickup', minutes: 17,
    summary: 'Agree where the returning tune begins and finish the improvised phrase early enough for its pickup to speak.',
    explanation: [
      'The first two bars are the end of a solo chorus. Over F7 in bar 2 the soloist finishes with G4–F4 across beat 2. Leave beat 3 silent. The tune’s pickup already owns beat 4, where D4 and F4 lead into B♭4 on the next downbeat. In a group the returning head might be played by a horn while the pianist gives it room.',
      'Sing the two pickup eighths and the long B♭4 as a single gesture. The downbeat is easy to find if the soloist has left a whole beat of space. The head continues through E♭maj7 in bar 4 and a split Cm7–F7 in bar 5. Its last B♭6 bar gives the group a clear point at which to discuss the handoff after a take.',
    ],
    example: piece('Who owns beat four?', 'Bars 1–2 end the solo and the pickup on bar 2 beat 4 starts the returning melody.', 88, 'Bb', '4/4', [
      bar('Cm7', [1, 'C3 Bb3 | Eb4'], [0.5, '| G4'], [0.5, '| Bb4'], [1, '| G4'], [1, '| Eb4']),
      bar('F7', [1, 'F2 Eb3 | A4'], [0.5, '| G4'], [0.5, '| F4'], [1], [0.5, '| D4'], [0.5, '| F4']),
      bar('B♭maj7', [1.5, 'Bb2 A3 | Bb4'], [0.5, '| A4'], [1, 'F3 | G4'], [1, '| F4']),
      bar('E♭maj7', [2, 'Eb2 D3 | G4'], [1, '| Bb4'], [1, '| G4']),
      [...bar('Cm7', [2, 'C3 Bb3 | Eb4']), ...bar('F7', [1, 'F2 Eb3 | A4'], [1, '| G4'])],
      bar('B♭6', [2, 'Bb2 G3 | F4'], [2, '| Bb4']),
    ]),
    steps: ['Sing only the returning pickup and the first head bar, starting the D on beat 4 of an empty measure.', 'Play the written solo ending with a partner who takes the pickup. Check the silent third beat in between.', 'Record two improvised endings. End each in a different way before the same pickup and check that the returning head is clear in both.'],
    check: 'Finish two different solo endings by the end of beat 2, preserve the full beat of space, and cue D4–F4–B♭4 on 4, and-of-4, and 1.',
    reading: { 'levine-theory': 'Chapter 20, Heads, p. 415', jazzology: 'Chapter 9, Lead Sheets, p. 123' },
    scoreChecks: [
      question('Where does the returning head actually begin at the end of bar 2?', ['D4 on beat 4, then F4 on the and of 4', 'B♭4 on the next downbeat with no pickup', 'G4 on beat 2, then F4 on the and of 2', 'D4 and F4 together on beat 3'], 'The solo’s last F is followed by a full beat of rest. The two pickup eighths lead to B♭4 at the next downbeat.'),
      question('Which chord is sounding when the head’s pickup reaches B♭4?', ['B♭maj7 at the start of bar 3', 'F7 on beat 4 of bar 2', 'E♭maj7 at the start of bar 4', 'Cm7 at the start of bar 5'], 'D4 and F4 still belong to the F7 bar. B♭4 lands together with the B♭ bass and A in its shell.'),
    ],
  },
  {
    id: 'session-dal-segno-to-coda', track: 'repertoire', title: 'Navigate a D.S. al Coda without losing the band', minutes: 17,
    summary: 'Play the sounding order of a compact chart, return to its sign and take the coda only on the second pass.',
    explanation: [
      'Imagine a six-bar lead sheet. Chart bar 1 is the intro, the sign is at chart bar 2, and “To Coda” stands at the end of chart bar 3. The end of chart bar 4 says “D.S. al Coda.” The coda begins at chart bar 5. On the first pass continue through chart bar 4 and then jump back to the sign.',
      'The piano score below writes every performed measure out in order. Its route through the compact chart is 1, 2, 3, 4, 2, 3, 5, 6. You hear the same Dm7 and Gm7 twice. When Gm7 returns in performance bar 6, take the exit to A7 in bar 7. On the first visit that Gm7 continued to C7 instead.',
    ],
    example: piece('The sign comes back', 'Eight performed measures unfold a six-bar compact chart. The sign phrase appears twice before the two-bar coda.', 84, 'F', '4/4', [
      bar('F6', [2, 'F2 D3 | A4'], [1, '| G4'], [1, '| F4']),
      ...signPhrase(),
      bar('C7', [2, 'C3 Bb3 | E4'], [1, '| G4'], [1, '| Bb4']),
      ...signPhrase(),
      bar('A7', [2, 'A2 G3 | C#5'], [1, '| E5'], [1, '| C#5']),
      bar('Dm6', [4, 'D3 B3 | D5']),
    ]),
    steps: ['Draw six boxes and write the two sign directions and the coda entrance above the correct chart bars.', 'Count the eight performed measures while pointing at the six boxes in playing order.', 'Give a spoken cue just before the second Gm7 ends and play its A7 exit without replaying the introduction.'],
    check: 'Navigate the eight sounding measures twice from a six-box chart and reach the coda after the second Gm7 each time.',
    reading: { 'sb-chart-navigation': 'D.S. al Coda, Segno, To Coda and Coda', 'levine-theory': 'Chapter 18, Reading a Lead Sheet' },
    scoreChecks: [
      question('Which harmony follows the second Gm7 in the written-out performance?', ['A7 at performance bar 7', 'C7 at performance bar 4', 'F6 from the introduction', 'Dm7 from the sign'], 'The second visit to the To Coda point sends the players into A7. The first visit continued to C7.'),
      question('Which pair of performance bars repeats the two-bar phrase that began at bar 2?', ['Bars 5–6', 'Bars 3–4', 'Bars 6–7', 'Bars 7–8'], 'The sign phrase contains Dm7 followed by Gm7. It first sounds in bars 2–3 and returns in bars 5–6.'),
    ],
  },
  {
    id: 'session-singers-new-key', track: 'repertoire', title: 'Move a head into the singer’s requested key', minutes: 18,
    summary: 'Transpose the melody, its range and its cadence down a whole step while preserving the singer’s rhythmic landmarks.',
    explanation: [
      'The singer tries the four-bar phrase in E♭ and asks to bring its high F5 down to E♭5. The whole tune moves down a major second into D♭. Write the original functions ii–V–I–I before naming the new roots E♭–A♭–D♭–D♭. That keeps both the melody and the rhythm section in the same new key.',
      'Compare bars 2 and 6. The original B♭7 line reaches F5 on beat 3. Over A♭7 the same beat now carries E♭5, still the fifth of the dominant. Bar 8 closes on F4, a whole step below the original G4 in bar 4. The second take keeps the opening key signature on the page and spells the new key with accidentals. Preserve each rhythm so the singer can reuse the same breaths.',
    ],
    example: piece('One whole step lower', 'The first four bars are the original in E♭. The next four are the same line and harmony in D♭.', 82, 'Eb', '4/4', [
      bar('Fm7', [1, 'F3 Eb4 | Ab4'], [1, '| C5'], [2, '| Bb4']),
      bar('B♭7', [1, 'Bb2 Ab3 | Bb4'], [0.5, '| D5'], [0.5, '| Eb5'], [1, '| F5'], [1, '| D5']),
      bar('E♭maj7', [1, 'Eb3 D4 | G4'], [1, '| Bb4'], [2, '| D5']),
      bar('E♭6', [1, 'Eb3 C4 | C5'], [1, '| Bb4'], [2, '| G4']),
      bar('E♭m7', [1, 'Eb3 Db4 | Gb4'], [1, '| Bb4'], [2, '| Ab4']),
      bar('A♭7', [1, 'Ab2 Gb3 | Ab4'], [0.5, '| C5'], [0.5, '| Db5'], [1, '| Eb5'], [1, '| C5']),
      bar('D♭maj7', [1, 'Db3 C4 | F4'], [1, '| Ab4'], [2, '| C5']),
      bar('D♭6', [1, 'Db3 Bb3 | Bb4'], [1, '| Ab4'], [2, '| F4']),
    ]),
    steps: ['Find the original melody’s highest pitch and sing the requested new peak before transposing anything else.', 'Play the roots and the first melody note of each bar in D♭ without looking at the second half of the score.', 'Play both four-bar takes with the same tempo and breaths. Ask the singer or a partner to check the highest note against the requested register.'],
    check: 'Play the four-bar phrase in both keys with matching rhythms, land the lower peak on bar 6 beat 3, and name the new ii and V roots.',
    reading: { 'levine-theory': 'Chapter 19, Memorizing a Tune', jazzology: 'Chapter 6, Voice Leading and the ii–V–I Cadence, p. 70' },
    scoreChecks: [
      question('Which pitch now occupies the place of F5 on beat 3 of the original dominant bar?', ['E♭5 on beat 3 of bar 6', 'E5 on beat 3 of bar 6', 'D♭5 on the and of 2 in bar 6', 'F4 on beat 3 of bar 8'], 'The requested whole-step transposition takes F5 to E♭5. The peak remains a fifth above the dominant root.'),
      question('Which change of chord roots begins the new take in bars 5–6?', ['E♭ minor to A♭ dominant', 'F minor to B♭ dominant', 'A♭ minor to D♭ dominant', 'D♭ major to G♭ major'], 'The original Fm7–B♭7 pair moves down two semitones, giving E♭m7–A♭7 in D♭ major.'),
    ],
  },
  {
    id: 'session-shout-riff-and-punches', track: 'repertoire', title: 'Arrange a unison riff and harmonized band punches', minutes: 17,
    summary: 'Build a short shout passage by alternating an octave-doubled riff with tightly placed sectional chords.',
    explanation: [
      'Think of one section of a band playing the riff and a second answering in harmony. In bar 1 both piano hands play C–E♭–G an octave apart. The pitches move together and then rest for two beats. Bar 2 gives the answer to four-note C7 punches on beat 2 and on the and of 3. Release each punch after an eighth.',
      'The next pair transposes the riff up a perfect fourth onto F and answers with F7 punches in the same places. In bar 5 the arrangement shortens the exchange so G–B–D and the answering G7 chord fit inside one measure. That chord lands directly on beat 3. Give the final C6 downbeat a clear unified attack, then release on beat 4.',
    ],
    example: piece('The section answers', 'Read both hands as an octave riff in bars 1 and 3 and as short ensemble chords in bars 2 and 4.', 102, 'C', '4/4', [
      bar('C7', [0.5, 'C3 | C4'], [0.5, 'Eb3 | Eb4'], [1, 'G3 | G4'], [2]),
      bar('C7', [1], [0.5, 'C3 Bb3 | E4 G4'], [1], [0.5, 'G2 Bb2 | E4 G4'], [1]),
      bar('F7', [0.5, 'F3 | F4'], [0.5, 'Ab3 | Ab4'], [1, 'C4 | C5'], [2]),
      bar('F7', [1], [0.5, 'F2 Eb3 | A3 C4'], [1], [0.5, 'C3 Eb3 | A3 C4'], [1]),
      bar('G7', [0.5, 'G2 | G3'], [0.5, 'B2 | B3'], [1, 'D3 | D4'], [1, 'G2 F3 | B3 D4'], [1]),
      bar('C6', [3, 'C3 A3 | E4 G4'], [1]),
    ]),
    steps: ['Sing the three-note riff, then play it in octaves on C and F without filling its two-beat rest.', 'Record the riff part alone and add only the two answering punches. Check that their releases leave the surrounding silence.', 'Rehearse bar 5 into the final C6. Cue the shortened exchange to a partner and compare the time of the final release.'],
    check: 'Perform both octave riffs, place both pairs of answer punches correctly and catch the shortened answer on bar 5 beat 3.',
    reading: { 'basie-guide': 'Section B, Count Basie and ensemble riffs', jazzology: 'Chapter 9, Jazz Piano Comping, p. 117' },
    scoreChecks: [
      question('Where do the two sectional punches fall in bar 2?', ['On beat 2 and the and of 3', 'On beat 1 and the and of 2', 'On beats 2 and 4', 'On the and of 1 and beat 3'], 'The first beat is silent. After the short beat-2 chord, a full beat of rest carries the second attack to the and of 3.'),
      question('Which event compresses the original two-bar exchange into one bar in measure 5?', ['The harmonized G7 answer arrives on beat 3 after the octave riff', 'A new F7 riff enters on beat 4 before the G7 chord', 'The lower octave drops out for the entire measure', 'The C6 ending moves to beat 2 of bar 5'], 'G–B–D occupies the first two beats. A four-note G7 punctuates beat 3 before the last beat of rest.'),
    ],
  },
);
