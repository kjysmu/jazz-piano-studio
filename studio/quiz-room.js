import { comparisonCard, scoreCard, scoreChoice } from './score-view.js';
import { questionScore } from './content/score-references.js';
import { questions } from './content/quizzes.js';
import { levelNames, questionLevel } from './content/quiz-levels.js';
import { addEvent, getStats } from './progress.js';
import { forget, isChoice, remember, savedRun } from './quiz-session.js';
import { icon, esc, link, pageHead, dateKey, plural } from './ui.js';
import { stopSequence } from './audio.js';
import { getChart } from './band-arrangements.js';
import { getTrack, missingPage } from './learning.js';
import { getQuizLength } from './quiz-lobby.js';
import {
  checkInId,
  checkInIds,
  dailyQuestionIds,
  latestAnswers,
  lessonById,
  parseSet,
  pathScores,
  poolMatching,
  practiceQuestions,
  questionById,
  recommendPractice,
  recordedChoices,
  selectedValues,
  tuneQuizIds,
  advancedQuizIds,
} from './quiz-planner.js';

const reviewPageSize = 12;
const labels = {
  'check-in': 'Practice check-in',
  daily: 'Daily five',
  mixed: 'Mixed practice',
  listening: 'Ear training',
  notation: 'Score reading',
  advanced: 'Advanced jazz piano',
  takes: 'Compare piano takes',
  review: 'Missed questions',
};
const retryPrefix = 'retry-';
function sessionMode(mode) {
  return /^(?:retry-)?tune-/.test(mode) ? mode.split('?')[0] : mode;
}
function originalResults(mode, retry, style) {
  const source = mode.slice(retryPrefix.length);
  const original = savedRun(sessionMode(source));
  return original?.done && original.id === retry.originId
    ? link('quiz/' + source, 'Back to original results', style, 'previous')
    : link('quizzes', 'Quiz room', style);
}
function tuneFor(mode) {
  return mode.startsWith('tune-') && getChart(mode.slice(5).split('?')[0]);
}
function tuneReturn(chart) {
  const query = new URLSearchParams(location.hash.split('?')[1]);
  const set = query.get('set'),
    slot = Number(query.get('slot'));
  const suffix =
    set && Number.isInteger(slot) && slot > 0 ? '?set=' + encodeURIComponent(set) + '&slot=' + slot : '';
  return 'bandstand/' + chart.id + suffix;
}
function quizBack(mode, run) {
  if (mode.startsWith(retryPrefix)) return originalResults(mode, run, 'text-link');
  const chart = tuneFor(mode);
  if (chart) return link(tuneReturn(chart), 'Return to tune', 'text-link', 'bandstand');
  const filter = parseSet(mode);
  const lesson = lessonById.get(mode.startsWith('lesson-') ? mode.slice(7) : filter?.lesson);
  const lessonLink = lesson ? link('lesson/' + lesson.id, 'Return to lesson', 'text-link', 'book') : '';
  if (filter) {
    const edit = link('quizzes/' + mode, 'Edit practice set', 'text-link', 'previous');
    return lesson ? `<span class="quiz-backlinks">${edit}${lessonLink}</span>` : edit;
  }
  if (lesson) return lessonLink;
  if (mode === 'advanced') return link('catalog/advanced', 'Advanced studies', 'text-link', 'book');
  return link('quizzes', 'Quiz room', 'text-link');
}
function modeLabel(mode) {
  if (mode.startsWith(retryPrefix)) return 'Missed-question retry';
  const chart = tuneFor(mode);
  if (chart) return chart.title + ' · Tune quiz';
  if (Object.hasOwn(labels, mode)) return labels[mode];
  if (mode.startsWith('lesson-')) return lessonById.get(mode.slice(7))?.title;
  const filter = parseSet(mode);
  if (filter)
    return lessonById.get(filter.lesson)?.title || getTrack(filter.track)?.title || 'Custom practice';
  return getTrack(mode)?.title;
}
function openPool(mode, stats) {
  if (mode === 'mixed') return questions;
  if (mode === 'notation') return questions.filter((q) => q.scoreMode === 'read');
  if (mode === 'listening') return questions.filter((q) => q.audio);
  if (mode === 'takes') return questions.filter((q) => q.alternateScore);
  if (mode === 'review') return questions.filter((q) => stats.mistakes.has(q.id));
  if (mode.startsWith('lesson-')) return questions.filter((q) => q.lesson === mode.slice(7));
  return questions.filter((q) => q.track === mode);
}
function getRun(mode, fresh = false) {
  mode = sessionMode(mode);
  if (mode.startsWith(retryPrefix)) return savedRun(mode);
  let run = fresh ? null : savedRun(mode);
  const fixed = mode === 'daily' || mode === 'check-in';
  if (run && !fixed) return run;
  const stats = getStats();
  let ids, id;
  if (fixed) {
    const today = dateKey();
    ids = mode === 'daily' ? dailyQuestionIds(today, stats.list, run?.ids) : checkInIds;
    id = mode === 'daily' ? 'daily-' + today : checkInId;
    if (
      run &&
      (run.id !== id || run.ids.length !== ids.length || ids.some((qid, i) => run.ids[i] !== qid))
    )
      run = null;
  } else if (mode === 'advanced') {
    ids = advancedQuizIds(getQuizLength(), latestAnswers(stats.list));
    id = crypto.randomUUID();
  } else if (tuneFor(mode)) {
    ids = tuneQuizIds(tuneFor(mode).id, latestAnswers(stats.list));
    id = crypto.randomUUID();
  } else {
    const filter = parseSet(mode);
    const history = latestAnswers(stats.list);
    const pool = filter ? poolMatching(filter, history) : openPool(mode, stats);
    const balanceTracks =
      ['mixed', 'takes', 'notation', 'listening'].includes(mode) ||
      (filter &&
        selectedValues(filter.track).length !== 1 &&
        selectedValues(filter.lesson).length !== 1);
    const count = filter?.count === 'all' ? pool.length : filter?.count || getQuizLength();
    ids = practiceQuestions(pool, count, history, balanceTracks);
    if (!ids.length) {
      forget(mode);
      return null;
    }
    id = crypto.randomUUID();
  }
  if (!run) run = { mode, id, ids, index: 0, chosen: null, answers: [], done: false };
  if (fixed) {
    const choices = recordedChoices(id, ids, stats.list);
    let gained = false;
    ids.forEach((qid, i) => {
      if (!choices.has(qid)) return;
      if (!isChoice(run.answers[i])) gained = true;
      run.answers[i] = choices.get(qid);
    });
    if (gained) {
      const next = ids.findIndex((_, i) => !isChoice(run.answers[i]));
      run.done = next < 0;
      run.index = run.done ? ids.length - 1 : next;
      run.chosen = null;
    }
  }
  remember(run);
  return run;
}
export function prepareQuickSet(mode) {
  if (savedRun(mode)?.done || (mode === 'review' && !getStats().mistakes.size)) forget(mode);
}
export function startBuiltSet(mode) {
  if (mode && parseSet(mode) && getRun(mode, true)) location.hash = '/quiz/' + mode;
}
function relatedReading(q) {
  const lesson = lessonById.get(q.lesson);
  return lesson
    ? link('lesson/' + lesson.id, 'Review lesson · ' + lesson.title, 'text-link')
    : link('path/' + q.track, 'Review path · ' + getTrack(q.track).title, 'text-link');
}
function questionMusic(id, q, graded) {
  if (q.alternateScore) return comparisonCard(id, q, graded);
  const view = questionScore(q);
  return scoreCard(id, view.score, { ...view, description: q.scoreCaption || view.description, graded });
}
export function quizPage(mode) {
  if (!modeLabel(mode)) return missingPage();
  const r = getRun(mode);
  if (!r && mode.startsWith(retryPrefix))
    return `${pageHead('Retry unavailable', 'Open a completed quiz in this tab to retry its missed questions.')}${link('quizzes', 'Choose a quiz', 'button primary')}`;
  if (!r && mode !== 'review')
    return `${pageHead('No matching questions', 'Adjust your topics, levels, or practice history to find questions.')}${link(parseSet(mode) ? 'quizzes/' + mode : 'quizzes', 'Edit practice set', 'button primary')}`;
  if (!r)
    return `${pageHead(modeLabel(mode))}<div class="panel quiz-empty"><div class="quick-icon green">${icon('dotcheck', 25)}</div><h2>Your review list is clear</h2><p>When you miss a question it goes into this list. A correct answer clears it.</p>${link('quizzes', 'Choose a quiz', 'button primary')}</div>`;
  if (r.done) return results(r, mode);
  const q = questionById.get(r.ids[r.index]),
    graded = Number.isInteger(r.answers[r.index]),
    selected = graded ? r.answers[r.index] : r.chosen;
  const correct = selected === q.answer;
  return `<div class="quiz-focus"><div class="section-head quiz-top">${quizBack(mode, r)}<span class="eyebrow">${esc(modeLabel(mode))}</span></div><div class="panel question-card" data-item="${esc(q.id)}" data-run="${esc(r.id)}"><div class="question-meta"><span class="eyebrow accent">Question ${r.index + 1} of ${r.ids.length}</span><span>${esc(getTrack(q.track).title)} · ${levelNames[questionLevel(q)]}</span></div><div class="quiz-line"><span style="width:${(100 * (r.index + 1)) / r.ids.length}%"></span></div><h1>${esc(q.questionText || q.prompt)}</h1>${questionMusic('question-' + q.id, q, graded)}<div class="answer-list" role="group" aria-label="Answer choices">${q.choices
    .map((c, i) => {
      const state = graded
        ? i === q.answer
          ? 'right'
          : i === selected
            ? 'wrong'
            : ''
        : i === selected
          ? 'selected'
          : '';
      return `<button class="answer ${state}" type="button" aria-pressed="${i === selected}" data-action="quiz-choice" data-value="${i}" ${graded ? 'disabled' : ''}><span class="letter">${String.fromCharCode(65 + i)}</span>${q.choiceScores ? scoreChoice('option-' + q.id + '-' + i, q.choiceScores[i], c) : '<span>' + esc(c) + '</span>'}${graded && i === q.answer ? icon('check', 18) : ''}</button>`;
    })
    .join(
      '',
    )}</div>${graded ? `<div class="feedback ${correct ? 'right' : 'wrong'}" role="status"><strong>${correct ? 'Correct.' : 'Correct answer: ' + esc(q.choices[q.answer])}</strong><p>${esc(q.explanation)}</p>${relatedReading(q)}</div>` : ''}<div class="question-foot">${graded ? `<button class="button primary" data-action="quiz-next">${r.index === r.ids.length - 1 ? 'See results' : 'Next question'}</button>` : `<button class="button primary" data-action="quiz-check" ${selected === null ? 'disabled' : ''}>Check answer</button>`}</div></div></div>`;
}
function retryAction(r, missedCount) {
  if (!missedCount) return '';
  const pending = r.mode.startsWith(retryPrefix) ? null : savedRun(retryPrefix + r.mode);
  const resume = pending?.originId === r.id && !pending.done;
  const label = resume ? 'Resume missed-question retry' : 'Retry ' + plural(missedCount, 'missed question');
  return `<button class="button primary" data-action="quiz-retry">${label}</button>`;
}
function results(r, mode) {
  const scores = pathScores(r),
    stats = getStats();
  const score = scores.reduce((n, path) => n + path.correct, 0);
  const reviewPage = Math.min(
    Math.floor((r.ids.length - 1) / reviewPageSize),
    Math.max(0, Number.isInteger(r.reviewPage) ? r.reviewPage : 0),
  );
  const offset = reviewPage * reviewPageSize;
  const retry = r.mode.startsWith(retryPrefix);
  const source = retry ? r.mode.slice(retryPrefix.length) : r.mode;
  const tune = tuneFor(source);
  const next = tune
    ? {
        title: 'Play ' + tune.title,
        reason: 'Take the passage you found hardest back to the band.',
        detail: 'Play it once at a slower tempo, then put it into a full chorus.',
        route: tuneReturn(tune),
        action: 'Return to tune',
      }
    : recommendPractice(retry ? { ...r, mode: source } : r, stats.done);
  const anotherSet = ['daily', 'check-in'].includes(r.mode)
    ? '<a class="button secondary" data-open-quiz="mixed" href="#/quiz/mixed">Practice another set</a>'
    : '<button class="button secondary" data-action="quiz-fresh">Start another set</button>';
  const again = retry ? originalResults(mode, r, 'button secondary') : anotherSet;
  const breakdown =
    scores.length > 1
      ? `<section class="panel pane score-panel"><h2>Results by path</h2><ul>${scores
          .map(
            ({ track, correct, total }) =>
              `<li><span>${esc(track.title)}</span><div class="score-bar" aria-hidden="true"><i style="width:${(100 * correct) / total}%"></i></div><strong>${correct} / ${total}</strong></li>`,
          )
          .join('')}</ul></section>`
      : '';
  return `<div class="quiz-focus"><div class="panel results"><span class="quick-icon rose">${icon('vinyl', 28)}</span><span class="eyebrow accent">${esc(modeLabel(r.mode))} complete</span><h1>${score} <em>of</em> ${r.ids.length} correct</h1>
    <p>Your answers are in your practice log.</p><div class="actions">${retryAction(r, r.ids.length - score)}${again}${parseSet(r.mode) ? link('quizzes/' + r.mode, 'Edit practice set', 'text-link') : ''}${link('progress', 'View my progress', 'text-link')}</div></div>
    <section class="next-study"><span class="eyebrow accent">Your next step</span><h2>${esc(next.title)}</h2><p>${esc(next.reason)} ${esc(next.detail)}</p>${link(next.route, next.action, 'button primary', next.route === 'practice' ? 'piano' : 'book')}</section>
    ${breakdown}<section class="panel pane"><h2 id="answer-review-title" tabindex="-1">Answer review</h2>${r.ids.length > reviewPageSize ? `<nav class="review-paging" aria-label="Answer review pages"><span>Questions ${offset + 1}–${Math.min(offset + reviewPageSize, r.ids.length)} of ${r.ids.length}</span><button type="button" class="button secondary" data-action="quiz-review-prev" ${offset ? '' : 'disabled'}>Previous</button><button type="button" class="button secondary" data-action="quiz-review-next" ${offset + reviewPageSize >= r.ids.length ? 'disabled' : ''}>Next</button></nav>` : ''}${r.ids
      .slice(offset, offset + reviewPageSize)
      .map((id, row) => {
        const i = offset + row;
        const q = questionById.get(id),
          right = q.answer === r.answers[i];
        return `<details class="answer-review"><summary><span class="review-status ${right ? 'right' : 'wrong'}">${icon(right ? 'check' : 'x', 16)}</span>${esc(q.questionText || q.prompt)}</summary><div><p><strong>Your answer</strong> ${esc(q.choices[r.answers[i]])}</p>${right ? '' : `<p><strong>Correct answer</strong> ${esc(q.choices[q.answer])}</p>`}<p>${esc(q.explanation)}</p>${questionMusic('review-' + q.id, q, true)}${relatedReading(q)}</div></details>`;
      })
      .join('')}</section></div>`;
}
function focusQuestionHeading() {
  const heading = document.querySelector('#main h1');
  if (heading) {
    heading.tabIndex = -1;
    heading.focus();
  }
}
function startMissedRetry(r, mode, redraw) {
  const ids = r.ids.filter((id, i) => questionById.get(id).answer !== r.answers[i]);
  if (!ids.length) return;
  const route = mode.startsWith(retryPrefix) ? mode : retryPrefix + mode;
  const key = sessionMode(route);
  const originId = r.originId ?? r.id;
  const previous = savedRun(key);
  if (!previous || previous.done || previous.originId !== originId) {
    remember({
      mode: key, id: crypto.randomUUID(), originId,
      ids, index: 0, chosen: null, answers: [], done: false,
    });
  }
  stopSequence();
  if (route !== mode) location.hash = '/quiz/' + route;
  else {
    redraw();
    focusQuestionHeading();
  }
}
export function quizAction(action, value, mode, redraw) {
  const r = getRun(mode);
  if (!r) return;
  const q = questionById.get(r.ids[r.index]);
  const shown = document.querySelector('.question-card');
  if (shown && (shown.dataset.run !== r.id || shown.dataset.item !== q.id || r.done)) {
    stopSequence();
    redraw();
    return;
  }
  if (action === 'quiz-retry' && r.done) {
    startMissedRetry(r, mode, redraw);
    return;
  }
  if (action === 'quiz-choice' && !r.done && !isChoice(r.answers[r.index]) && isChoice(Number(value)))
    r.chosen = Number(value);
  if (action === 'quiz-check' && !r.done && isChoice(r.chosen) && !isChoice(r.answers[r.index])) {
    const extra = { correct: r.chosen === q.answer, choice: r.chosen };
    if (mode === 'daily') extra.setIds = r.ids;
    const recorded = addEvent('answer', q.id, extra, `quiz-${r.id}-${q.id}`);
    r.answers[r.index] = isChoice(recorded.choice) ? recorded.choice : r.chosen;
  }
  if (action === 'quiz-next' && !r.done && Number.isInteger(r.answers[r.index])) {
    stopSequence();
    if (r.index === r.ids.length - 1) r.done = true;
    else {
      r.index++;
      r.chosen = null;
    }
  }
  if (r.done && (action === 'quiz-review-prev' || action === 'quiz-review-next')) {
    const page = (r.reviewPage || 0) + (action === 'quiz-review-next' ? 1 : -1);
    r.reviewPage = Math.max(0, Math.min(Math.floor((r.ids.length - 1) / reviewPageSize), page));
    stopSequence();
  }
  if (action === 'quiz-fresh') {
    getRun(mode, true);
  } else remember(r);
  redraw();
  if (action.startsWith('quiz-review-')) document.getElementById('answer-review-title')?.focus();
  if (action === 'quiz-choice')
    document
      .querySelector(`[data-action="quiz-choice"][data-value="${value}"]`)
      ?.focus({ preventScroll: true });
  if (action === 'quiz-check')
    document.querySelector('[data-action="quiz-next"]')?.focus({ preventScroll: true });
  if (action === 'quiz-next') focusQuestionHeading();
}
