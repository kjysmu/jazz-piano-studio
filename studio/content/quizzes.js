// Original practice questions. The references cover the concepts used to write these studies.
// Chord construction, voicings, substitutions, improvisation and swing:
// https://viva.pressbooks.pub/openmusictheory/part/jazz/
// Keyboard spacing and guide tones:
// https://online.berklee.edu/takenote/basic-piano-voicing-techniques/
// Ensemble vocabulary, forms, introductions and endings:
// https://www.jazzinamerica.org/pdf/11/handout2.pdf

import { makeQuestion } from './study-question.js';
import { scoreQuestions } from './score-questions.js';
import { comparisonQuestions } from './compare-takes.js';
import { checkInQuestions } from './check-in.js';
import { foundationsHarmony } from './foundations-harmony.js';
import { voicingsImprovisation } from './voicings-improvisation.js';
import { rhythmRepertoire } from './rhythm-repertoire.js';

export const questions = [];

function add(track, slug, prompt, options, explanation, audio) {
  questions.push(makeQuestion(`${track}-${slug}`, track, prompt, options, explanation, audio));
}

function study(track, ...items) {
  for (const item of items) add(track, ...item);
}

function clip(bpm, pairs) {
  return { bpm, events: pairs.map(([notes, beats]) => ({ notes, beats })) };
}

function line(notes, beats = 1) {
  return notes.map(note => [[note], beats]);
}

study('foundations',
  ['one-key-change', 'You hold C–E–G–B. Which single move turns this into C7?',
    ['Lower B to B♭', 'Lower E to E♭', 'Raise G to G♯', 'Raise B to C'],
    'Keep the major triad C–E–G. A dominant seventh adds B♭, a minor seventh above C.'],
  ['slash-bass', 'A chart shows F/A. If you are playing solo piano, which pitch belongs at the bottom?',
    ['A', 'F', 'C', 'E'],
    'Read the letter after the slash as the bass. F and C can sit above A to complete the F-major triad.'],
  ['add-nine', 'Which set of notes contains exactly the chord tones named by Cadd9?',
    ['C–E–G–D', 'C–E–G–B♭–D', 'C–E–G–B–D', 'C–F–G–D'],
    'An added ninth places D alongside the C-major triad. The ordinary C9 symbol also implies B♭.'],
  ['half-diminished-symbol', 'A bassist calls “E half-diminished.” Which chord symbol should you pencil in?',
    ['Em7♭5', 'Edim7', 'Em(maj7)', 'E7♭9'],
    'E–G–B♭–D contains a diminished triad and a minor seventh. A fully diminished seventh would use D♭.'],
  ['adjacent-white-keys', 'Playing upward from B3, which white key is exactly one semitone away?',
    ['C4', 'D4', 'A3', 'E4'],
    'B and C are neighbors with no intervening black key. The octave number changes at C.'],
  ['enharmonic', 'The trumpet part calls a pitch F♯4 and your piano part calls it G♭4. On an equal-tempered piano, what will you play?',
    ['The same key', 'Two keys a semitone apart', 'The same letter name in two octaves', 'Two adjacent white keys'],
    'A raised F and a lowered G land on the same piano key. The spelling tells you something about each note’s musical role.'],
  ['minor-major', 'Which note distinguishes Cm(maj7) from Cm7 if the triad stays C–E♭–G?',
    ['B natural', 'B♭', 'D♭', 'A natural'],
    'The m describes the minor triad. The parenthesized maj7 asks for a major seventh, B natural.'],
  ['suspended-third', 'You want the written Csus4 to resolve to C major by moving one finger. Which motion does that?',
    ['F down to E', 'C down to B', 'G up to A', 'F up to G'],
    'The suspended fourth occupies the third’s place. Moving F down a semitone gives C–E–G.'],
  ['inversion-ear', 'The recording contains the same C-major triad twice. What changes in the second attack?',
    ['E moves into the bass', 'The triad turns minor', 'A seventh is added', 'The whole chord rises an octave'],
    'The first chord is C4–E4–G4. The second places E3 below G3 and C4. The chord quality survives the inversion.',
    clip(78, [[[60,64,67],2], [[],0.5], [[52,55,60],2]])],
  ['octave-by-ear', 'Listen to the two notes. What interval separates them?',
    ['An octave', 'A perfect fifth', 'A minor third', 'A semitone'],
    'The second B sits twelve semitones above the first B. Sing the first note again while the second sounds.',
    clip(84, line([59,71],1.5))],
  ['thirds-stack', 'A teacher asks you to stack diatonic thirds in C major starting on B. What four notes will you play?',
    ['B–D–F–A', 'B–D–F♯–A', 'B–C–D–E', 'B–E–A–D'],
    'Skip one letter at a time within the key. The result is Bm7♭5, the seventh chord built on scale degree 7.'],
  ['relative-sixth', 'Your right hand holds C–E–G–A. Which bass note makes those four pitches read as Am7 in root position?',
    ['A', 'C', 'E', 'G'],
    'A in the bass gives A–C–E–G when reordered in thirds. A C bass can suggest C6 from the same pitch collection.'],
  ['compound-interval', 'Relative to C4, what is D5 called when you retain the octave in the interval name?',
    ['A major ninth', 'A major sixth', 'A major seventh', 'A perfect eleventh'],
    'Count up eight letter names to C5 and one more to D5. The ninth spans fourteen semitones.'],
  ['triad-contrast', 'The two chords share a root and a fifth. Which part of the triad changes in the clip?',
    ['The major third drops to a minor third', 'The minor third rises to a major third', 'The fifth rises by a semitone', 'The root drops by a whole tone'],
    'Listen to the middle voice. A moves down to A♭ over the repeated F and C.',
    clip(80, [[[53,57,60],2], [[],0.5], [[53,56,60],2]])]
);

study('harmony',
  ['borrowed-flat-six', 'During a tune in C major you hear A♭maj7 before G7. Which parallel scale contains all four notes of A♭maj7?',
    ['C natural minor', 'C major', 'C Lydian', 'C whole tone'],
    'A♭–C–E♭–G all occur in C natural minor. Borrowing this chord introduces a flat sixth-degree root into C major.'],
  ['backdoor', 'What name fits Fm7–B♭7–Cmaj7 when C is home?',
    ['A backdoor cadence', 'A minor ii–V–i in C', 'A circle of four dominant sevenths', 'A tonic pedal'],
    'The ivm7–♭VII7 pair reaches I by a different bass route from Dm7–G7. F and A♭ in B♭7 can fall by semitone to E and G in Cmaj7.'],
  ['suspended-dominant', 'Over a G bass, the upper voices change from F–A–C to F–A–B. Which harmonic motion do you hear?',
    ['G9sus4 resolving to G9', 'Gm7 changing to Gmaj7', 'G7 resolving to C major', 'G6 changing to Gm6'],
    'C is the suspended fourth above G. Its descent to B supplies the dominant chord’s major third while F and A stay.'],
  ['blues-tonic', 'The first chord of a blues in F is F7 and feels settled. Which distinction helps explain this?',
    ['Chord quality and harmonic function can differ', 'Every seventh chord must resolve immediately', 'F7 contains the F-major leading tone E', 'A blues cannot have a tonic'],
    'F–A–C–E♭ has dominant-seventh quality. In this blues the chord serves as home, so the form gives it tonic function.'],
  ['tonicization', 'A tune in C briefly runs A7–Dm7–G7–Cmaj7. What is the job of A7?',
    ['It tonicizes Dm7 as V7/ii', 'It acts as the diatonic vi7', 'It is a tritone substitute for G7', 'It turns C into a minor tonic'],
    'A lies a fifth above D. Its C♯ creates a leading tone to D before the music continues to the original key’s cadence.'],
  ['passing-diminished', 'In Cmaj7–C♯dim7–Dm7, what does the middle chord do to the bass line?',
    ['It fills the whole step C to D chromatically', 'It keeps C in the bass throughout', 'It sends the bass around a whole-tone scale', 'It inserts a tritone between C and D'],
    'C–C♯–D is a three-note chromatic ascent. The diminished seventh gives the connecting C♯ a supporting harmony.'],
  ['deceptive', 'In C major, which bass arrival gives G7 a deceptive resolution to vi?',
    ['A under Am', 'C under C', 'F under F', 'D under Dm'],
    'B can still rise to C and F can still fall to E. A in the bass changes the destination to the relative minor triad.'],
  ['symmetric-dim', 'Why can Bdim7 be respelled as Ddim7 on an equal-tempered piano?',
    ['Stacking minor thirds makes its pitch classes repeat every three semitones', 'All of its notes lie a perfect fourth apart', 'Changing the root removes its seventh', 'The two roots are enharmonic spellings'],
    'B–D–F–A♭ and D–F–A♭–C♭ use the same four keys. Their spellings can point toward different resolutions.'],
  ['pedal', 'The bassist holds D while the pianist alternates Dm7 and C/D. What stays fixed through both sonorities?',
    ['A pedal point on D', 'A C-major triad in every upper voice', 'A major third above D', 'The entire pitch collection'],
    'A pedal is a sustained or repeated pitch under changing harmony. Here the bass holds D while the upper notes move.'],
  ['harmonic-rhythm', 'One chorus uses one chord per bar. The next uses two chords per bar at the same tempo. What became faster?',
    ['The harmonic rhythm', 'The quarter-note pulse', 'The time signature', 'The swing ratio'],
    'Harmonic rhythm measures how often the harmony changes. The drummer can keep exactly the same quarter-note tempo.'],
  ['secondary-chain', 'A bridge goes E7–A7–D7–G7 before a C-major section. How do consecutive roots move?',
    ['Up a perfect fourth or down a perfect fifth', 'Up a minor third', 'Down a semitone', 'Up a whole tone'],
    'E leads to A, A to D and D to G. Each dominant points toward the next root, and G prepares C.'],
  ['minor-cadence', 'Which progression supplies a half-diminished predominant and a major-third dominant before D minor?',
    ['Em7♭5–A7–Dm', 'Em7–Am7–Dmaj7', 'Emaj7–Amaj7–Dm', 'Gm7–C7–Fmaj7'],
    'E–G–B♭–D sets up A7. C♯ in A7 leads into D, giving the minor tonic a clear arrival.'],
  ['dominant-resolution-ear', 'Listen for the bass and the upper voices. Where does the second chord take the first?',
    ['From a dominant seventh to its major tonic', 'From a major tonic to its minor subdominant', 'From a minor triad to its parallel major', 'From a major seventh to a whole-tone cluster'],
    'The bass moves from G to C and the dominant tritone B–F settles into C–E.',
    clip(76, [[[43,53,59,62],2], [[],0.25], [[48,52,60,64],2.5]])],
  ['tritone-members', 'Which two notes form the tritone that G7 and D♭7 share on the piano?',
    ['B (C♭) and F', 'G and D♭', 'B♭ and E', 'D and A♭'],
    'G7 uses B and F as third and seventh. D♭7 uses F and C♭. On the keyboard the guide tones exchange roles.']
);

study('voicings',
  ['drop-two', 'Start with C4–E4–G4–B4, bottom to top. What is the result of drop 2?',
    ['G3–C4–E4–B4', 'E3–C4–G4–B4', 'B3–C4–E4–G4', 'C3–E4–G4–B4'],
    'Count down from the top of the original close voicing. G4 is second from the top, so move just that voice to G3.'],
  ['left-hand-economy', 'Your right hand plays F4 and C5 over Dm7. Which move gives G7 its two guide tones with the smallest motion?',
    ['Hold F4 and lower C5 to B4', 'Raise F4 to G4 and hold C5', 'Lower both notes by a whole tone', 'Raise both notes by a minor third'],
    'F changes role from Dm7’s third to G7’s seventh. B is G7’s third and sits a semitone below C.'],
  ['bass-spacing', 'A low, close-position chord is masking the bassist. You want to keep the upper color. What adjustment addresses the register problem?',
    ['Move the close cluster up and leave more space above the bass', 'Add more adjacent notes below middle C', 'Double each low note a semitone higher', 'Sustain the low cluster through every change'],
    'Try the root alone low down, then put the third, seventh and color tones in a clearer middle register. Compare both versions with the bass line.'],
  ['upper-structure', 'A D-major triad sits over C7 guide tones. What are D, F♯ and A relative to C?',
    ['9, ♯11 and 13', '♭9, 11 and ♭13', '1, 3 and 5', '♯9, 5 and 7'],
    'The upper triad supplies three extensions. The lower E and B♭ still identify the dominant quality.'],
  ['rootless-identity', 'E3–G3–B3–D4 sounds over a C bass. Which C-rooted chord does the combined sound spell?',
    ['Cmaj9', 'C9', 'Cm9', 'C7♭9'],
    'The upper notes give 3, 5, 7 and 9 of C. B natural distinguishes the major seventh from the B♭ in C9.'],
  ['quartal-test', 'Which low-to-high voicing consists entirely of perfect fourths?',
    ['E–A–D–G', 'E–G–B–D', 'E–B–F♯–C♯', 'E–F–A–C'],
    'E up to A, A up to D, and D up to G each span five semitones. Play the stack against different bass notes to hear its changing color.'],
  ['melody-on-top', 'The head holds B♭4 over C7. Which three-note chord keeps that melody uppermost and includes the third and seventh?',
    ['C3–E4–B♭4', 'C3–B♭4–E5', 'C3–F4–B♭4', 'C3–E4–B4'],
    'E supplies the third and B♭ supplies both melody and seventh. Putting E5 above B♭4 would change the top line.'],
  ['guide-tone-pair', 'The bassist plays G and your right hand can take just two notes. Which pair supplies both guide tones of G7?',
    ['B and F', 'G and D', 'A and E', 'C and G'],
    'B gives the major third and F the minor seventh. The bass already supplies G, so three pitches across the ensemble establish the chord.'],
  ['color-change', 'Keep the root, third and seventh of G7 fixed. Which move changes a natural 13 into a ♭13?',
    ['E down to E♭', 'A down to A♭', 'D up to D♯', 'B down to B♭'],
    'The thirteenth has the pitch class of the sixth. Count G–A–B–C–D–E, then lower E by one semitone.'],
  ['small-hand', 'A written left-hand voicing spans a tenth that you cannot reach. You need a simultaneous attack. Which edit preserves every pitch?',
    ['Give the highest note to the right hand at the same instant', 'Roll all the notes from bottom to top', 'Omit the highest note', 'Lower the highest note an octave'],
    'Redistributing a voice between the hands can preserve pitch, register and timing. First check that the right hand can still play the melody.'],
  ['omit-fifth', 'You have room for just three pitches on a plain B♭7 chord in solo piano. Which set preserves root and both guide tones?',
    ['B♭–D–A♭', 'B♭–F–A♭', 'B♭–D–F', 'D–F–A♭'],
    'The unaltered fifth is the easiest pitch to leave out here. D and A♭ still tell the listener which seventh-chord quality is sounding.'],
  ['common-top', 'Which upper note can stay at exactly the same pitch through Fmaj7 and Dm7, serving as the major seventh of F and the ninth of D?',
    ['E', 'A', 'C', 'G'],
    'Try holding E4 while changing the bass from F to D. The sustained note changes its harmonic role without moving.'],
  ['register-by-ear', 'The same chord is voiced twice. Compare the two outer voices. Which stays at the same pitch?',
    ['The top voice', 'The bottom voice', 'Every voice', 'No voice'],
    'B4 remains on top. The lower three voices move from C4–E4–G4 to G3–C4–E4.',
    clip(74, [[[60,64,67,71],2], [[],0.5], [[55,60,64,71],2]])],
  ['fingering-common-tone', 'Your top line should descend E5–E♭5–D5. Which voicing order gives those notes the melody?',
    ['Cmaj7 with E5 on top, Cm7 with E♭5 on top, G7 with D5 on top', 'Three chords with G5 on top', 'The pitches E3–E♭3–D3 under a fixed G5', 'Three root-position triads with a fixed C6 above them'],
    'A voicing’s top voice is usually the most exposed. Choose inversions that put the desired melody above the supporting pitches.']
);

study('rhythm',
  ['offbeat-tie', 'A chord begins on the “and” of 4 and is tied across beat 1. What should your hands do on beat 1?',
    ['Keep holding the chord', 'Strike the chord again', 'Repeat just its bass note', 'Insert a quarter rest'],
    'The offbeat supplies the attack. A tie extends its duration across the bar line, so the downbeat passes without another attack.'],
  ['swing-rate', 'The band moves from a medium swing to a very fast swing. Which listening habit helps your eighth notes fit?',
    ['Match the subdivision you hear in the rhythm section', 'Keep an exact 2:1 ratio at every tempo', 'Play a dotted eighth and sixteenth at every tempo', 'Put every second eighth exactly on the next beat'],
    'Swing placement changes with tempo, musicians and phrasing. Listen to the ride pattern and sing the line at the new tempo before playing.'],
  ['backbeat', 'You tap the conventional backbeat in a bar of 4/4. Which beats get the taps?',
    ['2 and 4', '1 and 3', '1 and 2', '3 and 4'],
    'Count all four quarter-note beats. The backbeat emphasizes the second and fourth, leaving space between the taps.'],
  ['quarter-triplet', 'You space three equally timed attacks across two quarter-note beats. Which written grouping fits that span?',
    ['A quarter-note triplet', 'An eighth-note triplet', 'Three ordinary quarter notes', 'A pair of dotted quarters'],
    'Three triplet quarters occupy the duration of two ordinary quarters. An eighth-note triplet fits inside one quarter-note beat.'],
  ['charleston', 'A Charleston-style comping figure attacks on beat 1 and the “and” of 2. In straight eighth-note units, how far apart are the attacks?',
    ['Three eighth-note units', 'Two eighth-note units', 'Four eighth-note units', 'Five eighth-note units'],
    'Count 1, and, 2, and. The second attack lands three eighth-note steps after the first. In swing, its physical placement follows the feel.'],
  ['bossa-subdivision', 'The chart changes from medium swing to a bossa nova with straight eighths. Which adjustment matches the new marking?',
    ['Divide the quarter into two equal eighths', 'Turn every eighth pair into a triplet', 'Reduce each bar of four beats to three', 'Automatically double the quarter-note tempo'],
    'Bossa nova can remain syncopated over an even eighth-note grid. Keep the pulse and change how the smaller notes sit inside it.'],
  ['rest-space', 'A soloist leaves a two-beat gap after a long phrase. Which comping response leaves room for the next entrance?',
    ['A short answer followed by silence', 'A continuous run that crosses the entrance', 'A repeated chord on every subdivision from now on', 'A new downbeat half a beat early'],
    'A short response can acknowledge the phrase and release before the next one. Try hearing the soloist’s breath as part of the accompaniment.'],
  ['half-note-click', 'At quarter note = 120, a metronome clicks only on beats 2 and 4. How many quarter beats separate successive clicks?',
    ['Two', 'One', 'Three', 'Four'],
    'From beat 2 to beat 4 takes two quarter notes. The same interval separates beat 4 from beat 2 of the next bar.'],
  ['same-tempo-double', 'A solo moves from quarter notes to eighth notes while the drummer keeps the same pulse. What has doubled?',
    ['The solo’s attack rate, if all subdivisions are played', 'The number of beats in each bar', 'The duration of a chorus in seconds', 'The tempo indicated by the drummer’s quarters'],
    'Two eighth-note attacks can occupy the time of one quarter note. The underlying beat can continue unchanged.'],
  ['three-over-four', 'You accent every third straight eighth note while the band stays in 4/4. What happens when you cross the first bar line?',
    ['The accent pattern shifts against the bar', 'The next accent must land on beat 1', 'The band has automatically changed to 3/4', 'All eight subdivisions are now triplets'],
    'A 4/4 bar contains eight eighths. The third group of three crosses the bar line, so its accents move relative to the quarters.'],
  ['late-entry', 'Your left hand repeatedly comes in early after a rest. Which exercise directly checks the entrance against the pulse?',
    ['Count subdivisions through the rest and clap just the entrance with a click', 'Practice the voicing once without counting', 'Hold the pedal for the whole chorus', 'Transpose the chord up an octave without tapping'],
    'The rest occupies measured time. Keeping the subdivision going through the silence gives the attack a precise place.'],
  ['metric-modulation', 'At quarter note = 90, an old triplet eighth becomes the new straight eighth. What is the new quarter-note tempo?',
    ['135 BPM', '60 BPM', '90 BPM', '180 BPM'],
    'Three old triplet eighths fit in one old quarter. A new quarter lasts two of those units, so it goes by 3/2 as fast.'],
  ['audible-subdivision', 'The low notes mark four equal beats. What happens to the pairs of higher notes as the clip continues?',
    ['The first two pairs are even, then the second note of each pair arrives later', 'All four pairs are identical straight eighths', 'The high notes stop after two beats', 'The pulse doubles as the high notes get shorter'],
    'Each quarter stays the same length. In the last two pairs, the second high note arrives two thirds of the way through the beat.',
    clip(78, [
      [[48,72],0.5], [[74],0.5], [[48,72],0.5], [[74],0.5],
      [[48,72],2/3], [[74],1/3], [[48,72],2/3], [[74],1/3]
    ])],
  ['comping-interlock', 'In a quartet, guitar and piano repeatedly hit the same dense rhythms. What change lets both compers keep playing with clearer attacks?',
    ['Agree on alternating spaces and contrasting registers', 'Have both compers double every attack in the lowest register', 'Remove the rests from both parts', 'Play the same dense figure louder on both instruments'],
    'Agree on a small experiment, such as piano answering the guitar’s gaps. Listen back to see whether you can hear both parts and the soloist.'],
  ['pickup-count', 'A one-eighth pickup leads into bar 1. In straight 4/4, where does the pickup fall in the count-in bar?',
    ['On the “and” of 4', 'On beat 4', 'On the “and” of 3', 'On beat 1 of the new bar'],
    'Work backward by one eighth note from the new downbeat. That lands halfway between beat 4 and beat 1.']
);

study('improvisation',
  ['short-enclosure', 'Over Cmaj7 you play F–D♯–E. What makes the first two notes an enclosure of E?',
    ['They approach E from a semitone above and a semitone below', 'They both approach E from below', 'They spell a complete C-major triad', 'They establish a new key of F major'],
    'Play the destination E first. F and D♯ circle it from opposite sides, and the final E gives both approach notes a destination.'],
  ['motivic-rhythm', 'You want a second phrase to sound related to the first while changing all its pitches. What can you keep?',
    ['Its distinctive rhythm and rests', 'Its original pitches and octaves', 'The original pitches in reversed order', 'Every original interval at the same pitch level'],
    'Tap the first phrase away from the keyboard. A listener can recognize that rhythmic outline when it returns on new notes.'],
  ['augmentation', 'A motif uses an eighth, an eighth and a quarter. You repeat it with every duration doubled. Which durations result?',
    ['Quarter, quarter, half', 'Quarter, eighth, quarter', 'Sixteenth, sixteenth, eighth', 'Half, quarter, eighth'],
    'Rhythmic augmentation stretches the motif proportionally. The relative short–short–long shape survives.'],
  ['call-and-response', 'You improvise a two-bar question that rises and stops. Which design gives the next two bars a clear answering role?',
    ['Echo part of its rhythm and finish with a descending resolution', 'Begin an unrelated scale before the question ends and never pause', 'Repeat a two-octave exercise with a new tempo', 'Play only the bass roots for all remaining choruses'],
    'An answer becomes audible when something familiar returns and something changes. Try the ending on a chord tone and leave a gap.'],
  ['transcribe-articulation', 'You have found the correct pitches of a two-beat recorded lick, but your version still sounds different. What comparison gives more information?',
    ['Sing with the recording and compare attack placement, accents and note lengths', 'Check only the key signature', 'Transpose it immediately through twelve keys without listening again', 'Replace all note lengths with equal quarters'],
    'Jazz phrasing lives partly in timing and articulation. Isolate two beats and alternate the recording with your own imitation.'],
  ['single-note', 'You limit a chorus to one pitch to work on phrasing. Which musical choices are still available?',
    ['Rhythm, articulation, dynamics and rests', 'Only transposition', 'Only chord substitutions', 'Only interval size'],
    'Try a short note after a rest, then a longer answer on the same pitch. A listener can hear distinct phrases even on one piano key.'],
  ['dorian-six', 'You hear a long Dm7 vamp and are asked to bring out the sound of D Dorian rather than D natural minor. Which note does that most directly?',
    ['B natural', 'B♭', 'F natural', 'C natural'],
    'Both scales contain D, F and C. The natural sixth B gives D Dorian a different color from the B♭ in D natural minor.'],
  ['blues-passing', 'A line on a C blues goes F–F♯–G. Which scale degrees does that fragment trace?',
    ['4–♯4–5', '1–♭3–4', '5–♭7–1', '2–3–♯4'],
    'F and G are a whole step apart. F♯ divides the space into two semitones and gives the phrase a chromatic blues inflection.'],
  ['target-through-change', 'You hold F over G7. Which note a semitone below it becomes the third when Cmaj7 arrives?',
    ['E', 'E♭', 'D', 'G'],
    'F is the dominant seventh. Its small downward move reaches E, an identifying chord tone at the new tonic.'],
  ['flat-nine-resolution', 'An A♭ in your line is a ♭9 above G7. Which downward semitone resolution makes it a chord tone of C major?',
    ['G', 'F', 'A', 'E'],
    'A♭ is one piano key above G. Over the arriving C chord, G becomes the fifth.'],
  ['approach-vs-passing', 'In a C-major line E–F–E, what does F do when E is the stable chord tone?',
    ['It acts as an upper neighbor', 'It passes between two different chord tones', 'It supplies the root', 'It outlines a downward arpeggio'],
    'The line steps away from E and returns to the very same note. A passing note would connect different destinations, as in E–F–G.'],
  ['sequence-ear', 'Listen to the two three-note phrases separated by silence. What did the second phrase preserve?',
    ['The intervals and rhythm, beginning a whole tone higher', 'The first pitch only, with all intervals inverted', 'Every pitch in reverse order', 'The original pitches at double speed'],
    'The first line rises C–D–E. The second rises D–E–F♯ with the same two whole steps and the same rhythm.',
    clip(86, [...line([60,62],0.5), [[64],1], [[],1], ...line([62,64],0.5), [[66],1]])],
  ['chord-tone-solo', 'You are restricting your first chorus to chord tones. Which four-note line obeys that rule over Fm7?',
    ['A♭–F–E♭–C', 'G–F–E♭–C', 'A–F–E♭–C', 'A♭–F–E–C'],
    'Reorder the Fm7 chord as F–A♭–C–E♭. An arpeggio can start on any of its members and can change direction.'],
  ['learn-a-lick', 'You can play a transcribed line only in its original key. Which step prepares you to use it over another ii–V?',
    ['Identify its chord-tone targets, then sing and reconstruct those roles in the new key', 'Move only the left-hand chords and retain every original melody pitch', 'Memorize the title without playing the line', 'Double the tempo before finding the new guide tones'],
    'Name where the phrase starts and lands against the harmony. Translate those landmarks first, then connect them with the original rhythm.']
);

study('repertoire',
  ['head-out', 'At the end of the last solo, the leader calls “head out.” What should the band play?',
    ['The tune’s composed theme again', 'Only the bridge forever', 'A fresh solo chorus for each player', 'The introduction in reverse'],
    'Head out signals the return of the melody after the solo section. Follow the agreed ending when the theme finishes.'],
  ['one-chorus', 'A pianist takes one chorus on a 32-bar tune, with no added measures. How many bars of improvisation is that?',
    ['32', '8', '16', '64'],
    'In jazz, one chorus often means one complete trip through the form. The same instruction would cover twelve bars on a twelve-bar blues.'],
  ['aaba-bridge', 'Four eight-bar sections make an AABA tune. On which bar does the bridge start?',
    ['17', '9', '25', '33'],
    'The first A occupies bars 1–8 and the second bars 9–16. B begins on 17 and the final A arrives on 25.'],
  ['abac', 'You have learned the A and B sections of an eight-bars-per-section ABAC tune. Which section follows the returning A?',
    ['C', 'B', 'A again', 'The first ending of B'],
    'ABAC returns to A for its third section. The last eight bars supply a different continuation or ending.'],
  ['jazz-blues-landmark', 'Your chart is a basic twelve-bar blues with four bars of I7 before IV7. You have just finished bar 4. What landmark comes next?',
    ['The IV7 chord at bar 5', 'The turnaround in bar 12', 'The top of a new chorus', 'The bridge of an AABA form'],
    'Count the form in three four-bar spans. The change at bar 5 announces the middle span, even when a more elaborate arrangement decorates it.'],
  ['first-second', 'A repeated eight-bar passage has alternate endings. On the second pass, what do you do when you reach the first-ending bracket?',
    ['Skip the first ending and take the second ending', 'Play both endings in sequence', 'Always play the first ending again', 'Return to the beginning before either ending'],
    'The brackets give different exits for successive passes. Mark the approach to the second ending before the band counts off.'],
  ['ds-coda', 'Your chart says “D.S. al Coda.” What is the intended route?',
    ['Return to the sign, continue to the coda cue, then jump to the coda', 'Return to the beginning and stop at the sign', 'Play the coda first, then start the tune', 'Repeat only the measure with the sign'],
    'D.S. means dal segno, from the sign. Find the sign, the To Coda instruction and the coda destination before performing.'],
  ['trading-fours', 'A pianist and drummer trade fours for one 32-bar chorus, starting with piano. How many separate four-bar piano turns are there?',
    ['Four', 'Two', 'Eight', 'Sixteen'],
    'Eight four-bar turns fit in 32 bars. The piano takes turns 1, 3, 5 and 7 while the form continues underneath the drums.'],
  ['vamp', 'The singer asks you to repeat a two-bar introduction until the nod. Which instruction fits the chart?',
    ['Vamp until cue', 'D.C. al Fine', 'Head twice and stop', 'Play a through-composed coda'],
    'A vamp can repeat for an open-ended number of cycles. Agree on the entrance point so the nod leads cleanly into the head.'],
  ['tag', 'At the ending, the leader asks for the last two bars three times. What is this device called?',
    ['A tag ending', 'A key signature', 'A bridge', 'A head arrangement of the entire tune'],
    'The tag repeats a closing fragment. Decide which pass gets the sustained final chord so everyone releases together.'],
  ['lead-sheet', 'A lead sheet has a single melody staff and chord symbols. What part typically still needs a pianist’s decision?',
    ['Voicings, accompaniment rhythm and register', 'The printed melody’s literal pitches', 'The printed key signature', 'The order of the printed measures before any repeats'],
    'The symbols name the harmony and leave room to choose how to play it. The melody and ensemble texture can guide those choices.'],
  ['bridge-cycle', 'On a common B♭ rhythm-changes bridge, there are two bars each of D7, G7, C7 and F7. Which chord starts the bridge’s fifth bar?',
    ['C7', 'D7', 'G7', 'F7'],
    'D7 covers bars 1–2 of the bridge and G7 covers 3–4. C7 takes 5–6, setting up the F7 that points back to B♭.'],
  ['final-turnaround', 'Your chart marks a turnaround on repeats and a sustained tonic on the last pass. What should change on the final chorus?',
    ['Take the sustained tonic as the written ending', 'Keep cycling the turnaround until another solo begins', 'Skip the final section entirely', 'Change the tonic to its tritone substitute'],
    'A turnaround prepares another trip through the form. The last-pass instruction gives this performance a definite landing.'],
  ['pickup-not-counted', 'An arrangement has a one-beat pickup, a complete 32-bar head and a two-bar coda. When charting solo form, which length should you use if the solos follow only the head’s changes?',
    ['32 bars', '34 bars', '35 bars', '31 bars'],
    'The solo form follows the recurring harmonic cycle. The separate pickup and coda belong to the arrangement’s entrance and exit.'],
  ['difference-between-charts', 'Two lead sheets for the same tune use different changes in bars 7–8. How do you establish a common version at rehearsal?',
    ['Play both versions under the melody, choose one and mark the bars for everyone', 'Have each player choose a version independently during each chorus', 'Treat whichever chart has more extensions as definitive', 'Ignore the melody and vote on the longest chord names'],
    'A standard can circulate with alternate harmonizations. Agreeing on the change and hearing it with the tune helps the band make the same turn.'],
  ['landmark-return', 'You lose track during a solo. You recognize the band starting the bridge of an eight-bars-per-section AABA form. Which plan gets you back in?',
    ['Count the eight bridge bars and prepare the final A', 'Wait sixteen bridge bars before entering', 'Begin the first A immediately over the bridge', 'Assume the next section must be another B'],
    'A known structural landmark lets you recover the form. Hear the bridge’s last cadence and bring the melody or comping back at A.'],
  ['blues-trading-top', 'Piano and drums alternate four-bar turns through two twelve-bar blues choruses. Piano starts. Who starts the second chorus if the turns continue uninterrupted?',
    ['Drums', 'Piano', 'Both players get a new four-bar turn', 'Neither player, because the form pauses'],
    'Three four-bar turns fit in each chorus. The first three are piano, drums, piano, so the drums bring in the top of the next chorus.'],
  ['singer-transposition', 'A vocalist moves a song from F major down a minor third to D major. How should the old Gm7–C7–Fmaj7 cadence be called?',
    ['Em7–A7–Dmaj7', 'Am7–D7–Gmaj7', 'F♯m7–B7–Emaj7', 'Gm7–C7–Dmaj7'],
    'Carry each root down three semitones and retain its chord quality. The ii–V–I function and the singer’s relationship to the chords both survive.'],
  ['ensemble-countoff', 'A chart has a two-beat melody pickup beginning on beat 3 of the count-in bar. How can the pianist cue the band at the chosen tempo?',
    ['Establish the pulse and give beats 1 and 2 before the pickup enters on 3', 'Count four full beats of that bar and put the pickup on the next downbeat', 'Play the pickup before agreeing on tempo', 'Enter on beat 4 with both pickup notes together'],
    'The pickup occupies beats 3 and 4 before the first full bar. Establishing the pulse lets the group hear precisely where the written tune starts.']
);

// Use diatonic spellings from the actual written key, including E♯ in F♯ major.
const majorKeys = [
  ['c', 'C D E F G A B'], ['d-flat', 'D♭ E♭ F G♭ A♭ B♭ C'],
  ['d', 'D E F♯ G A B C♯'], ['e-flat', 'E♭ F G A♭ B♭ C D'],
  ['e', 'E F♯ G♯ A B C♯ D♯'], ['f', 'F G A B♭ C D E'],
  ['f-sharp', 'F♯ G♯ A♯ B C♯ D♯ E♯'], ['g', 'G A B C D E F♯'],
  ['a-flat', 'A♭ B♭ C D♭ E♭ F G'], ['a', 'A B C♯ D E F♯ G♯'],
  ['b-flat', 'B♭ C D E♭ F G A'], ['b', 'B C♯ D♯ E F♯ G♯ A♯']
].map(([slug, scale], pc) => ({ slug, pc, notes: scale.split(' ') }));

function accidental(note) {
  let distance = 0;
  for (const mark of note.slice(1)) distance += mark === '♯' ? 1 : -1;
  return distance;
}

function alter(note, semitones) {
  const amount = accidental(note) + semitones;
  return note[0] + (amount < 0 ? '♭' : '♯').repeat(Math.abs(amount));
}

const naturals = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
function inOctave(note, midi) {
  const octave = (midi - naturals[note[0]] - accidental(note)) / 12 - 1;
  return `${note}${octave}`;
}

function tones(...names) {
  return names.join('–');
}

const intervals = [
  ['Major third', 4], ['Perfect fourth', 5], ['Minor third', 3], ['Perfect fifth', 7],
  ['Major sixth', 9], ['Minor seventh', 10], ['Major second', 2], ['Tritone', 6]
];
const seventhQualities = [
  ['Major seventh', [0,4,7,11], 'a major third, perfect fifth and major seventh'],
  ['Minor seventh', [0,3,7,10], 'a minor third, perfect fifth and minor seventh'],
  ['Dominant seventh', [0,4,7,10], 'a major third, perfect fifth and minor seventh'],
  ['Half-diminished seventh', [0,3,6,10], 'a minor third, diminished fifth and minor seventh']
];

function foundationDrills({ slug, pc, notes }) {
  const [one,two,three,four,five,six,seven] = notes;
  const flatThree = alter(three,-1);
  const flatSeven = alter(seven,-1);
  add('foundations', `major-seventh-${slug}`, `Which set spells ${one}maj7 in root position?`,
    [tones(one,three,five,seven), tones(one,three,five,flatSeven), tones(one,flatThree,five,flatSeven), tones(one,three,six,seven)],
    `Take scale degrees 1, 3, 5 and 7 of ${one} major. The natural seventh here is ${seven}, one semitone below the next ${one}.`);
  add('foundations', `minor-symbol-${slug}`, `What chord symbol names ${tones(one,flatThree,five,flatSeven)} with ${one} in the bass?`,
    [`${one}m7`, `${one}maj7`, `${one}7`, `${one}m7♭5`],
    `Above ${one}, the pitches give a minor third (${flatThree}), a perfect fifth (${five}) and a minor seventh (${flatSeven}).`);
  add('foundations', `first-inversion-${slug}`, `Which bass note puts ${two}m7 into first inversion?`,
    [four,two,six,one], `Reorder ${tones(two,four,six,one)} so that its third, ${four}, is at the bottom. The upper notes can be rearranged freely.`);
  add('foundations', `relative-minor-${slug}`, `You have the ${one}-major key signature. Which tonic uses the same signature in its relative minor?`,
    [six,three,two,five], `The sixth degree of ${one} major is ${six}. Starting there and using the same notes produces the natural minor scale.`);
  add('foundations', `ninth-on-four-${slug}`, `Build ${four}maj9. What note supplies the natural ninth?`,
    [five,six,three,one], `A ninth is an octave plus a second. From ${four}, move up a whole tone to ${five} and place it in the upper register.`);

  const intervalIndex = pc % intervals.length;
  const [name, distance] = intervals[intervalIndex];
  const intervalOptions = [0,1,3,5].map(offset => intervals[(intervalIndex + offset) % intervals.length][0]);
  add('foundations', `interval-ear-${slug}`, `Starting on ${inOctave(one, 60 + pc)}, what ascending interval do you hear?`,
    intervalOptions, `A ${name.toLowerCase()} spans ${distance} semitones. Sing the bottom note, then reproduce the leap and count its piano-key distance.`,
    clip(82, line([60 + pc, 60 + pc + distance],1.25)));
  const qualityIndex = (pc + Math.floor(pc/4)) % seventhQualities.length;
  const [quality, offsets, description] = seventhQualities[qualityIndex];
  const rootMidi = 48 + pc;
  const chord = offsets.map(offset => rootMidi + offset);
  add('foundations', `quality-ear-${slug}`, `After the single ${one}, which seventh-chord quality do you hear? The chord also plays one note at a time.`,
    [quality,...seventhQualities.filter(([candidate]) => candidate !== quality).map(([candidate]) => candidate)],
    `You heard ${description} above ${one}. Listen to the third first, then check the fifth and seventh.`,
    clip(96, [[[rootMidi],1], [[],0.5], [chord,2], [[],0.5], ...line(chord,0.5)]));
}

const tritoneSubRoots = ['D♭','D','E♭','E','F','G♭','G','A♭','A','B♭','B','C'];
const majorCadences = [
  ['ii–V–I', ['ii','V','I'], 'A minor seventh leads through a dominant seventh to the major tonic.'],
  ['I–IV–V', ['I','IV','V'], 'The bass leaves home for the fourth degree and then steps up to the dominant.'],
  ['I–V–vi', ['I','V','vi'], 'The dominant leads to the relative minor. Listen for the fifth degree rising a whole step in the bass.'],
  ['IV–ii–V', ['IV','ii','V'], 'The major subdominant moves through the minor ii and stops on the dominant.']
];
const harmonyShapes = {
  I: [0,4,7,11], ii: [2,5,9,12], IV: [5,9,12,16], V: [-5,-1,2,5], vi: [-3,0,4,7]
};
const minorKeys = [
  ['C','D','G','B'], ['C♯','D♯','G♯','B♯'], ['D','E','A','C♯'], ['E♭','F','B♭','D'],
  ['E','F♯','B','D♯'], ['F','G','C','E'], ['F♯','G♯','C♯','E♯'], ['G','A','D','F♯'],
  ['A♭','B♭','E♭','G'], ['A','B','E','G♯'], ['B♭','C','F','A'], ['B','C♯','F♯','A♯']
];

function harmonyDrills({ slug, pc, notes }) {
  const [one,two,three,four,five,six,seven] = notes;
  add('harmony', `major-cadence-${slug}`, `Choose the diatonic ii7–V7–Imaj7 in ${one} major.`,
    [`${two}m7 – ${five}7 – ${one}maj7`, `${two}7 – ${five}m7 – ${one}maj7`, `${four}m7 – ${seven}7 – ${three}maj7`, `${six}m7 – ${two}7 – ${five}maj7`],
    `Start on degrees 2, 5 and 1 of ${one} major. Their diatonic qualities are minor seventh, dominant seventh and major seventh.`);
  add('harmony', `applied-to-vi-${slug}`, `In ${one} major, which dominant seventh would tonicize the vi chord, ${six}m?`,
    [`${three}7`,`${two}7`,`${five}7`,`${seven}7`],
    `${three} is a perfect fifth above ${six}. Giving that chord a major third, ${alter(five,1)}, provides a leading tone into ${six}.`);
  add('harmony', `tritone-sub-${slug}`, `Which dominant seventh can replace ${five}7 by tritone substitution before ${one}maj7?`,
    [`${tritoneSubRoots[pc]}7`,`${two}7`,`${four}7`,`${six}7`],
    `${tritoneSubRoots[pc]} sits six semitones from ${five}. Its bass can descend a semitone into ${one} while the two dominant chords share their guide-tone pitch classes.`);
  add('harmony', `applied-to-v-${slug}`, `The chart reads ${two}7 – ${five}7 – ${one}maj7. What is ${two}7 doing in ${one} major?`,
    ['Serving as the dominant of the dominant (V7/V)', 'Serving as the diatonic minor ii7', 'Serving as the tonic major seventh', 'Serving as the relative minor tonic'],
    `The raised third of ${two}7, ${alter(four,1)}, pulls up to ${five}. That makes the first chord a temporary dominant of ${five}.`);
  const [minorRoot,minorTwo,minorFive,leadingTone] = minorKeys[pc];
  add('harmony', `minor-cadence-${slug}`, `Choose a minor iiø7–V7–i cadence ending on ${minorRoot}m.`,
    [`${minorTwo}m7♭5 – ${minorFive}7 – ${minorRoot}m`, `${minorTwo}maj7 – ${minorFive}m7 – ${minorRoot}m`, `${minorFive}7 – ${minorTwo}m7♭5 – ${minorRoot}m`, `${minorRoot}m – ${minorTwo}7 – ${minorFive}maj7`],
    `The half-diminished chord on ${minorTwo} prepares ${minorFive}7. Its major third ${leadingTone} lies a semitone below the minor tonic ${minorRoot}.`);
  const [cadence, degrees, description] = majorCadences[(pc + Math.floor(pc/4)) % majorCadences.length];
  const root = 48 + pc;
  const events = degrees.map(degree => [harmonyShapes[degree].map(offset => root + offset), 1.75]);
  add('harmony', `cadence-ear-${slug}`, `The clip names home with a single ${one}, then plays three chords. Which progression is it?`,
    [cadence,...majorCadences.filter(([candidate]) => candidate !== cadence).map(([candidate]) => candidate)],
    `${description} Sing the three bass notes after the reference ${one}.`,
    clip(92, [[[root],1], [[],0.5], ...events]));
}

function voicingDrills({ slug, pc, notes }) {
  const [one,two,three,four,five,six,seven] = notes;
  add('voicings', `dominant-guides-${slug}`, `The bassist plays ${five}. Which pair gives ${five}7 its third and seventh, in that order?`,
    [tones(seven,four),tones(five,two),tones(seven,two),tones(five,four)],
    `Start with ${tones(five,seven,two,four)}. The bass covers the root, and the unaltered fifth can drop out. That leaves ${seven} and ${four}.`);
  add('voicings', `rootless-minor-nine-${slug}`, `Play a rootless ${two}m9 above the bass. Which low-to-high order gives ♭3, 5, ♭7 and 9?`,
    [tones(four,six,one,three),tones(four,six,one,two),tones(alter(four,1),six,one,three),tones(four,six,alter(one,1),three)],
    `Use ${four} (minor third), ${six} (fifth), ${one} (minor seventh) and ${three} (ninth). Try the shape over a sustained ${two} bass.`);
  add('voicings', `quartal-stack-${slug}`, `Stack three perfect fourths upward from ${two} over a ${two}-Dorian vamp. Which four pitches do you get?`,
    [tones(two,five,one,four),tones(two,four,six,one),tones(two,five,seven,three),tones(two,six,three,seven)],
    `Each move spans five semitones. Play ${tones(two,five,one,four)} slowly from the bottom and compare the result with a stack of thirds.`);
  add('voicings', `raised-eleven-${slug}`, `The melody over ${one}maj7(♯11) is the raised eleventh. Which piano key supplies it?`,
    [alter(four,1),four,five,two], `The ordinary eleventh is ${four}, an octave plus a fourth above ${one}. Raise it by a semitone to ${alter(four,1)}.`);
  add('voicings', `thirteen-on-five-${slug}`, `Voice ${five}13 with its natural thirteenth on top. Which note should the audience hear as the highest voice?`,
    [three,four,two,seven], `Count six scale steps above the root, including ${five} as the first. The sixth, ${three}, becomes a thirteenth in the upper register.`);
  const midi = 60 + pc;
  const closed = [[three,midi+4],[five,midi+7],[seven,midi+11],[one,midi+12]];
  const original = tones(...closed.map(([name, pitch]) => inOctave(name,pitch)));
  function drop(index) {
    const notesByHeight = closed.map(([name,pitch], position) => [name,pitch - (position === index ? 12 : 0)]);
    notesByHeight.sort((a,b) => a[1] - b[1]);
    return tones(...notesByHeight.map(([name,pitch]) => inOctave(name,pitch)));
  }
  add('voicings', `drop-two-inversion-${slug}`, `Starting with ${original} from low to high, which drop-2 version keeps the melody in place?`,
    [drop(2),drop(1),drop(3),drop(0)],
    `Read down from the top ${inOctave(one,midi+12)}. The second voice is ${inOctave(seven,midi+11)}, so move it down exactly one octave and keep the other pitches.`);
}

const motifChanges = [
  ['Transposed up a whole tone', [2,4,7], [0.5,0.5,1], 'Every pitch moves up two semitones. Both the rhythm and the intervals survive.'],
  ['Played in retrograde', [5,2,0], [1,0.5,0.5], 'The second phrase plays the original note-duration pairs in reverse order.'],
  ['Inverted around its first pitch', [0,-2,-5], [0.5,0.5,1], 'The starting pitch stays put. The ascending whole tone and minor third turn into descending intervals of the same sizes.'],
  ['Augmented to twice the duration', [0,2,5], [1,1,2], 'The pitches stay where they are while each note takes twice as long.']
];

function improvisationDrills({ slug, pc, notes }) {
  const [one,two,three,four,five,six,seven] = notes;
  add('improvisation', `land-on-v-${slug}`, `During ${two}m7 – ${five}7, your line ends the first chord on ${one}. Where can it fall a semitone to land on the third of ${five}7?`,
    [seven,six,four,three], `${one} is the seventh of ${two}m7. The semitone below, ${seven}, is the third of ${five}7. Sing both notes before playing the cadence.`);
  const lower = alter(two,1);
  add('improvisation', `enclosure-${slug}`, `Over ${one}maj7 your line plays ${four}, then ${lower}. Which chord tone sits a semitone between those two approach notes?`,
    [three,one,five,seven], `${four} encloses the target from above and ${lower} from below. Resolving on ${three} makes the third of ${one}maj7 the phrase’s destination.`);
  add('improvisation', `dorian-target-${slug}`, `You improvise on ${two} Dorian over ${two}m7. Which pitch gives the scale its natural sixth?`,
    [seven,alter(seven,-1),one,three], `Start the ${one}-major collection on ${two}. The sixth note you reach is ${seven}. Hold it briefly against the minor third ${four} to hear its color.`);
  add('improvisation', `mixolydian-fragment-${slug}`, `Complete this descending ${five}-Mixolydian fragment, 1–♭7–6. Which three notes fit?`,
    [tones(five,four,three),tones(five,alter(four,1),three),tones(five,four,alter(three,-1)),tones(five,three,two)],
    `Use ${one}-major notes with ${five} as the center. Drop a whole tone to ${four}, then a semitone to ${three}.`);
  add('improvisation', `major-pentatonic-${slug}`, `Over ${one}6, which phrase uses only the ${one}-major pentatonic collection?`,
    [tones(one,two,three,five,six),tones(one,two,four,five,six),tones(one,two,three,five,seven),tones(one,alter(three,-1),four,five,six)],
    `Use degrees 1, 2, 3, 5 and 6. In ${one} that gives ${tones(one,two,three,five,six)}. Make a second phrase by changing only their rhythm.`);
  const [change, secondPitches, secondDurations, reason] = motifChanges[(pc + Math.floor(pc/4)) % motifChanges.length];
  const root = 60 + pc;
  const secondPhrase = secondPitches.map((offset,index) => [[root+offset],secondDurations[index]]);
  add('improvisation', `motif-ear-${slug}`, `A three-note motif starts on ${one}. How is it developed after the rest?`,
    [change,...motifChanges.filter(([candidate]) => candidate !== change).map(([candidate]) => candidate)], reason,
    clip(85, [[[root],0.5], [[root+2],0.5], [[root+5],1], [[],1], ...secondPhrase]));
}

function repertoireDrills({ slug, pc, notes }) {
  const [one,two,three,four,five,six] = notes;
  add('repertoire', `quick-change-${slug}`, `Your twelve-bar blues in ${one} calls for a quick IV in bar 2. Which chord goes there if I and IV both use dominant-seventh quality?`,
    [`${four}7`,`${five}7`,`${two}m7`,`${one}maj7`],
    `The subdominant lies a perfect fourth above ${one}. Play ${one}7, ${four}7, then back to ${one}7 for the opening of this quick-change version.`);
  add('repertoire', `turnaround-chart-${slug}`, `An eight-bar A section in ${one} finishes with one chord per bar of Imaj7–vi7–ii7–V7. What chord opens bar 7?`,
    [`${two}m7`,`${six}m7`,`${one}maj7`,`${five}7`],
    `The four-chord ending starts in bar 5. Bar 6 is ${six}m7, bar 7 is ${two}m7 and bar 8 is ${five}7, ready for the next section.`);
  const stages = [three,six,two,five];
  const stage = (pc + Math.floor(pc/4)) % stages.length;
  const bars = `${stage*2+1}–${stage*2+2}`;
  add('repertoire', `bridge-chart-${slug}`, `In a rhythm-changes bridge in ${one}, III7–VI7–II7–V7 each last two bars. Which chord covers bridge bars ${bars}?`,
    [`${stages[stage]}7`,...stages.filter((_,index) => index !== stage).map(name => `${name}7`)],
    `Map the eight bars in pairs. The four roots in this arrangement are ${tones(...stages)}, giving ${stages[stage]}7 in bars ${bars}.`);
}

for (const key of majorKeys) {
  foundationDrills(key);
  harmonyDrills(key);
  voicingDrills(key);
  improvisationDrills(key);
  repertoireDrills(key);
}

const eighthCounts = ['1','and of 1','2','and of 2','3','and of 3','4','and of 4'];

// Positions on a straight-eighth grid. Each comparison group has the same number of attacks.
const grooveGroups = [
  [[0,3],[1,4],[2,7],[3,6],[0,5],[1,6],[2,5],[4,7]],
  [[0,2,5],[1,3,6],[0,4,7],[2,3,5],[1,4,6],[0,3,7],[2,5,6],[1,2,7]],
  [[0,2,4,7],[1,3,5,6],[0,3,4,6],[1,2,4,7],[0,1,5,7],[0,2,3,6],[1,4,5,7],[2,3,5,7]]
];
function describeAttacks(taps) {
  return taps.map(position => eighthCounts[position]).join(' · ');
}

for (const group of grooveGroups) {
  for (const [index, taps] of group.entries()) {
    const take = String.fromCharCode(65 + index);
    const identifier = `${taps.length}${take}`;
    const sequence = eighthCounts.map((_, position) => {
      const notes = [];
      if (position % 2 === 0) notes.push(48);
      if (taps.includes(position)) notes.push(67,72);
      return [notes,0.5];
    });
    const options = [0,1,3,5].map(step => describeAttacks(group[(index + step) % group.length]));
    const solution = describeAttacks(taps);
    add('rhythm', `read-attacks-${identifier.toLowerCase()}`,
      `Rhythm study ${identifier} opens with four low count-in beats. Where do the ${taps.length} high chord attacks land in the next bar?`,
      options, `Count “1 and 2 and 3 and 4 and” while the low note marks the quarter notes. Clap just the upper chord on ${solution}.`,
      clip(84, [...line([48,48,48,48],1), ...sequence]));
  }
}

function countInBar(position) {
  const location = position >= 8 ? 'of the next bar' : 'of this bar';
  const beat = Math.floor((position % 8) / 2) + 1;
  return position % 2 === 0 ? `Beat ${beat} ${location}` : `The “and” of ${beat} ${location}`;
}
for (let position = 0; position < 8; position++) {
  const original = countInBar(position);
  const options = [1,0,2,3].map(step => countInBar(position + step));
  add('rhythm', `displacement-${position+1}`,
    `${original} supplies a comping accent in straight 4/4. Where does it land if you displace it one eighth note later?`,
    options, `Move forward one slot in “1 and 2 and 3 and 4 and.” Your new attack is ${options[0].charAt(0).toLowerCase() + options[0].slice(1)}.`);
}

study('rhythm',
  ['one-click-bar', 'You want one click on beat 1 of every 4/4 bar at quarter note = 160. Which click setting gives that spacing?',
    ['40 BPM', '80 BPM', '160 BPM', '320 BPM'],
    'Four quarter beats pass per click. Divide 160 quarters per minute by four to get forty bar-line clicks per minute.'],
  ['waltz-click', 'A jazz waltz is at quarter note = 150. Set a metronome to give one click per three-beat bar. What is the click rate?',
    ['50 BPM', '75 BPM', '100 BPM', '150 BPM'],
    'Each click stands for a whole 3/4 bar. Fifty groups of three quarter notes produce 150 quarter notes per minute.'],
  ['half-time-setting', 'You need the click on 2 and 4 of a 4/4 tune at quarter note = 104. Which setting gives the right interval?',
    ['52 BPM', '26 BPM', '104 BPM', '208 BPM'],
    'Set half the quarter-note tempo, then count in so the first click falls on 2. The click rate determines spacing, and the count-in determines phase.'],
  ['eight-as-click', 'A slow ballad is at quarter note = 46. To hear every straight eighth as a click, what metronome rate should you choose?',
    ['92 BPM', '23 BPM', '46 BPM', '138 BPM'],
    'Each quarter contains two straight eighths. The click rate doubles while the ballad’s quarter-note pulse stays at 46.'],
  ['triplet-as-click', 'At quarter note = 60, you want to hear all three eighth-note triplet subdivisions as clicks. What click rate fits?',
    ['180 BPM', '120 BPM', '90 BPM', '20 BPM'],
    'Each beat contains three equal triplet eighths. Sixty beats times three clicks per beat gives 180 clicks per minute.'],
  ['dotted-quarter-click', 'In 6/8, the chart marks dotted quarter = 68. If a click sounds on each dotted-quarter beat, how many clicks fill one bar?',
    ['Two', 'Three', 'Six', 'One'],
    'Six eighths form two groups of three. Each dotted quarter includes one group, giving two clicks per 6/8 measure.'],
  ['rhythmic-unison', 'You want the pianist’s chord and the drummer’s accent to land in rhythmic unison on the “and” of 3. What should match?',
    ['Their attack time', 'Their pitch', 'Their decay time', 'Their timbre'],
    'Different instruments can articulate a common onset. Rehearse the attack alone, then decide separately how long the piano chord should ring.'],
  ['trading-threes', 'A three-beat piano figure repeats continuously over 4/4. Starting together on beat 1, after how many full bars do the pattern start and bar downbeat first coincide again?',
    ['Three bars', 'One bar', 'Two bars', 'Four bars'],
    'The first shared multiple of three beats and four beats is twelve. Count four three-beat figures across three bars.'],
  ['dotted-eighth-space', 'At an even eighth-note feel, a figure repeats every dotted quarter. Measured in straight eighths, how far apart are attacks?',
    ['Three eighths', 'Two eighths', 'Four eighths', 'Six eighths'],
    'A quarter lasts two eighths. Its dot adds half the original value, bringing each interval between attacks to three eighths.'],
  ['waltz-hemiola', 'Across two 3/4 bars you accent quarter beats 1, 3 and 5 of the six-beat span. How have you grouped those beats?',
    ['Three groups of two', 'Two groups of three', 'Six groups of three', 'Four groups of two'],
    'The written bars continue to contain three beats each. The accents divide the same six beats into pairs, creating a hemiola.']
);

const forms = ['AABA','ABAC','ABBA','ABAB','AABC','ABCA','ABBC','ABCB','ABBB','ABCC','ABAA','AAAB'];
const phraseNotes = {
  A: [[[60],0.5], [[64],0.5], [[67],1]],
  B: [[[72],1], [[69],0.5], [[65],0.5]],
  C: [[[62],0.5], [[62],1], [[59],0.5]]
};
const phraseDescriptions = {
  A: 'the rising arpeggio',
  B: 'the longer high note followed by two descending notes',
  C: 'the repeated middle note and its lower ending'
};
for (const [index,form] of forms.entries()) {
  const studyNumber = String(index + 1).padStart(2,'0');
  const events = [];
  for (const phrase of form) {
    if (events.length) events.push([[],0.5]);
    events.push(...phraseNotes[phrase]);
  }
  const options = [0,2,5,8].map(step => forms[(index+step) % forms.length]);
  const description = [...new Set(form)].map(letter => `${letter} is ${phraseDescriptions[letter]}`).join('. ');
  add('repertoire', `form-ear-${studyNumber}`,
    `In form study ${studyNumber}, listen to the four short phrases. Call the first phrase A and assign a new letter each time you hear new material. Which map fits?`,
    options, `${description}. Trace ${[...form].join(' – ')} while replaying the clip, pointing to one letter per phrase.`,
    clip(96,events));
}

// Old daily sets can be reconstructed from their original question order.
export const firstEditionQuestions = questions.slice();
questions.push(...checkInQuestions, ...foundationsHarmony, ...voicingsImprovisation, ...rhythmRepertoire);
questions.push(...scoreQuestions, ...comparisonQuestions);
