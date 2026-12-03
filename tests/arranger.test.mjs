import test from 'node:test';
import assert from 'node:assert/strict';
import { library, keysFor, readDraft, applyStyle, editorFor } from '../studio/arranger-library.js';
import {
  compile,
  startingState,
  shiftBetween,
  parseChord,
  transposeChord,
  suggestedChanges,
  role,
  rhythms,
  shapes,
} from '../studio/content/arranger-model.js';
import { fullTunes } from '../studio/content/full-standards.js';
import { midiForPitch } from '../studio/content/score-study.js';
import { chartFor, getChart, bandPlan, rangeFor } from '../studio/band-arrangements.js';
import { pianoAttacks } from '../studio/audio.js';
const tea = fullTunes.find((t) => t.id === 'standard-tea-for-two');
const chart = (t, d) => chartFor({ id: t.id, example: compile(t, d).score });
test('full refrains have complete sections, independent hands and playable voicings', () => {
  assert.equal(fullTunes.length, 18);
  assert.equal(editorFor('arrange-tea-for-two'), tea.id);
  assert.equal(editorFor('arrange-avalon'), 'set-avalon');
  for (const t of fullTunes) {
    const { score, slots } = compile(t, startingState(t));
    assert.equal(
      t.bars.length - Number(t.pickup),
      { 'standard-i-got-rhythm': 34, 'standard-after-youve-gone': 20, 'standard-st-louis-blues': 40 }[
        t.id
      ] || 32,
      t.id,
    );
    assert.deepEqual(getChart(t.id).score, score);
    assert.ok(t.source.url.startsWith('https://'));
    assert.ok(
      slots.some((s) => s.attacks.some((a) => a.inner.length)),
      t.id,
    );
    for (const [i, e] of score.events.entries()) {
      const left = e.notes.slice(0, e.lowerCount),
        right = e.notes.slice(e.lowerCount);
      assert.deepEqual(
        e.notes,
        [...new Set(e.notes)].sort((a, b) => a - b),
        t.id + ' ' + i,
      );
      for (const hand of [left, right]) if (hand.length) assert.ok(hand.at(-1) - hand[0] <= 12, t.id);
      const p = score.events[i - 1];
      if (e.holdRight) assert.deepEqual(right, p.notes.slice(p.lowerCount));
      if (e.holdLeft) assert.deepEqual(left, p.notes.slice(0, p.lowerCount));
    }
  }
});
test('all editor charts transpose the melody, voicings, chord roots and slash bass together in twelve keys', () => {
  for (const t of library) {
    const original = startingState(t);
    assert.deepEqual(readDraft(t, JSON.stringify(original)), original);
    const source = chart(t, original);
    assert.equal(new Set(keysFor(t)).size, 12);
    for (const key of keysFor(t)) {
      const d = { ...original, key },
        target = chart(t, d),
        shift = shiftBetween(t.key, key);
      assert.deepEqual(
        target.score.events.map((e) => e.notes),
        source.score.events.map((e) => e.notes.map((n) => n + shift)),
        t.id + key,
      );
      assert.deepEqual(
        target.score.events.map((e) => e.beats),
        source.score.events.map((e) => e.beats),
      );
      for (const [i, ch] of target.bars.flat().entries()) {
        const before = source.bars.flat()[i];
        for (const field of ['root', 'bass'])
          assert.equal((ch[field] - before[field] - shift + 120) % 12, 0, t.id + key);
      }
    }
  }
});
test('manual notes survive a key change and a draft round trip, including tied upper notes', () => {
  const t = fullTunes.find((t) => t.id === 'standard-blue-skies');
  const d = startingState(t);
  d.inner['0-1'] = [62, 66];
  d.bars[0][0].custom = [40, 55];
  d.key = 'Fm';
  const saved = readDraft(t, JSON.stringify(d));
  const { score } = compile(t, saved);
  const right = pianoAttacks(score.events, 'right');
  assert.deepEqual(
    right[1].map((n) => [n.midi, n.beats]),
    [
      [63, 4],
      [67, 4],
      [72, 4],
    ],
  );
  assert.deepEqual(score.events[0].notes.slice(0, 2), [41, 56]);
  assert.deepEqual(applyStyle(t, d, 'written').inner, t.inner);
  assert.equal(readDraft(t, 'invalid'), null);
  assert.equal(readDraft(t, JSON.stringify({ ...d, inner: { '0-1': [90] } })), null);
  const c = parseChord('G7'),
    sub = suggestedChanges(c, parseChord('C6'))[0][1];
  assert.equal(sub, 'Db7');
  assert.equal(role(midiForPitch('F4'), parseChord(sub)), '3');
  assert.equal(transposeChord(parseChord('C/E'), 'C', 'Eb').bass, 'G');
});
test('split changes update the bass on the right beat, and the mixer can isolate either hand or rhythm instrument', () => {
  const d = startingState(tea),
    c = d.bars[0][0];
  d.bars[0].splice(0, 1, { ...c, beats: 1 }, { ...c, ...parseChord('A7'), beats: 1 });
  const t = chart(tea, d),
    r = { first: 0, last: 0 };
  const band = bandPlan(t, r, 1, 'off').items;
  assert.equal(band.find((e) => e.type === 'bass' && e.beat === 1).note % 12, 9);
  for (const hand of ['left', 'right']) {
    const items = bandPlan(t, r, 1, 'all', { hand, bass: false, drums: false }).items.filter(
      (e) => e.beat >= 0,
    );
    assert.ok(items.length && items.every((e) => e.type === 'piano'));
    assert.deepEqual(items[0].notes, [hand === 'left' ? 49 : 68]);
  }
  const drums = bandPlan(t, r, 1, 'off', { bass: false }).items;
  assert.ok(drums.some((e) => e.type === 'ride'));
  assert.ok(drums.every((e) => e.type !== 'bass'));
  assert.ok(
    bandPlan(t, rangeFor(t, -1), 1, 'off', { drums: false }).items.every(
      (e) => e.type === 'count' || e.type === 'bass',
    ),
  );
});
test('all left-hand patterns preserve the melody and the length of the form', () => {
  const d = startingState(tea);
  const top = (score) =>
    pianoAttacks(score.events, 'right')
      .flat()
      .map((n) => [n.midi, n.beats]);
  const expected = top(compile(tea, d).score);
  for (const shape of Object.keys(shapes))
    for (const rhythm of Object.keys(rhythms)) {
      d.bars[0][0] = { ...d.bars[0][0], shape, rhythm };
      assert.deepEqual(top(compile(tea, d).score), expected);
    }
});
