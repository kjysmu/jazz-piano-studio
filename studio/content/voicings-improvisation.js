// Original problems paired with the lesson readings. Pitch spellings retain their
// scale-degree meaning throughout the written and listening examples.
// Additional references for the keyboard textures and phrasing:
// https://viva.pressbooks.pub/openmusictheory/chapter/jazz-voicings/
// https://online.berklee.edu/takenote/simplifying-jazz-harmonic-theory-an-interview-with-suzanna-sifter/
// https://markboling.com/lessons
import { makeStudyQuestion } from './study-question.js';

export const voicingsImprovisation = [];

function ask(lesson, family, variant, prompt, choices, explanation, audio) {
  voicingsImprovisation.push(makeStudyQuestion({ lesson, family, variant, prompt, choices, explanation, audio }));
}

function cases(lesson, rows) {
  for (const [variant, prompt, choices, explanation] of rows) {
    ask(lesson, 'at-the-piano', variant, prompt, choices, explanation);
  }
}

const keys = [
  { slug: 'f', notes: ['F','G','A','B♭','C','D','E'], pc: 5 },
  { slug: 'b-flat', notes: ['B♭','C','D','E♭','F','G','A'], pc: 10 },
  { slug: 'g', notes: ['G','A','B','C','D','E','F♯'], pc: 7 },
  { slug: 'c', notes: ['C','D','E','F','G','A','B'], pc: 0 }
];
const majorIntervals = [0,2,4,5,7,9,11];
const naturalPitch = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
function note(key, degree, adjust = 0) {
  const named = key.notes[(degree - 1) % 7];
  const alteration = (named.includes('♭') ? -1 : named.includes('♯') ? 1 : 0) + adjust;
  return named[0] + (alteration < 0 ? '♭'.repeat(-alteration) : '♯'.repeat(alteration));
}
function midi(key, degree, octave = 4, adjust = 0) {
  return 12 * (octave + 1) + key.pc + 12 * Math.floor((degree - 1) / 7) + majorIntervals[(degree - 1) % 7] + adjust;
}
function namedAt(name, pitch) {
  const accidental = [...name].reduce((shift, letter) => shift + (letter === '♯' ? 1 : letter === '♭' ? -1 : 0), 0);
  return name + ((pitch - naturalPitch[name[0]] - accidental) / 12 - 1);
}
const join = (...values) => values.join('–');
const event = (notes, beats = 1) => ({ notes: Array.isArray(notes) ? notes : [notes], beats });
const line = (notes, beats = .65) => notes.map(n => event(n, beats));
const clip = (events, bpm = 92) => ({ bpm, events });
const silence = beats => event([], beats);
function brokenAndTogether(notes) {
  return [...line(notes, .45), event(notes, 1.3)];
}
function correctAmong(options, index) {
  return [options[index], ...options.filter((_, position) => position !== index)];
}

function shells(key, index) {
  const lesson = 'shell-voicings';
  const [root, second, third, fourth, fifth, sixth] = key.notes;
  const flatThird = note(key, 3, -1), flatSeven = note(key, 7, -1);
  ask(lesson, 'track-a-blues-voice', key.slug,
    `On ${root}7 the singer doubles the chord’s third. For ${fourth}7 she follows that very voice down one key. Which line should you double?`,
    [join(third,flatThird),join(flatSeven,sixth),join(third,second),join(fifth,fourth)],
    `${third}, the third of ${root}7, falls to ${flatThird}, the minor seventh of ${fourth}7. The other guide tone also falls, but the singer began on the third.`);
  ask(lesson, 'change-shell-quality', key.slug,
    `Your ${root}7 shell has a bass ${root} plus ${third} and ${flatSeven}. The arranger changes its symbol to ${root}m7. Which voice do you retune, leaving the other two keys down?`,
    [`${third} down to ${flatThird}`,`${flatSeven} up to ${note(key,7)}`,`${root} up to ${note(key,1,1)}`,`${third} up to ${fourth}`],
    `A dominant and a minor seventh share their root and minor seventh. Lowering ${third} to ${flatThird} supplies the minor third.`);
  const upper = midi(key,3,4), lower = upper - 6;
  ask(lesson, 'position-the-inner-voice', key.slug,
    `There is a separate bass ${root}. Your highest key must be ${namedAt(third,upper)} and the seventh must be a tritone directly below that key. Where does it go?`,
    [namedAt(flatSeven,lower),namedAt(flatSeven,lower-12),namedAt(flatSeven,lower+12),namedAt(second,upper-2)],
    `Count six piano keys down from ${namedAt(third,upper)}. ${namedAt(flatSeven,lower)} is the seventh inside this register.`);
  const guide = [midi(key,3,3),midi(key,7,3,-1)];
  const shifts = [[-1,-1],[1,1],[0,-1],[0,0]][index];
  const next = guide.map((pitch,i)=>pitch+shifts[i]);
  const responses = ['Both descend one semitone','Both ascend one semitone','The lower voice holds and the upper falls','Both stay at the same pitches'];
  ask(lesson, 'hear-the-guide-lines', key.slug,
    `In the clip beginning with the guide tones of ${root}7, follow the two voices through the second broken chord. How do they move?`,
    correctAmong(responses,index), `Compare the first low note with the second low note, then the two high notes. ${responses[index]}.`,
    clip([...brokenAndTogether(guide),silence(.5),...brokenAndTogether(next)]));
}

function rootless(key,index) {
  const lesson = 'rootless-voicings';
  const [one,two,three,four,five,six,seven] = key.notes;
  ask(lesson,'tied-color-through-ii-v',key.slug,
    `A saxophone holds the ninth of ${two}m9 into ${five}13. Which note can your left hand keep under the same finger to double that line?`,
    [three,six,one,seven],
    `${three} lies a ninth above ${two}. With the new ${five} bass it becomes the thirteenth, so the saxophone and piano can tie it across the change.`);
  ask(lesson,'choose-an-inverted-grip',key.slug,
    `You must place ${six}, the fifth of ${two}m9, on top of a close four-note rootless grip that starts on the seventh. Read the piano grip from low to high.`,
    [join(one,three,four,six),join(four,six,one,three),join(six,one,three,four),join(three,four,six,one)],
    `Start with ${one}, the minor seventh. The remaining notes in ascending close position are ${three} (9), ${four} (♭3) and ${six} (5).`);
  ask(lesson,'recover-a-missing-bass',key.slug,
    `A rehearsal recording has a silent bass channel. Your last piano grip is ${join(three,five,seven,two)}. Which bass makes its lowest note the major third and its highest note the ninth of the arriving chord?`,
    [one,three,five,six],
    `Above ${one}, the grip supplies the third, fifth, major seventh and ninth of ${one}maj9. A different bass would assign different jobs to the same pitches.`);
  const grip=[midi(key,4,3),midi(key,6,3),midi(key,8,3),midi(key,10,3)];
  const changed=grip.map((n,i)=>n-(i===index ? 1:0));
  const positions=['Lowest note of the grip','Second note from the bottom','Third note from the bottom','Highest note of the grip'];
  ask(lesson,'hear-an-edited-grip',key.slug,
    `A ${two}m9 rootless grip is played upward, then played again with one finger one key lower. Which position changed? Count only the four-note grip.`,
    correctAmong(positions,index),`Match the notes of each arpeggio in order. The edit lowers the ${['first','second','third','fourth'][index]} pitch while the other three retain their register.`,
    clip([...brokenAndTogether(grip),silence(.65),...brokenAndTogether(changed)]));
}

function extensions(key,index) {
  const lesson='choose-an-extension';
  const [one,two,three,four,five,six,seven] = key.notes;
  ask(lesson,'choose-a-resolution',key.slug,
    `A ${five}7 color note must become the third of ${one}maj7 without a fresh piano attack. Which pair of harmonic roles should the chart show?`,
    [`Thirteenth on ${five}7 → third on ${one}maj7`,`Ninth on ${five}7 → third on ${one}maj7`,`Flat ninth on ${five}7 → third on ${one}maj7`,`Seventh on ${five}7 → third on ${one}maj7`],
    `Keep ${three} down while the bass moves from ${five} to ${one}. It is a thirteenth above the first root and a major third above the second.`);
  const inflected=index%2===0;
  const start=inflected ? note(key,6,-1):six;
  ask(lesson,'reverse-the-top-line',key.slug,
    `The top line must end on ${five}, the fifth of ${one}maj7. Find the preceding ${five}7 color that falls ${inflected?'one semitone':'one whole step'} into that note.`,
    [start,inflected?six:note(key,6,-1),three,four],
    `Working back from ${five} by ${inflected?'one':'two'} piano key${inflected?'':'s'} gives ${start}. That pitch is the ${inflected?'flat ninth':'natural ninth'} of ${five}7.`);
  const tops=[note(key,2,-1),two,note(key,6,-1),six];
  const symbols=[`${one}7(♭9)`,`${one}9`,`${one}7(♭13)`,`${one}13`];
  ask(lesson,'label-a-colored-shell',key.slug,
    `The arrangement gives you bass ${one} and guide tones ${three} and ${note(key,7,-1)}. The only added color in the upper register is ${tops[index]}. Which chord symbol explicitly names it?`,
    correctAmong(symbols,index), `The top key ${tops[index]} is the ${['flat ninth','natural ninth','flat thirteenth','natural thirteenth'][index]} above ${one}. The lower guide tones establish a dominant seventh.`);
  const dest=midi(key,5,4), direction=[2,1,0,-1][index];
  const movement=['Falls by a whole step','Falls by a semitone','Stays on one pitch','Rises by a semitone'];
  const top=dest+direction, shell=[midi(key,5,2),midi(key,7,3),midi(key,4,4)];
  // Takes three and four resolve a natural or flat thirteenth onto the tonic third.
  const useThirteenth = index >= 2;
  const highLast = useThirteenth ? midi(key,3,5) : dest;
  const highFirst = useThirteenth ? highLast + (index === 3 ? -1 : 0) : top;
  ask(lesson,'hear-a-color-resolve',key.slug,
    `Listen to the two upper notes alone and again over a cadence into ${one}. What does the color line do at the chord change?`,
    correctAmong(movement,index), `Sing the note before the change into the note after it. The distance is ${Math.abs(highFirst-highLast)} semitone${Math.abs(highFirst-highLast)===1?'':'s'}.`,
    clip([event(highFirst),event(highLast),silence(.5),event([...shell,highFirst],2),event([midi(key,1,3),midi(key,3,4),highLast],2)]));
}

function dropSpacings(key,index) {
  const lesson='drop-two';
  const degrees=[1,3,5,7];
  const close=Array.from({length:4},(_,i)=>{
    const position=(index+i)%4;
    const degree=degrees[position]+(index+i>=4?7:0);
    return {pitch:midi(key,degree,3), name:note(key,degree)};
  });
  const named=(voices)=>voices.map(v=>namedAt(v.name,v.pitch)).join('–');
  const lowered=which=>close.map((v,i)=>({...v,pitch:v.pitch-(i===which?12:0)})).sort((a,b)=>a.pitch-b.pitch);
  const open=lowered(2);
  const alternativeCloses=[1,2,3].map(rotate=>named(close.slice(rotate).concat(close.slice(0,rotate).map(v=>({...v,pitch:v.pitch+12})))));
  ask(lesson,'restore-the-close-chord',key.slug,
    `A pianist wrote a four-note drop-2 result as ${named(open)}. What was the exact low-to-high close voicing before the drop?`,
    [named(close),...alternativeCloses], `The bottom voice, ${namedAt(open[0].name,open[0].pitch)}, came from one octave higher. Raise it, sort the pitches and retain the original melody.`);
  const gap=open[3].pitch-open[2].pitch;
  const gaps=[gap,...[3,4,5,6,7,8,9].filter(n=>n!==gap).slice(0,3)];
  ask(lesson,'measure-melody-clearance',key.slug,
    `You start with ${named(close)} and drop the second-highest voice. How many semitones will now separate the two highest notes?`,
    gaps.map(n=>`${n} semitones`), `After ${close[2].name} moves down an octave, the highest two notes are ${namedAt(open[2].name,open[2].pitch)} and ${namedAt(open[3].name,open[3].pitch)}. Their distance is ${gap} semitones.`);
  const positions=['Root position','First inversion','Second inversion','Third inversion'];
  ask(lesson,'locate-the-source-inversion',key.slug,
    `An arranger kept ${namedAt(close[3].name,close[3].pitch)} on top of a ${key.notes[0]}maj7 and placed the dropped voice ${namedAt(open[0].name,open[0].pitch)} below the other three. Which inversion was the original close chord in?`,
    correctAmong(positions,index), `Put the dropped pitch back up an octave. The original chord began on ${close[0].name}, its ${['root','third','fifth','seventh'][index]}.`);
  const loweredPosition=[2,1,3,0][index];
  const descriptors=['Lowest voice','Second voice from the bottom','Second voice from the top','Melody voice'];
  ask(lesson,'audit-a-drop-by-ear',key.slug,
    `The ${key.notes[0]}maj7 voicing in the clip is spread by moving exactly one voice down an octave. Count its position in the first upward arpeggio. Which voice moved?`,
    correctAmong(descriptors,loweredPosition), `${namedAt(close[loweredPosition].name,close[loweredPosition].pitch)} reappears one octave lower as the new bottom note. The other sounding pitches match their first registers.`,
    clip([...brokenAndTogether(close.map(v=>v.pitch)),silence(.65),...brokenAndTogether(lowered(loweredPosition).map(v=>v.pitch))]));
}

function quartal(key,index) {
  const lesson='quartal-shapes';
  const [one,two,three,four,five,six,seven]=key.notes;
  // The ii of each major key supplies the Dorian pedal and its seven notes.
  ask(lesson,'fill-the-middle-fourth',key.slug,
    `Over a ${two} pedal your right thumb is on ${three} and your little finger is on ${two} above it. Which pitch splits that minor seventh into two perfect fourths?`,
    [six,five,seven,one], `${three} rises five semitones to ${six}, then five more to ${two}. Sing the middle pitch before putting the full shape down.`);
  ask(lesson,'hold-the-pedal-while-planing',key.slug,
    `Your ${two}-Dorian voicing has bass ${two} and an upper ${join(three,six,two)} stack. Move only the three upper notes down a whole step. Which part should you write?`,
    [`${two} bass + ${join(two,five,one)}`,`${one} bass + ${join(two,five,one)}`,`${two} bass + ${join(four,seven,three)}`,`${three} bass + ${join(three,six,two)}`],
    `The upper notes descend together to ${join(two,five,one)}. The bass continues to sound ${two} throughout.`);
  const minorThird=four, modalSix=seven, loweredSix=note(key,7,-1);
  ask(lesson,'detect-a-diatonic-tritone',key.slug,
    `In ${two} Dorian you try to build upwards from ${minorThird}. The next diatonic fourth is ${modalSix}. Which edit keeps the bottom fixed and makes that span precisely five semitones?`,
    [`Lower ${modalSix} to ${loweredSix}`,`Raise ${modalSix} one key`,`Raise ${minorThird} one key`,`Keep both pitches`],
    `${minorThird} up to ${modalSix} is six semitones. Lowering its upper note makes a perfect fourth, borrowing ${loweredSix} from outside this Dorian collection.`);
  const pedal=midi(key,2,2),low=midi(key,3,4);
  const edits=[{bass:0,upper:2},{bass:0,upper:-2},{bass:2,upper:0},{bass:2,upper:2}];
  const edit=edits[index], names=['Bass holds, stack rises','Bass holds, stack falls','Bass rises, stack holds','Bass and stack both rise'];
  const play=(b,u)=>[event(pedal+b,.65),...line([low+u,low+u+5,low+u+10],.5),event([pedal+b,low+u,low+u+5,low+u+10],1.5)];
  ask(lesson,'hear-pedal-versus-stack',key.slug,
    `Listen to the repeated bass-plus-fourths texture starting on a ${two} pedal. Which description matches its second statement?`,
    correctAmong(names,index),`The bass moves ${edit.bass} semitones and the three upper notes move ${edit.upper} semitones together. Compare each register separately.`,
    clip([...play(0,0),silence(.5),...play(edit.bass,edit.upper)]));
}

function upperStructures(key,index) {
  const lesson='upper-structures';
  const [one,two,three,four,five,six,seven]=key.notes;
  const sharpFour=note(key,4,1), flatSeven=note(key,7,-1);
  ask(lesson,'invert-the-upper-triad',key.slug,
    `Over ${one}7, your right hand plays ${two} major. The arranger wants the sharp eleventh at the top of a close-position triad. How should you order the three notes?`,
    [join(six,two,sharpFour),join(two,sharpFour,six),join(sharpFour,six,two),join(six,two,four)],
    `${sharpFour} supplies ♯11 over ${one}. Second inversion of ${two} major places its third, ${sharpFour}, above ${six} and ${two}.`);
  ask(lesson,'resolve-the-sharp-eleventh',key.slug,
    `The top of an upper-structure voicing on ${one}7 is ${sharpFour}. The bass moves to ${four}maj9 and the high voice rises by a semitone. Name the landing note and its new role.`,
    [`${five}, ninth`,`${four}, root`,`${six}, third`,`${five}, fifth`],
    `${sharpFour} rises to ${five}, a whole step above the new root ${four}. That makes it the ninth of ${four}maj9.`);
  const restoreThird=index%2===0, missing=restoreThird?three:flatSeven, already=restoreThird?flatSeven:three;
  ask(lesson,'complete-the-lower-shell',key.slug,
    `The bass supplies ${one}. Above it you already have ${already} and a complete ${two}-major triad. Which missing lower voice completes the pair of guide tones for ${one}13♯11?`,
    [missing,five,seven,note(key,3,-1)],
    `The major triad contributes 9, ♯11 and 13. The two lower guide tones should be ${three} and ${flatSeven}, so add ${missing}.`);
  const base=midi(key,2,4),triad=[base,base+4,base+7];
  const edits=[[0,-1,0],[0,0,1],[0,0,-1],[1,0,0]], change=edits[index];
  const labels=['The triad’s third falls','The triad’s fifth rises','The triad’s fifth falls','The triad’s root rises'];
  const next=triad.map((n,i)=>n+change[i]);
  ask(lesson,'hear-the-triad-edit',key.slug,
    `A ${two}-major upper triad is played alone over a ${one} bass cue. The editor changes one key in the repeat. Which change can you hear?`,
    correctAmong(labels,index),`The two upper arpeggios start from ${join(two,sharpFour,six)}. ${labels[index]} by one semitone in the repeat.`,
    clip([event(midi(key,1,2)),...brokenAndTogether(triad),silence(.5),event(midi(key,1,2)),...brokenAndTogether(next)]));
}

function melodyVoicings(key,index) {
  const lesson='melody-on-top';
  const [one,two,three,four,five,six,seven]=key.notes;
  ask(lesson,'follow-one-soprano',key.slug,
    `A tied ${four} stays on top from ${two}m7 to ${five}7. Enter the two scale-degree roles in your arrangement notes.`,
    ['Minor third, then minor seventh','Minor seventh, then major third','Fifth, then ninth','Ninth, then thirteenth'],
    `${four} is a minor third above ${two}. Over the new ${five} root, the same high key becomes the chordal seventh.`);
  const top=midi(key,5,4), highInner=midi(key,7,4);
  ask(lesson,'repair-a-crossed-voice',key.slug,
    `A ${one}maj7 melody is written at ${namedAt(five,top)}. Its major seventh ${namedAt(seven,highInner)} was accidentally placed above it. Which is the nearest lower octave for that same seventh beneath the melody?`,
    [namedAt(seven,highInner-12),namedAt(seven,highInner-24),namedAt(seven,highInner+12),namedAt(three,midi(key,3,4))],
    `Move only ${namedAt(seven,highInner)} down twelve semitones. ${namedAt(seven,highInner-12)} preserves its job and leaves ${namedAt(five,top)} on top.`);
  const stack=(degrees)=>degrees.map(d=>namedAt(note(key,d),midi(key,d,3))).join('–');
  const progressions=[[[2,4,8,13],[5,7,11,12],[1,5,7,10]],[[2,6,8,11],[5,7,9,11],[1,5,7,10]],[[2,4,6,8],[5,9,11,14],[1,5,7,15]],[[2,4,8,10],[5,7,11,13],[1,5,7,12]]];
  const lines=progressions.map(chords=>chords.map(chord=>note(key,chord.at(-1))).join('–'));
  const chords=progressions[index];
  ask(lesson,'read-a-hidden-top-line',key.slug,
    `Your three low-to-high voicings are [${stack(chords[0])}], [${stack(chords[1])}] and [${stack(chords[2])}]. Which melody would an audience hear on top?`,
    correctAmong(lines,index),`Read the highest note in each bracket, keeping its octave in mind. The line is ${lines[index]}.`);
  const motifs=[[6,5,3],[4,4,3],[1,7,1],[3,6,5]];
  const frame=motifs[index], answers=motifs.map(phrase=>phrase.map(d=>note(key,d)).join('–'));
  const events=frame.map((degree,i)=>{
    const topMidi=midi(key,degree,4)+(index===2&&i!==1 ? 12:0);
    const bass=[midi(key,2,2),midi(key,5,2),midi(key,1,2)][i];
    return event([bass,midi(key,[4,7,3][i],3),topMidi],2);
  });
  ask(lesson,'transcribe-the-soprano',key.slug,
    `The clip gives ${one} as a reference and then three voiced chords. Ignore the bass for one pass and sing the three highest notes. Which line did you sing?`,
    correctAmong(answers,index),`The top notes spell ${answers[index]}. The bass travels from ${two} to ${five} to ${one} independently.`,
    clip([event(midi(key,1,4)),silence(.5),...events]));
}

function chordTargets(key,index) {
  const lesson='chord-tone-targets';
  const [one,two,three,four,five,six,seven]=key.notes;
  const sharpOne=note(key,1,1);
  ask(lesson,'outline-three-arrivals',key.slug,
    `On ${one}maj7 – ${six}7 – ${two}m7, your targets are the first chord’s third, the dominant’s third and the last chord’s root. Which one-note-per-change line meets the brief?`,
    [join(three,sharpOne,two),join(three,one,two),join(five,sharpOne,four),join(three,five,six)],
    `The first third is ${three}. A major third above ${six} is ${sharpOne}, which pulls up one key into ${two}.`);
  const bars=[['beat 3',2],['the “and” of beat 3',1.5],['beat 4',1],['the “and” of beat 4',.5]];
  const elapsed=bars[index][1];
  const timings=['Four even eighth notes','Three even eighth notes','Two even eighth notes','One eighth note'];
  ask(lesson,'budget-the-approach',key.slug,
    `Your ${one}-major exercise has a fixed target on the next downbeat. Starting on ${bars[index][0]} in 4/4, how much straight-eighth approach material fits before the target?`,
    correctAmong(timings,index),`There are ${elapsed} quarter-note beats left, enough for ${elapsed*2} straight eighth-note attack${elapsed*2===1?'':'s'} before the new bar.`);
  ask(lesson,'revise-an-applied-target',key.slug,
    `Your target line lands on ${one} over ${six}m7. The rhythm section replaces that chord with ${six}7. To retain the third as your target at the same instant, what must the line do?`,
    [`Raise ${one} to ${sharpOne}`,`Lower ${one} to ${note(key,1,-1)}`,`Hold ${one}`,`Move to ${five}`],
    `Changing the quality from minor to dominant raises the chord third. Play ${sharpOne} on the original attack so the change remains audible.`);
  const third=midi(key,3,4), tune=[midi(key,2,4),midi(key,5,4),midi(key,4,4),midi(key,6,4)];
  tune[index]=third;
  const options=['Beat one','Beat two','Beat three','Beat four'];
  ask(lesson,'hear-the-target-attack',key.slug,
    `First you hear the major third of ${one} as a reference. In the four-beat phrase that follows, which numbered beat lands on that reference pitch?`,
    correctAmong(options,index), `The target is ${three}. Count the four repeated bass attacks beneath the melodic notes. ${three} appears on beat ${index+1}.`,
    clip([event(third),silence(.65),...tune.map(n=>event([midi(key,1,2),n],1))]));
}

function enclosurePractice(key,index) {
  const lesson='enclosures';
  const [one,two,three,four,five,six,seven]=key.notes;
  const low=note(key,4,1), upper=six;
  ask(lesson,'build-an-asymmetric-enclosure',key.slug,
    `Target the fifth of ${one}maj7. Start a diatonic whole step ABOVE it, go a chromatic half step BELOW it, then land. Which three-note pickup and arrival fit?`,
    [join(upper,low,five),join(low,upper,five),join(note(key,6,-1),four,five),join(four,low,five)],
    `${five} is the target. ${six} approaches from a whole step above, and ${low} is the lower chromatic neighbor.`);
  const placements=[['two eighth notes',1,'Beat 4'],['a quarter and an eighth',1.5,'The “and” of beat 3'],['two quarters',2,'Beat 3'],['an eighth and two quarters',2.5,'The “and” of beat 2']];
  const [durations,total,start]=placements[index], starts=placements.map(r=>r[2]);
  ask(lesson,'backtime-the-neighbors',key.slug,
    `An enclosure into ${three} uses ${durations} before its target. In straight 4/4, where should the first approach note start for ${three} to land on beat one of the next bar?`,
    [start,...starts.filter(s=>s!==start)],`The approach occupies ${total} quarter-note beats. Count backward that distance from the next downbeat to reach ${start.toLowerCase()}.`);
  const targetPitch=midi(key,1,4), upName=note(key,2,-1), downName=seven;
  ask(lesson,'check-neighbor-registers',key.slug,
    `The target is ${namedAt(one,targetPitch)}. Your enclosure must use the immediately LOWER piano key first and the immediately HIGHER key second. Which octave placements work?`,
    [join(namedAt(downName,targetPitch-1),namedAt(upName,targetPitch+1)),join(namedAt(downName,targetPitch+11),namedAt(upName,targetPitch+1)),join(namedAt(upName,targetPitch+1),namedAt(downName,targetPitch-1)),join(namedAt(downName,targetPitch-1),namedAt(upName,targetPitch+13))],
    `An octave copy has the right pitch name but misses the one-key distance. The two neighbors must be one key below and one above the specified target.`);
  const patterns=[[1,-1,0],[-1,1,0],[-2,-1,0],[2,1,0]];
  const labels=['Above, below, target','Below, above, target','Two lower approaches, then target','Two upper approaches, then target'];
  const target=midi(key,3,4);
  ask(lesson,'hear-the-two-approach-sides',key.slug,
    `The sustained reference is ${three}. Compare the next two short approach notes with that target before it returns. Which route did you hear?`,
    correctAmong(labels,index),`Relative to the final pitch, the two pickup notes are ${patterns[index][0]} and ${patterns[index][1]} semitones away. ${labels[index]}.`,
    clip([event(target,1.5),silence(.5),...patterns[index].map((offset,i)=>event(target+offset,i===2?2:.5))]));
}

function motifs(key,index) {
  const lesson='motif-development';
  const [one,two,three,four,five,six,seven]=key.notes;
  ask(lesson,'reflect-a-diatonic-contour',key.slug,
    `Your motif in ${one} major is ${join(four,six,five)}. Keep the first pitch and reverse each move in scale steps: up two becomes down two, and down one becomes up one. What is the result?`,
    [join(four,two,three),join(four,three,two),join(five,six,four),join(four,seven,six)],
    `Start on degree 4, go down to degree 2, then up to degree 3. In ${one} major those notes are ${join(four,two,three)}.`);
  const cells=[[[1,.5,.5],[2,1,1]],[[.5,1,.5],[1,2,1]],[[.5,.5,1],[1,1,2]],[[1.5,.5,1],[3,1,2]]];
  const pulseLabel=v=>v.map(n=>String(n)).join(' + ')+' beats';
  const [source,doubled]=cells[index];
  ask(lesson,'stretch-a-rhythmic-cell',key.slug,
    `The phrase ${join(one,three,two)} lasts ${pulseLabel(source)}. For a slower answer at the same tempo, double each note’s length. Which rhythm should you write?`,
    [pulseLabel(doubled),pulseLabel(source),pulseLabel(source.map(n=>n+.5)),pulseLabel(source.map((n,i)=>i===0?n*2:n))],
    `Augmentation changes the note lengths in proportion. Doubling each original duration yields ${pulseLabel(doubled)} without changing the piano pitches.`);
  ask(lesson,'preserve-the-motif-head',key.slug,
    `A phrase begins ${join(three,five,six)} over ${one}maj7. Preserve both opening notes exactly, but replace only the last pitch with the tonic. Which answer follows those two limits?`,
    [join(three,five,one),join(three,six,one),join(five,three,one),join(three,five,seven)],
    `The original opening is ${join(three,five)} and the tonic is ${one}. The change of ending remains audible against an otherwise identical motif.`);
  const first=[midi(key,2),midi(key,4),midi(key,6)], shifts=[[-1,0,0],[0,-1,0],[0,0,1],[0,0,0]][index];
  const fixed=first.map((n,i)=>n+shifts[i]), choices=['Only the first pitch','Only the middle pitch','Only the last pitch','None of the three pitches'];
  const play=notes=>notes.map((n,i)=>event(n,[.5,1,.5][i]));
  ask(lesson,'hear-the-edited-motif-note',key.slug,
    `Listen to the three-note idea starting on ${two}, then its second statement. The rhythm is identical. Which attack changes pitch in the repeat?`,
    correctAmong(choices,index), `Sing the motifs in alternation. ${index===3?'All three attacks repeat at their original pitches.':`The ${['first','middle','last'][index]} note is the only one a semitone away from its first pitch.`}`,
    clip([...play(first),silence(1),...play(fixed)]));
}

function bluesThirds(key,index) {
  const lesson='blues-language';
  const [one,two,three,four,five,six,seven]=key.notes;
  const blueThird=note(key,3,-1), blueSix=note(key,6,-1), blueSeven=note(key,7,-1), raisedFourth=note(key,4,1);
  ask(lesson,'carry-the-gesture-to-iv',key.slug,
    `A singer shades ${blueThird} up to ${three} on the first chord of a ${one} blues. When the band reaches ${four}7, which two pitches repeat that gesture relative to the new root?`,
    [join(blueSix,six),join(blueThird,three),join(note(key,2,-1),two),join(blueSeven,seven)],
    `${four}7 has the major third ${six}. Its local blue third is ${blueSix}, one semitone below. Their motion echoes the sound you played over ${one}7.`);
  ask(lesson,'voice-the-split-third',key.slug,
    `Your lower chord already contains ${three} on ${one}7. The solo cue requests the minor-third inflection a semitone BELOW that major third, displaced one octave higher. Which high pitch produces the color?`,
    [blueThird,note(key,2,-1),raisedFourth,blueSeven],
    `${blueThird} is the minor third of ${one}. In the higher register it can sound alongside the lower major third. Their pitch classes are a semitone apart.`);
  ask(lesson,'reinterpret-a-held-blue-third',key.slug,
    `A soloist holds ${blueThird} at the end of a ${one}7 bar. The bassist changes to ${four}7 while the soloist keeps the key down. What has happened to the melodic pitch?`,
    [`${blueThird} is now the minor seventh of ${four}7`,`${blueThird} is now the third of ${four}7`,`${blueThird} is now the fifth of ${four}7`,`${blueThird} is now the ninth of ${four}7`],
    `Over ${one}7, ${blueThird} carried the blue-third inflection. On the IV chord, ${blueThird} is a chord member, ten semitones above ${four} when brought into one octave.`);
  const root=midi(key,1), minor=root+3, major=root+4;
  const lines=[[minor,major,major],[minor,minor,root],[major,minor,minor],[minor,minor,minor]];
  const answers=['Blue third rises to the major third','Blue third eventually falls to the root','Major third falls to the blue third','Blue third repeats throughout'];
  ask(lesson,'hear-the-blues-third-ending',key.slug,
    `A low ${one}7 chord establishes home. Listen to the three-note answer above it. Which account of its thirds fits the sound?`,
    correctAmong(answers,index),`The melodic notes are ${[[blueThird,three,three],[blueThird,blueThird,one],[three,blueThird,blueThird],[blueThird,blueThird,blueThird]][index].join('–')}. Sing them over the opening dominant chord.`,
    clip([event([root-24,major-12,root-2],2),silence(.45),...line(lines[index],1)]));
}

function dorianColor(key,index) {
  const lesson='dorian-color';
  const [one,two,three,four,five,six,seven]=key.notes;
  const naturalMinorSix=note(key,7,-1);
  ask(lesson,'write-a-mode-neutral-answer',key.slug,
    `The band alternates ${two} Dorian and ${two} natural minor. Your answer must use degree 5, the minor seventh and the root, in that order, so it fits either bar. What do you play?`,
    [join(six,one,two),join(six,seven,two),join(six,naturalMinorSix,two),join(five,one,two)],
    `Both scales share the interval pattern root, fifth and minor seventh above ${two}. In the order requested the pitches are ${join(six,one,two)}. Only the sixth distinguishes this pair of modes.`);
  const useDorian=index%2===0, selectedSix=useDorian?seven:naturalMinorSix;
  const intervals=useDorian?'Whole step, then half step':'Half step, then whole step';
  ask(lesson,'measure-the-modal-upper-tetrachord',key.slug,
    `A ${two}-minor phrase climbs from ${six} through ${selectedSix} to ${one} in the nearest ascending register. How do the two consecutive keyboard distances divide up?`,
    [intervals,useDorian?'Half step, then whole step':'Whole step, then half step','Two half steps','Two whole steps'],
    `This is 5–6–♭7 in ${two} ${useDorian?'Dorian':'natural minor'}. The middle note gives the two steps their particular order.`);
  ask(lesson,'transpose-the-two-colored-voices',key.slug,
    `The chart modulates from ${two} Dorian to ${five} Dorian. Your two-note part supplies the minor third AND major sixth of the mode. Which pair should sound after the change?`,
    [join(naturalMinorSix,three),join(naturalMinorSix,note(key,3,-1)),join(seven,three),join(four,seven)],
    `Over ${five} the minor third is ${naturalMinorSix} and the major sixth is ${three}. The original ${join(four,seven)} pair moves up a perfect fourth with the new center.`);
  const bass=midi(key,2,2), start=midi(key,6,4), b7=midi(key,8,4), modeOrders=[[true,false],[false,true],[true,true],[false,false]], order=modeOrders[index];
  const take=dorian=>[event([bass,midi(key,4,3),midi(key,8,3)],1),...line([start,midi(key,7,4,dorian?0:-1),b7],.75)];
  const descriptions=['Dorian, then natural minor','Natural minor, then Dorian','Dorian both times','Natural minor both times'];
  ask(lesson,'compare-two-modal-takes',key.slug,
    `Two takes play 5–6–♭7 over the same ${two} pedal. In which order do you hear the natural-sixth and lowered-sixth versions?`,
    correctAmong(descriptions,index), `The two middle notes are ${order.map(d=>d?seven:naturalMinorSix).join(' and ')}. Hear whether the larger step occurs before or after the middle pitch.`,
    clip([...take(order[0]),silence(.75),...take(order[1])]));
}

function bebopTiming(key,index) {
  const lesson='bebop-passing-tone';
  const [one,two,three,four,five,six,seven]=key.notes, minorSeven=note(key,7,-1);
  const descending=[one,seven,minorSeven,six,five,four,three,two];
  const rotation=2*index;
  const sequence=descending.slice(rotation).concat(descending.slice(0,rotation));
  const beat=4-index%3, goal=sequence[2*(beat-1)];
  ask(lesson,'find-an-accented-target',key.slug,
    `On ${one}7 you start ${sequence.join('–')} on beat one, one pitch per eighth. Which pitch coincides with the bass attack on beat ${beat}?`,
    [goal,...sequence.filter(p=>p!==goal).filter((_,i)=>i%2===0).slice(0,3)],
    `Numbered beats land on notes 1, 3, 5 and 7 of an eight-note line. Here those four pitches are ${sequence.filter((_,i)=>i%2===0).join('–')}, putting ${goal} on beat ${beat}.`);
  const numbered=[seven,six,four,two];
  ask(lesson,'shift-the-entry-by-an-eighth',key.slug,
    `A descending ${one}7 bebop line begins with high ${one} on the “and” of four. ${seven}, ${minorSeven}, ${six}, ${five}, ${four}, ${three} and ${two} follow in even eighths. Which note is on beat ${index+1} of the new bar?`,
    [numbered[index],...descending.filter((_,i)=>i%2===0).slice(0,3)],`With the root on the pickup, ${numbered.join('–')} fall on numbered beats one through four. The entire alignment has shifted by an eighth.`);
  const absent=index===0?seven:sequence[3];
  const removed=sequence.indexOf(absent), after=sequence[removed+1];
  const text=sequence.filter((_,i)=>i!==removed).join('–');
  ask(lesson,'restore-a-missing-offbeat',key.slug,
    `The notes ${text} were meant to be a complete descending dominant bebop run on ${one}7. An offbeat was deleted just before ${after}. Which pitch restores the eight-note line and its timing?`,
    [absent,...sequence.filter(p=>p!==absent).slice(0,3)],`Restore ${absent} between ${sequence[removed-1]} and ${after}. All later attacks then return to their intended subdivisions.`);
  const low=midi(key,1,4), minor7Pitch=low+10;
  const take=passing=>{
    const offsets=passing?[12,11,10,9,7,5,4,2]:[12,10,9,7,5,4,2,0];
    return offsets.map((offset,i)=>event(i%2===0?[low-24,low+offset]:[low+offset],.5));
  };
  const orders=[[true,false],[false,true],[true,true],[false,false]],order=orders[index];
  const answers=['First take only','Second take only','Both takes','Neither take'];
  ask(lesson,'hear-downbeat-alignment',key.slug,
    `Hear ${minorSeven}, the seventh of ${one}7, as a reference. Each take starts on beat one with a low pulse on every numbered beat. In which take does the reference pitch land WITH the second pulse?`,
    correctAmong(answers,index),`The inserted major seventh places ${minorSeven} on beat two. With the seven-note collection, ${minorSeven} comes an eighth before the second pulse.`,
    clip([event(minor7Pitch,1.5),silence(.5),...take(order[0]),silence(1),...take(order[1])],82));
}

function trading(key,index) {
  const lesson='trade-two-bars';
  const [one,two,three,four,five,six,seven]=key.notes;
  const turns=[[12,5],[12,11],[32,15],[32,31]], [length,start]=turns[index];
  const entering=(start+1)%length+1;
  const options=[entering,...[1,3,5,7,9,11,15,17,25,31].filter(n=>n!==entering&&n<=length).slice(0,3)];
  ask(lesson,'locate-the-next-handoff',key.slug,
    `In a ${length}-bar tune in ${one}, the horn begins a full two-bar call on beat one of bar ${start}. The form loops continuously. On beat one of which bar does your two-bar answer begin?`,
    options.map(n=>`Bar ${n}`), `The horn occupies bars ${start} and ${start+1}. Your entry is bar ${entering}${entering===1?' of the next chorus':''}.`);
  ask(lesson,'quote-the-calls-tail',key.slug,
    `The call in ${one} major is ${join(one,three,six,five)}. Begin your answer by quoting the FINAL two pitches in order, then step down to the fourth scale degree. Which reply does that?`,
    [join(six,five,four),join(five,six,four),join(one,three,four),join(six,five,three)],
    `The call closes ${join(six,five)}. Keeping that pair audible and adding ${four} creates a connected response with a new ending.`);
  const lengths=[4.5,5,5.5,6], played=lengths[index], rest=8-played;
  const rests=[3.5,3,2.5,2];
  ask(lesson,'leave-space-at-the-exchange',key.slug,
    `Your two-bar answer in 4/4 begins on the downbeat with a ${one}-major idea. From that entrance through the LAST note’s release you have used ${played} quarter-note beats. How much silence remains before the horn’s downbeat?`,
    correctAmong(rests.map(n=>`${n} beats`),index),`Two bars contain eight quarter-note beats. Eight minus ${played} leaves ${rest} beats before the next player enters.`);
  const root=midi(key,1,4), gap=[.5,1,1.5,2][index];
  const handoff=[event(root+7,1),event(root+9,1),event(root+4,2),event(root+2,2),event(root,2-gap),silence(gap),event(root-5,1.5)];
  // The fourth take releases on beat three of the second bar; omit its zero-length event.
  const answers=['Half a beat','One beat','One and a half beats','Two beats'];
  ask(lesson,'hear-the-space-before-a-reply',key.slug,
    `Four count-in clicks establish the pulse of a two-bar call in ${one}. Count the quiet gap between its release and the lower-pitched reply. How long is that gap?`,
    correctAmong(answers,index),`The lower reply starts after exactly eight beats of call time. The caller leaves ${gap} beat${gap===1?'':'s'} quiet at the end.`,
    clip([...Array.from({length:4},()=>event(root+19,1)),...handoff.filter(e=>e.beats>0)],92));
}

cases('shell-voicings', [
  ['bass-drops-out','Your bassist takes a break mid-blues. You are holding D4 and A♭4 over B♭7. Which single low key restores the written root while leaving both guide tones ringing?', ['B♭2','A♭2','D2','F2'], 'D and A♭ supply third and seventh. Low B♭ restores the missing root and preserves the voicing above it.'],
  ['top-line-from-the-seventh','During E♭7–A♭7 your highest note is D♭, the seventh of E♭7. Which note lets that same voice resolve by half step into the third of A♭7?', ['C','D','B♭','E♭'], 'The seventh D♭ descends to C, the major third of A♭. The other guide tone G can move to G♭ underneath it.'],
  ['two-players-one-shell','For A7, a guitarist holds C♯4 while the bassist plays A2. Your part has room for one additional note to finish the three-note shell. Which pitch adds the missing information?', ['G4','E4','A4','C♯5'], 'A is the root and C♯ is the major third. G supplies the minor seventh and completes the shell across the ensemble.'],
  ['print-the-two-lines','A blues chart in D changes from D7 to G7. The copyist wrote F♯–F for the upper voice and C–B♭ for the lower one. Which revision gives G7 both its guide tones by semitone motion?', ['Change B♭ to B','Change F to G','Change F♯ to F','Change the first C to C♯'], 'F♯–F already works. C needs to fall a half step to B, the third of G7.'],
  ['anticipate-the-bass','In a B blues the right hand anticipates E7 with G♯ and D, while the bassist holds B for one more beat. Trace the upper G♯ as the bass finally moves from B to E.', ['Thirteenth over B, then third over E','Third over B, then thirteenth over E','Seventh over B, then ninth over E','Fifth over B, then seventh over E'], 'G♯ lies a major sixth above B and serves as a thirteenth in this register. Over E, the same G♯ supplies the major third of the new shell.']
]);
cases('rootless-voicings', [
  ['repair-the-ii-to-v','At a trio rehearsal your left hand keeps F–A–C–E exactly as the bass changes from D to G. The arranger explicitly wants the major third of G13 instead of the suspension. Which finger moves?', ['C down to B','F down to E','A down to G','E up to F'], 'The other three tones suit G13. C acts as a fourth over G, and lowering it to B supplies the requested third.'],
  ['a-bass-ambiguity','A solo rehearsal tape contains only B♭–D–E–A. One passage was written as rootless C13, with E as its third. Which additional recorded part would most directly settle that intended reading?', ['A C bass arrival at the change','Another A in the same register','An octave double of D','A repeated B♭ in the upper voice'], 'The four-note grip can acquire different meanings above different roots. The written C bass fixes the stated harmonic interpretation.'],
  ['keep-the-ninth-in-range','You are playing rootless Dm9 with upper E4 while the singer holds F4 just above it. The second chorus moves your entire grip up an octave. Which collision have you introduced?', ['The pianist’s top E5 now lies above the singer’s F4','The chord’s ninth becomes a flat ninth','Dm9 becomes D major','The bass moves from D to E'], 'All chord roles survive the octave move, but E5 now sits above the vocal pitch and changes the blend.'],
  ['drop-a-doubled-root','The band is playing A♭maj9. Bass and piano both sustain A♭2, and the pianist also has C–E♭–G–B♭. Which single release leaves the complete rootless upper grip?', ['Release only the pianist’s A♭2','Release C','Release B♭','Release G'], 'C, E♭, G and B♭ are the third, fifth, major seventh and ninth. The bassist continues to supply A♭.'],
  ['finger-memory-without-bass','You memorized one Em9–A13 transition as G–B–D–F♯ into G–B–C♯–F♯. Which exercise checks that you can hear its harmonic roots while the left hand plays alone?', ['Sing E then A against the two grips','Sing F♯ over both and omit the transition','Play both grips over a fixed E drone only','Move the grips up an octave on every repeat'], 'Singing the absent E and A re-creates the intended bass motion while preserving the written left-hand part.']
]);
cases('choose-an-extension', [
  ['match-a-fixed-soprano','In a G7–Cmaj7 cadence a violin sustains E5 across the barline. Which piano voicing choice doubles that note without making the violin rearticulate?', ['Place the thirteenth of G7 on top and retain E on Cmaj7','Put A♭ on top of G7 and keep it on Cmaj7','Double F on G7 and lower it to E','Place D on top of both chords'], 'E already serves as a thirteenth above G. The same E becomes the major third of C.'],
  ['repair-an-unwanted-clash','A melody sustains E♭ over G7. The chart explicitly requests that same pitch as the piano’s thirteenth color. Which symbol matches the passage?', ['G7(♭13)','G13','G7(♭9)','G7(♯11)'], 'E natural is the natural thirteenth of G. Lowering it to E♭ gives the requested flat thirteenth.'],
  ['natural-nine-into-minor','In a ballad, E9 resolves to Am. Keep its ninth as the first melody note and let it fall a whole step into the fifth of Am. What do you play?', ['F♯–E','F–E','C♯–C','D–C'], 'F♯ is the ninth above E. Its whole-step descent reaches E, the fifth of A minor.'],
  ['label-a-tied-fourth','The upper chord on B♭7 contains G. It stays as the harmony moves to E♭maj7. Which new function should the singer hear on E♭?', ['Major third','Major seventh','Ninth','Fifth'], 'G is the thirteenth of B♭ and the third of E♭. The inner change transforms its meaning without a melodic leap.'],
  ['avoid-an-extra-finger','Over D7 a pianist wants the natural 9 and 13 but only two upper fingers are free. The lower part already plays F♯ and C. Which dyad meets the request?', ['E and B','E♭ and B','G and A','C and E'], 'E is the ninth and B is the thirteenth over D. The existing F♯ and C already establish the guide tones.']
]);
cases('drop-two', [
  ['compact-a-student-voicing','A student plays A3–D4–F4–C5 and calls it a drop-2 Dm7. What compact voicing gives that exact register when opened?', ['D4–F4–A4–C5','F3–A3–C4–D4','C4–D4–F4–A4','A3–C4–D4–F4'], 'Restore A3 to A4. The close chord is D4–F4–A4–C5, with A4 second from the top.'],
  ['incorrect-octave-doubling','The exercise asks for a four-voice drop-2 texture. A player lowers the second-highest note but also keeps its original octave. What must be removed to meet the four-voice instruction?', ['The original higher copy of the lowered note','The soprano','The lowest note after the drop','The original lowest inner voice'], 'Keeping both copies creates a fifth sounding voice. Removing the original copy leaves the defined four-note spacing.'],
  ['separate-bass-part','A chart gives a separate bass F2 and an upper close chord A3–C4–E4–G4. Which note of the UPPER chord do you isolate for drop 2?', ['E4','C4','F2','G4'], 'Rank only the four upper voices. G4 is highest and E4 is immediately beneath it. The independent F2 does not enter that count.'],
  ['preserve-an-exact-soprano','You have opened a B♭maj7 chord but your soprano drops an octave too. The lead sheet still says D5. Which correction restores the specified arrangement?', ['Return the soprano to D5 and lower only its immediate inner neighbor','Keep the soprano down and double the bass','Transpose the entire chord by an octave','Drop both inner voices a second time'], 'Drop 2 changes the original second-highest voice. The fixed D5 melody should retain its original pitch.'],
  ['split-without-rolling','In E♭maj7 the open result is B♭2–E♭3–G3–D4. Both hands are free and you want the highest voice isolated. Which division assigns the entire upper melody to the right hand and keeps every pitch?', ['Left B♭2–E♭3–G3, right D4','Left B♭2, right E♭3–G3 only','Left E♭3–G3, right D4 only','Left B♭2–D3–G3, right E♭4'], 'The three lower pitches fit in the left hand and D4 remains exposed under the right hand. All four pitch registers survive.']
]);
cases('quartal-shapes', [
  ['fixed-outside-voices','A recording has A3 and G4 as the outside pitches of a three-note all-fourths stack, with D2 in the bass. The middle microphone is muted. Which pitch is missing?', ['D4','C4','E4','E♭4'], 'A3–D4 and D4–G4 are both perfect fourths. The separate D2 supplies the pedal.'],
  ['wrong-octave-makes-a-fifth','You meant to play C4–F4–B♭4 but sounded C4–F4–B♭3. What will bring back the two consecutive upward fourths with the same three pitch classes?', ['Raise B♭3 one octave','Lower F4 one octave','Raise C4 one octave','Lower C4 one octave'], 'The pitch classes already match the intended chord. Restoring B♭4 returns it to the top and preserves C–F–B♭ in ascending register.'],
  ['modal-versus-exact-shape','A D-Dorian passage has F4–B4–E5. The arranger wants all three keys inside D Dorian. Which interval description should you write for the existing stack?', ['An augmented fourth and a perfect fourth','Two perfect fourths','A perfect fourth and an augmented fourth','Two perfect fifths'], 'F–B spans six semitones and B–E spans five. Diatonic fourths in a mode can have different qualities.'],
  ['add-a-lower-fourth','Your right hand already plays G3–C4–F4. Add a single voice directly below it to extend the perfect-fourth pattern downward without relocating the right hand.', ['D3','D4','B♭2','C3'], 'D3 lies a perfect fourth below G3. The expanded order is D–G–C–F.'],
  ['listen-for-the-pedal','The piano keeps E3–A3–D4 still while the bassist changes D2 to E2. Which part of the arrangement explains the change in tonal center?', ['The bass pitch moves while the quartal shape stays fixed','The right hand contracts its upper interval','Both fourths become thirds','The top line moves from D4 to E4'], 'The upper three notes are identical in both chords. Only the bass introduces a new reference pitch.']
]);
cases('upper-structures', [
  ['missing-leading-color','Over A7, an arranger wrote the upper triad B–D–F♯ while requesting 9, ♯11 and 13. Which edit gives the requested major upper triad?', ['Raise D to D♯','Lower B to B♭','Lower F♯ to F','Raise F♯ to G'], 'B major contains D♯. Against A7 that D♯ is ♯11, while B and F♯ supply 9 and 13.'],
  ['swap-the-hand-balance','You want an E-major triad over D7 to be heard as upper color. The bass already plays D. Which two lower notes beneath E–G♯–B best establish the intended dominant quality?', ['F♯ and C','F and C♯','D and A','E and B'], 'F♯ and C are third and minor seventh over D. The separate major triad provides the tensions.'],
  ['fixed-melody-triad-inversion','A singer holds A4 over C7. You are doubling her with a D-major upper triad in close position, keeping her A as the highest note. Which order works?', ['D4–F♯4–A4','F♯4–A4–D5','A3–D4–F♯4','D4–F4–A4'], 'D4–F♯4–A4 puts the fifth of the upper triad on top. That A is also the thirteenth of C.'],
  ['name-the-lost-extension','Your C7 upper structure was D–F♯–A. A new arrangement drops A and leaves the other two notes. Which color has been removed?', ['The natural thirteenth','The ninth','The sharp eleventh','The major third of C7'], 'D is 9, F♯ is ♯11, and A is 13 relative to the C root.'],
  ['count-a-complete-color','A C bass, E–B♭ shell and D–F♯–A triad all attack together in distinct registers. How many different pitch classes are present?', ['Six','Five','Seven','Four'], 'C, E, B♭, D, F♯ and A are six distinct classes. The natural fifth G has deliberately been left out.']
]);
cases('melody-on-top', [
  ['an-inner-note-pokes-out','A ballad has E4 as the melody over Cmaj7. The supporting B4 is poking above it. You must preserve both pitch classes while keeping B as close as possible below E4. Where does B go?', ['B3','B2','B4','B5'], 'B3 is the nearest B below the written E4. The chord stays major seven and the melody regains its top position.'],
  ['assign-a-shared-note','The melody itself supplies F over G7. With G in the bass and room for only one additional pitch, what should the inner voice add to complete the guide-tone pair?', ['B','D','A','G'], 'F already supplies the seventh. B is the major third needed to complete the pair.'],
  ['remember-an-upper-neighbor','A bar has melody D5–C5–B4 over G7. You want one unchanging inner guide tone that stays strictly below the melody and is different from every melody pitch. Choose one.', ['F4','B4','D5','F5'], 'F4 supplies the seventh throughout and sits below all three melody notes, including the final B4.'],
  ['arrange-for-a-low-singer','A vocalist moves her written D5 melody down to D4. You intend to double that exact note and keep every supporting piano voice below it. Which voicing over B♭7 meets the request?', ['B♭2–A♭3–D4','B♭2–D4–F4','B♭2–A♭3–D5','B♭2–D3–A♭4'], 'The first voicing puts the melody at D4 and retains the seventh A♭ beneath it. Each alternative puts another note above D4 or doubles a different octave.'],
  ['same-grip-new-melody','You hold C3–E3–B3–D4 for Cmaj9. The melody moves from D4 to E4 while two inner voices must remain E3 and B3. Which edit satisfies that exact instruction?', ['Move only D4 up to E4','Move E3 up to E4 and keep D4','Move all four notes up a whole step','Move B3 up to D4 and hold D4'], 'The specified inner voices remain under the fingers. E4 takes over as the new highest note while the former ninth D releases.']
]);
cases('chord-tone-targets', [
  ['a-note-in-the-barline','In a Gm7–C7–Fmaj7 phrase your rule is to land on the third of EVERY chord at its downbeat. What are the three targets?', ['B♭–E–A','D–G–C','F–B♭–E','B♭–E♭–A'], 'Gm7 has B♭, C7 has E natural, and Fmaj7 has A as their respective thirds. The middle target makes the dominant quality audible.'],
  ['retain-the-arrival','A solo bar has two eighth-note pickups and a half-note C♯ on beat one of A7. You may vary the pickups freely but want the same harmonic outline. Which feature should survive the rewrite?', ['C♯ on the first beat of A7','Both original pickup pitches in their old registers','The same total number of pitches in each bar','The original left-hand fingering'], 'The C♯ arrival is both the rhythmic anchor and the chord third. The route into it can change without erasing that outline.'],
  ['quarter-note-detour','You have G on beat three of a D7 bar followed by A on beat four. The next chord is Gm7, and you want to land on its minor third by the smallest upward interval from A. Where do you land?', ['B♭','B','D','G'], 'B♭ is the third of Gm7 and lies a semitone above A. B natural would instead suggest a major third.'],
  ['rescue-a-missed-target','Your planned line in C goes E over Cmaj7, C♯ over A7, then D over Dm7. On playback the second arrival is C natural. Which harmony has lost its intended defining third?', ['A7','Cmaj7','Dm7','All three chords'], 'C is the minor third of A. The intended A7 needs C♯ on that attack. The first E and final D can stay as played.'],
  ['target-before-notes','A chart changes from E♭maj7 to C7 in two beats and the target is E natural exactly as C7 arrives. Which written two-beat approach reaches that target on time?', ['D for one beat, E♭ for one beat, then E','D for two beats, E♭ for one beat, then E','D for half a beat, E♭ for half a beat, then E','Three quarter notes followed by E'], 'The two approach notes must consume the two beats before the change. Two quarters place E on the C7 downbeat.']
]);
cases('enclosures', [
  ['lead-into-a-flat-key','You want a two-sided chromatic enclosure around D, the third of B♭maj7. Start on the lower neighbor, jump to the upper neighbor, then land. Which order works?', ['C♯–E♭–D','E♭–C♯–D','C–C♯–D','E–E♭–D'], 'C♯ and E♭ are the immediately adjacent keys around D. The requested order specifies lower, upper, then target.'],
  ['write-the-beat-number','A chart has F on beat four, D♯ on the “and” of four and E on beat one over Cmaj7. The copyist moved the entire figure one eighth later. Where is E now?', ['On the “and” of beat one','On beat two','On beat four','On the “and” of beat four'], 'Moving every attack one eighth later moves the target past the barline by an eighth, while preserving the two-sided pitch shape.'],
  ['find-the-enclosure','A student calls D–D♯–E and F–D♯–E identical enclosures. Which observation distinguishes the second line?', ['Its two approach notes are on opposite sides of E','It takes fewer attacks to reach E','Its target is a semitone lower','Its two approach notes are both above E'], 'D and D♯ both approach E from below. F is above E and D♯ below it, so the second line encloses its target.'],
  ['land-on-a-seventh','Your earlier enclosure targeted thirds. In this bar the destination must be the minor seventh of E7. Which ending note should the neighbors surround?', ['D','D♯','G♯','B'], 'E to D is a minor seventh. D♯ would be the major seventh, G♯ the third, and B the fifth.'],
  ['avoid-the-octave-trap','For the target C5, a student writes D♭5–B4–C4 and says the resolution is one semitone. Which single note should be corrected to realize the intended register?', ['The final C4 should be C5','D♭5 should be D♭4','B4 should be B5','D♭5 should be D5'], 'B4 rises by one key to C5. A final C4 would leap down almost an octave and miss the specified target.']
]);
cases('motif-development', [
  ['keep-interval-turn','You transpose the motif G–B♭–A exactly up a whole step, keeping the upward minor third and downward semitone. Which answer has both intervals?', ['A–C–B','A–C♯–B','A–B–C','G–B♭–A♭'], 'G rises to A, B♭ to C and A to B. The directions, sizes and three-note shape survive the transposition.'],
  ['delay-without-moving-notes','A three-note idea originally attacks on beats 1, 2 and the “and” of 2. Slide the entire idea one beat later in the same bar. Where are the new attacks?', ['2, 3 and the “and” of 3','1, 3 and 4','2, the “and” of 2 and 3','The “and” of 1, 2 and 3'], 'Add one quarter-note beat to each original onset. All three pitches can stay in place while the rhythm is displaced.'],
  ['trim-the-tail','The motif is C–E♭–F–G. Your variation must use just the three-note opening fragment, keeping the pitches in order. What do you play?', ['C–E♭–F','E♭–F–G','C–F–G','G–F–E♭'], 'Taking the head of the motif preserves its first three notes and eliminates only the tail G.'],
  ['change-one-parameter','You want the class to hear the effect of articulation by itself on A–C–B. Which comparison isolates that change?', ['Same pitches and attack times, shorter releases on the repeat','Same pitches, all attacks one beat later','Same rhythm, all notes up a fourth','Same first note, different last two pitches'], 'Articulation can change the duration and separation of sounds while their pitch and onset stay fixed.'],
  ['keep-the-last-note','In four short answers you keep the final note G but change every earlier pitch. What additional detail would give a listener a recurring RHYTHMIC link while preserving that freedom?', ['Give each answer the same short–short–long opening rhythm','Make each answer end in a different octave','Use a different tempo in every answer','Double the bass line throughout'], 'A recurring attack-and-duration pattern ties phrases together even when their opening pitches change.']
]);
cases('blues-language', [
  ['piano-grace-gesture','On a C7 blues, your upper line should brush the minor third and settle on the chord’s major third. Which order of adjacent piano keys captures that direction?', ['E♭ briefly, then E','E briefly, then E♭','G♭ briefly, then G','B♭ briefly, then B'], 'E♭ is the minor-third color and E is the major third of the C7 harmony. The short-to-long upward gesture leans into the chord tone.'],
  ['listen-to-a-held-blue-note','The accompanist sounds E natural in C7 while the soloist sustains E♭. Which two functions are sounding at once?', ['Chordal major third and melodic minor third','Major seventh and root','Dominant ninth and minor third','Two versions of the fifth'], 'Both notes have a third relationship to the C root. The friction comes from hearing the blue inflection against the chord third.'],
  ['move-a-blues-answer','On D7 you answer F–F♯–A. The next bar is G7, and you want the same local three-degree gesture there. How does the answer change?', ['B♭–B–D','F–F♯–A','B–B♭–D','A♭–A–C'], 'The gesture uses minor third, major third and fifth. Those degrees of G are B♭, B and D.'],
  ['landing-back-on-i','A B♭ blues is returning from E♭7 to B♭7. Instead of continuing the local E♭ gesture G♭–G, you want a blue third resolving into the new chord’s major third. Which target do you sustain?', ['D','G','D♭','A♭'], 'The local gesture on B♭ is D♭–D. D is the major third of the returning B♭7 chord.'],
  ['change-the-dwell-time','A recording has A♭ as a quick pickup to A over F7. You want to study the sound of the blue third against the chord for longer while keeping that pitch. What edit directly does this?', ['Lengthen A♭ before the move to A','Move A♭ to B♭','Lengthen only the final A','Move the bass from F to B'], 'Holding A♭ while F7 continues extends the audible minor-third color against its major-third harmony.']
]);
cases('dorian-color', [
  ['identify-the-missing-context','A rehearsal chart gives only Am7 with no melody, color tones or neighboring harmony. A pianist claims this uniquely specifies either F or F♯. What information would settle the choice most directly?', ['A written or recorded sixth in the melody','A louder A in the bass','A second statement of A–C–E–G','The instrument’s sustain-pedal setting'], 'Am7 contains no sixth. F♯ suggests A Dorian while F suggests A natural minor, so an actual melodic sixth distinguishes them in this exercise.'],
  ['keep-the-same-minor-shell','To compare G Dorian with G natural minor, keep G, B♭, D and F in your left-hand exercise. Which right-hand pair changes ONLY the sixth between takes?', ['E in one take and E♭ in the other','B in one and B♭ in the other','F♯ in one and F in the other','A in one and A♭ in the other'], 'The sixth of G is E and its lowered form is E♭. Both versions retain the written minor seventh chord.'],
  ['modal-bridge-shift','A modal bridge takes the entire D-Dorian texture up a semitone to E♭ Dorian. Your original melody emphasized B natural. Which pitch keeps that same modal job in the bridge?', ['C natural','C♭','B♭','D♭'], 'B is the major sixth above D. One semitone higher it becomes C, the major sixth above E♭.'],
  ['keep-a-dorian-seven','The melody on Em7 has C♯ as its sixth. You want E Dorian. Which seventh completes its upper 5–6–7 line?', ['D natural','D♯','C natural','E natural'], 'E Dorian has B–C♯–D as fifth, sixth and minor seventh. Using D♯ would introduce a major seventh.'],
  ['hear-the-stable-frame','A student changes both the bass and the sixth between two takes and struggles to hear Dorian versus natural minor on D. Which retake isolates the intended comparison?', ['Keep D and the same Dm7 voicing, then alternate B and B♭ in one register','Move the second take to A minor','Alternate two inversions without a sixth','Change tempo and chord root together'], 'Holding the tonal center and voicing steady lets the difference between B and B♭ be heard as a change of sixth.']
]);
cases('bebop-passing-tone', [
  ['remove-before-the-barline','Over C7, play high C–B–B♭–A–G–F–E–D in eighth notes from beat one. If you remove B and play the remaining notes consecutively, on which subdivision does B♭ now enter?', ['The “and” of beat one','Beat two','The “and” of beat two','Beat three'], 'Without B, B♭ becomes the second attack. The second eighth of the bar is the offbeat of one.'],
  ['bartime-with-a-tie','A descending line over G7 has a silent half-beat exactly where F♯ was passing between G and F. All later attacks stay at their written times. What does this substitution of a rest preserve?', ['The downbeat placement of F and later chord tones','The audible chromatic pitch F♯','A sounding scale note on every eighth','A change to compound meter'], 'The rest occupies the same subdivision as the removed note. Later notes keep their positions even though the passing pitch is silent.'],
  ['beyond-the-root','A student writes C♯ as an added chromatic passing pitch for D Mixolydian. Which pair does C♯ connect by adjacent semitones when the line descends?', ['D and C','C and B','E and D','A and G'], 'Upper D descends through C♯ to C natural, the chordal seventh of D7.'],
  ['odd-number-of-attacks','On F7 you start with F on beat one and play uninterrupted eighths. A single extra attack is inserted before a planned numbered-beat target, and all following notes retain eighth-note length. How far does the target shift?', ['One eighth late','One quarter late','One eighth early','It stays on the same subdivision'], 'Adding one eighth before the target pushes its arrival forward in time by that duration. Remove an equivalent subdivision elsewhere to restore alignment.'],
  ['avoid-a-false-formula','A pianist plays the dominant bebop collection starting on its ninth on beat one, then assumes every numbered beat must be a chord tone. Why is the first beat enough to test that claim?', ['The ninth sits on beat one and is an extension','The ninth is always the chord’s root','A dominant bebop collection has no ninth','The ninth automatically changes the time signature'], 'The eight-note pool makes certain alignments available. Starting degree and rhythmic entry determine which notes actually fall on strong beats.']
]);
cases('trade-two-bars', [
  ['two-bars-in-three','A drummer calls for two-bar exchanges in a jazz waltz in 3/4. Each player starts on beat one. How many quarter-note beats does the pianist have before handing over?', ['Six','Eight','Three','Twelve'], 'Two bars of 3/4 contain six quarter-note beats. The length of a trading unit follows the current meter.'],
  ['short-last-call','The horn uses only the first bar of its two-bar turn, then releases. Your agreed entrance remains beat one of the following two-bar unit. What do you do during the horn’s unused second bar?', ['Keep counting its three or four beats as the meter requires and wait for your downbeat','Begin your full turn immediately on that empty bar','Restart the form when the horn breathes','Shorten all subsequent turns by a bar'], 'The exchange follows the agreed bar count. Silence inside the horn’s turn still occupies musical time.'],
  ['bridge-under-the-reply','In a 32-bar AABA tune with eight-bar sections, the caller has bars 15–16. Which section’s harmony must your next two-bar answer follow?', ['The beginning of the bridge','The end of the first A','The start of the final A','The next chorus’s opening A'], 'The answer starts at bar 17, the beginning of B. Tracking the form prevents an answer written for an A harmony from straying into the bridge.'],
  ['respond-to-rhythm-only','A horn’s call begins with two eighths and a half note. You are asked to answer its rhythm while leaving its actual pitches to the horn. Which opening follows that instruction?', ['Two eighths and a half note on different pitches','The same pitches as three quarter notes','Three half notes at twice the tempo','The final pitch held for two bars'], 'The first option retains the opening durations while giving the piano an independent set of notes.'],
  ['recover-a-lost-exchange','The bassist signals the start of bar nine of a twelve-bar blues. The horn has bars nine and ten, and you have the next two. Which pair of bars should you count as your whole turn?', ['Eleven and twelve','Ten and eleven','Twelve and one','Nine and ten'], 'The two-bar response completes this chorus. The next caller can enter on bar one of the next chorus.']
]);

for (const [index,key] of keys.entries()) {
  shells(key,index);
  rootless(key,index);
  extensions(key,index);
  dropSpacings(key,index);
  quartal(key,index);
  upperStructures(key,index);
  melodyVoicings(key,index);
  chordTargets(key,index);
  enclosurePractice(key,index);
  motifs(key,index);
  bluesThirds(key,index);
  dorianColor(key,index);
  bebopTiming(key,index);
  trading(key,index);
}
