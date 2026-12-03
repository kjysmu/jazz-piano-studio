import { beatsPerBar, passage, prettyPitch } from '../score-model.js';
import { makeStudyQuestion } from './study-question.js';

export function excerpt(score, first, last = first) {
  const { events } = passage(score, first - 1, 0, last - first + 1);
  return {
    key: score.key,
    meter: score.meter,
    bpm: score.bpm,
    staff: score.staff,
    startBar: first,
    events,
    showChords: true,
  };
}

function leftStaff(score) {
  const events = [];
  for (const event of score.events) {
    if (event.holdLeft && events.length) {
      events.at(-1).beats += event.beats;
    } else {
      events.push({
        beats: event.beats,
        notes: event.notes.slice(0, event.lowerCount),
        pitches: event.pitches.slice(0, event.lowerCount),
      });
    }
  }
  return { ...score, staff: 'bass', events };
}
function describe(score) {
  return score.events
    .map((e) => (e.pitches.map(prettyPitch).join(' + ') || 'rest') + ' (' + e.beats + ')')
    .join(', ');
}
function melody(score) {
  const events = [];
  for (const e of score.events) {
    if (e.holdRight && events.length) events.at(-1).beats += e.beats;
    else {
      const sounding = e.notes.length > (e.lowerCount || 0);
      events.push({
        notes: sounding ? e.notes.slice(-1) : [],
        pitches: sounding ? e.pitches.slice(-1) : [],
        beats: e.beats,
      });
    }
  }
  return { events };
}
function lineKey(score) {
  return JSON.stringify(melody(score).events.map((e) => [e.notes, e.beats]));
}
function alternatives(items, target, key, offset) {
  const found = new Map([[key(target), target]]);
  for (let i = 0; i < items.length && found.size < 4; i++) {
    const item = items[(offset + i) % items.length];
    if (!found.has(key(item))) found.set(key(item), item);
  }
  if (found.size !== 4) throw new Error('Need four distinct musical choices');
  return [...found.values()];
}

export function arrangementQuestions(lesson) {
  const result = [];
  // The four-choice texture questions compare the lead, shells, rootless and performance settings.
  // A fifth edition has its own model versus reharmonization listening question.
  const versions = lesson.versions || lesson.editions.slice(0, 4);
  const first = 1 + (lesson.example.band?.introBars || 0);
  const length = lesson.example.band?.bars.length || 8;
  const bars = Array.from({ length: length - first + 1 }, (_, i) => first + i);
  const prompts = Array.from({ length: 8 }, (_, i) => bars[Math.floor((i * bars.length) / 8)]);
  const bassKey = (score) => JSON.stringify(score.events.map((e) => [e.notes, e.beats]));
  const bass = [];
  const seen = new Set();
  for (const bar of bars) {
    for (const version of versions.slice(1)) {
      const line = leftStaff(excerpt(version.score, bar));
      const key = bassKey(line);
      if (!seen.has(key) && line.events.some((e) => e.notes.length)) {
        seen.add(key);
        bass.push(line);
      }
    }
  }
  function add(family, variant, score, prompt, choices, explanation, listening = false, options) {
    const count = score.events.reduce((n, e) => n + e.beats, 0) / beatsPerBar(score);
    const caption =
      lesson.title +
      ' · ' +
      (count === 1
        ? 'bar ' + score.startBar
        : 'bars ' + score.startBar + '–' + (score.startBar + count - 1));
    const q = makeStudyQuestion({
      lesson: lesson.id,
      family,
      variant,
      prompt: prompt + ' (' + caption + ', ' + variant + ')',
      choices,
      explanation,
      audio: listening ? score : undefined,
    });
    q.questionText = prompt;
    q.scoreCaption = caption;
    q.scoreMode = listening ? 'listen' : 'read';
    q.score = score;
    if (options)
      q.choiceScores = q.choices.map((choice) => ({
        ...options[choices.indexOf(choice)],
        startBar: 1,
        showChords: false,
      }));
    result.push(q);
  }
  for (const [i, check] of lesson.scoreChecks.entries()) {
    add(
      'score-interpret-the-study',
      'check-' + (i + 1),
      excerpt(versions[check.version].score, check.firstBar, check.lastBar),
      check.prompt,
      check.choices,
      check.explanation,
    );
  }
  for (const [index, bar] of prompts.entries()) {
    const version = versions[1 + (index % 3)];
    const lead = excerpt(versions[0].score, bar);
    const settings = bars.map((n) => excerpt(version.score, n));
    const options = alternatives(settings, settings[bar - first], lineKey, bar + 1);
    const names = options.map((s) => describe(melody(s)));
    add(
      'arrange-follow-melody',
      'melody-' + bar,
      lead,
      'Which piano setting keeps the printed melody on top, with the same attack times?',
      names,
      'Follow the highest right-hand notes and their rests. The matching line in ' +
        version.title +
        ' is ' +
        describe(melody(lead)) +
        '. Durations are in quarter beats.',
      false,
      options,
    );

    // Vary the source texture and keep the four bass choices distinct by sound.
    const target = bass[Math.floor((index * bass.length) / prompts.length)];
    const choices = alternatives(bass, target, bassKey, bar * 5);
    add(
      'arrange-hear-bass',
      'bass-' + bar,
      target,
      'Which bass staff matches the left hand you hear?',
      choices.map(describe),
      'Count the low attacks and listen for single notes, stacks and releases. Read the answer in quarter beats and play it under the melody of bar ' +
        target.startBar +
        '.',
      true,
      choices,
    );
  }
  // Find a two-bar window where the performance differs audibly from every example.
  const windows = prompts
    .filter((_, i) => i % 2 === 0)
    .map((start) => {
      if (!lesson.editions) return start;
      for (let n = 0; n < bars.length; n++) {
        const bar = bars[(start - first + n) % bars.length];
        if (bar === length) continue;
        const lines = versions.map((v) => bassKey(leftStaff(excerpt(v.score, bar, bar + 1))));
        if (new Set(lines).size === 4) return bar;
      }
      throw Error('No distinct comparison for ' + lesson.id);
    });
  for (const [i, first] of windows.entries()) {
    const version = versions[[2, 3, 1, 3][i]];
    const target = excerpt(version.score, first, first + 1);
    const others = versions.filter((v) => v !== version);
    const options = [target, ...others.map((v) => excerpt(v.score, first, first + 1))];
    const names = [version, ...others].map((v) => v.title);
    add(
      'arrange-hear-texture',
      'texture-' + first,
      target,
      'Which two-bar setting matches the piano recording?',
      names,
      'Listen first to the bass register and attack pattern. Then follow the top line. This is the “' +
        version.title +
        '” setting. ' +
        version.guide,
      true,
      options,
    );
  }
  return result;
}
