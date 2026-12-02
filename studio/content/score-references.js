import { lessons } from './curriculum.js';
import { example, hit, pitchClasses } from './score-study.js';
import { beatsPerBar } from '../score-model.js';

const byLesson = new Map(lessons.map((l) => [l.id, l]));
const checkIn = [
  [
    'seventh-chords',
    'A minor seventh before the change',
    'Am',
    [
      [2, 'A2 | C4 E4 G4'],
      [2, 'A2 | E4 G4'],
    ],
  ],
  [
    'major-cadence',
    'The cadence in F',
    'F',
    [
      [2, 'G2 | Bb3 F4'],
      [2, 'C3 | Bb3 E4'],
      [4, 'F2 | A3 E4'],
    ],
  ],
  [
    'shell-voicings',
    'An E bass and its shell',
    'A',
    [
      [2, 'E2 |'],
      [2, 'E2 | G#3 D4'],
    ],
  ],
  [
    'backbeat-click',
    'Four quarters with clicks on two and four',
    'C',
    [
      [1, 'C3'],
      [1, 'C5'],
      [1, 'C3'],
      [1, 'C5'],
    ],
  ],
  [
    'chord-tone-targets',
    'The seventh of C7 before the resolution',
    'F',
    [
      [2, 'C3 | E4 Bb4'],
      [2, 'F2 |'],
    ],
  ],
  [
    'twelve-bar-blues',
    'The last phrase of the F blues',
    'F',
    [
      [4, 'C3 | E4 Bb4'],
      [4, 'Bb2 | D4 Ab4'],
      [4, 'F2 | A3 Eb4'],
    ],
  ],
  [
    'lead-sheet-symbols',
    'Two bass positions for B-flat major seventh',
    'Bb',
    [
      [2, 'Bb2 | D4 F4 A4'],
      [2, 'D3 | Bb3 F4 A4'],
    ],
  ],
  [
    'tritone-sub',
    'A dominant and its minor destination',
    'Am',
    [
      [2, 'E3 | G#3 D4'],
      [2, 'A2 | C4 E4'],
    ],
  ],
  ['melody-on-top', 'The melody and bass to retain', 'C', [[4, 'G2 | D5']]],
  [
    'anticipate-a-change',
    'The on-beat version of the change',
    'C',
    [
      [4, 'D3 | F4 C5'],
      [4, 'G2 | F4 B4'],
    ],
  ],
  [
    'motif-development',
    'The original three-note phrase',
    'C',
    [
      [1, 'G4'],
      [1, 'A4'],
      [2, 'C5'],
    ],
  ],
  [
    'aaba-form',
    'The bridge cadence leading back to A',
    'Bb',
    [
      [4, 'F2 | A3 Eb4'],
      [4, 'Bb2 | A3 D4'],
    ],
  ],
];
const checkStudies = new Map(
  checkIn.map(([id, title, key, parts]) => [
    id,
    example(
      title,
      '',
      id === 'backbeat-click' ? 112 : 76,
      parts.map(([b, p]) => hit('', b, p)),
      { key },
    ),
  ]),
);

// Match explicitly written chord symbols. Spell extensions by diatonic degree, including altered degrees.
const symbolPattern =
  /(?<![A-Za-z♭♯#])([A-G])([♭♯b#]?)(maj13|maj9|maj7|m7[♭b]5|ø7?|dim7|°7|m9|m11|m13|m7|m6|7sus4|sus4|sus2|add9|6\/9|13|11|9|7|6)([♭♯b#](?:13|11|9|5))?(?:\/([A-G][♭♯b#]?))?(?![a-zA-Z0-9♭♯#])/g;
const letters = 'CDEFGAB';
const halfSteps = [0, 2, 4, 5, 7, 9, 11];
function ascii(s) {
  return s.replaceAll('♭', 'b').replaceAll('♯', '#');
}
function chordEvent(m) {
  const [, root, sign, quality, alt, bass] = m,
    rootName = ascii(root + sign),
    q = ascii(quality);
  const base = pitchClasses[root] + (ascii(sign) === 'b' ? -1 : ascii(sign) === '#' ? 1 : 0);
  const rootIndex = letters.indexOf(root);
  const degrees = new Map([
    [1, 0],
    [3, /^(m(?!aj)|dim|ø|°)/.test(q) ? 3 : 4],
    [5, /^(m7b5|ø|dim|°)/.test(q) ? 6 : 7],
  ]);
  if (/sus/.test(q)) {
    degrees.delete(3);
    degrees.set(q === 'sus2' ? 2 : 4, q === 'sus2' ? 2 : 5);
  }
  if (!['sus2', 'sus4', 'add9', '6', '6/9', 'm6'].includes(q))
    degrees.set(7, /^(dim|°)/.test(q) ? 9 : q.startsWith('maj') ? 11 : 10);
  if (q.includes('6') && !q.includes('13')) degrees.set(6, 9);
  if (q.includes('9') || q.includes('11') || q.includes('13')) degrees.set(9, 14);
  if (q.includes('11')) degrees.set(11, 17);
  if (q.includes('13')) degrees.set(13, 21);
  if (alt) {
    const deg = Number(alt.slice(1)),
      normal = { 5: 7, 9: 14, 11: 17, 13: 21 }[deg];
    degrees.set(deg, normal + (ascii(alt[0]) === 'b' ? -1 : 1));
  }
  const notes = [...degrees]
    .sort((a, b) => a[0] - b[0])
    .map(([d, pc]) => {
      const idx = rootIndex + d - 1,
        octave = 3 + Math.floor(idx / 7),
        letter = letters[idx % 7];
      const offset = base + pc - (12 * Math.floor(idx / 7) + halfSteps[idx % 7]);
      return letter + (offset < 0 ? 'b' : '#').repeat(Math.abs(offset)) + octave;
    });
  return hit(
    '',
    4,
    ascii(bass || rootName) + '2 | ' + notes.filter((_, i) => i !== 0 || bass).join(' '),
  );
}
const referenceGroups = [
  ['inversions', /inversion|slash-bass/],
  ['intervals-by-ear', /interval|thirds-stack|adjacent-white|enharmonic|octave|sixth/],
  ['choose-an-extension', /add-nine|ninth|raised-eleven|thirteen|color-change/],
  [
    'seventh-chords',
    /seventh|minor-symbol|half-diminished|one-key|minor-major|suspended-third|triad-contrast/,
  ],
  ['transpose-a-cell', /relative-minor|singer-transposition/],
  ['borrowed-minor-four', /borrowed|backdoor/],
  ['diminished-passing', /diminished|symmetric-dim/],
  ['minor-cadence', /minor-cadence/],
  ['tritone-sub', /tritone/],
  ['secondary-dominants', /applied|secondary|tonicization/],
  ['pedal-intro', /pedal|vamp/],
  ['drop-two', /drop-two/],
  ['rootless-voicings', /rootless/],
  ['upper-structures', /upper-structure/],
  ['quartal-shapes', /quartal/],
  ['melody-on-top', /melody-on-top|common-top/],
  ['shell-voicings', /dominant-guides|guide-tone|omit-fifth|small-hand|bass-spacing/],
  ['backbeat-click', /backbeat|click|tempo|modulation|hemiola/],
  ['charleston-cell', /charleston/],
  ['swing-eighths', /swing|triplet|subdivision/],
  ['bossa-texture', /bossa/],
  ['anticipate-a-change', /pickup|offbeat|displacement|late-entry/],
  ['comping-space', /interlock|rest-space|attacks|unison/],
  ['enclosures', /enclosure|approach/],
  ['motif-development', /motif|motivic|augmentation|sequence|pentatonic/],
  ['blues-language', /blues-passing/],
  ['dorian-color', /dorian|mixolydian/],
  ['chord-tone-targets', /target|land-on|flat-nine|chord-tone/],
  ['trade-two-bars', /trading|call-and-response/],
  ['learn-a-head', /transcri|lick|head-out/],
  ['aaba-form', /bridge|aaba|abac|return|form|chorus/],
  ['twelve-bar-blues', /blues|quick-change/],
  ['turnaround', /turnaround/],
  ['tag-an-ending', /tag|final|second|coda/],
];
const firstTopics = {
  foundations: 'lead-sheet-symbols',
  harmony: 'major-cadence',
  voicings: 'shell-voicings',
  rhythm: 'comping-space',
  improvisation: 'chord-tone-targets',
  repertoire: 'read-and-arrange',
};
const legacyCache = new Map();
export function questionScore(q) {
  if (q.score)
    return {
      score: q.score,
      kind: q.scoreMode === 'listen' ? 'listen' : 'read',
      earTest: q.scoreMode === 'listen',
    };
  if (q.audio) return { score: q.audio, kind: 'listen' };
  if (legacyCache.has(q.id)) return legacyCache.get(q.id);
  let view;
  if (q.family === 'starting-check' && checkStudies.has(q.lesson)) {
    const score = checkStudies.get(q.lesson);
    view = { score, kind: 'read', title: score.title };
  } else {
    const symbols = [...q.prompt.matchAll(symbolPattern)].slice(0, 4);
    if (symbols.length) {
      const events = symbols.map(chordEvent);
      const score = { events, meter: '4/4', bpm: 80 };
      view = {
        score,
        kind: 'voicing',
        description: 'One piano voicing for each chord symbol in the question.',
      };
    } else {
      const lesson = byLesson.get(
        q.lesson || referenceGroups.find(([, re]) => re.test(q.id))?.[0] || firstTopics[q.track],
      );
      const full = lesson.example,
        events = [];
      let left = beatsPerBar(full) * 2;
      for (const e of full.events) {
        if (left <= 0.00001) break;
        events.push({ ...e, beats: Math.min(e.beats, left) });
        left -= e.beats;
      }
      view = {
        score: { ...full, events },
        kind: 'reference',
        title: full.title,
        description: 'Related example from the lesson “' + lesson.title + '”.',
      };
    }
  }
  legacyCache.set(q.id, view);
  return view;
}
