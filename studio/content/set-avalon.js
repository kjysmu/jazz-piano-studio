import { change, chartScore, section, chartQuestion } from './set-chart.js';

export const avalonSource = {
  id: 'set-source-avalon',
  type: 'web',
  title: 'Avalon · 1920 voice-and-piano score',
  author: 'Al Jolson and Vincent Rose · printed arrangement by J. Bodewalt Lampe',
  detail: 'Jerome H. Remick & Co., 1920. Johns Hopkins University, Lester S. Levy Sheet Music Collection, box 155, item 023, plate 2122-4. The chorus is on printed pages 4–5. The title page credits Jolson and Rose. York University also lists B. G. (Buddy) De Sylva as a lyricist in its catalogue of another 1920 printing.',
  url: 'https://levysheetmusic.mse.jhu.edu/collection/155/023',
};

// The bar grid supplies the band's changes. The piano merges the continuations
// of the printed vocal ties so a barline never causes a second melody attack.
const heldDownbeats = new Set([5, 7, 9, 13, 15, 17, 21, 23, 25, 29, 33]);

const avalon = chartScore('Avalon',
  'The complete 32-bar refrain from the 1920 G-major printing, preceded by a pickup measure. The piano plays the upper melody over a new swing arrangement at a quarter-note tempo of 152.', 152, 'G', '2/2', 'swing', [
    [change('D', '7', [2], [2, '| D4'])],

    // Printed p. 4, first two systems. Each group below is a complete chorus bar.
    [change('D', '9', [2, 'D3 C4 | A4'], [2, 'F#3 A3 | B4'])],
    [change('A', 'm7', [2, 'A2 G3 | C5'], [2, 'C3 E3 | D5'])],
    [change('D', '7', [1, 'D3 F#3 | C5'], [1, '| B4'], [2, 'F#3 C4 | A4'])],
    [change('D', '7', [1, 'F#3 C4 | A4'], [1], [2, 'A2 F#3 | D4'])],
    [change('G', '6', [4, 'G2 E3 | G4'])],
    [change('G', '6', [2, 'G2 E3 | G4']), change('C', 'maj7', [2, 'C3 B3 | A4'])],
    [change('G', 'maj7', [4, 'G2 F#3 | B4'])],
    [change('G', 'maj7', [1, 'G2 F#3 | B4'], [1], [2, 'B2 F#3 | D4'])],

    // Printed p. 4, third and fourth systems.
    [change('D', '7', [2, 'D3 C4 | F#4'], [2, 'A2 C3 | G4'])],
    [change('A', 'm7', [2, 'A2 G3 | A4'], [2, 'C3 E3 | G4'])],
    [change('D', '7', [1, 'D3 C4 | F#4'], [1, '| E4'], [2, 'F#3 C4 | D4'])],
    [change('D', '7', [1, 'F#3 C4 | D4'], [1], [2, 'C3 F#3 | E4'])],
    [change('E', 'm7', [4, 'E3 G3 | B4'])],
    [change('E', 'm7', [1, 'E3 G3 | B4'], [1], [2, 'G3 D4 | E4'])],
    [change('G', '6', [4, 'G2 E3 | B4'])],
    [change('G', '6', [1, 'G2 E3 | B4'], [1], [2, 'D3 G3 | E4'])],

    // Printed p. 5, first two systems.
    [change('E', '7', [2, 'E2 D3 | B4'], [2, 'G#3 D4 | C5'])],
    [change('A', 'm7', [2, 'A2 G3 | D5'], [2, 'C3 G3 | E5'])],
    [change('E', '7', [1, 'E3 D4 | D5'], [1, '| C5'], [2, 'G#3 D4 | B4'])],
    [change('E', '7', [1, 'G#3 D4 | B4'], [1], [2, 'E3 B3 | E4'])],
    [change('A', 'm7', [4, 'A2 G3 | A4'])],
    [change('A', 'm7', [2, 'A2 G3 | A4'], [2, 'C3 E3 | B4'])],
    [change('C', '6', [4, 'C3 A3 | C5'])],
    [change('C', '6', [1, 'C3 A3 | C5'], [1], [2, 'G3 A3 | E4'])],

    // Printed p. 5, third and fourth systems, choosing the upper vocal cue
    // and the second ending. The lyric-free head closes on the held G.
    [change('G', '6', [2, 'G2 E3 | D4'], [2, 'B2 E3 | G4'])],
    [change('G', 'maj7', [2, 'G2 F#3 | B4'], [2, 'F#3 B3 | D5'])],
    [change('D', '7', [1, 'D3 C4 | F#5'], [1, '| E5'], [2, 'F#3 C4 | F#5'])],
    [change('D', '7', [2, 'F#3 C4 | F#5'], [2, 'D3 C4 | E5'])],
    [change('A', 'm7', [4, 'A2 G3 | C5'])],
    [change('D', '7', [4, 'D3 C4 | B4'])],
    [change('G', '6', [4, 'G2 E3 | G4'])],
    [change('G', '6', [1, 'G2 E3 | G4'], [3])],
  ], [
    section('Pickup · Join the count-in', 1, 1),
    section('Refrain · First phrase', 2, 9),
    section('Refrain · Lower answer', 10, 17),
    section('Refrain · Higher statement', 18, 25),
    section('Refrain · Upper cue and second ending', 26, 33),
  ]);

function joinPrintedTies(events) {
  const result = [];
  let beat = 0;
  for (const event of events) {
    const bar = beat / 4 + 1;
    const previous = result.at(-1);
    if (Number.isInteger(bar) && heldDownbeats.has(bar)) {
      if (!previous || previous.pitches.join(' ') !== event.pitches.join(' ')) {
        throw new Error('Avalon tie changes pitch at chart bar ' + bar);
      }
      previous.beats += event.beats;
    } else {
      result.push({ ...event });
    }
    beat += event.beats;
  }
  return result;
}

avalon.events = joinPrintedTies(avalon.events);
avalon.band.introBars = 1;

export const avalonLesson = {
  id: 'set-avalon', track: 'repertoire', title: 'Play the 1920 refrain of “Avalon”', minutes: 26,
  edition: { label: 'Al Jolson and Vincent Rose · 1920 score', url: avalonSource.url },
  summary: 'Learn the complete G-major refrain from the original vocal staff, keep its long ties singing and bring the pickup in during a swing count-in.',
  explanation: [
    'Open printed page 4 of the Levy score at “Chorus.” The single sharp gives G major, and the cut-time sign gives two half-note pulses per bar. In this arrangement the quarter runs at 152, or 76 half-note pulses a minute. Chart bar 1 shares the count-in. Play D4 on its second half-note pulse, then A4 as the first full chorus bar begins. The four eight-bar phrases occupy chart bars 2–33. The new left-hand voicings and walking bass support the melody through its long holds, including the six-quarter G4 across bars 6–7.',
    'On printed page 5, the vocal part divides briefly into two lines. This head takes the upper F♯5–E5–F♯5 in chart bar 28 and keeps the last F♯ tied into bar 29. The closing C5–B4–G4 uses the printed second ending. Hold G4 for five quarters, then release after the first quarter of bar 33. For another chorus, use the final two quarter beats of that bar for the D4 pickup and return to chart bar 2. The band cycles the 32 chorus bars after its first count-in.',
  ],
  example: avalon,
  steps: [
    'Find the refrain on printed pages 4–5. Sing the pickup and the four opening half notes while tapping two larger beats per bar, then play them in the original register.',
    'Play chart bars 5–9 with a walking bass. Hold the G4 for six quarter counts and the following B4 for five. Listen back for any repeated upper attack at a barline.',
    'Record a full head and a second chorus. Use D4 in the last half of bar 33 to cue the repeat. On the final pass take the five-quarter G4 and leave the remaining three quarter beats empty.',
  ],
  check: 'Play the 32 chorus bars at 76 half-note pulses per minute, enter from D4 on the second pulse of the count-in, and sustain the high F♯ and final G through their printed ties.',
  reading: {
    'set-source-avalon': 'Printed p. 4, Chorus and its D pickup. Printed p. 5, upper vocal cue and first and second endings.',
    'levine-theory': 'Chapter 19, Memorizing a Tune, and chapter 20, Heads',
  },
  scoreChecks: [
    chartQuestion('Which pickup and first full-bar entrance does the score give the right hand?',
      ['D4 on the second half-note pulse of bar 1, then A4 on bar 2 beat 1', 'G4 on the first pulse of bar 1, then D5 on bar 2 beat 1', 'D4 on the last quarter of bar 1, then G4 on bar 2 beat 1', 'A4 on the second pulse of bar 1, then D4 on bar 2 beat 1'],
      'The setup has a half rest and a half-note D4. A4 arrives on the next downbeat, followed by B4, C5 and D5 in half notes.', 1, 3),
    chartQuestion('When does the long G4 that starts in chart bar 6 first move to A4?',
      ['On the second half-note pulse of chart bar 7', 'On the downbeat of chart bar 7', 'On the second half-note pulse of chart bar 6', 'On the downbeat of chart bar 8'],
      'A whole note tied to a half note gives G six quarters of sound. A4 enters halfway through chart bar 7.', 6, 8),
    chartQuestion('Which three upper notes lead into the long tie across chart bars 28–29?',
      ['F♯5–E5–F♯5', 'D5–B4–D5', 'F5–E5–F5', 'D5–E5–D5'],
      'The upper cue puts F♯ and E on the first two quarters, then returns to F♯. That third attack lasts through the first half of the following bar.', 27, 29),
    chartQuestion('How does the final G4 occupy chart bars 32–33 in the finishing version?',
      ['It lasts five quarter beats, followed by three quarter beats of rest', 'It lasts four quarter beats and repeats on the next downbeat', 'It lasts two full bars before the cutoff', 'It lasts one quarter and is immediately followed by the pickup D4'],
      'The G4 in chart bar 32 is a whole note tied to the first quarter of bar 33. The arranged final bar leaves the remaining three quarters silent.', 31, 33),
  ],
};
