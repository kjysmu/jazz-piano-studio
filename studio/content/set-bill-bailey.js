import { change, chartScore, section, chartQuestion } from './set-chart.js';

const title = 'Bill Bailey, Won’t You Please Come Home?';

export const billBaileySource = {
  id: 'set-source-bill-bailey',
  type: 'web',
  title: 'Bill Bailey, Won’t You Please Come Home? · 1902 score',
  author: 'Hughie Cannon · Lester S. Levy Collection of Sheet Music, Johns Hopkins University',
  detail: 'Howley, Haviland & Dresser published this voice-and-piano edition in New York. The complete refrain occupies PDF pages 4–5 of box 145, item 079. Read the upper vocal staff and compare the two endings.',
  url: 'https://levysheetmusic.mse.jhu.edu/sites/default/files/collection-pdfs/levy-145-079.pdf#page=4',
};

// Two source measures in 2/4 make one chart measure in 4/4. The uppermost pitch is Cannon’s vocal line.
function openingBar() {
  return [change('G', '6',
    [0.5, 'G2 B2 | D4'], [1, '| E4'], [0.5, 'D3 | G4'],
    [0.75, 'B2 E3 | B4'], [0.25, '| A#4'], [0.5, 'D3 | B4'], [0.5, '| D5'])];
}

const refrain = chartScore(title,
  'Hughie Cannon’s 1902 refrain in G, with a new piano accompaniment. Each bar contains two measures of the original 2/4. The melody starts on the downbeat and uses the printed note lengths.',
  100, 'G', '4/4', 'swing', [
    openingBar(),
    [change('G', 'maj7', [0.5, 'G2 D3 | D4'], [1, 'B3 | E4'], [0.5, 'D3 | G4'], [2, 'B2 F#3 | D4 B4'])],
    [change('G', '6', [0.5, 'G2 E3 | D4'], [1, '| E4'], [0.5, 'B2 | G4']),
      change('A', 'm7', [1, 'A2 G3 | B4'], [1, 'C3 E3 | D5'])],
    [change('D', '7', [0.5, 'D3 C4 | D5'], [2.5, 'A2 C3 | F#4'], [1])],

    [change('D', '9', [0.5, 'D3 A3 | D4'], [1, '| F#4'], [0.5, 'F#3 C4 | A4'],
      [0.5, 'A2 | C5'], [0.5, '| B4'], [0.5, 'C3 E3 | C5'], [0.5, '| D5'])],
    [change('D', '7', [0.5, 'D2 C3 | D4'], [1, 'A2 | F#4'], [0.5, 'F#3 C4 | A4'], [1, 'D3 A3 | F#4 C5'], [1])],
    [change('D', '9', [0.5, 'D3 C4 | D4'], [1, '| F#4'], [0.5, 'F#3 | A4'], [1, 'A2 C3 | D5'], [1, 'E3 A3 | E5'])],
    [change('G', '6', [0.5, 'G2 B2 | E5'], [2.5, 'D3 E3 | G4 B4'], [1])],

    openingBar(),
    [change('G', '6', [0.5, 'G2 B2 | D4'], [1, '| E4'], [0.5, 'D3 | G4'], [1, 'E3 G3 | B4'], [0.5], [0.5, '| D4'])],
    [change('G', '7', [0.5, 'G2 B2 | D4'], [0.5, '| D4'], [0.5, 'F3 | G4'],
      [0.5, '| B4'], [1, 'B2 F3 | D5'], [1, 'D3 B3 | F5'])],
    [change('C', '6', [3, 'C3 G3 | A4 E5'], [0.5], [0.5, '| G4'])],

    [change('C', '6', [0.5, 'C3 E3 | G4'], [1, 'E3 A3 | G4'], [0.5, '| G4']),
      change('C', 'm6', [1, 'C3 Eb3 | A4'], [1, 'Eb3 A3 | G4'])],
    [change('G', '6', [0.5, 'G2 B2 | D5'], [1, 'D3 E3 | D5'], [0.5, '| E5']),
      change('E', '7', [1, 'E3 D4 | G#4 B4'], [0.5], [0.5, '| B4'])],
    [change('A', '7', [0.5, 'A2 G3 | B4'], [0.5, '| A4'], [0.5, 'C#3 E3 | G#4'], [0.5, '| A4']),
      change('D', '7', [1, 'D3 A3 | F#4 C5'], [1, 'A2 C3 | B4'])],
    [change('G', '6', [3, 'G2 D3 | B3 E4 G4'], [1])],
  ], [
    section('Opening call', 1, 4),
    section('Dominant answer', 5, 8),
    section('Return and turn to C', 9, 12),
    section('Closing phrase', 13, 16),
  ]);

export const billBaileyLesson = {
  id: 'set-bill-bailey',
  edition: { label: 'Hughie Cannon · 1902 score', url: billBaileySource.url },
  track: 'repertoire',
  title,
  minutes: 22,
  summary: 'Play Hughie Cannon’s complete refrain from the 1902 edition. Keep its dotted turn, long ties and final rest audible over a new jazz piano accompaniment.',
  explanation: [
    'Find “Chorus” on PDF page 4 of Cannon’s score. The opening D–E–G leads the ear toward B, and the first D falls on beat 1 of a complete 2/4 measure. Here pairs of those measures share one 4/4 bar. A printed eighth still lasts half a quarter beat. In chart bar 1 the B on beat 3 takes a dotted eighth, and its short A♯ neighbor leads straight back to B. Keep that turn precise over the swing rhythm section.',
    'Follow the top note of the right hand for the original vocal line. The bass notes, inner voices and chord symbols are a new arrangement. In bars 11–12, F natural in Cannon’s tune falls to E as the accompaniment moves from G7 to C6. The two endings printed on PDF page 5 give the voice the same tied G and quarter rest. This chart plays the refrain once with a G6 close. Count the last silent beat before repeating from bar 1.',
  ],
  example: refrain,
  steps: [
    'Point to the first two printed 2/4 measures and count one 4/4 bar across them. Play the melody alone, fitting B–A♯ into beat 3 without changing the following two eighths.',
    'Loop bars 3–4 and 7–8. Sing through the beat-3 point in each held note without striking it again, then release on beat 4.',
    'Play one complete head with the band and compare the top voice with the 1902 vocal staff. On a second pass, lighten the left-hand roots and cue the last G6 and its cutoff.',
  ],
  check: 'Perform the sixteen-bar refrain, preserve the dotted turn on both appearances, resolve F natural into C harmony and leave the last quarter silent on every chorus.',
  reading: {
    'set-source-bill-bailey': 'PDF pages 4–5, Chorus, vocal staff and first and second endings',
    'levine-theory': 'Chapter 18, Reading a Lead Sheet',
  },
  scoreChecks: [
    chartQuestion('How does Cannon decorate B4 after the opening D–E–G?', [
      'A dotted-eighth B4 and sixteenth A♯4 fill beat 3, followed by B4–D5 in eighths',
      'Four even sixteenths B4–A4–B4–D5 fill beat 3',
      'A dotted-eighth A♯4 and sixteenth B4 lead down to G4',
      'A quarter-note B4 holds through beat 3, followed by A4–G4',
    ], 'Beat 3 begins with B. The A♯ takes its last sixteenth and resolves to the next B on beat 4. D5 follows on the and of 4.', 1, 1),
    chartQuestion('A pianist reattacks F♯4 on beat 3 of bar 4. How should the printed tie sound?', [
      'Play F♯4 on the and of 1, hold it through beats 2 and 3, then rest on beat 4',
      'Strike F♯4 on beats 2 and 3 and let the second one ring through beat 4',
      'Hold D5 through beat 2, then play F♯4 on beats 3 and 4',
      'Play F♯4 on the and of 3 and sustain it across the next barline',
    ], 'After the opening D5 eighth, the source gives F♯ a dotted quarter tied to a quarter. That single sound takes two and a half quarter beats.', 4, 4),
    chartQuestion('Which downbeat resolves the F natural at the end of bar 11?', [
      'E5 over C6 at the start of bar 12', 'F♯5 over Gmaj7 at the start of bar 12',
      'D5 over D7 at the start of bar 12', 'G4 over G6 at the start of bar 12',
    ], 'The source cancels the F♯ in the key signature. F natural acts as the seventh of G7 here, then resolves to the major third of C.', 11, 12),
    chartQuestion('How do the last two melody notes over D7 lead into the tonic ending?', [
      'C5–B4 lead to G4 for three beats, followed by a quarter rest',
      'C5–B4 lead to G4 for all four beats',
      'B4–C5 lead to E4 for three beats and a quarter rest',
      'A4–G♯4 lead to D5 for two beats, then G4 for two beats',
    ], 'C and B take beats 3 and 4 of the penultimate bar. The final G is the shared vocal ending of both original brackets and releases at the start of beat 4 here.', 15, 16),
  ],
};
