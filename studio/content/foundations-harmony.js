import { makeStudyQuestion } from './study-question.js';

// Companion questions for the first fourteen lessons. Each clip is an original piano study.
// Source reading is attached to the corresponding lesson in curriculum.js. Reference chapters:
// https://viva.pressbooks.pub/openmusictheory/chapter/ii-v-i/
// https://viva.pressbooks.pub/openmusictheorycopy/chapter/chord-symbols/
// https://viva.pressbooks.pub/openmusictheory/chapter/jazz-voicings/
// https://viva.pressbooks.pub/openmusictheorycopy/chapter/substitutions/

export const foundationsHarmony = [];

function question(lesson, family, variant, prompt, choices, explanation, audio) {
  foundationsHarmony.push(makeStudyQuestion({ lesson, family, variant, prompt, choices, explanation, audio }));
}

function scenarios(lesson, rows) {
  for (const [family, prompt, choices, explanation] of rows) {
    question(lesson, family, 'studio-case', prompt, choices, explanation);
  }
}

const letters = ['C','D','E','F','G','A','B'];
const natural = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const majorSteps = [0,2,4,5,7,9,11];
const roman = ['Imaj7','ii7','iii7','IVmaj7','V7','vi7','viiø7'];
const diatonicSuffix = ['maj7','m7','m7','maj7','7','m7','m7♭5'];

function deviation(note) {
  return [...note.slice(1)].reduce((sum, mark) => sum + (mark === '♭' ? -1 : 1), 0);
}
function spelling(letter, alteration) {
  return letter + (alteration < 0 ? '♭' : '♯').repeat(Math.abs(alteration));
}
function from(root, letterSteps, semitones) {
  const destination = letters.indexOf(root[0]) + letterSteps;
  const letter = letters[destination % 7];
  const naturalTarget = natural[letter] + 12 * Math.floor(destination/7);
  return spelling(letter, natural[root[0]] + deviation(root) + semitones - naturalTarget);
}
const alter = (note, step) => spelling(note[0], deviation(note) + step);
const sequence = (...notes) => notes.join('–');
const choicesFrom = (options, winner) => [0,1,2,3].map(step => options[(winner + step) % options.length]);
const phrase = (notes, durations) => notes.map((pitch, i) => [[pitch], durations[i]]);
const clip = (pairs, bpm = 80) => ({ bpm, events: pairs.map(([notes,beats]) => ({ notes:[...notes], beats })) });
const sound = (tonic, offsets) => offsets.map(offset => tonic + offset);

const basicRoots = ['C','F','B♭','E♭','G','D','A','E'];
const colorRoots = ['A♭','D♭','F♯','B','B♭','E♭','G','D'];
const minorRoots = ['D','A','C','G','B','E','F','B♭'];
function keyOf(root) {
  return {
    root,
    slug: root.toLowerCase().replace('♭','-flat').replace('♯','-sharp'),
    base: 48 + (natural[root[0]] + deviation(root) + 12) % 12,
    scale: majorSteps.map((semitones, step) => from(root, step, semitones))
  };
}

function diatonicChord(scale, degree) {
  return [0,2,4,6].map(offset => scale[(degree + offset) % 7]);
}
function chordOffsets(degree) {
  return [0,2,4,6].map(offset => majorSteps[(degree+offset)%7] + 12 * Math.floor((degree+offset)/7));
}
function rotations(stack) {
  return stack.map((_,i) => [...stack.slice(i),...stack.slice(0,i)]);
}
const positions = ['Root position','First inversion','Second inversion','Third inversion'];
const patterns = [
  [1,3,2,5],[5,4,2,3],[3,5,6,4],[2,3,5,1],
  [6,5,3,2],[4,2,1,3],[3,2,4,5],[5,6,4,3]
];
const patternNames = (scale, degrees) => sequence(...degrees.map(d => scale[d-1]));
const patternPitches = (base, degrees) => degrees.map(d => base + majorSteps[d-1]);
const rhythm = [0.5,1,0.5,2];

scenarios('seventh-chords', [
  ['repair-the-fifth','At a soundcheck you play E♭–G♭–B♭–D♭ where the chart asks for E♭ø7. Which finger needs to move?',
    ['Lower B♭ to B𝄫 (the A key)','Raise G♭ to G','Raise D♭ to D','Lower D♭ to D𝄫 (the C key)'],
    'You played E♭m7. Its half-diminished counterpart keeps the minor third and seventh but lowers the fifth by one key. B double flat preserves the fifth’s letter name.'],
  ['separate-guide-tones','A teacher sounds A–E and asks whether the chord will become A7 or Am7 after adding G. You can request one further pitch. Which chord member settles the question?',
    ['The third, C♯ or C','The fifth, E','The seventh, G','The root, A'],
    'Both chords already share A, E and G. C♯ makes A7 and C makes Am7, so isolate that middle voice in the replay.'],
  ['quality-ladder','Build four seventh chords on F. Lower E to E♭, then A to A♭, then C to C♭, one change per chord. What quality do you hear immediately before the last change?',
    ['Minor seventh','Dominant seventh','Major seventh','Fully diminished seventh'],
    'Before the fifth moves, you have F–A♭–C–E♭. The final C♭ will change that minor seventh chord to half-diminished.']
]);
scenarios('intervals-by-ear', [
  ['inner-ear-before-playing','You can sing a major third only after pressing both keys. Which test reveals whether you can generate the interval from a root alone?',
    ['Hear a fresh root, sing the upper pitch, then play the target to check','Play the upper pitch first and hold it while singing','Play both pitches throughout each attempt','Sing a familiar root without choosing an upper note'],
    'The target must be absent while you produce it. A different starting pitch checks whether you remember the distance as well as a familiar pair of keys.'],
  ['third-direction','At the piano you sing E4, then are asked for a minor third below. Your hand lands on C4. Which adjustment brings the lower note to its target?',
    ['Raise C4 to C♯4','Lower C4 to B3','Raise C4 to D4','Leave C4 in place'],
    'E4 down to C4 spans four semitones. C♯4 is three semitones below E4 and keeps the interval spelled as a third.'],
  ['letter-name-check','A student calls D to E♯ a minor third because it spans the same piano keys as D to F. For a written third above D, which spelling matches the ear?',
    ['F','E♯','F♯','G♭'],
    'A written third above D has the letter F. D to F spans three semitones, while D to E♯ is written as an augmented second.']
]);
scenarios('diatonic-family', [
  ['resolve-a-chart-error','A chart says “use only B♭-major notes” yet prints Am7 on degree 7. Which single chord tone needs correction?',
    ['Lower E to E♭','Lower G to G♭','Raise C to C♯','Raise A to A♯'],
    'Stack B♭-major scale tones from A to get A–C–E♭–G. The seventh-degree chord is Aø7.'],
  ['distinguish-minor-functions','The symbols Dm7, Em7 and Am7 all occur in C major. What must you know to distinguish ii, iii and vi at rehearsal?',
    ['The sounding root and the key center','Only that a minor third is present','The pianist’s fingering','The keyboard octave of the seventh'],
    'Quality alone gives three candidates in the major scale. Counting from C to D, E or A assigns each minor seventh chord its degree.'],
  ['wrap-the-scale','You are stacking four alternate F-major scale notes starting on E. After E, G and B♭, which note completes the diatonic chord?',
    ['D','D♭','E♭','C'],
    'Continue the F-major collection through the next octave and skip C. E–G–B♭–D is the half-diminished seventh in this key.']
]);
scenarios('inversions', [
  ['ensemble-bass','Your right hand plays A3–C4–D4–F4 while a bassist sustains D2. Which description of the entire Dm7 is correct?',
    ['Root position, because D2 is lowest','Second inversion, because A3 is the pianist’s lowest key','Third inversion, because C4 is present','First inversion, because F4 is on top'],
    'Name the inversion from the lowest sounding pitch in the whole group. Your upper voicing can rotate while the ensemble bass stays on the root.'],
  ['undo-a-rotation','You have B3–D4–E4–G4, all from Em7. You want the previous close-position shape by lowering only the highest note one octave. Which bottom note results?',
    ['G3','E3','D3','B2'],
    'Moving G4 to G3 gives G3–B3–D4–E4. The bass is now the minor third of Em7.'],
  ['spread-and-inversion','A solo voicing contains C3–B3–E4–G5. The inner voices span widely, and C3 remains lowest. Which Cmaj7 inversion is this?',
    ['Root position','First inversion','Second inversion','Third inversion'],
    'Spacing and inversion are separate choices. Moving upper notes to distant octaves leaves C in the bass.']
]);
scenarios('lead-sheet-symbols', [
  ['non-chord-bass','In rehearsal you meet Em7/A. The pianist wants to call it an inversion of Em7. Which fact explains the separate bass instruction?',
    ['A is outside the four chord tones E–G–B–D','A is the third of Em7','A is the seventh of Em7','A is an enharmonic spelling of E'],
    'A slash bass can be a pitch outside the upper chord. Play A low with the four Em7 pitches above it to hear the written sonority.'],
  ['avoid-added-seventh','A ballad chart gives D/F♯ without a seventh in the upper symbol. Which realization spells exactly what is written?',
    ['F♯ in the bass with D–F♯–A above','F♯ in the bass with D–F♯–A–C above','D in the bass with F♯–A–C♯ above','F in the bass with D–F–A above'],
    'D names a major triad. A bare slash changes the bass and does not add the C required for D7.'],
  ['read-a-bass-reduction','You are rehearsing bass alone through A♭maj7/C, Fm7/B♭ and E♭maj7. What three notes do you play in order?',
    ['C–B♭–E♭','A♭–F–E♭','C–F–G','A♭–B♭–G'],
    'Play the note after each slash. For the last symbol there is no specified alternate bass, so use its root, E♭.']
]);
scenarios('transpose-a-cell', [
  ['protect-rhythm','The original three-note cell lasts half a beat, one beat and half a beat. You move it from D to E♭ major. Which change preserves its identity as a literal transposition?',
    ['Raise every pitch one semitone and retain all three durations','Raise only the first pitch and retain the durations','Raise every pitch and double the middle duration','Keep all three pitches and move the accent'],
    'A literal transposition shifts every pitch by the same interval. Its note lengths, rests and accent pattern can stay exactly as played.'],
  ['black-key-fingering','A white-key cell E–G–D in C major lands under different fingers in D♭. Which new line carries the same scale degrees?',
    ['F–A♭–E♭','F–A–E♭','E–A♭–D','F–G♭–E♭'],
    'The original is 3–5–2. D♭ major supplies F, A♭ and E♭ for those degrees, even though the fingering feels different.'],
  ['map-the-landing','A singer remembers the last note of a phrase as the third of the key. The old key was E♭ and the new key is A. Which arrival should the pianist establish first?',
    ['C♯ over A','C over A','G over A','E♭ over A'],
    'The old landing was G, degree 3 of E♭. A major gives that same job to C♯. Sing the new target before filling in the phrase.']
]);
scenarios('sing-then-find', [
  ['preserve-the-breath','You transcribe two recorded calls with four silent beats between them. Your playback gets every pitch right but starts the second call after only two silent beats. Which part of the transcription needs revision?',
    ['The length of the gap between the calls','The key signature','The interval between the first two notes','The register of the final pitch'],
    'A silence is part of the phrase timing. Count the quiet bar internally so the next call begins in its original place.'],
  ['isolate-the-attack','You remember the right contour but keep losing the short second note. What can you copy before attempting the pitches again?',
    ['The attack rhythm, by tapping it against the beat','The chord extensions of the entire tune','The last pitch in every octave','A different phrase at the same tempo'],
    'Tap each onset without spending attention on pitch. When the short note has a clear rhythmic place, sing the contour over the taps.'],
  ['orient-before-searching','After hearing a call in G major, you can hum it accurately. Which first keyboard action preserves a reference for finding the pitches?',
    ['Sound G as home, keep humming, then locate the beginning relative to G','Try unrelated chords until one covers the entire melody','Play the chromatic scale over the call','Choose the lowest pitch on the piano as the tonal center'],
    'A tonic gives your ear a reference point. Compare the sung opening with that anchor before testing neighboring keys.']
]);

scenarios('major-cadence', [
  ['guide-tone-dynamics','Over Dm7–G7–Cmaj7 you hold F–F–E with one finger line and C–B–B with another. To spotlight the moving voice at the second change, which pitch should sing out on Cmaj7?',
    ['E','B','F','G'],
    'From G7 into Cmaj7, F drops by one semitone to E, the tonic chord’s third. The other voice can sustain B as the major seventh.'],
  ['hear-the-key-from-the-cadence','A band opens a passage with Gm7–C7 and lands on Fmaj7. Which note in C7 rises a semitone if you resolve its third to the new tonic root?',
    ['E','B♭','G','C'],
    'Spell C7 as C–E–G–B♭. E can rise to F even though another common voicing keeps E as the major seventh of Fmaj7.'],
  ['fit-a-bass-register','You play E2, A2 and D3 for ii–V–I in D. To keep the final bass below A2 while retaining the same roots, which D should you substitute?',
    ['D2','D3','A1','E2'],
    'A2 down a fifth reaches D2. The harmonic destination stays the same when the bassist changes the octave of the root.']
]);
scenarios('minor-cadence', [
  ['correct-dominant-third','A student plays Gm7–Cm6 and wants a major-third dominant to pull into C minor. Keep the G root and minor seventh. Which single voice should change?',
    ['B♭ rises to B','F rises to F♯','D falls to D♭','G falls to G♭'],
    'Gm7 already has the needed root, fifth and seventh. B natural turns it into G7 and can rise by semitone to C.'],
  ['tonic-sixth-choice','A pianist circles the B natural in Dm6, saying the earlier B♭ in A7♭9 must carry through unchanged. What does the written Dm6 actually request?',
    ['A D-minor triad with a natural sixth, B','A D-minor triad with B♭ because the previous chord used it','A D-major triad with B','A D-minor seventh chord with C'],
    'The flat ninth is specified for A7. The next chord symbol defines a new color, D–F–A–B, and the previous B♭ can resolve to A in another voice.'],
  ['minor-two-voicing','In A minor a player covers B–D–A with the bass and guide tones of iiø7. Which missing chord tone makes the half-diminished fifth audible?',
    ['F','F♯','E','G♯'],
    'B–D–F–A is B half-diminished. F♯ would turn it into ordinary Bm7, changing the predominant color.']
]);
scenarios('secondary-dominants', [
  ['local-leading-tone','A lead sheet in F major contains D7 for one bar and then Gm7. Which pitch in D7 most clearly forecasts the G arrival if it rises by a semitone?',
    ['F♯','C','A','D'],
    'The major third of D7 is F♯. Its semitone motion into G makes the local tonicization audible before the tune returns to the larger key.'],
  ['applied-vs-diatonic','A pianist turns Bm7 into B7 before Em in a D-major tune. Which notes can stay exactly as written while making that one change?',
    ['B, F♯ and A','B, D and A','D, F♯ and A','B, D and F♯'],
    'Raise D to D♯ to create the local leading tone of E. The root, perfect fifth and minor seventh of the two B chords agree.'],
  ['interpret-context','An analyst labels an isolated E7 “V7/vi in G major.” Which check gives a defensible reading?',
    ['In G, vi is Em and its dominant is B7. E7 instead points toward Am, the ii.','Its major third alone proves V7/vi in every key.','Its seventh alone proves a modulation to E major.','Its E bass makes it the tonic of G major.'],
    'In G major, vi is Em, whose applied dominant is B7. E7 resolving to Am instead acts as V7/ii in that key.']
]);
scenarios('tritone-sub', [
  ['coordinate-the-bass','The pianist wants to substitute G♭7 for C7 before F while the bassist still plays C. Which rehearsal decision makes the intended chromatic bass route audible?',
    ['Coordinate a G♭ bass before the shared arrival on F','Ask the bassist to sustain C under both versions','Put the pianist’s C an octave higher','Remove the tonic F from the entire arrangement'],
    'The original and substitute dominants share guide-tone keys. Hearing G♭ move to F makes the changed root route explicit.'],
  ['enharmonic-guide-tone','You write a complete D♭7 chord under a melody. A player calls its seventh B natural because of the piano key. How is that member spelled as a seventh above D♭?',
    ['C♭','B natural','B♭','C natural'],
    'Count seven letters from D to C. The minor seventh above D♭ is C♭, sounding on the piano key also called B.'],
  ['different-melody-color','A singer sustains D through G7 and D♭7. Which pair of harmonic roles explains why the substitute sounds more tense?',
    ['Perfect fifth of G7, then flat ninth of D♭7','Major third of G7, then minor seventh of D♭7','Root of G7, then perfect fifth of D♭7','Flat ninth of G7, then root of D♭7'],
    'G up to D is a perfect fifth. D sits one semitone above a D♭ root, giving the held pitch the sound of a flat ninth on the substitute.']
]);
scenarios('borrowed-minor-four', [
  ['keep-the-same-root','A C-major tune calls for F, Fm, C. The bassist asks whether to lower F when the middle chord becomes minor. Which bass line realizes those written roots?',
    ['F–F–C','F–E–C','F–A♭–C','A–A♭–G'],
    'The borrowed chord keeps F as its root. A–A♭–G is the characteristic inner line and can be assigned to the pianist.'],
  ['parallel-source','A passage in E♭ major borrows A♭ minor. Which parallel key supplies C♭, the note that changes the A♭ triad’s quality?',
    ['E♭ minor','G minor','C minor','B♭ major'],
    'E♭ natural minor contains A♭, C♭ and E♭. C♭ is the lowered sixth degree of the home major key.'],
  ['choose-common-melody','In G major you want one sustained melody pitch shared by the complete triads C, Cm and G. Which pitch can stay through all three?',
    ['G','E','E♭','C'],
    'G is the fifth of both C triads and the root of the arriving G chord. The changing E–E♭–D line can sit underneath.']
]);
scenarios('turnaround', [
  ['cycle-boundary','A two-bar turnaround in E♭ ends with B♭7 on beats 3 and 4 of bar 2. A piano pickup hits the third of E♭maj7 on the next downbeat. Which note is that?',
    ['G','G♭','A♭','D'],
    'Resolve the dominant into E♭ rather than treating the repeat as a pause. G identifies the major quality of the returning tonic.'],
  ['last-pass-arrangement','In a two-pass arrangement the score gives I–vi–ii–V on the repeat and I held across the last two bars on the final pass. Which preparation best handles both exits?',
    ['Rehearse both endings from the same lead-in and cue the intended pass','Insert a silent bar before every repeat','Use the repeat ending on both passes','Change the key on the final V without a cue'],
    'The same preceding phrase leads either into a loop or into a sustained ending. Practicing those decisions in context keeps the pulse continuous.'],
  ['two-beat-voicing','Your quartet gives two beats to each of B♭maj7, G7, Cm7 and F7. You use all four beats of the first bar on B♭maj7. What written change have you missed?',
    ['G7 on beat 3 of the first bar','Cm7 on beat 2 of the first bar','F7 on beat 3 of the first bar','B♭maj7 on beat 2 of the second bar'],
    'Two beats per chord places B♭maj7 on beats 1–2, G7 on 3–4, Cm7 on the next 1–2 and F7 on 3–4.']
]);
scenarios('diminished-passing', [
  ['spell-diminished-seventh','In Fmaj7–F♯°7–Gm7 the third and fifth above F♯ are A and C. A student adds E as the fourth note. Which correction completes the fully diminished seventh?',
    ['Lower E to E♭','Raise E to E♯','Raise C to C♯','Lower A to A♭'],
    'F♯–A–C–E♭ forms three consecutive minor thirds. E natural would give F♯ø7, a different seventh-chord quality.'],
  ['recover-the-root','Your right hand holds E–G–B♭–D♭ over silence. The next chord will be Fm. Which bass pitch under that shape produces its conventional V7♭9?',
    ['C','A','E♭','G♭'],
    'The target F has C as its dominant. Over C, the four upper notes are the third, fifth, minor seventh and flat ninth.'],
  ['protect-the-shared-keys','A soloist plays Cmaj7, then C♯–E–G–B♭ before Dm7. Which pair can be sustained at identical pitches from the first chord into the passing chord?',
    ['E and G','C and B','B and G','C and E'],
    'C rises to C♯ and B falls to B♭. E and G remain in both harmonies, softening the change while the outside voices shift.']
]);

const seventhChords = [
  {symbol:'maj7',offsets:[0,4,7,11]}, {symbol:'7',offsets:[0,4,7,10]},
  {symbol:'m7',offsets:[0,3,7,10]}, {symbol:'m7♭5',offsets:[0,3,6,10]}
];
const edits = [
  {a:1,b:2,degree:1}, {a:2,b:3,degree:2}, {a:1,b:0,degree:3}, {a:3,b:2,degree:2},
  {a:2,b:1,degree:1}, {a:0,b:1,degree:3}, {a:3,b:2,degree:2}, {a:1,b:2,degree:1}
];
const members = ['Root','Third','Fifth','Seventh'];
function sevenths(key, i) {
  const {root,slug,base,scale} = key;
  const lesson = 'seventh-chords';
  const {a,b,degree} = edits[i];
  const before = seventhChords[a], after = seventhChords[b];
  const oldName = from(root, 2*degree, before.offsets[degree]);
  const newName = from(root, 2*degree, after.offsets[degree]);
  const actions = [0,1,2,3].map(part => {
    const original = from(root, part*2, before.offsets[part]);
    const adjustment = after.offsets[degree] - before.offsets[degree];
    return sequence(original,alter(original,adjustment));
  });
  question(lesson,'edit-one-member',slug,
    `Move one finger to change ${root}${before.symbol} into ${root}${after.symbol}. Which before-and-after pair belongs to that finger?`,
    choicesFrom(actions,degree), `Keep the other three pitches. Moving the ${members[degree].toLowerCase()} from ${oldName} to ${newName} supplies the change in quality.`);
  const quality = seventhChords[(i+1)%4];
  const upper = [sequence(scale[4],scale[6]),sequence(scale[4],alter(scale[6],-1)),
    sequence(alter(scale[4],-1),alter(scale[6],-1)),sequence(alter(scale[4],-1),scale[6])];
  const upperIndex = quality.symbol === 'maj7' ? 0 : quality.symbol === 'm7♭5' ? 2 : 1;
  question(lesson,'supply-the-upper-pair',slug,
    `A duet splits ${root}${quality.symbol}. Your partner has the root and third. Which notes supply its fifth and seventh in that order?`,
    choicesFrom(upper,upperIndex), `Measure the fifth and seventh above ${root}. They sit ${quality.offsets[2]} and ${quality.offsets[3]} semitones from the root, giving ${upper[upperIndex]}.`);
  const earEdit = edits[(i+3)%edits.length];
  const first = seventhChords[earEdit.a], second = seventhChords[earEdit.b];
  question(lesson,'hear-the-changing-member',slug,
    `Two root-position arpeggios on ${root} differ by one piano key. Which chord member moves?`,
    choicesFrom(members,earEdit.degree), `The changed member is the ${members[earEdit.degree].toLowerCase()}. It moves from ${from(root,earEdit.degree*2,first.offsets[earEdit.degree])} to ${from(root,earEdit.degree*2,second.offsets[earEdit.degree])} while the other three notes return.`,
    clip([...phrase(sound(base,first.offsets),[0.5,0.5,0.5,1]),[[],0.5],...phrase(sound(base,second.offsets),[0.5,0.5,0.5,1])]));
}

function thirds(key, i) {
  const {root,slug,base,scale} = key;
  const lesson = 'intervals-by-ear';
  const minor = [true,false,false,true,false,true,true,false][i];
  const upper = minor ? alter(scale[2],-1) : scale[2];
  const size = minor ? 'minor' : 'major';
  question(lesson,'find-the-lower-pitch',slug,
    `You can already sing the upper note ${upper}. Which lower note, in the nearest register below it, completes a ${size} third?`,
    [root,scale[1],scale[3],scale[6]],
    `Count back two letter names from ${upper} and check ${minor?3:4} semitones downward. Playing ${root} below your sung note completes the interval.`);
  const adjustments = [
    [2,3],[5,3],[5,4],[2,4],[4,3],[3,4],[6,4],[2,3]
  ];
  const [wrong,goal] = adjustments[i];
  const shifts = ['Raise it one semitone','Raise it two semitones','Lower it one semitone','Lower it two semitones'];
  const index = [1,2,-1,-2].indexOf(goal-wrong);
  question(lesson,'correct-a-sung-third',slug,
    `A tuning display puts your sung note ${wrong} semitones above ${root}. To match a ${goal===3?'minor':'major'} third above the same bass, how should you adjust?`,
    choicesFrom(shifts,index), `The target is ${goal} semitones from the bass. Move the sung pitch from a distance of ${wrong} to ${goal}, then check it against ${from(root,2,goal)}.`);
  const pairings = [[3,4],[4,3],[3,3],[4,4]];
  const pairIndex = [0,1,2,3,1,3,0,2][i], pair = pairings[pairIndex];
  const labels = pairings.map(p => p.map(n => n===3?'Minor third':'Major third').join(' then ').replace('then M','then m'));
  const secondBase = base+5;
  question(lesson,'compare-two-thirds',slug,
    `The first pair starts on ${root}, and the next pair starts a fourth higher. How do their third qualities compare in order?`,
    choicesFrom(labels,pairIndex), `The first leap spans ${pair[0]} semitones and the second spans ${pair[1]}. Sing each lower note again before judging its upper partner.`,
    clip([...phrase([base,base+pair[0]],[1,1.5]),[[],0.5],...phrase([secondBase,secondBase+pair[1]],[1,1.5])],83));
}

function diatonic(key,i) {
  const {root,slug,base,scale} = key, lesson = 'diatonic-family';
  const degree = [6,3,2,5,4,1,0,6][i], stack = diatonicChord(scale,degree);
  const slot = [2,3,1,3,3,1,3,2][i];
  const incorrect = alter(stack[slot], i%2===0 ? 1 : -1);
  const bad = stack.map((n,index) => index===slot?incorrect:n);
  question(lesson,'repair-a-diatonic-stack',slug,
    `A student stacks alternate notes of ${root} major from ${stack[0]} and writes ${sequence(...bad)}. Which note should replace ${incorrect} to repair the stack?`,
    [stack[slot], ...stack.filter((_,index) => index!==slot)],
    `Skip one scale tone for each new voice. The four correct members are ${sequence(...stack)}, giving ${stack[0]}${diatonicSuffix[degree]}.`);
  const analysisDegree = [2,5,1,6,3,0,4,2][i];
  const analyzed = diatonicChord(scale,analysisDegree), options = choicesFrom(roman,analysisDegree);
  question(lesson,'analyze-a-revoiced-chord',slug,
    `In ${root} major the bass plays ${analyzed[0]}, and the piano places ${sequence(analyzed[2],analyzed[3],analyzed[1])} above it. Which diatonic seventh chord is the group playing?`,
    options, `Reorder the notes in thirds as ${sequence(...analyzed)}. Counting from ${root} puts its root on degree ${analysisDegree+1}, which gives ${roman[analysisDegree]}.`);
  const heard = [3,6,2,4,1,5,0,3][i];
  const notes = sound(base,chordOffsets(heard));
  question(lesson,'hear-a-diatonic-degree',slug,
    `After a reference ${root}-major triad, an arpeggio starts on its own root. Which diatonic seventh chord do you hear?`,
    choicesFrom(roman,heard), `Match the first note of the arpeggio, ${scale[heard]}, to degree ${heard+1}. The remaining pitches give ${sequence(...diatonicChord(scale,heard))}.`,
    clip([[sound(base,[0,4,7]),1.5],[[],0.5],...phrase(notes,[0.6,0.6,0.6,1.2]),[notes,1.5]]));
}

function inversions(key,i) {
  const {root,slug,base,scale} = key, lesson = 'inversions';
  const degree = [1,4,0,5,6,3,2,1][i];
  const names = diatonicChord(scale,degree), stacks = rotations(names);
  const chord = names[0]+diatonicSuffix[degree];
  const selected = [2,1,3,0,2,0,1,3][i], top = stacks[selected][3];
  question(lesson,'choose-top-of-close-position',slug,
    `You are playing solo in ${root} major. Which close-position inversion of ${chord} puts ${top} on top when its four chord tones each appear once?`,
    choicesFrom(positions,selected), `Start at the bottom of ${sequence(...stacks[selected])}. Its lowest chord member identifies the position and its last note is your melody ${top}.`);
  const current = [0,2,3,1,3,1,0,2][i], previous = (current+3)%4;
  question(lesson,'rotate-one-voice-downward',slug,
    `Your close ${chord} runs ${sequence(...stacks[current])} from bottom to top. Move only its highest note down an octave. Which order results?`,
    choicesFrom(stacks.map(s=>sequence(...s)),previous),
    `The former top note, ${stacks[current][3]}, becomes the new bottom. The other three voices retain both their note names and their order.`);
  const index = [1,3,0,2,3,1,2,0][i], offsets = chordOffsets(degree);
  const rootOffset = offsets[0], relative = offsets.map(p=>p-rootOffset);
  const upper = relative.slice(index).concat(relative.slice(0,index).map(p=>p+12));
  const fundamental = base + rootOffset;
  question(lesson,'hear-the-inversion',slug,
    `A single ${names[0]} sets the root of ${chord}. Listen to the bass pickup and then the complete voicing. Which position does it use?`,
    choicesFrom(positions,index), `The bass pickup is ${names[index]}, the ${members[index].toLowerCase()} of ${chord}. Hear it underneath the other chord tones in the last attack.`,
    clip([[[fundamental],1],[[],0.5],[[fundamental+upper[0]-12],1],[sound(fundamental-12,upper),2.5]],77));
}

const chordTypes = [
  ['maj7',[0,4,7,11]],['m7',[0,3,7,10]],['7',[0,4,7,10]],['m7♭5',[0,3,6,10]]
];
function symbols(key,i) {
  const {root,slug,base,scale} = key, lesson = 'lead-sheet-symbols';
  const type = [1,0,2,3,1,2,0,3][i], bass = scale[[3,2,1,4,3,1,2,4][i]];
  const words = ['a major seventh','a minor seventh','a dominant seventh','a half-diminished seventh'];
  const spellings = chordTypes.map(([,offsets]) => sequence(...offsets.map((o,j)=>from(root,2*j,o))));
  const symbol = root+chordTypes[type][0]+'/'+bass;
  question(lesson,'extract-the-upper-structure',slug,
    `For ${symbol}, your partner plays the slash bass alone. What four notes would you arpeggiate to spell the complete upper chord as printed?`,
    choicesFrom(spellings,type), `Read everything before the slash first. ${root}${chordTypes[type][0]} gives ${spellings[type]}, and the separate bass instruction is ${bass}.`);
  const written = [2,1,0,2,3,0,1,3][i], upper = root+chordTypes[written][0], low = scale[5];
  question(lesson,'write-two-hand-instructions',slug,
    `You want ${words[written]} chord rooted on ${root} in the right hand and ${low} as the lowest pitch. Which lead-sheet instruction captures both parts?`,
    [upper+'/'+low, low+chordTypes[written][0]+'/'+root, root+chordTypes[(written+1)%4][0]+'/'+low, upper+'/'+scale[4]],
    `The upper chord supplies the root and quality before the slash. The bass note comes last, giving ${upper}/${low}.`);
  const routes = [[0,2,4],[4,2,0],[0,5,3],[2,3,4]], which = [0,2,3,1,2,1,0,3][i];
  const names = routes.map(path=>path.map(d=>d===0?root:root+'/'+scale[d]).join(' · '));
  const events = routes[which].map(d=>[sound(base,[majorSteps[d]-12,12,16,19]),1.25]);
  question(lesson,'hear-a-slash-bass-line',slug,
    `A single ${root} identifies home. The right hand keeps a ${root}-major triad while three bass notes change below it. Which set of chart symbols writes the bass you heard?`,
    choicesFrom(names,which), `Sing the low line, ${sequence(...routes[which].map(d=>scale[d]))}. The same triad remains above all three bass notes.`,
    clip([[[base-12],1],[[],0.5],...events],80));
}

function changeOne(degrees,position,step=1) {
  return degrees.map((degree,i) => i===position ? (degree-1+step+7)%7+1 : degree);
}

function transpose(key,i) {
  const {root,slug,base,scale} = key, lesson = 'transpose-a-cell';
  const pattern = patterns[i], alternatives = [pattern,changeOne(pattern,0),changeOne(pattern,1,-1),changeOne(pattern,3)];
  question(lesson,'encode-the-original',slug,
    `A pianist in ${root} plays ${patternNames(scale,pattern)}. Before moving the cell, which scale-degree sequence should be written in the margin?`,
    alternatives.map(p=>sequence(...p)), `Number ${sequence(...scale)} from 1 to 7. Matching each note of the original in order gives ${sequence(...pattern)}.`);
  const destination = keyOf(scale[3]);
  const shiftedPattern = patterns[(i+3)%patterns.length];
  const shiftedOptions = [shiftedPattern,changeOne(shiftedPattern,1),changeOne(shiftedPattern,0,-1),changeOne(shiftedPattern,2,-1)];
  question(lesson,'carry-the-whole-cell',slug,
    `The cell ${patternNames(scale,shiftedPattern)} belongs to ${root} major. A singer moves the head to ${destination.root} major. Which line preserves every degree in order?`,
    shiftedOptions.map(p=>patternNames(destination.scale,p)),
    `The four degrees are ${sequence(...shiftedPattern)}. Using the same numbered steps in ${destination.root} gives ${patternNames(destination.scale,shiftedPattern)}.`);
  const altered = [1,3,0,2,0,2,3,1][i], earPattern = patterns[(i+5)%patterns.length];
  const attempt = changeOne(earPattern,altered,earPattern[altered]===6?-1:1), target = destination.base+12;
  const labels = ['First note','Second note','Third note','Fourth note'];
  question(lesson,'hear-a-transposition-error',slug,
    `Hear a tonic chord and a four-note cell in ${root}, then an attempted copy in ${destination.root}. Which melody note changes its scale degree in the copy?`,
    choicesFrom(labels,altered), `The original goes ${sequence(...earPattern)}. The copy goes ${sequence(...attempt)}. Sing the correct degree ${earPattern[altered]} at the altered position.`,
    clip([[sound(base,[0,4,7]),1.5],...phrase(patternPitches(base+12,earPattern),rhythm),[[],0.75],
      [sound(destination.base,[0,4,7]),1.5],...phrase(patternPitches(target,attempt),rhythm)],88));
}

function echo(key,i) {
  const {root,slug,base,scale} = key, lesson = 'sing-then-find';
  const call = patterns[(i+2)%patterns.length], melody = patternPitches(base+12,call);
  const candidates = [call,changeOne(call,1,-1),changeOne(call,2),changeOne(call,3,-1)];
  question(lesson,'sing-and-identify-the-call',slug,
    `A ${root}-major triad gives the reference. Sing back the next four notes in the quiet bar, then choose the pitch transcription.`,
    candidates.map(p=>patternNames(scale,p)),
    `Against ${root}, the call uses degrees ${sequence(...call)}, or ${patternNames(scale,call)}. Try singing it before touching any keys.`,
    clip([[sound(base,[0,4,7]),2],[[],0.5],...phrase(melody,[1,0.5,0.5,2]),[[],4]],80));
  const longest = [3,1,0,2,1,3,2,0][i];
  const durations = [0.5,0.5,1];
  durations.splice(longest,0,2);
  const beatLabels = ['The first note','The second note','The third note','The fourth note'];
  question(lesson,'echo-the-long-note',slug,
    `Four low count-in beats lead to a piano call beginning on ${scale[call[0]-1]} in ${root} major. Which of its four notes should you sustain for two beats when echoing?`,
    choicesFrom(beatLabels,longest), `The four durations, in quarter-note beats, are ${durations.join(', ')}. Tap the pulse during the longest sound and bring that timing into your echo.`,
    clip([...phrase([base-5,base-5,base-5,base-5],[1,1,1,1]),...phrase(melody,durations),[[],4]],92));
  const quiet = [2,4,1,3,4,2,3,1][i], counts = ['One beat','Two beats','Three beats','Four beats'];
  const twoNotes = [melody[0],melody[2]], gap = Array.from({length:quiet},()=>[[base-12],1]);
  question(lesson,'hear-the-echo-window',slug,
    `Listen to the two identical high calls beginning on ${scale[call[0]-1]} in ${root} major. How many low quarter-note pulses fill the gap from the end of the first call to the start of the second?`,
    choicesFrom(counts,quiet-1), `The first call lasts two beats, followed by ${quiet} low-only ${quiet===1?'pulse':'pulses'}. Use that whole interval to breathe or echo before the high call returns.`,
    clip([...phrase(twoNotes,[1,1]),...gap,...phrase(twoNotes,[1,1])],80));
}

const majorLines = [[0,-1,-1],[5,5,4],[9,7,7],[2,2,0]];
function majorCadence(key,i) {
  const {root,slug,base,scale} = key, [one,two,three,four,five,six,seven] = scale;
  const lesson = 'major-cadence', cadence = `${two}m7–${five}7–${one}maj7`;
  const roles = [
    ['Minor third becoming minor seventh',four,two+'m7',five+'7'],
    ['Major third becoming major seventh',seven,five+'7',one+'maj7'],
    ['Fifth becoming ninth',six,two+'m7',five+'9'],
    ['Fifth becoming ninth',two,five+'7',one+'maj9']
  ];
  const roleIndex = [0,1,2,3,1,3,2,0][i], [answer,note,first,second] = roles[roleIndex];
  question(lesson,'track-a-sustained-note',slug,
    `In a cadence in ${root}, hold ${note} across ${first} and ${second}. Which jobs does that one pitch do, in order?`,
    [answer,...['Minor third becoming minor seventh','Major third becoming major seventh','Fifth becoming ninth','Seventh becoming fifth','Root becoming third'].filter(s=>s!==answer).slice(0,3)],
    `Above the first root, ${note} acts as the ${['minor third','major third','perfect fifth','perfect fifth'][roleIndex]}. Above the next root it becomes the ${['minor seventh','major seventh','ninth','ninth'][roleIndex]}. Sing it as one sustained pitch against both bass notes.`);
  const finalLow = i%2===0;
  question(lesson,'finish-the-two-guide-lines',slug,
    `For ${cadence}, the two voices over V are ${four} and ${seven}. On the tonic you ${finalLow?`keep ${seven} at the same pitch. Which pair completes the conventional third-and-seventh shell`:`move ${four} down by semitone. Which pair completes the tonic guide tones`}?`,
    [sequence(three,seven),sequence(four,seven),sequence(three,six),sequence(two,seven)],
    `The seventh of ${five}7, ${four}, falls to ${three}. The other voice holds ${seven}, now the major seventh of ${one}.`);
  const names = [[one,seven,seven],[four,four,three],[six,five,five],[two,two,one]], winner=[1,3,0,2,3,1,2,0][i];
  const bass = [base-10,base-5,base-12], top = sound(base+12,majorLines[winner]);
  question(lesson,'hear-the-cadence-line',slug,
    `A reference ${root} precedes three bass-and-melody pairs from ii–V–I. Which line is played by the high voice?`,
    choicesFrom(names.map(p=>sequence(...p)),winner), `The bass gives ${sequence(two,five,one)}. Sing only the upper part, ${sequence(...names[winner])}, then try the other cadence line from the lesson.`,
    clip([[[base],1],[[],0.5],...top.map((n,j)=>[[bass[j],n],j===2?2:1.5])]));
}

function minorCadence(key,i) {
  const {root,slug,base,scale} = key, [one,two,three,four,five,six,seven] = scale;
  const b3 = alter(three,-1), b6 = alter(six,-1), b7 = alter(seven,-1), lesson = 'minor-cadence';
  question(lesson,'transfer-the-flat-fifth',slug,
    `In ${root} minor a voice can stay put from the diminished fifth of ${two}ø7 to the flat ninth of ${five}7♭9. Which written note makes that connection?`,
    [b6,six,five,four], `The iiø7 stack is ${sequence(two,four,b6,one)}. Count a semitone above the dominant root ${five} to find the same ${b6} as its flat ninth.`);
  question(lesson,'voice-a-minor-six-arrival',slug,
    `The last symbol of ${two}ø7–${five}7♭9–${one}m6 specifies a minor triad plus a natural sixth. Which four pitches satisfy it?`,
    [sequence(one,b3,five,six),sequence(one,b3,five,b7),sequence(one,three,five,six),sequence(one,b3,five,b6)],
    `Use ${b3} for the minor third and ${six} for the sixth. The preceding dominant’s flat ninth, ${b6}, can move down to ${five} in a different voice.`);
  const lines = [[seven,one],[b6,five],[four,b3],[two,b3]], steps = [[11,12],[8,7],[5,3],[2,3]];
  const winner=[0,2,1,3,1,0,3,2][i], upper=steps[winner].map(n=>base+24+n);
  question(lesson,'hear-minor-resolution',slug,
    `A reference ${root} leads into the dominant flat nine and ${root}m6. Which two-note line do you hear highest above the bass when the minor cadence resolves?`,
    choicesFrom(lines.map(p=>sequence(...p)),winner), `The top voice moves ${sequence(...lines[winner])}. Play that motion alone, then restore the dominant and minor-tonic colors below it.`,
    clip([[[base],1],[[],0.5],[[base-5,base+5,base+8,base+11,upper[0]],2],[[base,base+3,base+7,base+9,upper[1]],2.5]],74));
}

// Applied dominants of ii, V and vi. The source chord is minor seventh in the home major key.
const appliedTargets = [
  {degree:1, source:5, third:0}, {degree:4, source:1, third:3}, {degree:5, source:2, third:4}
];
const compareOptions = ['Only the first pass','Only the second pass','Both passes','Neither pass'];
const comparePasses = [[true,false],[false,true],[true,true],[false,false]];

function secondary(key,i) {
  const {root,slug,base,scale} = key, lesson = 'secondary-dominants';
  const change = appliedTargets[[0,2,1,2,0,1,0,2][i]];
  const original = scale[change.third], raised = alter(original,1);
  const source = scale[change.source], target = scale[change.degree];
  question(lesson,'alter-a-diatonic-minor-chord',slug,
    `In ${root} major, turn ${source}m7 into an applied dominant for the chord on ${target}. Which pair shows the old third followed by the new third?`,
    [sequence(original,raised),sequence(raised,original),sequence(scale[(change.source+4)%7],alter(scale[(change.source+4)%7],1)),sequence(source,alter(source,1))],
    `The root, fifth and seventh can stay put. Raise ${original} to ${raised} for the major third of ${source}7, then let ${raised} rise to ${target}.`);
  const next = appliedTargets[(i+1)%3], dominant = scale[next.source]+'7', targetChord = scale[next.degree]+diatonicSuffix[next.degree];
  const chordOptions = [1,4,5,3].map(d=>scale[d]+diatonicSuffix[d]);
  question(lesson,'match-the-expected-target',slug,
    `The bridge briefly introduces ${dominant} inside ${root} major. If it resolves conventionally down a fifth to a diatonic seventh chord, what should the pianist prepare?`,
    [targetChord,...chordOptions.filter(name=>name!==targetChord)],
    `A perfect fifth below ${scale[next.source]} is ${scale[next.degree]}. The home key supplies the target’s quality, giving ${targetChord}.`);
  const winner=[0,3,1,2,1,0,2,3][i], pairs=comparePasses[winner];
  const rootMidi=base+majorSteps[change.source], targetMidi=rootMidi-7;
  const targetQuality = change.degree===4 ? [0,4,7,10] : [0,3,7,10];
  const events=[];
  for(const applied of pairs) {
    if(events.length) events.push([[],0.75]);
    const triad = applied ? [0,4,7,10] : [0,3,7,10];
    events.push(...phrase(sound(rootMidi,triad),[0.4,0.4,0.4,0.8]),[sound(targetMidi,targetQuality),1.75]);
  }
  question(lesson,'hear-the-applied-third',slug,
    `Two passes each move from a chord on ${source} to the chord on ${target} in ${root} major. In which pass does the first arpeggio have a major third, supplying the applied dominant?`,
    choicesFrom(compareOptions,winner), `Listen to the second note of each arpeggio. It is ${pairs[0]?raised:original} in pass one and ${pairs[1]?raised:original} in pass two. ${raised} makes the chord ${source}7 and leads up to ${target}.`,
    clip(events,86));
}

// Conventional chord-symbol spelling for a dominant rooted one semitone above each tonic.
const chromaticSubs = ['D♭','D','E♭','E','F','G♭','G','A♭','A','B♭','B','C'];
function substitute(key,i) {
  const {root,slug,base,scale} = key, [one,two,,four,five,six,seven]=scale;
  const sub = chromaticSubs[base%12], subThird = from(sub,2,4), subSeventh = from(sub,6,10);
  const lesson='tritone-sub', requestThird=[true,false,true,false,false,true,true,false][i];
  const counterpart = requestThird?four:seven, written = requestThird?subThird:subSeventh;
  question(lesson,'respell-the-shared-guide',slug,
    `The original ${five}7 contains ${counterpart}. When the bass changes to ${sub} for its tritone substitute, which spelling names the same key as the substitute’s ${requestThird?'third':'seventh'}?`,
    [written,requestThird?subSeventh:subThird,sub,from(sub,4,7)],
    `Stack ${sub}7 in thirds as ${sequence(sub,subThird,from(sub,4,7),subSeventh)}. Its guide-tone keys match those of ${five}7 with their third and seventh roles exchanged.`);
  const pitches=[two,four,seven,six], names=['Flat ninth','Major third','Minor seventh','Augmented fifth / flat thirteenth'];
  const semitones=[1,4,10,8], index=[1,0,3,2,0,2,1,3][i];
  question(lesson,'audit-a-held-melody',slug,
    `A melody holds ${pitches[index]} while ${five}7 is replaced by ${sub}7 on the way to ${one}. What color does that sustained piano key create over the new bass?`,
    choicesFrom(names,index), `Count ${semitones[index]} semitones above ${sub}, ignoring octave. The melody can remain fixed while the substituted root changes its meaning.`);
  const which=[2,0,1,3,0,3,2,1][i];
  const events=[];
  for(const useSub of comparePasses[which]) {
    if(events.length) events.push([[],0.6]);
    events.push([[base+2,base+17,base+24],1.15],[[base+(useSub?1:-5),base+17,base+23],1.15],
      [[base,base+16,base+23],1.7]);
  }
  question(lesson,'hear-the-chromatic-route',slug,
    `Both piano cadences land in ${root}. Which pass replaces V with the dominant whose bass sits a semitone above the tonic?`,
    choicesFrom(compareOptions,which), `The first middle bass note is ${comparePasses[which][0]?sub:five}, and the second is ${comparePasses[which][1]?sub:five}. Sing the substitute route ${sequence(two,sub,one)} and compare it with ${sequence(two,five,one)}.`,
    clip(events,94));
}

function borrowed(key,i) {
  const {root,slug,base,scale}=key, [one,two,three,four,five,six,seven]=scale;
  const flatSix=alter(six,-1), lesson='borrowed-minor-four';
  const lineChoices=[sequence(six,flatSix,five),sequence(six,four,five),sequence(five,flatSix,six),sequence(six,seven,one)];
  question(lesson,'trace-the-borrowed-degree',slug,
    `You are arranging ${four}–${four}m6–${one}. Which inner line begins on the major third of IV, falls to the minor third of iv, then falls to the fifth of I?`,
    lineChoices, `Relative to ${one}, the three notes are 6, ♭6 and 5. Play ${lineChoices[0]} without pedal and then restore the chords under it.`);
  question(lesson,'build-minor-subdominant-six',slug,
    `A score in ${one} major calls for a borrowed minor subdominant with an added natural sixth above its own root. Which voicing spells the four distinct members of ${four}m6?`,
    [sequence(four,flatSix,one,two),sequence(four,six,one,two),sequence(four,flatSix,one,alter(three,-1)),sequence(four,flatSix,one,alter(two,-1))],
    `Count from ${four}. Its minor third is ${flatSix}, its fifth is ${one}, and its major sixth is ${two}. Only one of these notes, ${flatSix}, is outside the home major scale.`);
  const which=[1,2,3,0,3,1,0,2][i], events=[];
  for(const useMinor of comparePasses[which]) {
    if(events.length) events.push([[],0.6]);
    events.push([sound(base,[5,12,17,21]),1.3],[sound(base,[5,12,14,useMinor?20:21]),1.3],[sound(base,[0,12,16,19]),2]);
  }
  question(lesson,'hear-the-minor-subdominant',slug,
    `Two three-chord phrases return to ${root} major. In which pass does the major IV change to a minor iv before the return? Listen to the highest moving note.`,
    choicesFrom(compareOptions,which), `The middle chord carries ${comparePasses[which][0]?flatSix:six} on top in pass one and ${comparePasses[which][1]?flatSix:six} in pass two. Lowering ${six} to ${flatSix} makes the fourth-degree chord minor.`,
    clip(events,85));
}

function turnaround(key,i) {
  const {root,slug,base,scale}=key, [one,two,,four,five,six]=scale, lesson='turnaround';
  const useApplied=[true,false,true,false,false,true,false,true][i];
  const symbols=[one+'maj7',six+(useApplied?'7':'m7'),two+'m7',five+'7'];
  const points=[[1,3],[2,2],[2,4],[1,1],[2,1],[1,4],[1,2],[2,3]];
  const [bar,beat]=points[i], slot=(bar-1)*2+Math.floor((beat-1)/2);
  question(lesson,'place-changes-on-the-grid',slug,
    `Loop Imaj7–${useApplied?'VI7':'vi7'}–ii7–V7 in ${one}. Give each chord two beats in two bars of 4/4, starting on beat 1. What chord sounds in bar ${bar} on beat ${beat}?`,
    choicesFrom(symbols,slot), `In this loop the slots are ${symbols.join(', ')}. Each odd-numbered beat starts a chord and the next even-numbered beat belongs to the same harmony.`);
  const raised=alter(one,1), toApplied=[false,true,true,false,true,false,false,true][i];
  const fromNote=toApplied?one:raised,toNote=toApplied?raised:one;
  question(lesson,'switch-the-six-chord',slug,
    `On the next pass through a turnaround in ${one}, change ${six}${toApplied?'m7 to '+six+'7':'7 to '+six+'m7'} without moving root, fifth or seventh. What happens to the remaining voice?`,
    [sequence(fromNote,toNote),sequence(toNote,fromNote),sequence(four,alter(four,1)),sequence(six,alter(six,-1))],
    `The quality change is entirely in the third of the chord on ${six}. ${raised} makes the dominant version and creates a leading tone into ${two}.`);
  const who=[2,3,1,0,1,2,0,3][i], names=['Imaj7','vi7','ii7','V7'];
  const sonorities=[[0,4,7,11],[-3,0,4,7],[2,5,9,12],[-5,-1,2,5]];
  const order=[0,1,2,3].map(k=>(who+k)%4);
  question(lesson,'find-your-place-in-the-loop',slug,
    `One low ${root} establishes home. Four chords then enter partway around an Imaj7–vi7–ii7–V7 loop. Which slot is the first full chord?`,
    choicesFrom(names,who), `The excerpt runs ${order.map(k=>names[k]).join(' – ')}. Sing the first bass note, ${[one,six,two,five][who]}, against the reference tonic to locate the entrance.`,
    clip([[[base],1],[[],0.6],...order.map(k=>[sound(base,sonorities[k]),1.5])],84));
}

function diminished(key,i) {
  const {root,slug,base,scale}=key, [one,two,three,four,five,six,seven]=scale;
  const sharpOne=alter(one,1),flatSeven=alter(seven,-1),lesson='diminished-passing';
  const correct = sequence(sharpOne,three,five,flatSeven);
  question(lesson,'spell-a-chromatic-connector',slug,
    `Put a fully diminished seventh above the middle bass note in ${sequence(one,sharpOne,two)}. Which root-position spelling gives that passing chord?`,
    [correct,sequence(sharpOne,three,five,seven),sequence(sharpOne,alter(three,1),five,flatSeven),sequence(sharpOne,three,alter(five,1),flatSeven)],
    `Build three minor thirds in succession from ${sharpOne}. They give ${correct}, with the top note nine semitones above the root.`);
  question(lesson,'infer-the-rootless-dominant',slug,
    `Your right hand holds ${correct}. Which bass pitch turns those four upper notes into the conventional V7♭9 of the coming ${two}m chord?`,
    [six,one,alter(three,-1),alter(four,1)],
    `The dominant of ${two} is ${six}. Relative to that bass, the four upper tones act as 3, 5, ♭7 and ♭9. The upcoming target determines which root to add.`);
  const lines=[[seven,flatSeven,six],[five,five,four],[three,three,two],[one,sharpOne,two]];
  const offsets=[[11,10,9],[7,7,5],[4,4,2],[0,1,2]], win=[0,2,1,3,1,0,3,2][i];
  const chords=[[0,4,7,11],[1,4,7,10],[2,5,9,12]], events=chords.map((c,k)=>[
    [...sound(base,c),base+24+offsets[win][k]],k===2?2.2:1.5]);
  question(lesson,'hear-a-line-through-diminished',slug,
    `Listen above the bass as ${one}maj7 passes through ${sharpOne}°7 to ${two}m7. Which notes are played by the highest voice?`,
    choicesFrom(lines.map(p=>sequence(...p)),win), `The bass rises in two semitones, while the top spells ${sequence(...lines[win])}. Compare the top note of each block chord with the reference ${one}.`,
    clip([[[base],1],[[],0.5],...events],79));
}

for(const [author, roots] of [
  [sevenths,basicRoots], [thirds,basicRoots], [diatonic,colorRoots], [inversions,basicRoots],
  [symbols,colorRoots], [transpose,basicRoots], [echo,basicRoots], [majorCadence,colorRoots],
  [minorCadence,minorRoots], [secondary,basicRoots], [substitute,colorRoots], [borrowed,basicRoots],
  [turnaround,colorRoots], [diminished,basicRoots]
]) {
  roots.forEach((root,i)=>author(keyOf(root),i));
}
