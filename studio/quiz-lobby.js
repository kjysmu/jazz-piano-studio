import { tracks, lessons } from './content/curriculum.js';
import { questions } from './content/quizzes.js';
import { charts } from './band-arrangements.js';
import { getStats } from './progress.js';
import { icon, esc, pageHead, dateKey, plural } from './ui.js';
import {
  advancedQuestions,
  checkInId,
  checkInIds,
  dailyQuestionIds,
  defaultFilter,
  latestAnswers,
  lessonById,
  poolMatching,
  recordedChoices,
  setLengths,
  setMode,
} from './quiz-planner.js';

let length = 10;
let filter = { ...defaultFilter };
try {
  const previous = Number(sessionStorage.getItem('offbeat-quiz-length'));
  if (setLengths.includes(previous)) length = previous;
} catch {}
export const getQuizLength = () => length;
export function setQuizLength(value) {
  length = setLengths.includes(Number(value)) ? Number(value) : 10;
  try {
    sessionStorage.setItem('offbeat-quiz-length', String(length));
  } catch {}
  updateBuilderCount();
}
export const countLabel = (n) => n.toLocaleString('en-US');
const option = (value, label, selected) =>
  `<option value="${esc(value)}" ${selected === value ? 'selected' : ''}>${esc(label)}</option>`;

function lessonOptions() {
  if (filter.track === 'all') {
    return (
      option('all', 'All lessons', filter.lesson) +
      tracks
        .map(
          (t) =>
            `<optgroup label="${esc(t.title)}">${lessons
              .filter((l) => l.track === t.id)
              .map((l) => option(l.id, l.title, filter.lesson))
              .join('')}</optgroup>`,
        )
        .join('')
    );
  }
  return (
    option('all', 'All lessons in this path', filter.lesson) +
    lessons
      .filter((l) => l.track === filter.track)
      .map((l) => option(l.id, l.title, filter.lesson))
      .join('')
  );
}
function builderCount() {
  const pool = poolMatching(filter);
  const seen = latestAnswers(getStats().list);
  const unseen = pool.reduce((n, q) => n + Number(!seen.has(q.id)), 0);
  const target = Math.min(length, pool.length);
  return {
    summary: pool.length
      ? `${countLabel(pool.length)} available · ${countLabel(unseen)} untried`
      : 'This selection has no questions. Choose another format or lesson.',
    button: target ? `Start ${plural(target, 'question')}` : 'Start set',
    target,
  };
}
function updateBuilderCount() {
  const form = document.querySelector('#quiz-builder');
  if (!form) return;
  const { summary, button, target } = builderCount();
  form.querySelector('[data-pool-size]').textContent = summary;
  const submit = form.querySelector('[type="submit"]');
  submit.textContent = button;
  submit.disabled = !target;
}
export function changeQuizFilter(field, value) {
  filter[field] = value;
  const form = document.querySelector('#quiz-builder');
  if (field === 'track') {
    if (value !== 'all' && lessonById.get(filter.lesson)?.track !== value) filter.lesson = 'all';
    form.elements.lesson.innerHTML = lessonOptions();
  }
  updateBuilderCount();
}
export function builderMode() {
  return poolMatching(filter).length ? setMode(filter, length) : null;
}
function setBuilder() {
  const count = builderCount();
  return `<section class="panel set-builder">
    <div class="builder-heading"><span class="quick-icon green">${icon('list', 23)}</span><div><h2>Build a practice set</h2><p>Choose a path, a lesson, or a listening-only set.</p></div></div>
    <form id="quiz-builder">
      <div class="builder-fields">
        <label>Learning path<select name="track" data-quiz-filter="track">${option('all', 'All six paths', filter.track)}${tracks.map((t) => option(t.id, t.title, filter.track)).join('')}</select></label>
        <label>Lesson<select name="lesson" data-quiz-filter="lesson">${lessonOptions()}</select></label>
        <label>Question format<select name="format" data-quiz-filter="format">${option('all', 'Written and listening', filter.format)}${option('notation', 'Score reading', filter.format)}${option('written', 'Written only', filter.format)}${option('listening', 'Listening only', filter.format)}${option('takes', 'Compare piano takes', filter.format)}</select></label>
      </div>
      <div class="builder-footer"><span data-pool-size role="status">${esc(count.summary)}</span><button class="button primary" type="submit" ${count.target ? '' : 'disabled'}>${esc(count.button)}</button></div>
    </form></section>`;
}
function quickSet(mode, title, note, glyph, tone) {
  return `<a class="panel mode-card" data-open-quiz="${mode}" href="#/quiz/${mode}"><span class="quick-icon ${tone}">${icon(glyph, 23)}</span><h3>${title}</h3><p>${esc(note)}</p></a>`;
}
function pathShortcuts() {
  const cards = tracks.map((track) => {
    const pool = questions.filter((q) => q.track === track.id);
    const listening = pool.filter((q) => q.audio).length;
    return `<a class="panel topic-card" data-open-quiz="${track.id}" href="#/quiz/${track.id}"><img src="./assets/path-${track.id}.webp" alt="" width="75" height="60" loading="lazy"><div><strong>${esc(track.title)}</strong><small>${countLabel(pool.length)} questions · ${listening} listening</small></div></a>`;
  });
  return `<section><div class="section-head"><h2>Practice by path</h2></div><div class="topic-grid">${cards.join('')}</div></section>`;
}
export function quizRoom() {
  const stats = getStats();
  const checkCount = recordedChoices(checkInId, checkInIds, stats.list).size;
  const day = dateKey(),
    todayIds = dailyQuestionIds(day, stats.list);
  const daily = recordedChoices('daily-' + day, todayIds, stats.list);
  const listen = questions.filter((q) => q.audio).length;
  const checkLabel =
    checkCount === checkInIds.length
      ? 'View check-in results'
      : checkCount
        ? 'Resume check-in'
        : 'Start the check-in';
  const dailyLabel =
    daily.size === 5 ? 'View daily results' : daily.size ? 'Resume daily five' : 'Open daily five';
  return `${pageHead('Quiz room', `${countLabel(questions.length)} explained questions, including ${countLabel(listen)} playable listening exercises.`)}
    <div class="quiz-feature-grid">
      <section class="checkin-feature"><span class="eyebrow">${icon('target', 15)} Practice check-in</span><h2>Find your next lesson</h2><p>Answer two questions from each path. Your results point to a lesson you can take straight to the piano.</p>
        <div class="hero-actions"><a href="#/quiz/check-in" class="button light">${icon('play', 15)} ${checkLabel}</a><span>${checkCount ? `${checkCount} of 12 answered` : '12 questions'}</span></div>
      </section>
      <section class="panel daily-panel"><div class="daily-heading"><span class="stat-icon gold">${icon('calendar', 17)}</span><span class="eyebrow">${esc(new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }))}</span></div><h2>Daily five</h2><p>Five questions across five paths. A new set each day.</p><div class="daily-count"><div class="daily-ticks" aria-hidden="true">${todayIds.map((id) => `<i class="${daily.has(id) ? 'filled' : ''}"></i>`).join('')}</div><span>${daily.size} / 5</span></div><a class="text-link" href="#/quiz/daily">${dailyLabel}</a></section>
    </div>
    <section class="panel advanced-intro quiz-advanced"><div><h2>Advanced jazz piano</h2>
      <p>${countLabel(advancedQuestions.length)} questions on the advanced scores. Read a voicing, trace a rhythm, or compare two piano takes by ear.</p>
      <a class="text-link" href="#/catalog/advanced">Browse the advanced studies</a></div>
      <div class="advanced-quiz-actions"><a class="button primary" href="#/quiz/advanced" data-open-quiz="advanced">${icon('quiz', 16)} Start advanced quiz</a><a class="button secondary" href="#/quiz/takes" data-open-quiz="takes">${icon('headphones', 16)} Compare piano takes</a></div></section>
    <a class="notation-entry" data-open-quiz="notation" href="#/quiz/notation"><span class="notation-emblem" aria-hidden="true">♫</span><span><strong>Score reading</strong><small>Read a phrase or voicing on the staff, then play it back.</small></span><span class="notation-start">Start set</span></a>
    <a class="notation-entry piano-entry" href="#/play"><span class="notation-emblem">${icon('piano', 23)}</span><span><strong>Play your answer</strong><small>Read the cue and play a line or voicing in any of twelve keys.</small></span><span class="notation-start">Open piano</span></a>
    <section class="panel chart-quizzes"><div><h2>Bandstand tune quizzes</h2><p>Eight questions on one head. Read the score, listen to two excerpts, then take the tune back to the band.</p></div>
      <form id="tune-quiz-form"><label for="quiz-tune">Tune</label><div><select id="quiz-tune">${[
        ...charts,
      ]
        .sort((a, b) => a.title.localeCompare(b.title))
        .map((c) => option(c.id, c.title, 'set-newsprint'))
        .join(
          '',
        )}</select><button class="button secondary" type="submit">Start tune quiz</button></div></form></section>
    <section class="quick-sets"><div class="section-head"><h2>Practice sets</h2><label class="inline-select">Questions per set <select id="quiz-length">${setLengths.map((n) => option(String(n), String(n), String(length))).join('')}</select></label></div>
      <div class="mode-grid">${quickSet('mixed', 'Mixed practice', 'Try unfamiliar questions across all six paths.', 'quiz', 'rose')}${quickSet('listening', 'Ear training', 'Listen for pitches, chords, rhythms, and form.', 'headphones', 'gold')}${quickSet('review', 'Missed questions', stats.mistakes.size ? plural(stats.mistakes.size, 'question') + ' ready to review.' : 'Questions you miss go into your review set.', 'repeat', 'green')}</div>
    </section>
    ${setBuilder()}
    ${pathShortcuts()}`;
}
