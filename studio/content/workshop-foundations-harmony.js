import { hit, example } from './score-study.js';

const openMusicTheory = 'https://human.libretexts.org/Bookshelves/Music/Music_Theory/Open_Music_Theory_2e_%28Gotham_et_al.%29/';

export const workshopTheorySources = [
  { id: 'wt-ledger', type: 'web', title: 'Notation of Notes, Clefs, and Ledger Lines', author: 'Chelsey Hamm · Open Music Theory', detail: 'Use the staff landmarks and the diagrams under Writing Ledger Lines to identify pitches outside each staff.', url: openMusicTheory + '01%3A_Fundamentals/1.02%3A_Notation_of_Notes_Clefs_and_Ledger_Lines' },
  { id: 'wt-meter', type: 'web', title: 'Simple Meter and Time Signatures', author: 'Mark Gotham, Chelsey Hamm and Kris Shaffer · Open Music Theory', detail: 'The counting examples locate sixteenths within a pulse and show how to count a pickup.', url: openMusicTheory + '01%3A_Fundamentals/1.09%3A_Simple_Meter_and_Time_Signatures' },
  { id: 'wt-mediants', type: 'web', title: 'Mediants', author: 'Mark Gotham · Open Music Theory', detail: 'Compare diatonic and chromatic mediant triads by root distance, chord quality and shared pitches.', url: openMusicTheory + '05%3A_Chromaticism/5.15%3A_Mediants' },
  { id: 'wt-common-tone', type: 'web', title: 'Common-Tone Chords', author: 'Brian Jarvis · Open Music Theory', detail: 'Follow the embellished chord’s root and the moving neighbor notes in a common-tone diminished seventh.', url: openMusicTheory + '05%3A_Chromaticism/5.04%3A_Common-Tone_Chords_%28CT7_and_CT6%29' },
  { id: 'wt-augmented', type: 'web', title: 'Augmented Options', author: 'Mark Gotham · Open Music Theory', detail: 'The chapter follows the sharpened fifth of an augmented triad into its next harmony.', url: openMusicTheory + '05%3A_Chromaticism/5.08%3A_Augmented_Options' },
  { id: 'wt-neapolitan', type: 'web', title: 'Neapolitan Sixth Chords', author: 'Brian Jarvis · Open Music Theory', detail: 'Read the first-inversion flat-II triad as a chromatic predominant and trace its lowered second scale degree.', url: openMusicTheory + '05%3A_Chromaticism/5.02%3A_Neapolitan_6th_%28II6%29' },
];

function question(prompt, choices, explanation) {
  return { prompt, choices, explanation };
}

export const workshopTheory = [
  {
    id: 'outer-ledger-registers', track: 'foundations', title: 'Read beyond the outside edges of the grand staff', minutes: 12,
    summary: 'Use the outer staff lines to measure a low bass descent and a high melody ascent.',
    explanation: [
      'Start at the two outside lines of the grand staff. The bottom line of the bass staff is G2 and the top line of the treble staff is F5. Those are the first two pitches in bar 1. As the hands move apart, E2 sits on the first ledger line below the bass staff and A5 on the first ledger line above the treble staff.',
      'The widest pair, on beat one of bar 2, has two ledger lines at each edge. Read C2 and C6 before looking down at the keyboard. D2 and B5 then occupy the intervening spaces, which means the hands move a step back toward each other. Bars 3 and 4 bring both hands back to the original staff edges.'
    ],
    example: example('Outside lines', 'Locate the pair farthest from the center before playing the outward and inward motions.', 66, [
      hit('', 2, 'G2 | F5'), hit('', 2, 'E2 | A5'),
      hit('', 2, 'C2 | C6'), hit('', 2, 'D2 | B5'),
      hit('', 2, 'E2 | A5'), hit('', 2, 'F2 | G5'),
      hit('', 4, 'G2 | F5')
    ], { key: 'C', meter: '4/4' }),
    steps: ['Touch G2 and F5 with your eyes on the score. Speak each successive letter before playing the bass part.', 'Follow only the upper part. Find A5 from F5 by counting one line and a space, then locate C6 relative to A5.', 'Play both parts at 60 bpm. On a second pass start directly at bar 2 and work back to the two edge pitches.'],
    check: 'Find the two outside Cs from the notation within one pulse and play the return without losing either octave.',
    reading: { 'wt-ledger': 'Writing Ledger Lines', terefenko: 'Workbook chapter 1, Music Fundamentals' },
    scoreChecks: [
      question('Which pair at the opening of bar 2 spans the widest interval in the study?', ['C2 and C6', 'E2 and A5', 'D2 and B5', 'G2 and F5'], 'The low and high notes both sit on a second ledger line. They are Cs four octaves apart.'),
      question('How does each hand move on beat three of bar 2?', ['The bass rises one letter while the melody falls one letter', 'Both hands move up one letter', 'Both hands skip outward by thirds', 'The bass stays and the melody drops a third'], 'The bottom C becomes D while the top C becomes B. The second pair sits inside the preceding ledger-line pair.')
    ]
  },
  {
    id: 'hear-the-inner-voice', track: 'foundations', title: 'Find the moving note inside a chord', minutes: 13,
    summary: 'Hold the two outside pitches in memory and sing the changing middle note of a three-note voicing.',
    explanation: [
      'The low G3 and high D4 agree at both attacks in bar 1. Listen into the space between them. B3 changes to A3, turning the major third over G into a second. Bar 2 gives you the isolated A–B answer before it restores the full major grip. Sing the middle line in the octave where it is written.',
      'Bar 3 sets the same listening problem over C, but reverses the order. A D sits inside C–G on the first attack. E replaces it on beat three, giving the chord its major third. In bar 4 the inner E–D line is exposed before the last chord. Use the low and high notes as boundaries when your ear keeps jumping to the top.'
    ],
    example: example('Listen between the edges', 'Sing the inside note of each block chord, then check it against the unaccompanied answer in the next bar.', 70, [
      hit('G', 2, 'G3 | B3 D4'), hit('Gsus2', 2, 'G3 | A3 D4'),
      hit('', 1, '| A3'), hit('', 1, '| B3'), hit('G', 2, 'G3 | B3 D4'),
      hit('Csus2', 2, 'C4 | D4 G4'), hit('C', 2, 'C4 | E4 G4'),
      hit('', 1, '| E4'), hit('', 1, '| D4'), hit('Csus2', 2, 'C4 | D4 G4')
    ], { key: 'C', meter: '4/4' }),
    steps: ['Listen to bar 1 without playing. Sing both inner pitches and use the opening of bar 2 to check the second one.', 'Play the outside fifth alone, sing the missing middle note, then add it quietly with the right hand.', 'Record four grips over a single root, choosing a second or third for each. On playback write the four middle pitches before checking your hands.'],
    check: 'Correctly sing and name the inside note in three of four unseen major-or-sus2 grips over a root you know.',
    reading: { 'omt-voicings': 'Voice leading and spacing', terefenko: 'Workbook chapter 14, Voicings' },
    scoreChecks: [
      question('Which note actually changes when the second chord of bar 1 arrives?', ['B3 moves to A3', 'D4 moves to B3', 'G3 moves to A3', 'D4 moves to E4'], 'G3 and D4 stay on the same keys. Only the note between them moves.'),
      question('Which two-note boundary remains fixed around both middle pitches in bar 3?', ['C4 below and G4 above', 'G3 below and D4 above', 'D4 below and A4 above', 'C3 below and E4 above'], 'The first grip is C4–D4–G4 and the second is C4–E4–G4. C and G frame both.')
    ]
  },
  {
    id: 'measured-chord-releases', track: 'foundations', title: 'Set the length of a comping attack', minutes: 11,
    summary: 'Play the same chord on the same beat with two different release times.',
    explanation: [
      'The first chord of each opening measure is the same E♭6 grip. In bar 1 an eighth note and an eighth rest share beat one. In bar 2 a quarter note fills that beat. The second attack comes on beat two in both measures. The first version makes a small pocket of silence before that attack.',
      'Bar 3 reverses the release pattern. Its beat-one B♭7 uses the full quarter, while the chord on beat two ends after an eighth and leaves the final subdivision silent. Bar 4 allows the closing E♭ to occupy both beats. Play without pedal first so the lengths come entirely from the fingers.'
    ],
    example: example('Two beats, three lengths', 'Compare the space between the first two attacks in bars 1 and 2.', 72, [
      hit('E♭6', .5, 'Eb3 | G3 Bb3 C4'), hit('', .5, '|'), hit('E♭6', 1, 'Eb3 | G3 Bb3 C4'),
      hit('E♭6', 1, 'Eb3 | G3 Bb3 C4'), hit('E♭6', 1, 'Eb3 | G3 Bb3 C4'),
      hit('B♭7', 1, 'Bb2 | Ab3 D4 F4'), hit('B♭7', .5, 'Bb2 | Ab3 D4 F4'), hit('', .5, '|'),
      hit('E♭', 2, 'Eb3 | G3 Bb3 Eb4')
    ], { key: 'Eb', meter: '2/4' }),
    steps: ['Tap both quarter pulses and say “lift” precisely where the first eighth rest begins.', 'Play the first two bars on one pitch. Record them and tap the identical attack points while listening for the changed gap.', 'Restore the chords and alternate bars 1 and 3. Lift both hands together before the rest each time.'],
    check: 'Make both release patterns audible at 72 bpm while every beat-two attack stays aligned with the click.',
    reading: { terefenko: 'Workbook chapter 2, Jazz Rhythm', santisi: 'Chapters 5–6, Syncopation and Comping in Rhythm' },
    scoreChecks: [
      question('When does the first chord in bar 1 release relative to the next attack?', ['Half a quarter beat before the next attack', 'At exactly the next attack', 'One full quarter beat before it', 'After the next attack'], 'The first eighth ends on the “and” of one. An eighth rest separates it from the chord on beat two.'),
      question('Which bar leaves its final eighth-note subdivision completely silent?', ['Bar 3', 'Bar 1', 'Bar 2', 'Bar 4'], 'The second B♭7 in bar 3 lasts an eighth and is followed by an eighth rest on both staves.')
    ]
  },
  {
    id: 'count-the-pickup-length', track: 'foundations', title: 'Count two pickups into the same target', minutes: 12,
    summary: 'Back-count from a downbeat to locate a two-eighth pickup and a three-eighth pickup in triple meter.',
    explanation: [
      'The full opening measure contains two beats of rest and two sounding eighth notes. G and A on “three-and” lead into the long B on the next downbeat. The initial rests make the whole count visible. Give the arrival its proper weight even though your fingers have already been moving.',
      'Bar 3 starts with a separate quarter G. After a half-beat of silence, F♯–G–A leads into another long B. This approach begins on the “and” of two, one eighth earlier than the approach in bar 1. Start with the destination and count backward to see where an ensemble would need your entrance.'
    ],
    example: example('Meet on one', 'The same B downbeat arrives twice after pickups of different lengths.', 78, [
      hit('', 2), hit('', .5, 'G4'), hit('', .5, 'A4'),
      hit('', 2, 'B4'), hit('', 1, 'A4'),
      hit('', 1, 'G4'), hit('', .5), hit('', .5, 'F#4'), hit('', .5, 'G4'), hit('', .5, 'A4'),
      hit('', 2, 'B4'), hit('', 1, 'G4')
    ], { key: 'G', meter: '3/4' }),
    steps: ['Count six eighth slots aloud through each bar. Circle in the air just before each B downbeat.', 'Clap only the notes leading directly into B. Keep your foot on all three quarter beats.', 'Play the score and repeat with the same two approaches into E in C major. Write your new pickup pitches before playing.'],
    check: 'Enter correctly on three and on the “and” of two from separate count-ins and land each pickup on the next downbeat.',
    reading: { 'wt-meter': 'Counting in simple meter, including pickup notes', terefenko: 'Workbook chapter 2, Jazz Rhythm' },
    scoreChecks: [
      question('Where does the connected three-note approach to bar 4 begin?', ['On the “and” of two in bar 3', 'On beat one of bar 3', 'On beat two of bar 3', 'On beat three of bar 3'], 'The quarter G and an eighth rest consume three eighth slots. F♯ begins in slot four, the “and” of two.'),
      question('How do the two downbeats immediately following the pickups compare?', ['Both begin on B4 and last two quarter beats', 'Both begin on G4 and last one beat', 'The second arrives one eighth after the downbeat', 'The first is B4 and the second is B3'], 'Bars 2 and 4 both open with a half-note B4. Their different pickups arrive at identical printed targets.')
    ]
  },
  {
    id: 'separate-bass-and-melody-pulses', track: 'foundations', title: 'Keep two lines independent through rests', minutes: 14,
    summary: 'Follow bass-only, melody-only and simultaneous attacks in one four-bar phrase.',
    explanation: [
      'In bar 1 the hands meet on F2 and A4. The next three beats separate their jobs. C5 speaks alone on two, the bass C3 answers alone on three, and A4 closes the bar alone on four. Bar 2 uses the same distribution over G minor. A rest in one staff leaves the other hand free to speak.',
      'The first beat of bar 3 belongs to the melody alone. That switches the bass to beats two and four, alternating with the right hand for the entire bar. Both hands reunite on F2 and A4 in bar 4. Listen for the last isolated G4 before the final F octaves, and resist adding a bass attack out of habit.'
    ],
    example: example('One hand, the other, both', 'Trace both columns of rests. Check where the two hands actually strike together.', 76, [
      hit('F', 1, 'F2 | A4'), hit('', 1, '| C5'), hit('', 1, 'C3 |'), hit('', 1, '| A4'),
      hit('Gm', 1, 'G2 | Bb4'), hit('', 1, '| D5'), hit('', 1, 'D3 |'), hit('', 1, '| Bb4'),
      hit('', 1, '| C5'), hit('', 1, 'C3 |'), hit('', 1, '| Bb4'), hit('', 1, 'G2 |'),
      hit('F', 2, 'F2 | A4'), hit('', 1, '| G4'), hit('', 1, 'F2 | F4')
    ], { key: 'F', meter: '4/4' }),
    steps: ['Tap a table with each hand while saying “left,” “right,” or “both” at each attack.', 'Play only the bass and sing the written melody through its rests. Then exchange the roles and hum the bass under the right hand.', 'Loop bars 2 and 3. Listen for the bass to move from odd to even beats without altering the tempo.'],
    check: 'Play all four bars twice with each solo attack isolated and both hands exactly together on the first and last F chords.',
    reading: { terefenko: 'Workbook chapter 12, Keyboard Textures', santisi: 'Chapter 17, jazz counterpoint' },
    scoreChecks: [
      question('Who plays beats two and three of bar 1, in that order?', ['Right hand alone, then left hand alone', 'Left hand alone, then right hand alone', 'Both hands, then right hand alone', 'Right hand alone on both beats'], 'C5 appears above a bass rest on beat two. C3 appears below a treble rest on beat three.'),
      question('At which attack after bar 2 do both hands next play together?', ['The first beat of bar 4', 'The first beat of bar 3', 'The third beat of bar 3', 'The last beat of bar 3'], 'Bar 3 alternates hands at every attack. F2 and A4 at the start of bar 4 are the next simultaneous pair.')
    ]
  },
  {
    id: 'one-tune-three-textures', track: 'foundations', title: 'Recognize a melody as its texture changes', minutes: 13,
    summary: 'Read the same two-bar line unaccompanied, doubled at the octave and harmonized in two hands.',
    explanation: [
      'Play bars 1–2 as a tune you could whistle. C–D–E rises in quarters, G lasts two beats, and E answers it. The right-hand melody in bars 3–4 is identical. The lower staff now follows it one octave below, giving each note extra weight while tracing exactly the same contour.',
      'The final pair of bars keeps every melody pitch and duration. The bass instead moves F–G–C and the right hand adds inner notes. C4 above F and D4 above G are both fifths of their supporting triads. In bar 6 the harmonized G and E occur over the same bass C. Listen to the line first so the fuller texture does not hide its rhythm.'
    ],
    example: example('A melody gains company', 'Play and sing the top line through all six measures.', 80, [
      hit('', 1, '| C4'), hit('', 1, '| D4'), hit('', 1, '| E4'),
      hit('', 2, '| G4'), hit('', 1, '| E4'),
      hit('', 1, 'C3 | C4'), hit('', 1, 'D3 | D4'), hit('', 1, 'E3 | E4'),
      hit('', 2, 'G3 | G4'), hit('', 1, 'E3 | E4'),
      hit('F', 1, 'F2 | A3 C4'), hit('G', 1, 'G2 | B3 D4'), hit('C', 1, 'C3 | C4 E4'),
      hit('C', 2, 'C3 | E4 G4'), hit('C', 1, 'C3 | C4 E4')
    ], { key: 'C', meter: '3/4' }),
    steps: ['Memorize the first two bars and continue singing them as you silently scan the next four bars.', 'Play just the bass staff. Say when it doubles the tune and when it begins to give the tune independent roots.', 'Perform all three settings in order and record the last pair again with quieter supporting notes. Check whether every melody attack still carries.'],
    check: 'Play the two-bar tune in all three textures and identify by ear where the bass first departs from octave doubling.',
    reading: { terefenko: 'Workbook chapter 12, Keyboard Textures', santisi: 'Chapter 3, harmonizing melody' },
    scoreChecks: [
      question('Which pair of bars doubles every melody note an octave lower?', ['Bars 3–4', 'Bars 1–2', 'Bars 5–6', 'Bars 2–3'], 'The bass C–D–E, G–E sits exactly an octave under the right hand throughout bars 3 and 4.'),
      question('What happens to the melody rhythm when the bass begins F–G–C?', ['It retains the same three quarters as the opening bar', 'It changes to two dotted-quarter beats', 'It enters one beat later', 'It becomes a held note against three changing bass notes'], 'Bar 5 keeps C4, D4 and E4 on the same three beats as bar 1. Only the notes supporting them change.')
    ]
  },
  {
    id: 'read-the-sixteenth-grid', track: 'foundations', title: 'Place a note on the last sixteenth', minutes: 12,
    summary: 'Locate silent sixteenths, dotted eighths and short pickups inside a two-beat measure.',
    explanation: [
      'Divide each quarter beat into “one-e-and-a.” The opening D–E–F–A occupies all four slots of beat one. G then lasts for the whole second beat. In bar 2 the first slot is silent, so F arrives on “e” and E on “and.” E takes two slots before D lands on the second quarter beat.',
      'The first A in bar 3 fills three slots, the duration of a dotted eighth. G occupies just the final slot before F lands on beat two. Compare that late G with the fourth note of bar 1. Both have the same placement even though their approaches look different. The last D occupies three eighths and leaves an eighth rest.'
    ],
    example: example('One-e-and-a', 'Keep both quarter beats steady while the first beat of each bar takes a different shape.', 64, [
      hit('', .25, 'D4'), hit('', .25, 'E4'), hit('', .25, 'F4'), hit('', .25, 'A4'), hit('', 1, 'G4'),
      hit('', .25), hit('', .25, 'F4'), hit('', .5, 'E4'), hit('', 1, 'D4'),
      hit('', .75, 'A4'), hit('', .25, 'G4'), hit('', .5, 'F4'), hit('', .5, 'E4'),
      hit('', 1.5, 'D4'), hit('', .5)
    ], { key: 'Dm', meter: '2/4' }),
    steps: ['Speak four subdivisions over a single click. Tap only slot four until the next click remains predictable.', 'Play bars 1 and 3 on one note and compare the attack that immediately precedes beat two.', 'Restore the pitches and record the four bars. Check the silence on slot one of bar 2 and the final eighth rest separately.'],
    check: 'Repeat bars 2 and 3 four times without moving the attack on beat two as the subdivisions change.',
    reading: { 'wt-meter': 'Subdividing beats and counting sixteenths', terefenko: 'Workbook chapter 2, Jazz Rhythm' },
    scoreChecks: [
      question('Which pitch enters in the second sixteenth slot of bar 2?', ['F4', 'E4', 'D4', 'A4'], 'The first sixteenth is a rest. The following F occupies the “e” of one.'),
      question('How much of beat one passes before G4 in bar 3?', ['Three sixteenths', 'One sixteenth', 'One eighth', 'One full quarter'], 'The dotted eighth on A fills three of the four equal parts of a quarter beat, leaving its last sixteenth for G.')
    ]
  },
  {
    id: 'practice-from-the-arrival', track: 'foundations', title: 'Rehearse backward from the landing chord', minutes: 15,
    summary: 'Turn a four-bar cadence into overlapping practice units with a precise entry and a scored destination.',
    explanation: [
      'Find the long G-minor chord in bar 4 first. Immediately before it, the last two upper notes of bar 3 are E♭ and F♯. E♭ belongs to D7 as its flat ninth and F♯ is its third. The final step F♯–G is the part to learn first when you repeatedly lose the arrival. Enter on beat four of bar 3 and finish the chord on time.',
      'Now expand the phrase backward while continuing to play forward. Add the E♭ on beat three, then the two opening beats of D7. Once that unit is secure, start at the half-diminished chord in bar 2 and finally at bar 1. Each new entry point should lead to the same final note, with the same tempo and release.'
    ],
    example: example('A cadence with four entry points', 'Begin at the final bar, then include progressively more of the approach.', 68, [
      hit('Gm', 2, 'G2 | Bb3 D4'), hit('', 1, '| F4'), hit('', 1, '| G4'),
      hit('Am7♭5', 2, 'A2 G3 | C4 Eb4'), hit('', 1, '| D4'), hit('', 1, '| C4'),
      hit('D7', 2, 'D3 C4 | F#4'), hit('', 1, '| Eb4'), hit('', 1, '| F#4'),
      hit('Gm', 4, 'G2 D3 | Bb3 G4')
    ], { key: 'Gm', meter: '4/4' }),
    steps: ['Play the last chord three times from a count-in. Then begin just one beat earlier and make the same arrival.', 'Add the E♭, the first chord of bar 3 and the opening of bar 2 as independent new starts. Advance after two clean landings at each starting point.', 'Record one attempt from bar 1. Log the first late entry by bar and beat and make it the starting point of tomorrow’s short practice unit.'],
    check: 'Start correctly at three different points and play forward to the same final chord without pausing at a barline.',
    reading: { 'levine-theory': 'Chapter 12, Practice, Practice, Practice', terefenko: 'Workbook chapter 6, The II–V–I Progression' },
    scoreChecks: [
      question('If your practice unit begins exactly one quarter beat before the last downbeat, what do you play first?', ['F♯4 alone', 'E♭4 alone', 'The entire D7 grip', 'G2 and G4 together'], 'The last quarter of bar 3 has F♯4 on the upper staff and a rest below. The final chord follows it directly.'),
      question('Which entrance adds exactly two quarter beats before the final chord?', ['E♭4 on beat three of bar 3', 'C4 on beat four of bar 2', 'F♯4 on beat four of bar 3', 'D7 on beat one of bar 3'], 'The quarter E♭ and quarter F♯ together fill the two beats immediately before the G-minor arrival.')
    ]
  },
  {
    id: 'transpose-two-hand-cadences', track: 'foundations', title: 'Transpose both hands by chord degree', minutes: 16,
    summary: 'Move a whole cadence to a second key while preserving each bass, inner guide tone and melody interval.',
    explanation: [
      'Bars 1–2 cadence in F. Read the bass as 2–5–1 and the upper line as D–C–A, scale degrees 6–5–3. The lowest right-hand note is F over Gm7, E over C7 and D over F6. Knowing both lines lets you rebuild the progression even when the new key has a different pattern of black keys.',
      'Bars 3–4 move every pitch of the texture up a perfect fourth. The new bass is C–F–B♭, the melody is G–F–D and the inside line is B♭–A–G. The tonic grip omits the fifth in both versions. Compare corresponding attacks vertically, then play each complete two-bar cadence horizontally.'
    ],
    example: example('Two complete addresses', 'Read each pair of bars as ii–V–I, with the melody and inner line transposed together.', 72, [
      hit('Gm7', 2, 'G2 | F3 Bb3 D4'), hit('C7', 2, 'C3 | E3 Bb3 C4'),
      hit('F6', 4, 'F2 | D3 F3 A3'),
      hit('Cm7', 2, 'C3 | Bb3 Eb4 G4'), hit('F7', 2, 'F3 | A3 Eb4 F4'),
      hit('B♭6', 4, 'Bb2 | G3 Bb3 D4')
    ], { key: 'F', meter: '4/4' }),
    steps: ['Play the bass pattern in F and B♭ using degree numbers. Sing the melody pattern over those roots.', 'Compare the first attacks of bars 1 and 3 one note at a time. Confirm that every new pitch lies five semitones above its partner.', 'Prepare the same arrangement in E♭ from the degrees, including the lowest upper voice. Record the three cadences with no pause between keys.'],
    check: 'Play the written cadence and its E♭ transposition with the original upper-line degrees and inner-voice contour.',
    reading: { terefenko: 'Workbook chapter 6, The II–V–I Progression', 'levine-theory': 'Chapter 12, practicing material in all keys' },
    scoreChecks: [
      question('Which three notes form the lowest right-hand line in the B♭ version?', ['B♭3–A3–G3', 'G4–F4–D4', 'C3–F3–B♭2', 'E♭4–D4–C4'], 'In the second two-bar cadence, the bottom note of each printed upper grip traces B♭–A–G.'),
      question('Which is the counterpart of the first cadence’s A3 melody arrival?', ['D4 at the start of bar 4', 'G3 at the start of bar 4', 'F4 in the second half of bar 3', 'B♭2 at the start of bar 4'], 'A3 above F is the tonic chord’s third. A perfect fourth higher, D4 is the top note above B♭.')
    ]
  },
  {
    id: 'shared-signature-tonic-test', track: 'foundations', title: 'Find the tonic behind a shared key signature', minutes: 13,
    summary: 'Distinguish G major and E minor by their cadences, melody endings and leading tones.',
    explanation: [
      'The one-sharp signature leaves G major and E minor both in play. In bars 1–3 a G triad opens the phrase, D7 introduces F♯ below the melodic G, and G major closes it. Follow the bass G–D–G and sing the last two upper pitches. These clues agree on a G tonic.',
      'Bars 4–6 start on E minor, pass through B7 and end back on E minor. The D♯ in bar 5 is a local accidental and a leading tone to E. Both passages use F♯ from the signature. Their different dominant roots and melodic destinations give the listener stronger evidence than the signature alone.'
    ],
    example: example('Two homes under one sharp', 'Hear the third measure of each phrase as an arrival, then name its tonic.', 78, [
      hit('G', 3, 'G2 | B3 D4 G4'), hit('D7', 3, 'D3 | A3 C4 F#4'), hit('G', 3, 'G2 | B3 D4 G4'),
      hit('Em', 3, 'E2 | G3 B3 E4'), hit('B7', 3, 'B2 | A3 B3 D#4'), hit('Em', 3, 'E2 | G3 B3 E4')
    ], { key: 'G', meter: '3/4' }),
    steps: ['Play the first three bass roots and sing the final melody note. Do the same for the second three bars.', 'Play only the top lines and identify the semitone into each tonic. Check which of the two leading tones needs a local accidental.', 'Using the same format, make one phrase in B♭ major and one in G minor. Spell both dominant thirds before playing the phrases consecutively.'],
    check: 'Identify the tonic and mode of both written phrases and demonstrate their two different leading tones in a second shared signature.',
    reading: { terefenko: 'Workbook chapters 1 and 3, Music Fundamentals and Harmonic Function', berkman: 'Chapter 8, The Harmony of Minor Tunes' },
    scoreChecks: [
      question('Which upper-staff pitch in bar 5 gives the clearest semitone approach to the last tonic?', ['D♯4', 'D4', 'B3', 'F♯4'], 'The top D♯4 of B7 is one semitone below E4 in the last measure.'),
      question('Which pair of bass motions closes the two phrases?', ['D to G, then B to E', 'G to D, then E to B', 'A to D, then F♯ to B', 'D to E, then B to G'], 'The first closing barline connects D3 with G2. The second connects B2 with E2. Both are dominant-to-tonic root motions.')
    ]
  },
  {
    id: 'read-enharmonic-keys', track: 'foundations', title: 'Read the sharp and flat versions of one tune', minutes: 13,
    summary: 'Trace two written spellings of the same piano keys and check the octave at each cadence.',
    explanation: [
      'The first two bars spell a major fragment from F♯. The upper voice plays F♯–G♯–A♯ and then C♯–F♯, a 1–2–3–5–1 outline. Read the written letter as well as its accidental. A♯ is the third of F♯ major even though the same black key can also be named B♭.',
      'Bars 3–4 repeat the complete sound with G♭-major spelling. The part becomes G♭–A♭–B♭, D♭–G♭. Both versions are shown without a key signature so their local accidentals are visible. Your hand can stay on its keys when you change readings, but a written third still needs three consecutive letter names.'
    ],
    example: example('Five black keys, two readings', 'Play the first phrase, then read the second without moving your starting hand position.', 78, [
      hit('', 1, 'F#3 | F#4'), hit('', 1, '| G#4'), hit('', 1, '| A#4'),
      hit('', 2, 'C#3 | C#5'), hit('', 1, 'F#3 | F#4'),
      hit('', 1, 'Gb3 | Gb4'), hit('', 1, '| Ab4'), hit('', 1, '| Bb4'),
      hit('', 2, 'Db3 | Db5'), hit('', 1, 'Gb3 | Gb4')
    ], { key: 'C', meter: '3/4' }),
    steps: ['Read the first phrase aloud, including the sharps. Play it and keep a finger on the final tonic.', 'Read the second phrase aloud with flats and compare corresponding note pairs one by one on the keyboard.', 'Write the five-degree outline twice from D♭ and C♯. Play the two versions back to back and check the spelling of each third.'],
    check: 'Name all five corresponding written attacks in both spellings and play them in exactly the same register.',
    reading: { terefenko: 'Workbook chapter 1, Music Fundamentals', jazzology: 'Chapter 1, intervals' },
    scoreChecks: [
      question('Which pair occupies the same piano key on the third beat of bars 1 and 3?', ['A♯4 and B♭4', 'G♯4 and B♭4', 'F♯4 and A♭4', 'C♯5 and D♭4'], 'The two measures outline the same three pitches. Their third attacks use the upper black key between A4 and B4.'),
      question('How do the two hands at the opening of bar 4 compare with the opening of bar 2?', ['Both keep the same sounding pitches and octaves', 'Only the right hand stays in the same octave', 'Both hands sound one semitone higher', 'The hands exchange registers'], 'D♭3 and D♭5 in bar 4 sound exactly like C♯3 and C♯5 in bar 2.')
    ]
  },
  {
    id: 'count-harmonic-rhythm', track: 'foundations', title: 'Hear when the harmony actually changes', minutes: 14,
    summary: 'Count chord identities separately from attacks and inversions as the changes speed up.',
    explanation: [
      'The opening A♭maj7 takes a whole measure. In bar 2, D♭maj7 and B♭m7 each take half a measure. Bar 3 briefly puts two attacks of E♭7 on consecutive beats. The first has its root in the bass and the second has G, its third, in the bass. They retain one harmony through the inversion before A♭maj7 arrives on beat three.',
      'Each beat of bar 4 carries a genuinely new chord. Fm7 moves to B♭7, then E♭7 leads into A♭6. Play only the first note of every new harmony and leave out the repeated E♭7 in bar 3. You can now hear the acceleration from one change per bar to four without confusing a new voicing with a new root and quality.'
    ],
    example: example('The changing speed of changes', 'Compare the number of attacks with the number of distinct harmonies in each bar.', 72, [
      hit('A♭maj7', 4, 'Ab2 | G3 C4 Eb4'),
      hit('D♭maj7', 2, 'Db3 | F3 Ab3 C4'), hit('B♭m7', 2, 'Bb2 | Ab3 Db4 F4'),
      hit('E♭7', 1, 'Eb3 | G3 Bb3 Db4'), hit('E♭7/G', 1, 'G2 | Bb3 Db4 Eb4'), hit('A♭maj7', 2, 'Ab2 | G3 C4 Eb4'),
      hit('Fm7', 1, 'F2 | Ab3 C4 Eb4'), hit('B♭7', 1, 'Bb2 | Ab3 D4 F4'), hit('E♭7', 1, 'Eb3 | G3 Bb3 Db4'), hit('A♭6', 1, 'Ab2 | F3 C4 Eb4')
    ], { key: 'Ab', meter: '4/4' }),
    steps: ['Tap quarters and say the chord name on each attack. Mark the one place where an attack repeats the underlying harmony.', 'Play the bass of bar 3 and sing E♭ over both opening beats. Add the upper notes to hear why G can support the same chord.', 'Write the four chord identities of bar 4 on paper and play them at half speed. Double the tempo with the same order and steady pulse.'],
    check: 'Count the distinct harmonic spans in each bar as 1, 2, 2 and 4, then explain the apparent extra attack.',
    reading: { terefenko: 'Workbook chapter 3, Harmonic Function', 'omt-symbols': 'Slash chords and inversions' },
    scoreChecks: [
      question('Which two adjacent attacks in bar 3 use the same four pitch classes?', ['The attacks on beats one and two', 'The attacks on beats two and three', 'The attacks on beats three and four', 'The first and last attacks are the same chord'], 'E♭–G–B♭–D♭ is rearranged over G on beat two. The following A♭-major chord changes the pitches.'),
      question('How often does the chord identity change inside the final bar after its first attack?', ['Three more times, once on each remaining beat', 'Once, on beat three only', 'Twice, on beats two and four', 'It holds the opening harmony through the bar'], 'After Fm7 the written chords are B♭7, E♭7 and A♭6. Each remaining quarter starts a different harmony.')
    ]
  },
  {
    id: 'rhythm-changes-bridge-chain', track: 'harmony', title: 'Backcycle through the rhythm-changes bridge', minutes: 19,
    summary: 'Navigate an eight-bar bridge by its four dominant roots and the semitone lines that connect them.',
    explanation: [
      'A familiar B♭ rhythm-changes bridge gives two bars to each of D7, G7, C7 and F7. Read the roots backward from the final F7. C7 is its dominant, G7 is the dominant of C, and D7 is the dominant of G. Reading forward, the harmony moves around the circle while the eight-measure length stays easy to count.',
      'Listen at the barlines from 2 to 3, 4 to 5 and 6 to 7. The top C falls to B, F falls to E, and B♭ falls to A. At each point the seventh of a dominant descends one semitone to the third of the next. The final E♭ over F7 can continue to D when the next A section returns to B♭.'
    ],
    example: example('Four dominant stations', 'Count two complete bars per root. Follow the top voice at each change of bass.', 92, [
      hit('D7', 4, 'D3 | A3 C4 F#4'),
      hit('D7', 2, 'D3 | C4 F#4 A4'), hit('D7', 2, 'D3 | F#4 A4 C5'),
      hit('G7', 4, 'G2 | F4 G4 B4'),
      hit('G7', 2, 'G2 | F4 B4 D5'), hit('G7', 2, 'G2 | B4 D5 F5'),
      hit('C7', 4, 'C3 | Bb4 C5 E5'),
      hit('C7', 2, 'C3 | Bb3 E4 G4'), hit('C7', 2, 'C3 | E4 G4 Bb4'),
      hit('F7', 4, 'F2 | Eb4 F4 A4'),
      hit('F7', 2, 'F2 | Eb4 A4 C5'), hit('F7', 2, 'F2 | A4 C5 Eb5')
    ], { key: 'Bb', meter: '4/4' }),
    steps: ['Play the four roots in time, counting two bars on each. Start independently on the third dominant.', 'Sing only the last upper note of each pair and the first upper note of the next pair. Add bass roots under those three semitones.', 'Add one B♭ arrival after bar 8. Move the complete bridge to F by working backward from its final C7.'],
    check: 'Play the bridge from memory, enter at bar 5 on request, and sing the guide-tone resolution into the following A section.',
    reading: { 'levine-theory': 'Chapter 11, Rhythm Changes', jazzology: 'Chapter 5, Backcycling Dominants, and chapter 10, Rhythm Changes' },
    scoreChecks: [
      question('Which top-voice motion occurs when the third dominant of the bridge begins?', ['F5 to E5', 'C5 to B4', 'B♭4 to A4', 'E♭5 to D5'], 'The third dominant is C7 in bar 5. The last F of G7 in bar 4 falls to the third of C7.'),
      question('Which roots underlie the first beats of bars 3 and 7, respectively?', ['G and F', 'D and C', 'C and G', 'B♭ and E♭'], 'The four roots change only in odd-numbered bars. Bar 3 begins the second dominant and bar 7 begins the fourth.')
    ]
  },
  {
    id: 'chromatic-mediants-common-note', track: 'harmony', title: 'Join chromatic mediants with one common note', minutes: 16,
    summary: 'Connect major triads a third apart by retaining a shared pitch and reading the other two voices independently.',
    explanation: [
      'Bar 1 sounds C major with G on top. Bar 2 moves the root up a minor third to E♭ and keeps that same G. The inner E moves down to E♭ and the other C moves down to B♭. These major triads share just one pitch class. That distinguishes this chromatic mediant relationship from the two common tones in C major and E minor.',
      'The next pair begins on C again, voiced with E on top. The bass now climbs a major third to E major. G becomes G♯ and C becomes B beneath the repeated top E. Sing each common tone while you move the other voices. You can join the chords clearly without inserting a dominant between their roots.'
    ],
    example: example('Two thirds from C', 'Compare the shared melody notes of two differently spaced major-to-major moves.', 72, [
      hit('C', 3, 'C3 | C4 E4 G4'), hit('E♭', 3, 'Eb3 | Bb3 Eb4 G4'),
      hit('C', 3, 'C3 | G3 C4 E4'), hit('E', 3, 'E3 | G#3 B3 E4')
    ], { key: 'C', meter: '3/4' }),
    steps: ['Play both pairs as simple root-position triads and identify their single common pitch classes.', 'Play the written voicings and sing their common notes in the written registers. Listen for the contrary inner movements in bars 3–4.', 'Build two different major-triad mediants from F. Choose a common top pitch separately for each pair, then move the inner notes by the shortest comfortable route.'],
    check: 'Connect a starting major triad to two chromatic mediants and name the common pitch of each pair before playing.',
    reading: { 'wt-mediants': 'Chromatic Mediants', berkman: 'Chapter 11, organizing principles of non-functional progressions' },
    scoreChecks: [
      question('Which pitch is shared by the opening two triads and remains in the same register?', ['G4', 'C4', 'E4', 'B♭3'], 'C–E–G and E♭–G–B♭ have only G in common. It is the highest written voice in both bars.'),
      question('Under the repeated upper E in bars 3–4, how do the other two treble-staff notes move?', ['G rises to G♯ while C falls to B', 'G falls to G♭ while C rises to C♯', 'Both rise a whole step', 'Both are sustained at the same pitches'], 'Compare G3–C4 below E4 with G♯3–B3 below E4. The two inside notes move in opposite directions by half step.')
    ]
  },
  {
    id: 'minor-tonic-line-cliche', track: 'harmony', title: 'Follow a descending line inside minor tonic', minutes: 17,
    summary: 'Read a chromatic inner line as four tonic colors above a stationary A-minor bass.',
    explanation: [
      'Read the lowest right-hand note in the first two measures. Its four half notes descend A–G♯–G–F♯. The bass remains A and the upper C and E preserve the minor triad. The moving note changes from the doubled root to the major seventh, minor seventh and major sixth. Jazz players often call this kind of moving line against a stable harmony a line cliché.',
      'Bar 3 releases the tonic pattern into Dm9 and E7. The D on the upper staff of E7 is its seventh and G♯ is its third. On the last A-minor chord the F♯ returns in a higher octave. Locate it before playing so you can hear it as the earlier sixth, now inside a differently spaced tonic.'
    ],
    example: example('One moving strand', 'Trace the first four inner half notes before adding the bass or upper pair.', 72, [
      hit('Am', 2, 'A2 E3 | A3 C4 E4'), hit('Am(maj7)', 2, 'A2 E3 | G#3 C4 E4'),
      hit('Am7', 2, 'A2 E3 | G3 C4 E4'), hit('Am6', 2, 'A2 E3 | F#3 C4 E4'),
      hit('Dm9', 2, 'D3 A3 | C4 E4 F4'), hit('E7', 2, 'E3 B3 | D4 G#4'),
      hit('Am6', 4, 'A2 | C4 E4 F#4 A4')
    ], { key: 'Am', meter: '4/4' }),
    steps: ['Play only the four descending half notes, then add A in the bass. Sing the degree name of each pitch over A.', 'Add C and E above the line and balance the three right-hand voices so the moving one can be followed.', 'Create the same four-stage line on D minor. Spell the major seventh and major sixth before harmonizing them.'],
    check: 'Play the four tonic colors in A and D minor while singing the chromatic line, and identify its final degree in the closing voicing.',
    reading: { jazzology: 'Chapter 8, CESH', berkman: 'Chapter 12, Same Root, Different Chord Quality' },
    scoreChecks: [
      question('Which sequence is formed by the lowest right-hand voice over the first two measures?', ['A3–G♯3–G3–F♯3', 'A3–G3–F3–E3', 'E4–D♯4–D4–C♯4', 'C4–B3–B♭3–A3'], 'Read the bottom of each successive treble chord. The other two pitches, C4 and E4, remain in place.'),
      question('Which pitch from the last chord of bar 2 reappears one octave higher as the sixth in bar 4?', ['F♯', 'E', 'C', 'A'], 'The last inner note of the opening line is F♯3. F♯4 in the closing chord supplies the same major sixth over A.')
    ]
  },
  {
    id: 'common-tone-diminished-neighbors', track: 'harmony', title: 'Decorate a tonic with common-tone diminished harmony', minutes: 18,
    summary: 'Keep the tonic root in the bass while three neighbor notes move out of and back into its triad.',
    explanation: [
      'In bar 1 C3 stays in place. G3 rises to A3 while E4 and G4 move down to D♯4 and F♯4. Together D♯–F♯–A–C spell a diminished seventh. In bar 2 the three moving notes turn back into the original C major voicing. Here C is a member of the diminished chord as well as the root of the chord being decorated.',
      'Bars 3–4 transpose the decoration to F. The diminished pitches G♯–B–D–F surround the tones of F major. The bass F stays at its exact register while D3 returns to C3 and G♯3 rises to A3. Compare those inward resolutions with a passing diminished chord that takes the bass onward to a new root.'
    ],
    example: example('Out and back over one bass', 'Track the grounded bass first. Then sing each of the three moving notes on the way back to the tonic.', 68, [
      hit('C', 2, 'C3 G3 | E4 G4'), hit('D♯°7/C', 2, 'C3 A3 | D#4 F#4'),
      hit('C', 4, 'C3 G3 | E4 G4'),
      hit('F', 2, 'F2 C3 | A3 C4'), hit('G♯°7/F', 2, 'F2 D3 | G#3 B3'),
      hit('F', 4, 'F2 C3 | A3 C4')
    ], { key: 'C', meter: '4/4' }),
    steps: ['Play the two lower notes of the first cadence. Keep the bass C while the other lower note moves G–A–G.', 'Add each treble line separately and sing its return. Build the complete diminished chord only after hearing all the moving parts.', 'Create the same neighbor pattern over B♭, locating the three target voices of the tonic before adding their neighbors.'],
    check: 'Construct a common-tone diminished decoration over two different tonic roots and resolve every moving part to its chosen target.',
    reading: { 'wt-common-tone': 'The common-tone diminished seventh chord', berkman: 'Chapter 9, jazz harmony using diminished chords' },
    scoreChecks: [
      question('Which pitch remains in the same voice through the first three attacks?', ['C3', 'G3', 'E4', 'G4'], 'The lowest C is present in both C-major attacks and the intervening diminished sound. All three higher voices move away and back.'),
      question('How do the two treble notes resolve across the barline into bar 4?', ['G♯3 rises to A3 and B3 rises to C4', 'G♯3 falls to G3 and B3 falls to B♭3', 'The lower rises to B3 and the upper holds', 'Both descend to the tonic F'], 'The upper pair of the diminished chord contains two lower neighbors. Each moves up one semitone to complete F major.')
    ]
  },
  {
    id: 'temporary-target-or-new-key', track: 'harmony', title: 'Tell a temporary target from a new key', minutes: 20,
    summary: 'Compare a passing G arrival with a longer passage that treats G as home.',
    explanation: [
      'Bars 1–4 start and close in C. D7 introduces an F♯ in bar 2 and briefly points to G. The following Dm7 restores F natural, G7 acts as the dominant of C, and the phrase ends on C. Treat the first G as a tonicized local target within that larger C-major phrase.',
      'Am7 in bar 5 can be vi in C or ii in G, making it a possible pivot chord. This time D7 receives a full measure and leads into Gmaj7. The music continues with Em7, Am7 and D7 and closes on G6. The continued use of G-major functions and the final cadence support hearing a modulation. The first F♯ alone could not distinguish the two cases.'
    ],
    example: example('A visit and a stay', 'Compare the harmony that follows the two D7-to-G arrivals.', 76, [
      hit('C', 4, 'C3 | G3 C4 E4'),
      hit('D7', 2, 'D3 | C4 F#4 A4'), hit('G', 2, 'G2 | B3 D4 G4'),
      hit('Dm7', 2, 'D3 | C4 F4 A4'), hit('G7', 2, 'G2 | B3 F4 G4'),
      hit('C', 4, 'C3 | G3 C4 E4'),
      hit('Am7', 4, 'A2 | G3 C4 E4'),
      hit('D7', 4, 'D3 | A3 C4 F#4'),
      hit('Gmaj7', 2, 'G2 | B3 D4 F#4'), hit('Em7', 2, 'E2 | G3 B3 D4'),
      hit('Am7', 1, 'A2 | G3 C4 E4'), hit('D7', 1, 'D3 | A3 C4 F#4'), hit('G6', 2, 'G2 | B3 D4 E4')
    ], { key: 'C', meter: '4/4' }),
    steps: ['Play bars 1–4 and sing C after the last chord. Identify the moment when F natural returns after F♯.', 'Play bars 5–8 and sing G after the ending. Read the last three roots as 2–5–1 in that new key.', 'Play both phrases in order and improvise a one-bar continuation for each ending. Keep the first continuation in C and the second in G.'],
    check: 'Locate the pivot and both cadences and give one piece of evidence after each G arrival for its different function.',
    reading: { jazzology: 'Chapter 7, Types of Modulations', 'omt-cadence': 'Tonicization with ii–V–I', 'berklee-harmony': 'Chapter 2, secondary dominants' },
    scoreChecks: [
      question('Which chord after the first G arrival brings F natural back into the upper staff?', ['Dm7 at the opening of bar 3', 'D7 early in bar 2', 'C major in bar 4', 'Am7 in bar 5'], 'Bar 3 opens with C4–F4–A4 above D. Its F natural replaces the raised F of the preceding D7.'),
      question('Read the bass of the final measure. Which local cadence does it spell?', ['ii–V–I in G', 'ii–V–I in C', 'iv–V–i in A minor', 'I–vi–IV in D'], 'The last measure moves A–D–G. The upper notes give minor, dominant and tonic-major qualities in that order.')
    ]
  },
  {
    id: 'soprano-pedal-reharmonization', track: 'harmony', title: 'Change the harmony under a soprano pedal', minutes: 17,
    summary: 'Keep one upper pitch through six bass positions and identify its changing harmonic role.',
    explanation: [
      'The recurring E♭4 is the highest note from bar 1 through the first chord of bar 6. Rearticulate it as written while listening below it. It is the fifth over A♭, the minor third over C, the minor seventh over F, and the ninth over D♭. This is a soprano pedal, a stationary note above moving harmony.',
      'In bar 5 the same E♭ becomes an eleventh above B♭m7 and then the root of E♭7. The following A♭maj7 restores its first meaning as a fifth. Only the last attack lets it move, down to C, the third of A♭. A melody that stays put can support considerable harmonic movement if you account for its interval above each new bass.'
    ],
    example: example('Six meanings of E-flat', 'Sing the repeated top pitch through the changing bass, then follow its final move.', 68, [
      hit('A♭maj7', 4, 'Ab2 | G3 C4 Eb4'), hit('Cm7', 4, 'C3 | G3 Bb3 Eb4'),
      hit('Fm7', 4, 'F2 | Ab3 C4 Eb4'), hit('D♭maj9', 4, 'Db3 | F3 C4 Eb4'),
      hit('B♭m11', 2, 'Bb2 | Ab3 Db4 Eb4'), hit('E♭7', 2, 'Eb2 | G3 Db4 Eb4'),
      hit('A♭maj7', 2, 'Ab2 | G3 C4 Eb4'), hit('A♭6', 2, 'Ab2 | F3 Ab3 C4')
    ], { key: 'Ab', meter: '4/4' }),
    steps: ['Sing E♭ and play the first four bass notes. Name each interval first as a simple interval, then as a chord degree.', 'Play the two chords of bar 5 and keep the top E♭ at the same volume while the bass and interior notes move.', 'Write a second four-chord harmonization of a repeated C. Include one chord where C is an extension, and end by moving C to a different stable melody note.'],
    check: 'Play the six-bar study with an audible soprano line and correctly identify its roles on both chords of bar 5 and the last A♭ chord.',
    reading: { berkman: 'Chapter 19, pedal points', terefenko: 'Workbook chapter 25, Jazz Reharmonization' },
    scoreChecks: [
      question('What does the highest note represent over the first and second chords of bar 5?', ['The eleventh of B♭ minor, then the root of E♭7', 'The ninth of B♭ minor, then the fifth of E♭7', 'The third of B♭ minor, then the ninth of E♭7', 'The root of both chords'], 'E♭ is a fourth or eleventh above B♭. Once E♭ is in the bass, the repeated top E♭ doubles the root.'),
      question('Where does the upper pedal first depart from its repeated pitch?', ['On beat three of bar 6, down to C4', 'On beat one of bar 5, up to F4', 'On beat three of bar 5, down to D♭4', 'On beat one of bar 6, down to A♭3'], 'Both bar 5 attacks and the opening of bar 6 keep E♭4. The final A♭6 replaces it with C4.')
    ]
  },
  {
    id: 'minor-blues-harmonic-map', track: 'harmony', title: 'Map a complete minor-blues chorus', minutes: 21,
    summary: 'Locate the minor tonic, minor subdominant, flat-six dominant and turnaround in an original twelve-bar setting.',
    explanation: [
      'Read the twelve bars as three four-bar phrases. Cm7 occupies bars 1, 3 and 4, with a quick move to Fm7 in bar 2. Bars 5–6 establish F minor for longer before Cm7 returns in bars 7–8. The recurring E♭ over C and A♭ over F keep the third of both the tonic and subdominant minor.',
      'The closing phrase begins with A♭7 in bar 9. Its root descends a semitone to G7♭9, which resolves firmly to Cm7 in bar 11. Bar 12 gives two beats each to Dm7♭5 and G7♭9, setting up the next chorus. This is one minor-blues variant. Learn the numbered form and the distinctive sound of this ending so a different turnaround will be easy to spot.'
    ],
    example: example('Night-shift minor blues', 'Count the three groups of four. Compare the quick visit to iv with the longer stay halfway through.', 82, [
      hit('Cm7', 4, 'C3 | Bb3 Eb4 G4'), hit('Fm7', 4, 'F2 | Ab3 C4 Eb4'),
      hit('Cm7', 4, 'C3 | G3 Bb3 Eb4'), hit('Cm7', 4, 'C3 | Bb3 Eb4 G4'),
      hit('Fm7', 4, 'F2 | Ab3 C4 Eb4'), hit('Fm7', 4, 'F2 | C4 Eb4 Ab4'),
      hit('Cm7', 4, 'C3 | Bb3 Eb4 G4'), hit('Cm7', 4, 'C3 | G3 Bb3 Eb4'),
      hit('A♭7', 4, 'Ab2 | Gb3 C4 Eb4'), hit('G7♭9', 4, 'G2 F3 | B3 Ab4'),
      hit('Cm7', 4, 'C3 Eb3 | Bb3 G4'), hit('Dm7♭5', 2, 'D3 | Ab3 C4 F4'), hit('G7♭9', 2, 'G2 F3 | B3 Ab4')
    ], { key: 'Cm', meter: '4/4' }),
    steps: ['Play roots and count bar numbers aloud. Mark bars 1, 5 and 9 as three new phrase openings.', 'Compare the duration of Fm7 in bar 2 with its duration in the middle phrase. Then play bars 9–11 and sing the descending A♭–G bass.', 'Loop all twelve bars twice. On the second chorus, replace only the last two chords with a single G7♭9 and keep the following Cm7 downbeat in place.'],
    check: 'Perform two consecutive minor-blues choruses without losing bar 9 or the top, then name the two chords heard in the written turnaround.',
    reading: { 'levine-theory': 'Chapter 10, The Blues', terefenko: 'Workbook chapter 9, The Blues', berkman: 'Chapter 8, The Harmony of Minor Tunes' },
    scoreChecks: [
      question('After the two consecutive bars rooted on F, which root opens the next four-bar phrase?', ['A♭ in bar 9', 'C in bar 7', 'G in bar 10', 'D in bar 12'], 'Bars 5–8 make one phrase. C returns within it in bar 7, and A♭ begins the new four-measure phrase in bar 9.'),
      question('What bass and chord quality immediately precede the final G dominant?', ['D with a half-diminished seventh chord', 'F with a minor seventh chord', 'A♭ with a dominant seventh chord', 'C with a minor-major seventh chord'], 'The first half of bar 12 contains D, F, A♭ and C. Its root, minor third, diminished fifth and minor seventh spell Dm7♭5.')
    ]
  },
  {
    id: 'deceptive-and-direct-arrivals', track: 'harmony', title: 'Give one dominant two destinations', minutes: 15,
    summary: 'Compare a deceptive V–vi arrival with V–I while the melody resolves the same way twice.',
    explanation: [
      'Both two-bar phrases start with Em7 and A7 in D major. The top C♯ of A7 rises to D in each ending. In bar 2 the bass goes to B and the new voicing is Bm7. D in the melody is the third of that minor chord. The dominant has taken a deceptive route to vi while its leading tone has resolved as expected.',
      'Bar 4 uses the same soprano resolution over a D bass. D is now the root of Dmaj7. Another voice, G4 from A7, falls to F♯4 at both arrivals. Listen to the outer bass and top note together. Nearly identical upper-voice resolutions can give very different cadential results when the bass changes destination.'
    ],
    example: example('Two answers to A7', 'Hear the repeated cadence setup twice, then compare the bass under the melody’s D.', 70, [
      hit('Em7', 2, 'E3 | D4 G4 B4'), hit('A7', 2, 'A2 | E4 G4 C#5'),
      hit('Bm7', 4, 'B2 A3 | F#4 D5'),
      hit('Em7', 2, 'E3 | D4 G4 B4'), hit('A7', 2, 'A2 | E4 G4 C#5'),
      hit('Dmaj7', 4, 'D3 C#4 | F#4 D5')
    ], { key: 'D', meter: '4/4' }),
    steps: ['Play only the top voice into each arrival. Listen for the same C♯–D before adding any harmony.', 'Add only the bass and speak “six” at the first arrival and “one” at the second. Then restore the interior F♯ resolution.', 'Build both endings in A major. Keep the top leading-tone resolution identical and change only enough other voices to distinguish vi from I.'],
    check: 'Play a direct and a deceptive ending with the same upper resolution, and name the melody’s degree within each arrival chord.',
    reading: { berkman: 'Chapter 2, diatonic seventh-chord substitutes for I, IV and V7', jazzology: 'Chapter 4, Cadences' },
    scoreChecks: [
      question('What is D5 in relation to the downbeat bass of bars 2 and 4?', ['A minor third above B by pitch class, then the root above D', 'The root both times', 'A fifth above G, then a ninth above C', 'A seventh above E, then a third above B'], 'Both arrivals use the same high D. Bm7 contains it as its minor third and Dmaj7 contains it as its root.'),
      question('Besides the identical top resolution, which inner motion is the same at both arrivals?', ['G4 falls to F♯4', 'E4 rises to F4', 'F♯4 rises to G4', 'A3 stays on the same key'], 'The A7 voicing has G4 in both phrases. The corresponding interior note of both arrival chords is F♯4.')
    ]
  },
  {
    id: 'phrygian-flat-two-pedal', track: 'harmony', title: 'Hear the Phrygian second over a pedal', minutes: 17,
    summary: 'Compare a natural ninth and flat ninth over an E suspension, then find the Phrygian half step in a melody.',
    explanation: [
      'In bar 1 both chords have E in the bass and A above it as the suspended fourth. The interior F♯ becomes F natural halfway through. Over E those pitches are the ninth and flat ninth. Play those two notes against low E by themselves. The short distance from E to F is a defining feature of an E Phrygian collection.',
      'The next measure puts an F-major-seventh sonority above an E bass before returning to Em7. The last two bars spell a small modal line with F natural entering from E and later returning to E from above. The lack of a G♯ leading into A lets this E pedal stand as a tonal center of its own. Hear the flat second both vertically in the chord and horizontally in the line.'
    ],
    example: example('An E pedal and its neighbor', 'Compare the two ninths in the first bar, then track the upper neighbor of the E tonic.', 72, [
      hit('E9sus4', 2, 'E2 B2 | D4 F#4 A4'), hit('E7sus4♭9', 2, 'E2 B2 | D4 F4 A4'),
      hit('Fmaj7/E', 2, 'E2 | A3 C4 E4 F4'), hit('Em7', 2, 'E2 | G3 B3 D4 E4'),
      hit('', 1, 'E3 | E4'), hit('', 1, '| F4'), hit('', 1, '| G4'), hit('', 1, '| B4'),
      hit('', 1, 'E3 | A4'), hit('', 1, '| G4'), hit('', 1, '| F4'), hit('', 1, '| E4')
    ], { key: 'Em', meter: '4/4' }),
    steps: ['Play only E and the two printed versions of F. Sing each resolution to E before returning to the grips.', 'Arpeggiate the chord above the E bass at the beginning of bar 2. Identify the upper chord’s root and its interval above the pedal.', 'Improvise two bars on E Phrygian using at least one F–E. Transpose that small phrase to A Phrygian and spell its flat second.'],
    check: 'Demonstrate the natural-nine and flat-nine suspensions from memory and play a short modal phrase that clearly places E at rest.',
    reading: { 'levine-piano': 'Chapter 4, Sus and Phrygian Chords', terefenko: 'Workbook chapter 7, Modes' },
    scoreChecks: [
      question('Which voice alters the color while the other written pitches remain in place in bar 1?', ['The middle treble voice moves from F♯4 to F4', 'The bass rises from E2 to F2', 'The high A falls to G', 'The lower treble D rises to D♯'], 'D, A and the lower E–B fifth repeat. Lowering the F♯ changes the ninth above the bass.'),
      question('Which adjacent upper notes bring the final phrase to the modal tonic?', ['F4 to E4', 'F♯4 to E4', 'D♯4 to E4', 'G4 to E4'], 'The last two quarter notes use F natural and E. Their descending half step places the flat second immediately above the tonic.')
    ]
  },
  {
    id: 'augmented-fifth-connector', track: 'harmony', title: 'Connect two triads through an augmented fifth', minutes: 16,
    summary: 'Raise the fifth of a major chord and follow its semitone continuation into the next chord’s third.',
    explanation: [
      'Bar 1 begins with D–F♯–A. When A rises to A♯, D and F♯ remain and the resulting augmented triad has two stacked major thirds in pitch-class structure. The upper voice continues to B in bar 2, the major third above G. The chromatic insertion divides A–B into two half steps.',
      'The second pair repeats the procedure from G, one fourth above D. D rises to D♯ inside G augmented and then E lands above C in bar 4. D♯ is the sharpened fifth of G and E is the third of its goal. Use this approach when the melody can rise into a major third while the dominant changes underneath.'
    ],
    example: example('Raise the fifth, reach the third', 'Sing the highest note of each chord before identifying the two augmented triads.', 76, [
      hit('D', 2, 'D3 | D4 F#4 A4'), hit('D+', 2, 'D3 | D4 F#4 A#4'),
      hit('G', 4, 'G2 | D4 G4 B4'),
      hit('G', 2, 'G2 | G3 B3 D4'), hit('G+', 2, 'G2 | G3 B3 D#4'),
      hit('C', 4, 'C3 | G3 C4 E4')
    ], { key: 'G', meter: '4/4' }),
    steps: ['Sing the first three top notes on their own. Add only the bass through bars 1–2 and listen to the destination B.', 'Play each intermediate augmented triad in root position and name its two consecutive major thirds. Restore the printed voicing.', 'Choose B♭ as a new destination. Work backwards from its third to find the raised and unaltered fifths of its dominant.'],
    check: 'Build the passing augmented chord before two different major tonics and sing the complete three-note chromatic approach.',
    reading: { 'wt-augmented': 'The augmented triad as a chromatic passing chord', berkman: 'Chapter 5, Passing Chords' },
    scoreChecks: [
      question('What is the function of A♯4 in the second chord of bar 1?', ['The raised fifth of D, leading to B', 'The major seventh of D, leading to C♯', 'The minor third of G, falling to A', 'The ninth of D, staying in place'], 'The D triad’s fifth A has been sharpened. The next top note is B4 over the new G root.'),
      question('Which top-voice path makes the analogous connection in bars 3–4?', ['D4–D♯4–E4', 'D4–E4–F♯4', 'B3–C4–D4', 'G3–G♯3–A3'], 'The two G voicings move their fifth D upward by semitone, then that upper note rises another semitone to E in C major.')
    ]
  },
  {
    id: 'neapolitan-before-the-dominant', track: 'harmony', title: 'Approach a minor dominant through flat II', minutes: 18,
    summary: 'Compare two predominant triads over the same F bass before G7 resolves to C minor.',
    explanation: [
      'The first cadence begins with D diminished in first inversion. Its notes are F in the bass with A♭, D and F above. This is the diminished ii triad of C minor. It moves to G7 and then Cm. Listen for the F at the top to persist over G as the dominant seventh before descending to E♭.',
      'The second cadence changes only D4 in its opening grip to D♭4. A♭, D♭ and F spell a D♭ major triad, the flat-II harmony in C minor, with its third F in the bass. This first-inversion Neapolitan prepares the same G7. Follow D♭ down to B and then up to C. The bass and final chord match the first cadence while the predominant color changes.'
    ],
    example: example('Two predominants over F', 'Read the first chord in each two-bar phrase and compare its one changing pitch.', 68, [
      hit('D°/F', 2, 'F2 | Ab3 D4 F4'), hit('G7', 2, 'G2 | G3 B3 F4'),
      hit('Cm', 4, 'C3 | G3 C4 Eb4'),
      hit('D♭/F', 2, 'F2 | Ab3 Db4 F4'), hit('G7', 2, 'G2 | G3 B3 F4'),
      hit('Cm', 4, 'C3 | G3 C4 Eb4')
    ], { key: 'Cm', meter: '4/4' }),
    steps: ['Alternate the two opening grips over the same F. Sing the changing note and spell each triad in root order.', 'Play only D♭–B–C through the second cadence, then add the bass F–G–C and the top F–F–E♭.', 'Transpose the flat-II cadence to G minor. Build A♭ major over C before choosing the voices of D7 and G minor.'],
    check: 'Demonstrate both predominant choices in C minor and supply a correctly inverted Neapolitan in a second minor key.',
    reading: { 'wt-neapolitan': 'Context and voice leading of the first-inversion flat-II chord', berkman: 'Chapter 8, The Harmony of Minor Tunes' },
    scoreChecks: [
      question('What changes when the first chord of bar 1 is compared with the first chord of bar 3?', ['D4 becomes D♭4 while F and A♭ remain', 'F2 becomes G2 while the treble chord stays', 'A♭3 becomes A3 while D4 remains', 'The entire first chord moves down one semitone'], 'Both openings contain F2, A♭3 and F4. The lowered D turns the D-diminished collection into D♭ major.'),
      question('Which three pitches trace the line beginning on the D♭ in bar 3 through the final chord?', ['D♭4–B3–C4', 'D♭4–D4–E♭4', 'D♭4–C4–B♭3', 'D♭4–E♭4–F4'], 'The middle treble voice moves down to the B of G7, then up a half step to the tonic C.')
    ]
  },
  {
    id: 'lydian-dominant-seventh', track: 'harmony', title: 'Distinguish two sharp-eleven sonorities', minutes: 18,
    summary: 'Keep a raised eleventh in place and identify the seventh that separates Lydian major from Lydian dominant.',
    explanation: [
      'Bar 1 gives D♭ a major third F, major seventh C and sharp eleventh G. The first chord of bar 2 retains the root, fifth, third and upper G, but changes C to C♭. The lowered seventh makes this second sonority a dominant. G is the raised fourth or sharp eleventh in both. Its presence alone cannot tell you which chord you are hearing.',
      'D♭7♯11 now leads to G♭maj9. The C♭ of the dominant can resolve down by semitone to B♭, the major third of G♭. Bar 3 spells the upper part of the D♭ Lydian dominant collection as A♭–B♭–C♭–D♭. Read the lowered seventh with its written letter before replaying the final cadence. This mode can be derived from A♭ melodic minor beginning on its fourth degree.'
    ],
    example: example('One sharp eleven, two sevenths', 'Compare the lower note of the right-hand grip at the first barline and listen to its resolution.', 66, [
      hit('D♭maj7♯11', 4, 'Db3 Ab3 | C4 F4 G4'),
      hit('D♭7♯11', 2, 'Db3 Ab3 | Cb4 F4 G4'), hit('G♭maj9', 2, 'Gb2 Db3 | Bb3 F4 Ab4'),
      hit('', 1, 'Db3 | Ab4'), hit('', 1, '| Bb4'), hit('', 1, '| Cb5'), hit('', 1, '| Db5'),
      hit('D♭7♯11', 2, 'Db3 Ab3 | Cb4 F4 G4'), hit('G♭maj9', 2, 'Gb2 Db3 | Bb3 F4 Ab4')
    ], { key: 'Db', meter: '4/4' }),
    steps: ['Sound the first two grips without their top G. Find the difference between the two sevenths before adding the sharp eleventh back.', 'Play C♭–B♭ across the first cadence with only the basses under it. Add the common F and the moving G–A♭ top.', 'Build F Lydian dominant from C melodic minor. Write its seventh and sharp eleventh and compare Fmaj7♯11 with F7♯11 at the keyboard.'],
    check: 'Build both sharp-eleven qualities on D♭ and F and distinguish them by their sevenths while the top extension stays the same.',
    reading: { 'levine-theory': 'Chapter 3, melodic minor scale harmony', jazzology: 'Chapter 3, modes of the melodic minor scale', terefenko: 'Workbook chapter 8, Chord–Scale Theory' },
    scoreChecks: [
      question('Which single note changes between the opening grip and the first grip of bar 2?', ['C4 moves down to C♭4', 'G4 moves down to G♭4', 'F4 rises to F♯4', 'D♭3 moves down to C3'], 'Reading both staves shows that the bass fifth, third and sharp eleventh stay in place. Only the seventh is lowered.'),
      question('Which voice-leading pair resolves the dominant seventh to the next chord’s third in bar 4?', ['C♭4 to B♭3', 'F4 to F4', 'G4 to A♭4', 'A♭3 to D♭3'], 'The written C♭ is a minor seventh above D♭. It falls one piano key to B♭, the major third above G♭.')
    ]
  }
];
