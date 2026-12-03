import { beginScoreLayout, attachScores, leaveScores, scoreClick, scoreRate } from './score-view.js';
import { tracks } from './content/curriculum.js';
import {
  arrangerPage,
  attachArranger,
  leaveArranger,
  arrangerChange,
  arrangerAction,
} from './arranger.js';
import { arrangingPage, arrangementAction, changeMoment } from './arranging.js';
import { icon, esc, brand, openDialog, toast } from './ui.js';
import {
  account,
  accountKey,
  syncState,
  loadProvider,
  connect,
  disconnect,
  restore,
  addEvent,
  savedLessons,
} from './progress.js';
import {
  overview,
  pathsPage,
  pathPage,
  lessonPage,
  progressPage,
  libraryPage,
  updateLibrary,
  getTrack,
  getLesson,
  missingPage,
} from './learning.js';
import { quizPage, quizAction, prepareQuickSet, startBuiltSet } from './quiz-room.js';
import { quizRoom, setQuizLength } from './quiz-lobby.js';
import {
  enterBuilder,
  builderMode,
  builderAction,
  builderInput,
  builderChange,
} from './quiz-builder.js';
import {
  practicePage,
  practiceAction,
  changePractice,
  changeTempo,
  savePractice,
  bindKeyboard,
  stopPractice,
} from './practice.js';
import { metro, stopSequence, stopMetro } from './audio.js';
import {
  pianoPage,
  pianoAction,
  attachPiano,
  capturePiano,
  changePiano,
  refreshPianoHistory,
} from './piano-room.js';
import { coachPage, attachCoach, leaveCoach, coachAction, coachChange, coachNote } from './coach.js';
import { leaveMidi, toggleMidi } from './midi-input.js';
import { bandPage, attachBand, leaveBand, bandAction, changeBand, bandAttack } from './bandstand.js';
import { setListPage, setListAction, setAutoAdvance, migrateGuestSets } from './setlists.js';
import { showFinder, updateFinder, finderKey } from './lesson-finder.js';
import { catalogPage, updateCatalog, moreCatalog } from './catalog.js';

const main = document.getElementById('main'),
  sidebar = document.getElementById('sidebar'),
  header = document.getElementById('topbar'),
  modal = document.getElementById('modal');
const nav = [
  ['overview', 'overview', 'Overview'],
  ['paths', 'paths', 'Learning paths'],
  ['arranging', 'note', 'Arranging standards'],
  ['arranger', 'piano', 'Arranging Studio'],
  ['coach', 'tempo', 'MIDI coach'],
  ['quizzes', 'quiz', 'Quiz room'],
  ['practice', 'piano', 'Practice room'],
  ['bandstand', 'bandstand', 'The bandstand'],
  ['progress', 'progress', 'My progress'],
];
const names = {
  overview: 'Overview',
  paths: 'Learning paths',
  arranging: 'Arranging standards',
  arranger: 'Arranging Studio',
  coach: 'MIDI coach',
  path: 'Learning paths',
  lesson: 'Learning paths',
  quizzes: 'Quiz room',
  quiz: 'Quiz room',
  practice: 'Practice room',
  progress: 'My progress',
  library: 'Reference library',
  play: 'Play your answer',
  catalog: 'Lesson catalog',
  bandstand: 'The bandstand',
  sets: 'Set lists',
};
let route = { page: 'overview' },
  mobileOpen = false;
function readRoute() {
  const [page, id] = location.hash.replace(/^#\/?/, '').split('/');
  return { page: page || 'overview', id: id || '' };
}
function activeNav() {
  if (route.page === 'lesson' && getLesson(route.id)?.versions) return 'arranging';
  if (
    route.page === 'catalog' &&
    (route.id === 'saved' || new URLSearchParams(readRoute().id.split('?')[1]).get('saved') === '1')
  )
    return 'catalog/saved';
  return (
    {
      path: 'paths',
      lesson: 'paths',
      catalog: 'paths',
      quiz: 'quizzes',
      play: 'quizzes',
      sets: 'bandstand',
    }[route.page] || route.page
  );
}
function navigationItem([to, glyph, label]) {
  return `<a class="nav-item" href="#/${to}" ${activeNav() === to ? 'aria-current="page"' : ''}>${icon(glyph, 19)}<span>${label}</span></a>`;
}
function drawSidebar() {
  sidebar.innerHTML = `<div class="side-brand">${brand()}<button class="icon-button mobile-close" aria-label="Close navigation" data-action="menu">${icon('x')}</button></div><nav><div class="nav-heading">Workspace</div>${nav.map(navigationItem).join('')}<div class="nav-heading second">Your library</div>${navigationItem(['catalog/saved', 'bookmark', 'Saved lessons'])}${navigationItem(['library', 'library', 'Reference library'])}</nav><div class="side-bottom"><div class="side-metro"><div class="side-metro-head">${icon('tempo', 18)}<button data-action="tempo-dialog">Metronome</button></div><div class="side-metro-body"><button class="meter-value" data-action="tempo-dialog" aria-label="Adjust metronome tempo"><strong data-bpm>${metro.bpm}</strong> <small>BPM</small></button><button class="round-play" data-action="toggle-metro" data-metro-small aria-label="${metro.active ? 'Stop' : 'Start'} metronome">${icon(metro.active ? 'stop' : 'play', 15)}</button></div><div class="beat-dots">${[0, 1, 2, 3].map((n) => `<i data-beat="${n}"></i>`).join('')}</div></div></div>`;
}
function drawMobileNav() {
  const links = [
    ['overview', 'overview', 'Home'],
    ['paths', 'book', 'Learn'],
    ['bandstand', 'bandstand', 'Bandstand'],
    ['quizzes', 'quiz', 'Quizzes'],
    ['progress', 'progress', 'Progress'],
  ];
  document.getElementById('mobile-tabs').innerHTML = links
    .map(
      ([id, glyph, name]) =>
        `<a href="#/${id}" ${activeNav() === id ? 'aria-current="page"' : ''}>${icon(glyph, 18)}<span>${name}</span></a>`,
    )
    .join('');
}
function drawHeader() {
  const segment = activeNav(),
    child =
      route.page === 'path'
        ? getTrack(route.id)?.title
        : route.page === 'lesson'
          ? 'Lesson'
          : route.page === 'quiz'
            ? 'Session'
            : '';
  const label = segment === 'arranging' ? names.arranging : names[route.page] || 'Studio';
  header.innerHTML = `<div class="desktop-crumb"><a href="#/overview">Studio</a>${icon('next', 12)}${child ? `<a href="#/${segment}">${label}</a>${icon('next', 12)}<strong>${esc(child)}</strong>` : `<strong>${label}</strong>`}</div><div class="mobile-nav"><button class="icon-button" data-action="menu" aria-label="Open navigation" aria-controls="sidebar" aria-expanded="${mobileOpen}">${icon('menu')}</button>${brand()}</div><div class="top-actions"><button class="finder-button" data-action="finder" aria-label="Find a lesson">${icon('search', 17)}<span>Find a lesson</span><kbd>${/Mac|iPhone|iPad/.test(navigator.platform) ? '⌘' : 'Ctrl'} K</kbd></button>${account ? `<button class="button secondary account-button" data-action="account">${icon('user', 16)} ${esc(account.name)}</button>` : `<button class="button plain" data-action="signin">Sign in</button><button class="button primary" data-action="signup" aria-label="Create account"><span class="account-long">Create account</span><span class="account-short" aria-hidden="true">Join</span></button>`}</div>`;
}
function drawContent() {
  const { page, id } = route;
  const views = {
    overview,
    arranging: arrangingPage,
    arranger: () => arrangerPage(id),
    coach: () => coachPage(id),
    paths: pathsPage,
    path: () => pathPage(id),
    lesson: () => lessonPage(id),
    quizzes: quizRoom,
    quiz: () => quizPage(id),
    practice: practicePage,
    bandstand: () => bandPage(id),
    sets: () => setListPage(id),
    play: () => pianoPage(id),
    catalog: () => catalogPage(readRoute().id),
    progress: progressPage,
    library: libraryPage,
  };
  beginScoreLayout();
  main.innerHTML = (Object.hasOwn(views, page) ? views[page] : missingPage)();
  attachScores();
  if (page === 'arranger') attachArranger();
  if (page === 'coach') attachCoach();
  if (page === 'library') updateLibrary();
  if (page === 'lesson') {
    const list = main.querySelector('.syllabus ol');
    const active = list?.querySelector('[aria-current="page"]');
    if (active && list.scrollHeight > list.clientHeight)
      list.scrollTop =
        active.getBoundingClientRect().top - list.getBoundingClientRect().top - list.clientHeight / 2;
  }
  if (page === 'catalog') updateCatalog();
  if (page === 'play') attachPiano();
  if (page === 'bandstand') attachBand();
  const title =
    page === 'lesson' ? getLesson(id)?.title : page === 'path' ? getTrack(id)?.title : names[page];
  document.title = `${title || 'Studio'} · Offbeat Jazz Piano${title === 'Overview' ? ' Studio' : ''}`;
}
function menu(open) {
  mobileOpen = open;
  sidebar.classList.toggle('open', open);
  document.querySelector('.workbench').inert = open;
  const shade = document.querySelector('.mobile-shade');
  shade.hidden = !open;
  document.body.classList.toggle('menu-open', open);
  const btn = header.querySelector('[aria-controls=sidebar]');
  btn?.setAttribute('aria-expanded', String(open));
  if (open) sidebar.querySelector('.mobile-close')?.focus();
}
function navigate(focus = true) {
  if (mobileOpen) menu(false);
  if (route.page === 'arranger') leaveArranger();
  if (route.page === 'coach') leaveCoach();
  if (route.page === 'bandstand') leaveBand();
  stopPractice();
  leaveScores();
  const next = readRoute();
  if (['play', 'bandstand', 'coach'].includes(route.page) && next.page !== route.page) leaveMidi();
  route = next;
  if (route.page === 'quizzes') enterBuilder(route.id);
  if (route.page === 'lesson' && getLesson(route.id))
    try {
      localStorage.setItem('offbeat.recent.' + accountKey(), route.id);
    } catch {}
  drawSidebar();
  drawHeader();
  drawMobileNav();
  drawContent();
  window.scrollTo({ top: 0, behavior: 'instant' });
  if (focus) main.focus({ preventScroll: true });
}
function renderAccount(kind) {
  const signup = kind === 'signup';
  const modalHtml = `<div class="dialog-body auth-box"><img src="./assets/mark.svg" alt="" width="42" height="42"><span class="eyebrow accent">Offbeat account</span><h2>${signup ? 'Create your account' : 'Welcome back'}</h2><p>${signup ? 'Create a Puter account to keep your lessons, quiz history, and practice log together across devices.' : 'Sign in with your Puter account to open your practice log on this device.'}</p><div class="auth-detail">${icon('cloud', 18)}<span>Guest activity on this device will be added to your account when you connect.</span></div><button class="button primary" data-action="auth-go" disabled>Connecting to Puter…</button><p id="auth-status" class="fine" role="status"></p><button class="text-link" data-action="close-dialog">Continue as a guest</button></div>`;
  openDialog(modalHtml, signup ? 'Create your account' : 'Sign in');
  loadProvider()
    .then(() => {
      const b = modal.querySelector('[data-action="auth-go"]');
      if (!b) return;
      b.disabled = false;
      b.textContent = 'Continue with Puter';
      const p = modal.querySelector('#auth-status');
      if (p)
        p.textContent = signup
          ? 'Choose a sign-up method in the secure window.'
          : 'Choose Log In in the Puter window to use an existing account.';
    })
    .catch((error) => {
      const p = modal.querySelector('#auth-status');
      if (p) p.textContent = error.message;
      const b = modal.querySelector('[data-action="auth-go"]');
      if (b) {
        b.disabled = false;
        b.dataset.action = kind;
        b.textContent = 'Try again';
      }
    });
}
function showAccount() {
  openDialog(
    `<div class="dialog-body"><span class="quick-icon rose">${icon('user', 23)}</span><span class="eyebrow accent">Studio account</span><h2>${esc(account?.name)}</h2><p data-sync-state>${esc(syncState)}</p><div class="actions"><button class="button primary" data-action="sync">Sync now</button><button class="button secondary" data-action="signout">Sign out</button></div></div>`,
    'Studio account',
  );
}
function refreshTempo() {
  document.querySelectorAll('[data-bpm]').forEach((e) => (e.textContent = metro.bpm));
  document.querySelectorAll('[data-tempo-number]').forEach((e) => (e.value = metro.bpm));
  document.querySelectorAll('[data-metro-small]').forEach((e) => {
    e.innerHTML = icon(metro.active ? 'stop' : 'play', 15);
    e.setAttribute('aria-label', (metro.active ? 'Stop' : 'Start') + ' metronome');
  });
  document.querySelectorAll('[data-metro-full]').forEach((e) => {
    e.innerHTML = icon('tempo', 16) + (metro.active ? ' Stop metronome' : ' Start metronome');
  });
  if (!metro.active) document.querySelectorAll('[data-beat]').forEach((e) => e.classList.remove('on'));
}
document.addEventListener('click', async (e) => {
  if (e.target.closest('#finder-results a')) modal.close();
  if (scoreClick(e.target)) return;
  if (e.target.closest('.skip')) {
    e.preventDefault();
    main.focus();
    return;
  }
  if (e.target.closest('.mobile-shade')) {
    menu(false);
    return;
  }
  if (e.target.closest('a[href^="#/"]') && mobileOpen) menu(false);
  const quickSet = e.target.closest('a[data-open-quiz]');
  if (quickSet && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey)
    prepareQuickSet(quickSet.dataset.openQuiz);
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const a = el.dataset.action;
  if (a.startsWith('coach-')) {
    coachAction(a.slice(6), el);
    return;
  }
  if (a.startsWith('ar-')) {
    arrangerAction(a.slice(3), el);
    return;
  }
  if (a.startsWith('arrange-')) {
    arrangementAction(el, route.id, drawContent);
    return;
  }
  if (a.startsWith('builder-')) {
    builderAction(el);
    return;
  }
  if (a === 'finder') {
    showFinder();
    return;
  }
  if (a.startsWith('set-')) {
    if (a === 'set-restart') {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
    }
    setListAction(a, el, drawContent);
    return;
  }
  if (a.startsWith('band-')) {
    await bandAction(a, el);
    return;
  }
  if (a === 'keys-midi' && ['bandstand', 'coach'].includes(route.page)) {
    await toggleMidi();
    return;
  }
  if (a === 'save-lesson') {
    const l = getLesson(el.dataset.lesson);
    if (!l) return;
    const saved = !savedLessons().has(l.id);
    addEvent('bookmark', l.id, { saved });
    el.setAttribute('aria-pressed', String(saved));
    el.innerHTML = icon('bookmark', 16) + ' ' + (saved ? 'Lesson saved' : 'Save lesson');
    toast(saved ? 'Lesson saved to your practice list.' : 'Lesson removed from your practice list.');
    return;
  }
  if (a === 'lesson-jump') {
    const target = document.getElementById(el.dataset.section);
    if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'start' });
    }
    return;
  }
  if (a === 'catalog-more') {
    moreCatalog();
    return;
  }
  if (a.startsWith('keys-')) {
    pianoAction(a, drawContent);
    return;
  }
  if (a === 'menu') {
    menu(!mobileOpen);
    return;
  }
  if (a === 'close-dialog') {
    modal.close();
    return;
  }
  if (a === 'signup' || a === 'signin') {
    renderAccount(a);
    return;
  }
  if (a === 'account') {
    showAccount();
    return;
  }
  if (a === 'auth-go') {
    const status = modal.querySelector('#auth-status');
    el.disabled = true;
    if (status) status.textContent = 'Complete the account step in the Puter window.';
    try {
      await connect();
      modal.close();
      toast('Your studio account is connected.');
    } catch (err) {
      const code = err?.error || err?.code;
      if (status)
        status.textContent =
          code === 'popup_blocked'
            ? 'Allow pop-ups for this site, then try again.'
            : code === 'auth_window_closed'
              ? 'The sign-in window closed. You can try again.'
              : 'Sign-in did not finish. Reopen the account window to try again.';
    } finally {
      el.disabled = false;
    }
    return;
  }
  if (a === 'signout') {
    disconnect();
    modal.close();
    toast('Signed out. You are practicing as a guest.');
    return;
  }
  if (a === 'sync') {
    el.disabled = true;
    await restore();
    el.disabled = false;
    if (account) showAccount();
    else modal.close();
    return;
  }
  if (a.startsWith('quiz-')) {
    quizAction(a, el.dataset.value, route.id, drawContent);
    return;
  }
  if (a === 'complete-lesson') {
    if (!getLesson(el.dataset.lesson)) return;
    addEvent('lesson', el.dataset.lesson, {}, 'lesson-' + el.dataset.lesson);
    stopSequence();
    drawContent();
    toast('Lesson added to your practice log.');
    main.querySelector('.mastery a')?.focus({ preventScroll: true });
    return;
  }
  practiceAction(a);
});
document.addEventListener('change', (e) => {
  const el = e.target;
  if (el.dataset.coach) {
    coachChange(el);
    return;
  }
  if (el.dataset.ar) {
    arrangerChange(el);
    return;
  }
  if (el.dataset.arrangeMoment) {
    changeMoment(el);
    return;
  }
  if (el.id === 'set-auto') {
    setAutoAdvance(el.checked);
    return;
  }
  if (el.dataset.setField) {
    setListAction('set-field', el, drawContent);
    return;
  }
  if (scoreRate(el)) return;
  if (changeBand(el)) return;
  if (el.id === 'piano-skill' || el.id === 'piano-key') {
    changePiano(el);
    return;
  }
  if (['catalog-track', 'catalog-collection', 'catalog-saved'].includes(el.id)) {
    updateCatalog(true);
    return;
  }
  if (el.matches('[data-tempo-number]')) {
    changeTempo(el.value);
    return;
  }
  if (el.id === 'quiz-length') {
    setQuizLength(el);
    return;
  }
  if (el.dataset.builderLesson || el.id === 'builder-history') {
    builderChange(el);
    return;
  }
  if (el.id === 'library-kind') {
    updateLibrary();
    return;
  }
  changePractice(el.id, el.value, drawContent);
});
document.addEventListener('input', (e) => {
  if (e.target.id === 'builder-count' || e.target.id === 'builder-lesson-search') builderInput(e.target);
  if (e.target.id === 'library-search') updateLibrary();
  if (e.target.id === 'catalog-search') updateCatalog(true);
  if (e.target.id === 'finder-term') updateFinder();
});
document.addEventListener('submit', (e) => {
  if (e.target.id === 'tune-quiz-form') {
    e.preventDefault();
    const mode = 'tune-' + document.getElementById('quiz-tune').value;
    prepareQuickSet(mode);
    location.hash = '/quiz/' + mode;
    return;
  }
  if (e.target.id === 'set-add') {
    e.preventDefault();
    setListAction('set-add', e.target, drawContent);
    return;
  }
  if (e.target.id === 'quiz-builder') {
    e.preventDefault();
    startBuiltSet(builderMode());
    return;
  }
  if (e.target.id === 'practice-form') {
    e.preventDefault();
    savePractice(e.target);
  }
});
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    const r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      modal.close();
  }
});
document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && !e.altKey && e.key.toLowerCase() === 'k') {
    if (!modal.open || document.getElementById('finder-term')) {
      e.preventDefault();
      if (!modal.open) showFinder();
      else document.getElementById('finder-term').focus();
    }
    return;
  }
  finderKey(e);
  if (e.key === 'Escape' && mobileOpen) {
    menu(false);
    header.querySelector('[aria-controls=sidebar]')?.focus();
  }
});
window.addEventListener('offbeat-tempo', refreshTempo);
window.addEventListener('offbeat-beat', (e) => {
  document
    .querySelectorAll('[data-beat]')
    .forEach((el) => el.classList.toggle('on', +el.dataset.beat === e.detail));
});
window.addEventListener('offbeat-progress', (e) => {
  if (e.detail === 'identity') {
    if (
      route.page === 'bandstand' &&
      document.querySelector('.band-deck[data-mode]:not([data-mode="ready"])')
    ) {
      drawHeader();
      return;
    }
    leaveMidi();
    stopPractice();
    leaveScores();
    drawHeader();
    drawContent();
  } else if (
    ['remote', 'activity'].includes(e.detail) &&
    ['overview', 'progress', 'path', 'paths', 'quizzes', 'arranging'].includes(route.page)
  )
    drawContent();
  else if (e.detail === 'remote' && route.page === 'play') refreshPianoHistory();
  else if (e.detail === 'remote' && route.page === 'quiz' && ['daily', 'check-in'].includes(route.id))
    drawContent();
  if (e.detail === 'remote' && route.page === 'catalog') updateCatalog();
  if (e.detail === 'remote' && route.page === 'lesson') {
    const b = main.querySelector('[data-action="save-lesson"]');
    if (b) {
      const isSaved = savedLessons().has(route.id);
      b.setAttribute('aria-pressed', String(isSaved));
      b.innerHTML = icon('bookmark', 16) + ' ' + (isSaved ? 'Lesson saved' : 'Save lesson');
    }
  }
  const status = modal.querySelector('[data-sync-state]');
  if (status) status.textContent = syncState;
});
window.addEventListener('hashchange', () => navigate());
window.addEventListener('offbeat-before-identity', (e) => {
  leaveBand();
  if (e.detail?.guestTarget) migrateGuestSets(e.detail.guestTarget);
});
window.addEventListener('pagehide', () => {
  leaveCoach();
  leaveBand();
  leaveMidi();
  stopPractice();
  stopMetro();
});
window.matchMedia('(min-width: 861px)').addEventListener('change', (e) => {
  if (e.matches && mobileOpen) menu(false);
});
bindKeyboard((midi, timestamp) => {
  if (route.page === 'coach') coachNote(midi, timestamp);
  capturePiano(midi);
  bandAttack();
});
navigate(false);
void restore();
