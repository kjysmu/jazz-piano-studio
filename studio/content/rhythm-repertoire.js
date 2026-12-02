// Original keyboard studies. The form and melody of “Last Light” refer to the
// curriculum's original eight-bar head. Rhythmic positions use quarter-note beats.
import { makeStudyQuestion } from './study-question.js';

export const rhythmRepertoire = [];

function ask(lesson, family, variant, prompt, choices, explanation, audio) {
  rhythmRepertoire.push(makeStudyQuestion({ lesson, family, variant, prompt, choices, explanation, audio }));
}

function rehearsal(lesson, scenarios) {
  for (const [variant, prompt, choices, explanation] of scenarios) {
    ask(lesson, 'rehearsal', variant, prompt, choices, explanation);
  }
}

function options(answer, alternatives) {
  return [answer, ...alternatives.filter((choice) => choice !== answer).slice(0, 3)];
}

function hit(notes, beats = 1) {
  return { notes: Array.isArray(notes) ? notes : [notes], beats };
}

function clip(bpm, events) {
  return { bpm, events };
}

const countIn = () => [hit(43), hit(43), hit(43), hit(43)];
const countNames = ['1', 'the and of 1', '2', 'the and of 2', '3', 'the and of 3', '4', 'the and of 4'];
const joinNotes = (notes) => notes.join('–');
const take = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

// Notes that start together share an event. The timeline always retains silence
// before a first attack and after a final attack where the exercise calls for it.
function onsets(length, attacks) {
  const times = new Map([[0, []]]);
  for (const [beat, notes] of attacks) {
    times.set(beat, [...(times.get(beat) || []), ...notes]);
  }
  const starts = [...times.keys()].sort((a, b) => a - b);
  return starts.map((start, i) => hit([...new Set(times.get(start))], (starts[i + 1] ?? length) - start));
}

const swing = 'swing-eighths';
rehearsal(swing, [
  ['restore-the-downbeat', 'Your offbeats sit nicely late, but each pair makes the metronome feel faster. Which adjustment keeps the later attack and restores the pulse?',
    ['Shorten the interval from the offbeat to the next beat', 'Lengthen both halves of the beat', 'Move every following downbeat later', 'Set the click to the offbeat and ignore the downbeats'],
    'A later second attack leaves less time before the next quarter. Tap the next quarter first, then fit the offbeat inside that fixed span.'],
  ['staccato-versus-placement', 'You copy a player’s short offbeat by releasing your key earlier. Your offbeat still starts too soon. What needs to move?',
    ['The instant the offbeat key goes down', 'Only the instant the offbeat key comes up', 'Only the volume of the next downbeat', 'The pitch of the preceding note'],
    'Attack and release are independent. Tap the recorded onsets first, then add their lengths.'],
  ['single-pitch-test', 'A new fingering makes it hard to tell if your swing placement matches a recording. Which trial best isolates the timing?',
    ['Tap the recorded onsets on one key while keeping the quarter pulse', 'Move the phrase to a more distant key on every repeat', 'Add a walking left hand while changing fingerings', 'Play only the accented pitches without counting'],
    'One key removes the changing finger pattern. You can compare the size of each gap before putting the melody back.'],
  ['missing-middle-triplet', 'In the triplet model, say “beat-trip-let.” You strike on “beat” and “let.” Which part can you silently mouth to keep the offbeat in place?',
    ['“trip,” the middle slot', '“let,” the last slot', 'The following “beat”', 'An extra fourth slot after “let”'],
    'Three equal slots fit in one beat. The first attack spans the first two slots and the short response starts on the third.'],
  ['read-the-feel-marking', 'Two adjacent printed eighths appear under a “medium swing” marking. Which rehearsal notation would make a rough triplet approximation audible?',
    ['Tie the first two eighth-triplet slots and play the third separately', 'Tie the last two triplet slots after a short first attack', 'Write two equal dotted eighths within one beat', 'Write two quarter notes inside the same beat'],
    'The tied slots make a longer first span and a shorter second span. Then refine the placement against the recording.'],
  ['foot-does-not-follow', 'In a swung line, your foot begins tapping each long and short note. What assignment gives the foot an independent job?',
    ['Tap equally spaced quarter notes under the line', 'Tap twice for each short note', 'Alternate a long and a short foot interval', 'Tap only when the melody changes pitch'],
    'A steady foot lets you feel the asymmetry of the notes against a regular pulse.']
]);

function dividedBeat(late, low, high) {
  const first = late ? 2 / 3 : 1 / 2;
  return [hit([43, low], first), hit(high, 1 - first)];
}

const divisionAnswers = ['Both beats are even', 'Only beat one is long–short', 'Only beat two is long–short', 'Both beats are long–short'];
[[false, false], [true, false], [false, true], [true, true]].forEach(([first, second], index) => {
  ask(swing, 'paired-beats', ['even-even', 'late-even', 'even-late', 'late-late'][index],
    `Timing duet ${take[index]} opens with four low count-in notes. Listen to the next two beats. Where does the higher offbeat sit later than halfway?`,
    options(divisionAnswers[index], divisionAnswers),
    `The first pair is ${first ? 'long–short' : 'even'} and the second is ${second ? 'long–short' : 'even'}. Repeat the clip and tap only the lower quarters.`,
    clip(82, [...countIn(), ...dividedBeat(first, 60, 67), ...dividedBeat(second, 62, 69), hit(43)]));
});

const comparisonAnswers = ['The second take has a later offbeat', 'The second take has an earlier offbeat', 'Both takes put the offbeat halfway', 'Both takes put the offbeat on the last triplet slot'];
[[false, true], [true, false], [false, false], [true, true]].forEach(([one, two], index) => {
  const lead = (late) => [...dividedBeat(late, 64, 67), ...dividedBeat(late, 65, 69), hit(72), hit([])];
  ask(swing, 'compare-two-takes', ['delay', 'advance', 'stay-even', 'stay-swung'][index],
    `Listen to swing comparison ${take[index]}. The same three-beat phrase is played twice, with a beat of silence between takes. What happens to the offbeats?`,
    options(comparisonAnswers[index], comparisonAnswers),
    `Keep counting through the silence. The opening take divides each pair ${one ? 'long–short' : 'evenly'} and the repeat divides it ${two ? 'long–short' : 'evenly'}.`,
    clip(86, [...lead(one), ...lead(two)]));
});

for (const [tempo, first, short] of [[60, 667, 333], [80, 500, 250], [100, 400, 200], [120, 333, 167]]) {
  const beat = Math.round(60000 / tempo);
  ask(swing, 'measured-offbeat', `tempo-${tempo}`,
    `At ${tempo} quarter notes per minute, you place the offbeat on the last triplet subdivision. Approximately how many milliseconds remain from that offbeat to the next quarter?`,
    [short, first, Math.round(beat / 2), beat].map((ms) => `${ms} ms`),
    `One quarter lasts about ${beat} ms. The offbeat leaves one of three equal slots, about ${short} ms, before the next tap.`);
}

const backbeat = 'backbeat-click';
rehearsal(backbeat, [
  ['start-between-clicks', 'You have just identified beat 4 on a two-and-four click. Where should the first bass root of the next bar enter?',
    ['One quarter after that click', 'Exactly on that click', 'Two quarters after that click', 'On the next click and a further quarter later'],
    'Beat 1 lies halfway between the click on 4 and the next click on 2. Sing “four, one, two” before playing.'],
  ['wrong-phase', 'The click speed is correct, but your recording has clicks under every low root on 1 and every chord on 3. What will realign the drill?',
    ['Shift your counted starting point by one quarter beat', 'Halve the click speed again', 'Play all bass roots an octave higher', 'Double the number of bars between changes'],
    'Spacing and phase are separate. Your clicks are two quarters apart but sit on 1 and 3. Reassign one click to 2 and count forward.'],
  ['silent-chord', 'A chord normally marks beat 3 between the two clicks, but the chart gives that chord a rest. How do you place the following click?',
    ['Keep counting the silent 3 and hear the click as 4', 'Restart the measure on the next click', 'Promote the click to beat 3', 'Wait for the chord before counting another beat'],
    'An instrumental rest still occupies time. Say the missing count at the same pace as the played notes.'],
  ['late-right-hand', 'A high click lands correctly on beat 2, but your beat-3 chord crowds the following click on 4. Which distance should you practise?',
    ['One quarter from click 2 to the chord, then one quarter to click 4', 'A full two beats from click 2 to the chord', 'A triplet eighth from the chord to click 4', 'A whole bar between the two clicks'],
    'Beat 3 bisects the two-click span. Play only 2–3–4 until the two intervals match.'],
  ['recover-after-fill', 'A drum fill covers your usual beat-4 click. The bass player clearly lands the next bar on 1. Where should your next expected click fall?',
    ['On beat 2, one quarter after the bass entry', 'On that bass entry itself', 'On beat 3, two quarters after the bass entry', 'Only on beat 4 of the next bar'],
    'Count forward from a reliable arrival. With the click on 2 and 4, the first click after beat 1 is a single quarter away.']
]);

const beatPairs = [[1, 3], [2, 4], [1, 4], [2, 3]];
const beatPairNames = beatPairs.map(([a, b]) => `Beats ${a} and ${b}`);
beatPairs.forEach((pair, index) => {
  const bar = [1, 2, 3, 4].map((n) => hit(pair.includes(n) ? [43, 84] : 43));
  ask(backbeat, 'click-phase', `beats-${pair.join('-')}`,
    `Metronome alignment ${take[index]} begins with four low count-in beats. Which two counts receive the much higher clicks in the next two bars?`,
    options(beatPairNames[index], beatPairNames),
    `The bass marks every quarter. Counting from the first beat after the count-in puts the high clicks on ${pair.join(' and ')} each time.`,
    clip(98, [...countIn(), ...bar, ...bar]));
});

const clickPlaces = ['Bar 1, beat 2', 'Bar 1, beat 4', 'Bar 2, beat 2', 'Bar 2, beat 4'];
[1, 3, 5, 7].forEach((missing, index) => {
  const bars = Array.from({ length: 8 }, (_, i) => hit(i % 2 && i !== missing ? [43, 84] : 43));
  ask(backbeat, 'missing-click', `bar-${Math.floor(missing / 4) + 1}-beat-${missing % 4 + 1}`,
    `Dropout exercise ${take[index]} has a four-note low count-in and two bars of low quarters. One high click from the two-and-four pattern is missing. Where?`,
    options(clickPlaces[index], clickPlaces),
    `Tap 2 and 4 through both bars. Your tap at ${clickPlaces[index].toLowerCase()} meets a low note alone.`,
    clip(103, [...countIn(), ...bars]));
});

for (const [bars, bpm] of [[2, 72], [3, 90], [4, 120], [6, 144], [8, 160]]) {
  const clicks = bars * 2;
  const seconds = Number((bars * 4 * 60 / bpm).toFixed(1));
  ask(backbeat, 'count-the-phrase', `bars-${bars}-tempo-${bpm}`,
    `A ${bars}-bar phrase in 4/4 at quarter = ${bpm} has a click on 2 and 4. Which rehearsal log gives both its click count and duration?`,
    [`${clicks} clicks in ${seconds} seconds`, `${bars} clicks in ${seconds} seconds`, `${clicks} clicks in ${seconds * 2} seconds`, `${4 * bars} clicks in ${seconds} seconds`],
    `There are two clicks and four quarter beats per bar. ${4 * bars} quarters at ${bpm} per minute take about ${seconds} seconds.`);
}

const charleston = 'charleston-cell';
rehearsal(charleston, [
  ['release-before-three', 'Your second Charleston chord is correctly placed, but the drummer cannot hear the empty half of the bar. Which edit directly opens beats 3 and 4?',
    ['Release the second chord before beat 3 and lift the sustain pedal', 'Delay the next downbeat by half a beat', 'Repeat the same voicing on beat 3', 'Make the first chord an octave lower'],
    'An accurate offbeat still needs a release. Practise the second attack with a clean cutoff before 3, then count two silent beats.'],
  ['one-hand-counts', 'The second attack keeps snapping to beat 3 when you add the left hand. Which preparatory exercise places it just ahead of 3?',
    ['Tap the quarters with one hand and clap the late offbeat of 2 with the other', 'Tap both hands together on 1 and 3', 'Stop counting immediately after beat 2', 'Enter the second chord on the next metronome beat'],
    'Feeling 3 underneath an independently placed offbeat prevents the two from collapsing into one attack.'],
  ['two-chords-one-cell', 'A chart moves from F7 to B♭7 at the next barline. Both attacks of the current bar are marked F7. When does the voicing change?',
    ['On the first hit of the following bar', 'On the existing bar’s offbeat of 2', 'On beat 3 of the existing bar', 'Between the first and second attacks of the existing bar'],
    'The two-attack rhythm belongs to one bar of F7. The harmonic boundary remains at the following downbeat.'],
  ['leave-fill-room', 'The drummer has a fill on beats 3 and 4. Which one-bar piano response retains the basic Charleston attacks and clears that fill?',
    ['Short hits on 1 and the and of 2, then silence', 'Hits on 1 and 3 held through 4', 'Hits on 2 and the and of 4', 'A continuous roll starting on the and of 2'],
    'Both characteristic attacks occur before the fill starts. Their releases keep the second half of the measure open.']
]);

function gridLocation(slot) {
  return `${countNames[slot % 8]}${slot >= 8 ? ' of the next bar' : ''}`;
}
const pairText = (start) => `${gridLocation(start)} + ${gridLocation(start + 3)}`;
for (const shift of [1, 2, 3, 4, 5, 6, 7]) {
  const alt = [0, 1, 2, 3, 4, 5, 6, 7].filter((n) => n !== shift).sort((a, b) => Math.abs(a - shift) - Math.abs(b - shift));
  ask(charleston, 'move-both-attacks', `delay-${shift}-eighths`,
    `A two-hit cell falls on 1 and the and of 2 on a straight-eighth grid. Delay the entire cell by ${shift} eighth${shift === 1 ? '' : 's'} without wrapping it early. Which two locations should you mark?`,
    [pairText(shift), ...alt.slice(0, 3).map(pairText)],
    `Count every eighth from the original downbeat. The shifted first attack falls on ${gridLocation(shift)} and the second is still three eighths later on ${gridLocation(shift + 3)}.`);
}

const editAnswers = ['Only the first hit moves later', 'Only the second hit moves later', 'Both hits move later', 'Neither hit moves'];
const quarterPulses = [0, 1, 2, 3].map((time) => [time, [43]]);
[[0.5, 1.5], [0, 2.5], [0.5, 2], [0, 1.5]].forEach(([a, b], index) => {
  const cell = (first, last) => onsets(4, [...quarterPulses, [first, [65, 69]], [last, [65, 69]]]);
  ask(charleston, 'cell-edits', ['move-first', 'move-second', 'move-both', 'repeat'][index],
    `Cell comparison ${take[index]} uses low quarters and two high hits per bar. After the count-in, how do the high hits in bar two differ from bar one?`,
    options(editAnswers[index], editAnswers),
    `The first bar has hits on 1 and the and of 2. The second has them on ${countNames[a * 2]} and ${countNames[b * 2]}. Tap the two patterns back to back.`,
    clip(90, [...countIn(), ...cell(0, 1.5), ...cell(a, b)]));
});

for (const [offbeat, release, gap] of [[1, 2, 2], [1, 3, 1], [2, 3, 1], [2, 3.5, 0.5]]) {
  const slot = countNames[offbeat * 2 + 1];
  ask(charleston, 'space-after-release', `offbeat-${offbeat + 1}-release-slot-${release * 2}`,
    `A two-hit comping variation has its second attack on ${slot}. Release exactly on ${countNames[release * 2]}. How much silence follows before the next bar of 4/4?`,
    options(`${gap} quarter beat${gap === 1 ? '' : 's'}`, ['0.5 quarter beats', '1 quarter beat', '1.5 quarter beats', '2 quarter beats', '2.5 quarter beats']),
    `Count from the release on ${countNames[release * 2]} to the next 1. There are ${gap} quarter beats left after the key comes up.`);
}

const anticipate = 'anticipate-a-change';
rehearsal(anticipate, [
  ['bass-stays-on-one', 'You move both hands an eighth early and the band can no longer hear the bass downbeat. Which revision keeps the intended anticipation?',
    ['Play the incoming upper shell early and move the bass on 1', 'Move the incoming bass even earlier', 'Play the outgoing shell early and omit the new bass', 'Delay both hands until beat 2'],
    'The contrast comes from two different entrances. The upper notes announce the change and the new bass confirms its barline.'],
  ['listen-for-new-third', 'Over Dm7 you want to suggest G7 before the bass player reaches G. F is common to both. Which note should join F to announce the change?',
    ['B natural', 'C natural', 'D natural', 'A natural'],
    'F can mean the third of Dm7 or the seventh of G7. B identifies the incoming dominant’s major third.'],
  ['repeated-outgoing-chord', 'You replay the old chord on the and of 4 and switch harmony with the bass on 1. A teacher hears a rhythmic accent but no harmonic anticipation. What would produce one?',
    ['Give the offbeat the incoming harmony', 'Strike the old chord louder on that offbeat', 'Double the outgoing bass in octaves', 'Keep the outgoing notes sounding longer after 1'],
    'A harmonic anticipation uses forthcoming material. The offbeat placement alone only establishes a rhythmic accent.'],
  ['ensemble-cue', 'A singer sustains a note that clashes with your proposed early chord. The arrangement asks for a clear change exactly on the downbeat here. Which entrance fits?',
    ['Wait for the downbeat at this change', 'Insert the full new chord a beat earlier', 'Move both the singer and bassist to your offbeat', 'Keep the old chord for the entire next bar'],
    'Listen to the melody through the barline. Anticipation is a choice, and this particular entrance belongs with the written downbeat.']
]);

const shellPairs = ['B–F', 'E–B♭', 'A–E♭', 'D–A♭', 'F♯–C', 'G–D♭', 'D♭–G♭', 'F–C'];
for (const [old, next, pair, third, seventh] of [
  ['Dm7', 'G7', 'B–F', 'B', 'F'], ['Gm7', 'C7', 'E–B♭', 'E', 'B♭'],
  ['Cm7', 'F7', 'A–E♭', 'A', 'E♭'], ['Fm7', 'B♭7', 'D–A♭', 'D', 'A♭'],
  ['Am7', 'D7', 'F♯–C', 'F♯', 'C'], ['B♭m7', 'E♭7', 'G–D♭', 'G', 'D♭']
]) {
  const slug = ['Dm7', 'Gm7', 'Cm7', 'Fm7', 'Am7', 'B♭m7'].indexOf(old);
  ask(anticipate, 'incoming-guide-tones', ['g', 'c', 'f', 'b-flat', 'd', 'e-flat'][slug],
    `Over the last eighth of ${old}, you want the third and seventh of the upcoming ${next} before its bass arrives. Which pair do you strike?`,
    options(pair, shellPairs), `The third of ${next} is ${third} and its minor seventh is ${seventh}. Try the pair alone on the offbeat and enter with the new root on beat 1.`);
}

const earlyAnswers = ['Only the G7 shell arrives early', 'Only the Cmaj7 shell arrives early', 'Both incoming shells arrive early', 'Both shells first arrive with their new bass'];
[[true, false], [false, true], [true, true], [false, false]].forEach(([v, one], index) => {
  const timed = (current, nextShell, early) => early ? [hit(current, 3.5), hit(nextShell, 0.5)] : [hit(current, 4)];
  ask(anticipate, 'listen-to-the-barline', ['first-early', 'second-early', 'both-early', 'neither-early'][index],
    `Barline study ${take[index]} gives four low count-in beats, then Dm7, G7 and Cmaj7. Listen for an upper chord just ahead of a new bass. Which change anticipates?`,
    options(earlyAnswers[index], earlyAnswers),
    `Listen for B–F before the G bass and E–B before the C bass. Here the G7 shell ${v ? 'precedes' : 'starts with'} G and the Cmaj7 shell ${one ? 'precedes' : 'starts with'} C.`,
    clip(100, [...countIn(), ...timed([50, 65, 72], [65, 71], v), ...timed([43, 65, 71], [64, 71], one), hit([48, 64, 71], 2)]));
});

for (const [label, beats, ahead, answer, slug] of [
  ['4/4', 4, 'one even eighth', 'The and of 4', 'four-even-eighth'], ['3/4', 3, 'one even eighth', 'The and of 3', 'three-even-eighth'],
  ['4/4', 4, 'one quarter', 'Beat 4', 'four-quarter'], ['3/4', 3, 'one quarter', 'Beat 3', 'three-quarter'],
  ['4/4', 4, 'one sixteenth', 'The final sixteenth of beat 4', 'four-sixteenth']
]) {
  ask(anticipate, 'mark-the-early-entry', slug,
    `In ${label}, the bass changes on the next 1. Where should you write an upper chord that enters ${ahead} before that bass?`,
    options(answer, ['The and of 4', 'The and of 3', 'Beat 4', 'Beat 3', 'The final sixteenth of beat 4', 'Beat 1 of the next bar']),
    `Count all ${beats} quarters of the outgoing bar. From the following 1, step back by ${ahead} to reach the required attack.`);
}

const bossa = 'bossa-texture';
rehearsal(bossa, [
  ['independent-roots', 'You can tap the bossa upper rhythm alone, but the low fifth follows every offbeat when you add bass. Which reduced version targets the problem?',
    ['Play the bass on 1 and 3 while tapping the upper attacks on your leg', 'Strike both hands together on every upper attack', 'Play the bass only on the and of 4', 'Swing the upper part until the hands line up'],
    'Externalizing one part lets you feel two separate jobs. Add the upper pitches once the low pulses stay on their assigned counts.'],
  ['gentle-offbeats', 'Your note placement is even, yet each upper chord masks the bass. Which first change preserves the written rhythm?',
    ['Soften and shorten the upper chord attacks', 'Delay every bass note by an eighth', 'Turn all eighths into triplets', 'Add an extra upper attack on every bass note'],
    'Touch and release can separate the registers while keeping the same attack grid. Listen to the bass alone and restore the upper part quietly.'],
  ['final-hit-variation', 'You replace the second bar’s final upper chord with a rest. What must remain steady for the two-bar groove to loop as written?',
    ['The next bass root on the following 1', 'An extra compensating chord before beat 1', 'The previous fifth through the entire new bar', 'A tempo reset after each silence'],
    'Count the rest as part of the second bar. The next root still opens the next two-bar cycle.'],
  ['ensemble-bass', 'A bassist takes over the root-and-fifth part you used in solo practice. The duo wants a lighter version of the same groove. Which part can the piano retain?',
    ['The syncopated upper shells on their existing even grid', 'A louder duplicate of every bass attack in the same octave', 'Only new walking quarters in the lowest octave', 'A sustained bass cluster that obscures the fifths'],
    'The exercise separates two layers. Once another player provides the bass layer, the piano can keep the upper rhythm and hear how it sits.']
]);

const bossaCoincidence = ['Both 1 and 3', 'Only 1', 'Only 3', 'Neither 1 nor 3'];
const bossaPatterns = [[0, 1.5, 2, 3.5], [0, 1.5, 2.5], [0.5, 2, 3], [0.5, 1.5, 2.5, 3.5]];
bossaPatterns.forEach((pattern, index) => {
  const groove = onsets(4, [[0, [48]], [2, [43]], ...pattern.map((at) => [at, [63, 70]])]);
  ask(bossa, 'hear-the-interlock', ['both', 'one', 'three', 'neither'][index],
    `Bossa hand study ${take[index]} gives four low count-in quarters, then repeats a bar. On which of the two bass attacks do the upper notes strike at the same instant?`,
    options(bossaCoincidence[index], bossaCoincidence),
    `The bass plays 1 and 3. The upper attacks land on ${pattern.map((n) => countNames[2 * n]).join(', ')}. Compare those attack lists with your hands on separate knees.`,
    clip(92, [...countIn(), ...groove, ...groove]));
});

const bassPlans = [
  ['Cm7', 'F7', 'C–G–F–C'], ['Dm7', 'G7', 'D–A–G–D'], ['Fm7', 'B♭7', 'F–C–B♭–F'],
  ['B♭m7', 'E♭7', 'B♭–F–E♭–B♭'], ['Em7', 'A7', 'E–B–A–E'], ['Gm7', 'C7', 'G–D–C–G']
];
bassPlans.forEach(([first, second, bass], index) => {
  const [a, b, c, d] = bass.split('–');
  ask(bossa, 'root-fifth-plan', ['c-f', 'd-g', 'f-b-flat', 'b-flat-e-flat', 'e-a', 'g-c'][index],
    `For this two-bar bossa exercise, play root on 1 and fifth on 3 in both bars. Your chart is ${first} | ${second}. Which four low notes fit in order?`,
    [bass, joinNotes([a, c, c, b]), joinNotes([b, a, d, c]), joinNotes([a, b, b, c])],
    `In ${first}, alternate ${a} and ${b}. The new root is ${c} and its fifth is ${d}. Let the right hand syncopate over that slow outline.`);
});

const handAnswers = ['Bass alone', 'Upper chord alone', 'Both hands together', 'Neither hand'];
for (const [slot, upper, slug] of [[0, [1, 3, 4], 'bass-alone'], [3, [0, 3, 7], 'offbeat-chord'], [4, [1, 4, 6], 'paired-attack'], [5, [0, 3, 6], 'empty-eighth'], [6, [1, 3, 6], 'upper-four']]) {
  const low = slot === 0 || slot === 4, high = upper.includes(slot);
  const answer = low && high ? handAnswers[2] : low ? handAnswers[0] : high ? handAnswers[1] : handAnswers[3];
  ask(bossa, 'read-two-layers', slug,
    `A low root and fifth attack on 1 and 3. The upper chords attack on ${upper.map((s) => countNames[s]).join(', ')}. Which layer attacks on ${countNames[slot]}?`,
    options(answer, handAnswers), `Locate ${countNames[slot]} in each part. The bass ${low ? 'has' : 'has no'} attack there and the upper part ${high ? 'does' : 'does not'}. Follow starts even if a previous note still rings.`);
}

const walking = 'walking-bass';
rehearsal(walking, [
  ['write-in-reverse', 'You like your first three bass notes but repeatedly miss the new root. Which two notes would you practise by themselves?',
    ['The outgoing beat 4 and the incoming beat 1', 'Beats 1 and 2 of the outgoing bar', 'Beats 2 and 3 of the incoming bar', 'Two roots at the start of the rehearsal'],
    'The connection across the barline is the difficult motion. Sing the target first and approach it from a neighboring key.'],
  ['walk-under-rest', 'The right hand rests in bar 4 of a written walking-bass exercise. What should the left hand do if the chart still calls for four quarters?',
    ['Keep its four bass attacks and the next downbeat in time', 'Rest until the right hand returns', 'Compress the four notes into two beats', 'Play the next bar’s root on beat 3'],
    'The bass supplies continuous pulse beneath the melody. Count the empty right-hand measure while maintaining independent quarters.'],
  ['wrong-octave', 'A chart asks for a descending semitone into B♭2. You played a B3 before it and the bass makes a big leap. Which revision gives the intended motion?',
    ['Play B2 immediately before B♭2', 'Play B♭3 before B♭2', 'Play A2 before B♭2', 'Play C3 before B♭2'],
    'Letter names alone do not specify the interval at the keyboard. B2 is the adjacent key immediately above B♭2.'],
  ['preserve-four-quarters', 'You add a chromatic neighbor to the end of a bar that already contains four quarters. Which edit keeps a quarter-note walking line and lands on time?',
    ['Replace the old beat-4 note with the neighbor', 'Append a fifth quarter and shift the next root', 'Hold beat 4 for two beats', 'Drop beat 1 of the following measure'],
    'Use the existing fourth beat for the approach. The target remains the first quarter of the next measure.'],
  ['stagger-the-practice', 'A right-hand hit on beat 2 makes you skip the second walking note. Which reduced exercise tests just that coordination?',
    ['Loop four bass quarters on one pitch and add the shell only on 2', 'Play the shell on every right-hand eighth', 'Stop the left hand whenever the shell enters', 'Change the key on every beat while slowing the pulse'],
    'A repeated bass pitch removes the navigation problem. Restore the moving notes once both hands can share beat 2.']
]);

for (const [root, approach, direction, other, slug] of [
  ['G', 'F♯', 'below', ['F', 'G♯', 'A'], 'g-below'], ['C', 'D♭', 'above', ['D', 'B', 'B♭'], 'c-above'],
  ['F', 'E', 'below', ['E♭', 'G♭', 'G'], 'f-below'], ['B♭', 'B', 'above', ['C', 'A', 'A♭'], 'b-flat-above'],
  ['A', 'B♭', 'above', ['B', 'G♯', 'G'], 'a-above'], ['D', 'C♯', 'below', ['C', 'E♭', 'E'], 'd-below'],
  ['E♭', 'E', 'above', ['F', 'D', 'D♭'], 'e-flat-above']
]) {
  ask(walking, 'chromatic-arrival', slug,
    `The new root is ${root}. To approach it by one semitone from ${direction}, which pitch class goes on beat 4 of the previous bar?`,
    [approach, ...other], `Find ${root} first, then press the key immediately ${direction} it. Play ${approach}–${root} in the same area of the keyboard on counts 4–1.`);
}

const approachNames = ['Up a semitone', 'Down a semitone', 'Up a whole step', 'Down a whole step'];
for (const [index, [from, to, line, interval]] of [
  [47, 48, [41, 45, 43], 0], [50, 49, [46, 53, 51], 1], [48, 50, [43, 47, 45], 2], [48, 46, [41, 45, 43], 3]
].entries()) {
  ask(walking, 'last-two-bass-notes', ['rise-half', 'fall-half', 'rise-whole', 'fall-whole'][index],
    `Bass run ${take[index]} has four walking quarters and one longer arrival. How does beat 4 move to that final low note?`,
    options(approachNames[interval], approachNames),
    `Hum just the last two bass notes. The destination is ${Math.abs(to - from)} piano-key step${Math.abs(to - from) > 1 ? 's' : ''} ${to > from ? 'above' : 'below'} the preceding note.`,
    clip(100, [...line, from, to].map((pitch, i) => hit(pitch, i === 4 ? 2 : 1))));
}

for (const [chord, outline, fifth, approach, destination, distractors, slug] of [
  ['Gm7', 'G–B♭', 'D', 'B', 'C', ['C', 'E', 'F♯'], 'g-minor'],
  ['C7', 'C–E', 'G', 'E', 'F', ['F', 'A', 'B'], 'c-dominant'],
  ['Fm7', 'F–A♭', 'C', 'A', 'B♭', ['B♭', 'D', 'E'], 'f-minor'],
  ['B♭7', 'B♭–D', 'F', 'D', 'E♭', ['E♭', 'G', 'A'], 'b-flat-dominant']
]) {
  ask(walking, 'outline-then-approach', slug,
    `Build this ${chord} walk as root, third, fifth, approach. You have ${outline}–?–${approach} leading into ${destination}. Which note completes beat 3?`,
    [fifth, ...distractors], `The chord’s fifth is ${fifth}. Beat 3 outlines ${chord} and beat 4 aims at ${destination}.`);
}

const comping = 'comping-space';
rehearsal(comping, [
  ['keep-the-last-syllable', 'A singer is holding the final syllable very softly. Your fill has the right notes but buries the release. Which revision lets the syllable finish?',
    ['Move the fill after the audible release and play it more lightly', 'Double the singer in the same octave at full volume', 'Begin the fill on the syllable’s first consonant', 'Sustain a loud chord through the breath'],
    'Endings include the tail of a sound. Listen through the release, then size the answer to the available breath.'],
  ['new-phrase-early', 'You planned a four-note answer, but the soloist starts the next phrase after your first note. How can you keep the exchange clear?',
    ['Let the first note stand and release before the new phrase develops', 'Play the other three notes louder to finish the plan', 'Mark a new downbeat for the soloist', 'Double the new phrase before hearing its contour'],
    'An answer can change length in real time. One well-placed note already completes a response.'],
  ['two-compers', 'The guitarist has already answered a phrase in the same middle register where you planned a chord. The drummer requests a single response in that space. What can you do?',
    ['Leave this response to the guitarist and listen for the next opening', 'Play another simultaneous middle-register answer', 'Play the same attack an octave lower and much louder', 'Add a fill throughout the next horn entrance'],
    'The guitar has supplied the requested answer. Silence preserves the contrast and an opening for a later piano response.'],
  ['test-the-balance', 'On playback, a single piano response reads as loudly as the phrase it follows. The direction calls for an understated answer. Which change can you test first?',
    ['Record the same attack with a lighter touch', 'Use the same touch and add a top octave', 'Add a second response in the same register', 'Lengthen the answer under the next phrase'],
    'Keep timing and notes fixed while changing level. A second take will tell you whether balance alone solves the problem.'],
  ['full-bar-rest', 'The trio agrees to give a drum break one complete bar of silence from piano, including the downbeat. How can the pianist stay ready?',
    ['Silently count the four beats and hear the next chord before re-entry', 'Play soft rehearsal chords on 1 and 3', 'Suspend the measure count until the fill ends', 'Move the next piano entry to the drummer’s loudest accent'],
    'The form keeps running during the break. Internal counting preserves the full space and places the re-entry on its agreed beat.']
]);

const answerPlaces = ['With the first solo note', 'With the last solo note', 'On the first beat after the solo releases', 'After one complete empty beat following the solo'];
[0, 1, 2, 3].forEach((slot, index) => {
  const bar = [0, 1, 2, 3].map((i) => hit([...(i < 2 ? [i === 0 ? 76 : 72] : []), ...(i === slot ? [53, 57, 64] : [])]));
  ask(comping, 'hear-the-response', ['with-first', 'with-last', 'at-release', 'after-breath'][index],
    `Conversation ${take[index]} opens with four low count-in beats. The short solo has two high quarter notes. When does the single lower chord attack?`,
    options(answerPlaces[index], answerPlaces),
    `The high notes occupy beats 1 and 2. The answer attacks on beat ${slot + 1}. Count all four beats, including silence after the solo.`,
    clip(83, [...countIn(), ...bar]));
});

for (const [end, next, offered, expected, slug] of [
  ['2', '4', ['2', 'the and of 1', '4', '1'], '2', 'two-beat-window'],
  ['3', '4', ['3', 'the and of 2', '4', '2'], '3', 'one-beat-window'],
  ['the and of 2', '3', ['the and of 2', '2', '3', 'the and of 3'], 'the and of 2', 'half-beat-window'],
  ['the and of 3', 'the and of 4', ['the and of 3', '3', 'the and of 4', '2'], 'the and of 3', 'offbeat-window'],
  ['4', '1 of the following bar', ['4', '3', 'the and of 3', '1 of the following bar'], '4', 'end-of-bar']
]) {
  ask(comping, 'first-open-count', slug,
    `A solo line releases exactly on ${end}, and its next phrase starts on ${next}. You want the first possible piano attack in the gap. Which count should you mark?`,
    offered, `The gap begins at the release on ${expected}. Place the attack there and give it a length that clears the next entrance on ${next}.`);
}

for (const [floor, cap, answer, wrong, slug] of [
  ['C4', 'G3', 'C3–E3–G3', ['C3–G3–C4', 'E3–G3–B3', 'C4–E4–G4'], 'under-c'],
  ['A4', 'E4', 'A3–C4–E4', ['A3–E4–A4', 'C4–E4–G4', 'A4–C5–E5'], 'under-a'],
  ['F4', 'C4', 'F3–A3–C4', ['F3–C4–F4', 'A3–C4–E4', 'F4–A4–C5'], 'under-f'],
  ['D4', 'A3', 'D3–F3–A3', ['D3–A3–D4', 'F3–A3–C4', 'D4–F4–A4'], 'under-d']
]) {
  ask(comping, 'register-budget', slug,
    `The soloist’s phrase sits at ${floor} and above. The arranger asks for a piano answer with its highest note no higher than ${cap}. Which voicing fits this register?`,
    [answer, ...wrong], `Read the top pitch of each low-to-high voicing. ${answer} finishes at ${cap}, leaving the requested space under the solo.`);
}

const blues = 'twelve-bar-blues';
rehearsal(blues, [
  ['false-top', 'In the lesson’s basic F blues, F7 returns after two B♭7 bars. A bandmate calls this the new chorus. Which landmark tells you where you actually are?',
    ['This is bar 7, with the C7 of bar 9 still ahead', 'This is bar 1 after a six-bar chorus', 'This is bar 9 and the turnaround is over', 'This is an eight-bar bridge beginning on IV'],
    'The tonic occurs inside the chorus too. The first two IV bars are 5 and 6, so that return to tonic is bar 7.'],
  ['keep-the-form-on-silence', 'The group leaves bars 9–12 of a twelve-bar blues silent before the head returns. How should you prepare the head entrance?',
    ['Count a full four-bar phrase and hear the next bar 1', 'Wait for four silent beats and begin the head', 'Count one extra twelve-bar chorus', 'Restart as soon as the decay of bar 8 disappears'],
    'A four-bar break occupies sixteen quarter beats in 4/4. The silent phrase completes the chorus on schedule.'],
  ['turnaround-under-voice', 'The singer asks to stop at the tonic in the final bar of the lesson’s F blues. Which chord in the usual repeating version should the pianist revise?',
    ['The C7 in bar 12', 'The B♭7 in bar 5', 'The F7 in bar 1', 'The C7 in bar 9'],
    'The closing C7 normally propels the next F7. A final F replaces that last turnaround chord and gives the singer a resting place.'],
  ['four-bar-calls', 'You design one call for the opening phrase and another for the second four-bar phrase of a blues. Give each call a pickup on beat 4 of the preceding measure. Where is the second call’s pickup?',
    ['Beat 4 of bar 4', 'Beat 4 of bar 5', 'Beat 1 of bar 5', 'Beat 4 of bar 8'],
    'The second phrase opens at bar 5. Its one-beat pickup belongs to bar 4 and leads into that new phrase.'],
  ['quick-change-confusion', 'A quick-change blues moves to IV in bar 2 and back to I in bar 3. Your partner treats that early IV as bar 5. How can you demonstrate the difference?',
    ['Count bars 1–5 aloud through the early excursion and the scheduled IV at 5', 'Omit all bars between the first IV and bar 5', 'Move the end of the chorus to bar 9', 'Treat every IV chord as a new phrase regardless of position'],
    'The early visit to IV changes the opening harmony. The normal four-bar phrase boundary and bar-5 landmark can still follow.']
]);

const bluesMap = ['F7', 'F7', 'F7', 'F7', 'B♭7', 'B♭7', 'F7', 'F7', 'C7', 'B♭7', 'F7', 'C7'];
const bluesShell = { F7: [41, 57, 63], 'B♭7': [46, 56, 62], C7: [48, 58, 64] };
const bluesWindows = [3, 4, 5, 7, 8, 9, 10, 11];
const chordWindow = (bar) => [0, 1, 2].map((i) => bluesMap[(bar - 1 + i) % 12]);
bluesWindows.forEach((start, index) => {
  const passage = chordWindow(start);
  const alternatives = bluesWindows.filter((n) => joinNotes(chordWindow(n)) !== joinNotes(passage));
  const labels = [start, ...[0, 2, 4].map((n) => alternatives[(index + n) % alternatives.length])].map((n) => `Bar ${n}`);
  ask(blues, 'hear-the-map', `start-bar-${start}`,
    `F-blues map excerpt ${take[index]} gives an F reference, then three chords, one per chart bar. The chart reads F F F F | B♭ B♭ F F | C B♭ F C (all sevenths). At which bar does the excerpt start?`,
    labels, `The bass and shells outline ${passage.join(' → ')}. Trace those roots from bar ${start} on the chart, continuing at the top when necessary.`,
    clip(108, [hit(53), hit([]), ...passage.map((symbol) => hit(bluesShell[symbol], 2))]));
});

for (const [total, landmark, slug] of [[17, 'the second chorus’s bar 5', 'second-iv'], [21, 'the second chorus’s bar 9', 'second-v'], [25, 'the third chorus’s bar 1', 'third-top'], [31, 'the third chorus’s bar 7', 'third-return'], [36, 'the third chorus’s bar 12', 'third-turn']]) {
  ask(blues, 'continuous-bar-counter', slug,
    `The recorder numbers bars continuously from the first bar of a twelve-bar blues. Its counter now reads ${total}. Which landmark have you reached?`,
    options(landmark, ['the second chorus’s bar 5', 'the second chorus’s bar 9', 'the third chorus’s bar 1', 'the third chorus’s bar 7', 'the third chorus’s bar 12']),
    `Every twelve measures completes a chorus. Count off ${Math.floor((total - 1) / 12) * 12} earlier measures, then locate bar ${(total - 1) % 12 + 1} in the current chorus.`);
}

for (const [slug, prompt, choices, reason] of [
  ['home-on-eleven', 'A B♭ blues uses V7, IV7, I7 and V7 in its last four bars. You hear E♭ in the bass on bar 10. Which two roots finish the chart?', ['B♭ then F', 'F then B♭', 'E♭ then B♭', 'C then F'], 'Bar 11 returns to the B♭ tonic. The last bar uses F, the dominant root, to point back to the next chorus.'],
  ['replace-nine-and-ten', 'In an F jazz-blues arrangement, bars 9 and 10 use ii–V into F in bar 11. Which two chart symbols replace the basic version’s C7 and B♭7?', ['Gm7 and C7', 'B♭7 and F7', 'Dm7 and G7', 'Am7 and D7'], 'The ii of F is Gm7 and its V is C7. These two measures still occupy the first half of the final four-bar phrase.'],
  ['harmonic-rhythm-in-twelve', 'In a blues, bar 12 is split between ii on beats 1–2 and V on beats 3–4. Where does the new chorus’s I enter if the form stays twelve bars?', ['On the downbeat just after that split bar', 'On beat 3 of bar 12', 'One extra two-beat bar after the V', 'On beat 2 of the next bar'], 'Two chord symbols share the same four-beat measure. Counting two harmonic events as two full bars would lengthen the form.'],
  ['two-bars-of-iv', 'In an E♭ blues, the middle phrase is two bars of IV7 followed by two of I7. Which roots belong on the four successive downbeats?', ['A♭–A♭–E♭–E♭', 'A♭–E♭–A♭–E♭', 'B♭–B♭–A♭–A♭', 'E♭–E♭–A♭–A♭'], 'IV in E♭ is A♭. Two full measures pass on that root before the E♭ return in bars 7 and 8.']
]) {
  ask(blues, 'trace-a-blues-chart', slug, prompt, choices, reason);
}

const aaba = 'aaba-form';
rehearsal(aaba, [
  ['double-a', 'Both opening A sections use the same changes. You have just played the opening melody twice through its eighth bar. Which bass note in the study announces the next section?',
    ['D, beginning the D7 bridge', 'B♭, beginning a third opening A in succession', 'C, beginning the tonic', 'G, beginning the final cadence of A3'],
    'Count the two full A statements before the bridge. This study changes color to D7 at bar 17.'],
  ['last-a-cadence', 'The final A begins like the earlier ones, but the arrangement calls for a settled end at bar 32. Which two last bars do you play in the lesson study?',
    ['One bar of F7 followed by one bar of B♭maj7', 'Two bars of F7 with no tonic', 'Two bars of D7', 'One bar of Gm7 followed by one bar of D7'],
    'The first A endings leave two bars of F7. The final A shortens that dominant to one bar and reserves bar 32 for the tonic.'],
  ['bridge-fill', 'A drum fill begins on beat 1 of bar 24 and occupies the full measure. The pianist wants to cue the final A. Where is the clean entrance?',
    ['The following downbeat, global bar 25', 'Beat 3 of bar 24', 'The downbeat of bar 26', 'The start of bar 33'],
    'Bar 24 is the bridge’s eighth measure. The next 1 belongs to the final A.'],
  ['rehearse-join', 'You can play the A and B sections separately, but habit brings you to B♭ after the second A. Which short loop trains this particular join?',
    ['The last two bars of A2 into the first two bars of B', 'The first four bars of A1 only', 'The middle four bars of B only', 'The last two bars of A3 into silence'],
    'The failure is at the change of section. Practise the familiar F7 ending turning into the contrasting D7 bridge.'],
  ['introduction-offset', 'There is a separate four-bar intro before an eight-bars-per-section AABA head. What rehearsal bar on a continuous counter starts the bridge?',
    ['21', '17', '20', '25'],
    'The intro takes bars 1–4, then A1 and A2 take sixteen more bars. The first bridge chord occupies recording bar 21.']
]);

const formSections = ['A1', 'A2', 'bridge', 'final A'];
for (const [bar, others] of [[7, [8, 9, 17]], [10, [2, 11, 18]], [16, [8, 15, 24]], [19, [3, 11, 20]], [24, [8, 16, 32]], [26, [2, 18, 27]]]) {
  const local = (n) => `${formSections[Math.floor((n - 1) / 8)]}, local bar ${(n - 1) % 8 + 1}`;
  ask(aaba, 'section-location', `bar-${bar}`,
    `A thirty-two-bar AABA head uses eight bars per section. At global bar ${bar}, which section and local measure should you write on the chart?`,
    [bar, ...others].map(local), `The sections start at 1, 9, 17 and 25. Counting from the latest entrance gives ${local(bar)}.`);
}

const bridgeChords = ['D7', 'G7', 'C7', 'F7', 'B♭maj7'];
const bridgeNotes = [[50, 54, 60], [43, 53, 59], [48, 52, 58], [41, 51, 57], [46, 57, 62]];
const bridgePairs = bridgeChords.slice(0, 4).map((chord, i) => `${chord} → ${bridgeChords[i + 1]}`);
bridgePairs.forEach((pair, i) => {
  ask(aaba, 'bridge-by-ear', ['d-to-g', 'g-to-c', 'c-to-f', 'f-to-home'][i],
    `Bridge fragment ${take[i]} opens with a B♭ reference pitch. Hear the two chords after the pause. Which transition from the B♭-major AABA study is playing?`,
    options(pair, bridgePairs),
    `The lower line moves from ${bridgeChords[i].replace(/maj7|7/, '')} to ${bridgeChords[i + 1].replace(/maj7|7/, '')}. The last link of this chain lands on a major-seventh chord. The earlier links join two dominants.`,
    clip(96, [hit(46, 1.5), hit([], 0.5), hit(bridgeNotes[i], 2), hit(bridgeNotes[i + 1], 2)]));
});

for (const [start, next, count] of [[1, 9, 8], [12, 17, 5], [19, 25, 6], [29, 33, 4]]) {
  ask(aaba, 'bars-until-cue', `from-${start}-to-${next}`,
    `You are about to play beat 1 of global bar ${start} in AABA. Counting that entire bar, how many complete measures will pass before the downbeat of bar ${next}${next === 33 ? ', the next chorus' : ''}?`,
    [count, count + 1, count - 1, count + 2].map((n) => `${n} bars`),
    `The bars you actually play before the cue are ${start} through ${next - 1}. Subtract the starting bar number from the arrival number to get ${count} measures.`);
}

const head = 'learn-a-head';
rehearsal(head, [
  ['recorded-introduction', 'You started copying the first sounds on a recording, then discovered they were a free introduction. Which listening pass will locate the head?',
    ['Follow a whole statement and mark where the recurring main melody enters', 'Assume every recording starts the written theme on its first sound', 'Start transcribing only the final cymbal hit', 'Pick an arbitrary downbeat before the band settles'],
    'An introduction can use different material, tempo or length. Listen for the composed melody that returns as a theme.'],
  ['rhythm-before-pitch', 'You can sing the pitches of a head but enter early after its long note every time. What would you transcribe on a separate pass?',
    ['The attack and release positions against a tapped pulse', 'Only the key signature', 'Only the chord extensions behind the long note', 'A different fingering for the opening note'],
    'A rhythm-only pass exposes the length of the note and the gap before its successor. Fit the known pitches to that timing.'],
  ['keep-anchor', 'You have a reference pitch and can sing the end of a phrase, but the middle is fuzzy. Which keyboard check narrows the search most directly?',
    ['Locate the first and last phrase notes, then sing the route between them', 'Play random full chords over the recording', 'Retune the instrument so every guess matches', 'Transcribe the accompaniment before finding either endpoint'],
    'Two reliable anchors constrain the contour and intervals. Add a small interior fragment and compare the entire phrase again.'],
  ['two-performances', 'One recording ornaments a head heavily and another plays it plainly. You need a first-pass melody for rehearsal. Which comparison is most useful?',
    ['Listen for phrase beginnings, landing notes and rhythms shared by both takes', 'Copy only the longest flourish from each recording', 'Average the tempos and ignore pitch', 'Treat every improvised fill as a new composed section'],
    'Shared anchors reveal the tune through different interpretations. You can learn a chosen ornament after establishing the basic phrase.'],
  ['practice-with-room', 'Your keyboard echo covers the recording so completely that you cannot compare your version. Which loop design gives you a listening test?',
    ['Play the model, leave an equally long silent answer space, then replay it', 'Play your echo louder at exactly the same time as the model', 'Remove all rests and run both phrases together at double speed', 'Change key each time the model comes back'],
    'Alternating model and response makes your own rhythm and ending audible and gives you a fresh comparison on the next repeat.']
]);

const melodyTonic = 58;
const melodyNames = { 58: 'B♭', 60: 'C', 62: 'D', 63: 'E♭', 65: 'F', 67: 'G', 69: 'A', 70: 'B♭' };
const headPhrases = [
  [65, 67, 63, 62], [62, 65, 63, 60], [60, 63, 65, 67],
  [67, 65, 62, 65], [63, 62, 60, 58], [69, 67, 63, 62]
];
const anchorNames = headPhrases.map((phrase) => `${melodyNames[phrase[0]]} to ${melodyNames[phrase.at(-1)]}`);
headPhrases.forEach((phrase, index) => {
  ask(head, 'hear-the-anchors', ['f-d', 'd-c', 'c-g', 'g-f', 'e-flat-b-flat', 'a-d'][index],
    `Head fragment ${take[index]} opens with B♭ as a reference. After the pause, sing the four-note tune. What are its opening and closing notes?`,
    options(anchorNames[index], anchorNames),
    `The tune is ${joinNotes(phrase.map((n) => melodyNames[n]))}. Sing only the two endpoints against the B♭ cue, then restore the middle.`,
    clip(85, [hit(melodyTonic, 1.5), hit([], 0.5), ...phrase.map((p, i) => hit(p, [1, 0.5, 0.5, 2][i]))]));
});

const echoChoices = ['The last pitch is different', 'The two middle pitches have traded places', 'The first pitch is repeated once before the line continues', 'The first two note lengths are exchanged'];
const sungModel = [hit(65), hit(67, 0.5), hit(63, 0.5), hit(62, 2)];
[
  [hit(65), hit(67, 0.5), hit(63, 0.5), hit(60, 2)],
  [hit(65), hit(63, 0.5), hit(67, 0.5), hit(62, 2)],
  [hit(65, 0.5), hit(65, 0.5), hit(67, 0.5), hit(63, 0.5), hit(62, 2)],
  [hit(65, 0.5), hit(67), hit(63, 0.5), hit(62, 2)]
].forEach((echo, i) => {
  const feedback = ['The model lands on D and the echo lands a whole tone lower on C.', 'The model rises to G before E♭. The echo puts E♭ before G.', 'Two shorter Fs occupy the time the model gave to one opening F.', 'Both versions contain F–G–E♭–D. Listen to the shorter first F and longer G in the echo.'];
  ask(head, 'audit-the-echo', ['landing-note', 'inner-order', 'repeated-onset', 'rhythmic-values'][i],
    `Transcription check ${take[i]} plays a model and a student echo separated by two quiet beats. Which single edit describes the echo?`,
    options(echoChoices[i], echoChoices), feedback[i],
    clip(85, [...sungModel, hit([], 2), ...echo]));
});

for (const [duration, start, answer, distractors, slug] of [
  ['a half note', 'beat 1', 'Beat 3', ['Beat 2', 'Beat 4', 'The and of 2'], 'half-from-one'],
  ['a dotted quarter', 'beat 2', 'The and of 3', ['Beat 3', 'The and of 2', 'Beat 4'], 'dotted-from-two'],
  ['an eighth note', 'the and of 4', 'Beat 1 of the following bar', ['Beat 4', 'The and of 1 of the following bar', 'Beat 2 of the following bar'], 'pickup-eighth'],
  ['three quarters tied together', 'beat 3', 'Beat 2 of the following bar', ['Beat 1 of the following bar', 'Beat 4', 'Beat 3 of the following bar'], 'tied-over-barline']
]) {
  ask(head, 'measure-a-held-note', slug,
    `Your 4/4 transcription has ${duration} beginning on ${start}. The next note starts at the exact release. On what count should you place its attack?`,
    [answer, ...distractors], `Tap steady quarters from ${start} for ${duration}. The release and the next attack meet on ${answer.toLowerCase()}.`);
}

const arrange = 'read-and-arrange';
rehearsal(arrange, [
  ['uncover-the-tune', 'A listener can follow the chords of your solo arrangement but cannot hum the head. Which pair of layers should you record first to locate the problem?',
    ['Melody and a bass root for each chord', 'Two middle voices without the top note', 'A walking bass doubled in octaves', 'Only the sustain-pedal changes'],
    'Melody and bass expose the written line and its harmonic frame. Add one inner voice at a time while listening for the tune.'],
  ['ninth-under-finger', 'In the E♭ lead-sheet study, bar 3 ends on G above Fm7. You are tempted to “correct” the melody to F. Which treatment preserves the chart?',
    ['Hold G on top and hear it as the ninth of Fm7', 'Move G to F because extensions cannot be melody notes', 'Move the bass to G and discard Fm7', 'Replace the G with the chord’s seventh'],
    'F–A♭–C–E♭ is the seventh chord. G is its ninth and is part of the composed line.'],
  ['protect-top-note', 'A pretty inner-voice fill rises above the melody and becomes the loudest line. Which revision preserves the fill’s contour and restores the head as the highest voice?',
    ['Move the fill down an octave where it stays under the melody', 'Transpose only the final melody note down an octave', 'Double the entire fill above the original', 'Put the fill in the bass and remove the melody'],
    'Changing register can preserve an inner idea while returning the top voice to the tune. Recheck the spacing and touch after moving it.'],
  ['first-pass-variation', 'The band requests the written eight melody notes on pass one and a rhythmic variation on pass two of the four-bar chart. Where can you introduce that variation?',
    ['After all four original bars have sounded', 'Before the first melody note', 'Only after eight additional choruses', 'In place of both notes of the first bar on pass one'],
    'A complete first statement gives the listener a reference and makes the second pass’s change audible.'],
  ['make-the-cadence', 'The four printed bars end on B♭7. You are arranging a final tonic bar in E♭ and want the melody to finish on its major third. What should the two outer voices be?',
    ['E♭ bass under G melody', 'B♭ bass under D melody', 'E♭ bass under G♭ melody', 'F bass under A♭ melody'],
    'The tonic root is E♭ and its major third is G. The outer voices state the intended key and melodic arrival directly.']
]);

const arrangement = [
  { symbol: 'E♭maj7', root: 51, shell: [55, 62], third: 'G', seventh: 'D', melody: [67, 70], names: ['G', 'B♭'], roles: ['major third', 'perfect fifth'] },
  { symbol: 'Cm7', root: 48, shell: [51, 58], third: 'E♭', seventh: 'B♭', melody: [67, 63], names: ['G', 'E♭'], roles: ['perfect fifth', 'minor third'] },
  { symbol: 'Fm7', root: 41, shell: [56, 63], third: 'A♭', seventh: 'E♭', melody: [68, 67], names: ['A♭', 'G'], roles: ['minor third', 'major ninth'] },
  { symbol: 'B♭7', root: 46, shell: [56, 62], third: 'D', seventh: 'A♭', melody: [65, 62], names: ['F', 'D'], roles: ['perfect fifth', 'major third'] }
];
const roles = ['major third', 'minor third', 'perfect fifth', 'major ninth', 'minor seventh'];
const topLabels = arrangement.map((bar) => joinNotes(bar.names));
for (const [barIndex, bar] of arrangement.entries()) {
  for (const [half, name] of bar.names.entries()) {
    ask(arrange, 'melody-and-symbol', `bar-${barIndex + 1}-half-${half + 1}`,
      `In bar ${barIndex + 1} of the E♭ arrangement, the ${half ? 'second' : 'first'} half-note melody pitch is ${name} over ${bar.symbol}. How does that pitch relate to the root?`,
      options(bar.roles[half], roles), `The chord’s third is ${bar.third} and its seventh is ${bar.seventh}. In this melody, ${name} supplies the ${bar.roles[half]} of ${bar.symbol}.`);
  }
  ask(arrange, 'extract-the-top-line', `bar-${barIndex + 1}`,
    `Arranging ear study ${take[barIndex]} sounds an E♭ reference and two piano voicings from the four-bar study. Which two-note line do you hear on top?`,
    options(topLabels[barIndex], topLabels),
    `The top of the first voicing is ${bar.names[0]}, then ${bar.names[1]}. Tap the two half notes and sing them above the held idea of ${bar.symbol}.`,
    clip(78, [hit(63), hit([]), ...bar.melody.map((top) => hit([...new Set([bar.root, ...bar.shell.filter((n) => n < top), top])], 2))]));

  const guideNames = arrangement.map(({ third, seventh }) => `${third} and ${seventh}`);
  ask(arrange, 'supply-inner-guides', `bar-${barIndex + 1}`,
    `The bass already supplies ${bar.symbol.replace(/maj7|m7|7/, '')} in chart bar ${barIndex + 1}. Which two inner pitches give the third and seventh of ${bar.symbol}?`,
    options(guideNames[barIndex], guideNames), `${bar.third} supplies the third and ${bar.seventh} supplies the seventh. Choose octaves that leave both notes underneath the written melody.`);
}

const pedal = 'pedal-intro';
rehearsal(pedal, [
  ['slash-chord-bass', 'The intro sheet alternates B♭/C with C. Your left hand plays B♭ then C and the pedal effect disappears. How should you read the slash?',
    ['Keep C in the bass while the upper triads change', 'Play the first named note as the bass every time', 'Omit the bass for every slash chord', 'Hold B♭ in both bass bars'],
    'In B♭/C the note after the slash supplies the bass. C remains the low reference under both upper chords.'],
  ['repeat-without-pedal', 'You lift the sustain pedal to clear the upper harmonies between bars. Which bass technique will still give a pedal-point effect?',
    ['Rearticulate the same low pitch under each new harmony', 'Change bass roots with each upper triad', 'Alternate the low pitch with its tritone every bar', 'Play only the upper triads and vary the deepest note'],
    'A pedal point may repeat as well as sustain. Its pitch continuity links the changing harmonies even with a clean instrumental pedal.'],
  ['one-bar-too-many', 'The singer expects four bars of intro and a pickup inside bar 4. You play four complete bars, then a separate pickup bar. How do you align the entrance?',
    ['Fit the pickup into the end of the fourth bar', 'Add another pickup bar before bar 4', 'Shorten the head’s first bar instead', 'Move the singer’s pickup into the final chorus'],
    'Measure the pickup backward from the first downbeat of the head. Its time belongs inside the agreed intro.'],
  ['anticipate-the-tonic', 'In the F study, the last C triad contains E. What single upper-voice motion most plainly voices the leading tone resolving to the new tonic?',
    ['E rising to F', 'E falling to D', 'G rising to A', 'C falling to B♭'],
    'E sits a semitone below F and is the third of the C dominant harmony. Let the bass arrive on F as that inner voice resolves.'],
  ['steady-intro', 'Your four-bar pedal intro establishes F clearly, yet the rhythm section cannot tell when to enter. Which rehearsal change provides the missing information?',
    ['Give four measured bars at the tune’s tempo and place the pickup predictably', 'Add more upper extensions but keep the tempo free', 'Repeat the pedal an unannounced number of times', 'Land on the tonic before choosing a pulse'],
    'Key, pulse and entry are distinct cues. A measured span gives the other players a shared downbeat to aim for.']
]);

for (const [key, bass, iv, v, alternatives, slug] of [
  ['F', 'C', 'B♭', 'C', ['F', 'B♭', 'G'], 'f'], ['B♭', 'F', 'E♭', 'F', ['B♭', 'E♭', 'C'], 'b-flat'],
  ['C', 'G', 'F', 'G', ['C', 'F', 'D'], 'c'], ['E♭', 'B♭', 'A♭', 'B♭', ['E♭', 'A♭', 'F'], 'e-flat'],
  ['G', 'D', 'C', 'D', ['G', 'C', 'A'], 'g'], ['D', 'A', 'G', 'A', ['D', 'G', 'E'], 'd']
]) {
  ask(pedal, 'transpose-the-pedal', slug,
    `Move the dominant-pedal intro into ${key} major. The upper triads alternate ${iv} and ${v}. Which low pitch should remain under both before the head arrives on ${key}?`,
    [bass, ...alternatives], `Count up a perfect fifth from ${key} to ${bass}. Hold or repeat that fifth while the upper part alternates IV and V, then resolve the bass to ${key}.`);
}

const layerChanges = ['Only the low note changes', 'Only the upper triad changes', 'Both layers change', 'Both layers repeat unchanged'];
[[true, false], [false, true], [true, true], [false, false]].forEach(([low, upper], i) => {
  const first = [48, 65, 70, 74];
  const next = [low ? 43 : 48, ...(upper ? [64, 67, 72] : first.slice(1))];
  ask(pedal, 'isolate-the-pedal', ['bass-moves', 'upper-moves', 'both-move', 'neither-moves'][i],
    `Intro texture ${take[i]} has two block chords. Sing the deepest note first, then listen to the upper shape. Which layers change pitch between the chords?`,
    options(layerChanges[i], layerChanges),
    `The bass ${low ? 'falls from C to G' : 'repeats C'} while the upper triad ${upper ? 'changes from B♭ to C' : 'repeats B♭'}. Listen again with one hand shadowing each layer.`,
    clip(84, [hit(first, 2), hit(next, 2)]));
});

for (const [meter, duration, entry, alternatives, slug] of [
  ['4/4', 'one beat', 'Beat 4', ['Beat 3', 'The and of 4', 'Beat 1'], 'four-one'],
  ['4/4', 'one and a half beats', 'The and of 3', ['Beat 3', 'The and of 4', 'Beat 4'], 'four-dotted'],
  ['3/4', 'one beat', 'Beat 3', ['Beat 2', 'The and of 3', 'Beat 1'], 'three-one'],
  ['3/4', 'two beats', 'Beat 2', ['Beat 3', 'The and of 2', 'Beat 1'], 'three-two'],
  ['4/4', 'half a beat', 'The and of 4', ['Beat 4', 'The and of 3', 'Beat 3'], 'four-eighth']
]) {
  ask(pedal, 'fit-the-pickup', slug,
    `The final intro bar is in ${meter}. The pickup lasts ${duration} and finishes exactly on the first head downbeat. Where in the intro bar should the pickup enter?`,
    [entry, ...alternatives], `Count backward ${duration} from the head’s beat 1. ${entry} of the last intro bar leaves exactly that much time before the downbeat.`);
}

const tag = 'tag-an-ending';
rehearsal(tag, [
  ['distinguish-two-tonics', 'Both passes of your F-major tag reach F. Which first-pass decision makes a repeat audible before anyone has to count another chorus?',
    ['Move from the first F through D7 into Gm7', 'Hold both F arrivals to a complete stop', 'Replace the first F with silence for an unknown length', 'Jump from the first F to the tune’s bridge'],
    'D7 points at Gm7, the start of the cadential fragment. Reserve the longer tonic and shared release for the ending.'],
  ['mark-added-bars', 'The last two chart bars already appear in the head. The leader asks for those two bars “once more” and then an immediate cutoff. How many bars does the arrangement add?',
    ['Two additional bars', 'Four additional bars', 'One additional bar', 'A new full chorus'],
    'The printed statement has already sounded. One additional pass through a two-bar fragment adds precisely two measures.'],
  ['leftover-resonance', 'The band releases together, but your piano continues ringing beyond the marked cutoff. Which two releases need coordinating?',
    ['The keys and the sustain pedal', 'The bassist’s attack and your first tag chord', 'Your left-hand attack and the drummer’s count-in', 'The final melody attack and the initial key signature'],
    'The damper pedal can keep released keys sounding. Test the last chord alone and coordinate fingers and foot at the cutoff.'],
  ['fermata-and-cue', 'A fermata replaces a metered last chord in rehearsal. The director wants the whole quartet to end together. What should the players agree on?',
    ['Who gives the release cue and how everyone will see or hear it', 'How many extra unsignaled choruses each player may take', 'Which player will ignore the cutoff', 'Why the tempo must double at the ending'],
    'A fermata can outlast the written pulse. A named cue gives that flexible duration one shared ending.'],
  ['open-final-touch', 'Your chart asks for an F6/9 final chord with no seventh. Which pitch would introduce a seventh if added to F–A–C–D–G?',
    ['E', 'A', 'D', 'G'],
    'E is the major seventh above F. The specified color already has major third, fifth, sixth and ninth.']
]);

for (const [key, ii, restart, leading, other, slug] of [
  ['F', 'Gm7', 'D7', 'F♯', ['C7', 'G7', 'F7'], 'f'], ['C', 'Dm7', 'A7', 'C♯', ['G7', 'D7', 'C7'], 'c'],
  ['B♭', 'Cm7', 'G7', 'B', ['F7', 'C7', 'B♭7'], 'b-flat'], ['E♭', 'Fm7', 'C7', 'E', ['B♭7', 'F7', 'E♭7'], 'e-flat'],
  ['G', 'Am7', 'E7', 'G♯', ['D7', 'A7', 'G7'], 'g'], ['A♭', 'B♭m7', 'F7', 'A', ['E♭7', 'B♭7', 'A♭7'], 'a-flat']
]) {
  ask(tag, 'turn-back-to-two', slug,
    `Your tag in ${key} major re-enters its ii–V on ${ii}. Which dominant seventh on the first pass aims directly at that return to ii?`,
    [restart, ...other], `${restart} is V of ${ii}. Its major third, ${leading}, lies a semitone below the returning chord’s root.`);
}

const tagOptions = ['Only the first arrival restarts', 'Only the second arrival restarts', 'Both arrivals restart', 'Neither arrival restarts'];
[[true, false], [false, true], [true, true], [false, false]].forEach(([first, second], i) => {
  const fragment = (restart) => [
    hit([43, 53, 58]), hit([48, 52, 58]),
    ...(restart ? [hit([41, 57, 64]), hit([50, 54, 60]), hit([43, 53, 58], 2)] : [hit([41, 57, 62, 67], 4)])
  ];
  ask(tag, 'hear-the-restart', ['only-first', 'only-second', 'both', 'neither'][i],
    `Ending comparison ${take[i]} contains two takes separated by two silent beats. Listen after each first F tonic. Which take continues through D7 to Gm7 instead of leaving the tonic in place?`,
    options(tagOptions[i], tagOptions),
    `In the first take the F ${first ? 'gives way to D and G in the bass' : 'remains the final bass'}. In the second it ${second ? 'moves through D to G' : 'holds through the ending'}.`,
    clip(91, [...fragment(first), hit([], 2), ...fragment(second)]));
});

for (const [key, pair, alternatives, slug] of [
  ['C', 'A and D', ['A and B', 'G and D', 'A♭ and D'], 'c'], ['F', 'D and G', ['D and E', 'C and G', 'D♭ and G'], 'f'],
  ['B♭', 'G and C', ['G and A', 'F and C', 'G♭ and C'], 'b-flat'], ['E♭', 'C and F', ['C and D', 'B♭ and F', 'C♭ and F'], 'e-flat'],
  ['G', 'E and A', ['E and F♯', 'D and A', 'E♭ and A'], 'g']
]) {
  ask(tag, 'color-the-final-tonic', slug,
    `The last bar already has a ${key}-major triad. To voice the sixth and ninth specified in ${key}6/9, which two pitch classes should you add?`,
    [pair, ...alternatives], `Count up the major scale to degrees 6 and 2 (9). In ${key} those additions are ${pair}. Spread them across the hands for a clear final chord.`);
}

const lastLight = 'last-light-performance';
rehearsal(lastLight, [
  ['retain-the-f-sharp', 'In “Last Light,” your bar-2 melody ends on F natural and the D dominant loses its bite. Which written pitch should meet the D7?',
    ['F♯, the major third of D7', 'F natural, a minor third above the root', 'E♭, a lowered ninth above the root', 'G, a fourth above the root'],
    'The head spells E then F♯ in bar 2. Singing F♯ up to the G that opens bar 3 makes the secondary dominant audible.'],
  ['bar-six-color', 'A collaborator plays E natural on the first half of bar 6 of “Last Light.” The chart says D7♭9 and the head calls for that altered color. Which change restores the written melody?',
    ['Lower E to E♭', 'Raise E to F♯', 'Keep E and lower the bass to D♭', 'Remove the second half of the measure'],
    'D’s natural ninth is E. The lowered ninth is E♭ and the second half of the written melody settles on D.'],
  ['solo-to-head', 'Your trio is ready to end the eight-bar solo chorus of “Last Light.” Which melodic cue most clearly restates the beginning of the out-head?',
    ['A then C over Fmaj7', 'E♭ then D over D7♭9', 'B♭ then G over Gm7–C7', 'E then F♯ over Am7–D7'],
    'All four pairs occur in the piece. The opening bar specifically states A–C over the tonic major seventh.'],
  ['reduce-when-lost', 'During a solo-piano take you lose the written chord split in bar 7. Which reduction preserves enough information to practise that bar?',
    ['G bass with B♭ melody for two beats, then C bass with G melody for two', 'A bass with C melody for four beats', 'D bass with E♭ melody for the entire bar', 'F bass with A melody through both final bars'],
    'The seventh bar divides into Gm7 and C7. The two outer-voice pairs retain the head and both changes before you add inner notes.'],
  ['intentional-release', 'On the final out-head, the last F6/9 dies away while the players seem ready for another repeat. Which rehearsal direction makes this the agreed end?',
    ['Sustain the final tonic for the chosen length and coordinate a release', 'Add the bar-2 D7 automatically after the final F', 'Jump to bar 5 as soon as any note decays', 'Repeat the bridge of an unrelated form'],
    'The arrangement ends on its third eight-bar pass. A planned hold and cutoff distinguish the ending from the middle chorus.'],
  ['solo-anchor', 'You are building a three-note solo motif for “Last Light.” Which two-note link preserves the important bar-2 to bar-3 arrival even if the rest of the motif changes?',
    ['F♯ on D7 reaching G on Gm7', 'F natural on D7 reaching A on Gm7', 'A on C7 reaching E♭ on D7♭9', 'B on Gm7 reaching F♯ on C7'],
    'F♯ gives the secondary dominant its third and rises a semitone into the goal root. Other parts of the motif can vary freely around that connection.']
]);

const lightBars = [
  { symbols: 'Fmaj7', pitches: [69, 72], bass: [41, 41], noteNames: 'A–C' },
  { symbols: 'Am7–D7', pitches: [76, 78], bass: [45, 50], noteNames: 'E–F♯' },
  { symbols: 'Gm7', pitches: [67, 70], bass: [43, 43], noteNames: 'G–B♭' },
  { symbols: 'C7', pitches: [69, 67], bass: [48, 48], noteNames: 'A–G' },
  { symbols: 'Am7', pitches: [72, 76], bass: [45, 45], noteNames: 'C–E' },
  { symbols: 'D7♭9', pitches: [75, 74], bass: [50, 50], noteNames: 'E♭–D' },
  { symbols: 'Gm7–C7', pitches: [70, 67], bass: [43, 48], noteNames: 'B♭–G' },
  { symbols: 'F6/9', pitches: [69, 77], bass: [41, 41], noteNames: 'A–F' }
];
const lightMelodies = lightBars.map((bar) => bar.noteNames);
for (const [i, bar] of lightBars.entries()) {
  ask(lastLight, 'sing-a-bar', `bar-${i + 1}`,
    `“Last Light” listening take ${take[i]} opens with reference F, then a measure of bass and melody. Which two pitches form the upper line of that measure?`,
    options(bar.noteNames, lightMelodies.filter((_, j) => j !== i).sort((a, b) => Number(b.startsWith(bar.noteNames[0])) - Number(a.startsWith(bar.noteNames[0])))),
    `The upper notes are ${bar.noteNames} in chart bar ${i + 1}, over ${bar.symbols}. Echo the pair after the clip and use the opening F to check your pitch.`,
    clip(84, [hit(65), hit([]), ...bar.pitches.map((n, half) => hit([bar.bass[half], n], 2))]));
}

for (const [globalBar, chartBar, chorus, slug] of [
  [8, 8, 'opening head', 'end-head'], [10, 2, 'solo', 'solo-dominant'], [14, 6, 'solo', 'solo-altered'],
  [16, 8, 'solo', 'solo-final'], [19, 3, 'out-head', 'out-head-two'], [23, 7, 'out-head', 'out-head-cadence']
]) {
  const symbol = lightBars[chartBar - 1].symbols;
  const good = `${chorus}, chart bar ${chartBar} (${symbol})`;
  const otherChorus = chorus === 'solo' ? 'out-head' : 'solo';
  const wrongBar = chartBar % 8 + 1;
  ask(lastLight, 'three-chorus-take', slug,
    `Record eight bars of the “Last Light” head, eight of solo and eight of out-head. A counter starting at 1 reaches ${globalBar}. Which chorus and harmony belong there?`,
    [good, `${otherChorus}, chart bar ${chartBar} (${symbol})`, `${chorus}, chart bar ${wrongBar} (${lightBars[wrongBar - 1].symbols})`, `${otherChorus}, chart bar ${wrongBar} (${lightBars[wrongBar - 1].symbols})`],
    `Each eight-bar pass keeps the same changes. Recording bar ${globalBar} falls in the ${chorus} at local bar ${chartBar}, where the chart gives ${symbol}.`);
}

for (const [slug, prompt, choices, reason] of [
  ['secondary-dominant-in-two', 'You are comping “Last Light” under a solo. Bar 2 begins on Am7. Which bass motion should occur on its beat 3 and the downbeat of bar 3?', ['D then G', 'A then D', 'G then C', 'C then F'], 'Bar 2 changes to D7 halfway through. Its destination, Gm7, takes the whole next measure.'],
  ['common-tone-in-seven', 'In bar 7 of “Last Light,” you want to hold one inner guide tone through Gm7–C7. Which pitch is the third of the first chord and the seventh of the second?', ['B♭', 'B natural', 'F', 'E natural'], 'B♭ defines the minor quality of Gm7 and becomes the minor seventh of C7. Hold it while changing other notes and the bass.'],
  ['middle-of-form', 'The fourth bar of “Last Light” is C7. The second four-bar phrase starts before the final tonic resolution. Which symbol should follow this first C7?', ['Am7', 'F6/9', 'Gm7', 'D7♭9'], 'The midpoint moves to Am7 in bar 5. The C7 that resolves directly to the ending F6/9 comes later, in bar 7.'],
  ['two-durations', '“Last Light” has a D dominant in bars 2 and 6. How much written time does each one occupy?', ['Two beats in bar 2 and four beats in bar 6', 'Four beats in bar 2 and two beats in bar 6', 'Two beats in both bars', 'Four beats in both bars'], 'Am7 shares bar 2 with D7. D7♭9 has the whole of bar 6, even though its top melody changes halfway through.']
]) {
  ask(lastLight, 'chart-landmarks', slug, prompt, choices, reason);
}
