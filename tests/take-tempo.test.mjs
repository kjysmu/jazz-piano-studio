import assert from 'node:assert/strict';
import test from 'node:test';
import { takeTempoLabel } from '../studio/take-tempo.js';

const values = new Map();
Object.defineProperty(globalThis, 'localStorage', {
  configurable: true,
  value: {
    get length() {
      return values.size;
    },
    key: (index) => [...values.keys()][index],
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  },
});
globalThis.window = new EventTarget();
const { addEvent } = await import('../studio/progress.js');
const take = { bpm: 90, seconds: 12, choruses: 3, first: 2, last: 4, source: 'keys' };

test('old and stepped takes retain their tempo labels after reloading progress', async () => {
  for (const [id, extra] of [
    ['fixed', {}],
    ['first-chorus', { endBpm: 90 }],
    ['last-chorus', { endBpm: 105 }],
    ['capped', { endBpm: 220 }],
  ])
    addEvent('take', 'standard-tea-for-two', { ...take, ...extra }, id);
  const { events } = await import('../studio/progress.js?restored');
  assert.deepEqual(Object.fromEntries(events().map((e) => [e.id, takeTempoLabel(e)])), {
    fixed: '90 BPM',
    'first-chorus': '90 BPM',
    'last-chorus': '90–105 BPM',
    capped: '90–220 BPM',
  });
});

test('take history rejects invalid ending tempos', () => {
  for (const endBpm of [89, 221, 97.5, '105', NaN, null])
    assert.throws(
      () => addEvent('take', 'standard-tea-for-two', { ...take, endBpm }),
      /Invalid study activity/,
    );
});
