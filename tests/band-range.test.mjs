import test from 'node:test';
import assert from 'node:assert/strict';
import {
  bandPlan,
  charts,
  chorusBeats,
  customRange,
  formPosition,
  getChart,
  rangeFor,
  scoreLine,
  usesPickup,
} from '../studio/band-arrangements.js';

test('custom boundaries use the printed bar numbers and stay within the chart', () => {
  const chart = getChart('standard-tea-for-two');
  const last = chart.bars.length;
  assert.deepEqual(customRange(chart, ' 3 ', '6'), { first: 2, last: 5 });
  assert.deepEqual(customRange(chart, 9, 3), { first: 8, last: 8 });
  assert.deepEqual(customRange(chart, -1, last + 4), { first: 0, last: last - 1 });
  assert.deepEqual(customRange(chart, last + 6, ''), { first: last - 1, last: last - 1 });
  assert.deepEqual(customRange(chart, 4, 'invalid'), { first: 3, last: 3 });
  assert.deepEqual(customRange(chart, null, 2.5), { first: 0, last: 0 });
});

test('a custom loop can cross a section boundary or isolate the last bar in any meter', () => {
  for (const chart of charts) {
    const boundary = chart.sections.find((s) => s.lastBar > 1 && s.lastBar < chart.bars.length)?.lastBar;
    const spans = [[chart.bars.length, chart.bars.length]];
    if (boundary) spans.push([boundary, boundary + 1]);
    for (const [from, to] of spans) {
      const range = customRange(chart, from, to);
      const duration = (to - from + 1) * chart.meter;
      assert.equal(chorusBeats(chart, range), duration, chart.id);
      const score = scoreLine(chart, range.first, range.last);
      assert.equal(score.startBar, from);
      assert.ok(Math.abs(score.events.reduce((sum, e) => sum + e.beats, 0) - duration) < 1e-7);
      const plan = bandPlan(chart, range, 2, 'all');
      assert.equal(plan.beats, duration * 2);
      for (const start of [0, duration]) {
        assert.equal(formPosition(chart, range, start).bar + 1, from);
        assert.equal(formPosition(chart, range, start + duration - 0.01).bar + 1, to);
        assert.equal(formPosition(chart, range, start).label, chart.bars[from - 1][0].label);
        assert.ok(plan.items.filter((e) => e.beat >= start && e.beat < start + duration)
          .every((e) => e.beat + (e.length || 0) <= start + duration + 1e-7));
      }
    }
  }
});

test('a custom opening loop repeats the written pickup without overlapping the selected ending', () => {
  const chart = getChart('set-avalon');
  const range = customRange(chart, 1, 3);
  assert.equal(usesPickup(chart, range), false);
  assert.equal(chorusBeats(chart, range), 12);
  const plan = bandPlan(chart, range, 2, 'all');
  assert.equal(plan.beats, 24);
  assert.ok(plan.items.filter((e) => e.beat < 0).every((e) => e.type === 'count'));
  for (const start of [0, 12]) {
    assert.equal(formPosition(chart, range, start).bar, 0);
    assert.equal(formPosition(chart, range, start + 11).bar, 2);
    const pickup = plan.items.filter((e) => e.beat >= start && e.beat < start + 4);
    assert.deepEqual(pickup.map((e) => [e.type, e.beat - start]), [['piano', 2]]);
    assert.ok(plan.items.some((e) => e.type === 'bass' && e.beat === start + 4));
  }
  const entire = customRange(chart, 1, chart.bars.length);
  assert.deepEqual(entire, rangeFor(chart, -1));
  assert.equal(usesPickup(chart, entire), true);
  // Other rooms can still place an opening fragment in the count-in.
  assert.equal(usesPickup(chart, { first: 0, last: 2 }), true);
  assert.equal(chorusBeats(chart, { first: 0, last: 2 }), 8);
});
