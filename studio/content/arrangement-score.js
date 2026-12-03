import { example, hit } from './score-study.js';

// Each string is one bar. Spaces separate attacks, + joins simultaneous notes,
// : gives quarter beats, ~ carries a hand across a barline and - is a rest.
function barEvents(bar) {
  const tokens = bar.split(' ');
  const events = tokens.map((token) => {
    const [value, length] = token.replace(/^~/, '').split(':');
    return { value, beats: length ? Number(length) : 4 / tokens.length, held: token.startsWith('~') };
  });
  if (events.reduce((sum, e) => sum + e.beats, 0) !== 4) throw new Error('Incomplete bar ' + bar);
  return events;
}

function joinBar(changes, bass, tune) {
  const parts = [changes, bass, tune].map(barEvents);
  const events = [];
  while (parts[0].length) {
    const [symbol, left, right] = parts.map((part) => part[0]);
    const beats = Math.min(symbol.beats, left.beats, right.beats);
    const notes = (part) => (part.value === '-' ? '' : part.value.replaceAll('+', ' '));
    const event = hit('', beats, notes(left) + ' | ' + notes(right));
    if (!symbol.held) event.chord = symbol.value;
    if (left.held) event.holdLeft = true;
    if (right.held) event.holdRight = true;
    event.chordMelody = true;
    events.push(event);
    for (const part of parts) {
      part[0].beats -= beats;
      if (!part[0].beats) part.shift();
      else part[0].held = true;
    }
  }
  return events;
}

export function arrangement(song) {
  const lead = { title: 'Lead sheet', guide: song.lead, tips: song.tips };
  const sections = [
    { name: 'First phrase', firstBar: 1, lastBar: 4 },
    { name: 'Second phrase', firstBar: 5, lastBar: 8 },
  ];
  for (const version of [lead, ...song.versions]) {
    for (const [firstBar, lastBar] of version.tips) {
      if (
        firstBar !== lastBar &&
        !sections.some((s) => s.firstBar === firstBar && s.lastBar === lastBar)
      )
        sections.push({ name: 'Study', firstBar, lastBar });
    }
  }
  const versions = [lead, ...song.versions].map((version, i) => {
    const events = song.melody.flatMap((line, bar) =>
      joinBar(
        (version.changes || song.changes)[bar],
        i ? version.left[bar] : '-',
        version.right?.[bar + 1] || line,
      ),
    );
    const score = example(song.tune + ' · ' + version.title, version.guide, song.bpm, events, {
      key: song.key,
      staff: i ? 'grand' : 'treble',
      sections,
    });
    return { title: version.title, guide: version.guide, tips: version.tips, score };
  });
  return {
    id: 'arrange-' + song.id,
    title: song.tune,
    track: 'repertoire',
    minutes: song.minutes || 32,
    level: song.level,
    summary: song.summary,
    technique: song.technique,
    credit: song.credit,
    versions,
    example: versions[0].score,
    explanation: song.explanation,
    steps: song.steps,
    check: song.check,
    bandLesson: song.bandLesson,
    reading: { [song.source]: song.print, ...song.reading },
    scoreChecks: song.questions,
    comparisons: song.comparisons,
  };
}

export const question = (version, firstBar, lastBar, prompt, choices, explanation) => ({
  version,
  firstBar,
  lastBar,
  prompt,
  choices,
  explanation,
});
export const compare = (id, from, to, firstBar, lastBar, prompt, choices, explanation) => ({
  id,
  from,
  to,
  firstBar,
  lastBar,
  prompt,
  choices,
  explanation,
});
