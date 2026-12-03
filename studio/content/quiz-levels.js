import { lessons } from './curriculum.js';

export const levelNames = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

function indexLevels(assignments) {
  const levels = new Map();
  for (const [level, ids] of Object.entries(assignments)) {
    for (const id of ids) levels.set(id, level);
  }
  return levels;
}

// Each lesson is graded by its playing or listening check. Beginners isolate one
// sound, reading convention, or short pattern. Intermediate players connect those
// skills through changes or across a form. Advanced checks require independence
// between parts, unfamiliar harmonic routes, or sustained rhythmic displacement.
const lessonLevels = indexLevels({
  beginner: [
    // Foundations
    'seventh-chords', 'intervals-by-ear', 'diatonic-family', 'inversions',
    'lead-sheet-symbols', 'transpose-a-cell', 'sing-then-find', 'grand-staff-landmarks',
    'accidentals-across-bars', 'ties-and-offbeat-rests', 'read-compound-duple',
    'read-interval-shapes', 'sight-read-by-landmarks', 'outer-ledger-registers',
    'measured-chord-releases', 'count-the-pickup-length', 'practice-from-the-arrival',
    'count-harmonic-rhythm', 'session-count-the-tacet', 'session-cut-time-pulse',
    'session-clear-the-pedal',
    // Jazz Harmony
    'major-cadence',
    // Piano Voicings
    'shell-voicings', 'melody-on-top', 'two-note-comping-budget',
    // Rhythm & Comping
    'swing-eighths', 'backbeat-click', 'charleston-cell', 'comping-space',
    'brush-ballad-comping', 'half-time-backbeat-switch', 'session-rhythm-guitar-releases',
    'session-drum-fill-cue',
    // Improvisation
    'chord-tone-targets', 'motif-development', 'trade-two-bars',
    'move-the-breath-inside-a-line', 'conversation-across-registers',
    'session-compare-solo-articulation',
    // Repertoire Workshop
    'twelve-bar-blues', 'learn-a-head', 'tag-an-ending', 'make-room-for-a-vocal',
    'first-and-second-endings',
  ],
  intermediate: [
    // Foundations
    'hear-the-inner-voice', 'separate-bass-and-melody-pulses', 'one-tune-three-textures',
    'read-the-sixteenth-grid', 'transpose-two-hand-cadences', 'shared-signature-tonic-test',
    'read-enharmonic-keys', 'session-read-fourth-quality', 'session-ds-to-coda',
    // Jazz Harmony
    'minor-cadence', 'secondary-dominants', 'tritone-sub', 'borrowed-minor-four', 'turnaround',
    'diminished-passing', 'melodic-minor-tonic', 'backdoor-cadence-map',
    'rhythm-changes-a-map', 'rhythm-changes-bridge-chain', 'chromatic-mediants-common-note',
    'minor-tonic-line-cliche', 'temporary-target-or-new-key', 'minor-blues-harmonic-map',
    'deceptive-and-direct-arrivals', 'phrygian-flat-two-pedal', 'augmented-fifth-connector',
    'neapolitan-before-the-dominant', 'lydian-dominant-seventh',
    'session-minor-six-or-half-diminished', 'session-cadential-six-four',
    // Piano Voicings
    'rootless-voicings', 'choose-an-extension', 'drop-two', 'quartal-shapes',
    'five-note-modal-stacks', 'suspended-dominant-voices', 'tenths-across-the-hands',
    'cluster-register-study', 'bebop-left-hand-shells', 'drop-three-harmony',
    'two-hand-trio-comping', 'ballad-staggered-arrival', 'make-the-altered-fifth-audible',
    'broken-tenth-reassignment', 'sixths-to-thirds-duet', 'approach-voicings-in-parallel',
    'session-split-third-blues', 'session-leave-the-horn-a-note',
    'session-root-melody-six-nine',
    // Rhythm & Comping
    'anticipate-a-change', 'bossa-texture', 'walking-bass', 'stride-bass-chord-leaps',
    'son-clave-piano', 'jazz-waltz-hemiola', 'five-beat-comping', 'second-line-big-four',
    'boogie-eight-in-the-bar', 'twelve-eight-shuffle', 'soul-jazz-plagal-answer',
    'funk-sixteenth-pockets', 'samba-surdo-to-keys', 'ensemble-kicks-and-cutoffs',
    'ragtime-two-step-offbeats', 'session-ride-skip', 'session-habanera-tresillo',
    'session-double-time-feel',
    // Improvisation
    'enclosures', 'blues-language', 'dorian-color', 'bebop-passing-tone',
    'bebop-pickup-and-cadence', 'pentatonic-interval-ladders', 'augment-a-solo-cell',
    'two-triad-vocabulary', 'blues-chorus-narrative', 'quote-a-fragment-of-your-own-line',
    'interval-rule-on-a-pedal', 'reuse-a-minor-cadence-target',
    'double-a-line-after-hearing-it', 'session-pitch-the-drum-call',
    'session-blues-double-stops', 'session-paraphrase-the-head',
    // Repertoire Workshop
    'aaba-form', 'read-and-arrange', 'pedal-intro', 'last-light-performance',
    'two-beat-to-four', 'reharmonize-the-same-melody', 'solo-to-trio-handoff',
    'rubato-to-pulse', 'transcribe-the-release', 'lantern-street-recital',
    'minor-blues-low-water', 'abac-the-typesetter', 'bridge-at-the-bandstand',
    'walking-ballad-breaths', 'leave-the-stop-time-break', 'interlude-vamp-exit-cue',
    'call-the-trumpet-cue', 'footbridge-waltz-performance', 'market-after-dark-performance',
    'session-window-seat-bossa', 'session-locksmith-blues', 'session-head-out-pickup',
    'session-dal-segno-to-coda', 'session-singers-new-key', 'set-newsprint', 'set-copper-wire',
    'set-last-train', 'set-three-postcards', 'set-paper-kite', 'set-night-ferry',
    'set-neon-steps', 'set-bill-bailey',
  ],
  advanced: [
    // Foundations
    'session-trace-a-voice-exchange',
    // Jazz Harmony
    'altered-dominant-voices', 'half-whole-dominant', 'major-third-key-centers',
    'common-tone-diminished-neighbors', 'soprano-pedal-reharmonization',
    'session-dameron-root-route', 'session-tonic-becomes-two', 'session-locrian-natural-two',
    'session-four-basses-one-diminished',
    // Piano Voicings
    'upper-structures', 'locked-hands-octaves', 'sixth-diminished-melody',
    'two-triads-polychord', 'common-melody-four-roots', 'project-the-middle-voice',
    'session-drop-two-and-four', 'session-harmonize-a-tenor-line',
    'session-minor-cadence-grip-shift',
    // Rhythm & Comping
    'seven-eighths-groups', 'displace-a-comping-riff', 'guajeo-chord-handoff',
    'six-eight-cross-rhythm', 'session-one-click-return',
    // Improvisation
    'guide-tone-counterpoint', 'side-slip-and-return', 'whole-tone-dominant',
    'fold-an-arpeggio-at-the-seventh', 'sequence-the-dominant-bridge',
    'four-notes-against-triplets', 'pentatonic-over-altered-dominant',
    'session-follow-the-bass-substitution', 'session-diminished-cell-rotation',
    // Repertoire Workshop
    'front-line-countermelody', 'session-shout-riff-and-punches', 'set-switchyard',
    'set-lantern-glass', 'set-blue-hour', 'set-clay-courtyard', 'set-northbound', 'set-avalon',
    // The curriculum's Advanced Studies collection is explicitly designated advanced.
    ...lessons.filter((lesson) => lesson.collection === 'advanced').map((lesson) => lesson.id),
  ],
});

for (const lesson of lessons) {
  if (lesson.collection === 'arranging' || lesson.collection === 'standards') lessonLevels.set(lesson.id, lesson.level);
}

// The original questions have no lesson link. Each family names one task and can
// recur in several keys or numbered listening examples.
const standaloneLevels = indexLevels({
  beginner: [
    // Foundations
    'foundations-one-key-change', 'foundations-slash-bass', 'foundations-add-nine',
    'foundations-adjacent-white-keys', 'foundations-enharmonic', 'foundations-suspended-third',
    'foundations-inversion-ear', 'foundations-octave-by-ear', 'foundations-thirds-stack',
    'foundations-relative-sixth', 'foundations-compound-interval',
    'foundations-triad-contrast', 'foundations-major-seventh', 'foundations-minor-symbol',
    'foundations-first-inversion', 'foundations-relative-minor', 'foundations-interval-ear',
    'foundations-quality-ear',
    // Jazz Harmony
    'harmony-blues-tonic', 'harmony-pedal', 'harmony-harmonic-rhythm', 'harmony-major-cadence',
    // Piano Voicings
    'voicings-left-hand-economy', 'voicings-bass-spacing', 'voicings-melody-on-top',
    'voicings-guide-tone-pair', 'voicings-small-hand', 'voicings-omit-fifth',
    'voicings-register-by-ear', 'voicings-dominant-guides',
    // Rhythm & Comping
    'rhythm-offbeat-tie', 'rhythm-swing-rate', 'rhythm-backbeat', 'rhythm-charleston',
    'rhythm-bossa-subdivision', 'rhythm-rest-space', 'rhythm-half-note-click',
    'rhythm-same-tempo-double', 'rhythm-late-entry', 'rhythm-audible-subdivision',
    'rhythm-pickup-count', 'rhythm-read-attacks', 'rhythm-displacement',
    'rhythm-one-click-bar', 'rhythm-waltz-click', 'rhythm-half-time-setting',
    'rhythm-eight-as-click', 'rhythm-dotted-quarter-click', 'rhythm-rhythmic-unison',
    // Improvisation
    'improvisation-motivic-rhythm', 'improvisation-augmentation',
    'improvisation-call-and-response', 'improvisation-single-note',
    'improvisation-blues-passing', 'improvisation-sequence-ear',
    'improvisation-chord-tone-solo', 'improvisation-learn-a-lick', 'improvisation-land-on-v',
    'improvisation-major-pentatonic', 'improvisation-motif-ear',
    // Repertoire Workshop
    'repertoire-head-out', 'repertoire-one-chorus', 'repertoire-aaba-bridge',
    'repertoire-abac', 'repertoire-jazz-blues-landmark', 'repertoire-first-second',
    'repertoire-trading-fours', 'repertoire-vamp', 'repertoire-tag', 'repertoire-lead-sheet',
    'repertoire-pickup-not-counted', 'repertoire-ensemble-countoff', 'repertoire-quick-change',
    'repertoire-form-ear',
  ],
  intermediate: [
    // Foundations
    'foundations-half-diminished-symbol', 'foundations-minor-major',
    'foundations-ninth-on-four',
    // Jazz Harmony
    'harmony-borrowed-flat-six', 'harmony-backdoor', 'harmony-suspended-dominant',
    'harmony-tonicization', 'harmony-passing-diminished', 'harmony-deceptive',
    'harmony-secondary-chain', 'harmony-minor-cadence', 'harmony-dominant-resolution-ear',
    'harmony-tritone-members', 'harmony-applied-to-vi', 'harmony-tritone-sub',
    'harmony-applied-to-v', 'harmony-cadence-ear',
    // Piano Voicings
    'voicings-drop-two', 'voicings-rootless-identity', 'voicings-quartal-test',
    'voicings-color-change', 'voicings-common-top', 'voicings-fingering-common-tone',
    'voicings-rootless-minor-nine', 'voicings-quartal-stack', 'voicings-raised-eleven',
    'voicings-thirteen-on-five', 'voicings-drop-two-inversion',
    // Rhythm & Comping
    'rhythm-quarter-triplet', 'rhythm-three-over-four', 'rhythm-comping-interlock',
    'rhythm-triplet-as-click', 'rhythm-trading-threes', 'rhythm-dotted-eighth-space',
    'rhythm-waltz-hemiola',
    // Improvisation
    'improvisation-short-enclosure', 'improvisation-transcribe-articulation',
    'improvisation-dorian-six', 'improvisation-target-through-change',
    'improvisation-flat-nine-resolution', 'improvisation-approach-vs-passing',
    'improvisation-enclosure', 'improvisation-dorian-target',
    'improvisation-mixolydian-fragment',
    // Repertoire Workshop
    'repertoire-ds-coda', 'repertoire-bridge-cycle', 'repertoire-final-turnaround',
    'repertoire-difference-between-charts', 'repertoire-landmark-return',
    'repertoire-blues-trading-top', 'repertoire-singer-transposition',
    'repertoire-turnaround-chart', 'repertoire-bridge-chart',
  ],
  advanced: [
    // Jazz Harmony
    'harmony-symmetric-dim',
    // Piano Voicings
    'voicings-upper-structure',
    // Rhythm & Comping
    'rhythm-metric-modulation',
  ],
});

// Some listening families change the material as well as the starting pitch.
const listeningLevels = indexLevels({
  beginner: [
    // These three cadences ask the listener to recognize I–IV–V.
    'harmony-cadence-ear-d-flat', 'harmony-cadence-ear-e', 'harmony-cadence-ear-b',
  ],
  intermediate: [
    // Hear a major sixth, minor seventh, or tritone among the simpler intervals.
    'foundations-interval-ear-e', 'foundations-interval-ear-f', 'foundations-interval-ear-g',
    // Hear the diminished fifth that distinguishes a half-diminished seventh.
    'foundations-quality-ear-e-flat', 'foundations-quality-ear-f-sharp', 'foundations-quality-ear-a',
  ],
});

export function lessonLevel(lesson) {
  const id = typeof lesson === 'string' ? lesson : lesson.id;
  return lessonLevels.get(id);
}

export function questionLevel(question) {
  if (question.lesson) return lessonLevel(question.lesson);

  const id = question.id;
  if (listeningLevels.has(id)) return listeningLevels.get(id);
  // The two-attack exercises introduce the grid. Denser patterns require tracking
  // three or four syncopated attacks after the count-in.
  if (/^rhythm-read-attacks-[34][a-h]$/.test(id)) return 'intermediate';

  const family = id.replace(/-(?:[a-g](?:-(?:flat|sharp))?|\d+[a-z]?)$/, '');
  return standaloneLevels.get(family);
}
