import { hit, example } from './score-study.js';

const openMusicTheory = 'https://human.libretexts.org/Bookshelves/Music/Music_Theory/Open_Music_Theory_2e_%28Gotham_et_al.%29/';

export const sessionTechniqueSources = [
  { id: 'st-chart-directions', type: 'web', title: 'Other Aspects of Notation', author: 'Mark Gotham and Chelsey Hamm · Open Music Theory', detail: 'The structural features section explains the segno, coda and written repeat directions.', url: openMusicTheory + '01%3A_Fundamentals/1.07%3A_Other_Aspects_of_Notation' },
  { id: 'st-damper-pedal', type: 'web', title: 'How to Use Keyboard Pedals', author: 'Jerry Kovarsky · Yamaha', detail: 'The sustain-pedal demonstrations show the timing of the foot against a new keyboard attack.', url: 'https://hub.yamaha.com/keyboards/k-how-to/how-to-use-keyboard-pedals/' },
  { id: 'st-turnaround', type: 'web', title: 'What’s a Turnaround?', author: 'Pete Weise · Premier Guitar', detail: 'In example 11, Weise works through the root route and variable chord qualities of a Dameron turnaround.', url: 'https://www.premierguitar.com/lessons/jazz/jazz-blues-turnarounds' },
  { id: 'st-six-four', type: 'web', title: 'Strengthening Endings with Cadential 6/4', author: 'John Peterson · Open Music Theory', detail: 'The chapter traces two upper voices down by step above a dominant bass.', url: openMusicTheory + '04%3A_Diatonic_Harmony_Tonicization_and_Modulation/4.05%3A_Strengthening_Endings_with_Cadential_6_4' },
];

function question(prompt, choices, explanation) {
  return { prompt, choices, explanation };
}

export const sessionTechnique = [
  {
    id: 'session-count-the-tacet', track: 'foundations', title: 'Count through a piano tacet', minutes: 12,
    summary: 'Keep your place during two fully silent measures, catch a one-note pickup and bring the piano back in with the band.',
    explanation: [
      'Both hands leave the F7 after two beats of bar 2. The next two complete measures are silent for the piano. On a session the rhythm section may keep playing while you count those measures. Give their downbeats different names, such as “three, two, three, four” and “four, two, three, four,” so the repeated silence has a location.',
      'Continue through three more beats of bar 5. The concert C5 on beat four is your right-hand pickup. The bass hand joins only when bar 6 opens on B♭. Practice entering with that single C without throwing in the bass early. Bar 7 supplies a short ii–V and bar 8 settles the phrase.'
    ],
    example: example('Wait for the single C', 'Count through the silent piano part and bring the hands in on their separate entrances.', 84, [
      hit('B♭', 2, 'Bb2 | D4 F4'), hit('', 1, '| G4'), hit('', 1, '| F4'),
      hit('F7', 2, 'F2 | A3 Eb4'), hit('', 2, '|'),
      hit('', 4, '|'), hit('', 4, '|'),
      hit('', 3, '|'), hit('', 1, '| C5'),
      hit('B♭', 2, 'Bb2 | D4 Bb4'), hit('', 1, '| A4'), hit('', 1, '| F4'),
      hit('Cm7', 2, 'C3 | Bb3 Eb4 G4'), hit('F7', 2, 'F2 | A3 Eb4 F4'),
      hit('B♭6', 4, 'Bb2 | G3 D4 F4')
    ], { key: 'Bb', meter: '4/4' }),
    steps: ['Tap quarters through bars 2–6 and speak only each downbeat number and the word “cue” on the written pickup.', 'Record the passage with a metronome. Check that the right hand enters alone and that its C lasts exactly one beat.', 'Have a partner play time during your tacet. Begin once at bar 2 and once at bar 3, entering on the same C in both runs.'],
    check: 'Enter on the correct beat from two different starting points and keep the bass silent until the downbeat of bar 6.',
    reading: { terefenko: 'Workbook chapter 11, Jazz Lead Sheets', 'wt-meter': 'Counting in simple meter' },
    scoreChecks: [
      question('How many complete piano-rest measures lie between the shortened F7 and the measure containing the pickup?', ['Two complete measures', 'One complete measure', 'Three complete measures', 'Four complete measures'], 'Bars 3 and 4 contain rests for their entire duration. Bar 2 and bar 5 each contain a sounding attack.'),
      question('How do the two hands first come back after those full-measure rests?', ['The right hand enters on four, then both hands play on the next one', 'Both enter on the first beat of bar 5', 'The bass enters on four and the melody waits two more beats', 'The right hand enters on the “and” of four with the bass'], 'The lone C5 occupies beat four of bar 5. The B♭2 and right-hand notes arrive together at the beginning of bar 6.')
    ]
  },
  {
    id: 'session-read-fourth-quality', track: 'foundations', title: 'Read the two kinds of rising fourth in a section cue', minutes: 12,
    summary: 'Determine the quality of a written fourth from its key signature and accidentals before doubling a riff.',
    explanation: [
      'Bars 1 and 2 show the same opening letter names, A rising to D. The first D is natural, giving five semitones and a perfect fourth. The next bar sharpens D, stretching that leap to six semitones. Notice that its size on the staff in letter names has stayed the same. When doubling another instrument, that one key is enough to change the sound of the unison.',
      'The next pair starts on B♭, supplied by the F-major signature. B♭ to E natural in bar 3 is an augmented fourth. E♭ in bar 4 shortens the leap to a perfect fourth. The last F in both bars is the same reference pitch. Find the whole pair on the keyboard before counting the group in.'
    ],
    example: example('Four letters at a time', 'Read the first two pitches of every bar as a pair and check their semitone distance.', 82, [
      hit('', 1, 'A4'), hit('', 1, 'D5'), hit('', 2, 'C5'),
      hit('', 1, 'A4'), hit('', 1, 'D#5'), hit('', 2, 'E5'),
      hit('', 1, 'Bb4'), hit('', 1, 'E5'), hit('', 2, 'F5'),
      hit('', 1, 'Bb4'), hit('', 1, 'Eb5'), hit('', 2, 'F5')
    ], { key: 'F', meter: '4/4' }),
    steps: ['Read the four starting pairs aloud with their accidentals. Count letters first and semitones second.', 'Play just the destination pitch of each fourth while singing its starting note. Repeat with the roles reversed.', 'Play all four bars with a partner in unison, then transpose the first two versions so they start on E♭.'],
    check: 'Play the four cues at 82 bpm without testing notes first and identify which opening leaps cover six semitones.',
    reading: { jazzology: 'Chapter 1, minor, diminished and augmented intervals', boling: 'Chapter 1, interval construction' },
    scoreChecks: [
      question('Which two bars open with an augmented fourth?', ['Bars 2 and 3', 'Bars 1 and 2', 'Bars 3 and 4', 'Bars 1 and 4'], 'A–D♯ and B♭–E each span six semitones. The other two opening fourths are perfect.'),
      question('Why is the second attack in bar 4 one semitone lower than its counterpart in bar 3?', ['A local flat changes E5 to E♭5', 'The F-major signature changes between bars', 'The note moves to an adjacent staff space', 'The B♭ at the start of bar 4 cancels E'], 'Both notes occupy the E5 staff position. The flat attached to the second one lowers it for that measure.')
    ]
  },
  {
    id: 'session-cut-time-pulse', track: 'foundations', title: 'Take a cut-time count-in', minutes: 11,
    summary: 'Feel two half-note pulses in a bar while reading quarter and eighth notes inside them.',
    explanation: [
      'The 2/2 signature assigns one count to each half note. Bar 1 puts D and F, two quarter notes, inside the first large count, then A occupies the entire second count. Conduct two even motions. The notation still gives each quarter its usual duration relative to an eighth, even though it takes two quarters to fill one conducted beat.',
      'Bar 2 leaves the first quarter silent. G therefore enters halfway through the first large beat, and F lands squarely on the second. Bar 3 subdivides the first large beat into two eighths and a quarter, followed by two more quarters in the second large beat. The last whole note lasts for the complete final measure.'
    ],
    example: example('Count in two', 'Tap on the two half-note pulses and locate the finer divisions with the playing hand.', 112, [
      hit('', 1, 'D4'), hit('', 1, 'F4'), hit('', 2, 'A4'),
      hit('', 1), hit('', 1, 'G4'), hit('', 2, 'F4'),
      hit('', .5, 'D4'), hit('', .5, 'E4'), hit('', 1, 'F4'), hit('', 1, 'G4'), hit('', 1, 'E4'),
      hit('', 4, 'D4')
    ], { key: 'Dm', meter: '2/2' }),
    steps: ['Set a metronome to 56 for half notes. Tap only twice in each bar and speak the quarter-note subdivisions between taps.', 'Play bars 1 and 2 on a single key until A’s position in the first bar and F’s position in the second align with your second tap.', 'Restore the melody. Count two complete measures aloud before beginning, then maintain that conducting motion through the final D.'],
    check: 'Play four bars over eight evenly spaced half-note pulses and identify both attacks that begin the second pulse in bars 2 and 3.',
    reading: { 'wt-meter': 'Counting with a half-note beat unit', terefenko: 'Workbook chapter 2, Jazz Rhythm' },
    scoreChecks: [
      question('Where in the conductor’s two-beat pattern does G4 first enter in bar 2?', ['Halfway through the first large beat', 'On the first large beat', 'On the second large beat', 'Halfway through the second large beat'], 'The quarter rest occupies the first half of the opening half-note pulse. G fills the second half of that pulse.'),
      question('Which pitch begins the second half-note pulse in bar 3?', ['G4', 'F4', 'E4', 'D4'], 'Two eighths and a quarter use the first half note. The following G4 begins the second half-note pulse.')
    ]
  },
  {
    id: 'session-clear-the-pedal', track: 'foundations', title: 'Clear the sustain pedal with the band', minutes: 13,
    summary: 'Coordinate finger releases and pedal changes so a printed rest or a new bass note can be heard.',
    explanation: [
      'The first D♭maj7 rings for three beats and the score asks for a rest on four. With the damper pedal down, releasing the keys alone allows the strings to keep ringing. To make the ensemble cutoff audible, clear the pedal as the fingers release. Bar 2 asks for the same three-beat shape over G♭.',
      'Bar 3 presents a different job for the foot. E♭m7 and A♭7 meet on beat three with no written rest between them. On a piano with a sustain pedal, play the new harmony, clear the previous one promptly and then catch the new sound if you want it sustained. Bar 4 gives the final D♭6 the full measure. Compare a dry reading with a pedaled reading in the room where you play.'
    ],
    example: example('Cut, change, ring', 'Listen for two written silences, followed by a connected change of harmony.', 70, [
      hit('D♭maj7', 3, 'Db3 | F3 Ab3 C4'), hit('', 1, '|'),
      hit('G♭maj7', 3, 'Gb2 | Bb3 Db4 F4'), hit('', 1, '|'),
      hit('E♭m7', 2, 'Eb3 | Gb3 Bb3 Db4'), hit('A♭7', 2, 'Ab2 Gb3 | C4 Eb4'),
      hit('D♭6', 4, 'Db3 | F3 Bb3 Db4')
    ], { key: 'Db', meter: '4/4' }),
    steps: ['Play without pedal and silently say “clear” on both printed quarter rests. Listen for an actual gap.', 'Add pedal to bars 1–2 and match the unpedaled timing of the gaps. Practice at a volume where you can hear the low notes stop.', 'Connect the chords in bar 3, refreshing the pedal when the bass changes. Record both versions and listen for any E♭-minor harmony hanging into A♭7.'],
    check: 'Record a take with two audible quarter rests and a clean beat-three harmony change in bar 3 at the same tempo.',
    reading: { 'st-damper-pedal': 'The sustain pedal and changing the pedal with a new note', terefenko: 'Workbook chapter 12, Keyboard Textures' },
    scoreChecks: [
      question('Where is the first point at which both staves require silence after a chord?', ['Beat four of bar 1', 'Beat three of bar 1', 'The downbeat of bar 2', 'Beat three of bar 3'], 'The first D♭ chord occupies three quarter beats. A quarter rest on each staff begins on four.'),
      question('At the A♭ bass entrance in bar 3, what does the notation ask the hands to do?', ['Attack the new chord on beat three immediately after E♭m7', 'Leave a quarter rest before the A♭ chord', 'Keep both chords pressed together through beat four', 'Move the bass alone while the upper notes are tied'], 'Two half-note attacks fill bar 3. There is no intervening rest or upper-voice tie.')
    ]
  },
  {
    id: 'session-ds-to-coda', track: 'foundations', title: 'Follow a D.S. al Coda route', minutes: 15,
    summary: 'Read an unfolded performance route and locate the cue that sends a returning phrase into its coda.',
    explanation: [
      'This score writes the sounding route out in full. In a compact chart, the introduction would be bar 1, the segno would stand at the phrase heard in bar 2, and “To Coda” would appear after the phrase heard in bar 3. On the first trip continue to the A7 in bar 4. A D.S. al Coda instruction there would send you back to the segno.',
      'Bars 5 and 6 spell out that return. Their music matches bars 2 and 3 exactly. This time the To Coda cue takes you to the C7 in bar 7, bypassing the A7 you played on the first pass. The closing F6 in bar 8 belongs to the coda. The changed bass after the repeated phrase makes a useful audible check on the route.'
    ],
    example: example('Take the second exit', 'The short chart’s jumps are already unfolded into the eight sounding bars shown here.', 84, [
      hit('F', 2, 'F2 | A3 C4'), hit('', 1, '| C4'), hit('', 1, '| E4'),
      hit('Dm', 1, 'D3 | F4'), hit('', 1, '| G4'), hit('', 2, '| A4'),
      hit('Gm', 2, 'G2 | Bb4'), hit('', 2, '| G4'),
      hit('A7', 4, 'A2 | G3 C#4 E4'),
      hit('Dm', 1, 'D3 | F4'), hit('', 1, '| G4'), hit('', 2, '| A4'),
      hit('Gm', 2, 'G2 | Bb4'), hit('', 2, '| G4'),
      hit('C7', 2, 'C3 | Bb3 E4 G4'), hit('', 2, '| E4'),
      hit('F6', 4, 'F2 | A3 C4 D4')
    ], { key: 'F', meter: '4/4' }),
    steps: ['Write a compact route on paper with six boxes for intro, sign, cue, turnaround, coda entrance and ending. Draw the return arrow.', 'Play each box once in isolation. Then play the eight-bar route while a partner calls “first pass” and “second pass.”', 'Begin from the sign without playing the introduction. Take one return and land directly on C7 when you reach the coda cue again.'],
    check: 'Perform the unfolded route twice and name the different bass notes that follow the first and second visits to the cue.',
    reading: { 'st-chart-directions': 'Structural features, dal segno and coda', 'levine-theory': 'Chapter 18, Reading a Lead Sheet' },
    scoreChecks: [
      question('Which two consecutive sounding bars reproduce the music first heard in bars 2 and 3?', ['Bars 5 and 6', 'Bars 4 and 5', 'Bars 6 and 7', 'Bars 7 and 8'], 'The D-minor ascending figure and two-note G-minor answer return in bars 5 and 6 with the same pitches and durations.'),
      question('Which bass notes distinguish the first continuation from the coda entrance after the returning phrase?', ['A2 the first time and C3 on the return', 'C3 the first time and A2 on the return', 'F2 both times', 'G2 the first time and D3 on the return'], 'The continuation in bar 4 uses A7. At the corresponding point after bar 6, the coda opens on C7.')
    ]
  },
  {
    id: 'session-trace-a-voice-exchange', track: 'foundations', title: 'Follow two players exchanging chord tones', minutes: 14,
    summary: 'Read contrary lines independently and recognize when the bass and melody exchange their starting pitch classes.',
    explanation: [
      'In bar 1, E3 in the lower staff and G4 in the upper staff belong to a C-major triad. The bass rises E–F–G while the melody descends G–F–E. They meet on F in different octaves, then exchange the E and G pitch classes. Each part still has its own register and direction. Bar 2 settles both voices over C.',
      'The next exchange begins with A in the lower staff and C in the upper staff. The two parts pass through B♭ and finish on C below and A above. Take one part and sing the other as if you were sharing a line with a bassist or horn player. A major or minor starting third can support the same exchange of letter names.'
    ],
    example: example('Meet in the middle', 'The parts travel in opposite directions, exchange pitch classes, and land together.', 74, [
      hit('', 1, 'E3 | G4'), hit('', 1, 'F3 | F4'), hit('', 1, 'G3 | E4'),
      hit('C', 3, 'C3 | E4 G4'),
      hit('', 1, 'A2 | C4'), hit('', 1, 'Bb2 | Bb3'), hit('', 1, 'C3 | A3'),
      hit('F', 3, 'F2 | A3 C4')
    ], { key: 'F', meter: '3/4' }),
    steps: ['Sing the top notes of bar 1 while playing the lower line. Reverse the jobs without changing either octave on the piano.', 'Locate the exact beat where each pair sounds the same letter in different octaves. Play only those pairs once.', 'Design a third exchange over G major with B and D as starting pitch classes. Keep the lower part rising and the upper part falling before the G arrival.'],
    check: 'Play both exchanges in time, sing either voice separately and identify the two exchanged chord tones without consulting the keyboard.',
    reading: { smith: 'Section VII, Voice Leading', santisi: 'Chapter 17, Jazz Counterpoint' },
    scoreChecks: [
      question('Which sonority lies at the halfway point of the first exchange?', ['F3 below F4 on beat two', 'E3 below E4 on beat two', 'G3 below G4 on beat three', 'F3 below E4 on beat one'], 'Both voices reach F on the second beat of bar 1, one octave apart.'),
      question('Which pitch classes occupy the lower and upper staves at the last beat of bar 3?', ['C below and A above', 'A below and C above', 'B♭ below and A above', 'C below and B♭ above'], 'The A2–B♭2–C3 bass finishes on C3. The C4–B♭3–A3 melody finishes on A3.')
    ]
  },
  {
    id: 'session-dameron-root-route', track: 'harmony', title: 'Bring a Dameron turnaround back to the top', minutes: 18,
    summary: 'Track I–♭III–♭VI–♭II and hear how two dominant thirds point into the next arrival.',
    explanation: [
      'A common root route associated with Tadd Dameron’s “Lady Bird” is I–♭III–♭VI–♭II. In this original setting in F, bars 1–2 put Fmaj7, A♭7, D♭maj7 and G♭7 on successive half notes. The C inside A♭7 stays in the same register and becomes the major seventh of D♭maj7. G♭7 then sits a semitone above the home root, ready to return to F.',
      'Bar 3 repeats the tonic but leaves it ringing for the complete bar. Bar 4 compresses the three visiting roots into one measure, giving A♭7 and D♭maj7 a quarter each and G♭7 two beats. Across the last barline B♭ falls to A, the third of F, while the G♭7 seventh F♭ rises a semitone to F.'
    ],
    example: example('The side-door turnaround', 'Hear the same four roots once in even half notes and once with a longer tonic and quicker visiting chords.', 76, [
      hit('Fmaj7', 2, 'F2 | A3 C4 E4'), hit('A♭7', 2, 'Ab2 | Gb3 C4 Eb4'),
      hit('D♭maj7', 2, 'Db3 | F3 Ab3 C4'), hit('G♭7', 2, 'Gb2 | Fb3 Bb3 Db4'),
      hit('Fmaj7', 4, 'F2 | E3 A3 C4'),
      hit('A♭7', 1, 'Ab2 | Gb3 C4 Eb4'), hit('D♭maj7', 1, 'Db3 | F3 Ab3 C4'), hit('G♭7', 2, 'Gb2 | Fb3 Bb3 Db4'),
      hit('F6', 4, 'F2 | F3 A3 D4')
    ], { key: 'F', meter: '4/4' }),
    steps: ['Play the first four roots alone and label them by degree in F. Add the next F downbeat as the target.', 'Loop bars 4–5 and sing F♭ up to F, then B♭ down to A. Play the two lines together before restoring the complete grips.', 'Transpose the four roots to B♭ and choose third-and-seventh shells for both dominant chords. Keep the final half-step bass arrival.'],
    check: 'Play the turnaround in F and B♭, preserve both rhythmic versions, and name two voices connecting the last dominant to home.',
    reading: { 'st-turnaround': 'Example 11, Lady Bird turnaround', berkman: 'Chapter 4, jazz cadences and turnarounds' },
    scoreChecks: [
      question('Which bass sequence occupies the three attacks in bar 4?', ['A♭2–D♭3–G♭2', 'F2–A♭2–D♭3', 'A♭2–D3–G2', 'G♭2–D♭3–A♭2'], 'Read the lower staff from left to right. The first two roots take quarters and the third root takes the last half of the measure.'),
      question('Which note of the final G♭7 grip moves up a semitone to a written F3 in bar 5?', ['F♭3', 'B♭3', 'D♭4', 'G♭2'], 'F♭3 is the seventh of G♭7. The lowest treble-staff note of the last tonic grip is F3, one piano key higher.')
    ]
  },
  {
    id: 'session-minor-six-or-half-diminished', track: 'harmony', title: 'Hear minor six and half-diminished over the bassist', minutes: 16,
    summary: 'Recognize the same four upper pitch classes as a minor-sixth chord and as a half-diminished seventh chord.',
    explanation: [
      'The upper hand of bars 1 and 3 is identical. Read G–B♭–D–E. A G bass makes B♭ the minor third and E the major sixth, giving Gm6. A low E makes G the minor third, B♭ the diminished fifth and D the minor seventh, giving Em7♭5. A bassist’s choice changes how you understand the same upper keys.',
      'The rest of each phrase confirms the reading. Gm6 in bar 1 moves directly to D major in bar 2, a borrowed minor-subdominant color. Em7♭5 in bar 3 instead moves through A7 to D minor. Compare the F♯ in the first arrival with the F natural in the second, then sing the basses behind the repeated upper grip.'
    ],
    example: example('One grip, two bass calls', 'Keep the upper notes in the same register at bars 1 and 3. Let the bass and the continuation establish their function.', 68, [
      hit('Gm6', 4, 'G2 | G3 Bb3 D4 E4'),
      hit('D', 4, 'D3 | F#3 A3 D4'),
      hit('Em7♭5', 4, 'E2 | G3 Bb3 D4 E4'),
      hit('A7', 4, 'A2 | G3 C#4 E4'),
      hit('Dm', 4, 'D3 | F3 A3 D4')
    ], { key: 'D', meter: '4/4' }),
    steps: ['Keep the upper four-note grip fixed and alternate only the low G and E. Sing the upper E against both basses.', 'Play the two continuations. Identify the third of D in each final chord, and name the approach function of the original grip.', 'Transpose the relationship to Cm6 and Am7♭5. Find one common upper grip and give each bass its own convincing continuation.'],
    check: 'Demonstrate the two chord names in two keys and spell the diminished fifth and minor seventh in each half-diminished reading.',
    reading: { 'levine-piano': 'Chapter 9, melodic minor scale harmony', berkman: 'Chapter 8, The Harmony of Minor Tunes', terefenko: 'Workbook chapter 4, Four-Part Chords' },
    scoreChecks: [
      question('What role does the upper E4 play in bar 1 and then in bar 3?', ['Sixth of the G chord, then root of the E chord', 'Seventh of G, then ninth of E', 'Third of G, then fifth of E', 'Root of both chords'], 'The bass changes from G to E while the E4 stays on the same piano key.'),
      question('Which two notes supply different thirds over the common destination root D?', ['F♯3 in bar 2 and F3 in bar 5', 'A3 in bar 2 and A♭3 in bar 5', 'D4 in bar 2 and D♭4 in bar 5', 'B♭3 in bar 2 and B3 in bar 5'], 'The two D-root arrivals use major and minor triads. Their distinguishing note is the third, F♯ or F.')
    ]
  },
  {
    id: 'session-tonic-becomes-two', track: 'harmony', title: 'Turn an arrival into the next ii chord', minutes: 18,
    summary: 'Follow two descending key centers by changing a major tonic to minor on the same root.',
    explanation: [
      'Bars 1 and 2 share an A bass. Amaj7 contains C♯ and G♯, while Am7 contains C and G. Lowering those two notes changes the first tonic into ii of G. D7 in bar 3 confirms the new role and the G-major arrival follows in bar 4. The bass stays put during the important quality change.',
      'Bars 4 and 5 repeat the process on G. B and F♯ become B♭ and F, so Gm7 can serve as ii of F. C7 leads into the last Fmaj7 in bar 7. If you only memorize the target roots A–G–F you will miss the sound that sets each one in motion. Sing the changing thirds over their repeated roots before adding the dominant.'
    ],
    example: example('Two doors down', 'Compare successive grips over A and then over G before following their cadences.', 74, [
      hit('Amaj7', 3, 'A2 | G#3 C#4 E4'), hit('Am7', 3, 'A2 | G3 C4 E4'), hit('D7', 3, 'D3 | F#3 C4 D4'),
      hit('Gmaj7', 3, 'G2 | F#3 B3 D4'), hit('Gm7', 3, 'G2 | F3 Bb3 D4'), hit('C7', 3, 'C3 | E3 Bb3 C4'),
      hit('Fmaj7', 3, 'F2 | E3 A3 C4')
    ], { key: 'G', meter: '3/4' }),
    steps: ['Play Amaj7 and Am7 without a break in the bass pulse. Sing C♯–C and G♯–G separately.', 'Play bars 2–4 and 5–7 as two local ii–V–I cadences. Name the key before beginning each one.', 'Extend the route one step past F. Change the tonic to minor and choose the dominant and arrival that complete the new cadence.'],
    check: 'Play the three written tonic centers and continue to E♭ major in time, using the same major-to-minor transformation.',
    reading: { berkman: 'Chapter 3, secondary dominants and related ii minor-seven chords', jazzology: 'Chapter 5, Related ii’s', 'omt-cadence': 'Using ii–V–I to tonicize a new key' },
    scoreChecks: [
      question('Which two right-hand pitch changes transform the A harmony at the first barline?', ['G♯3 becomes G3 and C♯4 becomes C4', 'E4 becomes E♭4 and A2 becomes A♭2', 'G♯3 becomes A3 and C♯4 becomes D4', 'Only the note E4 changes'], 'The A bass and E4 remain. Both the seventh and the third descend by half step.'),
      question('What local function does the chord in bar 5 acquire from bars 6 and 7?', ['It is ii of the final F-major cadence', 'It is V of the final F-major cadence', 'It is the final tonic in G minor', 'It is a dominant on the same root as bar 6'], 'Gm7 proceeds to C7 and Fmaj7. The roots G–C–F form ii–V–I in F.')
    ]
  },
  {
    id: 'session-cadential-six-four', track: 'harmony', title: 'Hear two resolutions above a stationary dominant', minutes: 16,
    summary: 'Read the sixth and fourth above the bass as moving voices within a cadential dominant.',
    explanation: [
      'The second measure starts with G in the bass under C and E. Relative to G, those upper pitches are a fourth and a sixth. The piano keys spell a C triad in second inversion, C/G, but the phrase is already preparing a dominant. On beat three C4 falls to B3 while E4 falls to D4. Those parallel steps expose the third and fifth of G.',
      'In bar 4 the same job passes to the D bass. G and B above it fall to F♯ and A. A C below those upper notes completes the D7 sonority, and bar 5 arrives on G. Listen to the bass through each half-bar change. It stays fixed while the voices above it supply the pull toward the next downbeat.'
    ],
    example: example('Hold the bass through the cadence', 'Follow two descending upper notes over G, then over D.', 70, [
      hit('Dm7', 4, 'D3 | F3 A3 C4'),
      hit('C/G', 2, 'G2 G3 | C4 E4'), hit('G7', 2, 'G2 F3 | B3 D4'),
      hit('Cmaj7', 4, 'C3 | G3 B3 E4'),
      hit('G/D', 2, 'D3 | G3 B3 D4'), hit('D7', 2, 'D3 | F#3 A3 C4'),
      hit('G', 4, 'G2 | G3 B3 D4')
    ], { key: 'C', meter: '4/4' }),
    steps: ['Play only G2 with C4 and E4. Resolve to B3 and D4 without changing the bass pitch.', 'Repeat with D underneath the upper intervals. Sing the fourth-to-third line and then the sixth-to-fifth line before adding the final G.', 'Create a six-four approach to B♭ major. Find the dominant bass first and preserve it through both stages.'],
    check: 'Play cadential six-fours before C, G and B♭ while naming the two upper intervals that resolve over each fixed bass.',
    reading: { 'st-six-four': 'Cadential six-four resolution and spelling', berkman: 'Chapter 4, jazz cadences and turnarounds' },
    scoreChecks: [
      question('Which treble pair immediately follows C4 and E4 in bar 2?', ['B3 and D4', 'B3 and F4', 'D4 and F4', 'C4 and D4'], 'Over the unchanged G bass, C descends to B and E descends to D.'),
      question('Which bass note is present during both stages of the second six-four resolution?', ['D3 in bar 4', 'G2 in bar 5', 'C3 in bar 3', 'F3 in bar 2'], 'Both chords of bar 4 have D3 on the lower staff. Their changing upper intervals lead onward to the G tonic.')
    ]
  },
  {
    id: 'session-locrian-natural-two', track: 'harmony', title: 'Choose a ninth over a half-diminished chord', minutes: 17,
    summary: 'Compare the flat and natural ninth over Bm7♭5 and place the line inside an A-minor cadence.',
    explanation: [
      'Bar 1 establishes B, D, F and A on its first attack. C natural enters on beat three, one semitone above B by pitch class. In bar 2 the same grip leads to C♯ instead. B Locrian contains C natural. B Locrian natural 2 contains C♯ and is the sixth mode of D melodic minor. Hear the difference against the same bass and chord spelling.',
      'In bar 3 the line opens with the natural ninth C♯ over B, reaches D and lands on F. D and F belong to the half-diminished chord itself. In bar 4 E7 takes over and G♯ supplies its third, pointing to A in bar 5. Follow the written line rather than holding C♯ indiscriminately across each change of harmony.'
    ],
    example: example('Two neighbors of B', 'Compare the pitches on beat three of the first two bars and sing the one used in the following line.', 74, [
      hit('Bm7♭5', 2, 'B2 | D4 F4 A4'), hit('', 1, 'B2 | C5'), hit('', 1, '| B4'),
      hit('Bm7♭5', 2, 'B2 | D4 F4 A4'), hit('', 1, 'B2 | C#5'), hit('', 1, '| B4'),
      hit('Bm7♭5', 1, 'B2 | C#5'), hit('', 1, '| D5'), hit('', 2, '| F5'),
      hit('E7', 2, 'E3 D4 | G#4 B4'), hit('', 2, '| G#4'),
      hit('Am', 4, 'A2 | C4 E4 A4')
    ], { key: 'Am', meter: '4/4' }),
    steps: ['Play just the B bass with C and with C♯. Sing each note back into B before restoring the four chord tones.', 'Build D melodic minor from its tonic and start the same collection on B. Locate its second, minor third and diminished fifth.', 'Move the cadence to D minor. Choose a flat or natural ninth over E half-diminished and write a line that leaves it before the A7 resolution.'],
    check: 'Demonstrate both ninth options over B and E half-diminished and identify the parent melodic-minor scale for each natural-nine version.',
    reading: { 'levine-piano': 'Chapter 9, melodic minor scale harmony and half-diminished chords', 'levine-theory': 'Chapter 3, melodic minor scale harmony', terefenko: 'Workbook chapter 8, Chord–Scale Theory' },
    scoreChecks: [
      question('How does the interval from the B bass to the beat-three melody change between bars 1 and 2?', ['The flat ninth becomes a natural ninth by pitch class', 'The natural ninth becomes a flat ninth', 'The minor third becomes a major third', 'The diminished fifth becomes a perfect fifth'], 'The melody changes from C natural to C♯. The B bass and opening Bm7♭5 sonority stay the same.'),
      question('Which two chord members follow the first upper note of bar 3?', ['D5 and F5', 'D♭5 and F5', 'E5 and G5', 'B4 and A4'], 'After the C♯ color the printed melody gives D and F, the minor third and diminished fifth of B.')
    ]
  },
  {
    id: 'session-four-basses-one-diminished', track: 'harmony', title: 'Read four dominant basses under one diminished grip', minutes: 20,
    summary: 'Keep four upper piano keys fixed while the bass and enharmonic spelling identify four different dominant-flat-nine chords.',
    explanation: [
      'Each odd-numbered bar places the same four piano keys above a different bass. Over G they are B, D, F and A♭. Over B♭ the low member of the grip is written C♭ instead of B because it now supplies the flat ninth. The basses of bars 1, 3, 5 and 7 are a minor third apart by pitch class, using the symmetry of a diminished seventh upper structure.',
      'Bar 5 needs the unusual E double flat. It sounds as D4 and spells the flat ninth of D♭7. Over E in bar 7 the same key is a plainly spelled D, the minor seventh. The four dominants lead to C, E♭, G♭ and A respectively. Let the bassist’s root and the new tonic tell you which member of the fixed grip has become the third.'
    ],
    example: example('Four doors from a diminished chord', 'Follow the unchanged keyboard shape in odd-numbered bars and decode the bass before naming each arrival.', 66, [
      hit('G7♭9', 4, 'G2 | B3 D4 F4 Ab4'), hit('C', 4, 'C3 | C4 E4 G4'),
      hit('B♭7♭9', 4, 'Bb2 | Cb4 D4 F4 Ab4'), hit('E♭', 4, 'Eb3 | Bb3 Eb4 G4'),
      hit('D♭7♭9', 4, 'Db3 | Cb4 Ebb4 F4 Ab4'), hit('G♭', 4, 'Gb2 | Bb3 Db4 Gb4'),
      hit('E7♭9', 4, 'E3 | B3 D4 F4 G#4'), hit('A', 4, 'A2 | A3 C#4 E4')
    ], { key: 'C', meter: '4/4' }),
    steps: ['Play only the right hand in odd-numbered bars. Verify that all four grips use the same physical keys.', 'Add each dominant bass, then sing its third and the root of its following tonic. Read the double flat as an interval above D♭.', 'Choose a different diminished seventh grip. Find four bass notes one semitone below its respective members and resolve each resulting dominant.'],
    check: 'Produce four dominant-flat-nine chords from one upper grip and correctly name a third, a flat ninth and a target tonic for each.',
    reading: { berkman: 'Chapter 9, jazz harmony using diminished chords', jazzology: 'Chapter 8, Diminished Substitution', 'levine-piano': 'Chapter 9, diminished scale harmony' },
    scoreChecks: [
      question('Which pitch in bar 5 sounds on the same piano key as D4 in bar 1?', ['E double flat 4', 'C♭4', 'F4', 'A♭4'], 'E lowered by two semitones sounds as D. Over D♭ the E-letter spelling describes a ninth.'),
      question('Which tonic follows the dominant for which the highest upper key is written G♯?', ['A major', 'C major', 'E♭ major', 'G♭ major'], 'Bar 7 spells the high note G♯, the third of E7. That chord resolves to the A-major triad in bar 8.')
    ]
  },
  {
    id: 'session-drop-two-and-four', track: 'voicings', title: 'Split a four-part chord with drop 2 and 4', minutes: 18,
    summary: 'Open a close-position chord by lowering two specific voices into the other hand.',
    explanation: [
      'In bar 1 the close Fmaj7 is F4–A4–C5–E5. Count downward from the melody E5. C5 is voice two and F4 is voice four. Lower both by an octave to obtain F3–C4 in the left hand and A4–E5 in the right. The basic F-major-seventh sound and lead note survive while the middle register opens.',
      'Repeat the calculation from the top F5 in bar 3. D5 and G4 move down in bar 4, leaving B♭4 and F5 above. Bars 5 and 6 use the open result directly on C7 and F6. Reconstruct their close positions by raising the two bass-staff notes an octave and sorting all four notes by pitch.'
    ],
    example: example('Two notes stay, two notes fall', 'Compare the complete upper-staff grips with their two-hand versions one measure later.', 72, [
      hit('Fmaj7', 4, '| F4 A4 C5 E5'), hit('Fmaj7', 4, 'F3 C4 | A4 E5'),
      hit('Gm7', 4, '| G4 Bb4 D5 F5'), hit('Gm7', 4, 'G3 D4 | Bb4 F5'),
      hit('C7', 4, 'C3 G3 | E4 Bb4'), hit('F6', 4, 'F3 C4 | A4 D5')
    ], { key: 'F', meter: '4/4' }),
    steps: ['Count each opening grip from the top. Play voices two and four alone and then transfer those keys down one octave.', 'Switch between close and open Gm7 at a slow pulse, keeping F5 at the same pitch and volume each time.', 'Turn the last two open voicings back into four-way close grips. Check that reversing the operation gives exactly the original score.'],
    check: 'Transform and reconstruct three four-note chords without changing the lead pitch or omitting or doubling a chord member.',
    reading: { santisi: 'Chapter 8, Open Voicings, Drop-2 and -4 Voicings', terefenko: 'Workbook chapter 14, Voicings' },
    scoreChecks: [
      question('Which notes of the first close grip become left-hand notes on the bar 2 downbeat?', ['F4 and C5 become F3 and C4', 'A4 and E5 become A3 and E4', 'C5 and E5 become C4 and E4', 'F4 and A4 become F3 and A3'], 'From the top, C5 is second and F4 is fourth. Each drops exactly one octave.'),
      question('If the two lower-staff notes of bar 5 return up an octave, which close-position chord results?', ['C4–E4–G4–B♭4', 'C4–E♭4–G4–B♭4', 'E4–G4–B♭4–C5', 'C4–F4–G4–B♭4'], 'The left-hand C3 and G3 rise to C4 and G4. The right-hand E4 and B♭4 stay where they are.')
    ]
  },
  {
    id: 'session-split-third-blues', track: 'voicings', title: 'Voice both inflections of a blues third', minutes: 16,
    summary: 'Keep the major third of a dominant below its sharp ninth and control the space between them.',
    explanation: [
      'The first F7 places A3 above the left-hand F–E♭ shell. The second grip retains that major third and adds G♯4 at the top in place of C4. The upper G♯ sounds like A♭, the blues-inflected minor third above F. The dominant chord symbol calls this note a sharp ninth. A3 and G♯4 are separated by eleven semitones in the score.',
      'Bar 2 transposes the idea to B♭7, with D4 supporting C♯5. In bar 3 the G♯ over F moves down to F4 while A3 remains. Bar 4 uses E4 with D♯5 on C7 before the final F7. Keep the chord’s major third audible below the bent-sounding upper color. Changing their spacing on the keyboard changes the bite of the sound.'
    ],
    example: example('A sharp ninth above the third', 'Sing the major third of each dominant before playing its sharp ninth in the higher register.', 78, [
      hit('F7', 2, 'F2 Eb3 | A3 C4'), hit('F7♯9', 2, 'F2 Eb3 | A3 G#4'),
      hit('B♭7♯9', 4, 'Bb2 Ab3 | D4 C#5'),
      hit('F7♯9', 2, 'F2 Eb3 | A3 G#4'), hit('F7', 2, 'F2 Eb3 | A3 F4'),
      hit('C7♯9', 2, 'C3 Bb3 | E4 D#5'), hit('F7', 2, 'F2 Eb3 | A3 C4')
    ], { key: 'F', meter: '4/4' }),
    steps: ['Play the left-hand shell and A3, then sing the note that sounds like A♭ above it before playing G♯4.', 'Read the B♭ and C examples. Name each written sharp ninth and its enharmonic blues-third name.', 'Try the same sonority on G7. Compare a close semitone rubbing together with the two notes spaced eleven semitones apart.'],
    check: 'Build the voicing over F, B♭ and G without removing the major third, and identify the separated major-third and sharp-nine pair by ear.',
    reading: { 'berklee-harmony': 'Chapter 1, available tensions on V7', 'levine-piano': 'Chapter 14, Upper Structures', 'omt-blues': 'Blues pitch and dominant harmony' },
    scoreChecks: [
      question('Which right-hand pair gives bar 2 its two different inflections of the B♭ third?', ['D4 and C♯5', 'D♭4 and C5', 'C4 and E♭5', 'D4 and F5'], 'D is the major third over B♭. C♯, its sharp ninth, sounds like D♭ in a higher octave.'),
      question('What happens to the two right-hand parts on beat three of bar 3?', ['A3 stays and G♯4 falls to F4', 'Both move down a semitone', 'A3 moves to A♭3 while G♯4 stays', 'The upper G♯ rises to A4'], 'The lower A remains the chord’s major third. The high sharp ninth leaves for the root F.')
    ]
  },
  {
    id: 'session-leave-the-horn-a-note', track: 'voicings', title: 'Leave the lead note to the horn player', minutes: 16,
    summary: 'Reduce a full piano voicing to a complementary part while a partner supplies the missing ninth.',
    explanation: [
      'Bar 1 contains the full Cmaj9 sound, including D5 above C, B, E and G. Bar 2 repeats the same lower four keys and leaves D5 out. Sing D5, or have a horn player sustain it, while you play the shorter grip. The ensemble still contains all five pitches, and the horn player can shape the top note independently.',
      'Bars 3 and 4 repeat the experiment with G4 as the ninth of F. The E3 in the left hand remains the major seventh and the right hand retains A3 and C4. The written pianist then plays the third-and-seventh framework on G7 and a closing C6. Decide where the lead player ends before adding a last melody note of your own.'
    ],
    example: example('Make a space at the top', 'Compare bars 1 and 2, then bars 3 and 4. Sing the omitted part on the shorter grip.', 68, [
      hit('Cmaj9', 4, 'C3 B3 | E4 G4 D5'), hit('Cmaj7', 4, 'C3 B3 | E4 G4'),
      hit('Fmaj9', 4, 'F2 E3 | A3 C4 G4'), hit('Fmaj7', 4, 'F2 E3 | A3 C4'),
      hit('G7', 4, 'G2 F3 | B3 D4'), hit('C6', 4, 'C3 | A3 C4 E4')
    ], { key: 'C', meter: '4/4' }),
    steps: ['Record D5 and G4 held for one bar each. Play the reduced grips against those sustained notes.', 'Compare the sound of doubling the lead at its exact register with leaving it to the other player. Match your accompaniment level in both takes.', 'Prepare the same two-stage arrangement over B♭maj9. Write the full piano grip and the reduced piano part under a partner’s C.'],
    check: 'Perform three full and reduced major-nine pairs, retaining each major third and seventh and leaving the lead’s exact key free in every reduced grip.',
    reading: { 'wv-voicing': 'Basic chord sound and selective omission', santisi: 'Chapter 3, Harmonizing Melody', 'omt-voicings': 'Omitting notes from chords' },
    scoreChecks: [
      question('Which exact key would the lead instrument need to restore the opening sound above the piano part in bar 2?', ['D5', 'D4', 'B3', 'G4'], 'The piano repeats C3, B3, E4 and G4. The only note present in the first grip and absent in the second is D5.'),
      question('Which pair still identifies the major third and major seventh of F in the reduced bar 4 voicing?', ['A3 and E3', 'G4 and E3', 'C4 and G4', 'F2 and C4'], 'A is the major third and E the major seventh over F. The absent G was an added ninth.')
    ]
  },
  {
    id: 'session-harmonize-a-tenor-line', track: 'voicings', title: 'Carry the tune in the left hand', minutes: 16,
    summary: 'Give a tenor-register melody the lead while the upper hand adds short harmonic answers.',
    explanation: [
      'The bass staff in bar 1 is a melody, moving G–B♭–C–B♭. The right hand plays only on the second beat. Its E♭–G dyad completes an E♭ triad with the left-hand B♭ while leaving the next C unobstructed. The topmost sounding pitch belongs to the accompaniment at that moment, so bring the lower B♭ forward with your touch.',
      'Bar 3 begins a second phrase on F–A♭–B♭–A♭. This time C, E♭ and F sound above the A♭. In bar 4 the D–A♭ tritone in the right-hand chord gives a B♭7 color around the left-hand F. The printed melody finishes D–F–E♭ across the last barline. Hear that as the tune even when a higher chord shares an attack.'
    ],
    example: example('The tenor takes the head', 'Sing the lower staff and keep the upper answers soft enough to hear it.', 76, [
      hit('', 1, 'G3 |'), hit('E♭/B♭', 1, 'Bb3 | Eb4 G4'), hit('', 1, 'C4 |'), hit('', 1, 'Bb3 |'),
      hit('E♭/G', 2, 'G3 | Eb4 G4 Bb4'), hit('', 1, 'F3 |'), hit('', 1, 'Eb3 |'),
      hit('', 1, 'F3 |'), hit('Fm7/A♭', 1, 'Ab3 | C4 Eb4 F4'), hit('', 1, 'Bb3 |'), hit('', 1, 'Ab3 |'),
      hit('B♭7/F', 2, 'F3 | Bb3 D4 Ab4'), hit('', 1, 'D3 |'), hit('', 1, 'F3 |'),
      hit('E♭', 4, 'Eb3 | G4 Bb4')
    ], { key: 'Eb', meter: '4/4' }),
    steps: ['Play the entire left-hand line alone and sing it in a comfortable octave. Preserve the two half notes in bars 2 and 4.', 'Practice just the upper answers and count aloud through their rests. Add the lower melody at a slightly stronger dynamic.', 'Record the study and hum along afterward. If your ear jumps to the upper answer, repeat that bar with less weight in the right hand.'],
    check: 'Perform the full study twice and sing the left-hand phrase continuously through every upper-hand entrance.',
    reading: { santisi: 'Chapter 17, Jazz Counterpoint', berkman: 'Chapter 14, Harmonizing a Bass Line', terefenko: 'Workbook chapter 12, Keyboard Textures' },
    scoreChecks: [
      question('Which melody note coincides with the only upper-hand answer in bar 1?', ['B♭3 on beat two', 'G3 on beat one', 'C4 on beat three', 'B♭3 on beat four'], 'The first B♭ of the tenor melody sits directly below E♭4 and G4. The final B♭ has no upper notes.'),
      question('Which pair supplies the third and seventh of the upper chord above the long F3 at the opening of bar 4?', ['D4 and A♭4', 'C4 and E♭4', 'E♭4 and G4', 'G4 and B♭4'], 'D and A♭ provide the third and seventh of B♭7 while the tenor line holds its fifth, F.')
    ]
  },
  {
    id: 'session-root-melody-six-nine', track: 'voicings', title: 'Voice a tonic chord beneath a held root melody', minutes: 15,
    summary: 'Choose the spacing and color under a root melody by comparing major-seventh and six-nine voicings.',
    explanation: [
      'Bars 1 and 2 have the same low F and the same high F4. In bar 1 the upper E4 sits a semitone below the melody. That close major-seventh color may suit a particular arrangement. In bar 2 the right hand uses G, A and D below the same F. D is the sixth and G the ninth, leaving a larger interval immediately beneath the melody.',
      'Bar 3 makes the comparison twice as fast over B♭. A4 under B♭4 gives the close semitone, then G4 under B♭4 gives a minor third. The last F6/9 after C9 keeps the root on top. When a singer holds the tonic, try both spacings at the singer’s actual pitch and choose the one that supports the desired color.'
    ],
    example: example('Room below the melody', 'Keep the root melody even while you listen to the closest note beneath it.', 66, [
      hit('Fmaj7', 4, 'F2 C3 | A3 E4 F4'), hit('F6/9', 4, 'F2 C3 | G3 A3 D4 F4'),
      hit('B♭maj7', 2, 'Bb2 F3 | D4 A4 Bb4'), hit('B♭6/9', 2, 'Bb2 F3 | C4 D4 G4 Bb4'),
      hit('C9', 2, 'C3 G3 | Bb3 D4 E4'), hit('F6/9', 2, 'F2 C3 | G3 A3 D4 F4')
    ], { key: 'F', meter: '4/4' }),
    steps: ['Play only the top two notes of bars 1 and 2. Hold F at the same level and listen to E–F and D–F.', 'Sing B♭4 while playing the two halves of bar 3. Identify the sixth and ninth in the second grip.', 'Arrange a sustained E♭4 in the same two ways over an E♭ bass. Record both and describe the interval immediately under the melody in each.'],
    check: 'Build both versions under F, B♭ and E♭ root melodies while preserving the melody’s register and naming the nearest supporting interval.',
    reading: { 'wv-voicing': 'Basic chord sound and added pitches', 'omt-voicings': 'Chord spacing and extensions', santisi: 'Chapter 3, Harmonizing Melody' },
    scoreChecks: [
      question('How does the interval immediately below F4 change from bar 1 to bar 2?', ['A semitone becomes a minor third', 'A whole step becomes a major third', 'A minor third becomes a tritone', 'The same semitone stays in place'], 'E4 lies just below F4 in bar 1. The closest pitch below F4 in bar 2 is D4, three semitones lower.'),
      question('Which two written tones provide the added sixth and ninth of the second B♭ grip in bar 3?', ['G4 and C4', 'A4 and C4', 'F3 and D4', 'G4 and D4'], 'Over B♭, G is the sixth and C is the ninth. Both appear below the repeated B♭4 melody.')
    ]
  },
  {
    id: 'session-minor-cadence-grip-shift', track: 'voicings', title: 'Move a minor ii–V grip by a minor third', minutes: 19,
    summary: 'Transpose a four-note shape to turn a natural-nine half-diminished voicing into an altered dominant.',
    explanation: [
      'The first E half-diminished grip uses G–B♭–D–F♯ above the E bass. The notes supply minor third, diminished fifth, minor seventh and natural ninth. Move every right-hand key up three semitones in bar 2. B♭–C♯–F–A above A gives flat nine, major third, flat thirteen and root. C♯ is spelled for its role in A7 even though it is three semitones above B♭.',
      'Bar 3 resolves that altered dominant to Dm9. Bars 4–6 repeat the principle on A half-diminished moving to D7 altered and then G minor. Follow B4, the natural ninth of A, up a minor third to D5, the root of the next dominant. Practice both the physical shape change and the new harmonic name of each finger.'
    ],
    example: example('A three-semitone shift', 'Keep the order of the four upper voices as they move together, then listen for the tonic release.', 69, [
      hit('Em7♭5', 3, 'E2 | G3 Bb3 D4 F#4'), hit('A7alt', 3, 'A2 G3 | Bb3 C#4 F4 A4'), hit('Dm9', 3, 'D3 | F3 A3 C4 E4'),
      hit('Am7♭5', 3, 'A2 | C4 Eb4 G4 B4'), hit('D7alt', 3, 'D3 C4 | Eb4 F#4 Bb4 D5'), hit('Gm6/9', 3, 'G2 D3 | Bb3 E4 A4')
    ], { key: 'Dm', meter: '3/4' }),
    steps: ['Play only the two first right-hand grips. Check each of the four individual moves by counting three semitones.', 'Add the basses and identify the natural ninth on ii and the dominant third C♯ on V.', 'Build the same two grips for a minor cadence in C. Resolve to Cm9, choosing smooth voice leading without requiring the tonic grip to retain the transposed shape.'],
    check: 'Use the three-semitone shape change in three minor keys and identify which finger holds the flat ninth and which holds the third of each dominant.',
    reading: { 'levine-piano': 'Chapter 9, melodic minor harmony and half-diminished to altered voicings', jazzology: 'Chapter 6, piano voicings and voice leading', 'levine-theory': 'Chapter 3, melodic minor scale harmony' },
    scoreChecks: [
      question('Which note in bar 1 moves to the C♯4 that identifies A7 as a dominant?', ['B♭3', 'G3', 'D4', 'F♯4'], 'Compare the second note from the bottom of each right-hand grip. B♭3 moves up three semitones to C♯4.'),
      question('Which upper pitch acquires the flat-nine role in the first chord of bar 5?', ['E♭4', 'F♯4', 'B♭4', 'D5'], 'The bass is D. E♭ is its flat ninth, F♯ its third, B♭ its flat thirteenth and D5 its doubled root.')
    ]
  }
];
