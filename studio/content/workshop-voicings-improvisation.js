import { hit, example } from './score-study.js';

export const workshopLanguageSources = [
  { id: 'wv-harris-six', type: 'web', title: 'Introducing the sixth diminished scale', author: 'Barry Harris', detail: 'In this Hague workshop, hear Harris build the scale at 1:08 and lead the block-chord exercise at 5:54.', url: 'https://www.barryharrismethod.com/v/-jO-sIrjTqg' },
  { id: 'wv-voicing', type: 'web', title: 'Piano Voicing Techniques', author: 'Randy Felts · Berklee Online', detail: 'Felts explains the basic chord sound, guide tones, selective omission and the movement of individual parts.', url: 'https://online.berklee.edu/takenote/basic-piano-voicing-techniques/' },
  { id: 'wv-solo-design', type: 'web', title: 'Jazz Improvisation Tips for Your Next Solo', author: 'Gary Burton · Berklee Online', detail: 'Burton discusses choosing an opening, building a solo across a chorus and giving phrases direction.', url: 'https://online.berklee.edu/takenote/jazz-solo-improvisation-with-gary-burton/' },
  { id: 'wv-triad-pairs', type: 'web', title: 'Vertical Triad Pairs', author: 'Richie Zellon', detail: 'Zellon demonstrates deriving and rearranging six-note material from pairs of triads.', url: 'https://jazzguitar.richiezellon.com/jazz-improvisation/vertical-triad-pairs' },
];

function question(prompt, choices, explanation) {
  return { prompt, choices, explanation };
}

export const workshopLanguage = [
  {
    id: 'sixth-diminished-melody', track: 'voicings', title: 'Harmonize a melody with C6 and diminished passing chords', minutes: 20,
    summary: 'Read an eight-note pitch collection as two four-note chords and follow their inversions beneath a moving soprano.',
    explanation: [
      'Barry Harris taught a major sixth diminished scale that combines the four notes of a major sixth chord with a diminished seventh chord. In C the two sets are C–E–G–A and B–D–F–A♭. The first four melody notes are C, D, E and G. Give each note the chord it belongs to. E and G therefore receive consecutive C6 inversions.',
      'Follow all four voices on beats 3 and 4 of bar 3. The lower hand moves B–D to C–E while the upper hand moves F–A♭ to G–A. Hear the A♭ rise a semitone in the melody. In the last bar B belongs to the diminished chord, A belongs to C6, and the same C6 collection carries the final high C.',
    ],
    example: example('Four voices on the C scale', 'Sing the upper note of each grip and find the corresponding four-note collection below it.', 70, [
      hit('C6', 1, 'E3 G3 | A3 C4'), hit('B°7', 1, 'F3 Ab3 | B3 D4'), hit('C6', 1, 'G3 A3 | C4 E4'), hit('', 1, 'A3 C4 | E4 G4'),
      hit('B°7', 2, 'Ab3 B3 | D4 F4'), hit('C6', 1, 'G3 A3 | C4 E4'), hit('B°7', 1, 'F3 Ab3 | B3 D4'),
      hit('C6', 1, 'G3 A3 | C4 E4'), hit('', 1, 'A3 C4 | E4 G4'), hit('B°7', 1, 'B3 D4 | F4 Ab4'), hit('C6', 1, 'C4 E4 | G4 A4'),
      hit('B°7', 1, 'D4 F4 | Ab4 B4'), hit('C6', 1, 'C4 E4 | G4 A4'), hit('', 2, 'E4 G4 | A4 C5'),
    ], { key: 'C', meter: '4/4' }),
    steps: ['Play the soprano alone. Name its four C6 pitches and its four diminished pitches as they occur.', 'Loop bar 3. Sing A♭ to A while each hand plays its two-note part separately, then bring both hands together.', 'Write a new four-note tune using one consecutive pair of C6 tones. Harmonize each note with its own collection.'],
    check: 'Play the written study twice at 70 bpm with the top line audible, then harmonize a new four-note line with the same two collections.',
    reading: { 'wv-harris-six': 'Hague workshop, building the scale at 1:08 and block chords at 5:54', 'levine-piano': 'Chapter 19, Block Chords' },
    scoreChecks: [
      question('Why can beats 3 and 4 of bar 1 both use C6 even though the melody moves?', ['E and G both belong to C–E–G–A', 'E and G form a diminished seventh', 'G is the seventh of C6', 'The soprano sustains E through both beats'], 'The soprano changes from E4 to G4. Rotating the same C6 notes puts either pitch on top.'),
      question('Which pair in the upper hand resolves into G4–A4 at the end of bar 3?', ['F4–A♭4', 'E4–G4', 'A♭4–B4', 'D4–F4'], 'The B diminished grip places F and A♭ upstairs. F rises a whole step and A♭ rises a half step into C6.'),
    ],
  },
  {
    id: 'drop-three-harmony', track: 'voicings', title: 'Open a seventh chord with drop 3', minutes: 17,
    summary: 'Lower the third voice from the top by an octave and listen for the new bass under the same melody.',
    explanation: [
      'Read the first close-position shape from the soprano down. Its notes are E♭4, D4, B♭3 and G3. The third voice from the top is B♭3. Move it down an octave to B♭2 and leave the other three notes in place. G3 remains in the lower hand, the two upper pitches stay put, and the lowest sounding chord member changes.',
      'Bar 2 repeats the operation on Fm7. In bar 3 the dropped B♭ becomes the root in the bass of B♭7. Bar 4 reverses the demonstration, beginning with the open E♭maj7 and then lifting the low B♭ back inside. Play each pair without pedal so the change of spacing is easy to hear.',
    ],
    example: example('Which voice drops?', 'Compare the first and second half of each bar without moving the soprano.', 76, [
      hit('E♭maj7', 2, 'G3 Bb3 | D4 Eb4'), hit('', 2, 'Bb2 G3 | D4 Eb4'),
      hit('Fm7', 2, 'Ab3 C4 | Eb4 F4'), hit('', 2, 'C3 Ab3 | Eb4 F4'),
      hit('B♭7', 2, 'Ab3 Bb3 | D4 F4'), hit('', 2, 'Bb2 Ab3 | D4 F4'),
      hit('E♭maj7', 2, 'Bb2 G3 | D4 Eb4'), hit('', 2, 'G3 Bb3 | D4 Eb4'),
    ], { key: 'Eb', meter: '4/4' }),
    steps: ['Name the four notes of each first shape from its top down. Sing the third note you name.', 'Alternate the close and open Fm7 for two bars, keeping E♭4 and F4 in the same right-hand register.', 'Start on the open B♭7 and reverse the octave move. Play both shapes and sing the bass notes.'],
    check: 'Convert all three close shapes to drop 3 on the first attempt, then reverse the operation on E♭maj7 while the soprano stays at E♭4.',
    reading: { 'boling-online': 'Drop 2 and Drop 3 Seventh Chord Voicings', santisi: 'Chapter 8, Drop-3, p. 33' },
    scoreChecks: [
      question('Which note becomes the bass on beat 3 of bar 2?', ['C3, the fifth of Fm7', 'F3, the root of Fm7', 'A♭2, the third of Fm7', 'E♭3, the seventh of Fm7'], 'The tight stack reads F4, E♭4, C4, A♭3 from the top down. C4 drops to C3.'),
      question('Which change closes the final E♭maj7 while preserving its soprano?', ['B♭2 rises to B♭3', 'E♭4 drops to E♭3', 'G3 rises to G4', 'D4 drops to D3'], 'G3, D4 and the soprano E♭4 stay in place while the bass B♭ returns to the close-position stack.'),
    ],
  },
  {
    id: 'two-triads-polychord', track: 'voicings', title: 'Hear two major triads as one sonority', minutes: 17,
    summary: 'Combine complete D and E triads, then alter one note upstairs to hear the color change over a fixed lower chord.',
    explanation: [
      'Bar 1 separates the hands so the ear can identify a D major triad below and an E major triad above. In bar 2 they sound together. The D–F♯–A base establishes a major sound while E, G♯ and B act as its ninth, sharp eleventh and thirteenth. The six-note stack leaves the seventh unspecified.',
      'Repeat the first half of bar 3 several times. The second half changes only G♯4 to G4, turning the upper E major triad into E minor and lowering the sharp eleventh to a natural eleventh over D. Bar 4 doubles the original D triad an octave apart. Use that simpler ending to hear how far the colors of bars 2 and 3 extend.',
    ],
    example: example('Two triads over D', 'Hear each hand separately before combining the six written pitches.', 72, [
      hit('D', 2, 'D3 F#3 A3 |'), hit('E', 2, '| E4 G#4 B4'),
      hit('E over D major', 4, 'D3 F#3 A3 | E4 G#4 B4'),
      hit('E over D major', 2, 'D3 F#3 A3 | E4 G#4 B4'), hit('Em over D major', 2, 'D3 F#3 A3 | E4 G4 B4'),
      hit('D', 4, 'D3 F#3 A3 | D4 F#4 A4'),
    ], { key: 'D', meter: '4/4' }),
    steps: ['Play each hand from bar 1 and sing its third. Keep the triads clear as you play them together.', 'Hold the lower D triad quietly and alternate E major and E minor upstairs. Sing the changing pitch.', 'Move both triads down a whole step. Name the three extensions of the upper major triad above the new bass.'],
    check: 'Sound the two triads separately and together in D and C. Identify the written one-note change and how it sounds against the lower root.',
    reading: { 'levine-piano': 'Chapter 14, Upper Structures', 'wv-voicing': 'Basic chord sound and added pitches' },
    scoreChecks: [
      question('Which three chord degrees does the right hand add over D in bar 2?', ['9, ♯11 and 13', '♭9, 11 and ♭13', '3, 5 and major 7', '1, ♭3 and 5'], 'Relative to D, E is 9, G♯ is ♯11 and B is 13. F♯, the major third, is already in the lower hand.'),
      question('Which individual note distinguishes the two written stacks in bar 3?', ['G♯4 becomes G4', 'F♯3 becomes F3', 'B4 becomes B♭4', 'E4 becomes D4'], 'The lower D major triad and upper outer notes E4 and B4 repeat. The middle note of the upper triad changes.'),
    ],
  },
  {
    id: 'common-melody-four-roots', track: 'voicings', title: 'Reharmonize one melody note four ways', minutes: 15,
    summary: 'Keep G in one register as its harmonic role changes from third to fifth, major seventh and ninth.',
    explanation: [
      'Every bar has the same upper G4. Read the bass line E♭, C, A♭, F, then sing the G above each root. Over E♭maj7 it is a major third. The same pitch becomes the fifth of Cm7 and the major seventh of A♭maj7. Keep G at a consistent volume so you can follow the change in its character.',
      'In the last bar, F and A♭ establish F minor, E♭ supplies its seventh, and G sounds as the ninth. Watch the inner E♭4 shared by bars 3 and 4 as well. It moves from fifth of A♭ to seventh of F minor while the pianist repeats the same key. A reharmonization can give several stationary voices new jobs.',
    ],
    example: example('G over four bass notes', 'Play each dotted-half chord for the full waltz bar and sing its highest note.', 68, [
      hit('E♭maj7', 3, 'Eb2 Bb2 | D4 G4'), hit('Cm7', 3, 'C3 G3 | Bb3 Eb4 G4'),
      hit('A♭maj7', 3, 'Ab2 Eb3 | C4 Eb4 G4'), hit('Fm9', 3, 'F2 C3 | Ab3 Eb4 G4'),
    ], { key: 'Eb', meter: '3/4' }),
    steps: ['Sing G continuously while playing the four bass notes on successive downbeats.', 'Play the full chords. On each bar say the scale degree of G and then sing from the root back up to it.', 'Write a second four-chord setting for a different common melody note and include one major-seventh and one ninth placement.'],
    check: 'Play the four waltz bars at 68 bpm, identify all four functions of G in order, and name the shared inner voice across the final change.',
    reading: { jazzology: 'Chapter 11, Reharmonizing a Melody', 'levine-theory': 'Chapter 13, Basic Reharmonization' },
    scoreChecks: [
      question('Where does the repeated G4 first become a major seventh?', ['Bar 3 over A♭', 'Bar 1 over E♭', 'Bar 2 over C', 'Bar 4 over F'], 'G is one semitone below the root A♭. In the preceding two bars it serves as the third and the fifth.'),
      question('What happens to the inner E♭4 between the last two bars?', ['It changes from the fifth of A♭ to the minor seventh of F', 'It changes from the major third of A♭ to the fifth of F', 'It descends to D4 in the final chord', 'It becomes the soprano above G4'], 'E♭4 remains under G4 at the same register in both chords. The new bass changes its function.'),
    ],
  },
];


workshopLanguage.push(
  {
    id: 'two-hand-trio-comping', track: 'voicings', title: 'Use both hands behind a bassist', minutes: 16,
    summary: 'Distribute four-note rootless chords between the hands and change harmony by moving as few inner voices as possible.',
    explanation: [
      'Imagine a bassist playing F, B♭, E♭ and E♭ on the four downbeats. The piano score contains only the comping part. Bar 1 waits a quarter before the hands enter with A♭–E♭ and G–C. For B♭13 the same grip needs just one alteration. E♭4 moves down to D4 while A♭, G and C keep their keys.',
      'In bar 3 the third and seventh of E♭maj7 sit together in the lower hand as G and D. F and B♭ supply the ninth and fifth above. For the final E♭6/9, move D to C and keep the three other notes. Sing the missing bass roots to hear how a single moving inner voice can tell a bassist’s harmony clearly.',
    ],
    example: example('Four notes in a trio', 'Supply the roots F, B♭, E♭, E♭ with your voice as you read the written piano part.', 82, [
      hit('Fm9', 1, '|'), hit('', 2, 'Ab3 Eb4 | G4 C5'), hit('', 1, '|'),
      hit('B♭13', 1, '|'), hit('', 2, 'Ab3 D4 | G4 C5'), hit('', 1, '|'),
      hit('E♭maj9', 3, 'G3 D4 | F4 Bb4'), hit('', 1, '|'),
      hit('E♭6/9', 4, 'G3 C4 | F4 Bb4'),
    ], { key: 'Eb', meter: '4/4' }),
    steps: ['Sing the roots on beat 1 and enter with the piano on beat 2 of each of the first two bars.', 'Play bars 1–2 with the lower hand alone. Add the repeated upper G4–C5 and sing the voice that moves.', 'Record a root line and play the full part against it. In the final pair, switch the seventh to the sixth without changing the upper hand.'],
    check: 'Play all four grips against the four roots and identify the one moving voice in each of the two paired changes.',
    reading: { 'wv-voicing': 'Guide tones and voice leading', 'levine-piano': 'Chapter 7, Left-Hand Voicings' },
    scoreChecks: [
      question('Which single change turns the Fm9 grip into the written B♭13 grip in bar 2?', ['E♭4 moves down to D4', 'A♭3 moves down to G3', 'C5 moves down to B♭4', 'G4 moves up to A♭4'], 'The seventh of F minor descends to the third of B♭7. The other three piano pitches repeat.'),
      question('Which pitch turns E♭maj9 into the written E♭6/9 in the last bar?', ['C4 replaces D4', 'E♭4 replaces F4', 'A♭3 replaces G3', 'C5 replaces B♭4'], 'D is the major seventh of E♭. Replacing it with C supplies the sixth while F remains the ninth.'),
    ],
  },
  {
    id: 'ballad-staggered-arrival', track: 'voicings', title: 'Let a ballad chord arrive in layers', minutes: 16,
    summary: 'Set up a beat-three melody with separate bass and middle-register attacks in a slow jazz waltz.',
    explanation: [
      'Use a slow three-count. The first bar places F in the bass on 1, A–E–G in the middle on 2, and the melody C on 3. Played as one stack those five notes spell Fmaj9. Here they arrive in stages. A light pedal experiment can join the three layers, with a clean change as each new bass arrives.',
      'Bars 2–4 reuse the timing over Dm9, Gm9 and C13. The melody notes on their third beats are A4, D5 and G4. D5 is the highest of these arrivals. The final Fmaj9 puts bass and upper voices on the same downbeat and leaves them there for three counts. The last bar changes how the chord arrives as well as where it resolves.',
    ],
    example: example('A melody on three', 'Hear each bass, middle sonority and melody in order before the final full chord.', 54, [
      hit('Fmaj9', 1, 'F2 |'), hit('', 1, 'A3 | E4 G4'), hit('', 1, '| C5'),
      hit('Dm9', 1, 'D3 |'), hit('', 1, 'F3 | C4 E4'), hit('', 1, '| A4'),
      hit('Gm9', 1, 'G2 |'), hit('', 1, 'Bb3 | F4 A4'), hit('', 1, '| D5'),
      hit('C13', 1, 'C3 |'), hit('', 1, 'Bb3 | E4 A4'), hit('', 1, '| G4'),
      hit('Fmaj9', 3, 'F2 C3 | A3 E4 G4'),
    ], { key: 'F', meter: '3/4' }),
    steps: ['Play just the downbeat basses and sing the beat-three melody through bar 4.', 'Add the middle voices on 2. Compare one pass dry with one using a shallow pedal change at each new root.', 'Play all five bars, then apply the same three entrances to a new four-chord waltz progression.'],
    check: 'Keep every melody attack on beat 3 through bar 4 and land the full final sonority together on beat 1.',
    reading: { santisi: 'Chapter 3, Harmonizing the Melody', 'berklee-course': 'Lesson 11, solo jazz piano arranging' },
    scoreChecks: [
      question('Which note arrives on beat 3 above the Gm9 in bar 3?', ['D5, the fifth', 'A4, the ninth', 'B♭3, the minor third', 'F4, the seventh'], 'B♭, F and A enter together on beat 2. D5 completes the three-stage bar from the top.'),
      question('How does the entrance in bar 5 differ from the preceding four bars?', ['Bass and upper chord enter together on beat 1', 'The melody moves to beat 2 and the bass waits until 3', 'The bass waits through a full bar of rest', 'The middle pitches enter after the final beat'], 'The last F-major sonority takes one dotted-half attack, ending the earlier bass–middle–melody sequence.'),
    ],
  },
  {
    id: 'project-the-middle-voice', track: 'voicings', title: 'Bring a moving middle voice through the chord', minutes: 17,
    summary: 'Balance a chromatic middle line against a stationary soprano and lower pair, then bring the line out at the keyboard.',
    explanation: [
      'A line cliché lets a familiar harmony carry a chromatic moving voice. The first two bars keep A and E in the lower hand with E4 and C5 upstairs. Between E4 and C5 a separate voice descends A4–G♯4–G4–F♯4. Hear four distinct tonic colors emerge from the same root, minor third and perfect fifth.',
      'The descent ends on F♯, the major sixth of A. Bar 3 leaves the tonic for Dm9 and E7♭9. Listen for F natural in both of these voicings. In the last bar the upper hand restores F♯ and C, returning to the color from the second half of bar 2. First play E4 and C5 softly with the right hand, then add the moving middle notes at a clearer dynamic. Listen for the descent even while the higher C repeats.',
    ],
    example: example('A falling voice inside A minor', 'Trace the chromatic inner line in the first two bars, then find its final pitch again at the end.', 72, [
      hit('Am', 2, 'A2 E3 | E4 A4 C5'), hit('Am(maj7)', 2, 'A2 E3 | E4 G#4 C5'),
      hit('Am7', 2, 'A2 E3 | E4 G4 C5'), hit('Am6', 2, 'A2 E3 | E4 F#4 C5'),
      hit('Dm9', 2, 'D3 A3 | E4 F4 C5'), hit('E7♭9', 2, 'E2 B2 | D4 F4 G#4'),
      hit('Am6', 4, 'A2 E3 | E4 F#4 C5'),
    ], { key: 'Am', meter: '4/4' }),
    steps: ['Play only A4–G♯4–G4–F♯4 in half notes. Sing it again as you play the low A–E.', 'Keep the upper C5 light through the four grips. Record a pass and listen for all four middle pitches.', 'Transpose the first two bars to C minor, then name the major seventh, minor seventh and sixth in the new key.'],
    check: 'Play the first two bars twice. Bring out C5 on the first pass and the four-note inner descent on the second, then sing back the projected part from each recording.',
    reading: { jazzology: 'Chapter 8, CESH, p. 108', 'wv-voicing': 'Voicing basics and movement of individual parts' },
    scoreChecks: [
      question('Which middle note in bar 1 produces the minor-major seventh sound?', ['G♯4', 'G4', 'F♯4', 'C5'], 'G♯ is one semitone below A. The surrounding E and C retain the fifth and minor third.'),
      question('Which earlier grip returns exactly in the final bar?', ['The second grip of bar 2', 'The first grip of bar 1', 'The first grip of bar 2', 'The second grip of bar 3'], 'The final upper hand has E4, F♯4 and C5 over A2–E3, the same Am6 voicing that ended the chromatic descent.'),
    ],
  },
  {
    id: 'make-the-altered-fifth-audible', track: 'voicings', title: 'Bring an altered fifth into focus', minutes: 14,
    summary: 'Compare a dominant shell, a natural fifth and a raised fifth, then retain the altered pitch into a minor tonic.',
    explanation: [
      'Play C in the bass and E–B♭ above in bar 1. You can already hear the dominant third and seventh. Bar 2 inserts G between the guide tones, making the perfect fifth explicit. Bar 3 raises only this middle pitch to G♯. The natural-fifth version gives your ear a close reference for the change.',
      'The same piano key sounds again as A♭4 in the Fm7 of bar 4. Its written name follows its role, changing from raised fifth above C to minor third above F. Meanwhile E4 descends to E♭4 and B♭4 rises to C5. Follow each of the three upper voices separately before listening to the complete resolution.',
    ],
    example: example('One key, two spellings', 'Compare the dominant versions in sequence and listen through the last barline.', 66, [
      hit('C7', 4, 'C3 | E4 Bb4'), hit('C7', 4, 'C3 | E4 G4 Bb4'),
      hit('C7♯5', 4, 'C3 | E4 G#4 Bb4'), hit('Fm7', 4, 'F2 | Eb4 Ab4 C5'),
    ], { key: 'Fm', meter: '4/4' }),
    steps: ['Sing the root, third and seventh of C7, then play the first two bars and locate the added pitch.', 'Alternate the grips in bars 2 and 3 while singing G to G♯. Keep E and B♭ at the same dynamic.', 'Loop bars 3 and 4. Track first the shared key, then the descending lower and ascending upper voices.'],
    check: 'Build all three C voicings from memory and explain both spellings of the pitch carried into F minor.',
    reading: { 'wv-voicing': 'The basic sound and omission of the fifth', 'levine-theory': 'Chapter 6, From Scales to Music' },
    scoreChecks: [
      question('Which chord member first becomes explicit in bar 2?', ['G4, the perfect fifth of C', 'E4, the major third of C', 'B♭4, the minor seventh of C', 'D4, the ninth of C'], 'Bar 1 contains only C, E and B♭. Bar 2 adds G4 between the guide tones.'),
      question('What happens to the keyboard key written G♯4 at the last change?', ['It becomes A♭4, the minor third of F', 'It rises to A4, the major third of F', 'It descends to G4, the ninth of F', 'It moves to the bass as F2'], 'G♯4 and A♭4 are the same piano key. Spelling it with A shows its function in F minor.'),
    ],
  },
);

workshopLanguage.push(
  {
    id: 'broken-tenth-reassignment', track: 'voicings', title: 'Redistribute a tenth between the hands', minutes: 15,
    summary: 'Compare broken left-hand tenths with the same bass and third struck together by separate hands.',
    explanation: [
      'F2 to A3 spans a major tenth. In bar 1 the lower staff alternates the two notes in quarter time. Release one before traveling to the other. Meanwhile the upper staff plays F4 and E4 on beats 1 and 3. Bar 2 applies the same split timing to the minor tenth G–B♭ and the major tenth C–E.',
      'Bar 3 moves A3 into the right hand underneath the melody. Now F2 and A3 sound together, each played by a different hand. Bar 4 does the same for B♭3 and E4. The melody still enters on 1 and 3. Listen for the change from an answering third to a third that colors the attack from its beginning.',
    ],
    example: example('Broken and shared tenths', 'Read the same root-to-third spacing first across two attacks and then across two hands.', 72, [
      hit('F', 1, 'F2 | F4'), hit('', 1, 'A3 |'), hit('Fmaj7', 1, 'F2 | E4'), hit('', 1, 'A3 |'),
      hit('Gm7', 1, 'G2 | F4'), hit('', 1, 'Bb3 |'), hit('C', 1, 'C3 | G4'), hit('', 1, 'E4 |'),
      hit('F', 2, 'F2 | A3 F4'), hit('Fmaj7', 2, 'F2 | A3 E4'),
      hit('Gm7', 2, 'G2 | Bb3 F4'), hit('C', 2, 'C3 | E4 G4'),
    ], { key: 'F', meter: '4/4' }),
    steps: ['Measure the F2-to-A3 distance by playing the notes successively. Release and move the forearm between them.', 'Play bars 1–2, then say which hand plays each third in bars 3–4. Sing the unchanged melody through both passes.', 'Repeat in B♭. Find each root and its tenth and distribute the simultaneous version between the hands.'],
    check: 'Play the passage with no simultaneous one-hand tenth, preserve the melody’s attacks, and demonstrate both treatments in a second key.',
    reading: { santisi: 'Chapter 8, Open Voicings, Range, p. 36', 'levine-piano': 'Chapter 17, Stride and Bud Powell Voicings' },
    scoreChecks: [
      question('Where does the A3 move in the second treatment of F?', ['Into the right hand on beats 1 and 3 of bar 3', 'Into the left hand on beats 2 and 4 of bar 3', 'Up to A4 on each downbeat', 'Into the bass below F2'], 'In bar 1 the left hand follows each F2 with A3. Bar 3 sounds A3 with the melody at the same instant as the bass.'),
      question('Which third sounds together with G2 at the beginning of bar 4?', ['B♭3 in the right hand', 'B3 in the left hand', 'E4 in the right hand', 'F4 in the left hand'], 'The first right-hand grip is B♭3 and F4. The lower note supplies the minor third a tenth above G2.'),
    ],
  },
  {
    id: 'two-note-comping-budget', track: 'voicings', title: 'Comp with a two-note limit', minutes: 14,
    summary: 'Use brief guide-tone dyads and measured silence, then spend one extra voice on the final tonic.',
    explanation: [
      'Sing the bass roots D♭, E♭, A♭ and D♭ while the hands play only the written notes. In bar 1 F and C supply the major third and major seventh of D♭. Leave the next three beats open. Bar 2 uses G♭ and D♭ for the new minor chord with the same short attack and space.',
      'Bar 3 moves the upper D♭ down to C for A♭7. Its second short attack comes on beat 3. In bar 4 G♭ falls to F while C keeps its key, changing from the third of A♭ to the seventh of D♭. E♭4 enters above the dyad as a ninth. Try the ending with and without E♭ to hear what that one extra voice contributes.',
    ],
    example: example('Two notes until the tonic', 'Count every silent beat and compare the size of the three-note ending with the preceding dyads.', 84, [
      hit('D♭maj7', 1, 'F3 | C4'), hit('', 3, '|'),
      hit('E♭m7', 1, 'Gb3 | Db4'), hit('', 3, '|'),
      hit('A♭7', 1, 'Gb3 | C4'), hit('', 1, '|'), hit('', 0.5, 'Gb3 | C4'), hit('', 1.5, '|'),
      hit('D♭maj9', 2, 'F3 | C4 Eb4'), hit('', 2, '|'),
    ], { key: 'Db', meter: '4/4' }),
    steps: ['Play the first three downbeats and sing the roots that are absent from the written part.', 'Add all rests and the short second A♭7 attack. Play twice and count through the empty beats.', 'Alternate two endings. Use just F and C once, then place E♭ above them on the next pass.'],
    check: 'Keep the first three bars to two sounding piano pitches per attack and add the ninth only on the final tonic.',
    reading: { 'wv-voicing': 'Guide tones and basic chord sound', santisi: 'Chapter 6, Comping in Rhythm, pp. 22–28' },
    scoreChecks: [
      question('What changes in the piano dyad between the E♭m7 and A♭7 downbeats?', ['D♭4 moves to C4 while G♭3 stays', 'G♭3 moves to F3 while D♭4 stays', 'Both pitches rise a whole step', 'Both pitches stay in place'], 'G♭ changes from minor third to minor seventh. The upper note descends a semitone to the major third of A♭.'),
      question('Which added pitch makes the last sounding chord a three-note grip?', ['E♭4, the ninth of D♭', 'D♭4, the root of D♭', 'A♭3, the fifth of D♭', 'B♭3, the sixth of D♭'], 'F3 and C4 give the third and seventh. E♭4 is the extra upper voice in bar 4.'),
    ],
  },
  {
    id: 'sixths-to-thirds-duet', track: 'voicings', title: 'Turn a duet in sixths into thirds', minutes: 17,
    summary: 'Invert the spacing around an unchanged melody and bring that melody out when it becomes the lower voice.',
    explanation: [
      'Sing the first two bars as F–G–A–C and B♭–A–G–F. Each melody note has a diatonic sixth underneath it. The opening A3–F4 is a minor sixth. The next B♭3–G4 is a major sixth. Keep the top tune clear and hear how the partner moves in the same direction.',
      'In bars 3–4 the tune uses the same notes at the same octave. Each former partner moves up an octave, so the tune becomes the bottom of a third. On the first beat, A3 becomes A4 while F4 stays put. The score assigns the new thirds to the right hand. Practice bringing out the thumb-side melody without leaning on the higher harmony.',
    ],
    example: example('The tune changes sides', 'Trace F4 through the two versions and listen for where its harmony partner moves.', 80, [
      hit('Sixths', 1, 'A3 | F4'), hit('', 1, 'Bb3 | G4'), hit('', 1, 'C4 | A4'), hit('', 1, 'E4 | C5'),
      hit('', 1, 'D4 | Bb4'), hit('', 1, 'C4 | A4'), hit('', 1, 'Bb3 | G4'), hit('', 1, 'A3 | F4'),
      hit('Thirds', 1, '| F4 A4'), hit('', 1, '| G4 Bb4'), hit('', 1, '| A4 C5'), hit('', 1, '| C5 E5'),
      hit('', 1, '| Bb4 D5'), hit('', 1, '| A4 C5'), hit('', 1, '| G4 Bb4'), hit('', 1, '| F4 A4'),
    ], { key: 'F', meter: '4/4' }),
    steps: ['Sing the eight-note melody and play the lower harmony alone until the two lines are easy to separate.', 'Pair bar 1 with bar 3 one beat at a time. Name which note stays and which note moves up an octave.', 'Play the whole score, then record bars 3–4 with the lower voice projecting over the upper voice.'],
    check: 'Play both versions and sing the original tune without changing octave or losing it when it moves to the bottom of the dyad.',
    reading: { santisi: 'Chapter 3, Coupling Notes and Fingering for Coupling Notes, pp. 11–12', 'levine-piano': 'Chapter 19, Block Chords' },
    scoreChecks: [
      question('What happens to the E4 beneath C5 on beat 4 of bar 1 when the tune returns in bar 3?', ['It rises to E5 above the same C5', 'It descends to E3 below C5', 'It moves to F5 above C5', 'It stays E4 while the melody drops to C4'], 'Only the partner travels an octave. The new C5–E5 is a major third.'),
      question('Which pitch should carry the original melody in the very last dyad?', ['F4, the lower note', 'A4, the upper note', 'A3, an octave beneath the upper note', 'C5, the final note of bar 3'], 'The tune ended on F4 in bar 2. It returns to F4 at the bottom of the final right-hand third.'),
    ],
  },
  {
    id: 'approach-voicings-in-parallel', track: 'voicings', title: 'Approach a voicing by half-step in parallel', minutes: 19,
    summary: 'Place a brief chromatic lead-in before three target chords, moving every voice the same distance.',
    explanation: [
      'Count all eight eighth-note subdivisions in bar 1. On the and of 4 play the five-note Emaj9 grip. Slide each of its five voices up a semitone onto the Fmaj9 downbeat. The bass moves E to F and the top F♯ to G. The short duration lets the approach sound like a pickup into a clearly weighted target.',
      'The same move leads F♯m9 into Gm9 at the next barline and B13 into C13 at the following one. Look at the end of bar 4 separately. From C13 to Fmaj9 the bass moves from C down to F, E4 stays put, and the other voices follow their own paths. Balance the short parallel approaches against that final cadence.',
    ],
    example: example('Half a beat below', 'Read the last eighth of each of the first three bars into the next downbeat.', 76, [
      hit('', 3.5, '|'), hit('Emaj9', 0.5, 'E2 B2 | G#3 D#4 F#4'),
      hit('Fmaj9', 3.5, 'F2 C3 | A3 E4 G4'), hit('F♯m9', 0.5, 'F#2 C#3 | A3 E4 G#4'),
      hit('Gm9', 3.5, 'G2 D3 | Bb3 F4 A4'), hit('B13', 0.5, 'B2 F#3 | A3 D#4 G#4'),
      hit('C13', 2, 'C3 G3 | Bb3 E4 A4'), hit('Fmaj9', 2, 'F2 C3 | A3 E4 G4'),
    ], { key: 'F', meter: '4/4' }),
    steps: ['Play the first two grips slowly, comparing each finger’s original pitch with its target one semitone higher.', 'Count eight subdivisions aloud and play only the lead-ins and target attacks through bar 4.', 'Transpose the three approach-target pairs together, then improvise the release from the last dominant to the tonic.'],
    check: 'Land each of the three five-voice parallel shifts on the next downbeat and identify the stationary right-hand voice in the closing C13–Fmaj9 change.',
    reading: { santisi: 'Chapter 12, Parallel Approach, p. 50', 'wv-voicing': 'Movement of individual chord voices' },
    scoreChecks: [
      question('Which soprano change crosses the barline from the F♯m9 pickup into Gm9?', ['G♯4 rises to A4', 'F♯4 rises to G4', 'A4 falls to G4', 'D♯4 rises to E4'], 'The highest written note on the last eighth of bar 2 is G♯4. It moves up with the other voices to A4 on the downbeat.'),
      question('Which right-hand voice keeps its keyboard position through the last C13–Fmaj9 change?', ['E4', 'B♭3', 'A4', 'G3'], 'E4 is the third of C and the major seventh of F. The bass and the other three voices change pitch at this final cadence.'),
    ],
  },
);

workshopLanguage.push(
  {
    id: 'two-triad-vocabulary', track: 'improvisation', title: 'Build a Dorian line from two triads', minutes: 17,
    summary: 'Alternate F major and G major over D, then weave their six pitches into a single line.',
    explanation: [
      'The F major triad gives F, A and C. The G major triad gives G, B and D. Together they supply six pitches of D Dorian, including its minor third F and natural sixth B. Only E is absent. Bar 1 places each triad inside one dotted-quarter pulse of 6/8, with low D establishing the tonal center.',
      'Bar 2 descends through F major and then through a G major inversion. In bar 3 consecutive notes alternate between the two triads, producing the ascent F–G–A–B–C–D. The materials have stayed the same while the contour has changed. Hear the B natural again at the beginning of the last bar before the line settles on D.',
    ],
    example: example('Six pitches over D', 'Feel two dotted-quarter pulses per bar and follow the change from triad blocks to interleaving.', 92, [
      hit('D Dorian', 0.5, 'D3 | F4'), hit('', 0.5, '| A4'), hit('', 0.5, '| C5'), hit('', 0.5, '| G4'), hit('', 0.5, '| B4'), hit('', 0.5, '| D5'),
      hit('', 0.5, 'D3 | C5'), hit('', 0.5, '| A4'), hit('', 0.5, '| F4'), hit('', 0.5, '| B4'), hit('', 0.5, '| G4'), hit('', 0.5, '| D4'),
      hit('', 0.5, 'D3 | F4'), hit('', 0.5, '| G4'), hit('', 0.5, '| A4'), hit('', 0.5, '| B4'), hit('', 0.5, '| C5'), hit('', 0.5, '| D5'),
      hit('', 0.5, 'D3 | B4'), hit('', 0.5, '| A4'), hit('', 0.5, '| G4'), hit('', 0.5, '| F4'), hit('', 1, '| D4'),
    ], { key: 'Dm', meter: '6/8' }),
    steps: ['Play both major triads and sing each note against a low D. Find the pitch that gives the line its Dorian sixth.', 'Loop bars 1 and 3 alternately. Keep the two felt pulses steady through the change of note order.', 'Create another bar of six eighths that uses each of the six pitches once. Resolve it to D in the next bar.'],
    check: 'Play and sing one grouped and one interleaved version over D and identify the Dorian pitch omitted from the pair.',
    reading: { 'wv-triad-pairs': 'Vertical Triad Pairs, forming a six-note collection', 'levine-theory': 'Chapter 6, From Scales to Music' },
    scoreChecks: [
      question('Which note in the second half of bar 1 is the natural sixth of the D bass?', ['B4', 'G4', 'D5', 'C5'], 'The G major triad contains B natural. A B♭ in this register would give the minor sixth above D.'),
      question('How are the two triads distributed through the six eighth notes of bar 3?', ['Notes alternate between F major and G major on every eighth', 'The entire first triad sounds before the second one', 'Each triad sounds as a single three-note chord', 'Only F major contributes notes to the bar'], 'F, A and C occupy attacks 1, 3 and 5. G, B and D fill attacks 2, 4 and 6.'),
    ],
  },
  {
    id: 'fold-an-arpeggio-at-the-seventh', track: 'improvisation', title: 'Pivot a bebop arpeggio at its seventh', minutes: 17,
    summary: 'Keep the order 1–3–5–7–9 while dropping the seventh into a lower octave to turn the line.',
    explanation: [
      'First sing the Dm9 in bar 1 straight up through D–F–A–C–E. Its ninth reaches E5. Bar 2 uses the same five chord degrees and exactly the same rhythm. After A4, however, the seventh enters as C4. The following E4 completes the ninth in the lower register. The line can spell the extended chord without continually climbing.',
      'Bar 3 transfers the fold to G9. After G–B–D, the melody drops to F3 and rises to A3. Bar 4 does the same with B natural, the major seventh of C, then D4 as its ninth. Keep the jump from the fifth to the seventh in time and listen for the softer upward third that follows it.',
    ],
    example: example('Fold the last third', 'Compare the two Dm9 bars before transferring the pivot to the dominant and tonic.', 90, [
      hit('Dm9', 0.5, 'D3 | D4'), hit('', 0.5, '| F4'), hit('', 1, '| A4'), hit('', 1, '| C5'), hit('', 1, '| E5'),
      hit('Dm9', 0.5, 'D3 | D4'), hit('', 0.5, '| F4'), hit('', 1, '| A4'), hit('', 1, '| C4'), hit('', 1, '| E4'),
      hit('G9', 0.5, 'G2 | G3'), hit('', 0.5, '| B3'), hit('', 1, '| D4'), hit('', 1, '| F3'), hit('', 1, '| A3'),
      hit('Cmaj9', 0.5, 'C3 | C4'), hit('', 0.5, '| E4'), hit('', 1, '| G4'), hit('', 1, '| B3'), hit('', 1, '| D4'),
    ], { key: 'C', meter: '4/4' }),
    steps: ['Sing the five degrees of Dm9 from the root to the ninth, then sing the last two a full octave lower.', 'Play each bar and name the seventh just before it sounds. Keep that target on beat 3.', 'Apply the fold to ii–V–I in F, giving the minor and dominant their minor sevenths and the tonic its major seventh.'],
    check: 'Play a ii–V–I in two keys using the fold on all three chords, preserving the ninth and correct seventh quality.',
    reading: { 'levine-theory': 'Chapter 7, Bebop Scales', jazzology: 'Chapter 12, Devices for Improvisation' },
    scoreChecks: [
      question('Which two pitches change register in bar 2 compared with bar 1?', ['C and E both move down an octave', 'D and F both move down an octave', 'A and C both move up an octave', 'Only E moves down a semitone'], 'The first three right-hand pitches match. C5–E5 becomes C4–E4 with the same timing.'),
      question('What is the function of the F3 reached after D4 in bar 3?', ['It is the minor seventh of G9 in the lower register', 'It is the major seventh of G9 in the upper register', 'It is the ninth of G9', 'It is the fifth of the following Cmaj9'], 'G–B–D gives the triad. F supplies the dominant seventh and A follows as the ninth.'),
    ],
  },
  {
    id: 'sequence-the-dominant-bridge', track: 'improvisation', title: 'Sequence a phrase across a dominant bridge', minutes: 20,
    summary: 'Use a two-bar melodic design through D7, G7, C7 and F7 before returning to B♭.',
    explanation: [
      'A familiar rhythm-changes bridge in B♭ spends two bars each on D7, G7, C7 and F7. Here the first bar of every pair states third–fifth–minor seventh–fifth. The entering pitches F♯, B, E and A make the cycle audible even with the bass removed. For each new dominant, find its major third before reaching for the other notes.',
      'The second bar of each pair breathes on beat 1, plays the ninth on beat 2, and gives two beats to the third. Listen to the G–A answer over F7 in bar 8. Bar 9 is an extra tonic landing after the eight-bar bridge. The line arrives on B♭3 by half step from A3, turning the repeated exercise into a phrase ending.',
    ],
    example: example('Four stops on the bridge', 'Hear the same two-bar statement and answer on four successive dominant chords.', 92, [
      hit('D7', 1, 'D3 | F#4'), hit('', 0.5, '| A4'), hit('', 0.5, '| C5'), hit('', 2, '| A4'),
      hit('', 1, '|'), hit('', 1, '| E4'), hit('', 2, '| F#4'),
      hit('G7', 1, 'G2 | B3'), hit('', 0.5, '| D4'), hit('', 0.5, '| F4'), hit('', 2, '| D4'),
      hit('', 1, '|'), hit('', 1, '| A3'), hit('', 2, '| B3'),
      hit('C7', 1, 'C3 | E4'), hit('', 0.5, '| G4'), hit('', 0.5, '| Bb4'), hit('', 2, '| G4'),
      hit('', 1, '|'), hit('', 1, '| D4'), hit('', 2, '| E4'),
      hit('F7', 1, 'F2 | A3'), hit('', 0.5, '| C4'), hit('', 0.5, '| Eb4'), hit('', 2, '| C4'),
      hit('', 1, '|'), hit('', 1, '| G3'), hit('', 2, '| A3'),
      hit('B♭', 4, 'Bb2 | Bb3'),
    ], { key: 'Bb', meter: '4/4' }),
    steps: ['Play only the four dominant roots twice each, and sing their major thirds in sequence.', 'Add the first bar of each pair. In each following bar sing the ninth and third before playing them.', 'Improvise a replacement two-bar design on D7 and carry its scale degrees through the bridge. Give the return to B♭ a clear ending.'],
    check: 'Play the eight-bar bridge and its tonic landing from memory, starting each sequence on the correct major third and placing all four rests.',
    reading: { 'levine-theory': 'Chapter 11, Rhythm Changes, p. 237', terefenko: 'Chapter 21, Phrase Models' },
    scoreChecks: [
      question('Which right-hand sequence carries the model onto C7 at bar 5?', ['E4–G4–B♭4–G4', 'E4–G4–B4–G4', 'G4–B4–D5–B4', 'B♭4–C5–D5–C5'], 'E, G and B♭ are the third, fifth and minor seventh of C7. The last G returns to the fifth.'),
      question('What is the role of G3 followed by A3 in bar 8?', ['The ninth rises to the third of F7', 'The fifth rises to the thirteenth of C7', 'The tonic rises to the ninth of G7', 'The seventh falls to the fifth of B♭'], 'The second bar of each dominant pair answers with 9–3. Over F the two pitches are G and A.'),
    ],
  },
  {
    id: 'move-the-breath-inside-a-line', track: 'improvisation', title: 'Move the breath inside a phrase', minutes: 14,
    summary: 'Keep the pitches, opening and landing fixed while shifting a full beat of silence across an interior note.',
    explanation: [
      'Over C7 the first phrase begins with two eighths, G4–B♭4. It leaves beat 2 empty and plays A4 on 3, G4 on 4, then F4 on the next downbeat. Sing this as a question over the dominant and an answer over the tonic. The A gives a fleeting thirteenth above C.',
      'The second version starts on the same beat and lands on the same F. This time A4 arrives on beat 2 and beat 3 is silent. The rest separates A from G, changing which part of the line feels connected. Mark the empty beat with your foot while keeping the sung phrase relaxed.',
    ],
    example: example('Where the singer breathes', 'Compare the C7 phrases in bars 1 and 3, listening especially to the placement of A4.', 80, [
      hit('C7', 0.5, 'C3 Bb3 | G4'), hit('', 0.5, '| Bb4'), hit('', 1, '|'), hit('', 1, '| A4'), hit('', 1, '| G4'),
      hit('F', 4, 'F2 C3 | F4'),
      hit('C7', 0.5, 'C3 Bb3 | G4'), hit('', 0.5, '| Bb4'), hit('', 1, '| A4'), hit('', 1, '|'), hit('', 1, '| G4'),
      hit('F', 4, 'F2 C3 | F4'),
    ], { key: 'F', meter: '4/4' }),
    steps: ['Sing both versions on one syllable, tapping every quarter and taking a silent breath on the written rest.', 'Play the four bars and compare where A4 falls relative to the beat-three foot tap.', 'Invent a third version that preserves the two eighths and next-bar F but puts a different duration before the space.'],
    check: 'Play both versions in succession, keeping the opening, final G and next-bar landing aligned while the one-beat rest changes position.',
    reading: { terefenko: 'Chapter 21, Phrase Models', 'wv-solo-design': 'Designing the opening and direction of a phrase' },
    scoreChecks: [
      question('Which note shifts from beat 3 of bar 1 to beat 2 of bar 3?', ['A4', 'The opening G4', 'B♭4', 'The final G4'], 'The opening eighths and the last G retain their positions. Moving A across the rest changes the interior rhythm.'),
      question('Which pair of attacks is separated by the full beat of silence in bar 3?', ['A4 and the final G4', 'The opening G4 and B♭4', 'B♭4 and A4', 'The final G4 and the following F4'], 'A occupies beat 2. Beat 3 is silent, and G returns on beat 4.'),
    ],
  },
);

workshopLanguage.push(
  {
    id: 'blues-chorus-narrative', track: 'improvisation', title: 'Shape a whole blues chorus around one opening idea', minutes: 21,
    summary: 'Give a twelve-bar blues a recognizable opening, a single high point and a lower-register return.',
    explanation: [
      'The opening F–A♭–A gives the ear both a blues inflection and the major third of F7. Two silent beats let it register. Bar 3 quotes it literally. When the harmony goes to B♭7 in bar 5, B♭–D♭–D applies the same inflection to the new root. Singing the three-note cells makes the relationship easy to hear.',
      'The line leaves more space in bar 6 and begins climbing in bar 8. E5, the third of C7, is the sole highest pitch and falls on bar 9 beat 1. Bar 11 returns to the opening register and recalls the original F–A♭–A. A shorter C7 reply in bar 12 leaves room to start a second chorus.',
    ],
    example: example('Twelve bars, one idea', 'Follow the three-note opening through its return, transposition, high point and closing quotation.', 88, [
      hit('F7', 1, 'F2 Eb3 | F4'), hit('', 0.5, '| Ab4'), hit('', 0.5, '| A4'), hit('', 2, '|'),
      hit('F7', 2, 'F2 Eb3 |'), hit('', 1, '| C5'), hit('', 1, '| A4'),
      hit('F7', 1, 'F2 Eb3 | F4'), hit('', 0.5, '| Ab4'), hit('', 0.5, '| A4'), hit('', 2, '|'),
      hit('F7', 2, 'F2 Eb3 | G4'), hit('', 1, '| A4'), hit('', 1, '| C5'),
      hit('B♭7', 1, 'Bb2 Ab3 | Bb4'), hit('', 0.5, '| Db5'), hit('', 0.5, '| D5'), hit('', 2, '|'),
      hit('B♭7', 2, 'Bb2 Ab3 |'), hit('', 1, '| F4'), hit('', 1, '| Ab4'),
      hit('F7', 1, 'F2 Eb3 | F4'), hit('', 0.5, '| Ab4'), hit('', 0.5, '| A4'), hit('', 2, '| C5'),
      hit('F7', 1, 'F2 Eb3 | G4'), hit('', 1, '| A4'), hit('', 1, '| C5'), hit('', 1, '| D5'),
      hit('C7', 2, 'C3 Bb3 | E5'), hit('', 1, '| D5'), hit('', 1, '| C5'),
      hit('B♭7', 2, 'Bb2 Ab3 | D5'), hit('', 1, '| Bb4'), hit('', 1, '| Ab4'),
      hit('F7', 1, 'F2 Eb3 | F4'), hit('', 0.5, '| Ab4'), hit('', 0.5, '| A4'), hit('', 2, '|'),
      hit('C7', 1, 'C3 Bb3 | G4'), hit('', 1, '| E4'), hit('', 2, '|'),
    ], { key: 'F', meter: '4/4' }),
    steps: ['Count the twelve bars while singing just bars 1, 5, 9 and 11. Identify the underlying chord on each entrance.', 'Play the full chorus, reserving the highest note for bar 9. Listen back for the relation between bars 1 and 5.', 'Improvise a second chorus with a different three-note idea. Choose the location of the high point and the return before you start.'],
    check: 'Record a complete twelve-bar chorus with an identifiable three-note opening, a transposed response on IV, a single high point and a closing recall.',
    reading: { 'berklee-harmony': 'Chapter 6, Blues', 'wv-solo-design': 'Planning musical direction across a solo' },
    scoreChecks: [
      question('How does bar 5 adapt the first three melody pitches of bar 1 to B♭7?', ['B♭–D♭–D repeats the root, blues third and major third on IV', 'F–A♭–A repeats at exactly the original pitch', 'D–F–A♭ turns the opening into a diminished triad', 'B♭–C–D removes the half-step arrival'], 'F–A♭–A becomes B♭–D♭–D. Both versions approach the major third from one semitone below.'),
      question('Where does the written chorus reach its single highest melody note?', ['Bar 9 beat 1 on E5 over C7', 'Bar 5 beat 2 on D♭5 over B♭7', 'Bar 8 beat 4 on D5 over F7', 'Bar 11 beat 1 on F4 over F7'], 'The climb at the end of bar 8 reaches E5, the major third of the V chord. All later pitches lie below it.'),
    ],
  },
  {
    id: 'quote-a-fragment-of-your-own-line', track: 'improvisation', title: 'Quote the tail of your own phrase', minutes: 16,
    summary: 'Extract a two-note fingerprint from a longer line and use a delayed entrance to make its return recognizable.',
    explanation: [
      'A short B♭4 followed by a longer F4 gives the opening waltz bar its characteristic ending. Sing only that falling perfect fourth, then add its opening G4. Bars 2–4 leave the figure behind. Their new notes include B natural over G7 and C5 over Cm7, giving the return of the opening fragment a little distance.',
      'Bar 5 keeps beat 1 free of melody and quotes just B♭4–F4 with the original short–long rhythm. In bar 6 the first half of beat 1 is free in the upper voice. G4 enters on the second eighth, then the same two-note tail returns in its familiar place. Quoting part of an idea lets an audience recognize it after the surrounding phrase changes.',
    ],
    example: example('The last two notes', 'Sing the closing interval of the first bar and listen for it in the final two measures.', 78, [
      hit('E♭maj7', 1, 'Eb3 | G4'), hit('', 0.5, '| Bb4'), hit('', 1.5, '| F4'),
      hit('Fm7', 1, 'F3 | Ab4'), hit('', 1, '| G4'), hit('', 1, '| Eb4'),
      hit('G7', 1, 'G2 | B4'), hit('', 1, '| A4'), hit('', 1, '| F4'),
      hit('Cm7', 1, 'C3 | G4'), hit('', 1, '|'), hit('', 1, '| C5'),
      hit('E♭maj7', 1, 'Eb3 |'), hit('', 0.5, '| Bb4'), hit('', 1.5, '| F4'),
      hit('E♭maj7', 0.5, 'Eb3 |'), hit('', 0.5, '| G4'), hit('', 0.5, '| Bb4'), hit('', 1.5, '| F4'),
    ], { key: 'Eb', meter: '3/4' }),
    steps: ['Sing the two-note tail from bar 1. Tap its eighth followed by a dotted quarter in a steady three-count.', 'Play bars 1 and 5 consecutively. Listen for the missing opening G and the unchanged position of B♭.', 'Improvise four intervening waltz bars, then return to the short–long falling fourth with a different lead-in.'],
    check: 'Play a six-bar phrase and recover the original interval and rhythm after four bars of other material. Identify its beat of reentry.',
    reading: { terefenko: 'Chapter 21, Phrase Models', 'wv-solo-design': 'Openings, development and musical direction' },
    scoreChecks: [
      question('Which two pitches, with their original durations, form the quotation in bar 5?', ['B♭4 for an eighth and F4 for a dotted quarter', 'G4 for a quarter and B♭4 for an eighth', 'G4 and C5 for one quarter each', 'A4 for an eighth and F4 for a dotted quarter'], 'Bar 5 omits the opening G and retains the two-note short–long descent from the first bar.'),
      question('When does the melody G4 enter in bar 6 compared with bar 1?', ['One eighth later, on the and of beat 1', 'One quarter later, on beat 2', 'One eighth earlier, before the barline', 'At the same downbeat in both bars'], 'The bass still sounds on 1, but the upper staff waits an eighth in bar 6. The following B♭ still arrives on beat 2.'),
    ],
  },
  {
    id: 'conversation-across-registers', track: 'improvisation', title: 'Make a conversation across piano registers', minutes: 14,
    summary: 'Give the lower and higher registers contrasting contours, then shorten the space between their exchanges.',
    explanation: [
      'Play bar 1 entirely with the left hand. D3–F3–G3 climbs, then beat 4 leaves room for a reply. The right hand answers from D5 with a descending D–B♭–G. The phrases share their starting and ending pitch classes while taking different routes and using distinct registers. Sing both as separate voices.',
      'The second call uses all four quarters, G3–A3–B♭3–C4. With the earlier rest removed, the high D5 on the next downbeat answers more immediately. The responding voice descends to G4 again, this time passing C5 and B♭4. Preserve the register contrast when you improvise your own questions and answers.',
    ],
    example: example('Two players at one piano', 'Read each lower line as a call and each upper line as its independent answer.', 80, [
      hit('Call', 1, 'D3 |'), hit('', 1, 'F3 |'), hit('', 1, 'G3 |'), hit('', 1, '|'),
      hit('Answer', 1, '| D5'), hit('', 1, '| Bb4'), hit('', 1, '| G4'), hit('', 1, '|'),
      hit('Call', 1, 'G3 |'), hit('', 1, 'A3 |'), hit('', 1, 'Bb3 |'), hit('', 1, 'C4 |'),
      hit('Answer', 1, '| D5'), hit('', 1, '| C5'), hit('', 1, '| Bb4'), hit('', 1, '| G4'),
    ], { key: 'Gm', meter: '4/4' }),
    steps: ['Speak the first call and answer on one syllable, then sing them in comfortable octaves.', 'Play the score with a distinct tone quality in each hand. Count the beat-four rests through the first exchange.', 'Create a new low one-bar call and a high reply. Repeat them once, changing where the call leaves space.'],
    check: 'Perform two exchanges, keep the low and high voices separate, and reproduce both the first exchange’s pause and the second exchange’s continuous pulse.',
    reading: { 'jazz-elements': 'Improvisation and musical conversation', terefenko: 'Chapter 21, Phrase Models' },
    scoreChecks: [
      question('Which two pitch classes frame both the first call and the first answer?', ['D at the start and G at the end', 'G at the start and D at the end', 'F at the start and B♭ at the end', 'C at the start and G at the end'], 'Bar 1 climbs D3–F3–G3. Bar 2 descends D5–B♭4–G4, retaining D and G as its endpoints.'),
      question('Why does the reply in bar 4 sound closer to its call?', ['Bar 3 fills beat 4 with C4 immediately before the reply', 'The answer enters early on beat 4 of bar 3', 'The high register has been moved into the left hand', 'The second call contains two additional bars'], 'The first call has a quarter rest before the answer. In the second exchange C4 leads directly to the answering downbeat D5.'),
    ],
  },
  {
    id: 'interval-rule-on-a-pedal', track: 'improvisation', title: 'Improvise from an interval rule over a pedal', minutes: 17,
    summary: 'Build a three-bar line by moving up a perfect fourth and down a semitone from each successive starting pitch.',
    explanation: [
      'Low D marks each downbeat. Above it, bar 1 starts D4, leaps up a perfect fourth to G4, and relaxes a semitone to F♯4. Start the next bar on that arrival. F♯4–B4–B♭4 follows the same two distances. The root stays familiar as the line takes you into new pitch classes.',
      'Bar 3 begins on B♭4, rises to E♭5 and settles on D5. Each cell gains four semitones from its start to its end, so three cells take the starting D up exactly an octave. Bar 4 exits the rule with D5–A4–D4. Sing the widely spaced fourths first, then add the semitone and the beat of silence.',
    ],
    example: example('Three fourths around D', 'Hear the repeated low D and follow the endpoint of each upper cell into the next bar.', 72, [
      hit('D pedal', 1, 'D3 | D4'), hit('', 0.5, '| G4'), hit('', 1.5, '| F#4'), hit('', 1, '|'),
      hit('', 1, 'D3 | F#4'), hit('', 0.5, '| B4'), hit('', 1.5, '| Bb4'), hit('', 1, '|'),
      hit('', 1, 'D3 | Bb4'), hit('', 0.5, '| Eb5'), hit('', 1.5, '| D5'), hit('', 1, '|'),
      hit('', 2, 'D3 | D5'), hit('', 1, '| A4'), hit('', 1, '| D4'),
    ], { key: 'D', meter: '4/4' }),
    steps: ['Sing one perfect fourth up and a semitone down from D, then play it to check the distances.', 'Link three cells, starting each on the previous arrival. Keep low D on every bar’s downbeat.', 'Start on G over a G pedal. Use the same three cells and invent a new one-bar return to the original register.'],
    check: 'Construct three cells from a new starting note, reach its octave, and maintain the low pedal and a measured breath after each cell.',
    reading: { santisi: 'Chapter 15, Intervallic Links, p. 63', jazzology: 'Chapter 12, Devices for Improvisation' },
    scoreChecks: [
      question('Which written cell begins on the previous arrival of F♯4?', ['F♯4–B4–B♭4', 'F♯4–A4–A♭4', 'F♯4–C5–B4', 'F♯4–B4–C5'], 'The first move is five semitones up to B4, then one down to B♭4. The new endpoint supplies bar 3’s starting note.'),
      question('Where does the three-cell process end relative to the opening D4?', ['On D5, exactly one octave higher', 'On A4, a perfect fifth higher', 'On D4 in the original octave', 'On E♭5, a minor ninth higher'], 'Each cell gains four semitones. Three cells gain twelve, landing on D5 before the closing bar returns to D4.'),
    ],
  },
);

// Four chord tones repeat three times against the four quarter-note pulses.
function tripletArpeggio(chord, bass, pitches) {
  return Array.from({ length: 12 }, (_, index) => {
    const upper = pitches[index % pitches.length];
    return hit(index === 0 ? chord : '', 1 / 3, (index === 0 ? bass : '') + ' | ' + upper);
  });
}

workshopLanguage.push(
  {
    id: 'reuse-a-minor-cadence-target', track: 'improvisation', title: 'Carry one target through a minor cadence', minutes: 16,
    summary: 'Return to the same upper C over F♯ half-diminished and B7♭9 before resolving it to the fifth of E minor.',
    explanation: [
      'Play the basses F♯, B and E and sing C5 over the first two. C is the diminished fifth of F♯ø7 and the flat ninth of B7. The first bar reaches it twice. The second bar returns to it three times, including the last beat, while D♯ and A identify the major third and minor seventh of the dominant.',
      'The C5 on the last beat of bar 2 moves down a semitone to B4 over E minor in bar 3. B is a stable fifth of the new tonic. In bar 4 the line rises to C♯5, the major sixth of E minor. Hear that new C♯ separately from the C natural that drove the earlier cadence.',
    ],
    example: example('One C through the cadence', 'Trace C5 from the half-diminished chord across the dominant and into its tonic resolution.', 78, [
      hit('F♯ø7', 1, 'F#2 C3 | A4'), hit('', 1, '| C5'), hit('', 1, '| E5'), hit('', 1, '| C5'),
      hit('B7♭9', 1, 'B2 A3 | C5'), hit('', 0.5, '| D#5'), hit('', 0.5, '| C5'), hit('', 1, '| A4'), hit('', 1, '| C5'),
      hit('Em', 2, 'E3 | B4'), hit('', 1, '| G4'), hit('', 1, '| E4'),
      hit('Em6', 0.5, 'E3 | F#4'), hit('', 0.5, '| G4'), hit('', 1, '| B4'), hit('', 1, '| C#5'), hit('', 1, '| B4'),
    ], { key: 'Em', meter: '4/4' }),
    steps: ['Hold C5 and play F♯ and B underneath in turn. Name its degree over each bass.', 'Play bars 1–3, landing on B4 without accenting every previous C. Sing the resolution across the barline.', 'Transpose the cadence to D minor. Locate the shared pitch on iiø and V7♭9, then resolve it to the tonic fifth.'],
    check: 'Play the shared target and its resolution in E minor and D minor, and distinguish the later tonic sixth from the earlier dominant flat ninth.',
    reading: { 'berklee-harmony': 'Chapter 4, Minor Key Harmony', santisi: 'Chapter 17, Tension Resolution as Counterpoint, p. 78' },
    scoreChecks: [
      question('What does C5 become when the bass changes from F♯ in bar 1 to B in bar 2?', ['The flat ninth of B7 after serving as the diminished fifth of F♯ø7', 'The major ninth of B7 after serving as a perfect fifth', 'The major seventh of B7 after serving as a minor third', 'The raised fifth of B7 after serving as a major sixth'], 'F♯ to C is a diminished fifth. Measured from B, C is a semitone above the root and functions here as ♭9.'),
      question('Which two notes form the resolution across bars 2 and 3?', ['C5 descends to B4, the fifth of Em', 'D♯5 rises to E5, the root of Em', 'A4 descends to G4, the third of Em', 'C♯5 rises to D5, the seventh of Em'], 'The last beat of B7♭9 brings back C natural. The first tonic note is B4 for two beats.'),
    ],
  },
  {
    id: 'four-notes-against-triplets', track: 'improvisation', title: 'Cycle a four-note arpeggio through triplets', minutes: 19,
    summary: 'Hear four chord tones rotate through the quarter-note pulse as three triplet eighths fit inside each beat.',
    explanation: [
      'Tap the quarter and speak three evenly spaced syllables per tap. Bar 1 repeats F–A–C–E three times in one bar. The first notes of its four beats are F, E, C and A because the four-note pitch cycle keeps moving across three-note rhythmic groups. Play with light fingers and bring out just those four beat notes.',
      'Bar 2 begins its four-note cycle on A. Bar 3 applies the idea to Gm7, and bar 4 uses G–B♭–C–E over C7. In the final F6 bar the continuous triplets give way to a sustained A, the tonic’s third. Keep the same quarter-note speed through that change so the listener can feel how the rapid line comes to rest.',
    ],
    example: example('Four notes, three subdivisions', 'Count a continuous quarter pulse and locate the leading note of each triplet group.', 70, [
      ...tripletArpeggio('Fmaj7', 'F2', ['F4', 'A4', 'C5', 'E5']),
      ...tripletArpeggio('Fmaj7', 'F2', ['A4', 'C5', 'E5', 'F5']),
      ...tripletArpeggio('Gm7', 'G2', ['G4', 'Bb4', 'D5', 'F5']),
      ...tripletArpeggio('C7', 'C3', ['G4', 'Bb4', 'C5', 'E5']),
      hit('F6', 4, 'F2 D3 | A4'),
    ], { key: 'F', meter: '4/4' }),
    steps: ['Clap four beats while speaking three subdivisions each. Speak the four pitches repeatedly across the same twelve syllables.', 'Play only the four quarter-beat notes of bar 1. Fill the two remaining subdivisions of each beat without changing those anchors.', 'Create a new four-note order for Gm7, predict the four beat notes, then verify them against a click.'],
    check: 'Play the four triplet bars at 70 bpm, identify the note on each quarter beat in bar 1 and sustain the tonic without changing tempo.',
    reading: { terefenko: 'Chapter 2, Jazz Rhythm, rhythmic practice', jazzology: 'Chapter 12, Devices for Improvisation' },
    scoreChecks: [
      question('Which melody pitches coincide with quarter beats 1, 2, 3 and 4 in the opening bar?', ['F4, E5, C5, A4', 'F4, A4, C5, E5', 'F4, F4, F4, F4', 'A4, C5, E5, F4'], 'A tap falls on every third triplet eighth. In a four-note cycle, attacks 1, 4, 7 and 10 give F, E, C and A.'),
      question('Which chord tone occupies beat 2 of the C7 triplet bar?', ['E5, the major third', 'G4, the fifth', 'B♭4, the minor seventh', 'C5, the root'], 'Beat 2 begins on attack 4. The C7 cell reads G–B♭–C–E, so the fourth attack is E5.'),
    ],
  },
  {
    id: 'double-a-line-after-hearing-it', track: 'improvisation', title: 'Double a line an octave higher by ear', minutes: 14,
    summary: 'Listen to a short lower-register figure, recall it across a silent bar and reproduce its inflections in octaves.',
    explanation: [
      'Bar 1 plays the entire idea with the left hand. Hear one quarter, two eighths and two more quarters. The pitches are A♭–C–E♭–D♭–B♭. Let all of bar 2 pass while singing it internally. For an ear-first trial, look away after starting playback and stop it before bar 3 to test your recall.',
      'Bar 3 repeats the lower melody exactly while the right hand doubles each note one octave above. In bar 4 the opening A♭–C–E♭ stays intact. The final two quarters now go B♭–A♭, closing on the tonic. Listen for any doubled notes that fail to begin and release together.',
    ],
    example: example('Echo the lower room', 'Listen to the first bar, count the silent bar and join the answer in octaves.', 76, [
      hit('A♭', 1, 'Ab3 |'), hit('', 0.5, 'C4 |'), hit('', 0.5, 'Eb4 |'), hit('', 1, 'Db4 |'), hit('', 1, 'Bb3 |'),
      hit('', 4, '|'),
      hit('Octave echo', 1, 'Ab3 | Ab4'), hit('', 0.5, 'C4 | C5'), hit('', 0.5, 'Eb4 | Eb5'), hit('', 1, 'Db4 | Db5'), hit('', 1, 'Bb3 | Bb4'),
      hit('New ending', 1, 'Ab3 | Ab4'), hit('', 0.5, 'C4 | C5'), hit('', 0.5, 'Eb4 | Eb5'), hit('', 1, 'Bb3 | Bb4'), hit('', 1, 'Ab3 | Ab4'),
    ], { key: 'Ab', meter: '4/4' }),
    steps: ['Listen to bar 1 once with the score covered. Tap its rhythm and sing its intervals during the silent bar.', 'Play your response an octave higher, then compare it with the upper part of bar 3.', 'Record a new five-note figure in your left hand and answer it in octaves after one empty measure. Change just its ending on a second response.'],
    check: 'Reproduce all five pitches and their rhythm after a full bar of silence, then double the figure in octaves and give it a new two-note ending.',
    reading: { terefenko: 'Appendix D, Guide to Making Transcriptions, p. 328', 'levine-theory': 'Chapter 24, Listen, p. 487' },
    scoreChecks: [
      question('Which octave pair reproduces the third attack of the original figure in bar 3?', ['E♭4 with E♭5', 'C4 with C5', 'D♭4 with D♭5', 'B♭3 with B♭4'], 'The original starts A♭3–C4–E♭4. The third echo attack doubles E♭4 with E♭5 on the and of beat 2.'),
      question('How does bar 4 change the last two quarters of the octave echo?', ['D♭–B♭ becomes B♭–A♭', 'D♭–B♭ becomes E♭–C', 'A♭–C becomes B♭–D♭', 'It repeats D♭–B♭ an octave higher'], 'The first three attacks remain. The new final two scale degrees, 2–1 in A♭, close the phrase on the tonic.'),
    ],
  },
  {
    id: 'pentatonic-over-altered-dominant', track: 'improvisation', title: 'Resolve a minor pentatonic over an altered dominant', minutes: 18,
    summary: 'Hear five B♭ minor pentatonic pitches against G7 and aim their final note at a clear C-major resolution.',
    explanation: [
      'The second bar sets B♭ minor pentatonic against a G7 shell that contains G, B and F. Hear the upper B♭ as the sound of a sharp ninth against the dominant’s B natural. D♭, E♭, F and A♭ give the flat fifth, flat thirteenth, minor seventh and flat ninth. Their spelling in the line keeps the B♭ minor collection easy to recognize.',
      'Bar 3 walks back through four members of the same collection to B♭4 on beat 4. At the C-major arrival in bar 4, B♭ rises to B natural and rests there as the tonic chord’s major seventh. Practice that last half step by itself. A line can travel through several altered tensions and still give the ear a clear destination.',
    ],
    example: example('Five upper notes over G', 'Read the altered line against the lower G7 shell and follow its final half-step resolution.', 78, [
      hit('Dm7', 1, 'D3 A3 | F4'), hit('', 1, '| A4'), hit('', 1, '| C5'), hit('', 1, '| A4'),
      hit('G7alt', 1, 'G2 B2 F3 | Bb4'), hit('', 0.5, '| Db5'), hit('', 0.5, '| Eb5'), hit('', 1, '| F5'), hit('', 1, '| Ab5'),
      hit('G7alt', 1, 'G2 B2 F3 | F5'), hit('', 1, '| Eb5'), hit('', 1, '| Db5'), hit('', 1, '| Bb4'),
      hit('Cmaj7', 2, 'C3 E3 G3 | B4'), hit('', 1, '| G4'), hit('', 1, '| E4'),
    ], { key: 'C', meter: '4/4' }),
    steps: ['Play B♭ minor pentatonic alone, then play the G–B–F shell and sing each pentatonic degree against it.', 'Loop the final two bars. Sing the last B♭ and the tonic B natural before playing them.', 'Move the ii–V–I to F. Find the minor pentatonic a minor third above the dominant root and resolve one of its tones by half step into Fmaj7.'],
    check: 'Play the altered pentatonic line in C and adapt it to F, naming the collection and the pitch and function of the resolving target.',
    reading: { 'levine-piano': 'Chapter 15, Pentatonic Scales, p. 125', santisi: 'Chapter 15, Dominant Chord Replacement, p. 64' },
    scoreChecks: [
      question('Which pitch in the lower G7 shell makes the upper B♭ sound like the tension of a sharp ninth?', ['B natural, the dominant’s major third', 'D♭, the dominant’s flat fifth', 'E♭, the dominant’s flat thirteenth', 'A♭, the dominant’s flat ninth'], 'The written left-hand B is already the third of G7. The upper B♭ supplies the sharp-ninth sound, enharmonically A♯.'),
      question('Which pitch crosses the last barline by half step and lands on C’s major seventh?', ['B♭4 rises to B4', 'D♭5 descends to C5', 'A♭5 descends to G5', 'F5 descends to E5'], 'Beat 4 of bar 3 is B♭4. The next downbeat gives B4 two beats over a C major triad.'),
    ],
  },
);
