import { moreForms } from './standard-forms.js';
import { arrangements, arrangementSources } from './arrangements.js';
import { leadBars } from './arranger-model.js';

function opening(id) {
  const lesson = arrangements.find((l) => l.id === 'arrange-' + id);
  return leadBars(lesson.example).map((bar) =>
    bar.map((e) => (e.tie ? '~' : '') + (e.pitch || '-') + ':' + e.beats).join(' '),
  );
}
function source(id) {
  const l = arrangements.find((l) => l.id === 'arrange-' + id);
  const ref = arrangementSources.find((s) => s.id === Object.keys(l.reading)[0]);
  return { id, title: l.title, credit: l.credit, key: l.example.key, source: ref, study: l.id };
}
const blue = opening('blue-skies'),
  tea = opening('tea-for-two'),
  rhythm = opening('i-got-rhythm'),
  georgia = opening('sweet-georgia-brown');
const teaA = 'Bbm7,Eb7 Bbm7,Eb7 Abmaj7 Ab6 Bbm7,Eb7 Bbm7,Eb7 Abmaj7 Ab6';
const teaB = 'C5:1 C5:0.75 A4:0.25 B4:1 B4:0.75 A4:0.25';
const teaLow = 'B4:1 B4:0.75 G4:0.25 A4:1 A4:0.75 G4:0.25';
const blueA = 'Em Em(maj7)/D# Em7/D Em6/C# G/B D7/A G6';
const trip = 'G4:0.5 A4:0.5 B4:0.5 C5:0.5 D5:2';
const bridge = [trip, 'Eb5:0.5 D5:0.5 C5:1 D5:2', 'C5:0.5 B4:0.5 A4:1 B4:2', 'A4:0.5 G4:0.5 F#4:1 G4:2'];
const pickup = '-:1 D5:1.5 D5:1.5';
export const extendedStandards = [
  ...moreForms(source, opening),
  {
    ...source('blue-skies'),
    bpm: 112,
    feel: 'swing',
    level: 'intermediate',
    print:
      'Printed pages 4–5, chorus and second ending. The key signature stays at one sharp as the bridge leans toward G major.',
    summary:
      'Follow the descending minor line through a full chorus. Change its register on the repeat, then hear the borrowed E♭ in the bridge.',
    sections: [
      [
        'A · Minor descent',
        blue,
        blueA + ' Am7,B7',
        'sssoogcg',
        'Solo the bass and sing E, D♯, D, C♯. Make the left hand support that descent without interrupting the tied B.',
      ],
      [
        'A · Leave room',
        blue,
        blueA + ' G7',
        'gagacpsg',
        'Leave the bass line to the band. Play the right hand against bass and drums, then restore the quiet left-hand replies.',
      ],
      [
        'B · Major bridge',
        [...bridge, ...bridge],
        'G6 Cm6 G6 Am7,D7 Gmaj7 Cm6 G6 D7',
        'ocgscgop',
        'E♭ turns the fourth chord minor. Compare Cm6 with C6 under that note and listen for the semitone clash.',
      ],
      [
        'A · Settle in G',
        [...blue.slice(0, 7), '~G4:2 -:2'],
        blueA + ' G6',
        'oocsggoh',
        'Keep the last G down through the final left-hand attack. Compare this ending with the turnaround at the end of the first A.',
      ],
    ],
  },
  {
    ...source('tea-for-two'),
    bpm: 112,
    feel: 'swing',
    level: 'advanced',
    print:
      'Printed pages 3–5, chorus with the second ending. The middle phrase uses the original chromatic notes. The piano and bass changes are a new reading.',
    summary:
      'Keep the dotted melody buoyant through a remote shift to C major. Change the density of your voicings when the opening comes back.',
    sections: [
      [
        'A · Short replies',
        tea,
        teaA,
        'gsocgcsh',
        'Start with the low guide tones. Count the short offbeat melody notes against the two even chord changes.',
      ],
      [
        'B · Up to C',
        [
          teaB,
          teaB.replace(/A4:0.25$/, 'G4:0.25'),
          teaLow,
          teaLow,
          teaB,
          'C5:1 C5:0.5 A4:0.5 B4:1 B4:1',
          'E5',
          'Eb5:2 -:2',
        ],
        'Dm7,G7 Dm7,G7 Cmaj7 C6 Dm7,G7 Dm7,G7 Cmaj7 Eb7',
        'gcocggsa',
        'The new ii–V lands in C. Sing the E natural and then E♭. That single semitone leads back to the home key.',
      ],
      [
        'A · Return',
        [...tea.slice(0, 6), 'Eb5', '~Eb5:2 -:2'],
        teaA,
        'ccgaccop',
        'Bring the ninth into the left hand on the repeat. Let the high E♭ ring while the accompaniment releases.',
      ],
      [
        'C · Closing sequence',
        [
          'F5:1.5 F5:0.5 Eb5:1.5 Eb5:0.5',
          'Db5:1.5 Db5:0.5 C5:1.5 C5:0.5',
          'Eb5:1.5 Eb5:0.5 Db5:1.5 Db5:0.5',
          'C5:1.5 C5:0.5 Bb4:1.5 Bb4:0.5',
          tea[0],
          'Ab4:1.5 F4:0.5 G4:1.5 C5:0.5',
          'Ab4',
          '~Ab4:2.5 -:1.5',
        ],
        'Dbmaj7 Dbm6 Ab6/C F7 Bbm7 Eb7 Ab6 Ab6',
        'ocsogcoh',
        'Thin the inner notes as the melody descends. Bring out the A♭ in D♭ minor and follow it into the tonic.',
      ],
    ],
  },
  {
    ...source('i-got-rhythm'),
    bpm: 148,
    feel: 'swing',
    level: 'advanced',
    print:
      'Printed pages 4–5. This 34-bar refrain includes the extra two closing bars and the second ending. Many jam sessions use a shorter 32-bar form. Agree on the ending before counting in.',
    summary:
      'Play the extended Gershwin ending. Follow the bridge around the cycle of dominants and try tritone substitutions on the return.',
    sections: [
      [
        'A · First turnaround',
        rhythm,
        'Bb6,Gm7 Cm7,F7 Dm7,G7 Cm7,F7 Bb6,Bb7 Eb6,Ebm6 Bb/F,F7 Bb6,F7',
        'sgsgogsg',
        'Put the two changes on beats one and three. Keep the syncopated attacks independent of those changes.',
      ],
      [
        'A · New bass',
        [...rhythm.slice(0, 7), 'Bb4'],
        'Bb6,Db7 Cm7,B7 Bb6,Db7 Cm7,F7 Bb6,Bb7 Eb6,Ebm6 Bb/F,F7 Bb6',
        'cgcgcgso',
        'D♭7 moves down to C minor. Replace it with G7 and compare how the bass enters the next bar.',
      ],
      [
        'B · Four dominants',
        [
          pickup,
          'D5:1.5 E5:2.5',
          pickup,
          'D5:1.5 F4:2.5',
          '-:1 C5:1.5 C5:1.5',
          'C5:1.5 D5:2.5',
          '-:1 C5:1.5 C5:1.5',
          'C5',
        ],
        'D7 D9 G7 G9 C7 C9 F7 F9',
        'gacsgaco',
        'Give each dominant two bars. Follow F♯ down to F, then E, then E♭ through the guide tones of D7, G7, C7 and F7.',
      ],
      [
        'A · Extended ending',
        [
          ...rhythm.slice(0, 6),
          'D5:1 D5:1 C5:0.5 D5:0.5 Eb5:1',
          'F5:2.5 Eb5:0.5 B4:1',
          rhythm[6],
          rhythm[7],
        ],
        'Bb6,G7 Cm7,F7 Dm7,G7 Cm7,F7 Bb6,Bb7 Eb6,Ebm6 Bb6,Fm7 G7 C7,F7 Bb6',
        'ogcgogcsgo',
        'Count ten bars here. Signal the extra G7 with the bass and hold back the final tonic until the last bar.',
      ],
    ],
  },
  {
    ...source('sweet-georgia-brown'),
    bpm: 156,
    feel: 'swing',
    level: 'advanced',
    print:
      'Printed pages 4–5, chorus with the second ending. The optional response in the first half is included.',
    summary:
      'Build a swing chorus out of four-bar dominant stretches. Start with sparse guide tones, add stride on the repeat, then follow the quicker changes at the end.',
    sections: [
      [
        'A · Two dominants',
        georgia,
        'E7 E13 E9 E7 A7 A13 A9 A7',
        'sgcasgca',
        'Hear the melody G♯ become G natural in the second phrase. Match that change with your inside voice.',
      ],
      [
        'B · Arrival in G',
        [
          'D4:0.5 E4:1 F#4:2 D4:0.5',
          'A4:0.5 F#4:1 B4:2 A4:0.5',
          'D5:2 A4:0.5 F#4:1 D4:0.5',
          '~D4:1 D4:0.5 E4:1 D4:0.5 E4:1',
          'B4',
          '~B4:1 D4:0.5 E4:1 D4:0.5 E4:1',
          'B4:3 B4:1',
          'A4:3 -:1',
        ],
        'D7 D13 D9 D7 G6 D7 G6 B7',
        'gcgsoasg',
        'D7 is the last link before G. Let the optional short response at the end sound like a different player.',
      ],
      [
        'A · More movement',
        [...georgia.slice(0, 7), '~A4:2 -:2'],
        'E7 E13 E9 E7 A7 A13 A9 A7,B7',
        'rcrgrcrg',
        'Keep the stride bass short. Mute the band bass and check that the left hand alone still makes the four-bar changes clear.',
      ],
      [
        'C · Minor detour',
        [
          'B4:3 -:1',
          'A4:1 F#4:1 B4:2',
          'B4:3 -:1',
          'A4:1 F#4:1 B4:1 -:1',
          'D4:0.5 E4:1 G4:1 B4:1.5',
          'D5:0.5 D#5:1 E5:1 B4:1.5',
          'A4:2 D5:0.5 B4:1 G4:0.5',
          '~G4:3 -:1',
        ],
        'Em7 B7 Em7 B7 G6 E7 A9,D7 G6',
        'ogocsggo',
        'E minor and B7 alternate before the last chain of dominants. Sing D, D♯, E and keep that chromatic climb louder than your accompaniment.',
      ],
    ],
  },
];
