import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';
import { lessons } from '../studio/content/curriculum.js';
import { questions } from '../studio/content/quizzes.js';
import { questionScore } from '../studio/content/score-references.js';
import { hit, midiForPitch, pitchForMidi } from '../studio/content/score-study.js';
import { beatsPerBar, notate, passage } from '../studio/score-model.js';
import { pianoExercise, pianoSkills, keyCycle } from '../studio/content/piano-exercises.js';

const abcjs = createRequire(import.meta.url)('../studio/vendor/abcjs/abcjs-basic-min.js');
const sortNotes = (a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
const ticks = (quarters) => Math.round(quarters * 240);

function verifyEngraving(score, id, width = 420, labels = false) {
  const { abc, expressive, ranges } = notate(score, { width, labels });
  const [tune] = abcjs.parseOnly(abc);
  assert.deepEqual(tune.warnings ?? [], [], id);
  const printed = tune
    .setUpAudio({ chordsOff: true, qpm: 120 })
    .tracks.flatMap((track) =>
      track
        .filter((n) => n.cmd === 'note' && n.volume !== 0)
        .map((n) => [ticks(n.start * 4), n.pitch, ticks(n.duration * 4)]),
    )
    .sort(sortNotes);
  let clock = 0,
    shown = 0;
  const expected = score.events
    .flatMap((event) => {
      clock += event.beats;
      const last = shown;
      shown = expressive ? Math.max(last + 1 / 16, Math.round(clock * 4) / 4) : clock;
      return event.notes.map((n) => [ticks(last), n, ticks(shown - last)]);
    })
    .sort(sortNotes);
  assert.deepEqual(printed, expected, id + ' notes and durations');
  assert.equal(new Set(ranges.map((r) => r.event)).size, score.events.length, id + ' highlight mapping');
}

test('every lesson engraves the original pitches, attacks, durations and rests on narrow and wide staves', () => {
  for (const lesson of lessons) {
    verifyEngraving(lesson.example, lesson.id, 308, true);
    verifyEngraving(lesson.example, lesson.id, 900, true);
    if (lesson.extended) {
      const beats = lesson.example.events.reduce((sum, e) => sum + e.beats, 0);
      const measures = beats / beatsPerBar(lesson.example);
      assert.ok(Math.abs(measures - Math.round(measures)) < 0.00001, lesson.id + ' has complete bars');
      assert.ok(
        lesson.scoreChecks.length >= 2 && lesson.steps.length === 3 && lesson.sources.length,
        lesson.id,
      );
    }
  }
});

test('all transposed piano cues and model answers engrave exactly as played', () => {
  for (const skill of pianoSkills) {
    for (const key of keyCycle) {
      const ex = pianoExercise(skill, key);
      verifyEngraving(ex.cue, skill.id + ' cue ' + key, 308, true);
      verifyEngraving(ex.model, skill.id + ' model ' + key, 308);
    }
  }
});

test('every quiz and every notated answer has a playable score with corresponding pitches and rhythm', () => {
  for (const q of questions) {
    const view = questionScore(q);
    verifyEngraving(view.score, q.id);
    if (q.scoreMode === 'listen') {
      assert.equal(q.score, q.audio, q.id);
      assert.equal(view.earTest, true, q.id);
    }
    if (q.alternateScore) {
      verifyEngraving(q.alternateScore, q.id + ' take B', 308);
      assert.equal(q.score.bpm, q.alternateScore.bpm);
      assert.equal(q.score.meter, q.alternateScore.meter);
      const audible = (s) => s.events.map((e) => [e.notes, ticks(e.beats)]);
      const length = (s) => s.events.reduce((sum, e) => sum + e.beats, 0);
      assert.equal(ticks(length(q.score)), ticks(length(q.alternateScore)), q.id);
      assert.notDeepEqual(audible(q.score), audible(q.alternateScore), q.id);
    }
    if (q.choiceScores) {
      assert.equal(q.choiceScores.length, q.choices.length, q.id);
      for (const [i, option] of q.choiceScores.entries())
        verifyEngraving(option, q.id + ' choice ' + i, 250);
    }
  }
});

test('key signatures retain enharmonic spellings, cancellations and tied notes across barlines', () => {
  for (const key of ['Cb', 'F#', 'F#m', 'Bbm', 'Gb', 'Eb', 'C', 'C#']) {
    for (let midi = 33; midi <= 88; midi++) assert.equal(midiForPitch(pitchForMidi(midi, key)), midi);
  }
  const s = {
    meter: '4/4',
    key: 'Gb',
    bpm: 70,
    events: [
      hit('', 3, 'Gb2 | Bb3 Fb4'),
      hit('', 2, 'Cb3 | Bbb3 D4'),
      hit('', 1, 'Cb3 | Bbb3 Db4'),
      hit('', 2, 'Gb2 | Bb3 Db4'),
    ],
  };
  verifyEngraving(s, 'enharmonic tie', 300, true);
  assert.match(notate(s).abc, /__/);
});

test('isolating a bar preserves a sustained tone or silence crossing its barline', () => {
  const score = {
    meter: '4/4',
    key: 'C',
    events: [hit('', 3, 'E4'), hit('', 2, 'F4'), hit('', 3, 'G4')],
  };
  assert.deepEqual(
    passage(score, 0).events.map((e) => e.beats),
    [3, 1],
  );
  const second = passage(score, 1);
  assert.deepEqual(second.indices, [1, 2]);
  assert.deepEqual(
    second.events.map((e) => [e.notes[0], e.beats]),
    [
      [65, 1],
      [67, 3],
    ],
  );
  assert.deepEqual(passage(score, null, 2).indices, [2]);
  const rest = { ...score, events: [hit('', 8, '')] };
  assert.deepEqual(
    passage(rest, 1).events.map((e) => [e.notes, e.beats]),
    [[[], 4]],
  );
});

test('uneven meter retains the authored dotted-quarter group on either side of the barline', () => {
  const lesson = lessons.find((l) => l.id === 'seven-eighths-groups');
  const { abc, ranges } = notate(lesson.example);
  assert.match(abc, /M:7\/8/);
  assert.equal(ranges.length, lesson.example.events.length * 2);
  for (const index of [2, 5, 6, 9]) {
    assert.equal(lesson.example.events[index].beats, 1.5);
    const token = ranges.find((r) => r.event === index);
    assert.match(abc.slice(token.start, token.end), /3$/);
  }
});

test('form sections cover each complete head and isolate the same events as the full score', () => {
  for (const id of [
    'minor-blues-low-water',
    'abac-the-typesetter',
    'footbridge-waltz-performance',
    'market-after-dark-performance',
    'session-locksmith-blues',
    'session-window-seat-bossa',
  ]) {
    const { example: score } = lessons.find((lesson) => lesson.id === id);
    const length = beatsPerBar(score);
    let nextBar = 1;
    const events = [];
    for (const { name, firstBar, lastBar } of score.sections) {
      assert.ok(name.trim() && lastBar >= firstBar, id);
      assert.equal(firstBar, nextBar, id);
      const count = lastBar - firstBar + 1;
      const selected = passage(score, firstBar - 1, 0, count);
      assert.equal(
        selected.events.reduce((n, e) => n + e.beats, 0),
        length * count,
        id,
      );
      events.push(...selected.events);
      nextBar = lastBar + 1;
    }
    assert.deepEqual(events, score.events, id);
  }
});
