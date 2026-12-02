import { example, hit } from './score-study.js';
import { chartQuestion, section } from './set-chart.js';

export const masterHarmonySources = [
  { id: 'mh-third-cycle', type: 'web', title: 'A Transformational Approach to Jazz Harmony', author: 'Michael McClimon · Indiana University', detail: 'Figures 3.10 and 3.11 on printed p. 82 set out the four-bar substitution and compare the harmonies of Tune Up and Countdown. The explanation follows on p. 83.', url: 'https://files.mcclimon.org/projects/dissertation.pdf#page=96' },
  { id: 'mh-borrowing', type: 'web', title: 'Borrowing from the diminished chord', author: 'Barry Harris · recorded workshops', detail: 'Hear Harris replace a sixth-chord voice with a note from its partner diminished chord and resolve the borrowed note.', url: 'https://barryharrismethod.com/method/10.4' },
  { id: 'mh-pivot', type: 'web', title: 'Chromatic Modulation', author: 'Bryn Hughes · Open Music Theory', detail: 'The enharmonic reinterpretation section compares the directions of resolution of a German augmented sixth and a dominant seventh.', url: 'https://viva.pressbooks.pub/openmusictheory/chapter/reinterpreting-augmented-sixth-chords/' },
  { id: 'mh-bird', type: 'web', title: 'Transformations in Tonal Jazz: ii–V Space', author: 'Michael McClimon · Music Theory Online', detail: 'Figure 14, Video 2 and paragraphs 2.7–2.10 locate descending ii–V progressions inside Charlie Parker’s twelve-bar blues form.', url: 'https://mtosmt.org/issues/mto.17.23.1/mto.17.23.1.mcclimon.html' },
  { id: 'mh-counterpoint', type: 'web', title: 'Invertible Counterpoint', author: 'Lee Rothfarb · University of California, Santa Barbara', detail: 'The octave-inversion chart and musical examples explain how two lines can exchange registers while preserving their contours.', url: 'https://rothfarb.faculty.music.ucsb.edu/courses/103/invertible-cpt.html' },
];

const thirdCycle = {
  id: 'master-cadence-in-thirds', track: 'harmony', title: 'Fit Coltrane changes inside a four-bar cadence', minutes: 24,
  summary: 'Play two settings of a cadence in F. Keep the same four downbeat melody notes while three major chords and their dominants pass underneath.',
  explanation: [
    'Sing D, C, E and A on the four downbeats of the opening phrase. The same notes occupy the same beats in bars 5–8. In the first setting, C5 in bar 2 is the root of C7. In bar 6 it becomes the major seventh of D♭. Listen for how much the setting changes around one familiar note.',
    'In the second setting, begin on the usual G minor. Put A♭7 on beat 3 to set up D♭ major, then E7 to set up A major, then C7 to bring the line back to F. Sing the three tonic roots D♭, A, F as a descending major-third cycle. On the keyboard, follow G♭3 down to F3 across bars 5–6. Across bars 6–7, let G♯3 sound in the same register as its role changes from the third of E7 to the major seventh of A.',
  ],
  example: example('Four downbeats, three centers', 'Play the plain cadence first. Sing its four downbeat melody notes through the busier second setting.', 84, [
    hit('Gm7', 1.5, 'G2 F3 | Bb4 D5'), hit('', 0.5, '| C5'), hit('', 1, 'D3 | Bb4'), hit('', 1, 'F3 A3 | D5'),
    hit('C13', 2, 'C3 Bb3 | E4 A4 C5'), hit('', 1, 'G2 E3 | A4 Bb4'), hit('', 1, 'C3 Bb3 | E4 G4'),
    hit('Fmaj9', 2, 'F2 A2 | G4 C5 E5'), hit('', 1, 'C3 E3 | A4'), hit('', 1, '| G4'),
    hit('F6/9', 3, 'F2 C3 | D4 G4 A4'), hit('', 1, '|'),
    hit('Gm7', 1.5, 'G2 F3 | Bb4 D5'), hit('', 0.5, '| C5'), hit('A♭7', 2, 'Ab2 Gb3 | C4 Eb4 C5'),
    hit('D♭maj7', 2, 'Db3 F3 | Ab4 C5'), hit('E7', 2, 'E3 G#3 | D4 G#4 B4'),
    hit('Amaj9', 2, 'A2 G#3 | B4 C#5 E5'), hit('C9', 1, 'C3 E3 | Bb4 D5'), hit('C7', 1, 'G2 Bb2 | E4 G4 C5'),
    hit('F6/9', 3, 'F2 C3 | D4 G4 A4'), hit('', 1, '|'),
  ], { key: 'F', staff: 'grand', sections: [section('Direct ii–V–I', 1, 4), section('Three tonic arrivals', 5, 8)] }),
  steps: [
    'Play the first note of the melody in each bar and the bass alone. Keep singing D–C–E–A during both settings.',
    'Loop bars 5–8 in half notes. Isolate each local dominant with its destination, then connect all three pairs without a pause.',
    'Move the second setting up a whole step into G. Start on Am7 and find the three major arrivals E♭, B and G before filling in their dominants.',
  ],
  check: 'Play both settings at 84 BPM and the second setting in G at 68. Keep each tonic arrival on its downbeat and sing its root one beat before it lands.',
  reading: { 'mh-third-cycle': 'Printed pp. 82–83, Figures 3.10 and 3.11 on fitting three tonic arrivals into four bars', 'levine-theory': 'Chapter 15, Coltrane Changes, especially pp. 359–360 on substitutions inside a ii–V–I' },
  scoreChecks: [
    chartQuestion('How does the repeated upper C change function between the A♭7 and the next downbeat?', ['C5 stays in place and becomes the major seventh of D♭', 'C5 rises a semitone and becomes the new root', 'E5 stays in place and becomes the fifth of A', 'C5 falls to B4 to supply the third of G'], 'C5 is the third of the A♭ dominant on beat 3 of bar 5. The D♭ bass in bar 6 places the same C5 a major seventh above the new root.', 5, 6),
    chartQuestion('Which left-hand line connects the first substituted dominant to its tonic?', ['G♭3 descends to F3, seventh to third', 'G♭3 rises to G3, third to fifth', 'C3 ascends to D♭3, seventh to root', 'F3 descends to E3, ninth to major seventh'], 'A♭7 puts its seventh G♭3 above the bass in bar 5. D♭ major takes F3 in that register on the next downbeat.', 5, 6),
    chartQuestion('Which note can stay under the fingers between E7 and Amaj9, and what does it become?', ['G♯3 stays and becomes the major seventh of A', 'D4 stays and becomes the major third of A', 'B4 stays and becomes the root of A', 'E3 stays and becomes the sixth of A'], 'Both left-hand grips contain G♯3. E7 needs it as a third. Over A it supplies the major seventh.', 6, 7),
    chartQuestion('Where does the added harmonic motion finally rejoin the home key?', ['C7 resolves to F6/9 for three beats and the phrase releases', 'E7 resolves straight to Fmaj7 on beat 3 of bar 7', 'C7 resolves to D♭maj7 for the entire last bar', 'Amaj9 resolves to Dm7 and the final rest moves to beat 2'], 'Beat 3 of bar 7 starts the home dominant. Bar 8 lands on the same F chord and counted last rest as the first setting.', 7, 8),
  ],
  comparisons: [
    { id: 'chromatic-bass-approach', firstBar: 5, lastBar: 6, prompt: 'How does the bass reach the D♭ downbeat in the second take?', changes: [{ at: 2, hands: 'C3 Bb3 | E4 G4 C5' }], choices: ['It rises a semitone from C, replacing the leap from A♭', 'It falls a semitone from D, replacing a rising fifth', 'It holds D♭ underneath the preceding chord', 'It climbs to A♭ while the right hand stays on D♭ major'], explanation: 'The second take substitutes a C7 voicing for the A♭7. Its bass C moves straight up to D♭. The destination chord and top C stay in place.' },
    { id: 'late-home-dominant', firstBar: 7, lastBar: 8, prompt: 'How does the second take time the return to the home dominant?', changes: [{ at: 0, hands: 'A2 G#3 | B4 C#5 E5', beats: 3 }, { at: 1, hands: 'C3 E3 | Bb4 D5', beats: 0.5 }, { at: 2, hands: 'G2 Bb2 | E4 G4 C5', beats: 0.5 }], choices: ['A major takes an extra beat, squeezing the two dominant attacks into beat 4', 'C7 arrives one beat earlier and holds all the way to F', 'The last F chord enters an eighth before its downbeat', 'The pianist leaves out the second dominant attack'], explanation: 'The opening A chord expands from two beats to three. The two C-dominant voicings then take one eighth each, and F still lands on the next downbeat.' },
  ],
};

const borrowedVoice = {
  id: 'master-minor-sixth-borrowing', track: 'voicings', title: 'Borrow a diminished voice inside minor-sixth harmony', minutes: 22,
  summary: 'Keep an F-minor ballad moving by replacing one voice, then two, with tones from its companion diminished seventh.',
  explanation: [
    'F minor six supplies F, A♭, C and D. The diminished chord a semitone below its root supplies E, G, B♭ and D♭. In bar 1, D♭ replaces D in the middle of a piano grip while the bass, A♭ and top F stay in place. Play the three grips with the same touch and listen for the small dip and recovery inside them.',
    'The first half of bar 5 puts two borrowed notes into the voicing. The bass E rises to F while the soprano D♭ descends to C. A♭3 stays in the middle as those outside voices move in opposite directions. On beat 3 of bar 7, all four notes of E diminished sound together. Three of them move by semitone into the final Fm6.',
  ],
  example: example('A neighbor on each side', 'Trace the moving inner note first, then follow bass and soprano into the downbeat of the last bar.', 68, [
    hit('Fm6', 2, 'F2 Ab2 | D4 F4'), hit('', 1, 'F2 Ab2 | Db4 F4'), hit('', 1, 'F2 Ab2 | D4 F4'),
    hit('Fm6', 1.5, 'F2 C3 | Ab3 D4'), hit('', 0.5, '| C4'), hit('', 2, 'Ab2 C3 | G3 D4'),
    hit('Fm6', 2, 'C3 F3 | Ab3 D4'), hit('', 1, 'C3 F3 | Bb3 D4'), hit('', 1, 'C3 F3 | Ab3 D4'),
    hit('Fm6', 2, 'F2 C3 | D4 Ab4'), hit('', 1, '| G4'), hit('', 1, '| F4'),
    hit('Fm · borrowed voices', 2, 'E2 | Ab3 Db4'), hit('Fm', 2, 'F2 | Ab3 C4'),
    hit('Fm6', 1, 'Ab2 D3 | F4'), hit('', 1, '| G4'), hit('', 2, 'F2 C3 | D4 Ab4'),
    hit('Fm6', 2, 'F3 Ab3 | C4 D4'), hit('E°7', 2, 'E3 G3 | Bb3 Db4'),
    hit('Fm6', 3, 'F3 Ab3 | C4 D4'), hit('', 1, '|'),
  ], { key: 'Fm', staff: 'grand', sections: [section('One borrowed voice', 1, 4), section('Contrary motion', 5, 8)] }),
  steps: [
    'Play Fm6 and E diminished seventh in adjacent inversions. Sing D–D♭–D, then put that line between two quieter notes in bar 1.',
    'Play the outer voices of bar 5 alone. Add the repeated inner A♭. Repeat with the screen covered and sing the bass while playing the soprano.',
    'Move the opening device to Cm6 and its partner B diminished seventh. Use A♭ as a neighbor to A, then invent a version with one borrowed note in each hand.',
  ],
  check: 'At 68 BPM, make the two resolutions in bar 5 audible without speeding up. Demonstrate a single-voice borrowing in both F minor and C minor.',
  reading: { 'mh-borrowing': 'Step by step and the Hague workshop at 16:45', 'wv-harris-six': 'Harris introduces the minor collection near 4:42' },
  scoreChecks: [
    chartQuestion('Which voice moves when the first grip briefly loses its major sixth?', ['The inner D4 dips to D♭4 and returns beneath F4', 'The bass F2 rises to G2 and returns under D4', 'The top F4 drops to E4 and stays there', 'A♭2 rises to A2 and becomes a major third'], 'The bass, its A♭ and the soprano F occupy the same keys on all three attacks. D♭ is borrowed from E diminished seventh.', 1),
    chartQuestion('What makes beat 3 of bar 3 sound like a small disturbance within F minor?', ['B♭3 replaces A♭3 for one beat above an unchanged C–F support', 'The lowest C falls to B while the top D disappears', 'D4 moves to D♭4 for the rest of the measure', 'B♭ becomes a new sustained bass'], 'The low C3 and F3 stay put and the soprano remains D4. A♭3 rises to B♭3 and comes back on beat 4.', 3),
    chartQuestion('How do the two borrowed outer voices release in bar 5?', ['E2 goes up to F2 while D♭4 goes down to C4', 'E2 falls to E♭2 while D♭4 rises to D4', 'The bass and top both rise by semitone', 'The bass stays on E while A♭3 moves to A3'], 'Each outer note is a semitone from its destination. The inner A♭3 stays still while the two hands move toward it.', 5),
    chartQuestion('Which penultimate grip brings in all four notes of the companion diminished chord?', ['E3–G3 below B♭3–D♭4', 'F3–A♭3 below C4–D4', 'F2–C3 below D4–A♭4', 'C3–F3 below A♭3–D4'], 'E, G, B♭ and D♭ form E diminished seventh. The earlier borrowed colors chose individual notes from this collection.', 7, 8),
  ],
  comparisons: [
    { id: 'inner-neighbor-up', firstBar: 1, lastBar: 1, prompt: 'Which direction does the middle neighbor take in the second version of the opening grip?', changes: [{ at: 1, hands: 'F2 Ab2 | E4 F4' }], choices: ['It rises from D to E and returns to D', 'It drops from D to D♭ and then down to C', 'It stays on D while the bass walks down', 'It rises from F to G at the top of the grip'], explanation: 'The second take puts E4 between the two D4s. Listen just below the repeated F4 for the upward whole-step neighbor.' },
    { id: 'stationary-bass', firstBar: 5, lastBar: 5, prompt: 'Which part of the contrary-motion resolution drops out in the second take?', changes: [{ at: 0, hands: 'F2 | Ab3 Db4' }], choices: ['The bass begins on F and stays there as the top voice falls', 'The soprano stays on D♭ over a rising bass', 'The middle A♭ starts a semitone higher', 'The second chord loses its bass and arrives early'], explanation: 'The opening bass has changed from E2 to F2. The soprano still moves D♭4–C4 and A♭3 stays in both grips.' },
  ],
};

const enharmonicPivot = {
  id: 'master-augmented-sixth-pivot', track: 'harmony', title: 'Turn an augmented sixth into a modulation', minutes: 24,
  summary: 'Give one grip two resolutions. The first returns to C minor through G, and the second opens a new phrase a semitone higher in D♭ major.',
  explanation: [
    'Place A♭ in the bass and F♯ in the soprano of bar 2. Counting the letter names from A up to F gives a sixth, enlarged by the F♯. Reduce the next downbeat to its outer notes and play A♭2 down to G2 while F♯4 climbs to G4. The C and E♭ over the new G bass make a cadential six-four. They give way to B and D as the G dominant takes over.',
    'Bar 6 uses the same four piano keys as bar 2. The upper G♭ now spells the seventh of A♭7. Sing it down to F over D♭ in bar 7. This time the bass leaps to the new tonic. E♭m7 and A♭7 answer in quick succession before D♭ major returns for a full closing phrase. Play the cadences with your eyes closed and identify each one from the direction of the two outside voices.',
  ],
  example: example('The same grip at a fork', 'Compare the long chords in bars 2 and 6. Listen from their outer notes into their very different downbeats.', 72, [
    hit('Cm', 2, 'C3 G3 | Eb4 G4'), hit('', 1, 'G2 Eb3 | C4 Eb4'), hit('', 1, '| F4'),
    hit('Ger+6', 4, 'Ab2 C3 | Eb4 F#4'),
    hit('Cm/G', 2, 'G2 C3 | Eb4 G4'), hit('G7', 2, 'G2 B2 | D4 F4'),
    hit('Cm', 3, 'C3 G3 | Eb4 G4'), hit('', 1, '|'),
    hit('Cm', 1.5, 'C3 G3 | Eb4 G4'), hit('', 0.5, '| Bb4'), hit('', 1, 'G2 Eb3 | G4'), hit('', 1, '| F4'),
    hit('A♭7', 4, 'Ab2 C3 | Eb4 Gb4'),
    hit('D♭', 2, 'Db3 Ab3 | Db4 F4'), hit('E♭m7', 1, 'Eb3 Gb3 | Bb3 Db4'), hit('A♭7', 1, 'Ab2 Gb3 | C4 Eb4'),
    hit('D♭maj7', 2, 'Db3 F3 | Ab3 C4 Db4'), hit('', 1, 'Ab2 F3 | C4 F4'), hit('D♭', 1, 'Db3 Ab3 | F4'),
  ], { key: 'Cm', staff: 'grand', sections: [section('Outward to G', 1, 4), section('Down to the third of D♭', 5, 8)] }),
  steps: [
    'Loop bars 2–3 and play only the outer notes. Sing the upper semitone as your left hand plays the lower semitone in the opposite direction.',
    'Play the grip from bar 6 with your eyes closed. Alternate the two destinations. Say either “G bass, G melody” or “D♭ bass, F melody” before sounding them.',
    'Take the opening to D minor. Spell the analogous B♭–D–F–G♯ grip, resolve outward to A, then respell its top as A♭ and resolve the same keys to E♭ major.',
  ],
  check: 'Play both four-bar routes from memory in C minor, then demonstrate the two outer-voice resolutions in D minor without changing the pivot grip.',
  reading: { 'mh-pivot': 'Enharmonic Reinterpretation, Examples 10 and 12', 'levine-theory': 'Chapter 14, Advanced Reharmonization, p. 303' },
  scoreChecks: [
    chartQuestion('Which pair of motions gives the bar-2 grip its augmented-sixth function?', ['A♭2 falls to G2 as F♯4 rises to G4', 'A♭2 leaps to D♭3 as G♭4 falls to F4', 'A♭2 stays while F♯4 falls to F4', 'Both outside notes rise to A'], 'The two outside voices approach different octaves of the dominant, G, from opposite sides by semitone.', 2, 3),
    chartQuestion('Why does the first chord of bar 3 prolong the arrival on G?', ['The G bass stays while C and E♭ move to B and D', 'The bass moves immediately from G to C on beat 3', 'G becomes the third of E♭ major on beat 3', 'A♭ remains in the bass while the right hand moves to G'], 'G2 supports both grips. The upper fourth C and sixth E♭ above the bass give way to the third B and fifth D of G7.', 3),
    chartQuestion('Which clue on the page describes the second route before the pianist reaches its destination?', ['G♭ is spelled as a seventh over A♭ and resolves down to F', 'F♯ is spelled as a leading tone to G and rises to G', 'C is spelled B♯ and resolves down to B', 'The bass is respelled G♯ and resolves up to A'], 'The spelling of that black key changes from F♯ in bar 2 to G♭ in bar 6. Its next note confirms its new function.', 6, 7),
    chartQuestion('What confirms D♭ as a new tonal center after its first appearance?', ['E♭m7 and A♭7 lead into another D♭ downbeat', 'A repeated Cm/G leads straight back to G7', 'E♭ major and A major alternate above a D♭ pedal', 'F minor ends the phrase as a local tonic'], 'Beats 3 and 4 of bar 7 supply ii and V of D♭. Their one-beat durations make the next downbeat sound settled.', 7, 8),
  ],
  comparisons: [
    { id: 'other-side-of-pivot', firstBar: 2, lastBar: 3, prompt: 'Listen to the downbeat after the long chord. Which resolution does the second take choose there?', changes: [{ at: 1, hands: 'Db3 Ab3 | Db4 F4' }], choices: ['The bass jumps to D♭ and the soprano drops a semitone to F', 'The bass drops to G and the soprano climbs a semitone to G', 'Both voices stay on the same pitches through the next attack', 'The bass returns to C and the soprano leaps to C5'], explanation: 'The long chord is identical in both takes. The second take sends its upper black key down to F, the major third of the new D♭ bass.' },
    { id: 'hold-the-new-tonic', firstBar: 7, lastBar: 8, prompt: 'How does the second take approach the final D♭ downbeat?', changes: [{ at: 1, hands: 'Db3 Ab3 | C4 F4' }, { at: 2, hands: 'Db3 Ab3 | Eb4 F4' }], choices: ['It keeps D♭ in the bass through the two short chords', 'It adds a rising chromatic bass between E♭ and A♭', 'It changes the final major chord to minor', 'It delays both short chords by one beat'], explanation: 'The two quarter-note pulses remain, but both now repeat the tonic bass. The E♭–A♭ bass motion of ii–V has disappeared.' },
  ],
};

const alteredTriads = {
  id: 'master-altered-ninth-pair', track: 'voicings', title: 'Change the altered ninth inside an upper triad', minutes: 23,
  summary: 'Play two altered dominant voicings with a common soprano and a common middle voice. Change the lowest right-hand note to shift the color of the cadence.',
  explanation: [
    'The left hand gives bar 2 its C bass and major third, E. Above it, D♭–G♭–B♭ makes a G♭ major triad in second inversion. Move only D♭ up to E♭ and you have E♭ minor. The two altered ninths of C are right next to the same G♭ and B♭. E♭ is the piano pitch of a sharp ninth, written as the root of the upper minor triad here.',
    'Hear all three voices resolve when F major arrives. E♭ moves to E, G♭ to G, and B♭ to A. Bars 5–8 transfer that design to an F dominant. Read C♭5 in both grips of bar 6. Its spelling makes the upper triads legible as C♭ major and A♭ minor. The soprano E♭ resolves down to D, the third of B♭ major.',
  ],
  example: example('Two ninths under one melody', 'Keep the top two notes of each dominant level in volume and bring out the small change below them.', 72, [
    hit('Gm9', 2, 'G2 F3 | A3 Bb3 D4'), hit('', 1, 'D3 F3 | A4'), hit('', 1, '| Bb4'),
    hit('C7(♭9,♭5)', 2, 'C3 E3 | Db4 Gb4 Bb4'), hit('C7(♯9,♭5)', 2, 'C3 E3 | Eb4 Gb4 Bb4'),
    hit('Fmaj9', 2, 'F2 C3 | E4 G4 A4'), hit('', 1, 'A2 E3 | G4'), hit('', 1, '| F4'),
    hit('F6/9', 3, 'F2 C3 | D4 G4 A4'), hit('', 1, '|'),
    hit('Cm9', 2, 'C3 Bb3 | D4 Eb4 G4'), hit('', 1, 'G2 Eb3 | Bb4'), hit('', 1, '| D5'),
    hit('F7(♭9,♭5)', 2, 'F2 A2 | Gb4 Cb5 Eb5'), hit('F7(♯9,♭5)', 2, 'F2 A2 | Ab4 Cb5 Eb5'),
    hit('B♭maj9', 2, 'Bb2 F3 | A4 C5 D5'), hit('', 1, 'D3 A3 | C5'), hit('', 1, '| Bb4'),
    hit('B♭6/9', 3, 'Bb2 F3 | G3 C4 D4'), hit('', 1, '|'),
  ], { key: 'F', staff: 'grand', sections: [section('C dominant into F', 1, 4), section('F dominant into B♭', 5, 8)] }),
  steps: [
    'Play the two upper triads of bar 2 alone. Keep B♭ under the same finger and sing the rising D♭–E♭. Add C and E quietly below.',
    'Sing each of the three right-hand semitone resolutions at bars 2–3 in turn. Bring each to the foreground once while playing the entire cadence.',
    'Rebuild the dominant in bar 6 by ear. Then create the two altered colors over G7 using D♭ major and B♭ minor triads before resolving to C.',
  ],
  check: 'Demonstrate the two altered colors over C, F and G. Hold the two upper common tones in one register and sing the changed ninth in each key.',
  reading: { 'levine-piano': 'Chapter 14, Upper Structures, pp. 109–124', 'wv-voicing': 'Basic chord sound and tensions in piano voicings' },
  scoreChecks: [
    chartQuestion('Which right-hand change converts the upper G♭ major triad into E♭ minor?', ['D♭4 rises to E♭4 under the same G♭4 and B♭4', 'G♭4 rises to G4 above a repeated D♭4', 'B♭4 drops to A4 while D♭4 rises', 'Every note in the grip rises a whole step'], 'D♭ is the fifth of G♭ major. Replacing it with E♭ supplies the root of E♭ minor while both common tones stay.', 2),
    chartQuestion('What do the three right-hand voices do at the first tonic downbeat?', ['The two lower voices rise by semitone and the top voice falls by semitone', 'All three rise by semitone', 'The middle voice stays on G♭ and both outside voices fall', 'The top and middle voices stay while the bottom travels a fifth'], 'The three lines are E♭4–E4, G♭4–G4 and B♭4–A4. The new F bass makes them the major seventh, ninth and third of the tonic.', 2, 3),
    chartQuestion('Why does the second dominant phrase use C♭5 in both right-hand grips?', ['It is the root of the first upper triad and the third of the second', 'It is the major third of both upper triads', 'It is the flat ninth of both F dominants', 'It is a passing note between C5 and D♭5'], 'The upper triads are C♭ major and A♭ minor. C♭ belongs to both and is the flattened fifth above the underlying F.', 6),
    chartQuestion('Which melody note makes the second dominant’s release into B♭ especially clear?', ['E♭5, the seventh of F7, falls to D5, the third of B♭', 'C♭5, the third of F7, rises to D5', 'G♭4, the root of F7, rises to A4', 'A♭4 repeats as the third of B♭'], 'The seventh of the F dominant is the soprano. Its half-step descent lands directly on the major third of the new tonic.', 6, 7),
  ],
  comparisons: [
    { id: 'fixed-flat-nine', firstBar: 2, lastBar: 2, prompt: 'What changes in the lower part of the right-hand triad on the second attack of take B?', changes: [{ at: 1, hands: 'C3 E3 | Db4 Gb4 Bb4' }], choices: ['The flat ninth stays in place for both attacks', 'The flat ninth rises a semitone to a natural ninth', 'The two upper pitches trade places', 'The soprano resolves early to the third of F'], explanation: 'Take A moves D♭4 to E♭4. Take B repeats D♭4, so the two right-hand attacks have identical pitches.' },
    { id: 'minor-first-arrival', firstBar: 6, lastBar: 7, prompt: 'What quality does take B give the first B♭ chord after the two dominant voicings?', changes: [{ at: 2, hands: 'Bb2 F3 | Ab4 C5 Db5' }], choices: ['Minor ninth, with a lowered third and seventh', 'Dominant ninth, with only the seventh lowered', 'Major six, with the ninth removed', 'Suspended fourth, with the third replaced by E♭'], explanation: 'Take B lowers A4 to A♭4 and D5 to D♭5. C5 stays as the ninth, and the left hand still sounds B♭ and F.' },
  ],
};

const descendingBlues = {
  id: 'master-bebop-blues-descent', track: 'harmony', title: 'Comp through the descending ii–Vs of a bebop blues', minutes: 28,
  summary: 'Play a twelve-bar chorus in F with a major tonic, a chain of approaches to IV and chromatic ii–Vs on the way home.',
  explanation: [
    'Mark three downbeats before playing any inner parts. The chorus opens on F major, reaches B♭7 in bar 5 and finds G minor in bar 9. The first route between them moves through E half-diminished and A7 into D minor. Dm7 is both a destination and the beginning of the next ii–V. Cm7 serves the same purpose a bar later. F7 finally delivers the subdominant on schedule.',
    'Bars 6–8 move a complete two-chord voicing down by semitones. Play B♭, A, A♭ and G on the downbeats of bars 6–9. Then play E♭, D and D♭ on beat 3 of bars 6–8. The two lines descend together while each individual minor-to-dominant pair still moves by fourth. At bar 9 the pace opens up to a full bar each on G minor and C dominant.',
  ],
  example: example('Down the side streets', 'Keep the four-bar phrases audible as the chromatic pairs turn over every two beats.', 104, [
    hit('Fmaj9', 1.5, 'F2 A2 | E4 G4 A4'), hit('', 0.5, '| C5'), hit('', 1, 'C3 E3 | A4'), hit('', 1, '| G4'),
    hit('Em7♭5', 2, 'E2 Bb2 | D4 G4'), hit('A7♭9', 2, 'A2 G3 | Bb3 C#4 E4'),
    hit('Dm9', 1.5, 'D3 F3 | A3 C4 E4'), hit('', 0.5, '| F4'), hit('G9', 2, 'G2 F3 | B3 D4 A4'),
    hit('Cm9', 2, 'C3 Bb3 | D4 Eb4 G4'), hit('F13', 2, 'F2 Eb3 | A3 D4 G4'),
    hit('B♭7', 2, 'Bb2 Ab3 | D4 F4 Bb4'), hit('', 1, 'D3 Ab3 | F4'), hit('', 1, '| Ab4'),
    hit('B♭m9', 2, 'Bb2 Ab3 | C4 Db4 F4'), hit('E♭13', 2, 'Eb3 G3 | Db4 F4 C5'),
    hit('Am9', 2, 'A2 G3 | B3 C4 E4'), hit('D13', 2, 'D3 F#3 | C4 E4 B4'),
    hit('A♭m9', 2, 'Ab2 Gb3 | Bb3 Cb4 Eb4'), hit('D♭13', 2, 'Db3 F3 | Cb4 Eb4 Bb4'),
    hit('Gm9', 2, 'G2 F3 | A3 Bb3 D4'), hit('', 0.5, '| F4'), hit('', 0.5, '| G4'), hit('', 1, 'D3 Bb3 | A4'),
    hit('C13', 1.5, 'C3 Bb3 | E4 A4'), hit('', 0.5, '| G4'), hit('', 2, 'G2 E3 | Bb3 D4'),
    hit('F6/9', 2, 'F2 C3 | A3 D4 G4'), hit('D7♭9', 2, 'D3 C4 | Eb4 F#4 A4'),
    hit('Gm9', 2, 'G2 F3 | Bb3 D4 A4'), hit('C13', 1.5, 'C3 Bb3 | E4 A4'), hit('', 0.5, '|'),
  ], { key: 'F', staff: 'grand', sections: [section('Approach IV', 1, 4), section('Chromatic pairs', 5, 8), section('Home cadence and turnaround', 9, 12)] }),
  steps: [
    'Play only the roots on the first beats of bars 1, 5 and 9. Count the remaining fifteen beats of each four-bar phrase aloud before the next landmark.',
    'Loop bars 6–9. Play the downbeat minor chords first, the beat-3 dominants second, then combine them. Sing the chord roots while your hands keep time.',
    'Comp two continuous choruses. During the second, shorten the attacks in bars 6–8 without moving them off beats 1 and 3. Keep the final eighth rest before the next chorus.',
  ],
  check: 'At 104 BPM, complete two choruses, bring B♭7 and Gm9 in on bars 5 and 9, and continue from bar 6 after someone calls the bar number.',
  reading: { 'mh-bird': 'Figure 14, Video 2 and paragraphs 2.7–2.10 in the analysis of Blues for Alice', 'levine-theory': 'Chapter 10, The Blues, pp. 219 onward' },
  scoreChecks: [
    chartQuestion('What job does D minor take on immediately after the A7♭9 resolution?', ['It becomes the ii of a new pair with G9', 'It becomes the IV chord of A minor', 'It stays as the tonic for another three bars', 'It becomes a dominant through the addition of F♯'], 'A7 targets D. The reached Dm9 immediately leads to G9, passing the motion to the next pair.', 2, 3),
    chartQuestion('Which pitch marks the arrival of the blues IV chord as a dominant seventh?', ['A♭ in the B♭7 grip', 'A natural in a B♭maj7 grip', 'D♭ in a B♭m7 grip', 'B natural in a G7 grip'], 'The downbeat of bar 5 gives B♭ a major third D and a minor seventh A♭. That is the blues subdominant landmark.', 4, 5),
    chartQuestion('If you play only the beat-3 roots in bars 6–8, what line connects the three dominant chords?', ['E♭3–D3–D♭3', 'B♭2–A2–A♭2', 'E3–D3–C3', 'A♭2–G2–F2'], 'Each second grip is a dominant thirteenth. The first roots in those bars also descend chromatically, but start on B♭.', 6, 8),
    chartQuestion('What change of harmonic pace gives the soloist more room in bars 9 and 10?', ['G minor and C dominant each last a full bar', 'Each minor-to-dominant pair contracts to one beat', 'The pianist stays on B♭7 for both bars', 'The tonic lands in bar 9 and lasts through bar 10'], 'The fills in bar 9 decorate G minor. The bass and upper line of bar 10 remain inside C dominant until F arrives on the next downbeat.', 9, 10),
  ],
  comparisons: [
    { id: 'repeat-the-pair', firstBar: 6, lastBar: 7, prompt: 'What happens to the second ii–V in take B?', changes: [{ at: 2, hands: 'Bb2 Ab3 | C4 Db4 F4' }, { at: 3, hands: 'Eb3 G3 | Db4 F4 C5' }], choices: ['It repeats the first pair at the same pitch', 'It descends a whole tone from the first pair', 'It rises a semitone from the first pair', 'It keeps the bass roots and raises only the upper hand'], explanation: 'Both chords of the second bar repeat B♭m9–E♭13. The semitone descent to Am9–D13 heard in take A disappears.' },
    { id: 'pickup-into-next-chorus', firstBar: 11, lastBar: 12, prompt: 'Which cue does take B give just before the next chorus would start?', changes: [{ at: 4, hands: '| E4' }], choices: ['A single right-hand eighth-note pickup replaces the final rest', 'The whole C13 chord is repeated on beat 4', 'The bass walks up on both halves of beat 4', 'The last G minor chord begins an eighth early'], explanation: 'The last half beat carries a single E4, the third of C7 and a half step below the returning tonic F. All earlier chord attacks keep their places.' },
  ],
};

const invertibleLines = {
  id: 'master-invertible-turnaround', track: 'voicings', title: 'Exchange two countermelodies over a turnaround', minutes: 25,
  summary: 'Write two lines that work in either order over a B♭ turnaround. Hear the inside voice become the tune when it moves up an octave.',
  explanation: [
    'The first four bars give the pianist two right-hand lines over a separate bass part. Sing F–G–B♭–A, the top line of bar 1. Then sing D–E♭–D–C underneath it. At bar 5 the second line comes up an octave. The F–G–B♭–A line keeps its original register and is now the inner voice. A minor third between D and F opens into a major sixth between F and D.',
    'Track the approach to C minor in bars 2–3. The upper A♭ falls to G, and F underneath falls to E♭. The same two lines appear across bars 6–7. The moving F–E♭ is now the top part an octave higher, yet the listener still hears a flat ninth resolving over G7. Notice how the unchanged left-hand part keeps the I–VI7–ii–V turnaround legible in both versions.',
  ],
  example: example('Change seats on the turnaround', 'Give one line a little more weight, then follow it into its new position four bars later.', 80, [
    hit('B♭maj7', 1.5, 'Bb2 F3 | D4 F4'), hit('', 0.5, '| Eb4 G4'), hit('', 1, 'D3 A3 | D4 Bb4'), hit('', 1, 'F3 | C4 A4'),
    hit('G7', 2, 'G2 F3 | B3 G4'), hit('', 1, 'D3 F3 | D4 F4'), hit('G7♭9', 1, 'G2 B2 | F4 Ab4'),
    hit('Cm7', 2, 'C3 Bb3 | Eb4 G4'), hit('', 1, 'G2 Eb3 | D4 Bb4'), hit('', 1, 'C3 Bb3 | F4 A4'),
    hit('F7', 1.5, 'F2 Eb3 | A3 F4'), hit('', 0.5, '| C4 Eb4'), hit('', 1, 'F2 A2 | Eb4 G4'), hit('', 1, 'F2 Eb3 | A3 F4'),
    hit('B♭maj7', 1.5, 'Bb2 F3 | F4 D5'), hit('', 0.5, '| G4 Eb5'), hit('', 1, 'D3 A3 | Bb4 D5'), hit('', 1, 'F3 | A4 C5'),
    hit('G7', 2, 'G2 F3 | G4 B4'), hit('', 1, 'D3 F3 | F4 D5'), hit('G7♭9', 1, 'G2 B2 | Ab4 F5'),
    hit('Cm7', 2, 'C3 Bb3 | G4 Eb5'), hit('', 1, 'G2 Eb3 | Bb4 D5'), hit('', 1, 'C3 Bb3 | A4 F5'),
    hit('F7', 1.5, 'F2 Eb3 | F4 A4'), hit('', 0.5, '| Eb4 C5'), hit('', 1, 'F2 A2 | G4 Eb5'), hit('', 1, 'F2 Eb3 | F4 A4'),
  ], { key: 'Bb', staff: 'grand', sections: [section('Tune above the counterline', 1, 4), section('Counterline above the tune', 5, 8)] }),
  steps: [
    'Play the bass and the lower right-hand notes of bars 1–4 while singing the upper line. Change roles and sing the lower line from memory.',
    'Loop bars 2–3, then 6–7. Bring out the A♭–G resolution in each register placement. Keep the F–E♭ line audible underneath or above it.',
    'Write a two-beat reply over B♭ using two moving lines. Raise only the lower line an octave, check the harmony in both positions, and put the stronger tune on top for the ending.',
  ],
  check: 'Perform both four-bar phrases twice at 80 BPM. Sing either strand continuously as it passes from soprano to inner voice or from inner voice to soprano.',
  reading: { 'mh-counterpoint': 'Inversion at the octave and the interval table', 'wv-voicing': 'Voice leading between consecutive chord voicings' },
  scoreChecks: [
    chartQuestion('Which interval between the right-hand parts begins bar 5 after they exchange places?', ['A major sixth from F4 to D5', 'A minor third from D4 to F4', 'A perfect fifth from F4 to C5', 'A minor sixth from F4 to D♭5'], 'The opening of the original phrase puts F4 above D4. Only the lower strand is raised by an octave, placing D5 above F4.', 5),
    chartQuestion('Where can a pianist find the opening F–G–B♭–A tune in the return?', ['In the lower voice of the right hand, at the original pitches', 'In the bass, two octaves below its first appearance', 'In the soprano, an octave above its first appearance', 'In the upper hand with all its intervals reversed'], 'The line above it is now D5–E♭5–D5–C5. F4–G4–B♭4–A4 continues underneath without transposition.', 5),
    chartQuestion('Which upper melody enters C minor in bar 7, and where did it come from?', ['F5–E♭5, the former inner line raised one octave', 'A♭5–G5, the former soprano raised one octave', 'B4–C5, a new chromatic bass imitation', 'F4–G4, the original outer voice without transposition'], 'At the same point in the first phrase F4 moves to E♭4 below A♭4–G4. The octave swap brings F–E♭ to the top.', 6, 7),
    chartQuestion('Why can the band keep the same turnaround during the octave exchange?', ['The bass part and harmonic timing recur with the same pitch classes above them', 'Every bass moves up a third to follow the new soprano', 'The return replaces the dominant with its tritone substitute', 'The new melody doubles the bassist throughout'], 'The two right-hand parts change vertical order. The bass and the pitch classes at each attack are the same as in the first four bars.', 5, 8),
  ],
  comparisons: [
    { id: 'return-the-original-soprano', firstBar: 5, lastBar: 5, prompt: 'Which line does take B leave on top of the first B♭ bar?', changes: [{ at: 0, hands: 'Bb2 F3 | D4 F4' }, { at: 1, hands: '| Eb4 G4' }, { at: 2, hands: 'D3 A3 | D4 Bb4' }, { at: 3, hands: 'F3 | C4 A4' }], choices: ['F–G–B♭–A, with the D–E♭–D–C answer dropped below it', 'D–E♭–D–C, doubled another octave above', 'B♭–A–G–F, over the same moving bass', 'A repeated F above four different inside notes'], explanation: 'Take B drops the higher line by an octave. F4–G4–B♭4–A4 keeps its original notes and becomes the soprano again.' },
    { id: 'advance-inside-reply', firstBar: 7, lastBar: 8, prompt: 'How does the placement of the short right-hand reply over F7 change in take B?', changes: [{ at: 3, hands: 'F2 Eb3 | F4 A4', beats: 1 }, { at: 4, hands: '| Eb4 C5', beats: 1 }], choices: ['The reply arrives on beat 2 and occupies a full beat', 'The reply arrives on beat 3 after a half-note opening', 'The pianist leaves out the reply and sustains the first grip', 'The reply moves to the last eighth of the bar'], explanation: 'In take A, the first F7 voicing lasts a dotted quarter and the reply takes an eighth on the and of 2. In take B, two quarters divide those same two beats.' },
  ],
};

export const masterHarmony = [thirdCycle, enharmonicPivot, descendingBlues, borrowedVoice, alteredTriads, invertibleLines];
