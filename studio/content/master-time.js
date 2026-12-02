import { example, hit } from './score-study.js';
import { chartQuestion, section } from './set-chart.js';

export const masterTimeSources = [
  {
    id: 'master-time-meter', type: 'web', title: 'Twentieth-Century Rhythmic Techniques',
    author: 'Samuel Brady and Chelsey Hamm · Open Music Theory',
    detail: 'The sections on asymmetrical meter and metric modulation show how uneven groups and shared subdivisions shape a pulse.',
    url: 'https://human.libretexts.org/Bookshelves/Music/Music_Theory/Open_Music_Theory_2e_(Gotham_et_al.)/08%3A_20th-_and_21st-Century_Techniques/8.01%3A_Twentieth-Century_Rhythmic_Techniques',
  },
  {
    id: 'master-time-phrasing', type: 'web', title: 'Got Rhythm?',
    author: 'Ed Saindon · Berklee College of Music',
    detail: 'Saindon develops rhythmic phrasing with rests, accents and repeating units that cross the barline.',
    url: 'https://college.berklee.edu/bt/193/lesson.html',
  },
  {
    id: 'master-time-afovu', type: 'web', title: 'Yewevu in the Metric Matrix',
    author: 'David Locke · Music Theory Online',
    detail: 'Item 4, Afovu, includes a discussion of the bell and the other ensemble parts, performance examples and staff notation.',
    url: 'https://www.mtosmt.org/issues/mto.10.16.4/mto.10.16.4.locke.html',
  },
];

function bar(label, ...entries) {
  return entries.map(([beats, hands = '|'], i) => hit(i === 0 ? label : '', beats, hands));
}

function study(title, description, bpm, key, meter, measures, sections) {
  return example(title, description, bpm, measures.flat(), { key, meter, staff: 'grand', sections });
}

const pivot = study('Two clocks at the crossing',
  'Keep the playback quarter at 96. The four-beat phrases in the middle move at 64, with the original dotted quarter as their beat.',
  96, 'C', '4/4', [
    bar('Dm9', [1, 'D3 C4 | F4'], [1, '| A4'], [1, 'F3 | C5'], [1, '| E5']),
    bar('G13', [1, 'G2 F3 | B4 E5'], [1, '| D5'], [1, 'B2 F3 | C5'], [1, '| B4']),
    bar('Dm9', [.5, 'D3 C4 | F4 A4'], [1], [1, '| E5'], [.5], [.5, '| C5'], [.5]),
    [hit('', .5, '|'), hit('', 1, '| A4'), hit('', .5, '|'),
      hit('G13', 1, 'G2 F3 | B4 E5'), hit('', .5, '|'), hit('', .5, '| D5')],
    bar('', [1], [1, 'B2 F3 | A4'], [.5], [1, '| B4'], [.5]),
    bar('Cmaj9', [.5, 'C3 B3 | E4 G4'], [1], [1, '| D5'], [.5], [.5, '| B4'], [.5]),
    [hit('', .5, '|'), hit('', 1, '| G4'), hit('', .5, '|'),
      hit('A7♭9', 1, 'A2 G3 | C#4 Bb4'), hit('', .5, '|'), hit('', .5, '| G4')],
    bar('', [1], [1, 'C#3 G3 | E4'], [.5], [1, '| C#4'], [.5]),
    bar('Dm9', [1, 'D3 C4 | F4'], [1, '| A4'], [1, 'F3 | E5'], [1, '| D5']),
    bar('G13', [1, 'G2 F3 | B4'], [1, '| A4'], [1, 'B2 F3 | G4'], [1, '| D4']),
    bar('C6/9', [2, 'C3 G3 | E4 A4 D5'], [1, '| B4'], [1, '| G4']),
    bar('C6', [3, 'C3 G3 | E4 A4 C5'], [1]),
  ], [
    section('Establish the quarter', 1, 2), section('Four slow measures', 3, 8),
    section('Return to the walking pulse', 9, 12),
  ]);

function fourOverThree(label, bass, top) {
  return bar(label, [.75, bass[0] + ' | ' + top[0]], [.25, '| ' + top[1]],
    [.5, bass[1] + ' |'], [.5, '| ' + top[2]], [.25, bass[2] + ' |'], [.75, '| ' + top[3]]);
}

function threeOverFour(label, bass, top) {
  return bar(label, [.75, bass[0] + ' | ' + top[0]], [.25, bass[1] + ' |'],
    [.5, '| ' + top[1]], [.5, bass[2] + ' |'], [.25, '| ' + top[2]], [.75, bass[3] + ' |']);
}

const waltz = study('Four windows in a waltz',
  'The hand playing four attacks articulates every third sixteenth. The other hand plays three quarter-note attacks.',
  72, 'Eb', '3/4', [
    fourOverThree('E♭maj9', ['Eb3', 'G3', 'Bb3'], ['G4', 'Bb4', 'D5', 'F5']),
    fourOverThree('Cm9', ['C3', 'Eb3', 'G3'], ['Eb5', 'D5', 'Bb4', 'G4']),
    fourOverThree('Fm9', ['F3', 'Ab3', 'C4'], ['Ab4', 'C5', 'Eb5', 'G5']),
    fourOverThree('B♭13', ['Bb2', 'D3', 'Ab3'], ['F5', 'D5', 'C5', 'G4']),
    threeOverFour('E♭maj9', ['Eb3', 'G3', 'Bb3', 'D4'], ['G4', 'Bb4', 'F5']),
    threeOverFour('Cm9', ['C3', 'Eb3', 'G3', 'Bb3'], ['Eb5', 'D5', 'G4']),
    fourOverThree('B♭13', ['Bb2', 'D3', 'Ab3'], ['G4', 'C5', 'D5', 'Ab4']),
    bar('E♭6/9', [1, 'Eb3 Bb3 | G4 C5'], [1, 'G3 | F4'], [1, 'Eb3 | Eb4']),
  ], [
    section('Four in the melody', 1, 4), section('Trade the four', 5, 6), section('Resolve in three', 7, 8),
  ]);

const eleven = study('Where the short beat falls',
  'Four main gestures occupy eleven eighths. Locate the low notes first, then add the melody at the ends of the longer groups.',
  104, 'Fm', '11/8', [
    bar('Fm9', [1, 'F2 | Ab4'], [.5, '| C5'], [1, 'C3 | Eb5'], [.5, '| C5'],
      [1, 'F3 | Ab4'], [.5, '| G4'], [.5, 'Eb3 | C5'], [.5]),
    bar('B♭13', [1, 'Bb2 | D4 Ab4'], [.5, '| C5'], [1, 'F3 | D5'], [.5, '| C5'],
      [1, 'Ab3 | G4'], [.5, '| F4'], [.5, 'D3 | G4'], [.5]),
    bar('Fm9', [.5, 'F2 | Ab4'], [.5], [1, 'C3 | Eb5'], [.5, '| C5'],
      [1, 'Eb3 | Ab4'], [.5, '| G4'], [1, 'F3 | C5'], [.5, '| Ab4']),
    bar('B♭13', [.5, 'Bb2 | D4 Ab4'], [.5], [1, 'F3 | D5'], [.5, '| C5'],
      [1, 'Ab3 | G4'], [.5, '| F4'], [1, 'D3 | G4'], [.5, '| C5']),
    bar('A♭maj9', [1, 'Ab2 | G4 C5'], [.5, '| Bb4'], [1, 'Eb3 | C5'], [.5, '| Eb5'],
      [1, 'G3 | Bb4'], [.5, '| G4'], [.5, 'C3 | Eb4'], [.5]),
    bar('C7♭9', [.5, 'C3 | E4 Bb4'], [.5], [1, 'G3 | Db5'], [.5, '| C5'],
      [1, 'Bb2 | G4'], [.5, '| E4'], [1, 'E3 | Bb4'], [.5, '| G4']),
    bar('Fm9', [1, 'F2 | Ab4'], [.5, '| C5'], [1, 'C3 | Eb5'], [.5, '| C5'],
      [1, 'F3 | Ab4'], [.5, '| G4'], [1]),
    bar('Fm6/9', [3, 'F2 C3 | Ab4 D5 G5'], [1.5, 'Ab2 | F4'], [1, 'F2 | C4 F4']),
  ], [
    section('Short beat last', 1, 2), section('Short beat first', 3, 4), section('Switch, break and land', 5, 8),
  ]);

const bellSlots = new Set([1, 3, 5, 6, 8, 10, 12]);
function bellBar(label, shell, roots, delay) {
  const strokes = [];
  for (let pulse = 1; pulse <= 12; pulse++) {
    const offset = pulse - 1 - delay;
    const bass = offset >= 0 && offset % 3 === 0 ? roots[offset / 3] : '';
    strokes.push(hit(pulse === 1 ? label : '', .5, bass + ' | ' + (bellSlots.has(pulse) ? shell : '')));
  }
  return strokes;
}

const bell = study('Bell above the moving bass',
  'Hear the seven upper attacks over four dotted-quarter beats. The bass then slips one eighth later against the same bell.',
  112, 'Dm', '12/8', [
    bellBar('Dm9', 'F4 C5', ['D3', 'A2', 'C3', 'A2'], 0),
    bellBar('G13', 'F4 B4', ['G2', 'D3', 'F3', 'B2'], 0),
    bellBar('Dm9', 'F4 C5', ['D3', 'A2', 'C3', 'A2'], 1),
    bellBar('G13', 'F4 B4', ['G2', 'D3', 'F3', 'B2'], 1),
    bellBar('Em7♭5', 'G4 D5', ['E3', 'Bb2', 'D3', 'G3'], 0),
    bellBar('A7♭9', 'G4 Bb4', ['A2', 'E3', 'G3', 'C#3'], 1),
    bellBar('Dm9', 'F4 C5', ['D3', 'A2', 'C3', 'F3'], 0),
    bar('Dm6/9', [3, 'D3 A3 | F4 B4 E5'], [1.5, 'A2 | F4'], [1.5, 'D3 | D4']),
  ], [
    section('Find the bell', 1, 2), section('Offset the bass', 3, 4), section('Cadence and release', 5, 8),
  ]);

function displacedBar(chord, bass, fifth, notes, delay) {
  return bar(chord, [.5, bass + ' |'], [.5 + delay], [.25, '| ' + notes[0]], [.5, '| ' + notes[1]],
    [.25, '| ' + notes[2]], [1 - delay], [1, fifth + ' |']);
}

const funk = study('A sixteenth behind the bass',
  'The first four bars use one three-note cell at three distances from beat 2. Keep the two low attacks in place throughout the shifts.',
  84, 'Gm', '4/4', [
    displacedBar('Gm7', 'G2', 'D3', ['Bb4', 'C5', 'F5'], 0),
    displacedBar('Gm7', 'G2', 'D3', ['Bb4', 'C5', 'F5'], .25),
    displacedBar('Gm7', 'G2', 'D3', ['Bb4', 'C5', 'F5'], .5),
    displacedBar('Gm7', 'G2', 'D3', ['Bb4', 'C5', 'F5'], 0),
    displacedBar('Cm9', 'C3', 'G2', ['Eb5', 'D5', 'Bb4'], .5),
    displacedBar('F13', 'F2', 'C3', ['A4', 'G4', 'D4'], .25),
    bar('B♭maj9', [1, 'Bb2 F3 | D4'], [.25, '| D5'], [.5, '| C5'], [.25, '| A4'], [1, 'D3 | F4'], [1, 'F3 |']),
    bar('B♭6/9', [2, 'Bb2 F3 | D4 G4 C5'], [1, '| Bb4'], [1]),
  ], [
    section('Place the cell', 1, 4), section('Answer through ii–V', 5, 6), section('Recover beat two', 7, 8),
  ]);

const threeBarBlues = study('Three-bar sentences on a B-flat blues',
  'Four three-bar phrases cross the usual four-bar landmarks of a twelve-bar blues. Follow the shell on each downbeat and sing each melodic entrance.',
  100, 'Bb', '4/4', [
    bar('B♭7', [1, 'Bb2 Ab3 |'], [.5, '| D4'], [.5, '| F4'], [1.5, '| Ab4'], [.5]),
    bar('E♭7', [1, 'Eb3 G3 | Bb4'], [.5, '| G4'], [.5, '| F4'], [1, 'Db3 G3 | Eb4'], [1, '| G4']),
    bar('B♭7', [2, 'Bb2 Ab3 | D4'], [.5, '| F4'], [.5, '| D4'], [1]),
    bar('B♭7', [1, 'Bb2 Ab3 |'], [.5, '| D4'], [.5, '| F4'], [1.5, '| Bb4'], [.5]),
    bar('E♭7', [1, 'Eb3 Db4 | G4'], [.5, '| Bb4'], [.5, '| Db5'], [1, 'G3 | C5'], [1, '| Bb4']),
    bar('E♭7', [1.5, 'Eb3 Db4 | G4'], [.5, '| F4'], [1, 'Bb2 | Eb4'], [1]),
    bar('B♭7', [1, 'Bb2 Ab3 |'], [.5, '| F4'], [.5, '| Ab4'], [1.5, '| C5'], [.5]),
    bar('B♭7', [1, 'D3 Ab3 | D5'], [.5, '| C5'], [.5, '| Ab4'], [1, 'F3 | F4'], [1, '| D4']),
    bar('F7', [2, 'F3 Eb4 | A4'], [.5, '| G4'], [.5, '| F4'], [1]),
    bar('E♭7', [1, 'Eb3 Db4 |'], [.5, '| G4'], [.5, '| Bb4'], [1.5, '| Db5'], [.5]),
    bar('B♭6', [2, 'Bb2 G3 | D5'], [.5, '| C5'], [.5, '| A4'], [1, 'F3 | G4']),
    bar('F7', [2, 'F3 Eb4 | A4'], [1, '| F4'], [.5], [.5, 'A2 |']),
  ], [
    section('First sentence', 1, 3), section('Across the IV chord', 4, 6),
    section('Across the V chord', 7, 9), section('Turnaround', 10, 12),
  ]);

export const masterTime = [
  {
    id: 'master-dotted-quarter-pivot', track: 'rhythm', title: 'Lead a dotted-quarter tempo change', minutes: 25,
    summary: 'Lead the band from quarter = 96 to quarter = 64 through the spacing between piano attacks, then bring the walking pulse back.',
    explanation: [
      'Play the opening two bars with the quarter at 96. At bar 3, keep the eighth notes the same length and take three eighths as one new beat. Each new quarter lasts one and a half old quarters, so its tempo is 96 × 2/3 = 64. The score keeps the original 4/4 grid visible. Tap four slow beats from the Dm9 attack, including the high A on the and of 1 in bar 4.',
      'The low G and the G13 voicing on beat 3 of bar 4 begin the next slow measure. Cmaj9 on bar 6 beat 1 and A7♭9 on bar 7 beat 3 begin two more. These harmonic arrivals give the group an audible cue for each slow downbeat. By the end of printed bar 8, four slow measures have occupied six written ones. In bar 9 the bass and melody change to the original quarter-note spacing on Dm9.',
    ],
    example: pivot,
    steps: [
      'Set a click to 96. In bars 3–5 tap every third eighth and count the slower beats in fours. Keep the count through the printed barlines.',
      'Play only the four low roots at the starts of the slow measures. Add the melody and have a partner tap at 64 from the first Dm9 through A7♭9.',
      'Record bars 6–10 with a click only at the start. Tap along afterward at 64 through the altered dominant and at 96 from the Dm9 return.',
    ],
    check: 'Play all twelve bars twice. The four slow downbeats must land on bar 3 beat 1, bar 4 beat 3, bar 6 beat 1 and bar 7 beat 3. Recover the original quarter on bar 9 beat 1.',
    reading: { 'master-time-meter': 'Metric Modulation, examples 12–14, shared subdivisions and changing pulses', 'master-time-phrasing': 'Working with Rhythmic Phrasing, counting a unit through the barline' },
    scoreChecks: [
      chartQuestion('At a written quarter of 96, what pulse could the drummer count in fours from bar 3?', ['64, one beat per three written eighths', '144, one beat per two eighth-note triplets', '72, one beat per dotted eighth', '48, one beat per two written quarters'], 'Three eighths take one and a half of the original quarters. Divide 96 by 1.5 to get 64.', 3, 4),
      chartQuestion('Where can the bassist cue the second slow downbeat by changing to G?', ['Beat 3 of printed bar 4', 'Beat 1 of printed bar 4', 'The and of 1 in printed bar 4', 'Beat 1 of printed bar 5'], 'Four dotted-quarter intervals total six original quarters. Six quarters after the start of bar 3 is beat 3 of bar 4.', 3, 4),
      chartQuestion('Which note voices the fourth slow beat of the Cmaj9 phrase before the next low root?', ['The upper G4 attack on the and of 1 in bar 7', 'The Cmaj9 bass on the downbeat of bar 7', 'The upper D5 attack on beat 2 of bar 6', 'The upper G4 attack on beat 3 of bar 7'], 'The four slow attacks on Cmaj9 begin on 1, the and of 2 and 4 of bar 6, then the and of 1 of bar 7. The altered dominant enters on the next slow beat.', 6, 7),
      chartQuestion('How do the hands signal the return from the slow count?', ['Dm9 enters on bar 9 beat 1 and the next three attacks land on successive written quarters', 'A7 is repeated for four dotted quarters through bar 9', 'The first D bass waits until bar 9 beat 3', 'The first four attacks in bar 9 now fill three written beats'], 'Both hands enter on Dm9, followed by melody attacks on beats 2, 3 and 4. Their one-quarter spacing establishes the return to 96.', 8, 9),
    ],
    comparisons: [
      { id: 'pivot-middle-hit', firstBar: 3, lastBar: 3, prompt: 'Which attack interrupts the new pulse in the second take?',
        changes: [{ at: 1, beats: .5 }, { at: 3, beats: 1 }],
        choices: ['The high E arrives an eighth early, while the final C keeps its place', 'The opening Dm9 begins an eighth late', 'The final C moves from beat 4 to the and of 4', 'The E and C exchange pitches with their timing intact'],
        explanation: 'The first take places E5 on the and of 2. The second shortens the rest before E by an eighth and returns that time to the following rest, putting E on beat 2.' },
      { id: 'pivot-bass-cue', firstBar: 7, lastBar: 7, prompt: 'What happens to the cue for the new slow measure in take B?',
        changes: [{ at: 3, hands: '| C#4 Bb4' }],
        choices: ['The altered upper notes arrive, but the bass root and seventh drop out of that attack', 'The entire altered chord enters a quarter earlier', 'The upper altered notes resolve to a major triad', 'An extra bass pickup leads into the altered chord'],
        explanation: 'On written beat 3 the first take puts A2 and G3 under C♯4 and B♭4. Take B keeps only the right-hand pair, so the new slow downbeat loses its low marker.' },
    ],
  },
  {
    id: 'master-four-over-three', track: 'rhythm', title: 'Exchange four against three between the hands', minutes: 23,
    summary: 'Play four evenly spaced notes inside one waltz bar, then pass that faster part to the bass while the melody takes the three.',
    explanation: [
      'Divide one 3/4 bar into twelve sixteenths. The three quarter beats begin on slots 1, 5 and 9. The four equally spaced upper attacks begin on slots 1, 4, 7 and 10. Subdivide as “one-e-and-a, two-e-and-a, three-e-and-a.” The melody attacks on 1, the a of 1, the and of 2 and the e of 3. In bars 1–4, let its high points sing even where the next bass note cuts a treble note short.',
      'In bars 5–6 reverse the jobs. The arpeggio in the bass now marks the four, while the upper notes set out three quarters. At bar 7 the melody takes the four back for B♭13. Listen to the downbeat of bar 8, where the voices meet, then keep both hands on the three quarter-note attacks to release the tension.',
    ],
    example: waltz,
    steps: ['Speak all twelve sixteenths slowly. Tap your left hand on 1, 5 and 9 and your right on 1, 4, 7 and 10 for four bars.', 'Loop bars 4–6. Sing the four-note line as it moves from melody to bass, keeping your foot on the three quarters.', 'Play bars 5–8 twice. On the second pass change the upper B♭13 line while retaining its four equally spaced entrances and the three-beat cadence.'],
    check: 'Play a complete pass at 72 with a click on every quarter. Each cross-rhythm bar has just one shared onset. On bar 8 both hands meet on all three beats.',
    reading: { 'master-time-phrasing': 'Rhythmic units formed with accents, rests and pitch, and the definition of a cycle', 'master-time-afovu': 'Item 4, paragraphs 77–79, simultaneous time feels including four against three' },
    scoreChecks: [
      chartQuestion('On which sixteenths do the two independent streams coincide in bar 1?', ['Only on slot 1', 'On slots 1 and 7', 'On slots 1, 5 and 9', 'On slots 4 and 10'], 'The bass attacks on 1, 5 and 9. The right hand attacks on 1, 4, 7 and 10. Their next common onset is the following downbeat.', 1),
      chartQuestion('How should the last melody attack sit against beat 3 in the Fm9 bar?', ['G5 enters one sixteenth after the left-hand C4', 'G5 lands on beat 3 together with C4', 'G5 enters one sixteenth before C4', 'G5 waits until the and of 3'], 'The bass marks slot 9, the start of beat 3. The fourth upper attack is on slot 10, the e of 3.', 3),
      chartQuestion('Which pitches spell the four equally spaced attacks after the first hand exchange?', ['E♭3–G3–B♭3–D4 in the left hand', 'G4–B♭4–F5 in the right hand', 'E♭3–B♭3–F4–C5 in the left hand', 'G4–B♭4–D5–F5 in the right hand'], 'Bar 5 gives the four-pulse line to the bass, which arpeggiates the four tones of E♭maj7. The melody takes three quarter-beat attacks.', 5),
      chartQuestion('Which change in coordination makes the final E♭ cadence settle?', ['Three joint quarter-note attacks replace the crossing four- and three-attack lines', 'Four joint dotted-eighth attacks replace all the quarter beats', 'The bass continues in four while the melody rests for the bar', 'The melody keeps four attacks through the cadence while the bass drops out'], 'Bar 7 has a single shared downbeat. At the tonic in bar 8 both hands attack together on 1, 2 and 3.', 7, 8),
    ],
    comparisons: [
      { id: 'waltz-second-hit', firstBar: 1, lastBar: 1, prompt: 'Where does take B place the second upper attack against the bass?',
        changes: [{ at: 1, hands: '|' }, { at: 2, hands: 'G3 | Bb4' }],
        choices: ['It joins the bass on beat 2, one sixteenth later', 'It moves to the and of 1, one sixteenth earlier', 'It joins the first bass attack on the downbeat', 'It moves to the and of 2, in unison with D5'],
        explanation: 'B♭4 normally enters on the last sixteenth of beat 1. In take B it arrives with the G3 bass on beat 2 and takes the full eighth at that attack.' },
      { id: 'waltz-bass-fourth', firstBar: 5, lastBar: 5, prompt: 'What happens to the low arpeggio after the hands exchange roles in take B?',
        changes: [{ at: 5, hands: '|' }],
        choices: ['Its fourth attack disappears, leaving a gap after the high F', 'Its last two notes change order', 'The final bass D moves down an octave', 'The second and third bass attacks merge into a chord'],
        explanation: 'The last bass note is D4 on the e of 3. Removing it leaves the three upper quarter-beat attacks intact and breaks the four-note lower line.' },
    ],
  },
  {
    id: 'master-short-beat-eleven', track: 'rhythm', title: 'Move the short beat through an 11/8 vamp', minutes: 22,
    summary: 'Cue a four-gesture vamp in eleven eighths. Move its two-eighth gesture from the end to the beginning, then use it for a silent break.',
    explanation: [
      'Hear bars 1–2 as four gestures with lengths 3, 3, 3 and 2 eighths. Low notes mark the group starts on slots 1, 4, 7 and 10. In bar 1 follow F–C–F–E♭ in the bass. The last E♭ sounds briefly and releases into a rest, making the short gesture easy to hear without playing harder.',
      'In bars 3–4 the group lengths become 2, 3, 3 and 3. The bass now enters on slots 1, 3, 6 and 9. The first F and its answering rest occupy the short gesture, so the third eighth already belongs to the next bass note. Bars 5–6 alternate the two groupings. In bar 7 count the silent final two eighths as the complete fourth gesture before bringing everyone in on F in bar 8.',
    ],
    example: eleven,
    steps: ['Tap eleven even eighths and conduct four gestures. Speak “long, long, long, short” for two bars and “short, long, long, long” for two.', 'Loop bars 1 and 3 separately. Play only the four lower attacks, then add the treble fills without weakening the next low entrance.', 'Record bars 5–8 at 104 to the quarter. Clap the silent two-eighth gesture over the recording and check the first F of bar 8 against your count.'],
    check: 'Maintain eleven eighths on each pass. Cue the fourth gesture on slot 10 in bar 5, on slot 9 in bar 6, and give the whole band a two-eighth break before bar 8.',
    reading: { 'master-time-meter': 'Asymmetrical Meter, reading unequal beat groups inside one measure', santisi: 'Chapter 6, Comping in Rhythm, practice on p. 28' },
    scoreChecks: [
      chartQuestion('Which low attack cues the short gesture at the end of the first Fm9?', ['E♭3 on the tenth eighth', 'F3 on the seventh eighth', 'C3 on the fourth eighth', 'E♭3 on the ninth eighth'], 'After three groups of three eighths, E♭ enters on slot 10. It sounds for one eighth and the last eighth is a rest.', 1),
      chartQuestion('Where does the C bass enter after the grouping changes in bar 3?', ['On slot 3, after a bass attack and one eighth of rest', 'On slot 4, after three equal F attacks', 'On slot 6, at the third group', 'On slot 2, immediately after the opening F'], 'The first gesture in bar 3 contains only two eighths. Its F and rest clear the way for C3 at the start of the second gesture.', 3),
      chartQuestion('How should the fourth low entrance move between A♭maj9 and C7♭9?', ['From slot 10 to slot 9', 'From slot 9 to slot 10', 'From slot 7 to slot 6', 'From slot 11 to slot 10'], 'The first three groups of bar 5 use nine eighths. In bar 6 they use eight. The fourth group therefore starts one eighth earlier in the second bar.', 5, 6),
      chartQuestion('How long should the band wait after the written G4 ends in bar 7?', ['Two eighths, the entire short group', 'One eighth, half of the short group', 'Three eighths, one more long group', 'Four eighths, two short groups'], 'G4 fills the ninth eighth. Slots 10 and 11 are silent, then the low F and treble chord start the next measure together.', 7, 8),
    ],
    comparisons: [
      { id: 'eleven-low-cue', firstBar: 1, lastBar: 1, prompt: 'Which change makes the short group sound early in take B?',
        changes: [{ at: 5, hands: 'Eb3 | G4' }, { at: 6, hands: '| C5' }],
        choices: ['The last low E♭ moves from slot 10 to slot 9, under the G fill', 'The final upper C moves from slot 10 to slot 11', 'The third low F moves from slot 7 to slot 6', 'Every bass attack shifts later by an eighth'],
        explanation: 'Listen for the low E♭. In take A it lands with upper C. In take B it arrives one eighth sooner with upper G. The treble rhythm stays in place.' },
      { id: 'eleven-break', firstBar: 7, lastBar: 8, prompt: 'What does take B do with the break immediately before the last F minor chord?',
        changes: [{ at: 6, hands: 'C3 | Ab4 Eb5' }],
        choices: ['A sustained piano hit fills both eighths of the break', 'The pianist fills only its last eighth with a high pickup', 'The last F minor chord moves an eighth earlier', 'The right hand drops out for the whole third group'],
        explanation: 'The final group of bar 7 is a quarter rest, two eighths long. Take B fills that span with C3, A♭4 and E♭5 and still lands on bar 8 on time.' },
    ],
  },
  {
    id: 'master-bell-bass-phase', track: 'rhythm', title: 'Displace a bass response against a twelve-pulse bell', minutes: 26,
    summary: 'Keep a seven-stroke pattern in the treble while the bass alternates between the four main beats and an eighth later.',
    explanation: [
      'David Locke describes a seven-stroke bell in Afovu, part of the Ewe Yewevu repertory. The distances between strokes are 2, 2, 1, 2, 2, 2 and 1 eighths. Starting from slot 1 on this chart, the treble attacks on 1, 3, 5, 6, 8, 10 and 12. Listen to the close pair on 5–6 and the pair formed by slot 12 and the next bar’s first stroke. This piano study puts new jazz harmonies and a bass response under that timing.',
      'Count four dotted-quarter beats in each written 12/8 bar. In bars 1–2 the lower line enters on slots 1, 4, 7 and 10. The same bass notes in bars 3–4 come one eighth later, on slots 2, 5, 8 and 11. In bar 3 the shifted bass now sounds together with the bell on 5 and 8. Keep the upper part steady until bar 8, where its repeated strokes open out into a three-attack cadence.',
    ],
    example: bell,
    steps: ['Tap the seven strokes and sing the four large beats. Then listen to Locke’s Afovu example and follow the bell back to its first stroke.', 'Loop bars 1 and 3 in turn. Play their upper F–C dyad with the same touch. Count which two bass entrances line up with it in each version.', 'Play bars 5–8. Move from an on-beat lower part to a displaced one and back, then let the final tonic ring. Record and count the seven upper attacks in each of bars 5–7.'],
    check: 'Keep all seven bell attacks in their slots for seven bars. On a playback of bars 1 and 3, point to both shared attacks in each version and sing the first bass note after the shift.',
    reading: { 'master-time-afovu': 'Item 4, Afovu, paragraphs 75–79 and figure 21, bell and ensemble parts', santisi: 'Chapter 14, Rhythmic Displacement, pp. 58–60' },
    scoreChecks: [
      chartQuestion('Which two upper attacks are separated by only one eighth inside bar 1?', ['Slots 5 and 6', 'Slots 1 and 3', 'Slots 8 and 10', 'Slots 10 and 12'], 'Inside the bar the closest pair is 5–6. The other one-eighth gap in the cycle connects slot 12 to slot 1 of the next bar.', 1),
      chartQuestion('Which attacks do the bass and upper part share before the shift?', ['Slots 1 and 10, the first and fourth large beats', 'Slots 3 and 6, the ends of the first two large beats', 'Slots 4 and 7, the second and third large beats', 'Slots 5 and 8, the middles of two large beats'], 'The first bass line lands on 1, 4, 7 and 10. Of these, only 1 and 10 are also bell strokes.', 1),
      chartQuestion('Where do the hands meet once the D minor bass moves later?', ['Slots 5 and 8', 'Slots 1 and 10', 'Slots 2 and 11', 'Slots 4 and 7'], 'The lower D, A, C and A land on 2, 5, 8 and 11. The upper pattern strikes above the middle two of those bass notes.', 3),
      chartQuestion('How does the final tonic change the articulation of the timeline?', ['A long D minor chord and two shorter joint attacks replace the seven upper strokes', 'The seven upper strokes shift an octave higher', 'The right hand keeps the bell while the left plays straight eighths', 'Both hands enter on every third eighth for all four large beats'], 'The first chord of bar 8 lasts six eighths. A and D in the bass mark the third and fourth large beats, with the melody joining both.', 7, 8),
    ],
    comparisons: [
      { id: 'bell-stroke-to-bass', firstBar: 1, lastBar: 1, prompt: 'Where does take B put the second note of the close pair in the upper part?',
        changes: [{ at: 5, hands: '|' }, { at: 6, hands: 'C3 | F4 C5' }],
        choices: ['It shifts from slot 6 to slot 7 and joins the low C', 'It shifts from slot 6 to slot 5 and doubles the previous stroke', 'It moves from slot 6 to slot 4 and joins the low A', 'It stays on slot 6 but changes to a single note'],
        explanation: 'Hear the adjacent dyads on slots 5 and 6 in take A. In take B the second moves one eighth later, lining up with the third main beat in the bass.' },
      { id: 'bass-back-on-beats', firstBar: 3, lastBar: 3, prompt: 'Which part has returned to the main beats in take B?',
        changes: [{ at: 0, hands: 'D3 | F4 C5' }, { at: 1, hands: '|' },
          { at: 3, hands: 'A2 |' }, { at: 4, hands: '| F4 C5' },
          { at: 6, hands: 'C3 |' }, { at: 7, hands: '| F4 C5' },
          { at: 9, hands: 'A2 | F4 C5' }, { at: 10, hands: '|' }],
        choices: ['The four bass notes all enter one eighth earlier against the same bell', 'The entire bell enters one eighth earlier against the same bass', 'Both parts enter one eighth later', 'Only the final bass note arrives early'],
        explanation: 'Take A puts bass on 2, 5, 8 and 11. Take B restores 1, 4, 7 and 10. Tap the seven upper notes through both takes to hear that they keep their timing.' },
    ],
  },
  {
    id: 'master-sixteenth-displacement', track: 'improvisation', title: 'Displace a funk line one sixteenth at a time', minutes: 21,
    summary: 'Slide an entire three-note line across the sixteenth grid, keep the bass in place and recover the original entrance at the cadence.',
    explanation: [
      'Listen to the B♭–C–F figure in bar 1. Its short–long–short rhythm fills one quarter beat. The first low G and the low D on beat 4 stay in place in bars 1–4. The treble starts on beat 2, the e of 2, the and of 2, then beat 2 again. A later entrance borrows time from the rest after the figure. The whole bar and the intervals between the three melody attacks keep their lengths.',
      'Bars 5 and 6 reverse the displacement in a descending answer over Cm9 and F13. The Cm9 cell begins on the and of 2 and the F13 cell on the e of 2. In bar 7 the rhythm returns to beat 2 over B♭maj9. Play those three notes with light, even articulation so a listener can recognize the cell while its notes and its distance from the bass change.',
    ],
    example: funk,
    steps: ['Clap the three-note cell and speak “two-e-and-a” at 70. Move its start by one sixteenth twice and bring it back without changing the short–long–short shape.', 'Play the bass on 1 and 4 in bars 1–4. Sing each first B♭ before adding the other pitches. Record one pass and tap through the changing rest after F.', 'Apply the placements of bars 5–7 to a different three-note answer through Cm7–F7–B♭maj7. Keep the recovery on beat 2 of the tonic.'],
    check: 'At 84, identify and play all four starting positions in bars 1–4, then place the descending answer on the and of 2, the e of 2 and beat 2 through bars 5–7.',
    reading: { santisi: 'Chapter 14, Rhythmic Displacement, pp. 58–60, especially planned displacement and skipped notes on p. 59', 'master-time-phrasing': 'Working with Rhythmic Phrasing, beginning a unit on different subdivisions' },
    scoreChecks: [
      chartQuestion('Which two reference notes let you hear the small change between the first two bars?', ['Low G on beat 1 and low D on beat 4 of both bars', 'Low G on beat 2 and low D on beat 3 of both bars', 'The upper B♭ and C, which occupy the same sixteenths', 'A short G bass on each of the four quarters'], 'The left hand keeps its two positions. Against them, the upper B♭–C–F begins on 2, then on the e of 2.', 1, 2),
      chartQuestion('How could you move the bar-2 cell to its bar-3 position and still hit the low D on time?', ['Add a sixteenth before the cell and remove a sixteenth after it', 'Add a sixteenth to the middle C and keep both rests', 'Double the length of each of the three treble notes', 'Move the low D a sixteenth later with the right hand'], 'The one-beat cell moves intact. Extending the first rest and shortening the second rest by equal amounts preserves the beat-4 D.', 2, 3),
      chartQuestion('How is the right-hand rhythm maintained when the Cm9 answer changes to F13?', ['The short–long–short cell stays intact while its first note comes a sixteenth closer to beat 2', 'Its interval pattern is inverted and every note becomes a sixteenth', 'The cell moves a whole beat earlier and takes twice as long', 'The F13 version clips the middle note to a sixteenth'], 'The Cm9 figure starts on the and of 2. The next starts on the e of 2. Each cell still lasts a sixteenth, an eighth, and a sixteenth.', 5, 6),
      chartQuestion('Where does the original rhythmic placement return at the tonic?', ['On beat 2 of bar 7, with D5–C5–A4', 'On the e of 2 of bar 7, with C5–D5–F5', 'On the and of 2 of bar 8, with A4–G4–D4', 'On beat 1 of bar 7, with all three cell notes together'], 'The shorter notes in bar 7 begin immediately after the opening quarter and end at beat 3, setting the one-beat cell back on 2.', 7),
    ],
    comparisons: [
      { id: 'funk-align-beat-two', firstBar: 2, lastBar: 2, prompt: 'What placement does take B give the three-note treble figure?',
        changes: [{ at: 1, beats: .5 }, { at: 5, beats: 1 }],
        choices: ['The entire figure begins one sixteenth earlier, directly on beat 2', 'The figure begins an eighth later, on the a of 2', 'Only the last F is pushed a sixteenth later', 'The figure starts in place, but its middle note becomes shorter'],
        explanation: 'Listen from the low G to the first B♭. Take A waits a quarter and a sixteenth. Take B waits a quarter. Both still land the low D on beat 4.' },
      { id: 'funk-middle-rest', firstBar: 6, lastBar: 6, prompt: 'Which change opens up the middle of the F13 answer in take B?',
        changes: [{ at: 3, hands: '|' }],
        choices: ['The middle G becomes an eighth rest between the two short notes', 'The first A is delayed until the last D', 'The low C doubles the upper G an octave below', 'The whole answer is shortened to three adjacent sixteenths'],
        explanation: 'Take A has A4–G4–D4. Take B leaves the middle eighth empty. The outer notes and both bass attacks keep their written places.' },
    ],
  },
  {
    id: 'master-three-bar-blues', track: 'improvisation', title: 'Phrase in threes through a twelve-bar blues', minutes: 25,
    summary: 'Improvise four three-bar sentences through one B-flat blues chorus while the bass retains the usual harmonic landmarks.',
    explanation: [
      'The soloist begins a new sentence in bars 1, 4, 7 and 10. Listen for two eighths on beat 2 followed by a dotted quarter high in the phrase. The downbeat beneath each opening belongs to the bass. In bars 3, 6 and 9, both hands leave beat 4 empty. These recurrent entrances and breaths give a listener a three-bar phrase length against the twelve-bar form.',
      'The harmony has its own landmarks. The quick IV comes in bar 2. The longer move to IV begins in bar 5, in the middle of the second sentence, where the right hand lands on G, the third of E♭7. Bar 9 brings F7 and its third A as the third sentence closes. Bar 10 begins the fourth sentence on E♭7. Let the low A pickup in bar 12 lead up a semitone to the opening B♭ when you repeat.',
    ],
    example: threeBarBlues,
    steps: ['Play the bass shells and say the chord functions through a chorus. Mark the long IV on bar 5 and the V on bar 9.', 'Sing only the four entrances and the three beat-4 breaths over the playback. Start the second sentence on B♭7 a full measure before the long IV arrives.', 'Record another chorus with fresh middle bars. Keep the three-bar entrances, land on G over bar 5 and A over bar 9, and leave the final eighth of bar 12 for a pickup.'],
    check: 'Record two twelve-bar choruses. A listener should be able to tap the four phrase starts, locate IV at bar 5 and V at bar 9, and hear the return after bar 12 without an extra measure.',
    reading: { 'omt-blues': 'Basic blues and jazz blues, harmonic landmarks and the turnaround', 'master-time-phrasing': 'Working with Rhythmic Phrasing, keeping the form while a unit crosses its boundaries' },
    scoreChecks: [
      chartQuestion('What makes bar 4 the opening of a new melodic sentence before the long IV arrives?', ['The beat-2 pair and its longer third note return over B♭7', 'The low E♭ and G arrive together at the start of bar 4', 'The melody fills every beat with uninterrupted eighths', 'The rhythm changes to three quarter beats per bar'], 'Bar 3 leaves beat 4 open. The two short notes followed by the longer high note return in bar 4. E♭7 arrives a measure later.', 3, 5),
      chartQuestion('Which guide tone marks the long IV inside the second three-bar sentence?', ['G4 at the beginning of bar 5', 'A4 at the beginning of bar 5', 'D4 on beat 2 of bar 4', 'A♭4 on the last beat of bar 6'], 'G is the major third of E♭7. The low E♭ and D♭ on bar 5 beat 1 establish its root and seventh under that G.', 4, 5),
      chartQuestion('How does the melody outline the V chord at the end of the third sentence?', ['It lands on A4 above F7, descends through G4–F4, then leaves beat 4 empty', 'It starts a new beat-2 figure on A4 above F7', 'It sustains A♭4 for all four beats above F7', 'It stays on the B♭ root while the bass plays E♭7'], 'Bar 9 begins with the third of F7 for two beats. Two eighths follow on beat 3 and the final quarter is a rest.', 8, 9),
      chartQuestion('Which note cues a new chorus after the last tonic and turnaround?', ['A2 on the and of 4 in bar 12', 'A♭2 on beat 4 in bar 12', 'F4 on the downbeat of bar 12', 'D5 on the last eighth of bar 11'], 'The last bar moves back to F7. After the beat-3 F and an eighth rest, the bass picks up with A2 on the and of 4, a half step below the returning B♭2.', 11, 12),
    ],
    comparisons: [
      { id: 'blues-late-call', firstBar: 4, lastBar: 4, prompt: 'How does take B change the recognizable opening of the second sentence?',
        changes: [{ at: 1, hands: '|' }],
        choices: ['It leaves beat 2 empty, so the melody enters on its upbeat with F', 'It moves both opening eighths onto beat 1', 'It leaves the first D in place and drops the following F', 'It turns the longer B♭ into two repeated eighths'],
        explanation: 'The low B♭ shell still marks beat 1. Taking out D4 on beat 2 makes F4 on the and of 2 the first treble note.' },
      { id: 'blues-bass-connects', firstBar: 9, lastBar: 10, prompt: 'How does take B connect the V bar to the next three-bar sentence?',
        changes: [{ at: 3, hands: 'E3 |' }],
        choices: ['A low E fills the empty fourth beat and slips down to the next E♭', 'A high E enters on the and of 4 and rises to F', 'The melody holds A through beat 4 while the bass rests', 'The entire E♭7 chord arrives a quarter early'],
        explanation: 'Take A leaves the last quarter of F7 silent. Take B plays E3 on that quarter, a chromatic approach from above into the low E♭ on bar 10 beat 1.' },
    ],
  },
];
