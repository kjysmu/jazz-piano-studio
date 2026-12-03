import test from 'node:test';
import assert from 'node:assert/strict';
import {
  charts,
  getChart,
  rangeFor,
  bandPlan,
  formPosition,
  scoreLine,
} from '../studio/band-arrangements.js';
import { passage } from '../studio/score-model.js';

test('all band charts match their written chord attacks, bar lengths and section boundaries', () => {
  assert.equal(charts.length, 32);
  assert.equal(new Set(charts.map((c) => c.id)).size, charts.length);
  for (const chart of charts) {
    const { first, last } = rangeFor(chart, -1);
    assert.equal(first, 0);
    assert.equal(last, chart.bars.length - 1);
    const changes = chart.bars.flatMap((bar, i) => {
      assert.ok(Math.abs(bar.reduce((n, c) => n + c.beats, 0) - chart.meter) < 1e-8, chart.id);
      let t = i * chart.meter;
      return bar.map((c) => {
        const at = t;
        t += c.beats;
        return [at, c.label];
      });
    });
    let beat = 0;
    const attacks = new Set();
    const scored = chart.score.events.flatMap((e) => {
      const at = beat;
      attacks.add(Math.round(at * 24));
      beat += e.beats;
      const label = e.chord || e.label;
      return label ? [[at, label.replaceAll('#', '♯').replaceAll('b', '♭')]] : [];
    });
    assert.deepEqual(
      changes
        .filter(([t, label], i) => attacks.has(Math.round(t * 24)) || !i || label !== changes[i - 1][1])
        .map(([t, l]) => [Math.round(t * 24), l]),
      scored.map(([t, l]) => [Math.round(t * 24), l]),
      chart.id,
    );
    assert.equal(Math.round(beat), chart.bars.length * chart.meter);
    let next = 0;
    for (const [i, s] of chart.sections.entries()) {
      const range = rangeFor(chart, i);
      assert.equal(range.first, next);
      assert.equal(range.last, s.lastBar - 1);
      assert.deepEqual(
        scoreLine(chart, range.first, range.last).events,
        passage(chart.score, range.first, 0, range.last - range.first + 1).events,
      );
      next = range.last + 1;
    }
    assert.equal(next, chart.bars.length);
  }
});
test('backing repeats only the selected bars and observes the written final cutoff', () => {
  for (const chart of charts) {
    const range = rangeFor(chart, chart.sections.length - 1),
      span = (range.last - range.first + 1) * chart.meter;
    const plan = bandPlan(chart, range, 2);
    assert.equal(plan.beats, span * 2);
    assert.deepEqual(
      plan.items.filter((e) => e.beat < 0).map((e) => e.beat),
      Array.from({ length: chart.meter }, (_, i) => i - chart.meter),
    );
    assert.ok(plan.items.every((e, i) => !i || e.beat >= plan.items[i - 1].beat));
    const sounds = plan.items.filter((e) => e.beat >= 0);
    assert.ok(sounds.every((e) => e.beat < span * 2));
    assert.ok(
      sounds
        .filter((e) => e.type === 'bass')
        .every((e) => Number.isInteger(e.note) && e.note >= 28 && e.note <= 55 && e.length > 0),
    );
    const relativeTicks = (items, start) =>
      items.map((e) => ({ ...e, beat: Math.round((e.beat - start) * 24) }));
    assert.deepEqual(
      relativeTicks(
        sounds.filter((e) => e.beat < span),
        0,
      ),
      relativeTicks(
        sounds.filter((e) => e.beat >= span),
        span,
      ),
    );
    assert.equal(formPosition(chart, range, span).bar, range.first);
    assert.equal(formPosition(chart, range, span).chorus, 2);
    assert.ok(sounds.every((e) => e.beat % span < span - chart.trailingRest));
  }
  const t = getChart('abac-the-typesetter'),
    range = rangeFor(t, -1);
  assert.equal(formPosition(t, range, 120).label, 'Am7');
  assert.equal(formPosition(t, range, 122).label, 'D7');
  assert.equal(
    formPosition(getChart('market-after-dark-performance'), { first: 0, last: 23 }, 36).label,
    'D/F♯',
  );
});
