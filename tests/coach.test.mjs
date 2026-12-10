import test from 'node:test';
import assert from 'node:assert/strict';
import { targets, passageKeyboardRange, evaluate, summarize, advice } from '../studio/coach-model.js';
import { renderKeyboard } from '../studio/piano-keyboard.js';
import { charts, getChart, chartFor, bandPlan, usesPickup } from '../studio/band-arrangements.js';
import { library, keysFor, readDraft } from '../studio/arranger-library.js';
import { compile, reharmonized, startingState } from '../studio/content/arranger-model.js';
import { pianoAttacks } from '../studio/audio.js';

const group = (beat, notes, bar = 0) => ({ beat, notes, bar, pulse: (beat % 4) + 1 });
const note = (midi, ms) => ({ midi, ms });

test('the passage keyboard covers later attacks and puts the opening Tea for Two voicing on the letter keys', () => {
  const chart = getChart('standard-tea-for-two');
  const groups = targets(chart, { first: 2, last: 5 }, 'both');
  const { first, last, shortcutBase } = passageKeyboardRange(groups);
  assert.deepEqual(groups[0].notes, [44, 48, 55, 67]);
  assert.ok(groups[0].notes.every((n) => n >= shortcutBase && n <= shortcutBase + 24));
  assert.ok(groups.every((g) => g.notes.every((n) => n >= first && n <= last)));
  assert.deepEqual(passageKeyboardRange([group(0, [60]), group(2, [21, 108])]), {
    first: 21, last: 108, shortcutBase: 60,
  });
  assert.deepEqual(passageKeyboardRange([]), { first: 48, last: 72, shortcutBase: 48 });
});

test('wrapping the piano into octaves renders each pitch once and preserves the computer shortcuts', () => {
  const keys = (html) => [...html.matchAll(/data-note="(\d+)"[^>]*><span class="shortcut">([^<]*)/g)]
    .map(([, midi, shortcut]) => [Number(midi), shortcut]);
  const full = keys(renderKeyboard(21, { last: 108, shortcutBase: 43, wrap: true }));
  assert.deepEqual(full.map(([midi]) => midi), Array.from({ length: 88 }, (_, i) => 21 + i));
  assert.deepEqual(full.filter(([, shortcut]) => shortcut), keys(renderKeyboard(43)));
  assert.equal(full.find(([n]) => n === 67)[1], 'M');
  const studio = keys(renderKeyboard(48));
  assert.equal(studio.length, 25);
  assert.deepEqual(studio[0], [48, 'A']);
  assert.deepEqual(studio.at(-1), [72, 'M']);
});

test('one attack earns at most one match and repeated notes use the closest feasible assignment', () => {
  const g = [group(0, [60]), group(0.25, [60])];
  const one = evaluate(g, [note(60, 105)], 120);
  assert.equal(one.hits, 1);
  assert.equal(one.rows[1].delta, -20);
  assert.deepEqual(one.rows[0].missing, [60]);
  const two = evaluate(g, [note(60, 100), note(60, 220)], 120);
  assert.equal(two.hits, 2);
  assert.equal(two.rows[0].delta, 100);
  assert.equal(two.rows[1].delta, 95);
  assert.equal(two.timing, 0);
  assert.match(advice(two, 120), /late/);
});
test('voicing feedback separates wrong octaves, extra keys, rolled chords and timing', () => {
  const g = [group(0, [48, 55, 64]), group(4, [60], 1)];
  const r = evaluate(g, [note(64, 60), note(55, -40), note(48, -55), note(72, 2000)], 120);
  assert.equal(r.accuracy, 60);
  assert.equal(r.timing, 100);
  assert.equal(r.together, 0);
  assert.equal(r.rows[0].spread, 115);
  assert.equal(r.offset, -40);
  assert.equal(r.weak, 1);
  assert.match(advice(r, 120), /octave/);
  const duplicate = evaluate([g[0]], [note(48, 0), note(55, 0), note(64, 0), note(64, 5)], 100);
  assert.equal(duplicate.extra, 1);
  assert.equal(duplicate.clean, 0);
  assert.equal(duplicate.accuracy, 75);
});
test('silence, untimed shapes and late attacks never earn invented timing credit', () => {
  const g = [group(0, [60, 64])];
  const empty = evaluate(g, [], 100);
  assert.equal(empty.timing, null);
  assert.equal(empty.accuracy, 0);
  assert.equal(empty.weak, 0);
  const late = evaluate(g, [note(60, 1500)], 100);
  assert.equal(late.extra, 1);
  assert.equal(late.hits, 0);
  const step = summarize([{ ...g[0], hit: [{ midi: 64 }, { midi: 60 }], extra: [] }]);
  assert.equal(step.timing, null);
  assert.equal(step.offset, null);
  assert.equal(step.together, 1);
  assert.equal(step.weak, null);
});
test('bar retries rank errors per written note and report what went wrong in each bar', () => {
  const row = (bar, notes, hits, extra = []) => ({
    ...group(bar * 4, notes, bar),
    hit: hits.map(([midi, delta]) => ({ midi, delta })),
    extra,
  });
  const result = summarize([
    row(2, [48], [], [49]),
    row(3, [55], [[55, 0]]),
    row(4, [60, 64, 67], [[60, -100], [64, 120]], [61]),
    row(4, [68], [[68, 0]]),
    row(5, [72], []),
    row(6, [76], []),
  ], 90);
  assert.equal(result.weak, 2);
  assert.deepEqual(result.problemBars.map((bar) => bar.bar), [2, 4, 5, 6]);
  assert.deepEqual(result.problemBars[1], {
    bar: 4, errors: 5, total: 4, missing: 1, extra: 1, early: 1, late: 1, spread: 1,
  });
});
test('step-practice retries count extra pitches and keep clean bars out of the list', () => {
  const rows = [
    { ...group(0, [60, 64]), hit: [{ midi: 60 }, { midi: 64 }], extra: [61] },
    { ...group(4, [67], 1), hit: [{ midi: 67 }], extra: [] },
  ];
  const result = summarize(rows);
  assert.equal(result.weak, 0);
  assert.deepEqual(result.problemBars, [
    { bar: 0, errors: 1, total: 2, missing: 0, extra: 1, early: 0, late: 0, spread: 0 },
  ]);
  assert.deepEqual(summarize([rows[1]]).problemBars, []);
});
test('each coach part agrees with the band guide across every form, including pickup bars and waltzes', () => {
  for (const c of charts)
    for (const hand of ['left', 'right', 'both']) {
      const range = { first: 0, last: c.bars.length - 1 };
      const start = usesPickup(c, range) ? c.meter : 0;
      const played = bandPlan(c, range, 1, 'all', { hand })
        .items.filter((e) => e.type === 'piano')
        .flatMap((e) => e.notes.map((n) => [Math.round((e.beat + start) * 240), n]));
      const groups = targets(c, range, hand);
      const expected = groups.flatMap((g) => g.notes.map((n) => [Math.round(g.beat * 240), n]));
      assert.deepEqual(played, expected, c.id + ' ' + hand);
      if (!groups.length) continue;
      const r = evaluate(
        groups,
        groups.flatMap((g) => g.notes.map((m) => note(m, g.beat * 500))),
        120,
      );
      assert.equal(r.clean, groups.length, c.id);
      assert.equal(r.accuracy, 100);
      assert.equal(r.timing, 100);
      assert.equal(r.weak, null);
    }
});
test('a held melody gets one attack, including when a drill starts inside the tie', () => {
  const c = getChart('standard-s-wonderful');
  const g = targets(c, { first: 0, last: 1 }, 'right');
  assert.equal(g.length, 3);
  assert.deepEqual(
    g.map((x) => x.beat),
    [0, 1.5, 2],
  );
  const cut = targets(c, { first: 1, last: 1 }, 'right');
  assert.equal(cut.length, 1);
  assert.equal(cut[0].beat, 0);
  assert.deepEqual(cut[0].notes, g.at(-1).notes);
});
test('six alternate choruses keep the melody, change the band harmony and fit both hands in every key', () => {
  const studies = library.filter((t) => t.alternate);
  assert.equal(studies.length, 6);
  const melody = (score) =>
    pianoAttacks(score.events, 'right').reduce(
      (line, notes, i) => {
        if (notes.length) line.push([line.beat, notes.at(-1).midi, notes.at(-1).beats]);
        line.beat += score.events[i].beats;
        return line;
      },
      Object.assign([], { beat: 0 }),
    );
  for (const t of studies) {
    assert.equal(t.alternate.tips.length, t.sections.length);
    for (const key of keysFor(t)) {
      const d = { ...reharmonized(t), key };
      assert.deepEqual(readDraft(t, JSON.stringify(d)), d);
      const alt = compile(t, d).score,
        base = compile(t, { ...startingState(t), key }).score;
      assert.deepEqual(melody(alt), melody(base), t.id + key);
      const chart = chartFor({ id: t.id, example: alt });
      assert.equal(chart.bars.length, 32);
      assert.ok(
        alt.band.bars.filter((b, i) => JSON.stringify(b) !== JSON.stringify(base.band.bars[i])).length >=
          12,
      );
      for (const e of alt.events) {
        assert.deepEqual(
          e.notes,
          [...new Set(e.notes)].sort((a, b) => a - b),
          t.id + key,
        );
        for (const hand of [e.notes.slice(0, e.lowerCount), e.notes.slice(e.lowerCount)])
          if (hand.length) {
            assert.ok(
              hand.length <= 5 && hand.at(-1) - hand[0] <= 12 && hand[0] >= 21 && hand.at(-1) <= 108,
              t.id + key,
            );
          }
      }
    }
  }
});
