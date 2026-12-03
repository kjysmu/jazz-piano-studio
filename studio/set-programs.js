import { getChart, rangeFor, chorusBeats } from './band-arrangements.js';

export const programScores = [
  {
    id: 'club',
    title: 'The club set',
    tab: 'Club set',
    description:
      'Open with a walking swing tune, settle into a brush ballad, and bring the room back with a shuffle. Save your strongest statement for the closing head.',
    tunes: [
      ['set-newsprint', 5],
      ['session-window-seat-bossa', 5],
      ['set-three-postcards', 5],
      ['set-avalon', 4],
      ['set-lantern-glass', 3],
      ['set-copper-wire', 6],
      ['set-clay-courtyard', 5],
      ['set-northbound', 6],
      ['market-after-dark-performance', 5],
      ['set-last-train', 5],
    ],
  },
  {
    id: 'rechanges',
    title: 'A second chorus',
    tab: 'Second chorus',
    description:
      'Play the written head with the band. Study the alternate changes in the Arranging Studio, then try your own second chorus before returning to the head.',
    tunes: [
      'whispering',
      's-wonderful',
      'the-man-i-love',
      'limehouse',
      'georgia-on-my-mind',
      'fascinating-rhythm',
    ].map((id) => ['standard-' + id, 3]),
  },
  {
    id: 'songbook',
    title: 'Ballads and blues',
    tab: 'Ballads and blues',
    description:
      'Play two ballads with brushes, stretch the form on After You’ve Gone and finish with the three strains of St. Louis Blues.',
    tunes: ['someone-to-watch', 'it-had-to-be-you', 'after-youve-gone', 'st-louis-blues'].map((id) => [
      'standard-' + id,
      3,
    ]),
  },
  {
    id: 'standards',
    title: 'The standards set',
    tab: 'Standards',
    description:
      'Play eight complete refrains. Take one chorus for the melody, one to improvise and one to bring the tune home.',
    tunes: [
      'indiana',
      'blue-skies',
      'margie',
      'some-days',
      'tea-for-two',
      'sheik',
      'sweet-georgia-brown',
      'i-got-rhythm',
    ].map((id) => ['standard-' + id, 3]),
  },
  {
    id: 'first-call',
    title: 'First call',
    description:
      'Practice five count-ins and five endings. Move from a blues into three, switch to bossa, and take the Bill Bailey refrain into a jazz-funk closer.',
    tunes: [
      ['session-locksmith-blues', 3],
      ['footbridge-waltz-performance', 3],
      ['set-paper-kite', 3],
      ['set-bill-bailey', 3],
      ['market-after-dark-performance', 3],
    ],
  },
  {
    id: 'late',
    title: 'The late set',
    tab: 'Late set',
    description:
      'Shape the contrast between a minor blues, a ballad, and a syncopated backbeat. Leave space for the melody before the final bop chorus.',
    tunes: [
      ['abac-the-typesetter', 3],
      ['set-night-ferry', 4],
      ['minor-blues-low-water', 5],
      ['set-blue-hour', 3],
      ['set-neon-steps', 5],
      ['set-switchyard', 4],
    ],
  },
];

export const customProgram = {
  id: 'custom',
  title: 'My set',
  description: 'Choose the order, tempo, and number of choruses for each tune.',
  tunes: [],
};
export const maxChoruses = 8;
export const possibleChoruses = Array.from({ length: maxChoruses }, (_, i) => i + 1);
export const validChoruses = (n) => Number.isInteger(n) && n >= 1 && n <= maxChoruses;
export const validTempo = (n) => Number.isInteger(n) && n >= 45 && n <= 220;

export function setEntry(id, choruses = 3, bpm) {
  const chart = getChart(id);
  if (!chart) return null;
  return {
    id,
    choruses: validChoruses(choruses) ? choruses : 3,
    bpm: validTempo(bpm) ? bpm : chart.score.bpm,
  };
}

export function entrySeconds(entry) {
  const chart = getChart(entry.id);
  return ((chart.meter + chorusBeats(chart, rangeFor(chart, -1)) * entry.choruses) * 60) / entry.bpm;
}

export function programRoute(program, index) {
  return 'bandstand/' + program.entries[index].id + '?set=' + program.id + '&slot=' + (index + 1);
}

export function programSignature(program) {
  return JSON.stringify(program.entries.map(({ id, bpm, choruses }) => [id, bpm, choruses]));
}
