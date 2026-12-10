import test from 'node:test';
import assert from 'node:assert/strict';
import { bandPlan, getChart } from '../studio/band-arrangements.js';
import { playBand } from '../studio/band-audio.js';
import { chorusTimeline } from '../studio/band-tempo.js';

function close(actual, expected) {
  assert.ok(Math.abs(actual - expected) < 1e-8, `expected ${actual} to equal ${expected}`);
}

test('chorus tempos rise on downbeats and hold once the target is reached', () => {
  const clock = chorusTimeline(90, 12, 5, 8, 110);
  assert.deepEqual(clock.tempos, [90, 98, 106, 110, 110]);
  let elapsed = 0;
  for (const [i, bpm] of clock.tempos.entries()) {
    close(clock.secondsAt(i * 12), elapsed);
    close(clock.beatAt(elapsed), i * 12);
    close(clock.beatAt(elapsed + 30 / bpm), i * 12 + 0.5);
    elapsed += (12 * 60) / bpm;
  }
  close(clock.totalSeconds, elapsed);
  close(clock.secondsAt(-4), (-4 * 60) / 90);
  // A pickup tied over the next downbeat spends one beat at each tempo.
  close(clock.secondsAt(13) - clock.secondsAt(11), 60 / 90 + 60 / 98);
  assert.deepEqual(chorusTimeline(218, 4, 3, 4).tempos, [218, 220, 220]);
  assert.deepEqual(chorusTimeline(95, 4, 3).tempos, [95, 95, 95]);
  assert.deepEqual(chorusTimeline(95, 4, 3, 4, 80).tempos, [95, 95, 95]);
});

function audioHarness(t) {
  let tick;
  const attacks = [];
  const param = {
    setValueAtTime() {},
    exponentialRampToValueAtTime() {},
    cancelScheduledValues() {},
    setTargetAtTime() {},
  };
  const node = { connect() {}, disconnect() {} };
  const context = {
    currentTime: 0,
    createGain: () => ({ ...node, gain: param }),
    createBiquadFilter: () => ({ ...node, frequency: param }),
    createOscillator: () => ({
      ...node,
      frequency: param,
      start: (time) => attacks.push(time),
      stop() {},
    }),
  };
  t.mock.method(globalThis, 'setInterval', (fn) => {
    tick = fn;
    return 1;
  });
  t.mock.method(globalThis, 'clearInterval', () => {});
  const advance = (seconds) => {
    context.currentTime = seconds;
    tick();
  };
  return { graph: { context, output: node }, attacks, advance };
}

test('the backing, playhead and take duration follow the same tempo changes', (t) => {
  const chart = getChart('abac-the-typesetter');
  const range = { first: 0, last: 0 };
  const mix = { drums: false };
  const { graph, attacks, advance } = audioHarness(t);
  const positions = [];
  let finished = 0;
  const transport = playBand(graph, chart, range, 60, 2, {
    mix,
    tempoStep: 60,
    onPosition: (...args) => positions.push(args),
    onFinish: () => finished++,
  });
  close(transport.downbeat, 4.09);
  const timeAt = (beat) => transport.downbeat + (beat < 4 ? beat : 4 + (beat - 4) / 2);
  const events = bandPlan(chart, range, 2, 'off', mix).items;
  for (const e of events) advance(timeAt(e.beat) - 0.05);
  assert.equal(attacks.length, events.length);
  attacks.forEach((time, index) => close(time, timeAt(events[index].beat)));
  advance(timeAt(7.5) + 0.001);
  assert.equal(positions.at(-1)[0], 7.5);
  close(positions.at(-1)[1], 5.751);
  advance(timeAt(8) + 0.01);
  assert.equal(finished, 1);
  assert.equal(transport.position(), 8);
  assert.equal(transport.seconds(), 6);
});

test('stopping early retains the elapsed time and score position of the take', (t) => {
  const chart = getChart('abac-the-typesetter');
  const { graph, advance } = audioHarness(t);
  const transport = playBand(graph, chart, { first: 0, last: 0 }, 60, 3, {
    tempoStep: 60,
    countIn: false,
    mix: { drums: false, bass: false },
    onPosition() {},
    onFinish: () => assert.fail('unexpected natural finish'),
  });
  advance(transport.downbeat + 5);
  transport.stop();
  advance(transport.downbeat + 25);
  assert.equal(transport.seconds(), 5);
  assert.equal(transport.position(), 6);
});

test('a fixed-tempo loop counts in before the pickup and wraps without a second count-in', (t) => {
  const chart = getChart('set-avalon');
  const { graph, advance, attacks } = audioHarness(t);
  const transport = playBand(graph, chart, { first: 0, last: 1 }, 120, 1, {
    countBeforePickup: true,
    loop: true,
    mix: { drums: false },
    onPosition() {},
    onFinish: () => assert.fail('loop ended'),
  });
  close(transport.downbeat, 4.09);
  const events = bandPlan(chart, { first: 0, last: 1 }, 1, 'off', { drums: false }).items;
  const expectedBeats = [
    -8, -7, -6, -5,
    ...events.map((event) => event.beat),
    ...events.filter((event) => event.beat >= 0).map((event) => event.beat + 4),
  ];
  for (const beat of expectedBeats) advance(transport.downbeat + beat * 0.5 - 0.03);
  assert.equal(attacks.length, expectedBeats.length);
  attacks.forEach((time, index) => close(time, transport.downbeat + expectedBeats[index] * 0.5));
  advance(transport.downbeat + 3.75);
  close(transport.position(), 3.5);
  close(transport.seconds(), 1.75);
  transport.stop();
});
