import { lessons, tracks } from './content/curriculum.js';
import { checkInQuestions } from './content/check-in.js';
import { firstEditionQuestions, questions } from './content/quizzes.js';

export const questionById = new Map(questions.map((q) => [q.id, q]));
export const lessonById = new Map(lessons.map((lesson) => [lesson.id, lesson]));
const trackById = new Map(tracks.map((track) => [track.id, track]));
export const checkInId = 'check-in-v1';
export const checkInIds = checkInQuestions.map((q) => q.id);
export const setLengths = [5, 10, 20, 30];
export const defaultFilter = { track: 'all', lesson: 'all', format: 'all' };
export const advancedQuestions = questions.filter(
  (q) => lessonById.get(q.lesson)?.collection === 'advanced',
);
const formats = {
  all: () => true,
  listening: (q) => Boolean(q.audio),
  written: (q) => !q.audio,
  notation: (q) => q.scoreMode === 'read',
  takes: (q) => Boolean(q.alternateScore),
};

export function shuffle(items, random = Math.random) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function parseSet(mode) {
  if (!mode.startsWith('set?')) return null;
  const params = new URLSearchParams(mode.slice(4));
  const track = params.get('path') || 'all';
  const lesson = params.get('lesson') || 'all';
  const format = params.get('format') || 'all';
  const count = Number(params.get('count'));
  if (track !== 'all' && !trackById.has(track)) return null;
  const topic = lessonById.get(lesson);
  if (lesson !== 'all' && (!topic || (track !== 'all' && topic.track !== track))) return null;
  if (!Object.hasOwn(formats, format) || !setLengths.includes(count)) return null;
  return { track, lesson, format, count };
}
export function setMode(filter, count) {
  const params = new URLSearchParams();
  if (filter.track !== 'all') params.set('path', filter.track);
  if (filter.lesson !== 'all') params.set('lesson', filter.lesson);
  if (filter.format !== 'all') params.set('format', filter.format);
  params.set('count', String(count));
  return 'set?' + params;
}
export function poolMatching({ track, lesson, format }) {
  if (!Object.hasOwn(formats, format)) return [];
  return questions.filter(
    (q) =>
      (track === 'all' || q.track === track) &&
      (lesson === 'all' || q.lesson === lesson) &&
      formats[format](q),
  );
}
export function latestAnswers(events) {
  const latest = new Map();
  for (const event of events) {
    if (event.type !== 'answer' || !questionById.has(event.item)) continue;
    if (!latest.has(event.item) || latest.get(event.item).at <= event.at) latest.set(event.item, event);
  }
  return latest;
}
function familyOf(q) {
  if (q.family) return q.lesson + '/' + q.family;
  // First-edition transposition drills have a key suffix. Keep one of each family in front.
  return q.id.replace(/-(?:[a-g](?:-flat|-sharp)?|\d+[a-z]?)$/, '');
}

export function practiceQuestions(pool, count, history, balanceTracks = false, random = Math.random) {
  const trackUse = new Map(),
    familyUse = new Map();
  const candidates = shuffle(pool, random).map((q) => ({
    q,
    family: familyOf(q),
    seen: history.has(q.id),
    at: history.get(q.id)?.at ?? 0,
  }));
  function compare(a, b) {
    return (
      Number(a.seen) - Number(b.seen) ||
      (balanceTracks ? (trackUse.get(a.q.track) || 0) - (trackUse.get(b.q.track) || 0) : 0) ||
      (familyUse.get(a.family) || 0) - (familyUse.get(b.family) || 0) ||
      a.at - b.at
    );
  }
  const result = [];
  while (result.length < count && candidates.length) {
    let best = 0;
    for (let i = 1; i < candidates.length; i++)
      if (compare(candidates[i], candidates[best]) < 0) best = i;
    const [{ q, family }] = candidates.splice(best, 1);
    result.push(q.id);
    trackUse.set(q.track, (trackUse.get(q.track) || 0) + 1);
    familyUse.set(family, (familyUse.get(family) || 0) + 1);
  }
  return result;
}

// A tune quiz always visits the chart itself, the ear, and the written notes.
export function tuneQuizIds(id, history, random = Math.random) {
  const pool = questions.filter((q) => q.lesson === id && q.score);
  const interpretation = (q) => q.family === 'score-interpret-the-study';
  const draw = (items, length) => practiceQuestions(items, length, history, false, random);
  const music = draw(pool.filter(interpretation), 4);
  const comparison = draw(
    pool.filter((q) => q.alternateScore),
    1,
  );
  const ear = [
    ...comparison,
    ...draw(
      pool.filter((q) => q.scoreMode === 'listen' && !q.alternateScore),
      2 - comparison.length,
    ),
  ];
  const notes = draw(
    pool.filter((q) => q.scoreMode === 'read' && !interpretation(q)),
    8 - music.length - ear.length,
  );
  return [
    music.shift(),
    notes.shift(),
    ear.shift(),
    music.shift(),
    notes.shift(),
    ear.shift(),
    ...music,
    ...notes,
  ].filter(Boolean);
}

// Rotate four kinds of work so a short advanced set includes an actual musical decision and both kinds of listening.
export function advancedQuizIds(count, history, random = Math.random) {
  const queues = [
    (q) => q.family === 'score-interpret-the-study',
    (q) => q.alternateScore,
    (q) => q.scoreMode === 'read' && q.family !== 'score-interpret-the-study',
    (q) => q.scoreMode === 'listen' && !q.alternateScore,
  ].map((matches) => practiceQuestions(advancedQuestions.filter(matches), count, history, true, random));
  const ids = [],
    lessonUses = new Map();
  const timesUsed = (id) => lessonUses.get(questionById.get(id).lesson) || 0;
  while (ids.length < count && queues.some((queue) => queue.length)) {
    for (const queue of queues) {
      if (!queue.length || ids.length === count) continue;
      const seen = history.has(queue[0]);
      let best = 0;
      for (let i = 1; i < queue.length && history.has(queue[i]) === seen; i++) {
        if (timesUsed(queue[i]) < timesUsed(queue[best])) best = i;
      }
      const [id] = queue.splice(best, 1);
      lessonUses.set(questionById.get(id).lesson, timesUsed(id) + 1);
      ids.push(id);
    }
  }
  return ids;
}

function dailyEdition(pool, day) {
  let seed = 2166136261;
  for (const c of day) seed = Math.imul(seed ^ c.charCodeAt(0), 16777619) >>> 0;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  return shuffle(tracks, random)
    .map(
      (track) =>
        shuffle(
          pool.filter((q) => q.track === track.id),
          random,
        ).at(-1).id,
    )
    .slice(0, 5);
}
function isDailySet(ids) {
  return (
    Array.isArray(ids) &&
    ids.length === 5 &&
    new Set(ids).size === 5 &&
    ids.every((id) => questionById.has(id))
  );
}
export function dailyQuestionIds(day, events, savedIds) {
  const prefix = 'quiz-daily-' + day + '-';
  const entries = events.filter((e) => e.type === 'answer' && e.id === prefix + e.item);
  const recordedSet = entries.find((e) => isDailySet(e.setIds) && e.setIds.includes(e.item));
  if (recordedSet) return recordedSet.setIds;
  if (isDailySet(savedIds) && entries.every((e) => savedIds.includes(e.item))) return savedIds;
  if (entries.length) {
    const original = dailyEdition(firstEditionQuestions, day);
    if (entries.every((e) => original.includes(e.item))) return original;
  }
  return dailyEdition(questions, day);
}

// Rebuild fixed sets from the same answer events that are synchronized across devices.
export function recordedChoices(runId, ids, events) {
  const wanted = new Set(ids);
  const choices = new Map();
  for (const e of events) {
    if (
      e.type === 'answer' &&
      wanted.has(e.item) &&
      e.id === `quiz-${runId}-${e.item}` &&
      Number.isInteger(e.choice) &&
      e.choice >= 0 &&
      e.choice < 4
    )
      choices.set(e.item, e.choice);
  }
  return choices;
}
export function pathScores(run) {
  const scores = new Map(tracks.map((track) => [track.id, { track, total: 0, correct: 0, missed: [] }]));
  run.ids.forEach((id, i) => {
    const q = questionById.get(id),
      score = scores.get(q.track);
    score.total++;
    if (q.answer === run.answers[i]) score.correct++;
    else score.missed.push(id);
  });
  return [...scores.values()].filter((score) => score.total);
}
export function recommendPractice(run, completedLessons) {
  const scores = pathScores(run);
  const weak = scores
    .filter((s) => s.missed.length)
    .sort((a, b) => b.missed.length - a.missed.length || a.correct / a.total - b.correct / b.total)[0];
  if (weak) {
    const lessonMisses = new Map();
    for (const id of weak.missed) {
      const lesson = questionById.get(id).lesson;
      if (lesson) lessonMisses.set(lesson, (lessonMisses.get(lesson) || 0) + 1);
    }
    const target = [...lessonMisses].sort((a, b) => b[1] - a[1])[0]?.[0];
    const reason = `You answered ${weak.correct} of ${weak.total} correctly in ${weak.track.title}.`;
    if (!target)
      return {
        title: weak.track.title,
        reason,
        detail: 'Open the path and play through a worked example before retrying the missed questions.',
        route: 'path/' + weak.track.id,
        action: 'Open learning path',
      };
    const lesson = lessonById.get(target);
    return {
      title: lesson.title,
      reason,
      detail: lesson.check,
      route: 'lesson/' + target,
      action: 'Open recommended lesson',
    };
  }
  const lessonId = run.mode.startsWith('lesson-') ? run.mode.slice(7) : parseSet(run.mode)?.lesson;
  const current = lessonById.get(lessonId);
  if (current) {
    const path = lessons.filter((l) => l.track === current.track);
    const remaining = (l) => !completedLessons.has(l.id);
    const next = path.slice(path.indexOf(current) + 1).find(remaining);
    const target = remaining(current) ? current : next || path.find(remaining);
    if (target)
      return {
        title: target.title,
        reason: 'You answered every question correctly.',
        detail: target.check,
        route: 'lesson/' + target.id,
        action:
          target === current
            ? 'Try the piano exercise'
            : target === next
              ? 'Open next lesson'
              : 'Open remaining lesson',
      };
  }
  if (run.mode === 'advanced' || run.mode === 'takes') {
    const studied = run.ids.map((id) => lessonById.get(questionById.get(id)?.lesson)).filter(Boolean);
    const target = studied.find((lesson) => !completedLessons.has(lesson.id)) || studied[0];
    if (target)
      return {
        title: target.title,
        reason: 'You answered every question correctly.',
        detail: target.check,
        route: 'lesson/' + target.id,
        action: 'Play the full study',
      };
  }
  return {
    title: 'Play a ii–V–I in three keys',
    reason: 'You answered every question correctly.',
    detail:
      'In the progression player, loop a major ii–V–I in C, F, and B♭. Sing one guide-tone line as you play.',
    route: 'practice',
    action: 'Open practice room',
  };
}
