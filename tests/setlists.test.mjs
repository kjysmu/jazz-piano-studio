import test from 'node:test';
import assert from 'node:assert/strict';
import {
  charts,
  getChart,
  bandPlan,
  rangeFor,
  chorusBeats,
  formPosition,
} from '../studio/band-arrangements.js';
import {
  programScores,
  setEntry,
  entrySeconds,
  programRoute,
  programSignature,
} from '../studio/set-programs.js';
import { lessons } from '../studio/content/curriculum.js';
import { questionById, tuneQuizIds } from '../studio/quiz-planner.js';
import { passage } from '../studio/score-model.js';

test('programs have valid ordered charts, count-ins, and reproducible music times', () => {
  const programmed = new Set();
  for (const template of programScores) {
    const entries = template.tunes.map(([id, n]) => setEntry(id, n));
    const program = { ...template, entries };
    assert.ok(entries.length >= 3);
    for (const [i, entry] of entries.entries()) {
      assert.ok(entry);
      const chart = charts.find((c) => c.id === entry.id);
      const plan = bandPlan(chart, rangeFor(chart, -1), entry.choruses);
      const clicks = plan.items.filter((e) => e.type === 'count').length;
      assert.equal(entrySeconds(entry), ((clicks + plan.beats) * 60) / entry.bpm);
      assert.equal(
        programRoute(program, i),
        'bandstand/' + entry.id + '?set=' + template.id + '&slot=' + (i + 1),
      );
      programmed.add(entry.id);
    }
    const changed = {
      ...program,
      entries: entries.map((entry, i) => (i ? entry : { ...entry, bpm: entry.bpm + 1 })),
    };
    assert.notEqual(programSignature(program), programSignature(changed));
    if (program.id === 'club') {
      const minutes = entries.reduce((sum, entry) => sum + entrySeconds(entry), 0) / 60;
      assert.ok(minutes >= 35 && minutes <= 50);
    }
  }
  assert.deepEqual(programmed, new Set(charts.map((c) => c.id)));
  assert.equal(setEntry('unknown'), null);
});

test('every tune quiz mixes its own interpretation, listening and score reading, and each cued excerpt matches the piano part', () => {
  for (const chart of charts) {
    const ids = tuneQuizIds(chart.id, new Map(), () => 0.52);
    assert.equal(new Set(ids).size, 8, chart.id);
    const questions = ids.map((id) => questionById.get(id));
    assert.ok(questions.every((q) => q.lesson === chart.id && q.score));
    assert.equal(questions.filter((q) => q.scoreMode === 'listen').length, 2);
    assert.equal(questions.filter((q) => q.alternateScore).length, 1);
    const authored = questions.filter((q) => q.family === 'score-interpret-the-study');
    const lesson = lessons.find((l) => l.id === chart.id);
    assert.equal(authored.length, Math.min(4, lesson.scoreChecks.length));
    for (const q of authored) {
      const check = lesson.scoreChecks.find((c) => c.prompt === q.questionText);
      assert.equal(q.choices[q.answer], check.choices[0]);
      if (!lesson.setTune) continue;
      assert.ok(
        check.firstBar >= 1 && check.lastBar >= check.firstBar && check.lastBar <= chart.bars.length,
      );
      assert.equal(q.score.startBar, check.firstBar);
      const expected = passage(chart.score, check.firstBar - 1, 0, check.lastBar - check.firstBar + 1);
      assert.deepEqual(
        q.score.events.map((e) => [e.notes, e.beats]),
        expected.events.map((e) => [e.notes, e.beats]),
      );
    }
  }
});

test('Avalon shares its pickup with the count-in and cycles the 32-bar refrain without inserting a setup bar', () => {
  const chart = getChart('set-avalon'),
    full = rangeFor(chart, -1);
  assert.equal(chart.pickupBar, true);
  assert.equal(chorusBeats(chart, full), 128);
  const plan = bandPlan(chart, full, 3);
  assert.equal(plan.beats, 384);
  assert.deepEqual(
    plan.items.filter((e) => e.beat < 0).map((e) => e.beat),
    [-4, -3, -2, -1],
  );
  for (const offset of [0, 128, 256]) {
    assert.equal(formPosition(chart, full, offset).bar, 1);
    assert.equal(formPosition(chart, full, offset + 127).bar, 32);
    assert.equal(formPosition(chart, full, offset).chorus, offset / 128 + 1);
    assert.ok(plan.items.some((e) => e.beat === offset && e.type === 'bass'));
  }
  assert.equal(chorusBeats(chart, { first: 0, last: 0 }), 4);
  assert.ok(bandPlan(chart, { first: 0, last: 0 }, 1).items.every((e) => e.beat < 0));
});

test('the piano guide voices the written notes on the band clock and leaves the solo choruses open', () => {
  for (const chart of charts) {
    const full = rangeFor(chart, -1),
      span = chorusBeats(chart, full);
    const first = Number(chart.pickupBar);
    const written = passage(chart.score, first, 0, full.last - first + 1);
    let at = 0;
    // Derive each staff's attack and release independently, including ties.
    const expected = written.events.flatMap((e, i) => {
      const beat = at;
      at += e.beats;
      if (!e.chordMelody)
        return e.notes.length ? [[Math.round(beat * 24), e.notes, Math.round(e.beats * 24)]] : [];
      return e.notes.flatMap((n, j) => {
        const held = j < e.lowerCount ? 'holdLeft' : 'holdRight';
        if (i && e[held]) return [];
        let length = e.beats;
        for (let k = i + 1; written.events[k]?.[held]; k++) length += written.events[k].beats;
        return [[Math.round(beat * 24), [n], Math.round(length * 24)]];
      });
    });
    const piano = (guide) => bandPlan(chart, full, 3, guide).items.filter((e) => e.type === 'piano');
    assert.equal(piano('off').length, 0);
    const all = piano('all'),
      heads = piano('heads');
    const ticks = (items, lo, hi) =>
      items
        .filter((e) => e.beat >= lo && e.beat < hi)
        .map((e) => [Math.round((e.beat - lo) * 24), e.notes, Math.round(e.length * 24)]);
    assert.deepEqual(ticks(heads, 0, span), expected, chart.id);
    assert.deepEqual(ticks(all, span * 2, span * 3), expected, chart.id);
    assert.equal(
      heads.filter((e) => e.beat >= span && e.beat < 2 * span - (chart.pickupBar ? chart.meter : 0))
        .length,
      0,
    );
    if (chart.pickupBar) {
      assert.deepEqual(
        all.filter((e) => e.beat < 0).map((e) => [e.beat, e.notes, e.length]),
        passage(chart.score, 0).events.reduce(
          ({ beat, notes }, e) => ({
            beat: beat + e.beats,
            notes: e.notes.length ? [...notes, [beat, e.notes, e.beats]] : notes,
          }),
          { beat: -chart.meter, notes: [] },
        ).notes,
      );
      for (const e of all.filter((e) => e.beat < 0))
        assert.ok(heads.some((p) => p.beat === span * 2 + e.beat && p.notes.includes(e.notes[0])));
    }
  }
});

test('ballad, shuffle and two-side-first son supply distinct drum and bass parts', () => {
  const start = (id) =>
    bandPlan(
      charts.find((c) => c.id === id),
      { first: 0, last: 1 },
    ).items.filter((e) => e.beat >= 0);
  const beats = (events, type) =>
    events.filter((e) => e.type === type).map((e) => Math.round(e.beat * 24) / 24);
  const ballad = start('set-lantern-glass');
  assert.deepEqual(beats(ballad, 'brush'), [0, 2, 4, 6]);
  assert.deepEqual(beats(ballad, 'bass'), [0, 2, 4, 6]);
  const shuffle = start('set-copper-wire');
  assert.deepEqual(beats(shuffle, 'snare'), [1, 3, 5, 7]);
  assert.deepEqual(beats(shuffle, 'hat').slice(0, 4), [0, 2 / 3, 1, 5 / 3]);
  const son = start('set-clay-courtyard');
  assert.deepEqual(beats(son, 'rim'), [1, 2, 4, 5.5, 7]);
  assert.ok(beats(son, 'bass').includes(1.5));
});
