import assert from 'node:assert/strict';
import test from 'node:test';
import { questionById, recordedChoices } from '../studio/quiz-planner.js';

// Exercise the same page and action handlers used by the browser. Score drawing
// and keyboard focus are outside the session behavior under test.
const values = new Map();
globalThis.sessionStorage = {
  getItem: (key) => values.get(key) ?? null,
  setItem: (key, value) => values.set(key, value),
  removeItem: (key) => values.delete(key),
};
globalThis.window = new EventTarget();
globalThis.document = Object.assign(new EventTarget(), {
  querySelector: () => null,
  getElementById: () => null,
});
globalThis.location = { hash: '' };

const { quizAction, quizPage } = await import('../studio/quiz-room.js');
const { savedRun } = await import('../studio/quiz-session.js');
// A second module instance restores runs from sessionStorage with an empty memory cache.
const { savedRun: restoredRun } = await import('../studio/quiz-session.js?reload');
const { events } = await import('../studio/progress.js');
const act = (mode, action, value) => quizAction('quiz-' + action, value, mode, () => {});

function answer(mode, id, correct) {
  const right = questionById.get(id).answer;
  act(mode, 'choice', correct ? right : (right + 1) % 4);
  act(mode, 'check');
  act(mode, 'next');
}

test('fixed quizzes retain their grades while separate retries resume and narrow to the latest misses', () => {
  for (const mode of ['daily', 'check-in']) {
    quizPage(mode);
    const original = savedRun(mode);
    const missed = original.ids.filter((_, i) => i === 1 || i === 3);
    for (const id of original.ids) answer(mode, id, !missed.includes(id));
    const before = structuredClone(original);
    assert.match(quizPage(mode), /Retry 2 missed questions/);
    act(mode, 'retry');
    const retryMode = 'retry-' + mode;
    assert.equal(location.hash, '/quiz/' + retryMode);
    const firstRetry = savedRun(retryMode);
    assert.deepEqual(firstRetry.ids, missed);
    assert.notEqual(firstRetry.id, original.id);
    answer(retryMode, missed[0], true);
    assert.deepEqual(restoredRun(retryMode), firstRetry);
    assert.match(quizPage(mode), /Resume missed-question retry/);
    act(mode, 'retry');
    assert.equal(savedRun(retryMode).index, 1);
    assert.match(quizPage(retryMode), new RegExp('href="#/quiz/' + mode + '"'));
    answer(retryMode, missed[1], false);
    assert.match(quizPage(retryMode), /Retry 1 missed question</);
    act(retryMode, 'retry');
    const second = savedRun(retryMode);
    assert.deepEqual(second.ids, [missed[1]]);
    assert.equal(second.originId, original.id);
    assert.notEqual(second.id, firstRetry.id);
    answer(retryMode, missed[1], true);
    assert.doesNotMatch(quizPage(retryMode), /data-action="quiz-retry"/);
    assert.match(quizPage(mode), /Retry 2 missed questions/);
    assert.deepEqual(savedRun(mode), before);
    const recorded = recordedChoices(original.id, original.ids, events());
    assert.deepEqual(original.ids.map((id) => recorded.get(id)), before.answers);
  }
});

test('custom set and tune retries lead back to their original URL, including set-list position', () => {
  for (const route of ['set?count=2', 'tune-standard-tea-for-two?set=club&slot=2']) {
    const mode = route.startsWith('tune-') ? route.split('?')[0] : route;
    location.hash = '#/quiz/' + route;
    quizPage(route);
    const original = savedRun(mode);
    original.ids.forEach((id, i) => answer(route, id, i !== 0));
    act(route, 'retry');
    assert.equal(location.hash, '/quiz/retry-' + route);
    const retry = savedRun('retry-' + mode);
    assert.deepEqual(retry.ids, [original.ids[0]]);
    const returnLink = 'href="#/quiz/' + route.replaceAll('&', '&amp;') + '"';
    assert.ok(quizPage('retry-' + route).includes(returnLink));
    answer('retry-' + route, retry.ids[0], true);
    assert.ok(quizPage('retry-' + route).includes(returnLink));
    act(route, 'fresh');
    assert.doesNotMatch(quizPage('retry-' + route), /Back to original results/);
  }
  assert.match(quizPage('retry-no-such-run'), /Retry unavailable/);
});
