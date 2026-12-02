import { hit, example } from './score-study.js';

function reference(id, title, author, detail, url) {
  return { id, type: 'web', title, author, detail, url };
}

export const workshopPerformanceSources = [
  reference('wp-second-line', 'Take It to the Street', 'Stanton Moore · Carl Fischer',
    'Chapter 1 explains the bass-drum pulse, the snare part and the accented fourth beat of the second measure in a New Orleans street groove.',
    'https://hudsonmusic.com/wp-content/uploads/takeittothestreet-sample.pdf'),
  reference('wp-boogie', 'Cuttin’ the Boogie', 'Martin Williams · New World Records',
    'The record label’s original liner notes trace repeating left-hand patterns in its Piano Blues and Boogie Woogie (1926–1941) anthology. Find the recording titles in the track list.',
    'https://nwr-site-liner-notes.s3.amazonaws.com/80259.pdf'),
  reference('wp-shuffle', 'How to Play Shuffles on Bass', 'Yamaha',
    'Compare the examples of shuffle bass, triplet subdivision and slow blues feel.',
    'https://hub.yamaha.com/guitars/bass/how-to-play-shuffles-on-bass/'),
  reference('wp-silver', 'Horace Silver (1928–2014)', 'Blue Note Records',
    'The pianist’s record label traces the place of gospel, blues and R&B in his hard-bop music and names recordings for comparison.',
    'https://www.bluenote.com/horace-silver-1928-2014/'),
  reference('wp-head-hunters', 'Head Hunters', 'Herbie Hancock · Official discography',
    'The album page includes the recordings and Hancock’s recollections of the project. Listen for the independent keyboard and bass parts.',
    'https://www.herbiehancock.com/music/discography/album/head-hunters/'),
  reference('wp-rio-samba', 'Surdo · Annual Samba Residency', 'Philip Galinsky · University of Michigan',
    'In the university’s samba residency demonstration, Galinsky plays the muted and open strokes of a small-group bass pattern on a single surdo.',
    'https://www.youtube.com/watch?v=N-OYucOQAXM'),
  reference('wp-latin-piano', 'Latin Piano Styles', 'Berklee Online',
    'The Cuban music lessons distinguish clave-based styles, guajeo, montuno and piano traditions. The Brazilian lessons cover samba and bossa nova.',
    'https://online.berklee.edu/courses/latin-piano-styles'),
  reference('wp-brushes', 'Brush Lessons 1 · Developing a Legato Sound', 'Peter Erskine · Vic Firth',
    'Erskine demonstrates how to produce continuous sound on the snare with brushes. Listen for the sweep underneath separate taps.',
    'https://www.youtube.com/watch?v=zeMhe0CT-wM'),
  reference('wp-ragtime', 'School of Ragtime', 'Scott Joplin · 1908 teaching score',
    'The three-page scan contains Joplin’s six piano exercises and his performance instructions. Inspect the placement of his syncopated right-hand attacks against the bass.',
    'https://www.ragtimepiano.ca/images/schoolofrag.pdf'),
  reference('wp-front-line', 'Early Jazz', 'Herbie Hancock Institute of Jazz · Jazz in America',
    'The style sheet identifies the trumpet melody, clarinet embellishments, trombone, tuba and other parts of the New Orleans ensemble.',
    'https://jazzinamerica.org/JazzResources/StyleSheets/7'),
  reference('wp-transpose', 'Writing for the Trumpet', 'Paul Morelli',
    'The trumpeter’s Transposition section compares a concert-pitch excerpt with the written B-flat part and its key signature.',
    'https://www.paulmorellimusic.com/writing-for-the-trumpet.html')
];

// A row is one printed measure. An event may carry a new chord symbol inside the bar.
function bar(chord, ...entries) {
  return entries.map(([beats, hands = '|', change], index) => hit(change ?? (index === 0 ? chord : ''), beats, hands));
}

function halfBar(chord, left, first, second) {
  return bar(chord, [2, left + ' | ' + first], [2, '| ' + second]);
}

function piece(title, description, bpm, key, meter, measures, sections) {
  return example(title, description, bpm, measures.flat(), { key, meter, ...(sections && { sections }) });
}

function ask(prompt, choices, explanation) {
  return { prompt, choices, explanation };
}

function typesetterA() {
  return [
    halfBar('Gmaj7','G2 F#3','B4','D5'), halfBar('Em7','E3 D4','G4','B4'),
    halfBar('Am7','A2 G3','C5','A4'), halfBar('D7','D3 C4','F#4','A4'),
    halfBar('Bm7','B2 A3','F#4','D5'), halfBar('Em7','E3 D4','E5','B4'),
    halfBar('Am7','A2 G3','A4','C5'), halfBar('D7','D3 C4','A4','F#4')
  ];
}

function marketHook() {
  return [
    bar('Em7',[.75,'E2 | B4'],[.25,'| G4'],[1,'B2 |'],[.5,'D3 | A4'],[.5],[1,'E3 | G4']),
    bar('Em7',[1,'E2 |'],[.5,'| G4 B4'],[.5],[1,'B2 | D5'],[1,'D3 | B4']),
    bar('A9',[.75,'A2 | E5'],[.25,'| C#5'],[1,'E3 |'],[.5,'G3 | B4'],[.5],[1,'A2 | A4']),
    bar('A9',[1,'A2 |'],[.5,'| G4 C#5'],[.5],[1,'E3 | B4'],[1,'G2 | A4'])
  ];
}

export const workshopPerformance = [
  {
    id: 'second-line-big-four', track: 'rhythm', title: 'Place the big four in a second-line study', minutes: 15,
    summary: 'Build a two-bar New Orleans parade-inspired piano groove around low steps and a strong fourth beat.',
    explanation: [
      'Drummer Stanton Moore describes a traditional New Orleans street groove with low drum strokes on 1 and 3 and an accented fourth beat late in the two-bar cycle. In this piano adaptation, B♭ and F supply the low footsteps. The short D–A♭ answers in bar 1 sit around them like a second player.',
      'Save some weight for beat 4 of bar 2. Both hands strike there and release half a beat later, making the next low B♭ feel like the start of a new cycle. Listen to a brass band as well as the measured piano model. The drummer’s placement, accents and interaction with the dancers are part of the feel.'
    ],
    example: piece('Two blocks from home', 'Feel the fourth beat of the second bar before returning to the first bass note.', 96, 'Bb', '4/4', [
      bar('B♭7', [1,'Bb2 |'], [.5,'| D4 Ab4'], [.5], [.5,'F2 |'], [.5,'| D4 Ab4'], [.5], [.5,'| F4']),
      bar('', [.5,'Bb2 | D4 F4'], [1], [.5,'| Ab4'], [1,'F2 |'], [.5,'Bb2 | D4 Ab4'], [.5])
    ]),
    steps: ['Step on 1 and 3 and clap beat 4 of every second measure.', 'Play the lower notes and sing the upper entrances, including the final half-beat rest.',
      'Add your own upper answer in the first bar. Keep the second bar’s final ensemble attack in exactly the same place.'],
    check: 'Play six two-bar cycles and make the second bar’s beat 4 recognizable without shifting the next downbeat.',
    reading: { 'wp-second-line': 'Chapter 1, A Traditional Approach to Second-line Rhythms' },
    scoreChecks: [
      ask('Which beat adds the extra low B♭ in the second measure?', ['Beat 4','Beat 2','The and of 3','The and of 4'], 'The first two low notes mark 1 and 3. The added B♭ doubles the accented upper chord on 4.'),
      ask('How long is the silence immediately after the final two-hand hit?', ['One eighth note','One quarter note','A dotted quarter','A half note'], 'The hit and its following rest divide the last quarter beat in half.')
    ]
  },
  {
    id: 'boogie-eight-in-the-bar', track: 'rhythm', title: 'Keep eight boogie bass notes rolling', minutes: 16,
    summary: 'Carry a repeating eight-note bass shape from I to IV while the right hand leaves room between its punches.',
    explanation: [
      'Boogie-woogie pianists developed many repeating left-hand figures for blues. This one alternates a low C with G, A, B♭ and A above it. Count quarters while the hand plays eight attacks. The lower C keeps each changing upper pitch connected to the same bass center.',
      'At bar 3 the whole left-hand figure moves to F. C, D and E♭ now occupy the upper positions of the pattern. The right hand has its own rhythm. In the opening bar it plays on 1 and the and of 3, so its second punch falls between two quarter beats while the left hand keeps rolling.'
    ],
    example: piece('Eight on the floor', 'Follow the lower pattern through two C bars and two F bars. Keep the foot on four.', 102, 'C', '4/4', [
      bar('C7', [.5,'C2 | E4 Bb4'], [.5,'G2 |'], [.5,'C2 |'], [.5,'A2 |'], [.5,'C2 |'], [.5,'Bb2 | E4 G4'], [.5,'C2 |'], [.5,'A2 |']),
      bar('', [.5,'C2 |'], [.5,'G2 |'], [.5,'C2 | E4 G4'], [.5,'A2 |'], [.5,'C2 |'], [.5,'Bb2 |'], [.5,'C2 | G4'], [.5,'A2 |']),
      bar('F7', [.5,'F2 | A4 Eb5'], [.5,'C3 |'], [.5,'F2 |'], [.5,'D3 |'], [.5,'F2 |'], [.5,'Eb3 | A4 C5'], [.5,'F2 |'], [.5,'D3 |']),
      bar('', [.5,'F2 |'], [.5,'C3 |'], [.5,'F2 | A4 C5'], [.5,'D3 |'], [.5,'F2 |'], [.5,'Eb3 |'], [.5,'F2 | C5'], [.5,'D3 |'])
    ]),
    steps: ['Play the left hand alone and sing its moving upper notes.', 'Keep the bass going while tapping just the two right-hand punches in bar 1.',
      'Loop all four bars. Change one right-hand chord rhythm in each repeat while keeping all eight bass attacks.'],
    check: 'Play eight consecutive measures with an even bass and move the pattern to F without an extra beat.',
    reading: { 'wp-boogie': 'Liner notes on repeating bass figures and track list', 'omt-blues': 'Basic blues' },
    scoreChecks: [
      ask('Which four pitches alternate with low C in the first bass bar?', ['G–A–B♭–A','F–G–A–G','G–B–C–B','E–G–B♭–G'], 'Read the second, fourth, sixth and eighth bass attacks. The repeated low Cs occupy the other slots.'),
      ask('Which low pitch starts the transfer to IV in bar 3?', ['F2','G2','C3','D3'], 'IV in C is F. The new bass pattern begins with F before reaching for C above it.')
    ]
  },
  {
    id: 'twelve-eight-shuffle', track: 'rhythm', title: 'Lock a shuffle into 12/8', minutes: 14,
    summary: 'Hear four large beats, place a short upper note at the end of each three-eighth group, and keep the shuffle rolling.',
    explanation: [
      'One measure of 12/8 has four dotted-quarter pulses. In this study the low note begins each group and occupies its first two eighths. A short chord comes on the third eighth. Speak “one-trip-let” and put the chord on “let.” At the displayed quarter-note tempo of 108, the larger dotted-quarter pulse is 72 per minute.',
      'The bass in bar 2 changes to A while the subdivision stays put. Listen to the high C♯ and G above that bass. They spell the third and seventh of A7. The written long–short division is a clear starting point for a shuffle. Compare its weight and touch with an actual blues rhythm section.'
    ],
    example: piece('Four slow pulses', 'Every full measure has four bass attacks and four offbeat upper answers.', 108, 'D', '12/8', [
      bar('D7', [1,'D3 |'], [.5,'| F#4 C5'], [1,'A2 |'], [.5,'| F#4 C5'], [1,'D3 |'], [.5,'| A4'], [1,'C3 |'], [.5,'| F#4 C5']),
      bar('A7', [1,'A2 |'], [.5,'| G4 C#5'], [1,'E3 |'], [.5,'| G4 C#5'], [1,'A2 |'], [.5,'| E5'], [1,'G2 |'], [.5,'| G4 C#5'])
    ]),
    steps: ['Tap four large beats and whisper three equal syllables per tap.', 'Play the bass only on the large beats and clap the last syllable of each group.',
      'Bring in the right-hand voicings and move between D7 and A7 without changing the subdivision.'],
    check: 'Play four repetitions with four equally spaced large beats per bar and an upper attack on each group’s third eighth.',
    reading: { 'wp-shuffle': 'Triplet subdivision and the slow blues shuffle', 'omt-swing': 'Swing eighths' },
    scoreChecks: [
      ask('Which numbered eighth of the measure receives the first upper chord?', ['The third eighth','The second eighth','The fourth eighth','The sixth eighth'], 'The initial bass note takes two eighths. The upper chord sounds on the remaining eighth of the first dotted-quarter pulse.'),
      ask('Which two pitches in the first upper chord of bar 2 identify A7?', ['G and C♯','F♯ and C','A and D','C and E'], 'C♯ is A’s major third and G is its minor seventh.')
    ]
  },
  {
    id: 'soul-jazz-plagal-answer', track: 'rhythm', title: 'Answer a soul-jazz riff with IV–I', minutes: 14,
    summary: 'Give a short blues-inflected line a chordal reply and shape the release from IV back to I.',
    explanation: [
      'Horace Silver’s work is one place to hear the dialogue among Black gospel, blues and hard bop. This original piano study puts a single-note call over F in bar 1. A♭ nudges up to A before the phrase lands on C. Leave the fourth beat open so the chordal answer has a place to enter.',
      'Bar 2 answers with B♭ and F triads. Their shared F can remain the top pitch while the inner D and B♭ of IV give way to C and A of I. Play that answer several ways at the same tempo, listening for the difference a shorter first chord or a softer final chord makes to its inflection.'
    ],
    example: piece('Sunday reply', 'Listen for the change from a single-line call to a chordal answer in bars 1–2.', 90, 'F', '4/4', [
      bar('F', [1,'F2 | F4'], [.5,'| Ab4'], [.5,'| A4'], [1,'| C5'], [1]),
      bar('B♭', [1.5,'Bb2 | Bb3 D4 F4'], [.5], [2,'F2 | A3 C4 F4','F']),
      bar('F', [1,'F2 | C5'], [.5,'| Bb4'], [.5,'| Ab4'], [1,'| A4'], [1]),
      bar('B♭', [1,'Bb2 | Bb3 D4 F4'], [1], [2,'F2 | A3 C4 F4','F'])
    ]),
    steps: ['Sing the A♭–A inflection and play it over a quiet F bass.', 'Practice the two triads with F on top and sing the inner D–C motion.',
      'Play both calls. Shorten the first answer chord on the second pass and compare how much space you give its resolution.'],
    check: 'Keep a steady four, leave the written breath after each call, and deliver both IV–I answers with F audible on top.',
    reading: { 'wp-silver': 'Gospel, blues and R&B in Silver’s hard bop', 'omt-blues': 'Basic blues' },
    scoreChecks: [
      ask('Which upper note stays fixed across both chords of bar 2?', ['F4','B♭3','D4','A3'], 'The top F belongs both to the B♭ triad and to the following F triad.'),
      ask('How does the third of the first call change before C5?', ['A♭ rises to A','A falls to A♭','A♭ rises to B♭','G rises to A♭ and stays there'], 'The right hand colors the F harmony with its lowered third before reaching the major third.')
    ]
  },
  {
    id: 'funk-sixteenth-pockets', track: 'rhythm', title: 'Interlock a jazz-funk sixteenth groove', minutes: 16,
    summary: 'Place short upper-shell attacks on named sixteenth subdivisions without letting them pull the bass forward.',
    explanation: [
      'Count “1 e and a” at an even speed. In bar 1 the bass D lands on 1 and the right-hand F–C chord arrives three sixteenths later, on the “a.” The next low note enters on 2. The short upper attack fits into the space just before that bass entry.',
      'The second bar changes the upper pattern while preserving D on 1 and A on 2. The right hand now waits until the “e” of 2 for its first answer. Listen to the layers in Herbie Hancock’s Head Hunters for a recorded perspective on funk-based jazz grooves. These two measures are an acoustic-piano exercise with their own riff.'
    ],
    example: piece('Short wire', 'Say the subdivisions aloud and follow the first right-hand entrance in each bar.', 88, 'Dm', '4/4', [
      bar('Dm7', [.75,'D2 |'], [.25,'| F4 C5'], [.5,'A2 |'], [.25], [.25,'| F4 C5'], [1,'C3 |'], [.25], [.25,'| A4'], [.5,'D3 |']),
      bar('', [1,'D2 |'], [.25,'A2 |'], [.25,'| F4 C5'], [.5], [.5,'C3 |'], [.5,'| F4 A4'], [.75,'D3 |'], [.25,'| C5'])
    ]),
    steps: ['Speak the sixteenths and tap only the first right-hand entrance in each bar.', 'Play all bass attacks while ghosting the right-hand rhythm on the fallboard.',
      'Add pitched upper notes. Keep the second and fourth beats of the bar easy to tap through the syncopations.'],
    check: 'Play eight bars at the indicated tempo with the first upper attack on the “a” of 1 in odd bars and the “e” of 2 in even bars.',
    reading: { 'wp-head-hunters': '1973 album, “Chameleon,” rhythm-section layers', jazzology: 'Chapter 9, Jazz Piano Comping' },
    scoreChecks: [
      ask('Which subdivision carries the first upper shell in bar 1?', ['The “a” of 1','The “e” of 1','The “and” of 1','Beat 2'], 'Three sixteenths elapse after the low D before the upper shell sounds.'),
      ask('How long after the low A on beat 2 does the first upper chord of bar 2 arrive?', ['One sixteenth','One eighth','Three sixteenths','One quarter'], 'A occupies the first sixteenth of beat 2. F and C enter on the next subdivision.')
    ]
  },
  {
    id: 'samba-surdo-to-keys', track: 'rhythm', title: 'Shape a samba bass pulse on piano', minutes: 15,
    summary: 'Translate the contrast between muted and open surdo strokes into short and long bass notes beneath a syncopated right hand.',
    explanation: [
      'Philip Galinsky demonstrates muted and open tones on one surdo for the University of Michigan’s samba residency. This small-group pattern is the starting point for the two-beat piano bar. A short fifth on beat 1 suggests the muted stroke, and a longer, deeper root on beat 2 suggests the open stroke. Repeat the length contrast before adding upper notes.',
      'Bar 2 shifts from Am7 to D7. A2 is the short fifth, then D2 gives beat 2 its depth. The upper C–F♯ shell enters separately on the and of 1. The printed even subdivisions are a rehearsal map. Comparing the shaped pulse and phrasing of the musicians in the residency recording will tell you more about Rio samba feel.'
    ],
    example: piece('Open on two', 'Keep the first bass stroke short and allow the second to ring for a quarter in each two-beat bar.', 94, 'G', '2/4', [
      bar('Am7', [.25,'E3 |'], [.25], [.5,'| G4 C5'], [1,'A2 |']),
      bar('D7', [.25,'A2 |'], [.25], [.5,'| C4 F#4'], [1,'D2 |']),
      bar('Gmaj7', [.25,'D3 | B3 F#4'], [.5], [.25,'| B3 F#4'], [1,'G2 |']),
      bar('G6', [.25,'D3 |'], [.25,'| B3 E4'], [.5], [1,'G2 | B3 E4'])
    ]),
    steps: ['Play only the lower staff. Hear a clear difference between the brief beat 1 and open beat 2.',
      'Tap the upper notes in bars 1–2 while singing the two bass notes in each bar.',
      'Play the four bars with a light touch and listen to the residency’s surdo demonstration before repeating.'],
    check: 'Sustain four cycles of 2/4 with the bass arriving on both beats and each second stroke audibly longer than the first.',
    reading: { 'wp-rio-samba': 'Surdo demonstration, muted and open strokes', 'wp-latin-piano': 'Lesson 6, Samba and Bossa Nova' },
    scoreChecks: [
      ask('What are the two low pitches in the D7 measure, in order?', ['A2 then D2','D2 then A2','C3 then D3','A2 then G2'], 'The short fifth A belongs to beat 1, then the low root D carries beat 2.'),
      ask('In the first bar, how long is the second bass note compared with the first?', ['Four times as long','Twice as long','The same length','Half as long'], 'The first E lasts a sixteenth and the second A lasts a quarter, or four sixteenths.')
    ]
  },
  {
    id: 'guajeo-chord-handoff', track: 'rhythm', title: 'Play a Cuban-style piano guajeo', minutes: 18,
    summary: 'Build a repeating broken-chord figure around a two–three son clave and place the new upper harmony before the bass.',
    explanation: [
      'A guajeo is a repeating melodic-rhythmic figure heard in Cuban ensemble music. Clap a two–three son clave while you count. The two-side has beats 2 and 3, and the three-side has 1, the and of 2, and 4. In the first Gm7 bar, the pianist alternates a D with the F–B♭ dyad. Both single Ds fall with the two-side strokes.',
      'On the and of 4 the right hand replaces F with E. That E–B♭ dyad announces C7 while the bass waits for the next downbeat. The C7 bar then uses a different distribution of single notes and dyads. Learn the two bars as a unit so the harmonic anticipation and the orientation to clave survive each repeat.'
    ],
    example: piece('Across the hinge', 'Hum the two-side in the Gm7 bar. The E in the final upper dyad points ahead to the C7 downbeat.', 96, 'F', '4/4', [
      bar('Gm7', [1,'G2 |'], [.5,'| D4'], [.5,'| F4 Bb4'], [.5,'| D4'], [.5,'| F4 Bb4'], [.5,'D3 |'], [.5,'| E4 Bb4']),
      bar('C7', [.5,'C3 |'], [.5,'| G4'], [1,'| E4 Bb4'], [.5,'G2 |'], [.5,'| G4'], [.5,'| E4 Bb4'], [.5,'| F4 Bb4'])
    ]),
    steps: ['Clap two–three son clave for four cycles and sing the two chord roots, one per bar.',
      'Play the right hand alone. Loop just the last dyad of the first bar and the first C bass that follows.',
      'Add both hands, then sing the clave again. Try one new upper register while preserving the attacks at both barlines.'],
    check: 'Keep four two-bar cycles oriented to clave and make both upper guide-tone changes enter before the corresponding bass roots.',
    reading: { 'levine-piano': 'Chapter 20, Salsa and Latin Jazz', 'wp-latin-piano': 'Guajeo and Montuno' },
    scoreChecks: [
      ask('Which note replaces F in the right-hand dyad just before the first C bass?', ['E','E♭','G','B natural'], 'F–B♭ becomes E–B♭. E is the major third that introduces the coming C7.'),
      ask('On which beats are the two single right-hand Ds in bar 1?', ['2 and 3','1 and 3','2 and 4','The and of 2 and the and of 3'], 'The single pitches line up with the two-side strokes. The F–B♭ dyads answer on the following offbeats.')
    ]
  },
  {
    id: 'brush-ballad-comping', track: 'rhythm', title: 'Leave space around a brush ballad', minutes: 14,
    summary: 'Place soft piano attacks around an imagined brush sweep and carry the pulse through the written rests.',
    explanation: [
      'A drummer can sustain a soft sound by sweeping a brush across the snare. A piano chord decays after the attack. In the first bar, let the low D establish 1, touch the upper shell on 2, and release it after an eighth. The long gap that follows gives a drummer’s continuous texture room to breathe.',
      'The upper G13 color in bar 2 waits until the and of 2 and leaves beats 3 and 4 entirely open. Hear the four quarters internally while the piano rests. On the tonic, the upper part becomes longer. The change in note length helps the cadence settle without increasing the number of attacks.'
    ],
    example: piece('Under the brush sweep', 'The piano part plays by itself. Count through its silence and imagine a soft brush circle continuing underneath.', 60, 'C', '4/4', [
      bar('Dm9', [1,'D3 |'], [.5,'| F3 C4 E4'], [1.5], [1,'| A3 C4']),
      bar('G13', [1.5,'G2 |'], [.5,'| F3 B3 E4'], [2]),
      bar('Cmaj9', [2,'C3 | E4 B4 D5'], [1], [1,'| G4 B4']),
      bar('C6', [3,'C3 G3 | E4 A4'], [1])
    ]),
    steps: ['Play the upper staff while speaking all four counts, including the empty half of bar 2.',
      'Watch the brush lesson and trace one continuous circle with a finger while singing your sparse piano attacks.',
      'Record the cadence twice with the same placement. In the second version, lighten the dominant shell while keeping the tonic long.'],
    check: 'Leave two full beats of silence after the G13 shell and place the ensuing tonic accurately without an extra count.',
    reading: { 'wp-brushes': 'Developing a Legato Sound', 'levine-piano': 'Chapter 21, Comping' },
    scoreChecks: [
      ask('When does the only right-hand attack in the G13 measure occur?', ['The and of 2','Beat 2','Beat 3','The and of 4'], 'The bass event occupies one and a half quarters. The shell enters for the last eighth of beat 2.'),
      ask('Which duration describes the final C6 chord before its written rest?', ['Three quarter beats','One quarter beat','Two eighth notes','Four quarter beats'], 'The final sonority occupies a dotted half note, then the fourth beat is silent.')
    ]
  },
  {
    id: 'ensemble-kicks-and-cutoffs', track: 'rhythm', title: 'Read ensemble kicks and cutoffs', minutes: 13,
    summary: 'Coordinate a short hit, a pickup and a held ensemble chord by counting both the attacks and their releases.',
    explanation: [
      'A band can rehearse a figure by clapping the attacks, then marking the releases separately. In bar 1 of this figure, two beats and an eighth rest put the first hit on the and of 3. It lasts only an eighth. The downbeat of bar 2 brings a second hit, of the same length.',
      'The last two bars change the instruction. Bar 3 holds Dm7 for two beats and leaves beats 3 and 4 silent. At bar 4 everyone enters on the and of 1 and releases on beat 4. A short syncopated attack and a coordinated late release each need a distinct physical cue.'
    ],
    example: piece('The section figure', 'Read the silences as carefully as the chords. Both staves share each sounding attack.', 92, 'F', '4/4', [
      bar('', [2.5], [.5,'F2 | A3 Eb4','F7'], [1]),
      bar('B♭7', [.5,'Bb2 | Ab3 D4'], [1.5], [.5,'Bb2 | Ab3 D4'], [.5], [1,'C3 | Bb3 E4','C7']),
      bar('Dm7', [2,'D3 | F3 C4'], [2]),
      bar('', [.5], [2.5,'F2 | A3 D4 G4','F6/9'], [1])
    ]),
    steps: ['Clap each attack while tapping quarters with a foot.', 'Add a separate closing-hand motion at each release, especially on beat 4 of the last bar.',
      'Play the score with both hands. Have a partner follow your last entrance and cutoff without hearing the playback.'],
    check: 'Reproduce all attacks and cutoffs in one pass, including the last beat of complete silence.',
    reading: { 'jazz-america': 'Performance Practices, written arrangements and section backgrounds', jazzology: 'Chapter 9, Jazz Piano Comping' },
    scoreChecks: [
      ask('Which count carries the first sounding chord in the excerpt?', ['The and of 3','Beat 3','The and of 2','Beat 4'], 'The opening silence occupies two and a half beats, leaving the upbeat of 3 for the short F7.'),
      ask('Where should both hands release the final F6/9?', ['At beat 4','At beat 3','On the and of 4','At the next downbeat'], 'Its entrance is half a beat after 1 and its length is two and a half beats, ending at the start of 4.')
    ]
  },
  {
    id: 'half-time-backbeat-switch', track: 'rhythm', title: 'Change the backbeat to half-time', minutes: 12,
    summary: 'Keep one quarter-note speed while changing the number of high backbeat accents per measure.',
    explanation: [
      'The first two measures give a low E and B on 1 and 3 and a higher G–D shell on 2 and 4. Play the shell like a short snare accent. Count four even quarters throughout the passage so you can hear a shift in accent placement without a change in tempo.',
      'In bars 3 and 4 the high chord moves to beat 3 and coincides with the low B. That single backbeat in each bar gives this arrangement its half-time feel. The harmonic span and bar length remain identical. Keep tapping quarters when beats 2 and 4 become empty.'
    ],
    example: piece('Same clock, wider backbeat', 'Compare the two high accents per measure in the first half with the one accent in the second half.', 104, 'Em', '4/4', [
      bar('Em7', [1,'E2 |'], [1,'| G4 D5'], [1,'B2 |'], [1,'| G4 D5']),
      bar('', [1,'E2 |'], [1,'| G4 D5'], [1,'B2 |'], [1,'| G4 D5']),
      bar('', [1,'E2 |'], [1], [1,'B2 | G4 D5'], [1]),
      bar('', [1,'E2 |'], [1], [1,'B2 | G4 D5'], [1])
    ]),
    steps: ['Tap the low notes and speak 1–2–3–4 without changing speed.', 'Clap 2 and 4 for two bars, then clap only 3 for two bars.',
      'Play the exchange on piano. Improvise a short extra bass pickup at the very end while keeping the last high accent on 3.'],
    check: 'Switch between the two feels twice over a fixed click and keep all four measures equal in duration.',
    reading: { 'omt-swing': 'Backbeat', 'wp-head-hunters': 'Album listening, layered rhythm-section parts' },
    scoreChecks: [
      ask('Where do the upper and lower parts first strike together?', ['Bar 3, beat 3','Bar 1, beat 2','Bar 2, beat 4','Bar 3, beat 1'], 'The first two bars alternate hands. The new upper backbeat falls on the low B in bar 3.'),
      ask('How many upper attacks are there in bars 3 and 4 combined?', ['Two','Four','Six','Eight'], 'Each of the two half-time bars contributes one high G–D attack.')
    ]
  },
  {
    id: 'ragtime-two-step-offbeats', track: 'rhythm', title: 'Cut a ragtime melody across two beats', minutes: 15,
    summary: 'Set a right-hand offbeat against a steady bass-and-chord pattern in a measured 2/4 piano study.',
    explanation: [
      'Scott Joplin’s published ragtime exercises reward close attention to written placement. Here the left hand marks both numbered beats, a bass note on 1 and a middle chord on 2. The right hand begins after the bass on the and of 1. Its next entrance falls after the middle chord on the and of 2.',
      'The third measure changes that relationship. Both hands strike together on 1, then the upper F descends to D on the and of 1. The lower chord still lands on 2. Compare the different accents at one speed, and keep the left-hand bass light enough that the little offbeat answers remain distinct.'
    ],
    example: piece('A two-step turn', 'Read four 2/4 bars over a bass and chord. The right hand shares the downbeat in the third bar.', 86, 'Bb', '2/4', [
      bar('B♭', [.5,'Bb2 |'], [.5,'| D5'], [.5,'D3 F3 Bb3 |'], [.5,'| F5']),
      bar('F7', [.5,'F2 |'], [.5,'| C5'], [.5,'A3 Eb4 |'], [.5,'| A4']),
      bar('B♭', [.5,'Bb2 | F5'], [.5,'| D5'], [.5,'D3 F3 Bb3 |'], [.5,'| Bb4']),
      bar('F7', [.5,'F2 |'], [.5,'| Eb5'], [.5,'A3 Eb4 | C5'], [.5,'| A4'])
    ]),
    steps: ['Play the left-hand bass and chord alone, counting two beats per measure.',
      'Tap only the upper attacks in bars 1 and 3 and compare the downbeat of each.',
      'Play the four bars and try one different upper pitch on each offbeat while leaving the underlying two-step unchanged.'],
    check: 'Keep all eight bass-and-chord counts steady and articulate the written right-hand downbeat in bar 3.',
    reading: { 'wp-ragtime': 'Exercises 1–2, rhythmic placement and a steady left hand', 'wp-front-line': 'Sources of tunes, including ragtime' },
    scoreChecks: [
      ask('What sounds on the and of 1 in bar 1?', ['D5 alone','B♭2 and D5','The left-hand triad','F5 alone'], 'The bass B♭ starts the bar. The first upper note follows it by an eighth.'),
      ask('Which two notes open bar 3 together?', ['B♭2 and F5','F2 and C5','B♭2 and D5','D3 and F3'], 'The lower B♭ marks beat 1 while the high F starts the variation on the same beat.')
    ]
  },
  {
    id: 'six-eight-cross-rhythm', track: 'rhythm', title: 'Hear three upper pulses against two in 6/8', minutes: 14,
    summary: 'Keep the bass in two dotted-quarter groups while dividing the same six eighths into three even upper attacks.',
    explanation: [
      'Number the six eighths in bar 1. The bass attacks on 1 and 4, the beginnings of two groups of three. The upper notes arrive on 1, 3 and 5, the beginnings of three groups of two. Both parts meet at the first eighth, and their interior attacks separate.',
      'Bar 2 uses the same crossing with a different melodic contour. Mark the fourth eighth with the low C and let the last upper A enter one eighth later. This keyboard exercise isolates a three-against-two relationship that can occur in many musical settings. Matching a particular ensemble requires listening to its accent and phrase shape as well.'
    ],
    example: piece('Six positions', 'Tap six even eighths per measure. Follow the two bass entries and three upper entries independently.', 108, 'F', '6/8', [
      bar('Dm7', [1,'D3 | F4'], [.5,'| A4'], [.5,'A2 |'], [1,'| C5']),
      bar('F', [1,'F2 | C5'], [.5,'| F4'], [.5,'C3 |'], [1,'| A4']),
      bar('Gm7', [1,'G2 | Bb4'], [.5,'| D5'], [.5,'D3 |'], [1,'| F5']),
      bar('C7', [1,'C3 | E5'], [.5,'| Bb4'], [.5,'G2 |'], [1,'| G4'])
    ]),
    steps: ['Count six numbers and mark the two bass entries with your foot.', 'Clap the three upper attacks until both limbs meet only on the barline.',
      'Play the progression, then change the upper pitches while maintaining the same three attack points in every measure.'],
    check: 'Play four complete loops with three equal upper attack intervals per measure and two equally spaced bass arrivals.',
    reading: { terefenko: 'Chapter 2, Jazz Rhythm, rhythmic practice and ear training', jazzology: 'Chapter 9, Jazz Piano Comping' },
    scoreChecks: [
      ask('Which eighth-note positions begin the three upper attacks of each bar?', ['1, 3 and 5','1, 4 and 6','1, 2 and 4','2, 4 and 6'], 'Each upper attack is two eighths after the previous one. The pattern begins with the downbeat.'),
      ask('When does A4 in the second bar enter relative to the low C3?', ['One eighth later','At the same instant','One eighth earlier','One dotted quarter later'], 'The bass C occupies the fourth eighth. A4 enters on the fifth.')
    ]
  },
  {
    id: 'minor-blues-low-water', track: 'repertoire', title: 'Play “Low Water,” a complete minor blues', minutes: 21,
    summary: 'Memorize a twelve-bar C minor blues by following the move to iv, the descending bass in the last phrase, and the turnaround.',
    explanation: [
      'The opening four measures stay on Cm7. Its melody answers G–E♭ with C–G, leaving each pair enough time to sing. At bar 5, the move to Fm7 gives A♭ a new job as the third of iv. Play just the roots and the first right-hand pitch of each measure until that move feels like a phrase boundary.',
      'This version takes a particular minor-blues route through the last four bars. A♭7 in bar 9 drops a semitone to G7♭9 in bar 10, followed by Cm6 in bar 11. Its A natural in the lower voicing distinguishes that tonic color from Cm7. The last G7♭9 invites another chorus. To end a performance, agree in advance to stay on the tonic instead.'
    ],
    example: piece('Low Water', 'A complete twelve-bar minor blues. Follow the three four-bar phrases and the A♭–G–C bass motion in bars 9–11.', 80, 'Cm', '4/4', [
      halfBar('Cm7','C3 Bb3','G4','Eb4'), halfBar('Cm7','C3 Bb3','C4','G4'),
      halfBar('Cm7','C3 Bb3','Bb4','G4'), halfBar('Cm7','C3 Bb3','Eb4','C4'),
      halfBar('Fm7','F2 Eb3','Ab4','F4'), halfBar('Fm7','F2 Eb3','C5','Ab4'),
      halfBar('Cm7','C3 Bb3','G4','Eb4'), halfBar('Cm7','C3 Bb3','C4','D4'),
      halfBar('A♭7','Ab2 Gb3','C5','Eb5'), halfBar('G7♭9','G2 F3','Ab4','B4'),
      halfBar('Cm6','C3 A3','Eb5','G4'), halfBar('G7♭9','G2 F3','B4','Ab4')
    ], [
      { name: 'Opening tonic phrase', firstBar: 1, lastBar: 4 },
      { name: 'Subdominant answer', firstBar: 5, lastBar: 8 },
      { name: 'Turnaround', firstBar: 9, lastBar: 12 }
    ]),
    steps: ['Play the bass roots and call bars 1, 5 and 9 aloud.', 'Loop bars 9–11 and sing A♭ down to G before the low C arrives.',
      'Perform a head chorus and a solo chorus. End the second on Cm6, then compare that ending with the printed last dominant.'],
    check: 'Perform two twelve-bar choruses, arrive on Fm7 at bar 5 and play the last phrase with the agreed repeat or ending.',
    reading: { 'levine-theory': 'Chapter 10, The Blues', 'omt-blues': 'Blues harmony and twelve-bar phrase structure' },
    scoreChecks: [
      ask('What are the bass roots in bars 9, 10 and 11 of “Low Water”?', ['A♭–G–C','F–G–C','A♭–B♭–C','C–G–F'], 'The final phrase uses ♭VI7, V7♭9 and the minor tonic in that order.'),
      ask('Which written lower note adds the sixth to the tonic in bar 11?', ['A natural','A♭','B♭','D'], 'A natural is the major sixth of C. It appears beside the root as the melody supplies E♭.')
    ]
  },
  {
    id: 'abac-the-typesetter', track: 'repertoire', title: 'Navigate “The Typesetter” in ABAC form', minutes: 25,
    summary: 'Play a complete thirty-two-bar original and distinguish its first contrasting section from the different final eight bars.',
    explanation: [
      'Four eight-bar sections make up this tune. The opening A reaches D7 in bar 8. B first turns toward Cmaj7, then colors that root with a C minor sixth in bar 10. Listen for the high E moving to E♭ while the C bass stays in place. The return of the exact opening B–D melody on Gmaj7 marks bar 17.',
      'After the second A, the final section takes its own route. Bar 25 opens on Em7 with B–G in the upper voice. A7 in bar 26 brings C♯ into the tune, and the last two bars give Am7–D7 followed by G6. Sketch four boxes and write the opening chord of each one. The two different responses after A are the heart of the form.'
    ],
    example: piece('The Typesetter', 'The full 32-bar chart has eight bars per section. Section starts fall at bars 1, 9, 17 and 25.', 104, 'G', '4/4', [
      ...typesetterA(),
      halfBar('Cmaj7','C3 B3','E5','G5'), halfBar('Cm6','C3 A3','Eb5','G5'),
      halfBar('Gmaj7','G2 F#3','D5','B4'), halfBar('E7','E3 D4','G#4','B4'),
      halfBar('Am7','A2 G3','C5','E5'), halfBar('D7','D3 C4','C5','A4'),
      halfBar('Bm7','B2 A3','D5','F#4'), halfBar('D7','D3 C4','A4','F#4'),
      ...typesetterA(),
      halfBar('Em7','E3 D4','B4','G4'), halfBar('A7','A2 G3','C#5','E5'),
      halfBar('Am7','A2 G3','C5','A4'), halfBar('D7','D3 C4','F#4','C5'),
      halfBar('Gmaj7','G2 F#3','B4','D5'), halfBar('Cmaj7','C3 B3','E5','D5'),
      bar('Am7',[2,'A2 G3 | C5'],[2,'D3 C4 | A4','D7']), halfBar('G6','G2 E3','B4','G4')
    ], [
      { name: 'A · Opening', firstBar: 1, lastBar: 8 },
      { name: 'B · First contrast', firstBar: 9, lastBar: 16 },
      { name: 'A · Return', firstBar: 17, lastBar: 24 },
      { name: 'C · Closing section', firstBar: 25, lastBar: 32 }
    ]),
    steps: ['Play just the first two bars of each section in order and sing its identifying top line.',
      'Practise bars 7–10 and 23–26 separately. Hear the same A ending turn toward Cmaj7 in one case and Em7 in the other.',
      'Play the full chart from four handwritten section cues. On a second pass improvise the middle of each section but preserve its opening.'],
    check: 'Perform the thirty-two bars without adding a fifth section, return to A at bar 17, and enter C on Em7 at bar 25.',
    reading: { terefenko: 'Chapter 23, The ABAC Song Form', 'jazz-elements': 'Form and chorus' },
    scoreChecks: [
      ask('Which chord and melody pair open the C section at bar 25?', ['Em7 with B–G','Cmaj7 with E–G','Gmaj7 with B–D','A7 with C♯–E'], 'The second A takes bars 17–24. Its successor starts on Em7 and descends from B to G.'),
      ask('Which measure repeats the opening Gmaj7 and B4–D5 exactly after the first contrasting eight bars?', ['Bar 17','Bar 9','Bar 25','Bar 32'], 'The first A and B use sixteen measures. The next downbeat restores the original A for another eight bars.')
    ]
  },
  {
    id: 'bridge-at-the-bandstand', track: 'repertoire', title: 'Cue a rhythm-changes bridge in context', minutes: 18,
    summary: 'Play into and out of the eight-bar dominant chain, using the major third of each bridge chord as an audible landmark.',
    explanation: [
      'This twelve-bar rehearsal cut starts two bars before the bridge of a B♭ rhythm-changes arrangement. It gives you Cm7–F7 before the bridge enters on D7 at local bar 3. The melody F♯ on that downbeat states the major third of D7. Learn the two-bar lead-in so the new dominant feels like a scheduled section entrance.',
      'D7, G7, C7 and F7 each have two measures. Their major thirds are F♯, B, E and A, all written at the first entrance of their pairs. After F7, B♭maj7 in local bar 11 marks the A-section return. The twelve measures shown here are a cut across two section joins, so their local bar numbers differ from those of a complete thirty-two-bar chorus.'
    ],
    example: piece('Two bars each', 'The eight bridge bars occupy local bars 3–10. Two preceding and two following A-section bars frame the excerpt.', 108, 'Bb', '4/4', [
      halfBar('Cm7','C3 Bb3','Eb4','G4'), halfBar('F7','F2 Eb3','A4','C5'),
      halfBar('D7','D3 C4','F#4','A4'), halfBar('D7','D3 C4','C5','A4'),
      halfBar('G7','G2 F3','B4','D5'), halfBar('G7','G2 F3','F5','D5'),
      halfBar('C7','C3 Bb3','E4','G4'), halfBar('C7','C3 Bb3','Bb4','G4'),
      halfBar('F7','F2 Eb3','A4','C5'), halfBar('F7','F2 Eb3','Eb5','C5'),
      halfBar('B♭maj7','Bb2 A3','D5','F4'), halfBar('Gm7','G2 F3','Bb4','G4')
    ]),
    steps: ['Play the four bridge roots with two whole bars each and sing the major third at every new root.',
      'Loop local bars 1–4 and then 9–12. Give a visible cue before each change of section.',
      'Play the excerpt against a steady pulse. On the second pass improvise inside each pair of dominant bars and keep the four thirds at their entrances.'],
    check: 'Enter and leave the bridge from memory with all four dominant spans intact and a clear return to B♭ in local bar 11.',
    reading: { 'levine-theory': 'Chapter 11, Rhythm Changes', jazzology: 'Chapter 10, Rhythm Changes' },
    scoreChecks: [
      ask('In local bar 7, which chord and major third begin the third pair of bridge measures?', ['C7 and E','G7 and B','F7 and A','D7 and F♯'], 'The bridge begins in local bar 3. After two bars each of D7 and G7, C7 begins on E.'),
      ask('What bass root signals the A-section return in local bar 11?', ['B♭','D','F','G'], 'The final two F7 measures point home to B♭maj7. The following Gm7 belongs to the returning A material.')
    ]
  },
  {
    id: 'walking-ballad-breaths', track: 'repertoire', title: 'Walk through the breaths in a ballad', minutes: 16,
    summary: 'Use quiet bass quarters beneath a sparse melody and connect each new root without filling the top register.',
    explanation: [
      'At a slow tempo each walking quarter has time to speak. In bar 1 of this ballad study the bass climbs D–F–A, then moves to A♭ just before G7. The upper line leaves beats 2 and 4 empty. Keep enough difference in touch that the bass can move through those two spaces without taking over the tune.',
      'Bar 2 uses a different approach, D♭ falling to the C root of bar 3. The Cmaj7 measure keeps the lower line moving for another four beats. Only in bar 4 does the bass stop walking and hold the final C6/9. Matching the last walking quarter to that longer arrival gives this short arrangement a clear close.'
    ],
    example: piece('Space for a low voice', 'The upper line leaves long openings while the lower staff plays twelve quiet quarter notes and a held tonic.', 64, 'C', '4/4', [
      bar('Dm7',[1,'D2 | F4'],[1,'F2 |'],[1,'A2 | A4'],[1,'Ab2 |']),
      bar('G7',[1,'G2 | B4'],[1,'B2 |'],[1,'D3 |'],[1,'Db3 | F4']),
      bar('Cmaj7',[1,'C3 | E4'],[1,'E3 |'],[1,'G3 | B4'],[1,'B2 |']),
      bar('C6/9',[4,'C3 G3 | A3 D4 E4'])
    ]),
    steps: ['Sing the top notes with their exact rests. Add only the first bass of each measure.',
      'Play the lower staff alone and sing A♭–G, D♭–C, then B–C across the three barlines.',
      'Put the parts together and record one pass. Keep the upper line audible while all twelve walking notes remain distinct.'],
    check: 'Keep a soft, continuous twelve-quarter bass phrase and settle on the final whole-note C without shortening the ballad pulse.',
    reading: { santisi: 'Chapter 7, Walking Bass Lines', 'berklee-course': 'Jazz bass lines and solo-piano arranging' },
    scoreChecks: [
      ask('Which two bass notes connect the first and second bars?', ['A♭2 descending to G2','A2 rising to B2','D♭3 descending to C3','B2 rising to C3'], 'A♭ on the last quarter of Dm7 approaches the next low root G from above.'),
      ask('In which measure does the lower part first stop walking in quarters?', ['Bar 4','Bar 1','Bar 2','Bar 3'], 'The first three bars have one low attack per quarter. The final C chord lasts all four beats.')
    ]
  },
  {
    id: 'make-room-for-a-vocal', track: 'repertoire', title: 'Accompany the same vocal in two registers', minutes: 15,
    summary: 'Hear a guide melody in two octaves and choose an accompaniment register that leaves it clear.',
    explanation: [
      'The upper staff represents a singer’s guide melody. In bars 1 and 2 it moves E5–G5 and D5–F5. The left hand provides guide tones E–B for Cmaj7 and F–C for Dm7. Sing the line while playing only that left hand and notice the distance between the voices.',
      'Bars 3 and 4 put the guide melody an octave lower and take both accompaniment shapes down an octave too. This makes the register change easy to hear in playback. With a real singer, choose the spacing, density and dynamic that suit the voice. Try a single guide tone if the lower two-note shape sounds cloudy on your piano.'
    ],
    example: piece('Two registers for one line', 'The pitch classes stay the same in both statements. The entire second statement moves down one octave.', 76, 'C', '4/4', [
      bar('Cmaj7',[2,'E3 B3 | E5'],[2,'E3 B3 | G5']), bar('Dm7',[2,'F3 C4 | D5'],[2,'F3 C4 | F5']),
      bar('Cmaj7',[2,'E2 B2 | E4'],[2,'E2 B2 | G4']), bar('Dm7',[2,'F2 C3 | D4'],[2,'F2 C3 | F4'])
    ]),
    steps: ['Play only the upper guide and sing the phrase in a comfortable octave.', 'Repeat with only the left hand sounding on the keyboard and the guide melody sung.',
      'Compare the printed low shells with a one-note version using E then F. Choose the version that leaves each word clearest in your recording.'],
    check: 'Accompany two versions of the phrase while preserving its rhythm and keeping the sung line clearly audible over the shells.',
    reading: { 'levine-piano': 'Chapter 21, Comping', jazzology: 'Chapter 9, Jazz Piano Comping' },
    scoreChecks: [
      ask('Which left-hand pair supports the lower vocal E4 at the start of bar 3?', ['E2–B2','E3–B3','F2–C3','C3–G3'], 'Both guides have been lowered one octave from the first Cmaj7 voicing.'),
      ask('How does the melody of bar 4 relate to bar 2?', ['D and F return one octave lower with the same durations','Both pitches move down a whole step','The two pitches trade positions','The second note becomes a quarter'], 'D5–F5 becomes D4–F4. Both notes continue to take two beats.')
    ]
  },
  {
    id: 'leave-the-stop-time-break', track: 'repertoire', title: 'Cue a stop-time break and the band’s return', minutes: 17,
    summary: 'Leave a soloist space after three section hits and bring the full rhythm section back on a shared downbeat.',
    explanation: [
      'A stop-time passage can give the ensemble a recurring hit and a soloist the space between the hits. Here both hands strike on beat 1 of bars 1–3. After each short chord, the lower staff stays silent and a single high line takes over. The lower staff represents the band and the upper line supplies a practice solo.',
      'Bar 4 goes a step further and leaves the band silent for the entire measure. The upper line ends on E after moving through B♭ and A. The downbeat of bar 5 restores F in the bass and A in the melody. Feel the last silent beat underneath the solo so everyone can catch that return.'
    ],
    example: piece('Leave the fourth bar', 'Three short tutti attacks, a full bar of solo, and a two-bar return are written in performance order.', 94, 'F', '4/4', [
      bar('F7',[.5,'F2 | A3 Eb4'],[.5],[1,'| A4'],[1,'| C5'],[1,'| F4']),
      bar('B♭7',[.5,'Bb2 | Ab3 D4'],[.5],[.5,'| D5'],[.5,'| C5'],[1,'| Bb4'],[1,'| F4']),
      bar('F7',[.5,'F2 | A3 Eb4'],[.5],[1,'| C5'],[1,'| Eb5'],[1,'| A4']),
      bar('',[1,'| G4'],[1,'| Bb4'],[1,'| A4'],[1,'| E4']),
      bar('F6',[2,'F2 | A4'],[2,'C3 | D4 F4']), bar('F6',[4,'F2 C3 | A3 D4 F4'])
    ]),
    steps: ['Play only the ensemble attacks. Count every beat of the full silent fourth lower-staff measure.',
      'Sing a different four-beat solo for bar 4 and return to the same F bass in bar 5.',
      'Practise with a partner taking the solo. Give an agreed cue into bar 5 and listen back for a single shared downbeat.'],
    check: 'Release each stop-time hit after an eighth, leave the fourth lower-staff measure completely open, and bring the band in together on 5.',
    reading: { 'wp-front-line': 'Breaks and solo passages in early jazz', jazzology: 'Chapter 13, Fundamentals of Traditional Jazz' },
    scoreChecks: [
      ask('Which is the first measure with no lower-staff attack at all?', ['Bar 4','Bar 2','Bar 3','Bar 5'], 'Bars 1–3 each start with a low root. Bar 4 belongs entirely to the solo line.'),
      ask('Which notes form the outer voices at the band’s return in bar 5?', ['F2 and A4','G2 and B♭4','C3 and E4','B♭2 and D5'], 'The return restores a low tonic F with its major third A above it.')
    ]
  },
  {
    id: 'interlude-vamp-exit-cue', track: 'repertoire', title: 'Lead a band out of a vamp', minutes: 15,
    summary: 'Turn a repeating two-bar interlude into a definite four-bar handoff with a melodic exit cue.',
    explanation: [
      'An interlude can sit between two sections while a vamp supplies repeating material inside it. In this arrangement Gm7 and C9 form a two-measure loop. Bar 1 ends with D, then bar 2 finishes with a half-note G. Listen for the same Gm7 bar at bar 3 as the loop begins again.',
      'On the second C9, replace the long ending with two eighths on beat 4, D–E. Those pitches lead up to the new section’s F on beat 1 of bar 5. Decide how many cycles you will take and how the band will recognize the cue. Put the next downbeat where it would fall even if nobody played the pickup.'
    ],
    example: piece('Twice, then out', 'The two-bar vamp returns once. Compare the ending of bar 4 with the ending of bar 2.', 90, 'F', '4/4', [
      bar('Gm7',[1,'G2 | Bb4'],[1,'| A4'],[2,'D3 | D5']),
      bar('C9',[1,'C3 Bb3 | E4'],[1,'| D4'],[2,'G2 | G4']),
      bar('Gm7',[1,'G2 | Bb4'],[1,'| A4'],[2,'D3 | D5']),
      bar('C9',[1,'C3 Bb3 | E4'],[1,'| D4'],[1,'G2 | G4'],[.5,'| D5'],[.5,'| E5']),
      halfBar('Fmaj7','F2 E3','F5','C5'), halfBar('F6','F2 D3','A4','F4')
    ]),
    steps: ['Loop the first two bars until the next Gm7 feels predictable.', 'Practise the changed last beat of bar 4 into the Fmaj7 arrival.',
      'Take three vamp cycles in a new performance. Play the cue only on the final cycle and have a partner enter from it.'],
    check: 'Give the exit cue on the agreed repetition and land the new section without adding or dropping a beat.',
    reading: { 'jazz-elements': 'Glossary, vamp and arrangement', 'berklee-course': 'Introductions, endings and solo-piano arranging' },
    scoreChecks: [
      ask('Which two upper pitches mark the exit on beat 4 of bar 4?', ['D5 then E5','E4 then D4','G4 then F4','B♭4 then A4'], 'The last two eighths rise D–E and point into the F at the beginning of bar 5.'),
      ask('Which measure repeats the complete notes and durations of bar 1?', ['Bar 3','Bar 2','Bar 4','Bar 5'], 'The Gm7 half of the vamp returns unchanged before the second C9 receives its exit cue.')
    ]
  },
  {
    id: 'call-the-trumpet-cue', track: 'repertoire', title: 'Call a B♭ trumpet cue from concert pitch', minutes: 15,
    summary: 'Translate a piano melody into written trumpet note names and check the result against concert sound.',
    explanation: [
      'This score is in concert E♭. A B♭ trumpet sounds a major second below its written pitch. To tell that player the written notes for the pianist’s opening G4–B♭4–C5, move the names up a major second to A4–C5–D5. The pianist keeps playing the concert pitches shown here.',
      'The second bar begins with concert A♭4, written B♭4 for this trumpet. In bar 4, the concert E♭ tonic is written F. Distinguish a concert-key call from a written starting pitch when speaking to the band. An announced “concert E♭, written F for trumpet” gives the two players the same sounding destination.'
    ],
    example: piece('A concert-key cue', 'Every pitch displayed and played is at concert pitch. Use the top line to prepare a written cue for B♭ trumpet.', 88, 'Eb', '4/4', [
      bar('E♭maj7',[1,'Eb3 D4 | G4'],[1,'| Bb4'],[2,'| C5']), halfBar('Fm7','F3 Eb4','Ab4','F4'),
      halfBar('B♭7','Bb2 Ab3','F4','D4'), halfBar('E♭6','Eb3 C4','Eb4','G4')
    ]),
    steps: ['Play and sing the concert melody. Name its first three pitches and the first pitch of bar 4.',
      'Write a B♭ trumpet cue above the concert notes for bars 1–2. Check each written pitch by moving down a major second.',
      'Read the trumpet cue on piano in its sounding key. Record the result beside a run of the original concert score.'],
    check: 'Give the correct written starting notes and key to a B♭ trumpet player, and reproduce the original four concert bars from that part.',
    reading: { 'wp-transpose': 'B-flat trumpet, written pitch and concert pitch' },
    scoreChecks: [
      ask('Which written trumpet notes produce the concert opening G4–B♭4–C5?', ['A4–C5–D5','F4–A♭4–B♭4','G4–B♭4–C5','A♭4–C♭5–D♭5'], 'Move every concert note up a major second to write for a B♭ trumpet.'),
      ask('Which written trumpet pitch will sound the concert A♭4 that opens bar 2?', ['B♭4','G♭4','A4','C5'], 'A written B♭4 sounds one whole tone lower, which is A♭4 on the piano.')
    ]
  },
  {
    id: 'first-and-second-endings', track: 'repertoire', title: 'Keep two endings separate on a gig', minutes: 13,
    summary: 'Choose the returning first ending and the closing second ending of a repeated phrase without duplicating a measure.',
    explanation: [
      'Imagine a compact lead sheet with a shared two-bar phrase and two one-bar endings. Here all six performed measures are written in order. Bars 1–2 supply the shared F6 and Gm7 material. Bar 3 is the first ending, a C7 measure that points back to the start. Bars 4–5 reproduce the common phrase.',
      'On the repeat you take a new exit. Bar 6 opens on C7 but brings in F6 on beat 3, where the first ending had stayed on C7. Sing the last two melody notes of each path, G–E for the first and G–F for the second. That small difference tells you when to loop and when to release.'
    ],
    example: piece('Two ways out', 'The repeats are expanded into six sounding bars. Local bars 3 and 6 are the first and second endings.', 86, 'F', '4/4', [
      halfBar('F6','F2 D3','A4','C5'), halfBar('Gm7','G2 F3','Bb4','D5'), halfBar('C7','C3 Bb3','G4','E4'),
      halfBar('F6','F2 D3','A4','C5'), halfBar('Gm7','G2 F3','Bb4','D5'),
      bar('C7',[2,'C3 Bb3 | G4'],[2,'F2 D3 | F4','F6'])
    ]),
    steps: ['Play the two common bars and sing each ending without the keyboard.', 'Draw a compact repeat map and pencil the first and second endings above the right boxes.',
      'Play the expanded form from your map. Rehearse the first-ending return and the second-ending cutoff separately.'],
    check: 'Perform six measures from a repeat map, take each ending once, and close on the tonic in the second half of the last measure.',
    reading: { 'levine-theory': 'Chapter 18, Reading a Lead Sheet', 'jazz-elements': 'Arrangement and form' },
    scoreChecks: [
      ask('Which chord replaces the continuing C7 on beat 3 of the second ending?', ['F6','Gm7','B♭7','Dm7'], 'The first ending keeps C7 for four beats. The second reaches its F tonic after two.'),
      ask('How many complete shared measures sound between the two endings?', ['Two','One','Three','Four'], 'After local bar 3, the F6 and Gm7 material occupies bars 4 and 5 before the new ending.')
    ]
  },
  {
    id: 'front-line-countermelody', track: 'repertoire', title: 'Put a front-line answer above a melody', minutes: 17,
    summary: 'Give the lower hand a horn-like lead and use the upper hand to supply a separate embellishing line.',
    explanation: [
      'A New Orleans jazz front line can place a cornet or trumpet melody among upper clarinet embellishments and a lower trombone part. This two-voice piano reduction isolates two of those roles. Read the lower staff as the lead. Its opening B♭3–D4–F4 is the principal idea, even when the high line attracts your attention.',
      'In bar 2 the lower G3–B♭3–D4 is answered first by B♭4–D5 in the upper register. The hands meet on beat 3 with different pitches and then the upper line takes the last beat alone. An ensemble may weave together several independent parts. Here two short lines make it possible to hear who states the tune and who decorates it.'
    ],
    example: piece('Above the cornet line', 'The lower staff carries the original lead. Sing it once before listening to the upper embellishments.', 90, 'Bb', '4/4', [
      bar('B♭',[1,'Bb3 |'],[.5,'| D5'],[.5,'| F5'],[1,'D4 |'],[1,'F4 | D5']),
      bar('Gm',[1,'G3 |'],[.5,'Bb3 | Bb4'],[.5,'| D5'],[1,'D4 | G5'],[1,'| D5']),
      bar('Cm7',[1,'C4 |'],[1,'Eb4 | G5'],[.5,'| Eb5'],[.5,'| D5'],[1,'G4 | C5']),
      bar('F7',[1,'F3 | A4'],[1,'A3 |'],[.5,'| C5'],[.5,'| Eb5'],[1,'C4 | F5'])
    ]),
    steps: ['Sing the lower lead and tap its rests while the upper line is silent.',
      'Play both voices and bring the lower tune forward with touch. Sing the first three lower notes from memory after playback.',
      'Write a different upper answer in bar 2, preserving the lower lead and giving its beat-3 D room to speak.'],
    check: 'Keep the lead recognizable while embellishing it, and play a new upper answer without changing the lead’s attacks.',
    reading: { 'wp-front-line': 'Front line, trumpet and clarinet roles', jazzology: 'Chapter 13, Fundamentals of Traditional Jazz' },
    scoreChecks: [
      ask('Which three pitches form the principal lower-staff idea in the opening measure?', ['B♭3–D4–F4','D5–F5–D5','B♭3–F4–D4','F3–A3–C4'], 'The lower voice is assigned the lead. Its notes outline a B♭ major triad.'),
      ask('On beat 3 of bar 2, which two written notes attack together?', ['D4 and G5','G3 and B♭4','B♭3 and D5','F4 and D5'], 'The lower D completes the G minor outline while the upper line reaches its high G.')
    ]
  },
  {
    id: 'footbridge-waltz-performance', track: 'repertoire', title: 'Perform “Footbridge,” a sixteen-bar waltz', minutes: 24,
    summary: 'Shape a four-phrase jazz waltz, hear the change of color at its bridge, and bring back the opening motif for the last cadence.',
    explanation: [
      'The first four-bar phrase begins in F with three quarter notes, A–C–G. A second statement begins in bar 5 with the same three notes. Its second measure changes the ending of the line, and its last C7 leaves room for the bridge. Give the two statements similar phrasing so a listener can hear the relationship.',
      'The bridge begins in bar 9 on D♭maj7, with F in the melody and D♭ in the bass. Four measures later A–C–G comes home over Fmaj7. Bar 15 changes harmony inside the three-beat measure, using Gm7 for two beats and C7 for one. The final F6/9 gets a full waltz bar. Use a lighter accompaniment at the return to give the melody a new character.'
    ],
    example: piece('Footbridge', 'Sixteen measures in 3/4. The four phrases begin at bars 1, 5, 9 and 13.', 96, 'F', '3/4', [
      bar('Fmaj7',[1,'F2 E3 | A4'],[1,'| C5'],[1,'| G4']), bar('Dm7',[1.5,'D3 C4 | F4'],[.5,'| A4'],[1,'| D5']),
      bar('Gm7',[2,'G2 F3 | Bb4'],[1,'| A4']), bar('C7',[1,'C3 Bb3 | G4'],[2,'| E4']),
      bar('Fmaj7',[1,'F2 E3 | A4'],[1,'| C5'],[1,'| G4']), bar('Dm7',[1.5,'D3 C4 | F4'],[.5,'| E4'],[1,'| D4']),
      bar('Gm7',[1,'G2 F3 | Bb4'],[1,'| A4'],[1,'| G4']), bar('C7',[2,'C3 Bb3 | E4'],[1]),
      bar('D♭maj7',[2,'Db3 C4 | F4'],[1,'| Ab4']), bar('Fm7',[1,'F2 Eb3 | C5'],[1,'| Ab4'],[1,'| G4']),
      bar('B♭m7',[1.5,'Bb2 Ab3 | Db5'],[.5,'| C5'],[1,'| Bb4']), bar('C7♭9',[2,'C3 Bb3 | Db5'],[1,'| E5']),
      bar('Fmaj7',[1,'F2 E3 | A4'],[1,'| C5'],[1,'| G4']), bar('Dm7',[2,'D3 C4 | F4'],[1,'| A4']),
      bar('Gm7',[2,'G2 F3 | Bb4'],[1,'C3 Bb3 | E4','C7']), bar('F6/9',[3,'F2 C3 | A3 D4 G4'])
    ], [
      { name: 'Opening phrase', firstBar: 1, lastBar: 4 },
      { name: 'Second statement', firstBar: 5, lastBar: 8 },
      { name: 'Bridge', firstBar: 9, lastBar: 12 },
      { name: 'Return and cadence', firstBar: 13, lastBar: 16 }
    ]),
    steps: ['Learn bars 1–4 by ear and state the first three melody notes each time the opening gesture returns.',
      'Loop the two bridge joins, bars 8–9 and 12–13. Practise the bass and melody before adding the inner pitches.',
      'Record the full sixteen bars. Improvise only bars 9–12 on a second take, then bring the written motif back on schedule.'],
    check: 'Play sixteen bars in uninterrupted three, move to D♭maj7 at bar 9 and return to the opening motif before the closing ii–V–I.',
    reading: { terefenko: 'Chapter 21, Phrase Models', 'berklee-course': 'Arranging Techniques for Solo Piano' },
    scoreChecks: [
      ask('Which bass and melody notes open the contrasting phrase at bar 9 of “Footbridge”?', ['D♭3 and F4','F2 and A4','D3 and F4','C3 and E4'], 'The new D♭maj7 color arrives with its root below and major third above.'),
      ask('Where does C7 enter in the penultimate waltz measure?', ['Beat 3 of bar 15','Beat 2 of bar 15','Beat 1 of bar 16','The and of 3 of bar 14'], 'Gm7 occupies the opening half note of bar 15. C7 takes its last quarter before the final tonic.')
    ]
  },
  {
    id: 'market-after-dark-performance', track: 'repertoire', title: 'Perform “Market After Dark” in three sections', minutes: 26,
    summary: 'Hold a sixteenth-note hook against a wider middle section, then deliver a revised eight-bar return and a coordinated cutoff.',
    explanation: [
      'This original twenty-four-bar piece opens with eight bars of straight-eighth and sixteenth-note activity. The short G at the end of the first beat answers B over E minor. A9 in bar 3 moves the same dotted-eighth–sixteenth rhythm to E–C♯. Learn those two gestures as calls that the bare bass on beat 2 can answer.',
      'Bars 9–16 open the texture into half notes, starting with Gmaj7. At bar 15 the F♯ half-diminished harmony leads through B7♭9 to the E minor return. Resist slowing down as the notes get longer. At the same quarter-note tempo, the opening figure should fit into bar 17 as easily as it did into bar 1.',
      'The first four bars of the return reproduce the opening. From bar 21, Cmaj7 and Am7 take a different route into B7. The final Em6/9 sounds for three beats and the whole band leaves beat 4 empty. Give the release the same preparation you gave the first attack.'
    ],
    example: piece('Market After Dark', 'A complete 24-bar performance in three groups of eight. Follow the groove, the sustained middle, and the returning riff.', 100, 'Em', '4/4', [
      ...marketHook(),
      bar('Em7',[.75,'E2 | B4'],[.25,'| G4'],[1,'B2 |'],[2,'D3 | A4']),
      bar('Cmaj7',[1,'C3 B3 | E5'],[.5,'| G4'],[.5],[2,'G2 | B4']),
      bar('Am7',[1,'A2 G3 | C5'],[.5,'| E5'],[.5],[2,'E3 | C5']),
      bar('B7♯9',[2,'B2 A3 | D#4 C##5'],[1,'F#2 | B4'],[1]),
      halfBar('Gmaj7','G2 F#3','D5','B4'), halfBar('D/F♯','F#2 A2','A4','F#4'),
      halfBar('Em7','E2 D3','G4','B4'), halfBar('Bm7','B2 A3','D5','F#4'),
      halfBar('Cmaj7','C3 B3','E5','G4'), halfBar('Am7','A2 G3','C5','E5'),
      halfBar('F♯m7♭5','F#2 E3','C5','A4'), halfBar('B7♭9','B2 A3','C5','D#5'),
      ...marketHook(),
      bar('Cmaj7',[1,'C3 B3 | E5'],[1,'| D5'],[2,'G2 | B4']),
      bar('Am7',[1.5,'A2 G3 | C5'],[.5,'| E5'],[2,'E3 | C5']),
      bar('B7',[1,'B2 A3 | D#5'],[1,'| F#5'],[1,'F#2 | A4'],[1]),
      bar('Em6/9',[3,'E2 B2 | G3 C#4 F#4'],[1])
    ], [
      { name: 'Opening riff', firstBar: 1, lastBar: 8 },
      { name: 'Half-note middle', firstBar: 9, lastBar: 16 },
      { name: 'Riff return and ending', firstBar: 17, lastBar: 24 }
    ]),
    steps: ['Clap the first four bars while tapping the bass roots. Keep the last sixteenth of beat 1 audible each time the hook appears.',
      'Play bars 8–10 and 15–18 at the same metronome setting. Keep the quarter steady while the right-hand density changes.',
      'Record the entire form. On the next pass invent a middle-section melody, re-enter with the written hook in bar 17 and cue the ending.'],
    check: 'Perform all twenty-four measures without a reset, preserve the middle section’s pulse and leave the last beat silent after the shared cutoff.',
    reading: { 'wp-head-hunters': 'Album recordings and notes on electric keyboard roles', terefenko: 'Chapter 21, Phrase Models', 'berklee-course': 'Arranging Techniques for Solo Piano' },
    scoreChecks: [
      ask('Which measure brings back the opening E minor riff after all eight half-note middle bars?', ['Bar 17','Bar 9','Bar 15','Bar 21'], 'The opening, middle and return occupy bars 1–8, 9–16 and 17–24 respectively.'),
      ask('Which two pitches add the sixth and ninth to the final Em6/9 chord?', ['C♯ and F♯','C and F','D and F♯','C♯ and G'], 'C♯ is the major sixth above E and F♯ is its ninth. G supplies the minor third.')
    ]
  },
];
