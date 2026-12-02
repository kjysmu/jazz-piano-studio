import { scoreCard } from './score-view.js';
import { pianoSkills } from './content/piano-exercises.js';
import { pianoActivity, pianoProgress, pianoRoute } from './piano-room.js';
import { assignedListening } from './assigned-listening.js';
import { tracks, lessons, sources } from './content/curriculum.js';
import { questions } from './content/quizzes.js';
import {
  questionById,
  latestAnswers,
  checkInId,
  checkInIds,
  recordedChoices,
  setMode,
} from './quiz-planner.js';
import { getStats, thisWeek, account, syncState } from './progress.js';
import { icon, esc, link, meter, pageHead, plural, dateKey } from './ui.js';

export const trackLessons = (id) => lessons.filter((l) => l.track === id);
export const getTrack = (id) => tracks.find((t) => t.id === id);
export const getLesson = (id) => lessons.find((l) => l.id === id);
const pathNum = (track) => String(tracks.indexOf(track) + 1).padStart(2, '0');
const byId = new Map(sources.map((s) => [s.id, s]));
export const dailyCount = 5;

function dateStamp() {
  const date = new Date();
  return `<span class="date-stamp">${icon('calendar', 16)}${esc(date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }))}</span>`;
}
function weekStrip(stats) {
  const week = thisWeek(),
    today = dateKey();
  const count = week.filter((d) => stats.days.has(d.key)).length;
  return `<div class="week-head"><strong>This week</strong><span>${count} of 7 days</span></div><div class="week">${week
    .map((d) => {
      const active = stats.days.has(d.key);
      return `<span class="day-wrap ${d.key === today ? 'today' : ''}" title="${esc(d.full)} · ${active ? 'Studied' : 'No activity'}"><span class="day-dot ${active ? 'active' : ''}">${active ? icon('check', 14) : esc(d.label)}</span><span class="sr">${esc(d.full)}${d.key === today ? ', today' : ''} · ${active ? 'Studied' : 'No activity'}</span></span>`;
    })
    .join('')}</div>`;
}
function snapshot(stats) {
  const row = (glyph, color, label, value) =>
    `<div class="snapshot-row"><span class="stat-icon ${color}">${icon(glyph, 17)}</span><span>${label}</span><strong>${value}</strong></div>`;
  return `<section class="panel snapshot"><div class="snapshot-top"><span class="eyebrow accent">Practice log</span>${icon('progress', 19)}</div><h2><a href="#/progress">Your progress</a></h2><div class="snapshot-stats">${row('book', 'rose', 'Lessons completed', `${stats.done.size}<small> / ${lessons.length}</small>`)}${row('target', 'gold', 'Quiz accuracy', stats.accuracy === null ? '—' : stats.accuracy + '%')}${row('flame', 'green', 'Day streak', plural(stats.streak, 'day'))}</div><div class="snapshot-week">${weekStrip(stats)}</div></section>`;
}
export function pathCard(track, done) {
  const all = trackLessons(track.id),
    completed = all.filter((l) => done.has(l.id)).length;
  return `<a class="path-card" href="#/path/${track.id}"><div class="cover cover-${track.id}"><img src="./assets/path-${track.id}.webp" alt="" width="720" height="352" loading="lazy"></div><div class="card-copy"><div class="path-meta"><span class="eyebrow">Path ${pathNum(track)}</span><span class="bullet"></span><span>${esc(track.level)}</span></div><h3>${esc(track.title)}</h3><p>${esc(track.description)}</p><div class="card-foot"><span>${icon('book', 15)}${plural(all.length, 'lesson')}</span>${completed ? `<span>${completed}/${all.length} complete</span>` : ''}</div></div></a>`;
}
function quickLink(route, name, body, glyph, tone) {
  return `<a class="quick-link" href="#/${route}"><span class="quick-icon ${tone}">${icon(glyph, 23)}</span><span><strong>${name}</strong><small>${body}</small></span></a>`;
}
export function overview() {
  const stats = getStats();
  const checked = recordedChoices(checkInId, checkInIds, stats.list).size;
  const next = lessons.find((l) => !stats.done.has(l.id)) || lessons[0];
  const featured = getTrack(next.track),
    all = trackLessons(featured.id);
  const heroTitle =
    featured.id === 'foundations' ? 'Jazz Piano<br><em>Foundations</em>' : esc(featured.title);
  const heroDescription =
    featured.id === 'foundations'
      ? 'Hear seventh chords, read a lead sheet, and find your way around the keys.'
      : esc(featured.description);
  return `${pageHead('Studio overview', '', dateStamp())}<div class="feature-row"><section class="hero" aria-label="Featured learning path"><div class="hero-copy"><span class="eyebrow hero-tag">${icon('vinyl', 15)}${stats.done.size ? 'Continue learning' : 'Featured learning path'}</span><h2>${heroTitle}</h2><p>${heroDescription}</p><div class="hero-actions">${link('lesson/' + next.id, stats.done.size ? 'Continue lesson' : 'Start learning', 'button light', 'play')}<span>${icon('book', 15)}${plural(all.length, 'lesson')}</span></div></div></section>${snapshot(stats)}</div>
    <section class="dash-section"><div class="section-head"><h2>Learning paths</h2>${link('paths', `View all ${tracks.length} paths`, 'text-link')}</div><div class="path-grid">${tracks
      .slice(0, 3)
      .map((t) => pathCard(t, stats.done))
      .join('')}</div></section>
    <section class="dash-section"><div class="section-head"><h2>Quick practice</h2></div><div class="quick-grid studio-shortcuts">${quickLink('quiz/check-in', checked === checkInIds.length ? 'Your check-in results' : 'Practice check-in', checked === checkInIds.length ? 'Revisit your recommended next step' : 'Find your next lesson in 12 questions', 'target', 'green')}${quickLink('quiz/daily', 'Daily five', 'Five questions from across the studio', 'quiz', 'rose')}${quickLink('quiz/listening', 'Ear training', 'Identify what you hear on the piano', 'headphones', 'gold')}${quickLink('catalog', 'Lesson catalog', 'Find a score by topic or style', 'book', 'rose')}${quickLink('play', 'Play your answer', 'Read the cue and answer on the piano', 'piano', 'gold')}${quickLink('practice', 'Practice room', 'Play progressions in all twelve keys', 'piano', 'green')}</div></section>`;
}
const milestones = [
  [
    'Read both staves',
    'Read an unfamiliar four-bar passage at a steady pulse. Keep the bass going when the melody rests.',
    ['grand-staff-landmarks', 'accidentals-across-bars', 'sight-read-by-landmarks'],
  ],
  [
    'Connect a cadence',
    'Play a major and minor ii–V–I in three keys. Sing the inner voice while the bass changes underneath it.',
    ['major-cadence', 'minor-cadence', 'rootless-voicings'],
  ],
  [
    'Accompany in time',
    'Record one chorus of swing and one of a contrasting groove. Listen for the pulse through your rests.',
    ['comping-space', 'stride-bass-chord-leaps', 'son-clave-piano', 'seven-eighths-groups'],
  ],
  [
    'Develop a solo',
    'Build a chorus from one motif, then hear and land a target tone as the next chord arrives.',
    ['motif-development', 'bebop-pickup-and-cadence', 'guide-tone-counterpoint', 'side-slip-and-return'],
  ],
  [
    'Arrange and perform',
    'Play a head, an improvised chorus, and a final head in one take. Give the listener a clear ending.',
    [
      'read-and-arrange',
      'reharmonize-the-same-melody',
      'solo-to-trio-handoff',
      'lantern-street-recital',
    ],
  ],
  [
    'Rehearse with another musician',
    'Choose a comfortable key for a singer, agree on the count-in, and leave their first entrance clear. Trade places as bandleader and use one visible cue for the ensemble’s return.',
    ['make-room-for-a-vocal', 'ensemble-kicks-and-cutoffs', 'leave-the-stop-time-break'],
  ],
  [
    'Prepare a three-tune set',
    'Program a minor blues, a contrasting ballad, and a 32-bar closer. Set a tempo for each tune. Record the introductions, transitions, one improvised chorus per tune, and endings in a single take. Listen back and mark the first bar where the form or pulse slips.',
    ['minor-blues-low-water', 'walking-ballad-breaths', 'abac-the-typesetter'],
  ],
];
function performanceSyllabus(done) {
  return `<section class="performance-syllabus"><div class="section-head"><h2>Performance milestones</h2></div>
    <div class="panel">${milestones
      .map(([title, task, ids]) => {
        const items = ids.map(getLesson).filter(Boolean);
        return `<details class="milestone"><summary><strong>${esc(title)}</strong><small>${items.filter((l) => done.has(l.id)).length} / ${items.length} lessons</small></summary>
        <p>${esc(task)}</p><ul>${items.map((l) => '<li>' + link('lesson/' + l.id, l.title, 'text-link') + '</li>').join('')}</ul></details>`;
      })
      .join('')}</div></section>`;
}
export function pathsPage() {
  const { done } = getStats();
  return `${pageHead('Learning paths', `${lessons.length} lessons with playable scores across six paths. Follow a path or choose a skill.`, `<div class="actions path-tools">${link('catalog', 'Find a lesson', 'button secondary', 'search')}${link('lesson/grand-staff-landmarks', 'Start reading music', 'text-link', 'book')}</div>`)}<div class="path-grid full-grid">${tracks.map((t) => pathCard(t, done)).join('')}</div>
    <a class="notation-entry" href="#/catalog/workshops"><span class="notation-emblem">${icon('piano', 23)}</span><span><strong>At the piano workshops</strong><small>${lessons.filter((l) => l.workshop).length} original scores with bar-by-bar practice and performance checks.</small></span><span class="notation-start">Browse workshops</span></a>${performanceSyllabus(done)}`;
}
export function pathPage(id) {
  const track = getTrack(id);
  if (!track) return missingPage();
  const all = trackLessons(id),
    { done } = getStats();
  const completed = all.filter((l) => done.has(l.id)).length,
    next = all.find((l) => !done.has(l.id)) || all[0];
  return `<div class="path-intro panel"><div class="path-intro-copy"><span class="eyebrow accent">Learning path ${pathNum(track)} · ${esc(track.level)}</span><h1>${esc(track.title)}</h1><p>${esc(track.description)}</p><div class="meta-line">${icon('book', 16)} ${plural(all.length, 'lesson')} <span>·</span> ${icon('time', 16)} ${all.reduce((n, l) => n + l.minutes, 0)} min</div><div class="actions">${link('lesson/' + next.id, completed ? (completed === all.length ? 'Revisit the path' : 'Continue learning') : 'Start this path', 'button primary', 'play')}<a class="button secondary" data-open-quiz="${track.id}" href="#/quiz/${track.id}">${icon('quiz', 16)} Take a path quiz</a></div></div><img src="./assets/path-${id}.webp" alt="" width="720" height="352"></div>
  ${['Core studies', 'Further studies', 'Workshops']
    .map((collection) => {
      const group = all.filter(
        (l) =>
          (l.workshop ? 'Workshops' : l.extended ? 'Further studies' : 'Core studies') === collection,
      );
      if (!group.length) return '';
      return `<div class="section-head lesson-group"><h2>${collection}</h2><span class="muted">${group.filter((l) => done.has(l.id)).length} of ${group.length} complete</span></div>
      <div class="panel lesson-list">${group.map((l) => `<a href="#/lesson/${l.id}" class="lesson-row"><span class="lesson-number ${done.has(l.id) ? 'complete' : ''}">${done.has(l.id) ? icon('check') : String(all.indexOf(l) + 1).padStart(2, '0')}</span><div><h3>${esc(l.title)}</h3><p>${esc(l.summary)}</p></div><span class="lesson-time">${icon('time', 15)} ${l.minutes} min</span></a>`).join('')}</div>`;
    })
    .join('')}`;
}
function readingLink(s) {
  return s.url
    ? `<a class="source-link" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)} ${icon('external', 13)}</a>`
    : `<strong>${esc(s.title)}</strong>`;
}
export function lessonPage(id) {
  const l = getLesson(id);
  if (!l) return missingPage();
  const track = getTrack(l.track),
    all = trackLessons(l.track),
    index = all.indexOf(l),
    next = all[index + 1],
    { done } = getStats();
  const scoreQuiz = setMode({ track: l.track, lesson: l.id, format: 'notation' }, 5);
  const refs = (l.sources || []).map((id) => byId.get(id)).filter(Boolean);
  const pianoSkill = pianoSkills.find((skill) => skill.lesson === l.id);
  return `<div class="lesson-layout"><article class="lesson-article"><a class="eyebrow accent kicker-link" href="#/path/${track.id}">${esc(track.title)} · Lesson ${index + 1} of ${all.length}</a><h1>${esc(l.title)}</h1><p class="lede">${esc(l.summary)}</p><div class="meta-line">${icon('time', 16)} ${l.minutes} min <span>·</span> ${icon('piano', 16)} At the piano</div><div class="lesson-reading">
    ${scoreCard('lesson-' + l.id, l.example, { kind: 'lesson', title: l.example.title, description: l.example.description })}
    <div class="lesson-score-links"><a class="text-link" data-open-quiz="${esc(scoreQuiz)}" href="#/quiz/${esc(scoreQuiz)}">Practice reading this score</a>${pianoSkill ? link(pianoRoute(pianoSkill), 'Play a related keyboard exercise', 'text-link') : ''}${l.id === 'grand-staff-landmarks' ? '' : link('lesson/grand-staff-landmarks', 'How to read the grand staff', 'text-link')}</div>
    <div class="prose">${l.explanation.map((s) => `<p>${esc(s)}</p>`).join('')}</div></div>
    <section><h2>At the keys</h2><ol class="drill">${l.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></section>
    <section class="mastery"><span class="eyebrow accent">Mastery check</span><p>${esc(l.check)}</p><div class="actions"><button type="button" class="button ${done.has(id) ? 'secondary' : 'primary'}" data-action="complete-lesson" data-lesson="${l.id}" ${done.has(id) ? 'disabled' : ''}>${icon('check', 17)} ${done.has(id) ? 'Lesson completed' : 'Mark lesson complete'}</button><a class="button secondary" href="#/quiz/lesson-${l.id}" data-open-quiz="lesson-${l.id}">${icon('quiz', 16)} Practice this lesson</a>${done.has(id) ? link(next ? 'lesson/' + next.id : 'quiz/' + track.id, next ? 'Next lesson' : 'Take the path quiz', 'button secondary') : ''}</div></section>
    <section class="readings"><h2>Further reading</h2>${refs.map((s) => `<div>${readingLink(s)}<small>${esc(s.author)} · ${esc(l.readings?.[s.id] || l.reading?.[s.id] || s.detail)}</small></div>`).join('')}</section></article>
    <aside class="panel syllabus"><span class="eyebrow accent">In this path</span><h2>${esc(track.title)}</h2>${meter(all.filter((v) => done.has(v.id)).length, all.length)}<ol>${all.map((v, i) => `<li><a href="#/lesson/${v.id}" ${v.id === id ? 'aria-current="page"' : ''}><span>${done.has(v.id) ? icon('check', 14) : i + 1}</span>${esc(v.title)}</a></li>`).join('')}</ol>${link('quiz/' + track.id, 'Practice with a quiz', 'text-link')}</aside></div>`;
}
export function libraryPage() {
  return `${pageHead('Reference library', 'Find the books and public resources behind the lessons. Each lesson points to specific chapters or sections.')}${assignedListening()}<div class="filter-bar"><label class="search-field">${icon('search', 17)}<input id="library-search" type="search" aria-label="Search the reference library" placeholder="Search titles, authors, or topics"></label><select id="library-kind" aria-label="Filter source type"><option value="all">All sources</option><option value="book">Books</option><option value="web">Online resources</option></select></div><div id="source-list"></div><details class="credit panel"><summary>Score engraving, piano recordings, and artwork</summary><p>Offbeat engraves its original scores with <a href="https://www.abcjs.net/" target="_blank" rel="noreferrer">abcjs</a>. The screen and the sampled piano use the same musical events.</p><p>Offbeat plays a selection of Alexander Holm’s <a href="https://github.com/Tonejs/audio/tree/master/salamander" target="_blank" rel="noreferrer">Salamander Grand Piano</a> recordings under <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noreferrer">CC BY 3.0</a>. Samples are pitch-shifted during playback. The studio photograph and six path prints are original AI-generated artwork.</p></details>`;
}
export function updateLibrary() {
  const list = document.getElementById('source-list');
  if (!list) return;
  const term = document.getElementById('library-search').value.trim().toLowerCase(),
    kind = document.getElementById('library-kind').value;
  document.querySelector('.listening-projects').hidden = Boolean(term || kind !== 'all');
  const found = sources.filter(
    (s) =>
      (kind === 'all' || kind === s.type) &&
      [s.title, s.author, s.detail].join(' ').toLowerCase().includes(term),
  );
  list.innerHTML = found.length
    ? ['book', 'web']
        .map((type) => {
          const items = found.filter((s) => s.type === type);
          if (!items.length) return '';
          return `<section class="library-section"><div class="section-head"><h2>${type === 'book' ? 'Books' : 'Online resources'}</h2><span class="muted">${plural(items.length, 'source')}</span></div><div class="library-grid">${items.map((s, i) => `<article class="panel source-card"><div class="source-glyph color-${i % 3}">${icon(type === 'book' ? 'book' : 'library', 21)}</div><div><h3>${readingLink(s)}</h3><small>${esc(s.author)}</small><p>${esc(s.detail)}</p>${s.filename ? `<small class="book-file">Your PDF · ${esc(s.filename)}</small>` : ''}${sourceLessons(s.id)}</div></article>`).join('')}</div></section>`;
        })
        .join('')
    : '<p class="panel empty-state">No sources match your search.</p>';
}
function sourceLessons(id) {
  const items = lessons.filter((l) => l.sources.includes(id));
  if (!items.length) return '';
  return `<details class="source-lessons"><summary>Study with ${plural(items.length, 'lesson')}</summary><ul>${items.map((l) => '<li>' + link('lesson/' + l.id, l.title, 'text-link') + '</li>').join('')}</ul></details>`;
}
function bankCoverage(stats) {
  const history = latestAnswers(stats.list);
  const checked = recordedChoices(checkInId, checkInIds, stats.list).size;
  const rows = tracks.map((track) => {
    const pool = questions.filter((q) => q.track === track.id);
    const tried = pool.reduce((n, q) => n + Number(history.has(q.id)), 0);
    return `<a class="track-meter" href="#/quiz/${track.id}" data-open-quiz="${track.id}"><span>${esc(track.title)}<small>${tried} / ${pool.length}</small></span>${meter(tried, pool.length, track.title + ' questions tried')}</a>`;
  });
  return `<section class="panel pane bank-coverage">
    <div class="split-head"><div><h2>Quiz bank coverage</h2><p>${history.size.toLocaleString('en-US')} of ${questions.length.toLocaleString('en-US')} distinct questions tried.</p></div>
    ${link('quiz/check-in', checked === checkInIds.length ? 'View check-in results' : checked ? 'Resume check-in' : 'Find my next lesson', 'text-link')}</div>
    <div class="coverage-grid">${rows.join('')}</div>
  </section>`;
}
export function progressPage() {
  const s = getStats(),
    stat = (n, label, glyph, tone) =>
      `<div class="panel metric"><span class="stat-icon ${tone}">${icon(glyph, 19)}</span><strong>${n}</strong><span>${label}</span></div>`;
  const latest = s.list.slice(-10).reverse();
  return `${pageHead('My progress', account ? syncState : 'Your guest progress is saved in this browser. Sign in to carry it to another device.')}<div class="metrics">${stat(s.done.size + '/' + lessons.length, 'Lessons completed', 'book', 'rose')}${stat(s.accuracy === null ? '—' : s.accuracy + '%', 'Quiz accuracy', 'target', 'gold')}${stat(s.minutes, 'Practice minutes', 'piano', 'green')}${stat(s.streak, 'Day streak', 'flame', 'rose')}</div><div class="progress-grid"><section class="panel pane"><h2>Learning paths</h2>${tracks
    .map((t) => {
      const ls = trackLessons(t.id),
        n = ls.filter((l) => s.done.has(l.id)).length;
      return `<a class="track-meter" href="#/path/${t.id}"><span>${esc(t.title)}<small>${n} / ${ls.length}</small></span>${meter(n, ls.length)}</a>`;
    })
    .join(
      '',
    )}</section><div class="stack"><section class="panel pane"><h2>Practice calendar</h2>${weekStrip(s)}</section><section class="panel pane"><span class="eyebrow accent">Quiz review</span><h2>Missed questions</h2><p>${s.mistakes.size ? plural(s.mistakes.size, 'question') + ' ready to revisit.' : 'Questions you miss will appear here.'}</p>${link(s.mistakes.size ? 'quiz/review' : 'quizzes', s.mistakes.size ? 'Review mistakes' : 'Open quiz room', 'button secondary', 'quiz')}</section></div></div>${pianoProgress(s.list)}${bankCoverage(s)}<section class="panel pane activity"><h2>Recent activity</h2>${
    latest.length
      ? latest
          .map((e) => {
            const label =
              e.type === 'lesson'
                ? getLesson(e.item)?.title
                : e.type === 'answer'
                  ? questionById.get(e.item)?.prompt
                  : e.type === 'keyboard'
                    ? pianoActivity(e.item)
                    : e.item;
            const action =
              e.type === 'lesson'
                ? 'Lesson completed'
                : e.type === 'answer'
                  ? e.correct
                    ? 'Quiz · correct'
                    : 'Quiz · review'
                  : e.type === 'keyboard'
                    ? e.correct
                      ? 'Piano exercise · passed'
                      : 'Piano exercise · review'
                    : plural(e.minutes, 'minute') + ' of practice';
            return `<div class="activity-row"><span class="stat-icon ${e.type === 'practice' ? 'green' : 'rose'}">${icon(e.type === 'lesson' ? 'book' : e.type === 'answer' ? 'quiz' : 'piano', 17)}</span><div><strong>${esc(action)}</strong><small>${esc(label || e.item)}</small></div><time>${esc(new Date(e.at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }))}</time></div>`;
          })
          .join('')
      : '<p>Complete a lesson, answer a quiz question, or log time in the practice room to start your history.</p>'
  }</section>`;
}
export function missingPage() {
  return `${pageHead('Page not found', 'This study page could not be found.')}${link('overview', 'Return to the studio', 'button primary')}`;
}
