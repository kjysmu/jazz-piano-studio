import { lessons, tracks } from './content/curriculum.js';
import { levelNames, questionLevel } from './content/quiz-levels.js';
import { checkInQuestions } from './content/check-in.js';
import { firstEditionQuestions, questions } from './content/quizzes.js';

export const questionById = new Map(questions.map((q) => [q.id, q]));
export const lessonById = new Map(lessons.map((lesson) => [lesson.id, lesson]));
const trackById = new Map(tracks.map((track) => [track.id, track]));
export const checkInId = 'check-in-v1';
export const checkInIds = checkInQuestions.map((q) => q.id);
export const defaultFilter = { track: 'all', lesson: 'all', format: 'all' };
export const advancedQuestions = questions.filter(
  (q) => lessonById.get(q.lesson)?.collection === 'advanced',
);
export const formatNames = {
  notation: 'Score reading',
  theory: 'Written theory',
  ear: 'Ear training',
  takes: 'Compare piano takes',
};
export const historyNames = {
  all: 'Any question',
  new: 'Unanswered',
  missed: 'Last answer missed',
  correct: 'Last answer correct',
};
const formats = {
  notation: (q) => q.scoreMode === 'read',
  theory: (q) => !q.audio && q.scoreMode !== 'read',
  ear: (q) => Boolean(q.audio) && !q.alternateScore,
  takes: (q) => Boolean(q.alternateScore),
  // Keep earlier listening-only and written-only links playable.
  listening: (q) => Boolean(q.audio),
  written: (q) => !q.audio,
};

export function selectedValues(value) {
  if (!value || value === 'all') return [];
  return Array.isArray(value) ? value : [value];
}
export function selectionOf(values) {
  const unique = [...new Set(values)];
  return unique.length > 1 ? unique : unique[0] || 'all';
}
const filterFields = [
  ['track', 'path', new Set(trackById.keys())],
  ['level', 'level', new Set(Object.keys(levelNames))],
  ['lesson', 'lesson', new Set(lessonById.keys())],
  ['format', 'format', new Set(Object.keys(formats))],
];
export function validLength(value) {
  return /^\d+$/.test(String(value)) && Number(value) >= 1 && Number(value) <= questions.length;
}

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
  const filter = { ...defaultFilter };
  for (const [field, param, allowed] of filterFields) {
    const values = params.getAll(param);
    if (values.some((v) => v !== 'all' && !allowed.has(v))) return null;
    if (values.includes('all') && values.length > 1) return null;
    if (values.length && values[0] !== 'all') filter[field] = selectionOf(values);
  }
  const paths = selectedValues(filter.track);
  if (
    paths.length &&
    selectedValues(filter.lesson).some((id) => !paths.includes(lessonById.get(id).track))
  )
    return null;
  const history = params.get('history') ?? 'all';
  if (!Object.hasOwn(historyNames, history)) return null;
  if (history !== 'all') filter.history = history;
  const [count, duplicate] = params.getAll('count');
  if (duplicate !== undefined || (count !== 'all' && !validLength(count))) return null;
  return { ...filter, count: count === 'all' ? count : Number(count) };
}
export function setMode(filter, count) {
  const params = new URLSearchParams();
  for (const [field, param, allowed] of filterFields) {
    const selected = new Set(selectedValues(filter[field]));
    for (const id of allowed) if (selected.has(id)) params.append(param, id);
  }
  if (filter.history && filter.history !== 'all') params.set('history', filter.history);
  params.set('count', String(count));
  return 'set?' + params;
}
export function poolMatching(filter, history = new Map()) {
  const paths = new Set(selectedValues(filter.track));
  const levels = new Set(selectedValues(filter.level));
  const topics = new Set(selectedValues(filter.lesson));
  const types = selectedValues(filter.format);
  return questions.filter((q) => {
    if (paths.size && !paths.has(q.track)) return false;
    if (levels.size && !levels.has(questionLevel(q))) return false;
    if (topics.size && !topics.has(q.lesson)) return false;
    if (types.length && !types.some((type) => Object.hasOwn(formats, type) && formats[type](q)))
      return false;
    if (filter.history === 'new') return !history.has(q.id);
    if (filter.history === 'missed') return history.get(q.id)?.correct === false;
    if (filter.history === 'correct') return history.get(q.id)?.correct === true;
    return true;
  });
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
  const candidates = shuffle(pool, random).map((q) => ({
    q,
    family: familyOf(q),
    seen: Number(history.has(q.id)),
    at: history.get(q.id)?.at ?? 0,
    turn: 0,
  }));
  candidates.sort((a, b) => a.seen - b.seen || a.at - b.at);
  // Deal one question per family, then per path. Stable ordering retains the
  // oldest answer and shuffled tie breaks within each round of the draw.
  function spread(groupOf) {
    const uses = new Map();
    for (const row of candidates) {
      const group = groupOf(row);
      row.turn = uses.get(group) || 0;
      uses.set(group, row.turn + 1);
    }
    candidates.sort((a, b) => a.seen - b.seen || a.turn - b.turn);
  }
  spread((row) => row.family);
  if (balanceTracks) spread((row) => row.q.track);
  return candidates.slice(0, count).map((row) => row.q.id);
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
