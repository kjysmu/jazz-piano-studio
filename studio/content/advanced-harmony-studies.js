import { hit, example } from './score-study.js';

export const advancedHarmonyStudies = [
  {
    id: 'grand-staff-landmarks', track: 'foundations', title: 'Find middle C from either staff', minutes: 10,
    summary: 'Read a pair of staves together and follow one pitch as it passes between hands.',
    explanation: [
      'Read vertically at the start of bar 1. The bass clef gives the left hand C3 while the treble clef gives the right hand C4, one octave higher. On beat three the lower voice moves to G3 and the upper voice to E4. Follow each part horizontally once, then read both notes at each attack.',
      'In bar 3 the first C sits on a short ledger line above the bass staff. The next C sits on a ledger line below the treble staff. Both signs point to middle C on the keyboard. The rest on the other staff shows when each hand gives the key to its partner. In bar 4 the left hand returns to C3 while the melody comes down from G4.'
    ],
    example: example('Crossing at middle C', 'Follow the lower staff through the opening, then watch which hand takes middle C in bar 3.', 70, [
      hit('', 2, 'C3 | C4'), hit('', 2, 'G3 | E4'),
      hit('', 1, 'A3 | F4'), hit('', 1, 'G3 | E4'), hit('', 2, 'F3 | D4'),
      hit('', 1, 'C4 |'), hit('', 1, '| C4'), hit('', 2, 'G3 | D4'),
      hit('', 2, 'C3 | G4'), hit('', 1, 'C3 | E4'), hit('', 1, 'C3 | C4')
    ], { key: 'C', meter: '4/4' }),
    steps: ['Play the bass staff alone, counting through the quarter rest in bar 3. Find its ledger-line pitch before starting.', 'Repeat on the treble staff. At the handoff, keep one finger of each hand close to the same key and make two distinct attacks.', 'Read both staves at 60 bpm. On a second pass, sing the top notes and play only the lower notes.'],
    check: 'Play the four bars twice without pausing and identify both printed versions of middle C by pointing to the same piano key.',
    reading: { boling: 'Chapter 1, review of music theory fundamentals', terefenko: 'Workbook chapter 1, music fundamentals' },
    scoreChecks: [
      { prompt: 'Which pair sounds together on beat three of bar 1, from bottom to top?', choices: ['G3 and E4', 'C3 and E4', 'G3 and G4', 'E3 and C4'], explanation: 'The second half note in the lower staff is G3. The half note directly above it in the upper staff is E4.' },
      { prompt: 'Across the first two attacks in bar 3, how does the audible pitch change?', choices: ['It repeats at the same pitch', 'It rises an octave', 'It falls an octave', 'It rises a perfect fifth'], explanation: 'The bass-staff ledger-line C and the treble-staff ledger-line C both name C4. The change is the hand that strikes it.' }
    ]
  },
  {
    id: 'accidentals-across-bars', track: 'foundations', title: 'Track an accidental to the barline', minutes: 11,
    summary: 'Use the key signature, octave and barline to choose the right piano key for every F and C.',
    explanation: [
      'The two sharps in D major apply to F and C in every octave. Read bar 1 as F♯4, A4, C♯5 and D5. In bar 2 the natural sign on the first F4 overrides the signature at that staff position. When F4 appears again on beat three, the natural still applies.',
      'The last F in bar 2 is an octave higher. That F5 follows the signature and sounds as F♯5. At the start of bar 3 the barline has cleared the earlier local alteration, so the lower F returns to F♯4. In bar 4, C natural and C♯ occupy the same position. The second sign changes the key you play before the bar ends.'
    ],
    example: example('Two sharps, two local changes', 'Keep the D-major key signature in view as the line visits F in two octaves.', 76, [
      hit('', 1, 'F#4'), hit('', 1, 'A4'), hit('', 1, 'C#5'), hit('', 1, 'D5'),
      hit('', 1, 'F4'), hit('', 1, 'G4'), hit('', 1, 'F4'), hit('', 1, 'F#5'),
      hit('', 1, 'F#4'), hit('', 1, 'E4'), hit('', 1, 'C#4'), hit('', 1, 'D4'),
      hit('', 1, 'C5'), hit('', 1, 'C#5'), hit('', 2, 'D5')
    ], { key: 'D', meter: '4/4' }),
    steps: ['Read only the Fs. Touch the key for each one in score order and say its octave.', 'Play bars 2 and 3 several times without stopping at the barline. Listen to the change between the two lower-register Fs on either side of it.', 'Play bar 4 using the printed signs, then reconstruct those three attacks from memory. Check both pitch and duration.'],
    check: 'Read all four bars at 76 bpm and explain why the F on beat three of bar 2 and the F on beat one of bar 3 require different keys.',
    reading: { boling: 'Chapter 1, major scales and music fundamentals', terefenko: 'Workbook chapter 1, music fundamentals' },
    scoreChecks: [
      { prompt: 'Which version of F sounds on beat three of bar 2?', choices: ['F natural in octave 4', 'F♯ in octave 4', 'F natural in octave 5', 'F♯ in octave 5'], explanation: 'This F repeats the first F4 in the bar at the same staff position, so its earlier natural sign still applies.' },
      { prompt: 'Which pitch sequence is printed in bar 4?', choices: ['C5–C♯5–D5', 'C♯5–C5–D5', 'C5–C5–D5', 'C♯5–C♯5–D5'], explanation: 'A natural cancels the key signature for the first C. A sharp restores C♯ on the second attack before the melody rises to D.' }
    ]
  },
  {
    id: 'ties-and-offbeat-rests', track: 'foundations', title: 'Count through a tied downbeat', minutes: 12,
    summary: 'Distinguish a written continuation from a new attack and enter cleanly after an eighth rest.',
    explanation: [
      'Count “one and two and three and four and” in bar 1. Leave beat one silent, play E on two and G on three. The dotted quarter on G uses three eighth-note slots. That puts the next attack, A, on the final offbeat of the bar.',
      'Follow the tie across the barline. A continues through beat one of bar 2. The eighth rest on beat two delays F until the second half of that beat. Compare bar 3, where E and F arrive as two separate eighths on the first beat. The same short note values can produce very different entrances depending on the rests and ties around them.'
    ],
    example: example('Across one', 'Count the pulse under the tie and listen for the first fresh attack of bar 2.', 78, [
      hit('', 1), hit('', 1, 'E4'), hit('', 1.5, 'G4'), hit('', 1.5, 'A4'),
      hit('', .5), hit('', .5, 'F4'), hit('', 2, 'E4'),
      hit('', .5, 'E4'), hit('', .5, 'F4'), hit('', 1, 'G4'), hit('', 2, 'E4'),
      hit('', 1, 'D4'), hit('', 1), hit('', 2, 'C4')
    ], { key: 'C', meter: '4/4' }),
    steps: ['Tap eight subdivisions per bar. Say “hold” on the tied downbeat and keep counting during the rest.', 'Play the first two bars with one pitch for every attack. Check the placement of the offbeats before adding the written pitches.', 'Play the full study, then record it. Tap a quarter-note pulse on playback and locate the first new attack after the tie.'],
    check: 'Repeat the opening two bars four times with a single attack on the tied A and an eighth rest before F each time.',
    reading: { terefenko: 'Workbook chapter 2, jazz rhythm', santisi: 'Chapter 5, syncopation' },
    scoreChecks: [
      { prompt: 'Which pitch is sounding on the first downbeat of bar 2?', choices: ['A4', 'G4', 'F4', 'E4'], explanation: 'The tie carries the final A4 of bar 1 into bar 2. A tied continuation sounds without another attack.' },
      { prompt: 'Where does the first freshly attacked note in bar 2 enter?', choices: ['On the “and” of two', 'On beat one', 'On the “and” of one', 'On beat two'], explanation: 'The tie uses the first quarter beat, then an eighth rest occupies the first half of beat two. F enters on the second half.' }
    ]
  },
  {
    id: 'read-compound-duple', track: 'foundations', title: 'Read six eighths in two pulses', minutes: 11,
    summary: 'Group a 6/8 melody into pairs of dotted-quarter beats and count through an empty subdivision.',
    explanation: [
      'In 6/8, six eighth-note units make a measure. Hear them as two groups of three. The opening bar divides neatly into D–F–A and G–F–E. Tap on D and G while you play all six notes. Each tap marks the beginning of a dotted-quarter beat.',
      'Bar 2 begins with one dotted-quarter A. The next group begins with an eighth rest, so G and F enter on the fifth and sixth eighth-note slots. In bar 3, the opening quarter D and eighth F together fill one large beat. Compare that group with the three separate eighths that follow. Both groups occupy the same time.'
    ],
    example: example('A two-pulse minor tune', 'Tap twice per bar. Follow the changing subdivisions inside those two pulses.', 108, [
      hit('', .5, 'D4'), hit('', .5, 'F4'), hit('', .5, 'A4'), hit('', .5, 'G4'), hit('', .5, 'F4'), hit('', .5, 'E4'),
      hit('', 1.5, 'A4'), hit('', .5), hit('', .5, 'G4'), hit('', .5, 'F4'),
      hit('', 1, 'D4'), hit('', .5, 'F4'), hit('', .5, 'E4'), hit('', .5, 'F4'), hit('', .5, 'G4'),
      hit('', 1.5, 'A4'), hit('', 1.5, 'D4')
    ], { key: 'Dm', meter: '6/8' }),
    steps: ['Speak “one two three, four five six” while tapping only one and four.', 'Play the score with your right hand and tap the dotted-quarter pulses with your left. Keep the tap going during the rest in bar 2.', 'Play bar 3 alone, alternating the printed version with a version made entirely of eighths on the same pitch. Keep the bar length identical.'],
    check: 'Maintain eight evenly spaced large pulses across the four bars and place the first G in bar 2 on its correct subdivision.',
    reading: { terefenko: 'Workbook chapters 1–2, music fundamentals and jazz rhythm', smith: 'Section I, rhythmic structure' },
    scoreChecks: [
      { prompt: 'On which eighth-note slot does G4 enter in bar 2, counting from one to six?', choices: ['Five', 'Three', 'Four', 'Six'], explanation: 'A4 occupies slots one through three. Slot four is a rest. G4 enters in the fifth slot.' },
      { prompt: 'Which pitches begin the two large beats in bar 3?', choices: ['D4 and E4', 'D4 and F4', 'F4 and G4', 'E4 and G4'], explanation: 'D4 begins the first group. Its quarter note and the following F4 eighth fill that group. E4 starts the second group.' }
    ]
  },
  {
    id: 'read-interval-shapes', track: 'foundations', title: 'Read a line by its interval shapes', minutes: 10,
    summary: 'Recognize a recurring contour from the spacing of noteheads, then check its pitches in E-flat.',
    explanation: [
      'Start on E♭ in bar 1. The next note crosses over one letter to G, an ascending third. F then sits one scale step lower. In bar 2 the same written motion begins on F and gives F–A♭–G. In a diatonic sequence, the number of letter steps can stay the same while the number of semitones changes.',
      'Bar 3 starts on G, skips up to B♭ and steps back to A♭. Notice the key signature before letting your fingers repeat an old shape. Bar 4 interrupts the pattern. It moves down by steps to E♭, giving your ear a destination and your eye a reason to stop expecting another upward skip.'
    ],
    example: example('Three turns in E-flat', 'Each of the first three bars begins on the next scale degree. Compare its first leap with the one before it.', 82, [
      hit('', 1, 'Eb4'), hit('', 1, 'G4'), hit('', 1, 'F4'),
      hit('', 1, 'F4'), hit('', 1, 'Ab4'), hit('', 1, 'G4'),
      hit('', 1, 'G4'), hit('', 1, 'Bb4'), hit('', 1, 'Ab4'),
      hit('', 1, 'G4'), hit('', 1, 'F4'), hit('', 1, 'Eb4')
    ], { key: 'Eb', meter: '3/4' }),
    steps: ['Trace only the first note of each bar and play that four-note outline.', 'Read the first three bars while speaking “up a third, down a step.” Then name the actual notes with their flats.', 'Write one extra bar starting on A♭ with the same shape. Play it separately and compare the quality of its first leap with the leap in bar 3.'],
    check: 'Play the written study in time and name the major or minor quality of each opening third in bars 1–3.',
    reading: { jazzology: 'Chapter 1, intervals', boling: 'Chapter 1, major scales', santisi: 'Chapter 13, basic melodic lines' },
    scoreChecks: [
      { prompt: 'Which bars open with a minor third?', choices: ['Bars 2 and 3', 'Bars 1 and 2', 'Bars 1 and 3', 'Bars 3 and 4'], explanation: 'F–A♭ and G–B♭ each span three semitones. E♭–G spans four, and G–F in bar 4 is a descending step.' },
      { prompt: 'How does the final bar differ from the first three when you follow its three notes?', choices: ['Both moves descend by step', 'It repeats the opening pitch three times', 'It begins with a rising fourth', 'Both moves ascend by step'], explanation: 'The printed final line is G4–F4–E♭4. The previous three bars each begin with an upward third.' }
    ]
  },
  {
    id: 'sight-read-by-landmarks', track: 'foundations', title: 'Make a first-pass reading map', minutes: 14,
    summary: 'Scan the meter, entrances and destination notes before sight-reading a short two-hand chart.',
    explanation: [
      'Before counting in, locate three landmarks. The opening is a low B♭ with D above it. Bar 2 leaves its first beat empty, and bar 4 settles back to B♭. Find the first sounding notes at each landmark before filling in the route between them. This gives you places to re-enter if an inner note gets away.',
      'The staves do different jobs in bar 3. C in the bass and E♭ in the melody start the bar together. A solitary G4 follows, then F and A arrive together on beat three. The last C5 is a pickup into the long B♭ chord in bar 4. Counting the left-hand rests matters just as much as finding the right-hand notes.'
    ],
    example: example('Four corners in B-flat', 'Read each barline ahead and give both hands the full opening rest in bar 2.', 70, [
      hit('B♭', 2, 'Bb2 | D4'), hit('', 1, '| F4'), hit('', 1, '| G4'),
      hit('', 1, '|'), hit('Gm7', 1, 'G2 | Bb4'), hit('', 2, 'D3 | F4'),
      hit('Cm7', 1, 'C3 | Eb4'), hit('', 1, '| G4'), hit('F7', 1, 'F2 | A4'), hit('', 1, '| C5'),
      hit('B♭', 3, 'Bb2 | D4 F4 Bb4'), hit('', 1, '|')
    ], { key: 'Bb', meter: '4/4' }),
    steps: ['Take twenty seconds to locate the key, meter, highest melody note, two-hand rest and last sounding chord.', 'Count in and play only the bass and the first melody attack of every bar that has one. Keep the four-beat grid intact.', 'Read the complete score once without restarting. On the second reading, repair your earliest missed entrance and keep the next landmark in time.'],
    check: 'Read through all four bars at 70 bpm, leave the bar 2 downbeat silent and place the last chord and its release on their written beats.',
    reading: { 'levine-theory': 'Chapter 18, reading a lead sheet', terefenko: 'Workbook chapter 11, jazz lead sheets', santisi: 'Appendix A, lead sheets' },
    scoreChecks: [
      { prompt: 'At which point do both staves have a rest at the start of a bar?', choices: ['Bar 2', 'Bar 1', 'Bar 3', 'Bar 4'], explanation: 'Both parts wait through the first quarter in bar 2 before the G2 and B♭4 entrance.' },
      { prompt: 'What happens on beat four of the final bar?', choices: ['Both hands rest', 'The B♭ chord is attacked again', 'Only the bass plays F', 'Only the melody moves to C'], explanation: 'The B♭ chord takes the first three quarter beats. A quarter rest occupies the fourth beat in each staff.' }
    ]
  },
  {
    id: 'melodic-minor-tonic', track: 'harmony', title: 'Hear melodic minor over a tonic', minutes: 15,
    summary: 'Compare two descending minor lines and choose tonic voicings that expose the sixth or seventh.',
    explanation: [
      'Read the C-minor key signature, then find the notes changed in bar 1. The melody climbs G–A–B–C over the sound of C minor. A natural is its major sixth and B natural its major seventh. In jazz exercises, this melodic-minor collection is commonly retained in either direction. Bar 2 comes down through those same two natural pitches.',
      'Bar 3 provides a direct comparison. The melody still begins on C and ends on G, but B♭ and A♭ give it the sound of natural minor. Bar 4 turns the melodic distinction into a voicing decision. The first chord puts A above E♭ for Cm6. The second replaces A with B, producing Cm(maj7). Sound the minor third under both chords so you hear the color against an established tonic.'
    ],
    example: example('Two descents over C minor', 'Compare the middle two pitches in bars 2 and 3. The last bar converts two melodic colors into chord tones.', 76, [
      hit('Cm', 1, 'C3 Eb3 | G4'), hit('', 1, '| A4'), hit('', 1, '| B4'), hit('', 1, '| C5'),
      hit('Cm', 1, 'C3 Eb3 | C5'), hit('', 1, '| B4'), hit('', 1, '| A4'), hit('', 1, '| G4'),
      hit('Cm', 1, 'C3 Eb3 | C5'), hit('', 1, '| Bb4'), hit('', 1, '| Ab4'), hit('', 1, '| G4'),
      hit('Cm6', 2, 'C3 G3 | Eb4 A4'), hit('Cm(maj7)', 2, 'C3 G3 | Eb4 B4')
    ], { key: 'Cm', meter: '4/4' }),
    steps: ['Sing bars 2 and 3 while holding a C–E♭ shell on your piano. Find both semitone changes between the versions.', 'Play the two tonic voicings in bar 4. Arpeggiate each from its bass and name the top note’s scale degree.', 'Move the study to F minor. Write its natural-minor sixth and seventh first, then derive the two pitches you need for jazz melodic minor.'],
    check: 'Play both descents and both tonic chord colors in C and F minor, naming the sixth and seventh in each collection.',
    reading: { 'levine-theory': 'Chapter 3, melodic minor scale harmony', 'levine-piano': 'Chapter 9, melodic minor scale harmony', jazzology: 'Chapter 3, melodic minor scale modes' },
    scoreChecks: [
      { prompt: 'Which notes change between beats two and three of bar 2 and the same beats of bar 3?', choices: ['B and A each become a semitone lower', 'Only B rises a semitone', 'Only A falls a semitone', 'Both notes move up a whole step'], explanation: 'Bar 2 has B natural and A natural. In bar 3 the corresponding pitches are B♭ and A♭, each a half step lower.' },
      { prompt: 'When the last voicing changes halfway through bar 4, which upper note replaces A4?', choices: ['B4', 'B♭4', 'A♭4', 'C5'], explanation: 'The C, G and E♭ remain in place. B natural takes the upper voice for the minor-major seventh color.' }
    ]
  },
  {
    id: 'altered-dominant-voices', track: 'harmony', title: 'Resolve two altered dominant colors', minutes: 17,
    summary: 'Follow flat-nine and sharp-nine colors across two cadences into C minor.',
    explanation: [
      'In bar 1 the left hand gives G and F while the right plays B, E♭ and A♭. B and F form the guide tones of G7. E♭ is the flat thirteenth and A♭ the flat ninth. In bar 2 the top A♭ falls to G, while the E♭ immediately beneath it falls to D. Follow each change independently before listening to the entire cadence.',
      'Bar 3 substitutes A♯ for A♭ in the highest voice. Against G7 that pitch is a sharp ninth. When Cm9 arrives in bar 4, the top B♭ is played on exactly the same piano key as A♯. Its new spelling reflects its place as the minor seventh of C. One altered tension here moves by a half step, while the other resolution can be heard through a change of harmony under a stationary pitch.'
    ],
    example: example('Two G dominants into C minor', 'Follow the highest voice once, then listen to the note immediately below it in the opening cadence.', 64, [
      hit('G7(♭9♭13)', 4, 'G2 F3 | B3 Eb4 Ab4'),
      hit('Cm9', 4, 'C3 Eb3 | Bb3 D4 G4'),
      hit('G7(♯9♭13)', 4, 'G2 F3 | B3 Eb4 A#4'),
      hit('Cm9', 4, 'C3 Eb3 | G3 D4 Bb4')
    ], { key: 'Cm', meter: '4/4' }),
    steps: ['Play the top notes of bars 1–4 alone. Sing A♭–G immediately and then sing the two differently spelled versions of the same upper key.', 'Play only B and F on each dominant, then add one altered color at a time. Match the written arrivals on Cm9 with no pedal.', 'Move the two cadences to G minor. Use D7 as the dominant and spell the flat and sharp ninths before deciding where each goes.'],
    check: 'Demonstrate both dominant settings in two minor keys and explain the top voice’s interval of motion in each resolution.',
    reading: { 'berklee-harmony': 'Chapters 1 and 4, dominant tensions and minor-key harmony', jazzology: 'Chapter 3, the altered scale', 'levine-theory': 'Chapter 3, melodic minor scale harmony' },
    scoreChecks: [
      { prompt: 'How do the two highest voices of bar 1 move into bar 2?', choices: ['Each descends a semitone', 'Each ascends a semitone', 'The top holds and the lower rises', 'Both descend a whole step'], explanation: 'The upper notes E♭4 and A♭4 move to D4 and G4. Each destination lies one piano key below its source.' },
      { prompt: 'Which detail of the top staff distinguishes the second cadence from the first?', choices: ['The top pitch keeps its piano key across the change', 'The top line falls a whole step', 'A new octave is added above the last chord', 'The upper part rests at the resolution'], explanation: 'A♯4 in bar 3 and B♭4 in bar 4 are enharmonically identical on a piano. In the first cadence A♭4 falls to G4.' }
    ]
  },
  {
    id: 'half-whole-dominant', track: 'harmony', title: 'Fit a diminished collection over V7', minutes: 17,
    summary: 'Read the half–whole collection as a dominant harmony plus a specific set of available colors.',
    explanation: [
      'Keep G as the bass reference in bar 1. The first right-hand grip B–D–F–A♭ consists of successive minor thirds and supplies 3, 5, ♭7 and ♭9 above G. The next grip begins on D and rotates the same pitch classes upward. The diminished shape changes inversion over a single dominant root.',
      'Bars 2–3 unfold the G half–whole diminished collection. From G the successive distances alternate one and two semitones. The written A♯ in bar 2 functions as a sharp ninth, C♯ in bar 3 as a sharp eleventh, and E natural as a thirteenth. The last F is the dominant seventh. It falls to E over the C-major arrival in bar 4, giving the scalar passage a harmonic destination.'
    ],
    example: example('A diminished upper chord and its scale', 'Locate the stable pitches of the upper chord inside the eight-note line.', 84, [
      hit('G7♭9', 2, 'G2 | B3 D4 F4 Ab4'), hit('', 2, 'G2 | D4 F4 Ab4 B4'),
      hit('G7♭9', 1, 'G2 | G4'), hit('', 1, '| Ab4'), hit('', 1, '| A#4'), hit('', 1, '| B4'),
      hit('', 1, 'G2 | C#5'), hit('', 1, '| D5'), hit('', 1, '| E5'), hit('', 1, '| F5'),
      hit('Cmaj9', 4, 'C3 G3 | B3 D4 E5')
    ], { key: 'C', meter: '4/4' }),
    steps: ['Play the two right-hand grips without bass and sing their top notes. Add low G and check that their pitch classes match.', 'Speak “half, whole” while playing the scale in bars 2–3. Include the final whole step from F to the next G when checking the pattern around the octave.', 'Transpose the dominant to C7 and build the diminished upper chord from E. Resolve the dominant seventh, B♭, to A, the third of F major.'],
    check: 'Build the upper diminished chord and its half–whole collection over G7 and C7, then resolve the seventh into the tonic third in both keys.',
    reading: { 'levine-theory': 'Chapter 3, diminished scale harmony', terefenko: 'Workbook chapter 16, octatonic scales', 'levine-piano': 'Chapter 9, diminished scale harmony' },
    scoreChecks: [
      { prompt: 'Which pitch classes make up both right-hand attacks in bar 1?', choices: ['B, D, F and A♭', 'G, B, D and F', 'B, D, F♯ and A', 'A♭, C, E♭ and G'], explanation: 'The printed upper grips are B3–D4–F4–A♭4 and D4–F4–A♭4–B4. Moving B to the top changes the inversion.' },
      { prompt: 'Which two notes make the last upper-voice resolution across bars 3 and 4?', choices: ['F5 to E5', 'E5 to D5', 'F5 to F♯5', 'A♭4 to G4'], explanation: 'F5 ends the ascending scale. The highest note of the closing C chord is E5, one semitone lower.' }
    ]
  },
  {
    id: 'backdoor-cadence-map', track: 'harmony', title: 'Compare two routes into F major', minutes: 15,
    summary: 'Distinguish a regular ii–V from ivm7–♭VII7 by following the roots and inner voices into the same tonic.',
    explanation: [
      'Bars 1–2 use Gm7–C7–Fmaj7. The bass roots G, C and F establish a conventional ii–V–I. The top note D drops to C before the arrival. Identify the inner E natural on C7 and hear its role as the third of that dominant.',
      'Bars 3–4 approach the same tonic from a different side. B♭m7 and E♭7 act as ivm7 and ♭VII7 in F major. D♭ belongs to both chords, first as the third of B♭m7 and then as the seventh of E♭7. The held D♭ falls to C at the arrival. The E♭ bass approaches F by a whole step. That root motion and the borrowed upper pitches give the backdoor cadence its characteristic sound.'
    ],
    example: example('Front and back into F', 'Compare the first and third bars, then listen for the same tonic sonority in bars 2 and 4.', 72, [
      hit('Gm7', 2, 'G2 | Bb3 F4 D5'), hit('C7', 2, 'C3 | Bb3 E4 C5'),
      hit('Fmaj7', 4, 'F2 | A3 E4 C5'),
      hit('B♭m7', 2, 'Bb2 | Ab3 F4 Db5'), hit('E♭7', 2, 'Eb2 | G3 Bb3 Db5'),
      hit('Fmaj7', 4, 'F2 | A3 E4 C5')
    ], { key: 'F', meter: '4/4' }),
    steps: ['Play only the two bass routes and sing F at both arrivals. Compare the size of the final bass interval by pitch class.', 'Play bars 3–4 with the upper D♭ sounding clearly. Say its chord function over each bass and sing its resolution to C.', 'Try both routes in C major. Use Dm7–G7 for the first and Fm7–B♭7 for the second, then write one common melody note for the two tonic arrivals.'],
    check: 'Play both cadences in F and C and identify the borrowed scale degrees that occur in the ivm7–♭VII7 approach.',
    reading: { 'berklee-harmony': 'Chapter 5, modal interchange', 'berkman': 'Chapter 6, modal interchange chords', jazzology: 'Chapter 7, modal interchange' },
    scoreChecks: [
      { prompt: 'Which upper pitch repeats across the two attacks of bar 3 and then falls one semitone in bar 4?', choices: ['D♭5', 'F4', 'A♭3', 'B♭3'], explanation: 'D♭5 is highest in both bar 3 voicings. The same voice reaches C5 over the last F-major chord.' },
      { prompt: 'Which comparison describes the root motion immediately before the two tonic arrivals, allowing octave displacement?', choices: ['C to F by fourth, then E♭ to F by whole step', 'C to F by semitone, then B♭ to F by third', 'Both use a descending semitone', 'Both arrive from the fifth scale degree'], explanation: 'The second chord in bar 1 has C in the bass. The second chord in bar 3 has E♭. Both lead to F in the following bar.' }
    ]
  },
  {
    id: 'rhythm-changes-a-map', track: 'harmony', title: 'Read an A section of rhythm changes', minutes: 20,
    summary: 'Learn an eight-bar A-section variant by locating its turnarounds, temporary IV and chromatic bass line.',
    explanation: [
      'This original B♭ study uses one common A-section plan for rhythm changes. Bars 1–2 take two beats each on I, vi, ii and V. Bars 3–4 reuse the second half of that route, but Dm7 and G7 lead the way. B natural in the G7 voicing aims toward the Cm7 in bar 4. The repeated Gm7 and G7 roots have different thirds.',
      'Bars 5–6 briefly direct attention to E♭ major, the IV chord. Fm7 and B♭7 prepare it. The bass then climbs E♭–E–F across bars 6–7, using a diminished seventh on E between E♭maj7 and B♭ over F. Bars 7–8 restore the turnaround. The final F7 points to the next B♭, so count the eight bars as a unit before repeating.'
    ],
    example: example('An eight-bar A in B-flat', 'Two half-note attacks fill each bar. Trace the change of local destination halfway through.', 96, [
      hit('B♭maj7', 2, 'Bb2 | A3 D4 F4'), hit('Gm7', 2, 'G2 | Bb3 D4 F4'),
      hit('Cm7', 2, 'C3 | Bb3 Eb4 G4'), hit('F7', 2, 'F2 | A3 Eb4 F4'),
      hit('Dm7', 2, 'D3 | A3 C4 F4'), hit('G7', 2, 'G2 | B3 D4 F4'),
      hit('Cm7', 2, 'C3 | Bb3 Eb4 G4'), hit('F7', 2, 'F2 | A3 Eb4 F4'),
      hit('Fm7', 2, 'F2 | Ab3 C4 Eb4'), hit('B♭7', 2, 'Bb2 | Ab3 D4 F4'),
      hit('E♭maj7', 2, 'Eb3 | G3 Bb3 D4'), hit('E°7', 2, 'E3 | G3 Bb3 Db4'),
      hit('B♭/F', 2, 'F3 | F4 Bb4 D5'), hit('G7', 2, 'G2 | B3 D4 F4'),
      hit('Cm7', 2, 'C3 | Bb3 Eb4 G4'), hit('F7', 2, 'F2 | A3 Eb4 F4')
    ], { key: 'Bb', meter: '4/4' }),
    steps: ['Play the sixteen bass notes as half notes and say the bar number only on beat one.', 'Compare Gm7 in bar 1 with G7 in bar 3. Isolate the two versions of the third, then play each into its next chord.', 'Start independently at bar 5 and play to the end. Repeat from bar 1 and improvise a melody with one guide tone per written change.'],
    check: 'Play the complete A section twice and enter correctly from either bar 3 or bar 5 without restarting from the top.',
    reading: { 'levine-theory': 'Chapter 11, rhythm changes', jazzology: 'Chapter 10, rhythm changes', terefenko: 'Workbook chapters 13 and 22, idiomatic progressions and AABA form' },
    scoreChecks: [
      { prompt: 'Which three consecutive bass notes cross from the beginning of bar 6 to the beginning of bar 7?', choices: ['E♭3–E3–F3', 'E♭3–D3–C3', 'F3–G3–A♭3', 'B♭2–C3–D3'], explanation: 'The E♭ major harmony is followed by a diminished chord on E. The next downbeat places F under a B♭ triad.' },
      { prompt: 'Compare the second chords of bars 1 and 3. Which right-hand note changes the quality of the chord over G?', choices: ['B♭3 becomes B3', 'D4 becomes D♭4', 'F4 becomes F♯4', 'G2 becomes A♭2'], explanation: 'B♭–D–F over the G bass gives Gm7. In bar 3 the upper G7 grip is B–D–F. The other two right-hand notes stay on their keys.' }
    ]
  },
  {
    id: 'major-third-key-centers', track: 'harmony', title: 'Navigate three tonic centers', minutes: 20,
    summary: 'Find three equally spaced major tonics and use each local dominant to predict the following arrival.',
    explanation: [
      'Read only the major chords on the downbeats. Their roots are C, A♭, E and C. Hear them as three positions spaced four semitones apart around the octave. These symmetrically related tonics are a principle behind Coltrane changes. The short study uses its own progression and voicings.',
      'Every new tonic has a local dominant immediately before it. E♭7 introduces A♭, B7 introduces E, and G7 brings the music back to C. Compare the second halves of bars 1 and 2. Despite very different key signatures implied by their pitches, each dominant gives you a third that can lead up a half step to the next root. Sing G–A♭, D♯–E and B–C as three small routes through the larger changes.'
    ],
    example: example('Three landing places', 'Locate the new tonic on each barline. The chord on beats three and four predicts that arrival.', 74, [
      hit('Cmaj7', 2, 'C3 | E4 G4 B4'), hit('E♭7', 2, 'Eb3 | G3 Db4 Bb4'),
      hit('A♭maj7', 2, 'Ab2 | G3 C4 Ab4'), hit('B7', 2, 'B2 | A3 D#4 F#4'),
      hit('Emaj7', 2, 'E3 | G#3 D#4 B4'), hit('G7', 2, 'G2 | F3 B3 D4'),
      hit('Cmaj7', 4, 'C3 | E3 B3 G4')
    ], { key: 'C', meter: '4/4' }),
    steps: ['Play only the four tonic roots in a descending register. Count four semitones at each move, including the return from E to C.', 'For each local cadence play the dominant third followed by the target root as a single melodic line. Add the roots underneath.', 'Choose a different starting tonic such as D. Find the other two members of the four-semitone cycle, then assign a dominant to each arrival.'],
    check: 'Play the complete original circuit in time and reconstruct a second three-tonic circuit from a new starting note without memorizing six chord symbols.',
    reading: { 'levine-theory': 'Chapter 15, Coltrane changes', jazzology: 'Chapter 8, Coltrane substitutions' },
    scoreChecks: [
      { prompt: 'Which bass roots occur on the first beats of bars 1, 2 and 3?', choices: ['C, A♭ and E', 'C, E♭ and B', 'C, F and B♭', 'C, G and D'], explanation: 'On successive first beats the bass staff gives C3, A♭2 and E3. As pitch classes, those tonics divide an octave into three equal parts.' },
      { prompt: 'Which note in the second right-hand chord of bar 2 is a semitone below the next bar’s bass pitch class?', choices: ['D♯', 'A', 'F♯', 'G♯'], explanation: 'The second chord of bar 2 contains A, D♯ and F♯ over B. D♯ is the leading tone to the E root in bar 3.' }
    ]
  },
  {
    id: 'five-note-modal-stacks', track: 'voicings', title: 'Build a five-note modal voicing', minutes: 18,
    summary: 'Read the five pitches of a So What voicing and move the complete shape by ear.',
    explanation: [
      'In bar 1 the left hand plays D–G and the right hand plays C–F–A. From bottom to top, the first three gaps are perfect fourths. The final F–A gap is a major third. That change in interval places the fifth of D minor on top and its minor third one voice below. This five-note arrangement is commonly called a So What voicing. The written study uses an original sequence.',
      'Move every voice up a whole step on the downbeat of bar 2. The highest pitch is now B natural, the raised sixth relative to D natural minor and a characteristic sound of D Dorian. In bar 3 the entire D shape has instead moved up a semitone to E♭. Compare bars 3 and 4 one voice at a time. All five descend by the same distance, so none of the gaps inside the chord changes.'
    ],
    example: example('Three positions for five voices', 'Read the two lower voices together, then the upper three. Keep the top interval audible as the whole chord moves.', 72, [
      hit('Dm11', 4, 'D3 G3 | C4 F4 A4'),
      hit('Em11', 2, 'E3 A3 | D4 G4 B4'), hit('Dm11', 2, 'D3 G3 | C4 F4 A4'),
      hit('E♭m11', 4, 'Eb3 Ab3 | Db4 Gb4 Bb4'),
      hit('Dm11', 4, 'D3 G3 | C4 F4 A4')
    ], { key: 'Dm', meter: '4/4' }),
    steps: ['Build the first chord from the bottom, singing each next note before adding it. Play the upper F–A alone and compare its size with C–F.', 'Play bar 2 with the left hand alone, then the right hand alone. Join the hands and listen for parallel motion in all five voices.', 'Cover the last two bars. Starting on the E♭ shape, reconstruct the final chord by moving each voice down one semitone. Repeat the exercise starting on A♭.'],
    check: 'Build the voicing from a new minor root, name its five chord degrees, and move down a half step with the major third still on top.',
    reading: { 'levine-piano': 'Chapter 12, So What Chords', santisi: 'Chapter 9, Five-Part Fourth Voicings', 'miles-modal': 'Listen to the relationship between bass and chord responses on “So What”' },
    scoreChecks: [
      { prompt: 'Count the adjacent intervals upward from the lowest note in bar 1. Which sequence is written?', choices: ['Perfect fourth, perfect fourth, perfect fourth, major third', 'Perfect fourth, perfect fourth, major third, perfect fourth', 'Major third, perfect fourth, perfect fourth, perfect fourth', 'Perfect fourth, minor third, perfect fourth, perfect fifth'], explanation: 'D–G, G–C and C–F are perfect fourths. F–A is the major third at the top.' },
      { prompt: 'How does the right-hand chord change between the downbeats of bars 3 and 4?', choices: ['D♭, G♭ and B♭ each descend by one semitone', 'D♭ stays while the two upper voices descend', 'The outer voices fall by one tone while the middle voice stays', 'Only the highest note moves, from B♭ to A'], explanation: 'The right hand moves from D♭–G♭–B♭ to C–F–A. Every voice moves down to the neighboring piano key.' }
    ]
  },
  {
    id: 'locked-hands-octaves', track: 'voicings', title: 'Keep a melody in locked hands', minutes: 21,
    summary: 'Double a melody at the octave while three inside voices supply four-way-close harmony.',
    explanation: [
      'Read the very top and bottom of bar 1 before reading the middle. The F melody appears as F4 in the right hand and F3 in the left. Both outside voices move up to G together. Three notes fit between these octave partners. The right hand therefore carries four notes in close position, while the left plays the melody one octave lower. Keep the upper melody a little more prominent than its support.',
      'The doubling continues even when the chord root and melody are different. In the second half of bar 2, C4 in the left hand doubles C5 above an F6 sonority. Follow the outer notes into bar 3. They descend to B♭ in octaves and then to G in octaves. Inside the G octaves, B♭–C–E identifies the dominant harmony. Let the outer fingers guide the timing while the middle voices prepare each new grip.'
    ],
    example: example('Melody at both edges', 'Trace the upper line F–G–A–C–B♭–G–F, then locate its lower partner before filling each chord.', 76, [
      hit('F6', 2, 'F3 | A3 C4 D4 F4'), hit('Gm7', 2, 'G3 | Bb3 D4 F4 G4'),
      hit('F6/A', 2, 'A3 | C4 D4 F4 A4'), hit('F6/C', 2, 'C4 | D4 F4 A4 C5'),
      hit('Gm7/B♭', 2, 'Bb3 | D4 F4 G4 Bb4'), hit('C7/G', 2, 'G3 | Bb3 C4 E4 G4'),
      hit('F6', 4, 'F3 | A3 C4 D4 F4')
    ], { key: 'F', meter: '4/4' }),
    steps: ['Play only the outside notes in octaves and sing the upper line through all four bars.', 'Add the four-note right-hand grip on each downbeat. Release and reset before filling the changes on beat three.', 'Record one chorus at 64 and listen for the melody. Repeat with the interior voices softer, keeping their attacks exactly aligned with the two outside notes.'],
    check: 'Play seven consecutive locked-hand attacks in time and name the melody pitch and harmonic root separately for the last chord of bar 2.',
    reading: { drop: 'Chapter 1, Getting Started, four-way-close and Shearing-style voicings', 'levine-piano': 'Chapter 19, Block Chords' },
    scoreChecks: [
      { prompt: 'What is the relationship of the lowest C in the second half of bar 2 to the upper notes at that attack?', choices: ['It doubles the highest C exactly one octave lower', 'It doubles the upper F a perfect fourth lower', 'It forms a major tenth with the highest note', 'It supplies a bass C with no second C in the chord'], explanation: 'The left-hand note is C4 and the top of the right-hand grip is C5. Between them sit D4, F4 and A4.' },
      { prompt: 'Which three notes fit inside the outer G octaves on beat three of bar 3?', choices: ['B♭3, C4 and E4', 'B♭3, D4 and F4', 'A3, C4 and E4', 'B3, D4 and F4'], explanation: 'Reading upward from G3 gives B♭3–C4–E4 before the melody G4. C and E with the B♭ supply the root, third and seventh of C7.' }
    ]
  },
  {
    id: 'suspended-dominant-voices', track: 'voicings', title: 'Read two resolutions of a suspended dominant', minutes: 17,
    summary: 'Track a suspended fourth that resolves inside a dominant and one that persists into the tonic.',
    explanation: [
      'In bar 1 the bass gives C and G. Above it, B♭ is the dominant seventh, D is the ninth and F is the suspended fourth. On the downbeat of bar 2, keep every key except F. Moving F down to E puts the major third into the C chord. When the bass finally reaches F on beat three, the same upper E becomes the major seventh of the tonic.',
      'Bars 3 and 4 tell a different story with two successive suspended chords. G supports F–A–C, followed by C under B♭–D–F. This time the top F over C goes straight into the F tonic chord without moving to E. At the keyboard it is one repeated pitch with two jobs, first the suspended fourth over C and then the root over F. Sing this second ending alongside the first to hear the difference.'
    ],
    example: example('Two ways through a suspension', 'Listen to the top voice at both F arrivals and use the bass notes to decide what that pitch means.', 70, [
      hit('C9sus4', 4, 'C3 G3 | Bb3 D4 F4'),
      hit('C9', 2, 'C3 G3 | Bb3 D4 E4'), hit('Fmaj7', 2, 'F2 | A3 C4 E4'),
      hit('G9sus4', 4, 'G2 D3 | F3 A3 C4'),
      hit('C9sus4', 2, 'C3 G3 | Bb3 D4 F4'), hit('F', 2, 'F2 C3 | A3 C4 F4')
    ], { key: 'F', meter: '4/4' }),
    steps: ['Play bar 1 into bar 2 as slowly as necessary. Leave B♭ and D in place while the top voice moves F–E.', 'Play only the bass and top notes of bars 3–4. Say the interval class of the final two top notes against their respective roots.', 'Play both routes from memory in F, then move both to B♭. Choose which ending to use by singing the last top note before you play.'],
    check: 'From memory, demonstrate both endings in one key and identify the moment when a dominant third appears in the first ending.',
    reading: { 'levine-piano': 'Chapter 4, Sus and Phrygian Chords', 'levine-theory': 'Chapter 5, slash chords and suspended sounds' },
    scoreChecks: [
      { prompt: 'Which two right-hand pitches stay on the same keys from bar 1 into the first chord of bar 2?', choices: ['B♭3 and D4', 'D4 and F4', 'B♭3 and F4', 'A3 and C4'], explanation: 'B♭3 and D4 appear in both right-hand grips. Only their upper neighbor changes from F4 to E4.' },
      { prompt: 'How does the highest voice behave over the two bass notes in bar 4?', choices: ['F4 repeats, first a fourth above C and then the root above F', 'F4 falls to E4 and stays the seventh of F', 'C4 rises to F4 when the bass changes', 'E4 rises to F4 as a leading tone to F'], explanation: 'The bass changes from C to F. Both chords have F4 on top, so the note changes harmonic function without a change of pitch.' }
    ]
  },
  {
    id: 'tenths-across-the-hands', track: 'voicings', title: 'Spread a tenth across the hands', minutes: 17,
    summary: 'Find the chord third a tenth above the bass and compare its sound in two adjacent octaves.',
    explanation: [
      'Start each of the first four chords with the left-hand bass and the right hand’s lowest note. B♭2–D4 is a major tenth, an octave plus a major third. G2–B♭3 and C3–E♭4 are both minor tenths. F2–A3 is another major tenth. The right hand supplies the third at a comfortable distance from the bass, leaving space below the seventh and ninth.',
      'Bar 3 is a controlled comparison. B♭2, A4 and C5 remain exactly where they were. Only the D changes register. On the first half of the bar D3 sits in the left hand near B♭2, forming a major third. On the second half D4 returns in the right hand a tenth above the bass. In the final bar the low B♭ and the widely spaced D stay, while G replaces A in the upper part to supply the sixth.'
    ],
    example: example('Move just the third', 'Compare the root and third in the first two bars, then listen for the change in spacing at bar 3.', 72, [
      hit('B♭maj9', 2, 'Bb2 | D4 A4 C5'), hit('Gm9', 2, 'G2 | Bb3 F4 A4'),
      hit('Cm9', 2, 'C3 | Eb4 Bb4 D5'), hit('F9', 2, 'F2 | A3 Eb4 G4'),
      hit('B♭maj9', 2, 'Bb2 D3 | A4 C5'), hit('B♭maj9', 2, 'Bb2 | D4 A4 C5'),
      hit('B♭6/9', 4, 'Bb2 | D4 G4 C5')
    ], { key: 'Bb', meter: '4/4' }),
    steps: ['Play only the bass and third of the opening four chords. Call out major tenth or minor tenth as each pair sounds.', 'Loop bar 3 without pedal. Keep the bass and top two notes at an even dynamic so the displacement of D is easy to hear.', 'Apply the same test to an E♭ chord. Compare G close to the root with G a tenth above while two chosen upper notes stay fixed.'],
    check: 'Produce a major and a minor tenth in three keys using both hands, then demonstrate the effect of moving only the third down an octave.',
    reading: { santisi: 'Chapter 8, Open Voicings', 'omt-voicings': 'Jazz Voicings, spacing and voicing between the hands' },
    scoreChecks: [
      { prompt: 'Which two bass-to-lowest-right-hand pairs in bars 1 and 2 span minor tenths?', choices: ['G2–B♭3 and C3–E♭4', 'B♭2–D4 and F2–A3', 'B♭2–D4 and G2–B♭3', 'C3–E♭4 and F2–A3'], explanation: 'A minor tenth spans fifteen semitones. The G and C chords have minor thirds above the octave. The B♭ and F chords have major thirds above it.' },
      { prompt: 'When bar 3 reaches beat three, which pitch moves and which notes remain in their original registers?', choices: ['D3 rises to D4 while B♭2, A4 and C5 stay put', 'A4 rises to A5 while B♭2, D3 and C5 stay put', 'B♭2 rises to B♭3 while the upper chord stays put', 'C5 falls to C4 while B♭2, D3 and A4 stay put'], explanation: 'Compare the two staves at the half-bar. The D changes hand and octave. The other three pitches appear in the same registers at both attacks.' }
    ]
  },
  {
    id: 'cluster-register-study', track: 'voicings', title: 'Place a close cluster in two registers', minutes: 14,
    summary: 'Isolate a semitone inside a major voicing, then hear what changes when its upper notes move an octave.',
    explanation: [
      'The bass keeps E♭2 and B♭2 throughout. In bar 1 the upper notes D–F–G place a whole step between F and G. In bar 2 move just F down to E♭. The small gap is now between D and E♭, a semitone. The pitch class D is the major seventh and E♭ is the root, making two familiar chord tones close neighbors inside the grip.',
      'Move the complete right-hand grip up an octave for bar 3 without moving the bass. The D–E♭ semitone survives in the higher register, along with the major third between E♭ and G. Play bars 2 and 3 with the same touch and compare how clearly the small interval speaks on your instrument. Bar 4 restores the original D–F–G spacing in the original octave.'
    ],
    example: example('A second inside the chord', 'The bass fifth stays fixed. Read the right hand for one changed note, then one changed register.', 64, [
      hit('E♭maj9', 4, 'Eb2 Bb2 | D4 F4 G4'),
      hit('E♭maj7', 4, 'Eb2 Bb2 | D4 Eb4 G4'),
      hit('E♭maj7', 4, 'Eb2 Bb2 | D5 Eb5 G5'),
      hit('E♭maj9', 4, 'Eb2 Bb2 | D4 F4 G4')
    ], { key: 'Eb', meter: '4/4' }),
    steps: ['Play D–F–G, then D–E♭–G without bass. Sing the two voices that form the closest pair in each version.', 'Add the bass fifth and alternate bars 2 and 3 at matching volume. Record both on the same piano sound and describe one audible difference.', 'Transpose the experiment to A♭. Keep the major seventh and root adjacent, then open the spacing by replacing the doubled root with the ninth.'],
    check: 'Reconstruct both right-hand grips in a new key and identify the major seventh and root by ear when their semitone is played alone.',
    reading: { jazzology: 'Chapter 6, cluster voicings', 'omt-voicings': 'Jazz Voicings, chord spacing and register' },
    scoreChecks: [
      { prompt: 'Which single written change creates the D–E♭ semitone at the start of bar 2?', choices: ['F4 moves down to E♭4 while D4 and G4 stay', 'D4 moves up to E♭4 while F4 and G4 stay', 'G4 moves down to F4 while D4 and E♭4 stay', 'The low B♭ moves up a semitone'], explanation: 'Only the middle note of the right-hand grip changes. Its move from F to E♭ puts it one semitone above D.' },
      { prompt: 'Which comparison is accurate for bars 2 and 3?', choices: ['All three right-hand notes rise one octave while the left-hand fifth stays in place', 'Every note in both hands rises one octave', 'Only the top G rises one octave', 'The right hand changes inversion in the same octave'], explanation: 'D4–E♭4–G4 becomes D5–E♭5–G5. Both bars retain E♭2 and B♭2 in the left hand.' }
    ]
  },
  {
    id: 'bebop-left-hand-shells', track: 'voicings', title: 'Alternate sevenths and thirds under a bebop line', minutes: 18,
    summary: 'Read a two-note left hand beneath a separate melody and follow one common note across a ii–V–I.',
    explanation: [
      'Play the left hand in bar 1 without its melody. G2–F3 gives the root and minor seventh of Gm7. C3–E3 gives the root and major third of C7. Alternating wide and compact two-note shells frees the right hand for a line that can move independently. Here that line starts B♭–G–A, supplying the missing third on Gm7 and a different color on each new harmony.',
      'E3 makes a particularly economical connection across the barline. It is the third above C on beat three of bar 1 and the major seventh above F on beat one of bar 2. The next F♯3 is the major third of D7, pointing to the returning G minor harmony. On the last C7, the melody reaches D, its ninth. At the final F chord, the right hand adds D again below C5, giving the tonic a sixth.'
    ],
    example: example('A shell beneath the line', 'First play the bass staff alone, then add the upper line and listen for the contrasting width of consecutive shells.', 84, [
      hit('Gm7', 2, 'G2 F3 | Bb4'), hit('C7', 2, 'C3 E3 | G4'),
      hit('Fmaj7', 2, 'F2 E3 | A4'), hit('D7', 2, 'D3 F#3 | C5'),
      hit('Gm7', 2, 'G2 F3 | Bb4'), hit('C7', 2, 'C3 E3 | D5'),
      hit('F6', 4, 'F2 A2 | D4 C5')
    ], { key: 'F', meter: '4/4' }),
    steps: ['Read the left-hand pairs and label the upper member against its bass as a third or seventh. Keep a relaxed hand as the distance changes.', 'Loop the last attack of bar 1 into the first of bar 2. Play the E3 with the same finger and listen as it changes chord function.', 'Repeat the left-hand part and improvise a new single-note line. Aim for the ninth over the second C7 and bring the line to a stable note over F.'],
    check: 'Play the shell part from memory with two different right-hand lines, then identify the common left-hand pitch at the first ii–V–I resolution.',
    reading: { 'levine-piano': 'Chapter 17, Stride and Bud Powell Voicings', jazzology: 'Chapter 6, rooted voicings' },
    scoreChecks: [
      { prompt: 'Which note stays at the same pitch in the left hand from the second half of bar 1 to the downbeat of bar 2?', choices: ['E3', 'F3', 'C3', 'G2'], explanation: 'Read the upper member of the left-hand pair. E3 remains in place while the bass underneath changes from C3 to F2.' },
      { prompt: 'What interval does the highest note on beat three of bar 3 form above the C bass, reduced to a chord extension?', choices: ['A natural ninth', 'A minor seventh', 'A perfect eleventh', 'A major thirteenth'], explanation: 'The upper note is D5 over C3. D is the second scale degree above C, named the ninth in this register and chord context.' }
    ]
  }
];
