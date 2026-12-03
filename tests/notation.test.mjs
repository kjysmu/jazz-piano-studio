import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';
import { lessons } from '../studio/content/curriculum.js';
import { library, keysFor } from '../studio/arranger-library.js';
import { compile, startingState, reharmonized } from '../studio/content/arranger-model.js';
import { pianoAttacks } from '../studio/audio.js';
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
  const attacks = pianoAttacks(score.events);
  if (!score.events.some((e) => e.holdLeft || e.holdRight)) {
    assert.deepEqual(
      attacks.map((group) => group.map((n) => [n.midi, n.beats])),
      score.events.map((e) => e.notes.map((midi) => [midi, e.beats])),
      id + ' unchanged attacks',
    );
  }
  const expected = score.events
    .flatMap((event, index) => {
      clock += event.beats;
      const last = shown;
      shown = expressive ? Math.max(last + 1 / 16, Math.round(clock * 4) / 4) : clock;
      return attacks[index].map((n) => [
        ticks(last),
        n.midi,
        ticks(expressive ? shown - last : n.beats),
      ]);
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

function melody(score) {
  const line = [];
  for (const e of score.events) {
    if (e.holdRight && line.length) line.at(-1)[1] += e.beats;
    else line.push([e.notes.length > e.lowerCount ? e.notes.at(-1) : null, e.beats]);
  }
  return line;
}
test('arrangements keep the lead melody, fit two hands and sustain each staff independently', () => {
  const studies = lessons.filter((l) => l.versions);
  assert.equal(studies.length, 10);
  for (const l of studies) {
    assert.equal(l.versions.length, 4);
    assert.equal(
      l.example.events.reduce((total, e) => total + e.beats, 0),
      32,
    );
    for (const v of l.versions) {
      const id = l.id + ' ' + v.title;
      assert.deepEqual(melody(v.score), melody(l.example), id);
      verifyEngraving(v.score, id, 295, true);
      verifyEngraving(v.score, id, 985, true);
      let previous;
      for (const e of v.score.events) {
        const left = e.notes.slice(0, e.lowerCount),
          right = e.notes.slice(e.lowerCount);
        for (const hand of [left, right]) {
          assert.deepEqual(
            hand,
            [...new Set(hand)].sort((a, b) => a - b),
            id,
          );
          if (hand.length) assert.ok(hand.at(-1) - hand[0] <= 12, id);
        }
        if (left.length && right.length) assert.ok(left.at(-1) < right[0], id);
        if (e.holdLeft) assert.deepEqual(left, previous.left, id);
        if (e.holdRight) assert.deepEqual(right, previous.right, id);
        previous = { left, right };
      }
    }
  }
  const walk = studies.find((l) => l.id === 'arrange-avalon').versions[3].score;
  const bars = passage(walk, 4, 0, 2).events;
  assert.deepEqual(
    pianoAttacks(bars, 'right')[0].map((n) => [n.midi, n.beats]),
    [
      [59, 6],
      [67, 6],
    ],
  );
  assert.equal(pianoAttacks(bars, 'left').flat().length, 8);
  assert.equal(pianoAttacks(passage(walk, 5).events, 'right')[0][0].beats, 2);
});

test('the editable scores engrave their sounding pitches, ties and rhythms in all twelve keys', () => {
  for (const tune of library)
    for (const key of keysFor(tune)) {
      const { score } = compile(tune, { ...startingState(tune), key });
      verifyEngraving(score, tune.id + ' ' + key, 720, true);
      if (tune.alternate)
        verifyEngraving(
          compile(tune, { ...reharmonized(tune), key }).score,
          tune.id + ' alternate ' + key,
          420,
          true,
        );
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

test('arranging quizzes use distinct sounding options, audible excerpts and one matching listening answer', () => {
  function sound(score) {
    let beat = 0;
    const attacks = pianoAttacks(score.events);
    return JSON.stringify(
      score.events.flatMap((event, i) => {
        const onset = beat;
        beat += event.beats;
        return attacks[i].map((note) => [onset, note.midi, note.beats]);
      }),
    );
  }
  for (const lesson of lessons.filter((l) => l.versions || l.editions)) {
    const bass = new Set();
    const pool = questions.filter((q) => q.lesson === lesson.id);
    assert.equal(pool.length, lesson.reharmTitle ? 25 : 24, lesson.id);
    for (const q of pool) {
      const heard = sound(q.score);
      assert.notEqual(heard, '[]', q.id);
      if (q.alternateScore) assert.notEqual(heard, sound(q.alternateScore), q.id);
      if (q.choiceScores) {
        const sounds = q.choiceScores.map(sound);
        assert.equal(new Set(sounds).size, 4, q.id);
        if (q.audio) assert.equal(sounds[q.answer], heard, q.id);
        if (q.family === 'arrange-follow-melody') {
          const lines = q.choiceScores.map((s) => JSON.stringify(melody(s)));
          assert.equal(new Set(lines).size, 4, q.id);
          assert.equal(lines[q.answer], JSON.stringify(melody(q.score)), q.id);
        }
      }
      if (q.family === 'arrange-hear-bass') {
        assert.ok(!bass.has(heard), q.id);
        bass.add(heard);
      }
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
