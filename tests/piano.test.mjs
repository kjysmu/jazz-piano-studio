import test from 'node:test';
import assert from 'node:assert/strict';
import {
  pianoSkills,
  pianoExercise,
  gradePiano,
  pianoHistory,
  nextPianoKey,
  keyCycle,
  pianoItem,
} from '../studio/content/piano-exercises.js';
import { lessons } from '../studio/content/curriculum.js';

test('piano skills transpose the cue, prompt, model and grading in all twelve keys', () => {
  const ids = new Set(lessons.map((l) => l.id));
  assert.equal(new Set(pianoSkills.map((s) => s.id)).size, pianoSkills.length);
  for (const skill of pianoSkills) {
    assert.ok(ids.has(skill.lesson), skill.id);
    const reference = pianoExercise(skill, 0);
    for (const key of keyCycle) {
      const ex = pianoExercise(skill, key);
      const shift = key > 6 ? key - 12 : key;
      assert.doesNotMatch(ex.prompt, /[{}]/);
      assert.deepEqual(
        ex.notes,
        reference.notes.map((n) => n + shift),
      );
      assert.deepEqual(
        ex.model.events.flatMap((e) => e.notes),
        ex.notes,
      );
      assert.deepEqual(
        ex.cue.events.flatMap((e) => e.notes),
        reference.cue.events.flatMap((e) => e.notes.map((n) => n + shift)),
      );
      assert.ok(ex.notes.every((n) => n >= 21 && n <= 108));
      assert.ok(gradePiano(ex, ex.notes).correct);
      assert.ok(
        gradePiano(
          ex,
          ex.notes.map((n) => n - 12),
        ).correct,
      );
      assert.equal(gradePiano(ex, []).correct, false);
      assert.equal(
        gradePiano(
          ex,
          ex.notes.map((n) => n + 1),
        ).correct,
        false,
      );
      if (skill.kind === 'chord') {
        const inversion = ex.notes.map((n, i) => n + (i % 2 ? -12 : 0)).reverse();
        assert.ok(gradePiano(ex, inversion).correct);
        assert.equal(
          gradePiano(
            ex,
            ex.notes.map(() => ex.notes[0]),
          ).correct,
          false,
        );
      } else {
        const broken = [...ex.notes];
        broken[1] += 12;
        const result = gradePiano(ex, broken);
        assert.equal(result.correct, false);
        assert.match(result.feedback, /Note 2/);
      }
    }
  }
  const guide = pianoSkills.find((skill) => skill.id === 'sub-guides');
  assert.deepEqual(pianoExercise(guide, 0).pitches, ['F4', 'Cb5']);
  const line = pianoSkills.find((skill) => skill.id === 'enclosure');
  assert.deepEqual(pianoExercise(line, 5).pitches, ['Bb4', 'G#4', 'A4']);
});

test('a skill advances around the fourth cycle, counts successful keys once and revisits misses', () => {
  const skill = pianoSkills[0];
  const record = (key, correct) => ({ type: 'keyboard', item: pianoItem(skill, key), correct });
  const list = [
    record(0, true),
    record(0, true),
    record(5, false),
    { type: 'answer', item: pianoItem(skill, 3), correct: true },
    { type: 'keyboard', item: pianoItem(pianoSkills[1], 0), correct: true },
  ];
  let history = pianoHistory(list, skill);
  assert.equal(history.attempts, 3);
  assert.deepEqual([...history.passed], [0]);
  assert.deepEqual([...history.attempted], [0, 5]);
  assert.equal(nextPianoKey(0, history), 10);
  list.push(...keyCycle.slice(2).map((key) => record(key, true)));
  history = pianoHistory(list, skill);
  assert.equal(nextPianoKey(0, history), 5);
  list.push(record(5, true));
  assert.equal(pianoHistory(list, skill).passed.size, 12);
  assert.equal(nextPianoKey(0, pianoHistory(list, skill)), 5);
});
