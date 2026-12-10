import test from 'node:test';
import assert from 'node:assert/strict';
import { getChart, scoreLine } from '../studio/band-arrangements.js';
import { scoreSelection, targets } from '../studio/coach-model.js';
import { notate } from '../studio/score-model.js';

test('selecting a melody note over a held left-hand chord keeps the coach in the clicked bar', () => {
  const chart = getChart('standard-tea-for-two');
  const range = { first: 0, last: 3 };
  const groups = targets(chart, range, 'left');
  const selected = scoreSelection(chart, range, 'left', groups, 0, 3.5);
  assert.equal(groups[selected.index].bar, 0);
  assert.deepEqual(groups[selected.index].notes, [49, 55]);
});

test('a barline splits a printed note into two selectable measures while the full passage scores one attack', () => {
  const chart = { meter: 4, score: { meter: '4/4', key: 'C', events: [
    { beats: 4, notes: [] },
    { beats: 8, notes: [60], pitches: ['C4'] },
    { beats: 4, notes: [62], pitches: ['D4'] },
  ] } };
  const range = { first: 1, last: 3 };
  const full = targets(chart, range, 'right');
  const line = scoreLine(chart, range.first, range.last);
  const tiedParts = notate(line).ranges.filter((part) => part.event === 0);
  assert.deepEqual(tiedParts.map((part) => part.bar), [0, 1]);
  const bar = range.first + tiedParts[1].bar;
  const held = scoreSelection(chart, range, 'right', full, bar, 0);
  assert.equal(held.index, -1);
  assert.equal(held.preview.bar, 2);
  assert.deepEqual(held.preview.target.notes, [60]);
  assert.deepEqual(full.map((g) => g.bar), [1, 3]);
  assert.deepEqual(targets(chart, { first: bar, last: bar }, 'right').map((g) => g.notes), [[60]]);
});

test('a measure silent for the selected hand neither auditions nor isolates an adjacent attack', () => {
  const chart = { meter: 4, score: { meter: '4/4', events: [
    { beats: 4, notes: [48, 60], lowerCount: 1 },
    { beats: 4, notes: [62], lowerCount: 0 },
    { beats: 4, notes: [55, 64], lowerCount: 1 },
    { beats: 4, notes: [], lowerCount: 0 },
  ] } };
  const range = { first: 0, last: 3 };
  const groups = targets(chart, range, 'left');
  for (const bar of [1, 3]) {
    const { index, preview } = scoreSelection(chart, range, 'left', groups, bar, 0);
    assert.equal(index, -1);
    assert.equal(preview.bar, bar);
    assert.equal(preview.target, null);
  }
});
