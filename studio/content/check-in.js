import { makeStudyQuestion } from './study-question.js';

// This fixed starting check can be resumed from the answer log on another device.
// Keep each ID, answer order, and position stable for existing learners.
const items = [
  {
    lesson: 'seventh-chords',
    prompt:
      'Keep A in the bass and E and G in the right hand. If the remaining note changes from C to C♯, what is the new chord?',
    choices: ['A7', 'Amaj7', 'Am7', 'Am(maj7)'],
    explanation:
      'A–C♯–E supplies the major triad. G is a minor seventh above A. Together they spell the dominant seventh A7.',
  },
  {
    lesson: 'major-cadence',
    prompt:
      'In the cadence Gm7–C7–Fmaj7, which note is both the third of the first chord and the seventh of the second?',
    choices: ['B♭', 'B', 'E', 'F'],
    explanation:
      'The third of G minor is B♭. Over a C bass that same B♭ becomes the minor seventh. Hold it through C7, then lower it to A on Fmaj7.',
  },
  {
    lesson: 'shell-voicings',
    prompt:
      'You play a low E with your left hand. Which two right-hand notes complete the root–third–seventh shell for E7?',
    choices: ['G♯ and D', 'G and D', 'G♯ and D♯', 'B and D'],
    explanation:
      'G♯ gives E7 its major third and D gives it its minor seventh. The first note distinguishes E7 from Em7, and the second distinguishes it from Emaj7.',
  },
  {
    lesson: 'backbeat-click',
    prompt:
      'Your trio plays in 4/4 at quarter note = 112. You want the two evenly spaced metronome clicks in each bar to fall on beats 2 and 4. Which setting do you use?',
    choices: ['56 BPM', '28 BPM', '84 BPM', '224 BPM'],
    explanation:
      'Beats 2 and 4 are two quarter notes apart, so the clicks run at half the quarter-note tempo. Silently count beat 1 before the first click.',
  },
  {
    lesson: 'chord-tone-targets',
    prompt:
      'Over C7 you hold B♭. You want a downward resolution into the third of Fmaj7 on the next downbeat. Which key do you play?',
    choices: ['A', 'A♭', 'G', 'C'],
    explanation:
      'B♭ is the seventh of C7. A, one semitone lower, is the major third of F. Sing that two-note line while your left hand moves from C to F.',
  },
  {
    lesson: 'twelve-bar-blues',
    prompt:
      'You have just finished bar 8 of a basic twelve-bar blues in F. The chart marks V7 in bar 9 and IV7 in bar 10. Which two bass roots come next?',
    choices: ['C, then B♭', 'B♭, then C', 'F, then B♭', 'G, then C'],
    explanation:
      'In F, V is C and IV is B♭. Those two roots mark the start of the last four-bar phrase in this version of the blues.',
  },
  {
    lesson: 'lead-sheet-symbols',
    prompt:
      'A solo-piano chart says B♭maj7/D. What changes when you move from a root-position B♭maj7 to that symbol?',
    choices: [
      'Put D at the bottom and retain the B♭maj7 harmony',
      'Play Dmaj7 with B♭ on top',
      'Lower D to D♭ and keep B♭ in the bass',
      'Play only the B♭ and D keys',
    ],
    explanation:
      'The slash specifies the bass. D is the third of B♭maj7, so a D bass puts the chord in first inversion.',
  },
  {
    lesson: 'tritone-sub',
    prompt:
      'The chart lands on Am. Which dominant seventh can replace E7 and put its bass one semitone above the A tonic?',
    choices: ['B♭7', 'B7', 'E♭7', 'D7'],
    explanation:
      'The roots E and B♭ are a tritone apart. B♭7 contains D and A♭, the same piano keys as E7’s D and G♯. The substitute bass falls from B♭ to A.',
  },
  {
    lesson: 'melody-on-top',
    prompt:
      'The bassist supplies G and the melody must stay on D5. Which right-hand voicing, listed from low to high, supplies both guide tones of G7 beneath that melody?',
    choices: ['B3–F4–D5', 'F3–A4–D5', 'B3–F4–E5', 'B3–D4–F5'],
    explanation:
      'B and F are the third and seventh of G7. Both lie below D5 in B3–F4–D5, leaving the written melody as the highest pitch.',
  },
  {
    lesson: 'anticipate-a-change',
    prompt:
      'Dm7 fills bar 1 and G7 begins bar 2. The bass player will change on beat 1. How can the piano anticipate G7 by one straight eighth note?',
    choices: [
      'Sound the G7 voicing on the “and” of 4 in bar 1',
      'Sound G7 on beat 4 in bar 1',
      'Sound G7 on the “and” of 1 in bar 2',
      'Keep Dm7 until beat 2 in bar 2',
    ],
    explanation:
      'The last eighth-note slot before the next downbeat is the “and” of 4. Let the G7 upper voices sound there and hear the bass catch up on beat 1.',
  },
  {
    lesson: 'motif-development',
    prompt:
      'Your first phrase is G–A–C with lengths of one, one, and two beats. Which answer keeps its pitches and doubles every duration?',
    choices: [
      'G–A–C for two, two, and four beats',
      'C–A–G for one, one, and two beats',
      'A–B–D for one, one, and two beats',
      'G–A–C lasting 1 beat, 2 beats, and 1 beat',
    ],
    explanation:
      'Doubling every duration is rhythmic augmentation. The two shorter notes and the longer arrival keep their original proportions.',
  },
  {
    lesson: 'aaba-form',
    prompt:
      'The band is playing a 32-bar AABA chorus with eight bars per section. The bridge has just ended. Which bar and section should you hear next?',
    choices: [
      'Bar 25, the final A',
      'Bar 17, the first B',
      'Bar 9, the second A',
      'Bar 1, a new chorus',
    ],
    explanation:
      'The two opening A sections carry you to bar 16. The bridge covers bars 17–24, so the melody returns at bar 25 for the last eight bars.',
  },
];

export const checkInQuestions = items.map((item) =>
  makeStudyQuestion({ ...item, family: 'starting-check', variant: 'first-edition' }),
);
