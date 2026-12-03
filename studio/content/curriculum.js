import { hit, example } from './score-study.js';
import { fullLessons, standardSources } from './full-standards.js';
import { arrangements, arrangementSources } from './arrangements.js';
import { advancedPerformanceStudies } from './advanced-performance-studies.js';
import { advancedHarmonyStudies } from './advanced-harmony-studies.js';
import { workshopTheory, workshopTheorySources } from './workshop-foundations-harmony.js';
import { workshopPerformance, workshopPerformanceSources } from './workshop-rhythm-repertoire.js';
import { workshopLanguage, workshopLanguageSources } from './workshop-voicings-improvisation.js';
import { sessionTechnique, sessionTechniqueSources } from './session-technique.js';
import { sessionBandstand, sessionBandstandSources } from './session-bandstand.js';
import { masterHarmony, masterHarmonySources } from './master-harmony.js';
import { masterTime, masterTimeSources } from './master-time.js';
import { masterLanguage, masterLanguageSources } from './master-language.js';
import { bandComparisons } from './band-comparisons.js';
import { setSwing } from './set-swing.js';
import { setLyrical } from './set-lyrical.js';
import { setGrooves } from './set-grooves.js';
import { avalonLesson, avalonSource } from './set-avalon.js';
import { billBaileyLesson, billBaileySource } from './set-bill-bailey.js';

export const tracks = [
  { id: "foundations", title: "Foundations", level: "Beginner", description: "Find your way around a lead sheet, hear chord qualities, and move a phrase into a new key." },
  { id: "harmony", title: "Jazz Harmony", level: "Intermediate", description: "Follow the motion of a cadence and change its color with borrowed chords and substitutions." },
  { id: "voicings", title: "Piano Voicings", level: "Intermediate", description: "Build left-hand shapes and two-hand textures that leave a clear place for the melody." },
  { id: "rhythm", title: "Rhythm & Comping", level: "Beginner", description: "Settle into the pulse, place an offbeat, and accompany a soloist with a lighter touch." },
  { id: "improvisation", title: "Improvisation", level: "Intermediate", description: "Shape short phrases by ear, aim for chord tones, and develop an idea over changing harmony." },
  { id: "repertoire", title: "Repertoire Workshop", level: "Advanced", description: "Learn forms by ear and build an entire solo-piano performance from original studies." }
];

export const sources = [
  { id: "levine-piano", type: "book", filename: "The Jazz Piano Book.pdf", title: "The Jazz Piano Book", author: "Mark Levine", detail: "Chapters 3, 7, 13, 14 and 21 cover three-note shapes, left-hand voicings, fourths, upper structures and comping." },
  { id: "santisi", type: "book", filename: "Jazz Piano Berklee.pdf", title: "Berklee Jazz Piano", author: "Ray Santisi", detail: "Read chapters 3 and 5–10 for melody harmonization, rhythmic comping, walking bass and open voicings. Chapters 13–16 develop improvised lines." },
  { id: "mehegan", type: "book", filename: "Improvising Jazz Piano.pdf", title: "Improvising Jazz Piano", author: "John Mehegan", detail: "Chapters 1–3 introduce the diatonic chord family, scale-tone seventh chords and the intervals that distinguish their qualities." },
  { id: "terefenko", type: "book", filename: "Jazz Theory From Basic To Advanced Study.pdf", title: "Jazz Theory: From Basic to Advanced Study · Workbook", author: "Dariusz Terefenko", detail: "The supplied volume is the companion workbook. Chapters 2, 6–10, 14 and 22 include rhythm, cadences, modes, blues, voicings and AABA form. Appendix D covers transcription." },
  { id: "smith", type: "book", filename: "Jazz Theory.pdf", title: "Jazz Theory", author: "Stuart Smith", detail: "Fourth revised edition. Sections I, VI, VII and VIII address form, chord voicings, voice leading and functional harmony." },
  { id: "jazzology", type: "book", filename: "Jazzology.pdf", title: "Jazzology", author: "Robert Rawlins and Nor Eddine Bahha", detail: "Chapters 4–6 cover cadences and keyboard voicings. Chapters 7–12 extend these ideas to modal interchange, rhythm, form and improvisation." },
  { id: "levine-theory", type: "book", filename: "Mark Levine Jazz Theory Book.pdf", title: "The Jazz Theory Book", author: "Mark Levine", detail: "Chapters 2–7 cover cadences, modes, slash chords and bebop scales. Chapters 17–20 connect form, reading and memorizing tunes." },
  { id: "berklee-harmony", type: "book", filename: "The Berklee Book of Jazz Harmony.pdf", title: "The Berklee Book of Jazz Harmony", author: "Joe Mulholland and Tom Hojnacki", detail: "Chapters 1–7 trace major and minor harmony, secondary and substitute dominants, modal interchange, blues and diminished chords." },
  { id: "berkman", type: "book", filename: "The Jazz Harmony Book.pdf", title: "The Jazz Harmony Book", author: "David Berkman", detail: "Start with chapter 4 on jazz forms and chapter 5 on passing chords. Chapters 6, 7, 13 and 19 cover modal interchange, tritone substitutions, slash chords and pedals." },
  { id: "drop", type: "book", filename: "Drop 2 book.pdf", title: "Jazz Piano Masterclass: The Drop 2 Book", author: "Mark Levine", detail: "Chapter 1 introduces close-position harmonization and opens the spacing by lowering an inner voice." },
  { id: "boling", type: "book", filename: "The Jazz Theory Workbook (low res).pdf", title: "The Jazz Theory Workbook", author: "Mark Boling", detail: "Second revised edition. Chapters 1–4 move from interval and scale construction through chord structures, chord-scale relationships and progressions." },
  { id: "omt-symbols", type: "web", title: "Chord Symbols", author: "Megan Lavengood · Open Music Theory", detail: "How a lead-sheet symbol specifies the root, quality, extensions and suspensions.", url: "https://viva.pressbooks.pub/openmusictheory/chapter/chord-symbols/" },
  { id: "omt-voicings", type: "web", title: "Jazz Voicings", author: "Megan Lavengood · Open Music Theory", detail: "Keyboard spacing, omitted tones and lines connecting thirds, sevenths and extensions.", url: "https://viva.pressbooks.pub/openmusictheory/chapter/jazz-voicings/" },
  { id: "omt-cadence", type: "web", title: "ii–V–I", author: "Megan Lavengood · Open Music Theory", detail: "Major and minor cadences, temporary key centers and turnarounds, with listening examples.", url: "https://viva.pressbooks.pub/openmusictheory/chapter/ii-v-i/" },
  { id: "omt-swing", type: "web", title: "Swing Rhythms", author: "Megan Lavengood · Open Music Theory", detail: "Compare different placements of the swung offbeat and hear how syncopation works.", url: "https://viva.pressbooks.pub/openmusictheory/chapter/swing-rhythms/" },
  { id: "omt-blues", type: "web", title: "Blues Harmony", author: "Bryn Hughes and Megan Lavengood · Open Music Theory", detail: "The twelve-bar form and the harmonic differences between basic blues and jazz blues.", url: "https://viva.pressbooks.pub/openmusictheory/chapter/blues-harmony/" },
  { id: "boling-online", type: "web", title: "Voicing and Improvisation Lessons", author: "Mark Boling", detail: "The author's demonstrations include drop voicings, major and minor cadences, and metrically aligned bebop scales.", url: "https://markboling.com/lessons" },
  { id: "berklee-course", type: "web", title: "Jazz Piano", author: "Robert Christopherson and Ross Ramsay · Berklee Online", detail: "Use the public syllabus as a performance checklist for blues, bossa nova, solo arranging, intros and endings.", url: "https://online.berklee.edu/courses/jazz-piano" },
  { id: "jazz-america", type: "web", title: "The Swing Era: Performance Practices", author: "Herbie Hancock Institute of Jazz", detail: "Listening prompts for the rhythm section, call and response, Count Basie and Fletcher Henderson.", url: "https://www.jazzinamerica.org/LessonPlan/11/4/136" },
  { id: "basie-guide", type: "web", title: "Count Basie: One O’Clock Jump", author: "Jazz in America · Herbie Hancock Institute of Jazz", detail: "Section B of the swing-era listening guide follows the 1937 recording chorus by chorus.", url: "https://jazzinamerica.org/pdf/lp4.pdf#page=10" },
  { id: "blue-note", type: "web", title: "Cannonball Adderley: Somethin’ Else", author: "Blue Note Records", detail: "The record label’s feature includes listening links and discusses the opening track, Autumn Leaves, and Hank Jones’s accompaniment.", url: "https://www.bluenote.com/spotlight/cannonball-adderley-somethin-else/" },
  { id: "miles-modal", type: "web", title: "Kind of Blue", author: "Miles Davis Official Site", detail: "Listen to So What and follow the shift in tonal center during the chorus.", url: "https://www.milesdavis.com/albums/kind-of-blue/" },
  { id: "jazz-elements", type: "web", title: "The Elements of Jazz", author: "Jazz in America · Herbie Hancock Institute of Jazz", detail: "The student handout defines a chorus, head, vamp and common song forms and discusses musical conversation.", url: "https://www.jazzinamerica.org/pdf/11/handout2.pdf" },
  ...workshopTheorySources, ...workshopPerformanceSources, ...workshopLanguageSources, ...sessionTechniqueSources, ...sessionBandstandSources,
  avalonSource, billBaileySource, ...masterHarmonySources, ...masterTimeSources, ...masterLanguageSources, ...arrangementSources, ...standardSources
];

const curriculum = [
  {
    id: "seventh-chords", track: "foundations", title: "The sound of seventh chords", minutes: 8,
    summary: "Change one piano key at a time and hear four different chord qualities emerge.",
    explanation: [
      "Find middle C, the white key just left of a pair of black keys near the center of the piano. Play C, E and G, skipping a white key each time. Add B on top. That fourth note gives you C major seven, written Cmaj7.",
      "Keep C, E and G in place and lower B a half step to B♭. The new chord, C7, has a major third and a minor seventh. Lower E to E♭ for Cm7. Finally, lower G to G♭ for Cm7♭5, also called half-diminished. Listen for the change in one moving voice each time."
    ],
    example: example("Four colors on C", "Each chord lasts two beats. Listen as B falls to B♭, then E to E♭ and G to G♭.", 64, [
      hit("Cmaj7", 2, "C4 E4 G4 B4"), hit("C7", 2, "C4 E4 G4 Bb4"), hit("Cm7", 2, "C4 Eb4 G4 Bb4"), hit("Cm7♭5", 2, "C4 Eb4 Gb4 Bb4")
    ]),
    steps: ["Play each shape as a slow arpeggio from bottom to top. Split the notes between two hands if the reach feels wide.", "Sound the four chords together in turn. Say the name of the note you move before each change.", "Try the same sequence on F, beginning with F–A–C–E. Lower E, then A, then C by one piano key."],
    check: "Build all four qualities on C and F from memory and name the note that changes at each step.",
    reading: { mehegan: "Chapters 2–3", boling: "Chapter 2", "omt-symbols": "Basics of chord symbols" }
  },
  {
    id: "intervals-by-ear", track: "foundations", title: "Find the third by ear", minutes: 9,
    summary: "Hear major and minor thirds against a bass note and find both on unfamiliar roots.",
    explanation: [
      "An interval measures the distance between two notes. A half step reaches the nearest piano key in either direction, counting black and white keys. Move four half steps up from D to reach F♯, a major third. Move three to reach F, a minor third.",
      "Play D under each third while singing the higher note. The bass gives the singing voice a reference. On a chord symbol, the third is the note that usually tells you whether the basic triad is major or minor."
    ],
    example: example("One root, two thirds", "You hear the notes separately and then together. The second pair ends a half step lower.", 76, [
      hit("D", 1, "D3"), hit("F♯", 1, "F#3"), hit("Major third", 2, "D3 F#3"), hit("D", 1, "D3"), hit("F", 1, "F3"), hit("Minor third", 2, "D3 F3")
    ]),
    steps: ["Play D. Sing F♯ before checking it on the keys, then do the same with F.", "Play the pairs over A and E♭. Spell each interval by letter name before counting the keys.", "Keep playing only the roots with your left hand and alternate singing a major third and a minor third above them."],
    check: "Over D, A and E♭, sing each third before sounding it and match the sung pitch on your first try.",
    reading: { jazzology: "Chapter 1", mehegan: "Chapters 1 and 3" }
  },
  {
    id: "diatonic-family", track: "foundations", title: "Build a family of chords", minutes: 12,
    summary: "Build seventh chords from one major scale and learn what its Roman numerals mean.",
    explanation: [
      "Play the white notes from C to C. Start on any note and take every other scale note until you have four. Beginning on D gives D–F–A–C. Beginning on B gives B–D–F–A. Those stacks sound different even though both use the C major scale.",
      "Number the roots I through vii from C up to B. The major-scale family runs Imaj7, iim7, iiim7, IVmaj7, V7, vim7 and viiø7. Changing key moves the roots and preserves this order of chord qualities."
    ],
    example: example("Seven roots in C", "Listen to the changing third, fifth and seventh above each root as you move up the scale.", 85, [
      hit("I · Cmaj7", 2, "C4 E4 G4 B4"), hit("ii · Dm7", 2, "D4 F4 A4 C5"), hit("iii · Em7", 2, "E4 G4 B4 D5"), hit("IV · Fmaj7", 2, "F4 A4 C5 E5"), hit("V · G7", 2, "G4 B4 D5 F5"), hit("vi · Am7", 2, "A4 C5 E5 G5"), hit("vii · Bø7", 2, "B4 D5 F5 A5")
    ]),
    steps: ["Build each chord slowly from the C scale and name its quality out loud.", "Play just the roots in the order ii, V, I. Repeat and add the other three notes of each chord.", "Write the F major scale, including B♭. Build its ii, V and I chords by taking alternate scale notes."],
    check: "Name and play the ii, V and I seventh chords in C and F, and explain why the V has a minor seventh.",
    reading: { boling: "Chapter 2, diatonic harmony", mehegan: "Chapter 2", "berklee-harmony": "Chapter 1" }
  },
  {
    id: "inversions", track: "foundations", title: "Move a chord without changing its name", minutes: 8,
    summary: "Rotate a seventh chord through its inversions and hear the melody change on top.",
    explanation: [
      "Play Dm7 from the bottom up as D–F–A–C. Lift its lowest note an octave to get F–A–C–D. The collection of pitch names stays the same. In the absence of a separate bass, F is now the bottom note and the chord is in first inversion.",
      "Keep rotating to A–C–D–F, then C–D–F–A. The top notes C, D, F and A trace a small melody. In a band, a bassist holding D would keep the whole texture in root position even while your right hand rotates."
    ],
    example: example("Dm7 in four positions", "Listen to the top voice rise through four different chord tones.", 72, [
      hit("D in the bass", 2, "D3 F3 A3 C4"), hit("F in the bass", 2, "F3 A3 C4 D4"), hit("A in the bass", 2, "A3 C4 D4 F4"), hit("C in the bass", 2, "C4 D4 F4 A4")
    ]),
    steps: ["Play each position and sing its highest note.", "Work downward through the positions by moving the highest note down an octave each time.", "Choose a top note first. Find a Dm7 shape with F on top, then one with D on top."],
    check: "Produce all four positions in both directions and find a requested top note without starting over at the root.",
    reading: { jazzology: "Chapter 2", smith: "Section VI", "omt-voicings": "Spacing" }
  },
  {
    id: "lead-sheet-symbols", track: "foundations", title: "Read a chord symbol at sight", minutes: 10,
    summary: "Separate the root, quality and bass instruction in a short lead-sheet passage.",
    explanation: [
      "Read a symbol in layers. In Fmaj7 the letter F identifies the root and maj7 specifies a major triad plus a major seventh. A plain 7 after a letter means a major triad plus a minor seventh. A lower-case m before the 7 lowers the third as well.",
      "A slash followed by a note tells the bassist or your left hand what to play. Fmaj7/A still contains an F major seventh chord, with A as the lowest sounding note. In Dm7/G, G is a separately specified bass under D minor seven."
    ],
    example: example("A moving bass under chord symbols", "The first two symbols share all four chord tones. The third puts a G bass below a Dm7 upper chord.", 76, [
      hit("Fmaj7", 2, "F2 A3 C4 E4"), hit("Fmaj7/A", 2, "A2 F3 C4 E4"), hit("Dm7/G", 2, "G2 D4 F4 A4 C5"), hit("Cmaj7", 2, "C3 E4 G4 B4")
    ]),
    steps: ["Read only the bass line of the example, F, A, G, C.", "Add each upper structure with the right hand, breaking up chords when the reach is uncomfortable.", "Write a slash symbol for G major over B. Play it, then move only the bass to G and compare."],
    check: "Given Fmaj7/A and Dm7/G, name both bass notes and play the upper structures independently.",
    reading: { "levine-theory": "Chapters 5 and 18", berkman: "Chapter 13", "omt-symbols": "Basics of chord symbols" }
  },
  {
    id: "transpose-a-cell", track: "foundations", title: "Take one phrase to another key", minutes: 11,
    summary: "Remember a short line by scale degree and transpose it without counting semitones.",
    explanation: [
      "Play G–B♭–C–A over F major. In that key the notes are 2, 4, 5 and 3. These numbers describe the line’s relation to home, so they give you a route to the same phrase in a new key.",
      "In B♭ major, the degrees become C–E♭–F–D. The shape of your hand changes, while the interval pattern and point of arrival survive. Singing the phrase over the new tonic gives your hands a destination."
    ],
    example: example("The same phrase in F and B♭", "A tonic chord introduces each key. The last note of each phrase is its major third.", 84, [
      hit("F major", 2, "F3 A3 C4"), hit("2", 1, "G4"), hit("4", .5, "Bb4"), hit("5", .5, "C5"), hit("3", 2, "A4"), hit("B♭ major", 2, "Bb2 D3 F3"), hit("2", 1, "C4"), hit("4", .5, "Eb4"), hit("5", .5, "F4"), hit("3", 2, "D4")
    ]),
    steps: ["Play the F chord with your left hand and sing 2–4–5–3 before playing the phrase.", "Move to B♭ and E♭. Find degree 3 first, then sing the line toward it.", "Choose any three notes from a major scale. Write their degrees, invent a rhythm, and move the idea to two further keys."],
    check: "Play the example in F, B♭ and E♭ with identical rhythm and land on the major third every time.",
    reading: { terefenko: "Chapter 1", boling: "Chapter 1" }
  },
  {
    id: "sing-then-find", track: "foundations", title: "Sing a phrase back", minutes: 8,
    summary: "Learn a two-bar idea by ear, keeping its rhythm and contour in memory.",
    explanation: [
      "Give the phrase a home note before trying to identify individual pitches. The example begins on G, rises to B♭ and A, then settles on F. Hear that turn as a little vocal gesture. If you can sing it, you can look for its notes one interval at a time.",
      "A transcription can begin with the rhythm alone. Tap the attacks, then hum the high and low points. A breath between phrases is audible information too. Copy its length when you answer."
    ],
    example: example("A phrase and room to echo", "Hear one bar, then use the four quiet beats to sing it back. The answer ends on F.", 72, [
      hit("G", 1, "G4"), hit("B♭", .5, "Bb4"), hit("A", .5, "A4"), hit("F", 2, "F4"), hit("Your turn", 4)
    ]),
    steps: ["Listen once with your hands off the keys. Tap one finger on every attack.", "Sing the line in the silent bar. Sound F to establish home, then locate the phrase by ear.", "Transpose the phrase to G major after identifying its degrees in F. Record a call and leave a bar in which to answer."],
    check: "After one hearing, reproduce the four pitches and their lengths, then leave exactly one bar of silence.",
    reading: { terefenko: "Appendix D, guide to making transcriptions", "levine-theory": "Chapter 24", "boling-online": "Ten recommended solos for transcription" }
  },
  {
    id: "major-cadence", track: "harmony", title: "Hear the pull of ii–V–I", minutes: 12,
    summary: "Trace two small inner lines through a major cadence while the bass moves by fifths.",
    explanation: [
      "In C major, Dm7 prepares G7, and G7 resolves to Cmaj7. The roots D, G and C move up in fourths, or down in fifths if you change octaves. The voices above them travel much shorter distances.",
      "Give your right hand F and C on Dm7. Keep F while C falls to B for G7. For Cmaj7 keep B while F falls to E. F changes jobs from the third of Dm7 to the seventh of G7. B changes from the third of G7 to the seventh of Cmaj7."
    ],
    example: example("Two lines, three roots", "Sing C–B–B on the first pass and F–F–E on the second. The bass spells D–G–C.", 72, [
      hit("Dm7", 2, "D3 F4 C5"), hit("G7", 2, "G2 F4 B4"), hit("Cmaj7", 4, "C3 E4 B4")
    ]),
    steps: ["Play D, G and C alone and sing each root before striking it.", "Add the right-hand pair. Play one line louder while keeping the other soft, then switch.", "Move the exercise to B♭. Use Cm7, F7 and B♭maj7, and find the two half-step moves by ear."],
    check: "At 72 bpm, play four cadences in C and four in B♭ while singing either inner line accurately.",
    reading: { "levine-piano": "Chapter 3", jazzology: "Chapters 4 and 6", "omt-cadence": "ii–V–I as schema" }
  },
  {
    id: "minor-cadence", track: "harmony", title: "Land a cadence in minor", minutes: 13,
    summary: "Hear how the half-diminished ii and a dominant flat nine point toward a minor tonic.",
    explanation: [
      "In D minor, the ii chord is Em7♭5, spelled E–G–B♭–D. A7 supplies C♯, a leading tone a half step below the tonic D. Adding B♭ gives the dominant a flat ninth. These colors help the listener anticipate the arrival.",
      "The minor tonic can take several forms. This example uses Dm6, D–F–A–B. Its B natural belongs to the tonic color we chose. The B♭ on the preceding dominant can resolve down to A, while C♯ rises to D."
    ],
    example: example("Eø7 to A7♭9 to Dm6", "Follow B♭ down to A and C♯ up to D at the final change.", 68, [
      hit("Em7♭5", 2, "E3 D4 G4 Bb4"), hit("A7♭9", 2, "A2 G3 C#4 Bb4"), hit("Dm6", 4, "D3 F3 B3 D4 A4")
    ]),
    steps: ["Spell Eø7 aloud, then play it. Flatten B in Em7 and listen for the exact change.", "Play the last two chords without pedal. Isolate C♯–D and B♭–A and sing them separately.", "Transpose the cadence to A minor. Use Bø7, E7♭9 and Am6, then name the leading tone of A."],
    check: "Play the cadence in D minor and A minor, naming the flat fifth of ii and the major third of V in each.",
    reading: { "berklee-harmony": "Chapter 4", jazzology: "Chapter 6", "omt-cadence": "Cadences in minor" }
  },
  {
    id: "secondary-dominants", track: "harmony", title: "Point a dominant at a new target", minutes: 12,
    summary: "Turn a diatonic minor seventh chord into a secondary dominant and hear its pull.",
    explanation: [
      "In C major, Am7 contains A–C–E–G. Change C to C♯ and you have A7, the dominant of D. Follow it with Dm7, and the C♯ points directly to D. Analysts call A7 V of ii because Dm7 is the ii chord of C.",
      "The destination matters. A dominant-quality chord can also sit on the tonic of a blues. Here its function is audible in the way the next root arrives and the raised third resolves."
    ],
    example: example("Am7 versus A7", "The first pair stays inside C major. The second pair inserts C♯ immediately before D.", 76, [
      hit("Am7", 2, "A2 G3 C4 E4"), hit("Dm7", 2, "D3 F3 C4 D4"), hit("A7", 2, "A2 G3 C#4 E4"), hit("Dm7", 2, "D3 F3 C4 D4")
    ]),
    steps: ["Play the two versions. Sing C natural in the first A chord and C♯ in the second.", "Target G7 in C major with D7. Spell the third of D7 and resolve it by a half step.", "Make a four-bar loop of Cmaj7, A7, Dm7 and G7. Voice the C♯ prominently so you can hear the tonicization."],
    check: "Find and play the dominant of Dm7, G7 and Am7 in C, naming the leading tone of each target.",
    reading: { "berklee-harmony": "Chapter 2", jazzology: "Chapter 5", "omt-cadence": "Applied ii–Vs" }
  },
  {
    id: "tritone-sub", track: "harmony", title: "Trade one dominant for another", minutes: 14,
    summary: "Replace G7 with D♭7 and follow the different bass route into C.",
    explanation: [
      "The guide tones of G7 are B and F. In D♭7 they are F and C♭. On the piano, C♭ sounds on the same key as B. The chords share that tritone, which makes two very different bass roots capable of pointing into C.",
      "Play Dm7, D♭7 and Cmaj7. The bass now descends in half steps. Play a sustained D above both versions. It is the fifth of G7 and the flat ninth of D♭7, so this one substitution also changes the melody’s color."
    ],
    example: example("Two routes to C", "First hear D–G–C in the bass, then D–D♭–C. The middle guide-tone keys stay in place.", 84, [
      hit("Dm7", 2, "D3 F3 C4"), hit("G7", 2, "G2 F3 B3"), hit("Cmaj7", 4, "C3 E3 B3"), hit("Dm7", 2, "D3 F3 C4"), hit("D♭7", 2, "Db3 F3 Cb4"), hit("Cmaj7", 4, "C3 E3 B3")
    ]),
    steps: ["Play G7 and D♭7 as full chords. Identify the guide-tone pair they share.", "Keep F and B under the fingers while alternating the bass between G and D♭. Finish on C–E–B.", "In F major, replace C7 with G♭7. Build its guide tones and test how they resolve into Fmaj7."],
    check: "Compare the standard and substituted cadences in C and F, singing both bass lines and naming the shared pitches.",
    reading: { berkman: "Chapter 7", "levine-piano": "Chapter 6", "berklee-harmony": "Chapter 3" }
  },
  {
    id: "borrowed-minor-four", track: "harmony", title: "Borrow the minor iv", minutes: 11,
    summary: "Color a major-key cadence with a minor subdominant and a descending inner voice.",
    explanation: [
      "In C major, IV is F major. Borrowing from the parallel minor gives you F minor on the same scale degree. Change A to A♭ and hear how the chord leans back to C. The changing note is scale degree 6 becoming ♭6.",
      "Use Fm6, spelled F–A♭–C–D, between F major and C. Hold C as a common tone and follow A–A♭–G underneath it. The chromatic line gives a reason for the borrowed chord even with a very simple melody."
    ],
    example: example("A descending voice under C", "The highest C remains steady while the inner voice moves A–A♭–G.", 68, [
      hit("F", 2, "F2 F3 A3 C4"), hit("Fm6", 2, "F2 D3 Ab3 C4"), hit("C", 4, "C3 E3 G3 C4")
    ]),
    steps: ["Play the three inner notes alone and sing them into a C bass.", "Add the full chords and bring out the line at a slightly stronger dynamic.", "Move to G major. Play C, Cm6 and G while tracing E–E♭–D below a repeated G."],
    check: "Play IV–iv6–I in C and G and identify the borrowed scale degree without looking at the keys.",
    reading: { berkman: "Chapter 6", "berklee-harmony": "Chapter 5", jazzology: "Chapter 7" }
  },
  {
    id: "turnaround", track: "harmony", title: "Build a turnaround that loops", minutes: 12,
    summary: "Use I–vi–ii–V to lead the final bars of a phrase back to the beginning.",
    explanation: [
      "A turnaround occupies the end of a phrase and sends the music back toward its first chord. In B♭ major, a common four-chord route is B♭maj7, Gm7, Cm7 and F7. F7 supplies a clear reason to return to B♭maj7.",
      "Change Gm7 to G7 by raising B♭ to B natural. The new chord brings extra momentum into Cm7. With two beats per chord, the bass and the inner voices must make this change without slowing the pulse."
    ],
    example: example("Last two bars in B♭", "The example uses G7. Listen for B natural leading upward to C before the return through F7.", 84, [
      hit("B♭maj7", 2, "Bb2 A3 D4"), hit("G7", 2, "G2 F3 B3"), hit("Cm7", 2, "C3 Eb3 Bb3 C4"), hit("F7", 2, "F2 A3 Eb4"), hit("B♭maj7", 4, "Bb2 A3 D4")
    ]),
    steps: ["Loop the roots B♭, G, C and F without pausing at the repeat.", "Play one pass with Gm7, then one with G7. Identify the single pitch that changes.", "Sing a short pickup over the final F7 and land on D as B♭maj7 returns."],
    check: "Play eight loops at 84 bpm, alternating the vi quality on each pass and returning to beat one in time.",
    reading: { jazzology: "Chapter 4, turnarounds", smith: "Section VIII", "omt-cadence": "Turnarounds" }
  },
  {
    id: "diminished-passing", track: "harmony", title: "Connect two chords with diminished harmony", minutes: 14,
    summary: "Insert a passing diminished seventh chord into a stepwise bass line.",
    explanation: [
      "Between Cmaj7 and Dm7, try C♯ diminished seven. Its notes are C♯–E–G–B♭, each a minor third above the previous one. C♯ is a half step below the coming D. E and G can remain in place when the passing chord enters.",
      "The same four pitch classes occur in A7♭9 with its A root removed. Thinking of the diminished chord as a rootless applied dominant is one way to hear why it leads so clearly to D minor."
    ],
    example: example("C to D by half step", "Listen first to C–C♯–D, then to the upper B descending to B♭ and A.", 72, [
      hit("Cmaj7", 2, "C3 E4 G4 B4"), hit("C♯°7", 2, "C#3 E4 G4 Bb4"), hit("Dm7", 4, "D3 C4 F4 A4")
    ]),
    steps: ["Play the middle chord from its root in minor thirds. Name its four notes.", "With your left hand, compare A under the upper pitches with C♯ in the bass. Resolve each to Dm7.", "Write the corresponding three chords in F major, moving the bass F–F♯–G. Check the seventh of F♯°7 by spelling the thirds."],
    check: "Play Cmaj7–C♯°7–Dm7 and Fmaj7–F♯°7–Gm7, and identify the implied dominant in both keys.",
    reading: { berkman: "Chapter 5", "berklee-harmony": "Chapter 7", jazzology: "Chapter 8" }
  },
  {
    id: "shell-voicings", track: "voicings", title: "Accompany with three notes", minutes: 10,
    summary: "Give each chord a bass note and two guide tones for a complete, uncluttered accompaniment.",
    explanation: [
      "Play one root low in your left hand. With the right, add the third and seventh. This three-note shell identifies the chord quality and leaves space for a melody. In a C7 shell, E and B♭ tell the listener more about the quality than the unaltered fifth, G.",
      "Try the same approach on a blues moving between F7 and B♭7. A and E♭ describe F7. A♭ and D describe B♭7. Both upper voices can fall by half step while the bass moves from F to B♭."
    ],
    example: example("A blues change in two hands", "Play the single bass with the left hand and the two close-moving voices with the right.", 76, [
      hit("F7", 4, "F2 Eb4 A4"), hit("B♭7", 4, "Bb2 D4 Ab4"), hit("F7", 4, "F2 Eb4 A4")
    ]),
    steps: ["Play only E♭ and A, then D and A♭. Keep your right hand in the same area of the keyboard.", "Add the roots. Play each guide tone separately before sounding both together.", "Move the idea to a B♭ blues. Find the closest pair of guide tones for E♭7 and return to B♭7."],
    check: "Play the I7–IV7–I7 shells in F and B♭, twice in each key, with both upper voices moving by half step.",
    reading: { "levine-piano": "Chapter 3", jazzology: "Chapter 6, rooted voicings", "omt-voicings": "Omitting notes and voice leading" }
  },
  {
    id: "rootless-voicings", track: "voicings", title: "Play a rootless ii–V–I", minutes: 15,
    summary: "Hold a four-note shape nearly still while the bass defines three different chords.",
    explanation: [
      "When a bass player supplies D, the left hand can play F–A–C–E above it for Dm9. Move C down to B and leave F, A and E in place. Over a G bass, these same fingers now supply the seventh, ninth, third and thirteenth of G13.",
      "For Cmaj9, move F to E, A to G and the higher E to D, keeping B. The new shape is E–G–B–D. Without the bass these grips have several possible names. Hear them against their roots before trying them alone."
    ],
    example: example("One moving finger into G13", "Each root is included for context. The four pitches above it are the pianist’s rootless part.", 68, [
      hit("Dm9", 2, "D2 F3 A3 C4 E4"), hit("G13", 2, "G2 F3 A3 B3 E4"), hit("Cmaj9", 4, "C2 E3 G3 B3 D4")
    ]),
    steps: ["Sound each root with the left hand and the corresponding upper four notes with the right.", "Play D–G–C one octave lower, then sing those roots while moving the shapes to your left hand.", "Try the alternate position for Dm9, C–E–F–A. Find the single half-step adjustment that changes it into a rootless G13."],
    check: "Play both Dm9 positions through G13 without searching for the common tones. Sing the bass clearly throughout.",
    reading: { "levine-piano": "Chapter 7", jazzology: "Chapter 6, four-note one-hand voicings", smith: "Section VII, voice leading with rootless chords" }
  },
  {
    id: "choose-an-extension", track: "voicings", title: "Choose a ninth or thirteenth", minutes: 12,
    summary: "Add one upper note to a dominant shell and choose its resolution by ear.",
    explanation: [
      "Over G7, A is the ninth and E is the thirteenth. Both are familiar scale notes heard above the chord’s seventh. Begin with the guide tones B and F so the dominant quality remains audible while you explore the upper voice.",
      "A can fall by a whole step to G over Cmaj7. E can stay put and become the tonic chord’s third. Now try A♭, the flat ninth of G7. Its half-step fall to G sounds different from the whole-step descent of A."
    ],
    example: example("Three upper-voice choices", "Compare the top lines A–G, E–E and A♭–G. The harmony resolves to C each time.", 72, [
      hit("G9", 2, "G2 B3 F4 A4"), hit("Cmaj7", 2, "C3 B3 E4 G4"), hit("G13", 2, "G2 F3 B3 E4"), hit("Cmaj7", 2, "C3 G3 B3 E4"), hit("G7♭9", 2, "G2 B3 F4 Ab4"), hit("Cmaj7", 2, "C3 B3 E4 G4")
    ]),
    steps: ["Play just the three upper lines while holding the two bass roots in turn.", "Add the guide tones under each line and sing the moving extension by name.", "Repeat over C7 moving to Fmaj7. Use D, A and D♭ as your three starting colors."],
    check: "Demonstrate all three treatments in C and F, identifying the scale degree of the top note on each dominant.",
    reading: { santisi: "Chapter 4", "berklee-harmony": "Chapter 1, optional colors for V7", "omt-voicings": "Adding extensions" }
  },
  {
    id: "drop-two", track: "voicings", title: "Open a melody with drop 2", minutes: 14,
    summary: "Lower the second-highest voice of a close chord and keep its melody in place.",
    explanation: [
      "Put F, A, C and E in close position. Count voices from the top. E is first and C is second. Lower C one octave. The new order is C–F–A–E. The melody still lands on E while a larger interval opens immediately underneath it.",
      "The starting chord can be any inversion. For a Dm7 with F at the top, begin A–C–D–F. D is the second note down, so the drop-2 result is D–A–C–F. The member you move depends on the top note you chose."
    ],
    example: example("Close and open pairs", "Hear Fmaj7 with E on top, then Dm7 with F on top. Each pair keeps the same four pitch names.", 76, [
      hit("Fmaj7 · close", 2, "F3 A3 C4 E4"), hit("Fmaj7 · drop 2", 2, "C3 F3 A3 E4"), hit("Dm7 · close", 2, "A3 C4 D4 F4"), hit("Dm7 · drop 2", 2, "D3 A3 C4 F4")
    ]),
    steps: ["Play each close chord and pause on its second-highest note. Move only that note down an octave.", "Split each new shape across the hands. Keep the top note slightly louder and listen for an unbroken melody.", "Build E♭maj7 with G on top in close position. Identify which note drops and verify that G stays on top."],
    check: "Starting from three different close inversions, name the voice to drop, play the new voicing and preserve the melody.",
    reading: { drop: "Chapter 1, getting started", santisi: "Chapter 8", "boling-online": "Drop 2 and drop 3 seventh-chord voicings" }
  },
  {
    id: "quartal-shapes", track: "voicings", title: "Build a chord in fourths", minutes: 11,
    summary: "Move a stack of fourths over a D pedal and hear modal color without changing bass roots.",
    explanation: [
      "A quartal shape stacks fourths. Starting at E and moving up two perfect fourths gives E–A–D. The shape has a more open middle than a stack of thirds. The pedal note D underneath helps your ear keep its tonal center.",
      "Within D Dorian, E–A–D, D–G–C and G–C–F are all stacks of perfect fourths. Sliding among them changes the upper color even while the bass remains D. Use the top notes D, C and F as a small melody."
    ],
    example: example("Three colors over a D pedal", "The low D repeats. Listen to D–C–F–D at the top of the right hand.", 76, [
      hit("E–A–D", 2, "D2 E3 A3 D4"), hit("D–G–C", 2, "D2 D3 G3 C4"), hit("G–C–F", 2, "D2 G3 C4 F4"), hit("E–A–D", 2, "D2 E3 A3 D4")
    ]),
    steps: ["Build each upper chord a fourth at a time. Play its outside notes and sing the middle one.", "Alternate the three shapes over low D for eight bars, varying their rhythm.", "Move the pedal and shapes up a whole step to E Dorian. Spell the top line before playing."],
    check: "Play the three quartal colors from memory in D and E Dorian and sing each top line over the pedal.",
    reading: { "levine-piano": "Chapter 13", santisi: "Chapters 9 and 16", berkman: "Chapter 19, pedals" }
  },
  {
    id: "upper-structures", track: "voicings", title: "Put a triad above a dominant", minutes: 15,
    summary: "Use a familiar major triad to find three upper colors on a dominant chord.",
    explanation: [
      "Hold E and B♭ as the third and seventh of C7. Above them, play D major, spelled D–F♯–A. Heard against C, those three notes supply 9, ♯11 and 13. A major triad you already know gives you a reliable way to locate that particular sound.",
      "The choice of upper triad affects the melody. Here the upper triad is inverted so F♯ is on top. It rises to G as the chord resolves to Fmaj9. The ♯11 of C becomes the ninth of F by moving one key."
    ],
    example: example("D major over a C7 shell", "First hear the triad by itself. Hear it again over C7, then follow F♯ upward to G.", 66, [
      hit("D major", 2, "A4 D5 F#5"), hit("C13♯11", 2, "C2 E3 Bb3 A4 D5 F#5"), hit("Fmaj9", 4, "F2 A3 E4 C5 G5")
    ]),
    steps: ["Sound C in the bass, then E and B♭. Sing D, F♯ and A separately against this shell.", "Build the chord over F7 using G major above A and E♭. Identify all three tensions.", "Try two inversions of the upper triad. Choose a landing note on the following tonic for each melody."],
    check: "Build this upper structure over C7, F7 and B♭7, naming its ninth, sharp eleventh and thirteenth from memory.",
    reading: { santisi: "Chapter 10", "levine-piano": "Chapter 14", jazzology: "Chapter 2, upper structures" }
  },
  {
    id: "melody-on-top", track: "voicings", title: "Voice the chord beneath the melody", minutes: 14,
    summary: "Arrange three melody notes by keeping the lead voice audible above the changing chords.",
    explanation: [
      "Take the three-note line A–G–E over Dm7, G7 and Cmaj7. Each melody note supplies information about the current chord. A is the fifth of Dm7, G is the root of G7 and E is the third of Cmaj7.",
      "Place the melody first, then fit the third and seventh underneath wherever the hand allows. An upper note can disappear when a thick chord is too loud. Play the supporting fingers softly, or remove a doubled note to make the phrase easier to hear."
    ],
    example: example("A–G–E as a top line", "Sing the upper melody while listening to the guide tones F and C, B and F, then B and E.", 70, [
      hit("Dm7 · A", 2, "D3 F3 C4 A4"), hit("G7 · G", 2, "G2 B3 F4 G4"), hit("Cmaj7 · E", 4, "C3 G3 B3 E4")
    ]),
    steps: ["Sing A–G–E with half notes on A and G and a whole note on E.", "Join bass and melody first. Add one inner guide tone at a time and keep the melody a little louder.", "Change the melody to F–F–E over the same changes. Rebuild the inner parts below it."],
    check: "Record both melodies with the chords. On playback, sing each top line from start to finish without consulting the keys.",
    reading: { santisi: "Chapter 3", berkman: "Part I, adding chords to melodies", "omt-voicings": "Spacing and smooth voice leading" }
  },
  {
    id: "swing-eighths", track: "rhythm", title: "Place a swung eighth note", minutes: 9,
    summary: "Keep the quarter-note pulse steady while changing where the offbeats fall.",
    explanation: [
      "Tap four even quarter notes. With straight eighths, the second attack falls halfway between two taps. For a first swing exercise, divide a beat into three equal parts and put the second attack on the last part. The next downbeat still arrives at the same time.",
      "A triplet division gives you a starting sound. Actual swing placement changes with tempo, player, articulation and ensemble. Listen to a recorded phrase and copy its attack and release as well as its timing."
    ],
    example: example("Straight, then swung", "The two bars have the same pitches and tempo. In the second bar, every offbeat comes later.", 90, [
      hit("1", .5, "D4"), hit("and", .5, "F4"), hit("2", .5, "A4"), hit("and", .5, "G4"), hit("3", 1, "F4"), hit("4", 1, "D4"),
      hit("1", 2/3, "D4"), hit("late and", 1/3, "F4"), hit("2", 2/3, "A4"), hit("late and", 1/3, "G4"), hit("3", 1, "F4"), hit("4", 1, "D4")
    ]),
    steps: ["Tap the quarter notes through both bars. Say the subdivisions while keeping your foot steady.", "Play only D on every attack until you can switch the placement without changing the beat.", "Listen to the swing examples in the reading. Choose two beats from one recording and echo the placement by ear."],
    check: "Play four alternating bars of straight and swung eighths at 90 bpm while every third beat lands with the click.",
    reading: { "omt-swing": "The basic swing groove", terefenko: "Chapter 2", "jazz-america": "Performance practices and audio snippets" }
  },
  {
    id: "backbeat-click", track: "rhythm", title: "Put the click on two and four", minutes: 10,
    summary: "Use a half-speed metronome to feel the full bar between clicks.",
    explanation: [
      "At a quarter-note tempo of 96 bpm, a metronome set to 48 clicks every two beats. Decide that the clicks are beats two and four. Quietly count one before the first click, and keep your foot on all four beats.",
      "Backbeat placement can drift if you accidentally promote a click to beat one. Keep a low bass note on your own beat one and a light chord on beat three. In the example, high Cs stand in for the clicks."
    ],
    example: example("Hear four beats around two clicks", "Low F starts each bar, a chord marks beat three, and the high C marks beats two and four.", 96, [
      hit("1 · bass", 1, "F2"), hit("2 · click", 1, "C6"), hit("3 · chord", 1, "A3 Eb4"), hit("4 · click", 1, "C6"),
      hit("1 · bass", 1, "F2"), hit("2 · click", 1, "C6"), hit("3 · chord", 1, "A3 Eb4"), hit("4 · click", 1, "C6")
    ]),
    steps: ["Play the example and clap only on the high Cs. Speak all four counts.", "Set a metronome to 48. Hear two clicks as two and four, then enter with low F on the following one.", "Alternate F7 and B♭7 every bar. Keep counting aloud for four bars, then count internally for four."],
    check: "Maintain eight bars at 96 bpm against a 48 bpm click and finish with a single bass note between clicks on beat one.",
    reading: { "omt-swing": "Backbeat", "jazz-america": "The rhythm section", santisi: "Chapter 6" }
  },
  {
    id: "charleston-cell", track: "rhythm", title: "Comp with a two-attack rhythm", minutes: 10,
    summary: "Place a chord on beat one and the swung offbeat of two, then leave the rest of the bar open.",
    explanation: [
      "A common Charleston comping cell puts one attack on beat one and another on the “and” of two. The second attack arrives just before beat three. The silence afterward is part of what makes the rhythm recognizable.",
      "Count one, two, three, four continuously and sing the rhythm on top. A short chord release keeps the offbeat clear. Holding the pedal down tends to hide the silence that separates the attacks."
    ],
    example: example("Two attacks over a blues change", "Count four beats per chord. The second attack lands on the last triplet subdivision of beat two.", 90, [
      hit("1 · F7", 2/3, "F3 A3 Eb4"), hit("Space", 1), hit("and of 2", 1/3, "F3 A3 Eb4"), hit("3–4 · rest", 2),
      hit("1 · B♭7", 2/3, "Bb2 Ab3 D4"), hit("Space", 1), hit("and of 2", 1/3, "Bb2 Ab3 D4"), hit("3–4 · rest", 2)
    ]),
    steps: ["Clap the attacks on one chord for four bars and speak the numbers through the silence.", "Use one F7 shell and match the short releases in the example. Change to B♭7 on the next bar.", "For a variation, keep beat one and move the second hit to the “and” of three. Alternate that version with the original."],
    check: "Play four bars of each pattern and return to the original without losing the next downbeat.",
    reading: { santisi: "Chapters 5–6", "levine-piano": "Chapter 21", "omt-swing": "Syncopation" }
  },
  {
    id: "anticipate-a-change", track: "rhythm", title: "Anticipate the next chord", minutes: 11,
    summary: "Move a right-hand chord an eighth note early while the new bass still arrives on beat one.",
    explanation: [
      "An anticipation sounds material from the next harmony before the written change. Here the left-hand bass moves from D to G at the barline. The right hand already gives you G7 on the “and” of four in the preceding bar.",
      "The early chord and on-time bass temporarily pull in different directions. The new bar becomes clear when the bass arrives. Start with even eighths so you can locate the exact displacement, then experiment with a later, swung offbeat."
    ],
    example: example("Early shell, on-time bass", "The opening Dm7 lasts three and a half beats. Hear B and F enter just before the bass reaches G.", 78, [
      hit("1 · Dm7", 3.5, "D3 F3 C4"), hit("and of 4 · G7", .5, "F3 B3"), hit("1 · G bass", 4, "G2 F3 B3"), hit("1 · Cmaj7", 4, "C3 E3 B3")
    ]),
    steps: ["Count even eighths aloud. Clap the “and” of four, then tap your foot on the following one.", "Alternate a version with the shell on beat one and a version with the shell early. Keep the bass on the downbeat both times.", "Apply the same device to C7 arriving on Fmaj7, anticipating the new F voicing before the bass F."],
    check: "Record four early chord entries. Tap along with the recording and verify that all four bass changes land on beat one.",
    reading: { santisi: "Chapters 5–6", jazzology: "Chapter 9", "omt-swing": "Syncopation" }
  },
  {
    id: "bossa-texture", track: "rhythm", title: "Separate the hands in a bossa groove", minutes: 14,
    summary: "Coordinate an even-eighth upper rhythm with a steady two-beat bass pattern.",
    explanation: [
      "A practical solo-piano starting point for bossa nova is a bass on beats one and three with lightly syncopated chords above. The example is a two-bar practice pattern. Its even eighths and gentle attacks give it a different shape from the swung patterns earlier in this track.",
      "Use root and fifth for each bass pair. Let the right hand enter between bass notes as well as together with them. Once the parts feel independent, you can vary the syncopation while the lower voice keeps the pulse."
    ],
    example: example("A two-bar bossa exercise", "Bar one is Cm7, bar two is F7. Count straight eighths and follow the bass on one and three.", 92, [
      hit("1 · Cm7", 1.5, "C3 Eb4 Bb4"), hit("and of 2", .5, "Eb4 Bb4"), hit("3 · G bass", 1.5, "G2"), hit("and of 4", .5, "Eb4 Bb4"),
      hit("1 · F bass", .5, "F2"), hit("and of 1", 1.5, "Eb4 A4"), hit("3 · C bass and chord", 1, "C3 Eb4 A4"), hit("4 · chord", 1, "Eb4 A4")
    ]),
    steps: ["Loop only the four bass notes C–G–F–C with two beats per note.", "Tap the upper-chord attacks on your knee while the other hand plays bass. Keep all offbeats even.", "Put both parts on the keyboard. Change the second bar’s final attack and check that the next bass still enters on time."],
    check: "Play six two-bar loops at 92 bpm with even offbeats and uninterrupted bass on one and three.",
    reading: { "berklee-course": "Syllabus, bossa nova", santisi: "Chapters 2 and 6" }
  },
  {
    id: "walking-bass", track: "rhythm", title: "Walk into the next root", minutes: 14,
    summary: "Build a quarter-note bass line backward from its destination and choose a chromatic approach.",
    explanation: [
      "A walking line carries time as well as harmony. Choose the root that must arrive on beat one of the next bar, then find a note a half step above or below it for beat four. Chord tones are reliable material for beats one through three.",
      "From F7 toward B♭7, use F–A–C on the first three beats and B natural on beat four. B falls by half step to B♭. To return to F, the line B♭–D–F–E leads upward a half step into F."
    ],
    example: example("Two destinations in an F blues", "Each attack is one quarter note until the final arrival. Listen for B–B♭ and E–F across the barlines.", 96, [
      hit("F", 1, "F2"), hit("A", 1, "A2"), hit("C", 1, "C3"), hit("B", 1, "B2"), hit("B♭", 1, "Bb2"), hit("D", 1, "D3"), hit("F", 1, "F3"), hit("E", 1, "E3"), hit("F", 2, "F3")
    ]),
    steps: ["Play only beats four and one across both changes, counting the missing beats.", "Fill the first three beats of each bar and make every quarter the same length.", "Play a soft guide-tone pair with the right hand on beat two of each bar while the left hand walks."],
    check: "Create a second route to both roots at 96 bpm, with a clear chromatic approach on each fourth beat.",
    reading: { santisi: "Chapter 7", "jazz-america": "Rhythm section, bass", "berklee-course": "Jazz bass lines" }
  },
  {
    id: "comping-space", track: "rhythm", title: "Answer a soloist with space", minutes: 11,
    summary: "Listen to the end of a melodic phrase and place an answering chord where it can be heard.",
    explanation: [
      "Comping is a conversation. Listen for how much room a phrase occupies, where it ends, and how loud it is. A sparse answer can be one chord voiced below the melody. Repeating that chord many times would change the character of the exchange.",
      "In this exercise the high register is the soloist. Copy the contour of the phrase with your voice. Wait for its last note to release, then answer lower on the keyboard. The gap lets each player’s gesture remain distinct."
    ],
    example: example("A high call and a low answer", "The melody takes beats one through three. A short lower-register chord answers on beat four.", 84, [
      hit("Call", .5, "A4"), hit("Call", .5, "C5"), hit("Call", 1, "D5"), hit("Release", 1, "A4"), hit("Answer", .5, "F3 A3 C4 E4"), hit("Space", .5),
      hit("Call", 1, "G4"), hit("Call", .5, "Bb4"), hit("Call", .5, "A4"), hit("Release", 1, "F4"), hit("Answer", .5, "G3 Bb3 D4 F4"), hit("Space", .5)
    ]),
    steps: ["Listen through both bars and tap only the two answering attacks.", "Play the lower chords with the audio. Keep their volume below the recorded high line.", "Take turns with a partner, or sing a different phrase yourself. Place one answer after each phrase and occasionally let a whole bar pass."],
    check: "Accompany four different phrases, leave audible space around each ending and place at least one full bar of rest.",
    reading: { "jazz-america": "Call and response in swing arrangements", jazzology: "Chapter 9", "levine-piano": "Chapter 21" }
  },
  {
    id: "chord-tone-targets", track: "improvisation", title: "Aim for the next third", minutes: 12,
    summary: "Shape a line by choosing its destination before you decide how to get there.",
    explanation: [
      "Write A over Fmaj7, F♯ over D7 and G over Gm7. Those first two notes are chord thirds. G is the root of the arrival. Playing them on strong beats makes the change in harmony audible even when you leave your left hand out.",
      "Now fill the space before each target with one or two nearby notes. D and E lead into F♯ by step, and A can descend into G. If the line becomes busy, remove a passing note and keep the same destination."
    ],
    example: example("Three targets in F", "Follow the high A, F♯ and G at the three chord changes. The low notes announce the roots.", 80, [
      hit("Fmaj7 · A", 2, "F3 A4"), hit("D", 1, "D4"), hit("E", 1, "E4"), hit("D7 · F♯", 2, "D3 F#4"), hit("A", 2, "A4"), hit("Gm7 · G", 4, "G3 G4")
    ]),
    steps: ["Play the roots with the left hand and sing only the targets. Leave the intervening beats empty.", "Invent a new route into F♯ using a different rhythm. Keep the downbeat arrival fixed.", "Repeat the idea over B♭maj7, G7 and Cm7. Work out the first two chord thirds before playing."],
    check: "Improvise three distinct approaches to the same three targets without missing any of the changes.",
    reading: { santisi: "Chapter 13", "levine-theory": "Chapter 6", "berklee-course": "Chord-tone soloing" }
  },
  {
    id: "enclosures", track: "improvisation", title: "Enclose a target note", minutes: 12,
    summary: "Approach a chord tone from both sides and control the beat on which it arrives.",
    explanation: [
      "An enclosure places notes from above and below around a target before landing on it. To aim for E over Cmaj7, play F, D♯, then E. The neighboring pitches gather a little tension that the final half step releases.",
      "If you want the target on beat one, begin the two approach notes in the preceding bar. Work backward from that downbeat. An enclosure is useful inside a phrase when its arrival has a clear rhythmic and harmonic purpose."
    ],
    example: example("Circle the third of Cmaj7", "A G7 shell starts the bar. F and D♯ come on four and its offbeat. E arrives with the next bass.", 76, [
      hit("G7 · beats 1–3", 3, "G2 B3 F4"), hit("F", .5, "F4"), hit("D♯", .5, "D#4"), hit("Cmaj7 · E", 3, "C3 B3 E4"), hit("Space", 1)
    ]),
    steps: ["Sing F–D♯–E over a C bass, then play the notes while keeping E the most settled sound.", "Play three beats of G7 and land both E and C bass on beat one of the next bar.", "Target A over Fmaj7 with B♭–G♯–A. Then move the idea to the third of B♭maj7 and spell its neighbors."],
    check: "Enclose the thirds of Cmaj7, Fmaj7 and B♭maj7 and land all three on a downbeat at 76 bpm.",
    reading: { santisi: "Chapter 13, approach notes", jazzology: "Chapter 12", "boling-online": "Diatonic intervals and chromatic approaches" }
  },
  {
    id: "motif-development", track: "improvisation", title: "Develop a three-note motif", minutes: 13,
    summary: "Keep a small idea recognizable while changing its rhythm, starting pitch or ending.",
    explanation: [
      "A motif is a small idea you can recognize when it returns. This one contains three notes and a long–short–short rhythm. A listener can follow a new version if you preserve one of those features.",
      "Try moving the pitch contour to a different scale degree with the rhythm untouched. Then keep the original pitches and delay their entrance. Play the original again between variations so you can hear which change you made."
    ],
    example: example("A motif in three versions", "The first two versions share a rhythm and rising contour. The third brings the original pitches back one beat later.", 84, [
      hit("A", 1, "A4"), hit("C", .5, "C5"), hit("D", .5, "D5"), hit("Rest", 2),
      hit("G", 1, "G4"), hit("B♭", .5, "Bb4"), hit("C", .5, "C5"), hit("Rest", 2),
      hit("Delayed entrance", 1), hit("A", 1, "A4"), hit("C", .5, "C5"), hit("D", .5, "D5"), hit("Rest", 1)
    ]),
    steps: ["Sing the original motif twice and clap just its rhythm.", "Make a new version beginning on E over an F bass. Preserve the rhythm and upward direction.", "Improvise eight bars. Return to the original in bars one, four and eight. Change only one musical feature in each other bar."],
    check: "Play a motif and three identifiable variations. On playback, say which feature stayed the same in each.",
    reading: { terefenko: "Chapter 21, phrase models", santisi: "Chapter 14, rhythmic displacement", jazzology: "Chapter 12" }
  },
  {
    id: "blues-language", track: "improvisation", title: "Move between blue and major thirds", minutes: 13,
    summary: "Give a blues phrase direction by hearing A♭ against A natural over F7.",
    explanation: [
      "The F minor blues scale is F–A♭–B♭–B–C–E♭, with B acting as a chromatic passing pitch between the fourth and fifth. F7 contains A natural. Blues performance often draws expression from the tension between minor-third color and the major third of the chord.",
      "The fixed keys of a piano cannot bend a single note continuously. Try playing A♭ briefly before A, then compare it with sustaining A♭ against the F7 harmony. The attack, length and destination all shape the effect."
    ],
    example: example("Two kinds of third over F", "The first statement moves quickly through A♭ to A. The answer holds A♭ and falls to F.", 74, [
      hit("F7", 1, "F2 Eb3 A3"), hit("A♭", .5, "Ab4"), hit("A", .5, "A4"), hit("C", 1, "C5"), hit("Rest", 1),
      hit("F7", 1, "F2 Eb3 A3"), hit("A♭", 1.5, "Ab4"), hit("F", 1.5, "F4")
    ]),
    steps: ["Play F7 softly and sing its major third. Sing the neighboring A♭ and slide your voice back to A.", "Answer the audio with a new three- or four-note phrase that uses both thirds.", "Over B♭7, repeat the experiment with D♭ and D. Complete a twelve-bar chorus using just these two local gestures and rests."],
    check: "Play a blues chorus with a clear A♭–A gesture over F7 and D♭–D over B♭7, while keeping your place in the form.",
    reading: { "levine-theory": "Chapter 10", jazzology: "Chapter 3, blues scales", "omt-blues": "Basic blues and jazz blues" }
  },
  {
    id: "dorian-color", track: "improvisation", title: "Hear the sixth of Dorian", minutes: 11,
    summary: "Compare Dorian and natural minor over the same Dm7 chord by changing a single pitch.",
    explanation: [
      "D Dorian uses D–E–F–G–A–B–C. D natural minor uses B♭ in place of B. Both scales include all four chord tones of Dm7, so the chord symbol alone can leave the sixth open. The melody and the musical context help you decide.",
      "Listen to A–B–C, then A–B♭–C against D. The two upper steps change size. Staying in one key and altering only the sixth makes the modal difference easier to recognize."
    ],
    example: example("A choice between B and B♭", "A Dm7 shell introduces each phrase. Sing the middle of the three-note rise on the second hearing.", 78, [
      hit("Dm7", 1, "D3 F3 C4"), hit("A", 1, "A4"), hit("B", 1, "B4"), hit("C", 1, "C5"),
      hit("Dm7", 1, "D3 F3 C4"), hit("A", 1, "A4"), hit("B♭", 1, "Bb4"), hit("C", 1, "C5")
    ]),
    steps: ["Hold D in the bass and alternate the two three-note rises without looking at the labels.", "Make a two-bar Dorian phrase in which B lasts at least one full beat. Repeat in natural minor with B♭.", "Move to G and sing the two sixths over Gm7. Then listen to “So What” on Kind of Blue and hum the change of tonal center at the bridge."],
    check: "Identify the two sixths by ear over D and G, then improvise a short phrase that clearly features each one.",
    reading: { terefenko: "Chapters 7–8", santisi: "Chapter 16", "levine-theory": "Chapter 3", "miles-modal": "So What" }
  },
  {
    id: "bebop-passing-tone", track: "improvisation", title: "Place a bebop passing tone", minutes: 14,
    summary: "Add a chromatic note and hear how it changes which tones fall on the numbered beats.",
    explanation: [
      "A common dominant bebop collection adds a natural seventh to Mixolydian. Over G7, descend G–F♯–F–E–D–C–B–A in eighth notes. If G starts on beat one, the numbered beats carry G, F, D and B, all chord tones.",
      "F♯ is a passing pitch between the root G and the chord’s minor seventh F. Starting on another subdivision or skipping a note changes the alignment. You can use that freedom once you can hear where the line lands."
    ],
    example: example("Chord tones on the beat", "The pitches on beats one through four are G, F, D and B. The following downbeat returns to G.", 94, [
      hit("1 · G", 2/3, "G5"), hit("F♯", 1/3, "F#5"), hit("2 · F", 2/3, "F5"), hit("E", 1/3, "E5"),
      hit("3 · D", 2/3, "D5"), hit("C", 1/3, "C5"), hit("4 · B", 2/3, "B4"), hit("A", 1/3, "A4"), hit("1 · G", 2, "G4")
    ]),
    steps: ["Play only G, F, D and B in quarter notes while holding a G7 shell.", "Fill every offbeat with the indicated passing note and accent the chord tones lightly.", "Begin the same line an eighth early. Hear which pitches now land on the beat, then restore the original placement."],
    check: "Play the line on G7 and C7 and say which four chord tones fall on the beat in each key.",
    reading: { "levine-theory": "Chapter 7", terefenko: "Chapter 15", "boling-online": "Voicing, arpeggio and bebop scale" }
  },
  {
    id: "trade-two-bars", track: "improvisation", title: "Trade two-bar phrases", minutes: 12,
    summary: "Answer the shape or rhythm of a phrase and make the handoff clear.",
    explanation: [
      "In trading, players take turns for an agreed number of bars while everyone keeps the form. Start with two bars each. An answer can reuse the caller’s opening rhythm, reverse its direction or finish a musical thought that the caller left open.",
      "Reserve part of the final bar for listening. A clear entrance at the next turn often matters more to the conversation than squeezing one more note into your own turn."
    ],
    example: example("A two-bar call and two bars for you", "Listen to the short–short–long opening over B♭. Answer in the eight silent beats and leave room before the next call.", 88, [
      hit("B♭", .5, "Bb4"), hit("D", .5, "D5"), hit("F", 2, "F5"), hit("Space", 1), hit("E♭", 1, "Eb5"), hit("D", 1, "D5"), hit("C", 2, "C5"), hit("Your two bars", 8)
    ]),
    steps: ["Clap the original rhythm, then answer with the same rhythm on different pitches from B♭ major.", "Make a second answer that begins where the call ended, on C, and finishes on B♭.", "Take four turns. Make one answer very sparse, one rhythmically similar and one that quotes only the last two notes."],
    check: "Complete four exchanges with an on-time entrance every two bars and an audible connection between call and answer.",
    reading: { "jazz-elements": "Improvisation and conversation", "jazz-america": "Call and response", jazzology: "Chapter 12" }
  },
  {
    id: "twelve-bar-blues", track: "repertoire", title: "Keep your place in a twelve-bar blues", minutes: 16,
    summary: "Hear the three four-bar phrases and find bars five, nine and one without watching a chart.",
    explanation: [
      "Learn this F blues as three phrases. Bars 1–4 stay on F7. Bars 5–8 spend two bars on B♭7 and two back on F7. Bars 9–12 move through C7, B♭7, F7 and C7, one bar each. The last dominant turns the music around for another chorus.",
      "This is one basic blues form. Jazz blues can add quick changes, ii–Vs and passing chords while keeping the twelve-bar frame. In Count Basie’s 1937 recording of “One O’Clock Jump,” follow the listening guide and count a twelve-bar piano chorus after the introduction."
    ],
    example: example("An entire F blues", "Each chord lasts one four-beat bar. Tap the beginning of bars one, five and nine a little more firmly.", 100, [
      hit("1 · F7", 4, "F2 A3 Eb4"), hit("2 · F7", 4, "F2 A3 Eb4"), hit("3 · F7", 4, "F2 A3 Eb4"), hit("4 · F7", 4, "F2 A3 Eb4"),
      hit("5 · B♭7", 4, "Bb2 Ab3 D4"), hit("6 · B♭7", 4, "Bb2 Ab3 D4"), hit("7 · F7", 4, "F2 A3 Eb4"), hit("8 · F7", 4, "F2 A3 Eb4"),
      hit("9 · C7", 4, "C3 Bb3 E4"), hit("10 · B♭7", 4, "Bb2 Ab3 D4"), hit("11 · F7", 4, "F2 A3 Eb4"), hit("12 · C7", 4, "C3 Bb3 E4")
    ]),
    steps: ["Play the roots and say the bar numbers through one chorus. On the next pass, only say one, five and nine.", "Sing a short call in bars one and two. Answer it in bars five and six and leave bar twelve open to hear the turnaround.", "Play two choruses without the chart. End the second by holding F instead of using its final C7 turnaround."],
    check: "Play twenty-four bars without a restart, land on IV in bar five of each chorus and clearly signal the final ending.",
    reading: { "omt-blues": "Basic blues", "berklee-harmony": "Chapter 6", "basie-guide": "Section B, Count Basie" }
  },
  {
    id: "aaba-form", track: "repertoire", title: "Navigate a thirty-two-bar AABA form", minutes: 18,
    summary: "Hear the bridge coming and return to the last A section without relying on a bar counter.",
    explanation: [
      "An AABA chorus commonly has four eight-bar sections. The first two As establish familiar material, the B section or bridge provides contrast, and the final A returns home. In this study each harmonic block lasts two bars until the final cadence.",
      "For A, use B♭maj7, Gm7, Cm7 and F7. For the bridge, use D7, G7, C7 and F7. The second A ends in the same place as the first, so keep track of the larger phrase and prepare the D7 arrival at bar seventeen."
    ],
    example: example("AABA in B♭", "Each labeled block covers two bars except the last two, which take one bar each. The bridge starts with D7.", 112, [
      hit("A1 · B♭maj7", 8, "Bb2 A3 D4"), hit("Gm7", 8, "G2 F3 Bb3"), hit("Cm7", 8, "C3 Bb3 Eb4"), hit("F7", 8, "F2 A3 Eb4"),
      hit("A2 · B♭maj7", 8, "Bb2 A3 D4"), hit("Gm7", 8, "G2 F3 Bb3"), hit("Cm7", 8, "C3 Bb3 Eb4"), hit("F7", 8, "F2 A3 Eb4"),
      hit("B · D7", 8, "D3 F#3 C4"), hit("G7", 8, "G2 F3 B3"), hit("C7", 8, "C3 E3 Bb3"), hit("F7", 8, "F2 A3 Eb4"),
      hit("A3 · B♭maj7", 8, "Bb2 A3 D4"), hit("Gm7", 8, "G2 F3 Bb3"), hit("Cm7", 8, "C3 Bb3 Eb4"), hit("F7", 4, "F2 A3 Eb4"), hit("B♭maj7", 4, "Bb2 A3 D4")
    ]),
    steps: ["Draw four boxes labeled A1, A2, B and A3. Sing one four-note bass outline for each box.", "Play the eight-bar bridge alone until the dominant chain leads you back to B♭ without a pause.", "Play one chorus of roots, then one chorus of shells. Announce the bridge and final A one bar before they arrive."],
    check: "Perform the thirty-two bars from memory and identify bars 9, 17 and 25 a bar ahead of each entrance.",
    reading: { terefenko: "Chapter 22", smith: "Section I, form", "jazz-elements": "Glossary, form and chorus" }
  },
  {
    id: "learn-a-head", track: "repertoire", title: "Learn a head from a recording", minutes: 16,
    summary: "Use singing, a known reference pitch and short sections to learn a melody by ear.",
    explanation: [
      "The head is the tune’s composed melody. First listen through an entire statement and notice where the phrases breathe. Then choose a short passage. Sing its rhythm and pitches away from the instrument before finding the first note on the keyboard.",
      "Start with the short original line below. Then try the process on “Autumn Leaves” from Cannonball Adderley’s Somethin’ Else. Let the introduction pass, locate the first melodic phrase from the theme and listen once more to where the piano leaves space around it."
    ],
    example: example("First hear it, then find it", "Use B♭ as a reference pitch. The original practice line starts on its fifth and returns to D. Two bars of silence follow.", 80, [
      hit("Reference · B♭", 2, "Bb3"), hit("Ready", 2), hit("F", 1, "F4"), hit("G", .5, "G4"), hit("B♭", .5, "Bb4"), hit("A", 2, "A4"),
      hit("F", 1, "F4"), hit("E♭", 1, "Eb4"), hit("D", 2, "D4"), hit("Echo here", 8)
    ]),
    steps: ["Listen once without playing. Sing the line in the quiet bars and tap its onsets.", "Find the opening and closing pitches. Fill in what you heard between them, checking only after a whole phrase.", "Try one short phrase from the Adderley recording. Record your version and compare its final note length and pickup placement with the recording."],
    check: "Play the practice line from memory and reproduce the rhythm and contour of one phrase from the recording on a second pass.",
    reading: { "levine-theory": "Chapters 19–20", terefenko: "Appendix D", "blue-note": "Autumn Leaves, the opening track" }
  },
  {
    id: "read-and-arrange", track: "repertoire", title: "Arrange a four-bar lead sheet", minutes: 16,
    summary: "Build a solo arrangement in layers, beginning with melody and bass.",
    explanation: [
      "Read the original chart one bar at a time. The chords are E♭maj7, Cm7, Fm7 and B♭7. In half notes the melody is G–B♭, G–E♭, A♭–G, then F–D. Begin with only that upper line and one bass note per bar.",
      "Add thirds and sevenths under the melody. G over Fm7 is the ninth, so you can hold it above A♭ and E♭ to hear its color. Keep the upper voice distinct and save a small rhythmic variation for the second pass."
    ],
    example: example("Original lead-sheet study in E♭", "Each bar has two melody notes. The chord is rearticulated with each note so you can compare the changing top voice.", 72, [
      hit("E♭maj7 · G", 2, "Eb3 D4 G4"), hit("B♭", 2, "Eb3 G3 D4 Bb4"), hit("Cm7 · G", 2, "C3 Eb3 Bb3 G4"), hit("E♭", 2, "C3 G3 Bb3 Eb4"),
      hit("Fm7 · A♭", 2, "F2 Eb4 Ab4"), hit("G", 2, "F2 Ab3 Eb4 G4"), hit("B♭7 · F", 2, "Bb2 Ab3 D4 F4"), hit("D", 2, "Bb2 F3 Ab3 D4")
    ]),
    steps: ["Play the melody alone from the note names. Sing while the left hand plays each root.", "Choose inner notes that change by small intervals. Use two hands and reduce the texture wherever the melody feels buried.", "Loop the chart, then finish with E♭maj7 after B♭7. Make the last melody note G, the third of the tonic."],
    check: "Perform the four bars twice and end on E♭. A listener should be able to sing the original eight melody notes from your recording.",
    reading: { santisi: "Chapter 3", "levine-theory": "Chapter 18", berkman: "Part I, harmonizing melodies" }
  },
  {
    id: "pedal-intro", track: "repertoire", title: "Set up the tune with a pedal intro", minutes: 13,
    summary: "Build a short introduction that establishes the tempo, key and entry point.",
    explanation: [
      "A pedal is a note sustained or repeated while the harmony above it changes. For a tune in F, hold C in the bass and alternate B♭ and C triads above it. B♭/C gives the fifth scale degree a suspended color, while the E in the C triad points clearly toward F.",
      "Choose the number of intro bars before you start. In the final bar, thin the texture or add a short pickup so the listener knows the tune is about to begin. Your first melody note should fit the harmony and arrive in time."
    ],
    example: example("Four-bar introduction in F", "The C pedal lasts four bars. A short G pickup leads to the melody note A as Fmaj7 arrives.", 86, [
      hit("1 · B♭/C", 4, "C2 F3 Bb3 D4"), hit("2 · C", 4, "C2 G3 C4 E4"), hit("3 · B♭/C", 4, "C2 F3 Bb3 D4"),
      hit("4 · C", 3, "C2 G3 C4 E4"), hit("Pickup · G", 1, "G4"), hit("Head · Fmaj7", 4, "F2 E3 C4 A4")
    ]),
    steps: ["Play the intro with one chord per bar and count four aloud. Feel F arriving after the pickup.", "Keep the bass C steady and change only the upper register or rhythm in the third bar.", "Transpose your intro to B♭, holding F below E♭ and F triads. Choose a pickup that leads into D over B♭maj7."],
    check: "Give two four-bar intros in different keys, each followed by a clear melody entrance on the first beat of the tune.",
    reading: { berkman: "Chapter 19, pedals", jazzology: "Chapter 11, pedal point", "berklee-course": "Introductions and endings" }
  },
  {
    id: "tag-an-ending", track: "repertoire", title: "Turn the last two bars into a tag", minutes: 13,
    summary: "Repeat a cadential fragment, then signal the final tonic with a change in rhythm and register.",
    explanation: [
      "A tag extends the end of a performance by repeating a small portion of the closing phrase. Set up Gm7–C7 leading to F. The first time you reach F, move quickly through D7 to restart the cadential fragment. The second time, settle on F6/9.",
      "In F6/9, D is the sixth and G is the ninth. An F major triad with these added notes makes a clear resting place. Decide exactly when to release the final chord. A coordinated release is as audible as an attack."
    ],
    example: example("Repeat once, then settle", "The first tonic lasts two beats and moves to D7. The final tonic lasts a whole bar.", 76, [
      hit("Gm7", 2, "G2 F3 Bb3"), hit("C7", 2, "C3 E3 Bb3"), hit("Fmaj7", 2, "F2 E3 A3"), hit("D7", 2, "D3 F#3 C4"),
      hit("Gm7", 2, "G2 F3 Bb3"), hit("C7", 2, "C3 E3 Bb3"), hit("F6/9", 4, "F2 A3 D4 G4")
    ]),
    steps: ["Play through once and say “again” at the first tonic, then “end” at the second.", "For the second pass, move the top note of the final voicing up or down to a comfortable register and lengthen the last release.", "Create the equivalent ending in C with Dm7, G7, Cmaj7, A7 and a final C6/9."],
    check: "Play two versions of the tag and make the final arrival clear enough that someone can clap the ending with you.",
    reading: { "berklee-course": "Introductions and endings", "omt-cadence": "Turnarounds", berkman: "Chapter 4, cadences and turnarounds" }
  },
  {
    id: "last-light-performance", track: "repertoire", title: "Perform “Last Light”", minutes: 22,
    summary: "Join an original eight-bar head, an improvised chorus and a return to the theme in one take.",
    explanation: [
      "Learn this original study in F. Its eight bars are Fmaj7 | Am7 D7 | Gm7 | C7 | Am7 | D7♭9 | Gm7 C7 | F6/9. A space between two symbols inside a bar divides it into two beats per chord. The D dominants lead to Gm7 both times.",
      "The worked example plays the entire head. Each bar has two half-note melody pitches. They are A–C, E–F♯, G–B♭, A–G, C–E, E♭–D, B♭–G and A–F. Use these as anchors when the middle chorus becomes more exploratory."
    ],
    example: example("Last Light · complete head", "Play the upper melody with the audio. On a second pass, supply only the bass roots and listen for the two arrivals on Gm7.", 82, [
      hit("1 · Fmaj7", 2, "F2 E3 A4"), hit("C", 2, "F2 A3 E4 C5"), hit("2 · Am7", 2, "A2 G3 C4 E5"), hit("D7", 2, "D3 C4 F#5"),
      hit("3 · Gm7", 2, "G2 F3 Bb3 G4"), hit("B♭", 2, "G2 F3 Bb4"), hit("4 · C7", 2, "C3 E3 Bb3 A4"), hit("G", 2, "C3 E3 Bb3 G4"),
      hit("5 · Am7", 2, "A2 G3 C5"), hit("E", 2, "A2 C4 G4 E5"), hit("6 · D7♭9", 2, "D3 F#3 C4 Eb5"), hit("D", 2, "D3 F#3 C4 Eb4 D5"),
      hit("7 · Gm7", 2, "G2 F3 Bb4"), hit("C7", 2, "C3 E3 Bb3 G4"), hit("8 · F6/9", 2, "F2 D4 G4 A4"), hit("F", 2, "F2 A3 D4 G4 F5")
    ]),
    steps: ["Learn the head in two four-bar phrases. Play bass and melody before adding inner voices.", "For the solo chorus, limit yourself to a three-note motif. Aim for F♯ on the D7 in bar two and G as Gm7 arrives.", "Record the eight-bar head, eight bars of improvisation and the head again. Add a deliberate release to the last F6/9."],
    check: "Listen to the uninterrupted twenty-four-bar take. Verify both Gm7 arrivals, a recognizable return to the opening melody and an intentional final release.",
    reading: { "levine-theory": "Chapters 17–20", "berklee-course": "Solo-piano arranging", "jazz-elements": "Head, chorus and out-head" }
  }
];

// Printed keys and voice assignments for the original repertoire. Written pitches keep their own enharmonic spelling.
const printedKeys = {
  'intervals-by-ear':'D', inversions:'Dm', 'lead-sheet-symbols':'F', 'transpose-a-cell':'F', 'sing-then-find':'F',
  'minor-cadence':'Dm', turnaround:'Bb', 'shell-voicings':'F', 'drop-two':'F', 'swing-eighths':'Dm',
  'backbeat-click':'F', 'charleston-cell':'F', 'bossa-texture':'Cm', 'walking-bass':'F', 'comping-space':'F',
  'chord-tone-targets':'F', 'blues-language':'F', 'trade-two-bars':'Bb', 'twelve-bar-blues':'F',
  'aaba-form':'Bb', 'learn-a-head':'Bb', 'read-and-arrange':'Eb', 'pedal-intro':'F', 'tag-an-ending':'F', 'last-light-performance':'F'
};
const bassAndVoicing = new Set(['major-cadence','minor-cadence','secondary-dominants','tritone-sub','borrowed-minor-four','turnaround',
  'diminished-passing','shell-voicings','rootless-voicings','choose-an-extension','quartal-shapes','melody-on-top','twelve-bar-blues','aaba-form']);
for (const lesson of curriculum) {
  if (printedKeys[lesson.id]) lesson.example.key = printedKeys[lesson.id];
  if (bassAndVoicing.has(lesson.id)) Object.assign(lesson.example, {staff:'grand',bassNotes:1});
}
const collections = [
  { id: 'core', title: 'Core studies', items: curriculum },
  { id: 'further', title: 'Further studies', items: [...advancedHarmonyStudies, ...advancedPerformanceStudies] },
  { id: 'workshops', title: 'Workshops', items: [...workshopTheory, ...workshopPerformance, ...workshopLanguage], flags: { workshop: true } },
  { id: 'sessions', title: 'Session studies', items: [...sessionTechnique, ...sessionBandstand], flags: { session: true } },
  { id: 'bandstand', title: 'Set repertoire', items: [...setSwing, ...setLyrical, ...setGrooves, avalonLesson, billBaileyLesson], flags: { setTune: true } },
  { id: 'advanced', title: 'Advanced piano studies', items: [...masterHarmony, ...masterTime, ...masterLanguage] },
  { id: 'arranging', title: 'Arranging standards', items: arrangements },
  { id: 'standards', title: 'Full standards', items: fullLessons, flags: { setTune: true } },
];
export const collectionTitles = Object.fromEntries(collections.map(({ id, title }) => [id, title]));
export const lessons = tracks.flatMap(track =>
  collections.flatMap(({ id, items, flags }) =>
    items.filter(lesson => lesson.track === track.id).map(({ reading, ...lesson }) => ({
      ...lesson,
      collection: id,
      ...(id === 'core' ? {} : { extended: true }),
      ...flags,
      ...(bandComparisons[lesson.id] ? { comparisons: bandComparisons[lesson.id] } : {}),
      sources: Object.keys(reading),
      readings: reading,
    }))
  )
);
