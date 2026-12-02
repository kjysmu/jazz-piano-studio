import { hit, example } from './score-study.js';

function question(prompt, choices, explanation) {
  return { prompt, choices, explanation };
}

export const advancedPerformanceStudies = [
  {
    id: 'stride-bass-chord-leaps', track: 'rhythm', title: 'Give the left hand a stride pulse', minutes: 17,
    summary: 'Move from a low bass note to a compact chord while the right hand carries its own four-bar tune.',
    explanation: [
      'In stride piano the left hand can supply both a bass line and the chords above it. Take the first bar alone. Low F on beat 1 and C on beat 3 give the floor of the harmony. On beats 2 and 4, the same hand jumps up to A and D, the third and sixth of F. The right hand is free to phrase across those jumps.',
      'Listen to the B♭ bar next. Its second bass note is F, while its middle-register answer is D and G. The chord shape changes with the harmony, but the hand still travels between the same two jobs. Start with single bass notes and two-note answers. James P. Johnson’s or Fats Waller’s recordings offer a wider range of bass motion and rhythmic variation to explore afterward.'
    ],
    example: example('Round trip in F', 'Follow the lower staff from bass to chord on each quarter. The upper staff supplies a separate tune.', 86, [
      hit('F6', 1, 'F2 | A4'), hit('', 1, 'A3 D4 | G4'), hit('', 1, 'C3 | F4'), hit('', 1, 'A3 D4 | C5'),
      hit('B♭6', 1, 'Bb2 | D5'), hit('', 1, 'D3 G3 | Bb4'), hit('', 1, 'F2 | G4'), hit('', 1, 'D3 G3 | F4'),
      hit('Gm7', 1, 'G2 | Bb4'), hit('', 1, 'Bb3 F4 | A4'), hit('', 1, 'D3 | G4'), hit('', 1, 'Bb3 F4 | D5'),
      hit('C7', 1, 'C3 | E5'), hit('', 1, 'E3 Bb3 | D5'), hit('', 1, 'G2 | C5'), hit('', 1, 'E3 Bb3 | G4')
    ], { key: 'F', meter: '4/4' }),
    steps: ['Move silently from F2 to the A3–D4 shape. Find it three times before playing the F6 bar slowly.',
      'Play the lower staff alone for four bars. Say “bass, chord, bass, chord” and sing the next root before the hand moves.',
      'Add the upper part one bar at a time. Record two loops and listen for the melody through the left-hand chords.'],
    check: 'Complete two loops with low notes on 1 and 3, chords on 2 and 4, and the top line audible through all four changes.',
    reading: { 'levine-piano': 'Chapter 17, Stride and Bud Powell Voicings, pp. 155–157', 'jazz-america': 'Performance Practices, Rhythm Section' },
    scoreChecks: [
      question('Which two pitches are in the left-hand answer on beat 2 of bar 1?', ['A3 and D4', 'F2 and C3', 'G3 and B♭3', 'A4 and G4'], 'The low F has already sounded. The hand jumps to the third and sixth, A and D.'),
      question('On beat 3 of the B♭6 bar, what job does the low F perform?', ['It gives the fifth of B♭ as a bass note', 'It supplies the new tonic of a different bar', 'It acts as a right-hand pickup', 'It doubles the upper note G'], 'The left hand alternates B♭ and F in the bass. The fifth occupies the third beat between two midrange chords.')
    ]
  },
  {
    id: 'son-clave-piano', track: 'rhythm', title: 'Hear both sides of son clave', minutes: 16,
    summary: 'Play a three–two son clave above a two-note bass figure and locate the attacks the hands share.',
    explanation: [
      'Son clave gives many Afro-Cuban arrangements a repeating two-bar reference. Read the upper staff as one line across the barline. Its first three strokes fall on 1, the and of 2, and 4. Its answering two strokes fall on 2 and 3 of the second bar. The words “three–two” describe the order of those sides.',
      'The bass in this coordination exercise has just two attacks per bar, G on the and of 2 and C on 4. In bar 1 both bass attacks coincide with the upper part. In bar 2 both fall between the upper strokes or after them. Sing the clave while you play only the bass. A pianist in an ensemble can shape a different repeating accompaniment around that same timeline.'
    ],
    example: example('Five strokes over C minor', 'The upper staff plays the clave rhythm and the lower staff repeats the same two bass attacks in both bars.', 94, [
      hit('Cm', 1.5, '| Eb4 G4'), hit('', 1.5, 'G2 | Eb4 G4'), hit('', 1, 'C3 | G4'),
      hit('', 1, '|'), hit('', .5, '| Eb4 G4'), hit('', .5, 'G2 |'), hit('', 1, '| G4'), hit('', 1, 'C3 |')
    ], { key: 'Cm', meter: '4/4' }),
    steps: ['Count straight eighths and clap the five upper attacks. Repeat without breaking the spacing across the barline.',
      'On the keyboard play G2 and C3 alone on the and of 2 and on 4. Sing the three-side, then the two-side.',
      'Play both parts for four cycles. Ask a partner to start you on the two-side and return to the three-side one bar later.'],
    check: 'Play four cycles and identify the two shared attacks in the first bar and the separate entries in the second.',
    reading: { 'levine-piano': 'Chapter 20, Salsa and Latin Jazz, pp. 207–209, especially the two son clave directions on p. 208' },
    scoreChecks: [
      question('Where do both hands strike together on the three-side in bar 1?', ['The and of 2 and beat 4', 'Beats 1 and 3', 'Beats 2 and 3', 'The and of 1 and the and of 4'], 'The bass enters on the second and third strokes of the three-side. Its first attack is between quarter beats.'),
      question('Which beats have an upper-staff attack in bar 2?', ['2 and 3', '1 and 4', 'The and of 2 and beat 4', '1, the and of 2, and 4'], 'These two quarter-beat attacks form the two-side of the son clave. The bass maintains its own syncopation.')
    ]
  },
  {
    id: 'jazz-waltz-hemiola', track: 'rhythm', title: 'Cross a jazz waltz in groups of two', minutes: 14,
    summary: 'Feel three two-beat spans over two bars of 3/4 while the bass keeps the original downbeats audible.',
    explanation: [
      'A hemiola can fit three spans of two quarters into the same time as two bars of three. Keep saying “one, two, three” with the lower staff. The upper chords in the first pair of bars arrive on bar 1 beat 1, bar 1 beat 3, and bar 2 beat 2. Listen to their attack spacing through the change from Dm7 to G7.',
      'The G bass still marks the downbeat of bar 2, where the upper staff has a rest. That downbeat is easy to lose if you count only the upper voice. Bar 3 brings a C bass and a simpler upper line on three successive beats. The return to ordinary quarters makes the earlier cross-accent easier to hear.'
    ],
    example: example('Two against the waltz', 'Keep the bass downbeats steady through the three equally spaced upper chord attacks in bars 1–2.', 104, [
      hit('Dm7', 2, 'D3 | F4 A4'), hit('', 1, '| A4 C5'),
      hit('G7', 1, 'G2 |'), hit('', 2, '| F4 B4'),
      hit('Cmaj7', 1, 'C3 | E4 G4'), hit('', 1, '| G4'), hit('', 1, '| B4'),
      hit('C6', 2, 'C3 | E4 A4'), hit('', 1, '| G4')
    ], { key: 'C', meter: '3/4' }),
    steps: ['Clap each of the first six quarters, then accent only quarters 1, 3 and 5 of that span.',
      'Play the three upper chords alone. Have your other hand tap every waltz downbeat, including the one between the second and third chords.',
      'Play all four bars and sing the upper attacks over the bass. Invent a new upper voicing for each of the three accents.'],
    check: 'Keep the two waltz downbeats in place and reproduce the 1, 3, 2 upper attack pattern without speeding up.',
    reading: { terefenko: 'Chapter 2, Jazz Rhythm, Practicing Rhythm and Ear Training Drills, pp. 13–14', 'omt-swing': 'Syncopation' },
    scoreChecks: [
      question('Which upper attack follows the one on beat 3 of bar 1?', ['Beat 2 of bar 2', 'Beat 1 of bar 2', 'Beat 3 of bar 2', 'Beat 1 of bar 3'], 'Counting two quarter beats after bar 1 beat 3 takes you through the next downbeat to bar 2 beat 2.'),
      question('What sounds alone on the downbeat of bar 2?', ['Low G', 'The upper F–B chord', 'Low C', 'An upper A–C chord'], 'The G starts the new harmonic bar. The upper F–B chord waits until beat 2.')
    ]
  },
  {
    id: 'five-beat-comping', track: 'rhythm', title: 'Build a five-beat comping pattern', minutes: 16,
    summary: 'Group 5/4 as three quarters plus two, then place an upper chord inside the longer group.',
    explanation: [
      'Count “one two three, one two” while the foot marks five equal quarters. In this study the lower notes mark the two group starts on beats 1 and 4. In bar 1, D starts the longer group and A starts the shorter group. Both get a clear arrival, even though their spans have different lengths.',
      'The right hand inserts a Dm7 shell on the and of 2. That offbeat still belongs to the first group. Bar 2 carries the same timing to G7, while bar 3 changes the rhythm by placing the extra upper attack directly on beat 3. Follow the bass through that change and count to five before returning to the top.'
    ],
    example: example('Three steps, two steps', 'The two low pitches in each bar mark beats 1 and 4. The upper part changes its internal placement in bar 3.', 92, [
      hit('Dm7', 1.5, 'D3 | F4 C5'), hit('', 1.5, '| F4 C5'), hit('', 2, 'A2 | A4'),
      hit('G7', 1.5, 'G2 | F4 B4'), hit('', 1.5, '| F4 B4'), hit('', 2, 'D3 | G4'),
      hit('Cmaj7', 2, 'C3 | E4 B4'), hit('', 1, '| E4 B4'), hit('', 2, 'G2 | G4'),
      hit('C6', 3, 'C3 | E4 A4'), hit('', 2, 'G2 | E4')
    ], { key: 'C', meter: '5/4' }),
    steps: ['Tap five even quarters, accenting 1 and 4. Count the two groups aloud for four measures.',
      'Loop the Dm7 bar. Add the upper shell on the and of 2 without moving the low A off beat 4.',
      'Play the entire progression. Record another pass shifting only the middle attack of bar 2 onto beat 3.'],
    check: 'Deliver four complete five-beat bars with every second bass attack on beat 4, including the bar with the altered upper rhythm.',
    reading: { terefenko: 'Chapter 2, Jazz Rhythm, Practicing Rhythm on a single pitch, p. 13', jazzology: 'Chapter 9, Jazz Piano Comping' },
    scoreChecks: [
      question('Which count begins the two-quarter group in the Dm7 bar?', ['Beat 4', 'Beat 3', 'The and of 2', 'Beat 5'], 'The first group lasts three quarters. Low A marks the beginning of the second group.'),
      question('How does the interior right-hand attack change from bar 2 to bar 3?', ['It moves from the and of 2 to beat 3', 'It moves from beat 4 to beat 5', 'It moves from beat 1 to the and of 1', 'It disappears in bar 3'], 'The G7 shell returns after one and a half beats. The Cmaj7 shell returns after two full beats.')
    ]
  },
  {
    id: 'seven-eighths-groups', track: 'rhythm', title: 'Regroup a seven-eighth groove', minutes: 15,
    summary: 'Compare 2+2+3 and 3+2+2 over the same length of bar and keep the eighth-note speed constant.',
    explanation: [
      'In 7/8 the bar contains seven eighth notes. A useful way to feel them is in shorter groups. In bars 1 and 2 the three attacks begin on eighths 1, 3 and 5. Their lengths are two, two and three eighths. Dotted-quarter values in the final group give that part of the bar a little more room.',
      'In bar 3 the three-eighth span moves to the front. The attacks now begin on eighths 1, 4 and 6. The bass and upper chords move together so you can hear the grouping without having to infer an accent from dynamics. Play all seven subdivisions quietly under your breath as the pattern changes.'
    ],
    example: example('Shift the long group', 'Compare the position of the dotted quarter in the first pair of bars and the last pair.', 82, [
      hit('Em7', 1, 'E3 | G4 D5'), hit('', 1, 'B2 | B4'), hit('', 1.5, 'D3 | G4'),
      hit('Am7', 1, 'A2 | G4 C5'), hit('', 1, 'E3 | E5'), hit('', 1.5, 'G2 | C5'),
      hit('Em7', 1.5, 'E3 | G4 D5'), hit('', 1, 'B2 | B4'), hit('', 1, 'D3 | G4'),
      hit('Am7', 1.5, 'A2 | G4 C5'), hit('', 1, 'E3 | E5'), hit('', 1, 'G2 | C5')
    ], { key: 'Em', meter: '7/8' }),
    steps: ['On one repeated E, play two groups of two eighths and one group of three. Count all seven subdivisions for two bars.',
      'Change to 3+2+2 without changing the distance between successive counted eighths. Mark the first eighth of each group with a finger tap.',
      'Play the two chord changes through both groupings. Sing the low line and lengthen only the group marked by a dotted quarter.'],
    check: 'Move from bar 2 to bar 3 with a continuous eighth pulse, and name the three attack positions in each grouping.',
    reading: { terefenko: 'Chapter 2, Jazz Rhythm, rhythmic practice and dictation, pp. 13–14' },
    scoreChecks: [
      question('On which numbered eighths do the three attacks in bar 3 begin?', ['1, 4 and 6', '1, 3 and 5', '1, 3 and 6', '1, 4 and 7'], 'Three eighths elapse before the second attack and two more before the third.'),
      question('Where is the dotted-quarter span in bar 1?', ['In the last group, starting on eighth 5', 'In the first group, starting on eighth 1', 'In the second group, starting on eighth 3', 'Across the entire seven-eighth bar'], 'Two quarters account for the first four eighths. The remaining three eighths make the dotted quarter.')
    ]
  },
  {
    id: 'displace-a-comping-riff', track: 'rhythm', title: 'Carry a three-eighth riff over the barline', minutes: 17,
    summary: 'Repeat a chord every three eighths and listen for the point where it meets the four-beat downbeat again.',
    explanation: [
      'Play the upper F–A dyad and count three even eighths until its next attack. Bar 1 has three upper attacks on 1, the and of 2, and 4. Continue the same interval from the last of these. Bar 2 starts with an unaccompanied bass C, and the upper dyad enters on the and of 1.',
      'Three bars of 4/4 contain twenty-four eighths, which fit eight three-eighth spans. The ninth upper attack can therefore meet the downbeat of bar 4. Some notes in earlier bars are short because the lower part enters separately at a barline. Use the starts of the upper notes to measure the repeating interval.'
    ],
    example: example('Round the barline', 'Low C marks the start of each measure. The upper dyad returns to the same downbeat in bar 4.', 96, [
      hit('F/C', 1.5, 'C3 | F4 A4'), hit('', 1.5, '| F4 A4'), hit('', 1, '| F4 A4'),
      hit('', .5, 'C3 |'), hit('', 1.5, '| F4 A4'), hit('', 1.5, '| F4 A4'), hit('', .5, '| F4 A4'),
      hit('', 1, 'C3 |'), hit('', 1.5, '| F4 A4'), hit('', 1.5, '| F4 A4'),
      hit('', 2, 'C3 | F4 A4'), hit('', 2, '|')
    ], { key: 'F', meter: '4/4' }),
    steps: ['Count a straight-eighth grid through three bars. Clap every third subdivision beginning on the first downbeat.',
      'Play C3 on each barline and the dyad on its own clock. Practise just the last hit of one bar and the first hit of the next.',
      'Loop the full four bars. After the return, use the two-beat rest to hear the next starting pitch before playing.'],
    check: 'Land both hands together on the first and fourth downbeats and place the bar-2 and bar-3 upper entries without an extra attack on beat 1.',
    reading: { santisi: 'Chapter 14, Rhythmic Displacement', 'omt-swing': 'Syncopation' },
    scoreChecks: [
      question('When does the upper dyad first sound in bar 2?', ['On the and of 1', 'On beat 1', 'On beat 2', 'On the and of 4'], 'The preceding attack was beat 4 of bar 1. Three eighths later is the and of 1 in bar 2.'),
      question('How many three-eighth intervals separate the first attack and its return on bar 4 beat 1?', ['Eight', 'Three', 'Six', 'Twelve'], 'Three four-beat bars contain twenty-four eighths. Dividing by three eighths per interval gives eight intervals.')
    ]
  },
  {
    id: 'bebop-pickup-and-cadence', track: 'improvisation', title: 'Carry a pickup through ii–V–I', minutes: 18,
    summary: 'Start a bebop-style line late in the ii bar, cross the dominant, and land a semitone away on the tonic.',
    explanation: [
      'A pickup can begin well after the bass has told you where you are. Bar 1 gives you a Dm7 shell and a beat and a half before the right hand enters. From the and of 2, D–F–A–C outlines the whole minor seventh chord. The final A points upward to B, the third of the incoming G7, on the next downbeat.',
      'The line changes direction over G7. D♭, the lowered fifth, appears on beat 4 for one eighth before B approaches the Cmaj7 root from below. The last C has time to ring. Use the even playback to locate the written attacks, then try a swung placement by ear while keeping the three chord changes in time.'
    ],
    example: example('A late takeoff', 'Hear the first right-hand D after the initial Dm7 shell. Follow the last three upper pitches of the dominant into the tonic.', 92, [
      hit('Dm7', 1.5, 'D3 F3 C4 |'), hit('', .5, '| D4'), hit('', .5, '| F4'), hit('', .5, '| A4'), hit('', .5, '| C5'), hit('', .5, '| A4'),
      hit('G7', .5, 'G2 F3 | B4'), hit('', .5, '| D5'), hit('', 1, '| F5'), hit('', .5, '| E5'), hit('', .5, '| D5'), hit('', .5, '| Db5'), hit('', .5, '| B4'),
      hit('Cmaj7', 2, 'C3 B3 | C5'), hit('', 1, '| G4'), hit('', 1, '| E4')
    ], { key: 'C', meter: '4/4' }),
    steps: ['Play the three low harmonies and sing B over G7 and C over Cmaj7. Count four beats for each harmony.',
      'Loop just the pickup and the first B. Play it evenly, then move the offbeats a little later without moving that B.',
      'Keep the pickup and last B–C. Invent two different paths through the middle of the dominant bar and record both.'],
    check: 'Play three versions whose pickup still begins on the and of 2 and whose last dominant note resolves from B to C on beat 1.',
    reading: { 'levine-theory': 'Chapter 6, From Scales to Music, and Chapter 7, The Bebop Scales', 'boling-online': 'Voicing/Arpeggio/Bebop Scale' },
    scoreChecks: [
      question('What is the first right-hand attack after the opening Dm7 shell?', ['D4 on the and of 2', 'F4 on beat 1', 'C5 on beat 3', 'A4 on the and of 1'], 'The shell lasts one and a half beats before the D that starts the arpeggio.'),
      question('Which two right-hand notes connect the end of G7 to the start of Cmaj7?', ['B4 rising to C5', 'D♭5 falling to C5', 'F5 falling to E5', 'G4 rising to A4'], 'D♭ appears on beat 4. B occupies the final eighth and rises a semitone into the tonic.')
    ]
  },
  {
    id: 'guide-tone-counterpoint', track: 'improvisation', title: 'Improvise against a guide-tone line', minutes: 17,
    summary: 'Make two singable voices trace a ii–V–I with contrary motion at the harmonic boundaries.',
    explanation: [
      'Play the lower voice by itself. C in the first bar is the seventh of Dm7. At bar 2 it drops a half step to B, the third of G7. Across that same barline the upper A rises to D. Hearing the two directions separately makes the change audible even with both chord roots absent.',
      'Another small resolution crosses into bar 3. Lower F, the seventh of G7, falls to E, the third of Cmaj7. At the same instant upper B rises to C. Practise those two half steps together, then improvise new upper notes between the two written barlines.'
    ],
    example: example('Two voices through a cadence', 'Sing the lower C–B and F–E connections, then trace how the upper voice moves over each one.', 78, [
      hit('Dm7', 2, 'C4 | F4'), hit('', 2, 'C4 | A4'),
      hit('G7', 2, 'B3 | D5'), hit('', 2, 'F3 | B4'),
      hit('Cmaj7', 2, 'E3 | C5'), hit('', 2, 'B3 | G4'),
      hit('C6', 2, 'A3 | E4'), hit('', 2, 'G3 | C5')
    ], { key: 'C', meter: '4/4' }),
    steps: ['Sing the lower notes in half notes while you supply one root per measure on the keyboard.',
      'Play bars 2 and 3. Stop on F against B, sing both predicted resolutions, then play E against C.',
      'Keep every lower pitch. Improvise an upper part that still rises across the first two barlines, leaving at least one half-note space.'],
    check: 'Perform both lines from memory, name both lower semitone resolutions, and record a distinct upper line over the unchanged lower one.',
    reading: { santisi: 'Chapter 17, Jazz Counterpoint, Tension Resolution as Counterpoint', 'boling-online': 'II–V–I Voice-leading' },
    scoreChecks: [
      question('Which lower pitch begins the G7 bar, and what was the lower pitch immediately before it?', ['B3 after C4', 'F3 after B3', 'E3 after F3', 'G3 after A3'], 'C4, the seventh of Dm7, resolves down one semitone to B3, the third of G7.'),
      question('What happens to the two voices at the G7–Cmaj7 boundary?', ['Lower F falls to E while upper B rises to C', 'Both voices rise by a whole tone', 'Lower F rises to G while upper B stays put', 'Both voices fall toward the bass C'], 'The voices travel in opposite directions by a semitone, resolving the dominant’s tritone.')
    ]
  },
  {
    id: 'pentatonic-interval-ladders', track: 'improvisation', title: 'Build a line from pentatonic leaps', minutes: 15,
    summary: 'Skip across C minor pentatonic in pairs, then shape a descent using the same five pitch classes.',
    explanation: [
      'C minor pentatonic contains C, E♭, F, G and B♭. Each of the first four gestures leaps up from one of those notes. Bar 1 opens with C–G and E♭–B♭. Bar 2 continues F–C and G–E♭. That last leap is a minor sixth, so the hand travels farther even though the rhythm stays the same.',
      'The resulting line alternates an upward reach with a lower restart. Bar 3 finally lets the melody descend through B♭, G, F and E♭. When you improvise, let one interval stand out and give the listener a shorter answer. The five-note limit leaves room to work on register and phrase length.'
    ],
    example: example('Four upward calls', 'Each opening pair spans at least a fifth. The descending response comes to rest on middle C.', 88, [
      hit('Cm7', 1, 'C3 Bb3 | C4'), hit('', 1, '| G4'), hit('', 1, '| Eb4'), hit('', 1, '| Bb4'),
      hit('', 1, 'C3 | F4'), hit('', 1, '| C5'), hit('', 1, '| G4'), hit('', 1, '| Eb5'),
      hit('', 1, 'C3 Bb3 | Bb4'), hit('', 1, '| G4'), hit('', 1, '| F4'), hit('', 1, '| Eb4'),
      hit('', 2, 'C3 | C4'), hit('', 2, '|')
    ], { key: 'Cm', meter: '4/4' }),
    steps: ['Name and sing the five pitch classes. Play the four rising pairs slowly, allowing the wrist to travel to each upper note.',
      'Play bars 1 and 2 using just the lower pitch of each pair, then repeat with only the upper pitches.',
      'Keep two of the pairs and write a two-bar response drawn from the same five-note pool. Include a rest long enough to breathe.'],
    check: 'Play four connected bars without adding a sixth pitch class and reproduce the G4–E♭5 leap without searching.',
    reading: { 'levine-piano': 'Chapter 15, Pentatonic Scales', santisi: 'Chapter 15, Improvising with Pentatonic Scales, Intervallic Links' },
    scoreChecks: [
      question('Which opening pair spans a minor sixth?', ['G4 to E♭5', 'C4 to G4', 'E♭4 to B♭4', 'F4 to C5'], 'G up to E♭ in the next octave spans eight semitones. Each of the other written pairs spans seven.'),
      question('Which four upper notes make the descending response in bar 3?', ['B♭–G–F–E♭', 'C–G–E♭–B♭', 'F–C–G–E♭', 'B♭–A♭–G–F'], 'Starting on B♭, the answer moves down through three more members of C minor pentatonic.')
    ]
  },
  {
    id: 'side-slip-and-return', track: 'improvisation', title: 'Side-slip a phrase and bring it home', minutes: 15,
    summary: 'Move an entire four-note idea up a semitone over a fixed minor harmony, then resolve it on schedule.',
    explanation: [
      'Bar 1 establishes D–F–G–A against a Dm7 shell. In bar 2 every pitch of that four-note idea moves up one semitone, producing E♭–G♭–A♭–B♭. The bass keeps D in place. Keeping the same note lengths and contour lets the listener recognize the idea through its new tension.',
      'At the bar 3 downbeat, B♭ gives way to A. That small downward move brings the melody back to the fifth of Dm7. The line then retraces G–F–D. Decide where the outside phrase will end before practising it, and sing the return over a D bass until it feels intentional.'
    ],
    example: example('One bar away', 'The left hand stays with D minor. Listen to the upper B♭ resolve down to A at the start of bar 3.', 84, [
      hit('Dm7', 1, 'D3 F3 C4 | D4'), hit('', 1, '| F4'), hit('', 1, '| G4'), hit('', 1, '| A4'),
      hit('', 1, 'D3 F3 C4 | Eb4'), hit('', 1, '| Gb4'), hit('', 1, '| Ab4'), hit('', 1, '| Bb4'),
      hit('', 1, 'D3 F3 C4 | A4'), hit('', 1, '| G4'), hit('', 1, '| F4'), hit('', 1, '| D4'),
      hit('', 2, 'D3 F3 C4 | D4'), hit('', 2, '|')
    ], { key: 'Dm', meter: '4/4' }),
    steps: ['Play the first two melodic bars without bass and compare all four corresponding notes, one pair at a time.',
      'Add the repeated Dm7 shell. Loop B♭4–A4 above it and listen for the arrival of the chord’s fifth.',
      'Use only the first two beats of the outside phrase on a second pass and return two beats earlier. Keep the bass and pulse steady.'],
    check: 'Produce a full-bar and a half-bar side-slip, preserve the interval shape in each, and land on an identifiable Dm7 chord tone.',
    reading: { 'levine-theory': 'Chapter 8, Playing “Outside”', jazzology: 'Chapter 12, Devices for Improvisation' },
    scoreChecks: [
      question('Which pitch in bar 2 corresponds to the F in bar 1?', ['G♭', 'G natural', 'E natural', 'F natural'], 'Every upper note moves up one semitone. F becomes G♭ at the same rhythmic position.'),
      question('Which pitch stays fixed in the bass while the upper phrase side-slips?', ['D', 'E♭', 'A♭', 'B♭'], 'D is the bottom note of the repeated Dm7 shell in all four measures.')
    ]
  },
  {
    id: 'whole-tone-dominant', track: 'improvisation', title: 'Resolve a whole-tone dominant line', minutes: 16,
    summary: 'Use whole-tone color over C7♯5 and resolve its raised fifth into the third of F major.',
    explanation: [
      'The outer bars give this effect a clear destination. Gm7 in bar 1 sets up C7♯5 in bar 2, and Fmaj7 answers in bar 3. For the C bar, a useful collection is C, D, E, F♯, G♯ and B♭. Consecutive pitch classes in that set lie a whole step apart, including B♭ back to C.',
      'Follow the last two right-hand notes in bar 2. E leaps to G♯, the raised fifth of C, and that G♯ rises just a half step to A over Fmaj7. The short change of distance at the barline gives the whole-tone sound a specific release. Try several routes through the six pitches while preserving the same last G♯ and arrival A.'
    ],
    example: example('A bright edge on V', 'The middle bar uses eight even eighths from C whole tone. Sing its last pitch up to the first note of bar 3.', 86, [
      hit('Gm7', 1, 'G2 F3 | G4'), hit('', 1, '| Bb4'), hit('', 1, '| D5'), hit('', 1, '| F5'),
      hit('C7♯5', .5, 'C3 Bb3 | E5'), hit('', .5, '| D5'), hit('', .5, '| C5'), hit('', .5, '| Bb4'),
      hit('', .5, '| G#4'), hit('', .5, '| F#4'), hit('', .5, '| E4'), hit('', .5, '| G#4'),
      hit('Fmaj7', 2, 'F3 E4 | A4'), hit('', 1, '| G4'), hit('', 1, '| F4')
    ], { key: 'F', meter: '4/4' }),
    steps: ['Play C–D–E–F♯–G♯–B♭–C and sing each whole step. Add a low C on the first note.',
      'Loop the last eighth of bar 2 into the first half note of bar 3. Name the raised fifth and its target third.',
      'Compose a different one-bar C whole-tone line that ends on G♯. Play it between the same Gm7 and Fmaj7 bars.'],
    check: 'Improvise two distinct C7♯5 bars using the six pitch classes, with a clear half-step resolution to A in both takes.',
    reading: { 'levine-piano': 'Chapter 9, Whole-Tone Scale Harmony', 'levine-theory': 'Chapter 3, Whole-Tone Scale Harmony' },
    scoreChecks: [
      question('Why is the last G♯ in bar 2 a strong approach to the next A?', ['It is C7’s raised fifth and rises by a semitone', 'It is the tonic of F major', 'It falls a whole step to A', 'It is the seventh of Gm7'], 'The chord symbol explains G♯ inside the dominant bar. Its half-step resolution lands on the third of Fmaj7.'),
      question('Which pitch in the written C7♯5 line supplies C’s minor seventh?', ['B♭', 'B natural', 'F♯', 'D'], 'The descending line passes through B♭ before G♯. B♭ is ten semitones above C.')
    ]
  },
  {
    id: 'augment-a-solo-cell', track: 'improvisation', title: 'Stretch a motif without slowing the beat', minutes: 14,
    summary: 'Double the values of a two-beat figure, then use its new rhythm to carry a motif across a chord change.',
    explanation: [
      'Bar 1 gives F, A and C the values eighth, eighth and quarter. The right hand then leaves two beats empty. In bar 2 the three pitches return as quarter, quarter and half. Doubling every duration is rhythmic augmentation. The quarter-note pulse and the bar length stay the same.',
      'Bars 3 and 4 repeat that experiment on G–B♭–D. In bar 3 the notes belong to Gm7. In bar 4 the harmony underneath changes to C9, so the same D becomes the ninth and lasts two beats. A familiar gesture can carry the ear through a harmonic change when its new ending is chosen deliberately.'
    ],
    example: example('Short answer, long answer', 'The melody fills two beats in bars 1 and 3 and a complete measure in bars 2 and 4.', 90, [
      hit('Fmaj7', .5, 'F2 E3 | F4'), hit('', .5, '| A4'), hit('', 1, '| C5'), hit('', 2, '|'),
      hit('', 1, 'F2 E3 | F4'), hit('', 1, '| A4'), hit('', 2, '| C5'),
      hit('Gm7', .5, 'G2 F3 | G4'), hit('', .5, '| Bb4'), hit('', 1, '| D5'), hit('', 2, '|'),
      hit('C9', 1, 'C3 E3 Bb3 | G4'), hit('', 1, '| Bb4'), hit('', 2, '| D5')
    ], { key: 'F', meter: '4/4' }),
    steps: ['Tap the first two rhythms against constant quarter notes and say which count receives the third attack in each version.',
      'Play bars 3 and 4 and listen to D change its harmonic role over the two different bass notes.',
      'Choose three new notes and repeat the two-beat and four-beat versions. Sing the last pitch first to check it against the second harmony.'],
    check: 'Play both rhythmic sizes over an unchanged click and identify the ninth by ear when the stretched phrase lands on D over C9.',
    reading: { jazzology: 'Chapter 12, Devices for Improvisation', terefenko: 'Chapter 21, Phrase Models' },
    scoreChecks: [
      question('On what beat does C5 begin in bar 2 of the augmented version?', ['Beat 3', 'Beat 2', 'The and of 2', 'Beat 4'], 'The two opening notes each take a quarter. The longer final note enters after those two beats.'),
      question('Which role does the last D5 acquire when the bass changes from G to C?', ['It becomes the ninth of C9', 'It becomes the third of C9', 'It becomes the seventh of C9', 'It becomes the raised fifth of C9'], 'D is the fifth of Gm7. Above C, the same pitch is a second or ninth.')
    ]
  },
  {
    id: 'two-beat-to-four', track: 'repertoire', title: 'Arrange a head in two and in four', minutes: 17,
    summary: 'Play the same short melody twice and change the bass from a two-beat pulse to walking quarters.',
    explanation: [
      'The first statement puts a bass note and a melody note together on beats 1 and 3. The silence on 2 and 4 lets the two-beat feel breathe. Sing the four melody notes across the first two bars, A–C then B♭–G. Their attack points and short lengths will remain the same in the second statement.',
      'Bars 3 and 4 fill the empty bass beats with connecting quarters. F–A–C–F♯ leads into the G that starts bar 4. The motion from F♯ to G makes the barline audible under the unchanged head. Two-beat and four-beat bass both occur in swing-era rhythm sections. Listen for the effect of the bass density on the melody when comparing them.'
    ],
    example: example('Crosswalk', 'The upper tune repeats exactly. Listen below it as the second pair of bars adds bass attacks on beats 2 and 4.', 96, [
      hit('F', 1, 'F2 | A4'), hit('', 1, '|'), hit('', 1, 'C3 | C5'), hit('', 1, '|'),
      hit('Gm7', 1, 'G2 | Bb4'), hit('', 1, '|'), hit('C7', 1, 'C3 | G4'), hit('', 1, '|'),
      hit('F', 1, 'F2 | A4'), hit('', 1, 'A2 |'), hit('', 1, 'C3 | C5'), hit('', 1, 'F#2 |'),
      hit('Gm7', 1, 'G2 | Bb4'), hit('', 1, 'Bb2 |'), hit('C7', 1, 'C3 | G4'), hit('', 1, 'E2 |')
    ], { key: 'F', meter: '4/4' }),
    steps: ['Play the head alone and release each quarter on time. Have your left hand tap 1 and 3.',
      'Play both bass versions with the sung head. Loop F♯2–G2 at the barline and E2–F2 when the four bars repeat.',
      'Record the four-bar arrangement twice. On the second take, create a different note on beat 2 of the walking F bar and retain the F♯ approach.'],
    check: 'A listener can sing the same four-note melody after either bass treatment and identify where the lower part switches to four quarters.',
    reading: { 'jazz-america': 'Performance Practices, Rhythm Section, bass', santisi: 'Chapter 7, Walking Bass Lines' },
    scoreChecks: [
      question('What changes on beats 2 and 4 in bar 3 compared with bar 1?', ['The lower staff adds A2 and F♯2 while the melody rests', 'The upper staff adds an octave above C', 'Both hands rest for all four beats', 'The meter changes from two quarters to four'], 'The walking version fills both empty bass beats. The written upper part retains its original attacks and rests.'),
      question('Which last note of bar 3 approaches the G bass of bar 4 by a semitone?', ['F♯2', 'C3', 'E2', 'A2'], 'F♯2 is immediately below G2. That ascending semitone connects the walking line across the barline.')
    ]
  },
  {
    id: 'reharmonize-the-same-melody', track: 'repertoire', title: 'Reharmonize a melody without moving it', minutes: 18,
    summary: 'Compare two harmonizations of a two-bar head and hear how the same melody pitch takes on a new function.',
    explanation: [
      'Begin with the upper staff alone. Its four half notes are E–G then A–G. In the first setting, Cmaj7 supports the first pair and Fmaj9 supports the second. The G that closes bar 2 is the ninth above F. The left hand puts E, the major seventh, under that color.',
      'Bars 3 and 4 repeat the tune in the same register and rhythm. This time Am7 turns the first E and G into fifth and seventh, while Dm11 makes the last G an eleventh. The final bass has changed and so has the meaning of a pitch you can still sing in exactly the same way. Compare the settings at one tempo and dynamic.'
    ],
    example: example('Two views from the same window', 'Bars 1–2 and 3–4 share an identical melody. Compare the two Gs that end those statements.', 77, [
      hit('Cmaj7', 2, 'C3 B3 | E4'), hit('', 2, 'C3 B3 | G4'),
      hit('Fmaj9', 2, 'F3 E4 | A4'), hit('', 2, 'F3 E4 | G4'),
      hit('Am7', 2, 'A2 G3 | E4'), hit('', 2, 'A2 G3 | G4'),
      hit('Dm11', 2, 'D3 F3 C4 | A4'), hit('', 2, 'D3 F3 C4 | G4')
    ], { key: 'C', meter: '4/4' }),
    steps: ['Sing E–G–A–G twice at the same speed while playing only the bass roots C–F and A–D.',
      'Alternate the last sonority of bar 2 with the last sonority of bar 4. Hold G with your voice as the left-hand root changes.',
      'Choose one more harmony for either bar. Spell its relationship to both melody pitches and play it in place without changing the tune.'],
    check: 'Play both settings from memory and identify the last G as the ninth of F in one take and the eleventh of D in the other.',
    reading: { 'levine-theory': 'Chapter 13, Basic Reharmonization', jazzology: 'Chapter 11, Reharmonizing a Melody' },
    scoreChecks: [
      question('What is the final melody G over the D bass in bar 4?', ['The eleventh', 'The minor seventh', 'The major ninth', 'The fifth'], 'G is a fourth above D in simple-interval terms, called the eleventh as a chord extension.'),
      question('How many of the four melody attacks change pitch between the two settings?', ['None', 'One', 'Two', 'All four'], 'Both versions play E4, G4, A4 and G4 in half notes. The bass and inner notes supply the reharmonization.')
    ]
  },
  {
    id: 'solo-to-trio-handoff', track: 'repertoire', title: 'Hand the bass line to a trio partner', minutes: 16,
    summary: 'Convert a solo-piano ii–V into a lighter ensemble texture while keeping the same melody and harmonic guides.',
    explanation: [
      'In bars 1 and 2 the piano has the bass job. G2 supports the Gm7 melody F–D, and C3 supports E–G over C7. Notice the gap between those roots and the upper line. It gives the solo texture a clear bottom even when the melody rests or changes direction.',
      'Bars 3 and 4 show the pianist’s part after an imagined bassist takes those roots. The left hand now has B♭ and F over Gm7, then B♭ and E over C7. One note stays in place while the other falls by a semitone. The playback isolates the piano part, so sing or play the missing bass roots separately when checking the new arrangement.'
    ],
    example: example('Passing the bottom line', 'The low G and C of the solo version give way to middle-register shells in the trio part.', 82, [
      hit('Gm7', 2, 'G2 F3 | Bb4 F5'), hit('', 2, 'G2 | F4 Bb4 D5'),
      hit('C7', 2, 'C3 Bb3 | E5'), hit('', 2, 'C3 Bb3 | E5 G5'),
      hit('Gm7', 2, 'Bb3 F4 | F5'), hit('', 2, 'Bb3 F4 | D5'),
      hit('C7', 2, 'Bb3 E4 | E5'), hit('', 2, 'Bb3 E4 | G5')
    ], { key: 'F', meter: '4/4' }),
    steps: ['Play bars 1–2 and name the melody in pitch classes. Mark which hand supplies the roots.',
      'Play just the left hand of bars 3–4. Sing G under its first shell and C under the second. Listen for the shared B♭.',
      'Rehearse with a partner or a recording of your own G–C bass. Start with the solo texture, then let the partner take the roots on the repeat.'],
    check: 'Switch from solo to trio on cue and identify both guide tones while keeping the melody recognizable by ear.',
    reading: { jazzology: 'Chapter 9, Jazz Piano Comping', 'levine-piano': 'Chapter 7, Left-Hand Voicings', 'berklee-course': 'Lesson 11, Arranging Techniques for Solo Piano' },
    scoreChecks: [
      question('Which pitch belongs to the left-hand pair in both trio bars?', ['B♭3', 'G2', 'F4', 'E4'], 'B♭ is the third of Gm7 and becomes the seventh of C7. The other member of the pair moves from F to E.'),
      question('What is the lowest note played by the piano on the downbeat of bar 3?', ['B♭3', 'G2', 'F4', 'D5'], 'The trio arrangement leaves the low G to the bass player. B♭3 is the lower member of the piano shell.')
    ]
  },
  {
    id: 'rubato-to-pulse', track: 'repertoire', title: 'Lead a rubato opening into time', minutes: 15,
    summary: 'Use a written pickup and a shared downbeat to move from a flexible ballad opening into a steady pulse.',
    explanation: [
      'The playback gives you a measured version of this ballad opening so you can learn the pitches and releases. In your own solo version, let the long A at the start breathe and listen for the fall through G to F. Bar 2 gives D two beats, then B one beat. Its brief silence leaves space for the final G pickup.',
      'From that pickup onward, agree on one pulse. The pickup is a half beat before the Cmaj7 downbeat, where the low C and melody E arrive together. Four even melody quarters in bar 3 make the new tempo clear. In a duo, a visible breath or nod can prepare this entry after the freer opening.'
    ],
    example: example('Before the count begins', 'Learn the measured model first. In a personal take, give the opening phrase rubato and settle into tempo at the G pickup.', 66, [
      hit('Dm7', 2, 'D3 F3 C4 | A4'), hit('', 1, '| G4'), hit('', 1, '| F4'),
      hit('G7', 2, 'G2 F3 | D5'), hit('', 1, '| B4'), hit('', .5, '|'), hit('', .5, '| G4'),
      hit('Cmaj7', 1, 'C3 B3 | E4'), hit('', 1, '| G4'), hit('', 1, '| A4'), hit('', 1, '| B4'),
      hit('C6/9', 2, 'C3 A3 | D5'), hit('', 2, 'C3 G3 | D4 A4 C5')
    ], { key: 'C', meter: '4/4' }),
    steps: ['Play the measured model and count the rest and pickup in the final beat of bar 2.',
      'Turn off the playback and sing bars 1–2. Lengthen the first A by a different amount on each pass, then tap a chosen pulse before G.',
      'Record the opening twice. In both takes, count eight steady quarters from bar 3 to the release of bar 4.'],
    check: 'Give two differently paced openings whose last pickup consistently leads into an identifiable, steady four-beat pulse.',
    reading: { 'berklee-course': 'Lesson 11, Arranging Techniques for Solo Piano', terefenko: 'Appendix D, Guide to Making Transcriptions, for checking the timing of your take' },
    scoreChecks: [
      question('Where is the written G pickup immediately before Cmaj7?', ['On the and of 4 in bar 2', 'On beat 3 in bar 1', 'On beat 4 in bar 3', 'On beat 1 in bar 2'], 'D lasts two beats, B lasts one, and a half-beat rest occupies the first half of beat 4.'),
      question('Which outer notes mark the first Cmaj7 downbeat?', ['C3 below E4', 'G2 below D5', 'D3 below A4', 'C3 below B4'], 'The low C and melodic E arrive together at the start of the newly steady third bar.')
    ]
  },
  {
    id: 'transcribe-the-release', track: 'repertoire', title: 'Transcribe releases as well as attacks', minutes: 14,
    summary: 'Compare two performances with the same pitches and entry points and identify exactly where the pianist leaves air.',
    explanation: [
      'If you write only the attacks, these two phrases look identical. The first version carries F all the way to the offbeat A, then gives G and E a full quarter each. Its second bar uses two half notes, D and C. Keep tapping quarters after each attack and listen for how long the sound continues.',
      'The second version begins at bar 3 with a short F and a full beat of silence before the same A. G and E now leave an eighth rest behind them. In bar 4 each long pitch becomes a quarter followed by a quarter rest. The written rests represent intentional releases that you can reproduce with fingers and pedal.'
    ],
    example: example('The space after the note', 'The upper melody has identical attack points in bars 1–2 and 3–4. Compare the silence before A and after the final C.', 76, [
      hit('', 1.5, 'F4'), hit('', .5, 'A4'), hit('', 1, 'G4'), hit('', 1, 'E4'),
      hit('', 2, 'D4'), hit('', 2, 'C4'),
      hit('', .5, 'F4'), hit('', 1), hit('', .5, 'A4'), hit('', .5, 'G4'), hit('', .5), hit('', .5, 'E4'), hit('', .5),
      hit('', 1, 'D4'), hit('', 1), hit('', 1, 'C4'), hit('', 1)
    ], { key: 'C', meter: '4/4' }),
    steps: ['Clap only the attack points through both phrases. Check that both clapping patterns match.',
      'Sing the second phrase and stop each sound immediately when its written rest begins. Copy it on the keyboard with the pedal up.',
      'Choose two beats of a recorded theme from your listening library. Mark its attacks first, then identify one release by singing it against a pulse.'],
    check: 'Play both versions with identical note starts and reproduce at least three of the deliberate gaps in the shorter version.',
    reading: { terefenko: 'Appendix D, Guide to Making Transcriptions', 'boling-online': 'Ten Recommended Solos for Transcription, transcription tips' },
    scoreChecks: [
      question('How long is the silence between the F and A in bar 3?', ['One quarter beat', 'Half a beat', 'Two beats', 'There is no silence'], 'F takes half a beat, then one whole beat passes before A enters on the and of 2.'),
      question('Compared with the final C of bar 2, how is the C in bar 4 played?', ['It begins on the same count and releases a beat sooner', 'It starts a whole beat earlier', 'It changes pitch to C♯', 'It is held one beat longer'], 'Both Cs start on beat 3. Bar 2 gives C a half note, while bar 4 gives it a quarter followed by a quarter rest.')
    ]
  },
  {
    id: 'lantern-street-recital', track: 'repertoire', title: 'Prepare “Lantern Street” for a recital', minutes: 24,
    summary: 'Shape an eight-bar miniature, replace its middle variation, and bring back the opening gesture under a new harmony.',
    explanation: [
      'The head opens on E♭maj7 with G–B♭–F–G in the rhythm eighth, eighth, quarter, half. Bars 2–4 answer it through Cm7, Fm7 and B♭7. Listen for the high F in bar 4, the phrase’s first summit. It gives the middle variation somewhere to depart from.',
      'Bars 5 and 6 are the variation space. The written version moves from Gm7 to C7♭9, whose D♭ in the melody gives the dominant a sharper color. Bar 7 brings the original four-note gesture back exactly, this time over Fm9. Its opening G is now the ninth. In bar 8 the bass moves from B♭ to E♭ at beat 3 for the last arrival.',
      'For a performance, sing the first and seventh bars from memory, then decide how active the intervening solo should be. A quiet first statement leaves headroom for the crest in bar 4. Choose the final chord’s release together with any partners and record the complete take in one pass.'
    ],
    example: example('Lantern Street', 'An original eight-bar head. Bars 5–6 give one possible variation, and bar 7 restores the opening motif.', 82, [
      hit('E♭maj7', .5, 'Eb3 D4 | G4'), hit('', .5, '| Bb4'), hit('', 1, '| F4'), hit('', 2, '| G4'),
      hit('Cm7', 2, 'C3 Bb3 | Eb4'), hit('', 1, '| D4'), hit('', 1, '| C4'),
      hit('Fm7', 1, 'F3 Eb4 | Ab4'), hit('', 1, '| C5'), hit('', 2, '| Bb4'),
      hit('B♭7', 1, 'Bb2 Ab3 | D5'), hit('', .5, '| F5'), hit('', .5, '| Eb5'), hit('', 1, '| D5'), hit('', 1, '| Bb4'),
      hit('Gm7', 1.5, 'G2 F3 | D5'), hit('', .5, '| Bb4'), hit('', 1, '| A4'), hit('', 1, '| G4'),
      hit('C7♭9', 2, 'C3 E3 Bb3 | Db5'), hit('', 1, '| E5'), hit('', 1, '| G4'),
      hit('Fm9', .5, 'F3 Ab3 Eb4 | G4'), hit('', .5, '| Bb4'), hit('', 1, '| F4'), hit('', 2, '| G4'),
      hit('B♭7', 2, 'Bb2 Ab3 | F4'), hit('E♭6', 2, 'Eb3 Bb3 | C4 G4')
    ], { key: 'Eb', meter: '4/4' }),
    steps: ['Learn the tune in four two-bar groups. Sing the rhythm and pitch of bar 1, then locate its return without counting the screen events.',
      'Play bars 5–6 twice, first as written and then with a new two-bar phrase. Keep the Gm7–C7♭9 timing and prepare the G that starts bar 7.',
      'Perform a complete take with your own middle variation. Listen back for the high point, the recognizable return, and the release after the final tonic.'],
    check: 'Perform all eight bars without restarting, use an original variation in bars 5–6, return to the four-note hook in bar 7, and land on E♭ on bar 8 beat 3.',
    reading: { jazzology: 'Chapter 12, Devices for Improvisation', terefenko: 'Chapter 21, Phrase Models', 'berklee-course': 'Lesson 11, Arranging Techniques for Solo Piano' },
    scoreChecks: [
      question('What changes when the opening G–B♭–F–G returns in bar 7?', ['Its harmony changes from E♭maj7 to Fm9', 'Its four durations all double', 'It rises an octave', 'Its opening G moves down to F'], 'The pitches, octave and durations repeat. Over Fm9 the opening G functions as the ninth.'),
      question('On which beat does the final E♭6 arrive?', ['Beat 3 of bar 8', 'Beat 1 of bar 8', 'Beat 4 of bar 7', 'The and of 4 in bar 8'], 'B♭7 occupies the first half of bar 8. The second half changes bass to E♭ and melody to G.')
    ]
  },
];
