import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import test from 'node:test';
import { passage } from '../studio/score-model.js';
import { lessons, tracks, sources } from '../studio/content/curriculum.js';
import { firstEditionQuestions, questions } from '../studio/content/quizzes.js';
import { levelNames, questionLevel, lessonLevel } from '../studio/content/quiz-levels.js';
import {
  advancedQuizIds,
  advancedQuestions,
  checkInId,
  checkInIds,
  dailyQuestionIds,
  defaultFilter,
  latestAnswers,
  parseSet,
  pathScores,
  poolMatching,
  practiceQuestions,
  questionById,
  recommendPractice,
  recordedChoices,
  setMode,
} from '../studio/quiz-planner.js';

const lessonMap = new Map(lessons.map((lesson) => [lesson.id, lesson]));
const trackIds = new Set(tracks.map((track) => track.id));
const normalize = (value) => value.normalize('NFKC').trim().replace(/\s+/g, ' ').toLowerCase();
function answerEvent(run, item, choice, at = 1) {
  return { id: `quiz-${run}-${item}`, type: 'answer', item, choice, at };
}
function finishRun(mode, ids, mistakes = []) {
  return {
    mode,
    ids,
    answers: ids.map((id) => {
      const right = questionById.get(id).answer;
      return mistakes.includes(id) ? (right + 1) % 4 : right;
    }),
  };
}

test('every question has a unique prompt, four different choices and a playable clip when present', () => {
  assert.equal(questionById.size, questions.length);
  assert.equal(new Set(questions.map((q) => normalize(q.prompt))).size, questions.length);
  for (const q of questions) {
    assert.ok(q.id && q.prompt.trim() && q.explanation.trim(), q.id);
    assert.ok(trackIds.has(q.track), q.id);
    assert.equal(q.choices.length, 4, q.id);
    assert.ok(
      q.choices.every((text) => text.trim()),
      q.id,
    );
    assert.equal(new Set(q.choices.map(normalize)).size, 4, q.id);
    assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4, q.id);
    if (q.lesson) assert.equal(lessonMap.get(q.lesson)?.track, q.track, q.id);
    if (!q.audio) continue;
    assert.ok(Number.isFinite(q.audio.bpm) && q.audio.bpm > 0, q.id);
    assert.ok(
      q.audio.events.some((event) => event.notes.length),
      q.id,
    );
    for (const event of q.audio.events) {
      assert.ok(Number.isFinite(event.beats) && event.beats > 0, q.id);
      assert.ok(
        event.notes.every((midi) => Number.isInteger(midi) && midi >= 21 && midi <= 108),
        q.id,
      );
    }
  }
});

test('each workshop, session study and set tune has a unique lesson address, specific readings and its own interpretation checks', () => {
  const sourceIds = new Set(sources.map((source) => source.id));
  assert.equal(sourceIds.size, sources.length);
  assert.equal(lessonMap.size, lessons.length);
  for (const lesson of lessons.filter(
    (l) => l.workshop || l.session || l.setTune || l.collection === 'advanced',
  )) {
    assert.ok(lesson.sources.length && lesson.scoreChecks.length >= 2, lesson.id);
    for (const id of lesson.sources)
      assert.ok(sourceIds.has(id) && lesson.readings[id].trim(), lesson.id + ' ' + id);
    for (const check of lesson.scoreChecks) {
      assert.ok(check.explanation.trim(), lesson.id);
      assert.equal(new Set(check.choices).size, 4, lesson.id);
    }
  }
});

test('every lesson has at least 18 focused questions, written work and listening practice', () => {
  for (const lesson of lessons) {
    const filter = { track: lesson.track, lesson: lesson.id, format: 'all' };
    const pool = poolMatching(filter);
    assert.ok(pool.length >= 18, lesson.id);
    assert.ok(new Set(pool.map((q) => q.family)).size >= 3, lesson.id);
    assert.ok(pool.every((q) => q.lesson === lesson.id && q.track === lesson.track));
    const audio = poolMatching({ ...filter, format: 'listening' });
    const written = poolMatching({ ...filter, format: 'written' });
    assert.ok(audio.length && written.length, lesson.id);
    assert.ok(audio.every((q) => q.audio) && written.every((q) => !q.audio));
    assert.equal(audio.length + written.length, pool.length);
  }
});

test('two-take prompts change the specified passage and stay attached to their lesson', () => {
  const comparisons = [];
  for (const l of lessons.filter((l) => l.comparisons)) {
    const filter = { ...defaultFilter, lesson: l.id, format: 'takes' };
    assert.deepEqual(parseSet(setMode(filter, 5)), { ...filter, count: 5 });
    const pool = poolMatching(filter);
    comparisons.push(...pool);
    assert.equal(pool.length, l.comparisons.length, l.id);
    if (l.collection === 'advanced') assert.ok(pool.length >= 2, l.id);
    for (const c of l.comparisons) {
      const q = pool.find((q) => q.id.endsWith(':' + c.id));
      assert.equal(q.choices[q.answer], c.choices[0]);
      assert.equal(q.score.startBar, c.firstBar);
      assert.ok(c.lastBar >= c.firstBar && c.firstBar >= 1, q.id);
      const versions = l.versions || l.editions;
      if (versions) {
        assert.ok(versions[c.from] && versions[c.to] && c.from !== c.to);
        for (const [version, score] of [
          [c.from, q.score],
          [c.to, q.alternateScore],
        ]) {
          const source = versions[version].score;
          assert.deepEqual(
            score.events,
            passage(source, c.firstBar - 1, 0, c.lastBar - c.firstBar + 1).events,
            q.id,
          );
        }
        continue;
      }
      assert.ok(c.changes.length && new Set(c.changes.map((v) => v.at)).size === c.changes.length);
      for (const change of c.changes) {
        assert.ok(Number.isInteger(change.at) && q.score.events[change.at], q.id);
        if (change.hands) assert.ok(change.hands.includes('|'), q.id);
      }
    }
  }
  assert.equal(comparisons.length, questions.filter((q) => q.alternateScore).length);
  assert.ok(comparisons.length >= 38);
});

test('advanced sessions rotate listening, reading and interpretation and draw new material on the next pass', () => {
  const random = () => 0.271;
  for (const count of [5, 10, 20, 30]) {
    const ids = advancedQuizIds(count, new Map(), random);
    assert.equal(ids.length, count);
    assert.equal(new Set(ids).size, count);
    const batch = ids.map((id) => questionById.get(id));
    assert.ok(batch.every((q) => lessonMap.get(q.lesson).collection === 'advanced' && q.score));
    assert.ok(new Set(batch.map((q) => q.lesson)).size >= Math.min(count, 6));
    assert.ok(batch.some((q) => q.alternateScore));
    assert.ok(batch.some((q) => q.family === 'score-interpret-the-study'));
    assert.ok(batch.some((q) => q.scoreMode === 'listen' && !q.alternateScore));
    assert.ok(batch.some((q) => q.scoreMode === 'read' && q.family !== 'score-interpret-the-study'));
    const seen = new Map(ids.map((id) => [id, { at: 1 }]));
    assert.ok(advancedQuizIds(count, seen, random).every((id) => !seen.has(id)));
  }
  assert.equal(
    advancedQuestions.length,
    questions.filter((q) => lessonMap.get(q.lesson)?.collection === 'advanced').length,
  );
});

test('the first edition preserves the IDs, choice order and grading of all 480 saved questions', () => {
  const originalKeys = firstEditionQuestions.map(({ id, choices, answer }) => [id, choices, answer]);
  const digest = createHash('sha256').update(JSON.stringify(originalKeys)).digest('hex');
  assert.equal(firstEditionQuestions.length, 480);
  assert.equal(digest, '5509a6c19d065d87f2d2113fc1252d54ca914f80b7b3fc0cbc23734c2be98921');
});

test('check-in measures each path twice and sends a learner to a concrete exercise', () => {
  assert.equal(checkInIds.length, 12);
  assert.equal(new Set(checkInIds).size, 12);
  const first = checkInIds[0];
  const run = finishRun('check-in', checkInIds, [first]);
  const scores = pathScores(run);
  assert.equal(scores.length, tracks.length);
  assert.ok(scores.every((path) => path.total === 2));
  assert.equal(
    scores.reduce((sum, path) => sum + path.correct, 0),
    11,
  );
  const target = recommendPractice(run, new Set());
  assert.equal(target.route, 'lesson/seventh-chords');
  assert.equal(target.detail, lessonMap.get('seventh-chords').check);
  const perfect = finishRun('check-in', checkInIds);
  assert.equal(recommendPractice(perfect, new Set()).route, 'practice');
});

test('lesson quizzes recommend piano work and account for completed lessons', () => {
  const lesson = lessons[0],
    samePath = lessons.filter((l) => l.track === lesson.track);
  const ids = poolMatching({ ...defaultFilter, lesson: lesson.id })
    .slice(0, 5)
    .map((q) => q.id);
  const run = finishRun('lesson-' + lesson.id, ids);
  assert.equal(recommendPractice(run, new Set()).route, 'lesson/' + lesson.id);
  assert.equal(recommendPractice(run, new Set([lesson.id])).route, 'lesson/' + samePath[1].id);
  assert.equal(recommendPractice(run, new Set(samePath.map((l) => l.id))).route, 'practice');
  const middle = samePath[3];
  const middleIds = poolMatching({ ...defaultFilter, lesson: middle.id })
    .slice(0, 1)
    .map((q) => q.id);
  const later = recommendPractice(finishRun('lesson-' + middle.id, middleIds), new Set([middle.id]));
  assert.equal(later.route, 'lesson/' + samePath[4].id);
  const legacy = firstEditionQuestions[0];
  assert.equal(
    recommendPractice(finishRun('mixed', [legacy.id], [legacy.id]), new Set()).route,
    'path/' + legacy.track,
  );
});

test('custom set links round-trip and reject unknown or incompatible filters', () => {
  const filter = { track: 'harmony', lesson: 'major-cadence', format: 'listening' };
  assert.deepEqual(parseSet(setMode(filter, 30)), { ...filter, count: 30 });
  assert.deepEqual(parseSet(setMode(defaultFilter, 5)), { ...defaultFilter, count: 5 });
  for (const count of [1, 11, 137, questions.length, 'all']) {
    assert.deepEqual(parseSet(setMode(defaultFilter, count)), { ...defaultFilter, count });
  }
  for (const mode of [
    'mixed',
    'set?count=0',
    'set?count=-2',
    'set?count=1.5',
    'set?count=',
    'set?count=1&count=2',
    'set?count=' + (questions.length + 1),
    'set?level=expert&count=7',
    'set?history=unknown&count=7',
    'set?path=all&path=harmony&count=7',
    'set?count=5&path=none',
    'set?count=5&lesson=none',
    'set?path=rhythm&lesson=major-cadence&count=5',
    'set?count=5&format=unknown',
  ]) {
    assert.equal(parseSet(mode), null, mode);
  }
});

test('a custom set combines selections within each group and intersects the groups', () => {
  const filter = {
    ...defaultFilter,
    track: ['harmony', 'voicings'],
    level: ['intermediate', 'advanced'],
    format: ['notation', 'takes'],
  };
  const parsed = parseSet(setMode(filter, 17));
  assert.deepEqual(parsed, { ...filter, count: 17 });
  assert.equal(
    setMode({ ...filter, track: ['voicings', 'harmony', 'harmony'] }, 17),
    setMode(filter, 17),
  );
  const expected = questions.filter(
    (q) =>
      filter.track.includes(q.track) &&
      filter.level.includes(questionLevel(q)) &&
      (q.scoreMode === 'read' || q.alternateScore),
  );
  assert.deepEqual(poolMatching(parsed), expected);
  const lessonIds = ['minor-cadence', 'rootless-voicings'];
  const specific = { ...parsed, lesson: lessonIds };
  assert.deepEqual(parseSet(setMode(specific, 'all')), { ...specific, count: 'all' });
  assert.deepEqual(
    poolMatching(specific),
    expected.filter((q) => lessonIds.includes(q.lesson)),
  );
  const parts = ['notation', 'theory', 'ear', 'takes'].flatMap((format) =>
    poolMatching({ ...defaultFilter, format }),
  );
  assert.equal(parts.length, questions.length);
  assert.equal(new Set(parts.map((q) => q.id)).size, questions.length);
});

test('the levels cover all paths, the standalone drills, and the advanced studies', () => {
  for (const track of tracks) {
    for (const level of Object.keys(levelNames)) {
      assert.ok(poolMatching({ ...defaultFilter, track: track.id, level }).length > 0);
    }
  }
  assert.ok(questions.every((q) => Object.hasOwn(levelNames, questionLevel(q))));
  assert.ok(advancedQuestions.every((q) => questionLevel(q) === 'advanced'));
  assert.equal(lessonLevel('shell-voicings'), 'beginner');
  assert.equal(lessonLevel('rootless-voicings'), 'intermediate');
  assert.equal(questionLevel(questionById.get('foundations-slash-bass')), 'beginner');
});

test('history filters use the last answer and can be combined with a topic or format', () => {
  const [a, b, c] = poolMatching({ ...defaultFilter, lesson: 'major-cadence', format: 'notation' });
  const event = (q, correct, at) => ({ item: q.id, type: 'answer', correct, at });
  const history = latestAnswers([event(a, true, 3), event(a, false, 1), event(b, false, 2)]);
  const filtered = (historyType) =>
    poolMatching(
      { ...defaultFilter, lesson: 'major-cadence', format: 'notation', history: historyType },
      history,
    );
  assert.deepEqual(filtered('missed'), [b]);
  assert.deepEqual(filtered('correct'), [a]);
  assert.ok(filtered('new').includes(c) && !filtered('new').includes(a) && !filtered('new').includes(b));
  assert.equal(parseSet(setMode({ ...defaultFilter, history: 'missed' }, 1)).history, 'missed');
});

test('the full-bank draw includes every matching question once', () => {
  const ids = practiceQuestions(questions, questions.length, new Map(), true);
  assert.equal(ids.length, questions.length);
  assert.equal(new Set(ids).size, questions.length);
});

test('practice draws unseen items first, spreads tracks and varies the task within a lesson', () => {
  const random = () => 0.41;
  const seen = new Map(firstEditionQuestions.map((q) => [q.id, { at: 10 }]));
  const ids = practiceQuestions(questions, tracks.length, seen, true, random);
  assert.ok(ids.every((id) => !seen.has(id)));
  assert.equal(new Set(ids.map((id) => questionById.get(id).track)).size, tracks.length);
  const pool = poolMatching({ ...defaultFilter, lesson: 'seventh-chords' });
  const families = new Set(pool.map((q) => q.family));
  const practice = practiceQuestions(pool, families.size, new Map(), false, random);
  assert.equal(new Set(practice.map((id) => questionById.get(id).family)).size, families.size);
  const oneFamily = pool.filter((q) => q.family === 'hear-the-changing-member');
  const history = new Map(oneFamily.map((q, index) => [q.id, { at: index }]));
  const partial = oneFamily.slice(0, 4);
  history.delete(partial.at(-1).id);
  assert.deepEqual(practiceQuestions(partial, 30, history, false, random), [
    partial.at(-1).id,
    ...partial.slice(0, -1).map((q) => q.id),
  ]);
  assert.deepEqual(practiceQuestions([], 5, history), []);
});

test('only valid choices from the requested fixed set count toward its score', () => {
  const [a, b, c, d] = checkInIds;
  const events = [
    answerEvent('different-run', a, 0),
    answerEvent(checkInId, a, 3),
    answerEvent(checkInId, b, 0),
    answerEvent(checkInId, c, -1),
    answerEvent(checkInId, d, '2'),
    { ...answerEvent(checkInId, c, 1), type: 'lesson' },
    answerEvent(checkInId, 'missing', 1),
  ];
  assert.deepEqual(
    [...recordedChoices(checkInId, checkInIds, events)],
    [
      [a, 3],
      [b, 0],
    ],
  );
  const recent = answerEvent('practice', b, 2, 20);
  assert.equal(latestAnswers([recent, events[2], events[5], events[6]]).get(b), recent);
  assert.equal(latestAnswers([recent, events[2], events[5], events[6]]).size, 1);
});

test('daily sets resume from the original edition or from their recorded question list', () => {
  const day = '2026-12-02',
    mode = 'daily-' + day;
  const original = [
    'foundations-relative-minor-e-flat',
    'repertoire-bridge-chart-g',
    'voicings-drop-two-inversion-f',
    'harmony-dominant-resolution-ear',
    'improvisation-motif-ear-e',
  ];
  const event = answerEvent(mode, original[0], 0);
  assert.deepEqual(dailyQuestionIds(day, [event]), original);
  const current = dailyQuestionIds(day, []);
  assert.equal(new Set(current.map((id) => questionById.get(id).track)).size, 5);
  assert.deepEqual(dailyQuestionIds(day, []), current);
  assert.deepEqual(dailyQuestionIds(day, [], original), original);
  const saved = { ...answerEvent(mode, current[2], 1), setIds: current };
  assert.deepEqual(dailyQuestionIds(day, [saved], original), current);
  assert.deepEqual(dailyQuestionIds(day, [answerEvent('another-run', original[0], 2)]), current);
});
