import { questions } from './content/quizzes.js';
import { tracks } from './content/curriculum.js';
import { accountKey, addEvent, getStats } from './progress.js';
import { icon, esc, link, pageHead, plural, dateKey } from './ui.js';
import { playSequence, stopSequence } from './audio.js';
import { getTrack, missingPage } from './learning.js';

const questionById = new Map(questions.map((q) => [q.id, q]));
const runs = new Map();
let length = 10,
  playing = false;
try {
  length = Number(sessionStorage.getItem('offbeat-quiz-length')) || 10;
} catch {}
export function setQuizLength(value) {
  length = [5, 10, 20].includes(+value) ? +value : 10;
  try {
    sessionStorage.setItem('offbeat-quiz-length', String(length));
  } catch {}
}
const labels = {
  daily: 'Daily five',
  mixed: 'Mixed practice',
  listening: 'Ear training',
  review: 'Missed questions',
};
const modeLabel = (mode) => labels[mode] || getTrack(mode)?.title;
function shuffled(items, random = Math.random) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
function seeded(seed) {
  let n = 2166136261;
  for (const c of seed) n = Math.imul(n ^ c.charCodeAt(0), 16777619) >>> 0;
  return () => {
    n = (Math.imul(n, 1664525) + 1013904223) >>> 0;
    return n / 4294967296;
  };
}
function poolFor(mode) {
  if (mode === 'mixed' || mode === 'daily') return questions;
  if (mode === 'listening') return questions.filter((q) => q.audio);
  if (mode === 'review') {
    const missed = getStats().mistakes;
    return questions.filter((q) => missed.has(q.id));
  }
  return questions.filter((q) => q.track === mode);
}
const daySeed = () => dateKey();
function choose(mode, pool, n) {
  const random = mode === 'daily' ? seeded(daySeed()) : Math.random;
  if (mode !== 'daily' && mode !== 'mixed') return shuffled(pool, random).slice(0, n);
  const buckets = shuffled(tracks, random).map((t) =>
    shuffled(
      pool.filter((q) => q.track === t.id),
      random,
    ),
  );
  const result = [];
  while (result.length < n && buckets.some((g) => g.length)) {
    for (const group of buckets) {
      if (group.length && result.length < n) result.push(group.pop());
    }
  }
  return result;
}
function key(mode) {
  return `offbeat-quiz:${accountKey()}:${mode}${mode === 'daily' ? ':' + daySeed() : ''}`;
}
function remember(run) {
  runs.set(key(run.mode), run);
  try {
    sessionStorage.setItem(key(run.mode), JSON.stringify(run));
  } catch {}
}
function getRun(mode, fresh = false) {
  let r = runs.get(key(mode));
  if (!r) {
    try {
      r = JSON.parse(sessionStorage.getItem(key(mode)));
    } catch {}
  }
  const reusable =
    !fresh && r?.mode === mode && r.ids?.length && r.ids.every((id) => questionById.has(id));
  if (!reusable) {
    const pool = poolFor(mode),
      ids = choose(mode, pool, Math.min(pool.length, mode === 'daily' ? 5 : length)).map((q) => q.id);
    if (!ids.length) {
      runs.delete(key(mode));
      try {
        sessionStorage.removeItem(key(mode));
      } catch {}
      return null;
    }
    r = {
      mode,
      id: mode === 'daily' ? 'daily-' + daySeed() : crypto.randomUUID(),
      ids,
      index: 0,
      chosen: null,
      answers: [],
      done: false,
    };
  }
  if (mode === 'daily' && !r.done) {
    const data = new Map(
      getStats()
        .list.filter((e) => e.type === 'answer')
        .map((e) => [e.id, e]),
    );
    const previous = r.answers.length;
    for (const id of r.ids.slice(previous)) {
      const event = data.get(`quiz-${r.id}-${id}`);
      if (!event || !Number.isInteger(event.choice)) break;
      r.answers.push(event.choice);
    }
    if (r.answers.length > previous) {
      r.index = Math.min(r.answers.length, r.ids.length - 1);
      r.done = r.answers.length === r.ids.length;
      r.chosen = null;
    }
  }
  remember(r);
  return r;
}
const modeCard = (mode, heading, copy, glyph, tone) =>
  `<a class="panel mode-card" href="#/quiz/${mode}"><div class="quick-icon ${tone}">${icon(glyph, 24)}</div><h2>${heading}</h2><p>${copy}</p></a>`;
export function quizRoom() {
  const { mistakes } = getStats(),
    listen = questions.filter((q) => q.audio).length;
  return `${pageHead('Quiz room', `${questions.length} questions on jazz piano, including ${listen} listening exercises. Every answer comes with an explanation.`)}<div class="quiz-banner"><div><span class="eyebrow">Daily practice</span><h2>Daily five</h2><p>Five questions across five different paths. A new set each day.</p></div>${link('quiz/daily', 'Open daily five', 'button light', 'play')}</div><div class="section-head"><h2>Practice your way</h2><label class="inline-select">Set length <select id="quiz-length">${[5, 10, 20].map((n) => `<option value="${n}" ${n === length ? 'selected' : ''}>${n} questions</option>`).join('')}</select></label></div><div class="mode-grid">${modeCard('mixed', 'Mixed practice', 'Work through a balanced mix of topics.', 'quiz', 'rose')}${modeCard('listening', 'Ear training', 'Listen to a phrase or chord before answering.', 'headphones', 'gold')}${modeCard('review', 'Missed questions', mistakes.size ? plural(mistakes.size, 'question') + ' ready to review.' : 'Your next missed question will appear here.', 'repeat', 'green')}</div><div class="section-head"><h2>Practice by path</h2></div><div class="topic-grid">${tracks.map((t) => `<a class="panel topic-card" href="#/quiz/${t.id}"><img src="./assets/path-${t.id}.webp" alt="" width="75" height="60"><div><strong>${esc(t.title)}</strong><small>${plural(questions.filter((q) => q.track === t.id).length, 'question')}</small></div></a>`).join('')}</div>`;
}
export function quizPage(mode) {
  if (!modeLabel(mode)) return missingPage();
  const r = getRun(mode);
  if (!r)
    return `${pageHead(modeLabel(mode))}<div class="panel quiz-empty"><div class="quick-icon green">${icon('dotcheck', 25)}</div><h2>Your review list is clear</h2><p>When you miss a question it goes into this list. A correct answer clears it.</p>${link('quizzes', 'Choose a quiz', 'button primary')}</div>`;
  if (r.done) return results(r);
  const q = questionById.get(r.ids[r.index]),
    graded = Number.isInteger(r.answers[r.index]),
    selected = graded ? r.answers[r.index] : r.chosen;
  const correct = selected === q.answer;
  return `<div class="quiz-focus"><div class="section-head quiz-top"><a class="text-link" href="#/quizzes">Quiz room</a><span class="eyebrow">${esc(modeLabel(mode))}</span></div><div class="panel question-card"><div class="question-meta"><span class="eyebrow accent">Question ${r.index + 1} of ${r.ids.length}</span><span>${esc(getTrack(q.track).title)}</span></div><div class="quiz-line"><span style="width:${(100 * (r.index + 1)) / r.ids.length}%"></span></div><h1>${esc(q.prompt)}</h1>${q.audio ? `<button class="button secondary clip-button" data-action="quiz-audio">${icon(playing ? 'stop' : 'volume', 17)} ${playing ? 'Stop audio' : 'Play audio'}</button>` : ''}<div class="answer-list" role="group" aria-label="Answer choices">${q.choices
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
      return `<button class="answer ${state}" type="button" aria-pressed="${i === selected}" data-action="quiz-choice" data-value="${i}" ${graded ? 'disabled' : ''}><span class="letter">${String.fromCharCode(65 + i)}</span><span>${esc(c)}</span>${graded && i === q.answer ? icon('check', 18) : ''}</button>`;
    })
    .join(
      '',
    )}</div>${graded ? `<div class="feedback ${correct ? 'right' : 'wrong'}" role="status"><strong>${correct ? 'Correct.' : 'Correct answer: ' + esc(q.choices[q.answer])}</strong><p>${esc(q.explanation)}</p></div>` : ''}<div class="question-foot">${graded ? `<button class="button primary" data-action="quiz-next">${r.index === r.ids.length - 1 ? 'See results' : 'Next question'}</button>` : `<button class="button primary" data-action="quiz-check" ${selected === null ? 'disabled' : ''}>Check answer</button>`}</div></div></div>`;
}
function results(r) {
  const score = r.ids.filter((id, i) => questionById.get(id).answer === r.answers[i]).length;
  return `<div class="quiz-focus"><div class="panel results"><span class="quick-icon rose">${icon('vinyl', 28)}</span><span class="eyebrow accent">${esc(modeLabel(r.mode))} complete</span><h1>${score} <em>of</em> ${r.ids.length} correct</h1><p>Your answers are in your practice log.</p><div class="actions">${r.mode === 'daily' ? link('quiz/mixed', 'Practice another set', 'button primary') : `<button class="button primary" data-action="quiz-fresh">Start another set</button>`}${link('progress', 'View my progress', 'button secondary')}</div></div><section class="panel pane"><h2>Answer review</h2>${r.ids
    .map((id, i) => {
      const q = questionById.get(id),
        right = q.answer === r.answers[i];
      return `<details class="answer-review"><summary><span class="review-status ${right ? 'right' : 'wrong'}">${icon(right ? 'check' : 'x', 16)}</span>${esc(q.prompt)}</summary><div><p><strong>Your answer</strong> ${esc(q.choices[r.answers[i]])}</p>${right ? '' : `<p><strong>Correct answer</strong> ${esc(q.choices[q.answer])}</p>`}<p>${esc(q.explanation)}</p></div></details>`;
    })
    .join('')}</section></div>`;
}
export function resetQuizAudio() {
  playing = false;
}
export function quizAction(action, value, mode, redraw) {
  const r = getRun(mode);
  if (!r) return;
  const q = questionById.get(r.ids[r.index]);
  if (action === 'quiz-audio' && q.audio) {
    if (playing) {
      stopSequence();
      return;
    }
    playing = true;
    const update = () => {
      const b = document.querySelector('[data-action="quiz-audio"]');
      if (b)
        b.innerHTML = icon(playing ? 'stop' : 'volume', 17) + (playing ? ' Stop audio' : ' Play audio');
    };
    update();
    void playSequence(q.audio, {
      onEnd: () => {
        playing = false;
        update();
      },
    }).catch(() => {
      playing = false;
      update();
    });
    return;
  }
  if (action === 'quiz-choice' && !r.done && r.answers[r.index] === undefined) r.chosen = Number(value);
  if (
    action === 'quiz-check' &&
    !r.done &&
    Number.isInteger(r.chosen) &&
    r.answers[r.index] === undefined
  ) {
    r.answers[r.index] = r.chosen;
    addEvent(
      'answer',
      q.id,
      { correct: r.chosen === q.answer, choice: r.chosen },
      `quiz-${r.id}-${q.id}`,
    );
  }
  if (action === 'quiz-next' && !r.done && Number.isInteger(r.answers[r.index])) {
    stopSequence();
    playing = false;
    if (r.index === r.ids.length - 1) r.done = true;
    else {
      r.index++;
      r.chosen = null;
    }
  }
  if (action === 'quiz-fresh') {
    getRun(mode, true);
  } else remember(r);
  redraw();
  if (action === 'quiz-choice')
    document
      .querySelector(`[data-action="quiz-choice"][data-value="${value}"]`)
      ?.focus({ preventScroll: true });
  if (action === 'quiz-check')
    document.querySelector('[data-action="quiz-next"]')?.focus({ preventScroll: true });
  if (action === 'quiz-next') {
    const heading = document.querySelector('#main h1');
    if (heading) {
      heading.tabIndex = -1;
      heading.focus();
    }
  }
}
