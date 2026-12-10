import {
  charts,
  getChart,
  feelNames,
  rangeFor,
  customRange,
  formPosition,
  scoreLine,
  chorusBeats,
  usesPickup,
} from './band-arrangements.js';
import {
  canRecord,
  canUseMic,
  readyAudio,
  playBand,
  startCapture,
  microphone,
  releaseStream,
} from './band-audio.js';
import { chorusTimeline } from './band-tempo.js';
import { takeTempoLabel } from './take-tempo.js';
import { possibleChoruses, validChoruses, programRoute } from './set-programs.js';
import { setContext, setDock, autoAdvance, completeSetTune, tuneQuizLink } from './setlists.js';
import { saveTake, readTake, takeIds, removeTake, writeReflection } from './take-store.js';
import { updateEntryScore, highlightScore } from './score-view.js';
import { keyLabel } from './score-model.js';
import { keyboard } from './practice.js';
import { midiControls, refreshMidi, leaveMidi, toggleMidi } from './midi-input.js';
import { accountKey, addEvent, events } from './progress.js';
import { playSequence, stopSequence, stopMetro } from './audio.js';
import { pageHead, esc, link, icon, toast } from './ui.js';

let chart,
  rehearsal,
  pendingBacking,
  settings,
  lineStart,
  lastBar,
  active,
  mobilePane = 'score',
  showSetup = false,
  phrase = false,
  draftUrl,
  reviewId,
  libraryVersion = 0,
  fullList = false;
const panel = () => document.getElementById('band-session');
const selector = (id) => document.getElementById('band-' + id);
const timeLabel = (seconds) =>
  Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');
const guideModes = { off: 'Off', heads: 'First and last chorus', all: 'Every chorus' };
const tempoSteps = [0, 2, 4, 6, 10];
const option = (value, text, selected) =>
  `<option value="${esc(value)}" ${value === selected ? 'selected' : ''}>${esc(text)}</option>`;
const prefsKey = (id) => 'offbeat.band.' + encodeURIComponent(accountKey()) + '.' + id;
function readPrefs(id) {
  try {
    return JSON.parse(localStorage.getItem(prefsKey(id))) || {};
  } catch {
    return {};
  }
}
function remember() {
  try {
    const pref = rehearsal
      ? { ...readPrefs(chart.id), input: settings.input, base: settings.base }
      : settings;
    localStorage.setItem(prefsKey(chart.id), JSON.stringify(pref));
    localStorage.setItem(prefsKey('last'), JSON.stringify(chart.id));
  } catch {}
}
function loadPrefs(c) {
  const pref = readPrefs(c.id),
    guide = readPrefs('guide'),
    bpm = Number.isInteger(pref.bpm) && pref.bpm >= 45 && pref.bpm <= 220 ? pref.bpm : c.score.bpm,
    bars = customRange(c, pref.firstBar ?? 1, pref.lastBar ?? Math.min(4, c.bars.length));
  return {
    guide: Object.hasOwn(guideModes, guide) ? guide : c.id.startsWith('standard-') ? 'all' : 'off',
    bpm,
    tempoStep: tempoSteps.includes(pref.tempoStep) ? pref.tempoStep : 0,
    tempoCap: Number.isInteger(pref.tempoCap) ? Math.min(220, Math.max(bpm, pref.tempoCap)) : 220,
    repeats: validChoruses(pref.repeats) ? pref.repeats : 1,
    section: pref.section === 'custom' ? 'custom' : c.sections[pref.section] ? Number(pref.section) : -1,
    firstBar: bars.first + 1,
    lastBar: bars.last + 1,
    input: pref.input === 'mic' && canUseMic() ? 'mic' : 'keys',
    base: [36, 48, 60].includes(pref.base) ? pref.base : 48,
  };
}
function range() {
  return settings.section === 'custom'
    ? customRange(chart, settings.firstBar, settings.lastBar)
    : rangeFor(chart, settings.section);
}
function lineEnd() {
  return Math.min(range().last, lineStart + 3);
}
function nominalBeats() {
  return chorusBeats(chart, range()) * settings.repeats;
}
function tempoPlan() {
  return chorusTimeline(settings.bpm, chorusBeats(chart, range()), settings.repeats, settings.tempoStep, settings.tempoCap);
}
function trainerMarkup() {
  return `<details class="band-trainer" ${settings.tempoStep ? 'open' : ''}>
    <summary><strong>Tempo trainer</strong><span id="band-trainer-summary"></span></summary>
    <div class="band-trainer-controls"><label>Increase per chorus<select id="band-step">${tempoSteps.map((n) => option(n, n ? '+' + n + ' BPM' : 'Off', settings.tempoStep)).join('')}</select></label>
    <label>Tempo limit (BPM)<input id="band-cap" type="number" min="${settings.bpm}" max="220" step="1" inputmode="numeric" value="${settings.tempoCap}"></label>
    <div class="band-trainer-plan"><span id="band-tempos" aria-live="polite"></span> <button type="button" class="text-link" data-action="band-four-choruses" hidden>Use 4 choruses</button></div></div></details>`;
}
function headerInfo() {
  return (
    esc(keyLabel(chart.score.key)) +
    ' <b>·</b> ' +
    esc(feelNames[chart.feel]) +
    ' <b>·</b> ' +
    chart.score.meter
  );
}
function instrument() {
  if (settings.input === 'mic')
    return `<div class="band-mic"><span class="instrument-symbol">${icon('mic', 30)}</span><h3>Acoustic piano</h3><p>Use headphones to hear the band. Your microphone and the backing are mixed into the take. The microphone opens when you choose Record take.</p></div>`;
  return `<div id="band-piano"><div class="split-head"><h3>Studio piano</h3><label class="inline-select">Range <select id="band-octave">${[36, 48, 60].map((n) => option(n, 'C' + (n / 12 - 1) + '–C' + (n / 12 + 1), settings.base)).join('')}</select></label></div>
    <p>Play the keys below, use the marked computer keys, or connect a MIDI keyboard.</p>${keyboard(settings.base)}${midiControls()}</div>`;
}
export function bandPage(route = '') {
  const [id, query] = route.split('?');
  chart = id ? getChart(id) : getChart(readPrefs('last')) || charts[0];
  rehearsal = chart && setContext(chart, new URLSearchParams(query));
  if (!chart)
    return (
      pageHead('Chart not found', 'Choose a tune from the bandstand.') +
      link('bandstand', 'Open the bandstand', 'button primary')
    );
  settings = loadPrefs(chart);
  if (rehearsal)
    Object.assign(settings, {
      bpm: rehearsal.entry.bpm,
      repeats: rehearsal.entry.choruses,
      section: -1,
      tempoStep: 0,
    });
  remember();
  mobilePane = 'score';
  showSetup = false;
  lineStart = range().first;
  lastBar = null;
  phrase = false;
  reviewId = undefined;
  fullList = false;
  const form = chart.sections
    .map((s, i) => option(i, s.name + ' · ' + s.firstBar + '–' + s.lastBar, settings.section))
    .join('');
  const tools = `<div class="band-page-actions">${link('coach/'+chart.id+'?version=band','MIDI coach','text-link','tempo')}${chart.edition ? link('arranger/' + chart.id, 'Arranging Studio', 'text-link', 'piano') : ''}${link('sets', 'Set lists', 'button secondary', 'paths')}${link('lesson/' + chart.id, 'Open full lesson', 'text-link', 'book')}${tuneQuizLink(chart.id, rehearsal)}</div>`;
  const credit = chart.edition
    ? `<a class="band-credit" href="${esc(chart.edition.url)}" target="_blank" rel="noopener noreferrer">${esc(chart.edition.label)}</a>`
    : '';
  return `${pageHead('The bandstand', rehearsal ? '' : 'Rehearse a chart with bass and drums, or play a full set.', tools)}
  <div id="band-session" class="${rehearsal ? 'in-program' : ''}">${rehearsal ? '<div id="band-set-dock">' + setDock(rehearsal) + '</div>' : ''}<div class="band-setup" id="band-setup" data-expanded="false"><label>Chart<select id="band-chart">${charts.map((c) => option(c.id, c.title, chart.id)).join('')}</select></label>
  <label>Passage<select id="band-section">${option(-1, 'Full chorus', settings.section)}${form}${rehearsal ? '' : option('custom', 'Custom bars', settings.section)}</select></label>
  <label>Tempo (BPM)<input id="band-bpm" type="number" inputmode="numeric" min="45" max="220" step="1" value="${settings.bpm}"></label>
  <label>Choruses<select id="band-repeats">${possibleChoruses.map((n) => option(n, n, settings.repeats)).join('')}</select></label>
  <label>Record from<select id="band-input">${option('keys', 'Studio piano / MIDI', settings.input)}${canUseMic() ? option('mic', 'Microphone', settings.input) : ''}</select></label>${rehearsal ? link('bandstand/' + chart.id, 'Practice this tune separately', 'text-link practice-separately') : `<div class="band-custom-bars" id="band-custom" ${settings.section === 'custom' ? '' : 'hidden'}><label>From bar<input id="band-first" type="number" inputmode="numeric" min="1" max="${chart.bars.length}" value="${settings.firstBar}"></label><label>Through bar<input id="band-last" type="number" inputmode="numeric" min="1" max="${chart.bars.length}" value="${settings.lastBar}"></label><small>${chart.bars.length} bars in this chart</small></div>`}</div>
  <button class="compact-settings" data-action="band-settings" aria-controls="band-setup" aria-expanded="false"><span>Session settings</span><small id="band-settings-summary"></small>${icon('down', 14)}</button>
  ${rehearsal ? '' : trainerMarkup()}
  <section class="band-deck"><div class="deck-heading"><div><span class="eyebrow">${headerInfo()}</span><h2>${esc(chart.title)}</h2>${credit}</div><div class="deck-time"><span id="band-status" role="status">Ready</span><strong id="band-clock">0:00</strong></div></div>
  <div class="band-meter" aria-hidden="true"><i id="band-fill"></i></div>
  <div class="deck-controls"><div class="actions"><button class="button band-record" data-action="band-record">${icon('record', 16)} Record take</button><button class="button band-backing" data-action="band-backing">${icon('play', 15)} Play backing</button><button class="button band-stop" data-action="band-stop" hidden>${icon('stop', 16)} Stop</button></div>
  <span id="band-position" class="deck-position"></span></div><label class="band-guide">Piano guide for playback <select id="band-guide">${Object.entries(
    guideModes,
  )
    .map(([id, name]) => option(id, name, settings.guide))
    .join('')}</select></label><p id="band-message" class="band-message" role="status"></p></section>
  <div class="band-switch" role="group" aria-label="Bandstand view"><button data-action="band-view" data-pane="score" aria-pressed="true">${icon('book', 15)} Score</button><button data-action="band-view" data-pane="piano" aria-pressed="false">${icon('piano', 15)} Instrument</button></div><div class="band-workspace" data-pane="score"><section class="panel band-sheet" data-score-id="band-line"><div class="split-head"><h3>Music stand</h3><span class="band-bars" id="band-bars"></span></div>
   <div id="band-paper" class="score-paper" data-score-paper="band-line" role="group" aria-label="Written piano part"></div>
   <div class="band-sheet-foot"><button class="text-link" data-action="band-phrase">Hear phrase</button><div><button class="icon-button" data-action="band-prev" aria-label="Previous four bars">${icon('previous', 17)}</button><button class="icon-button" data-action="band-next" aria-label="Next four bars">${icon('next', 17)}</button></div></div></section>
  <section class="panel band-instrument" id="band-instrument">${instrument()}</section></div>
  <section class="band-library"><div class="section-head"><div><h2>Your takes</h2><p>Audio and listening notes are saved on this device. You can download each take.</p></div></div><div id="band-takes"></div><div id="band-review"></div></section></div>`;
}
function message(text) {
  const el = selector('message');
  if (el) el.textContent = text;
}
function syncTrainer(busy) {
  selector('custom').hidden = settings.section !== 'custom';
  for (const id of ['first', 'last', 'step']) selector(id).disabled = busy;
  const cap = selector('cap');
  cap.disabled = busy || !settings.tempoStep;
  cap.min = settings.bpm;
  cap.value = settings.tempoCap;
  const tempos = tempoPlan().tempos;
  selector('trainer-summary').textContent = settings.tempoStep ? '+' + settings.tempoStep + ' BPM per chorus' : 'Off';
  const prompt = !settings.tempoStep
    ? 'Start slowly and raise the tempo each time the passage repeats.'
    : tempos.length === 1
      ? 'Choose more than one chorus to hear the tempo increase.'
      : tempos[0] === tempos.at(-1)
        ? 'Every chorus is at ' + tempos[0] + ' BPM. Lower the starting tempo or raise the limit to build speed.'
        : 'Chorus tempos · ' + tempos.join(' → ') + ' BPM';
  if (selector('tempos').textContent !== prompt) selector('tempos').textContent = prompt;
  const more = panel().querySelector('[data-action="band-four-choruses"]');
  more.hidden = !settings.tempoStep || tempos.length !== 1;
  more.disabled = busy;
}
function sync() {
  if (!panel()) return;
  const busy = Boolean(active);
  const setup = panel().querySelector('[data-action="band-settings"]');
  setup.disabled = busy;
  setup.setAttribute('aria-expanded', String(showSetup));
  selector('setup').dataset.expanded = String(showSetup);
  selector('settings-summary').textContent =
    settings.bpm +
    ' BPM · ' +
    settings.repeats +
    ' chorus' +
    (settings.repeats === 1 ? '' : 'es') +
    ' · ' +
    (settings.input === 'mic' ? 'Mic' : 'Piano');
  panel().querySelector('.band-workspace').dataset.pane = mobilePane;
  for (const tab of panel().querySelectorAll('[data-action="band-view"]'))
    tab.setAttribute('aria-pressed', String(tab.dataset.pane === mobilePane));
  for (const id of ['chart', 'bpm', 'section', 'repeats', 'input'])
    selector(id).disabled = busy || (Boolean(rehearsal) && id !== 'input');
  const button = (name) => panel().querySelector('[data-action="band-' + name + '"]');
  if (!rehearsal) syncTrainer(busy);
  selector('guide').disabled = busy;
  button('record').hidden = busy;
  button('record').disabled = !canRecord();
  button('backing').hidden = busy;
  button('stop').hidden = !busy;
  button('stop').textContent = active?.phase === 'preparing' ? 'Cancel' : 'Stop';
  button('prev').disabled = busy || lineStart <= range().first;
  button('next').disabled = busy || lineEnd() >= range().last;
  button('phrase').disabled = busy;
  button('phrase').textContent = phrase ? 'Stop phrase' : 'Hear phrase';
  panel().querySelector('.band-library').inert = busy;
  panel().querySelector('.band-deck').dataset.mode = active?.phase || 'ready';
}
function drawLine() {
  if (!panel()) return;
  selector('bars').textContent = 'Bars ' + (lineStart + 1) + '–' + (lineEnd() + 1);
  updateEntryScore(selector('paper'), scoreLine(chart, lineStart, lineEnd()), {
    labels: true,
    external: true,
  });
  sync();
}
function showBar(bar) {
  if (!panel()) return;
  if (bar < lineStart || bar > lineEnd()) {
    lineStart = range().first + 4 * Math.floor((bar - range().first) / 4);
    drawLine();
  }
  selector('paper').dataset.playingBar = String(bar - lineStart);
}
function position(beat, elapsedSeconds) {
  if (!panel() || !active) return;
  const running = active.recording ? 'Recording' : 'Playing';
  const count = beat < 0;
  const label = count ? 'Count in · ' + (chart.meter + Math.floor(beat) + 1) : running;
  if (selector('status').textContent !== label) selector('status').textContent = label;
  active.phase = count ? 'counting' : active.recording ? 'recording' : 'playing';
  panel().querySelector('[data-action="band-stop"]').textContent = 'Stop';
  panel().querySelector('.band-deck').dataset.mode = active.phase;
  selector('clock').textContent = timeLabel(Math.max(0, elapsedSeconds));
  selector('fill').style.width = (100 * Math.max(0, beat)) / nominalBeats() + '%';
  const f = formPosition(chart, range(), Math.min(nominalBeats() - 0.01, Math.max(0, beat)));
  selector('position').textContent = count
    ? usesPickup(chart, range())
      ? 'Play the written pickup during the count-in'
      : 'Enter on the next downbeat'
    : 'Chorus ' + f.chorus + ' / ' + settings.repeats + ' · Bar ' + (f.bar + 1) + ' · ' + f.label + ' · ' + active.timeline.tempos[f.chorus - 1] + ' BPM';
  if (!count && f.bar !== lastBar) {
    lastBar = f.bar;
    showBar(f.bar);
  }
}
function idlePosition() {
  if (!panel()) return;
  selector('status').textContent = 'Ready';
  selector('clock').textContent = timeLabel(tempoPlan().totalSeconds);
  const bars = chorusBeats(chart, range()) / chart.meter;
  selector('position').textContent =
    chart.meter +
    '-beat count-in' +
    (usesPickup(chart, range()) ? ' with pickup' : '') +
    ' · ' +
    bars + (bars === 1 ? ' bar' : ' bars') + ' per chorus';
  selector('fill').style.width = '0%';
  delete selector('paper').dataset.playingBar;
  lastBar = null;
  sync();
}
function stopPhrase() {
  if (phrase) {
    phrase = false;
    stopSequence();
    sync();
  }
}
async function hearPhrase() {
  if (active) return;
  if (phrase) {
    stopPhrase();
    return;
  }
  selector('review')?.querySelector('audio')?.pause();
  stopMetro();
  phrase = true;
  sync();
  try {
    await playSequence(
      { ...scoreLine(chart, lineStart, lineEnd()), bpm: settings.bpm },
      {
        onEvent: (i) => highlightScore('band-line', i),
        onEnd: () => {
          phrase = false;
          highlightScore('band-line', null);
          sync();
        },
      },
    );
  } catch {
    phrase = false;
    sync();
    message('The piano could not start. Try the phrase again.');
  }
}
export function bandAttack() {
  if (active?.recording && active.input === 'keys' && active.transport) {
    const beat = active.transport.position();
    if (beat >= 0 || (usesPickup(chart, active.range) && beat >= -chart.meter)) active.notes++;
  }
}
async function begin(recording) {
  if (active || !panel() || (recording && !canRecord())) return;
  const job = {
    id: crypto.randomUUID(),
    recording,
    input: settings.input,
    chart: chart.id,
    rehearsal,
    range: range(),
    bpm: settings.bpm,
    timeline: tempoPlan(),
    repeats: settings.repeats,
    phase: 'preparing',
    owner: accountKey(),
    notes: 0,
  };
  if (matchMedia('(max-width:680px)').matches) {
    showSetup = false;
    mobilePane = recording && settings.input === 'keys' ? 'piano' : 'score';
    panel().querySelector('.band-deck').scrollIntoView({ block: 'start' });
  }
  active = job;
  lineStart = range().first;
  drawLine();
  message('');
  stopPhrase();
  stopSequence();
  stopMetro();
  selector('review').querySelector('audio')?.pause();
  selector('status').textContent =
    recording && job.input === 'mic' ? 'Opening microphone…' : 'Starting…';
  sync();
  try {
    const audio = await readyAudio();
    if (active !== job) return;
    if (recording && job.input === 'mic') {
      const stream = await microphone();
      if (active !== job) {
        releaseStream(stream);
        return;
      }
      job.stream = stream;
      stream.getAudioTracks()[0]?.addEventListener(
        'ended',
        () => {
          if (active === job) void finish();
        },
        { once: true },
      );
    }
    if (recording) job.capture = startCapture(audio, job.stream);
    job.transport = playBand(audio, chart, job.range, job.bpm, job.repeats, {
      onPosition: position,
      guide: recording ? 'off' : settings.guide,
      tempoStep: settings.tempoStep,
      tempoCap: settings.tempoCap,
      onFinish: () => void finish(true),
    });
  } catch (error) {
    releaseStream(job.stream);
    if (job.capture) void job.capture.stop().catch(() => {});
    if (active !== job) return;
    active = null;
    idlePosition();
    message(
      error?.name === 'NotAllowedError'
        ? 'Microphone permission was declined. Choose Studio piano / MIDI or allow microphone access in the browser.'
        : job.input === 'mic' && recording
          ? 'The microphone could not start. Check the input or choose Studio piano / MIDI.'
          : 'Audio could not start. Try again in this tab.',
    );
  }
}
async function finish(naturalEnd = false) {
  const job = active;
  if (!job) return;
  const originPanel = panel();
  active = null;
  const seconds = job.transport?.seconds() || 0;
  const beat = Math.max(0, job.transport?.position() || 0);
  const chorus = Math.min(job.repeats - 1, Math.floor(beat / (job.transport?.beats / job.repeats || 1)));
  const endBpm = job.timeline.tempos[chorus];
  job.transport?.stop();
  idlePosition();
  const meaningful = Boolean(job.capture) && seconds > 0.15 && (job.input === 'mic' || job.notes > 0);
  if (naturalEnd && job.rehearsal && job.owner === accountKey()) {
    const { program, index } = job.rehearsal;
    const sameRun = completeSetTune(job.rehearsal, seconds, meaningful);
    if (selector('set-dock')) selector('set-dock').innerHTML = setDock(job.rehearsal);
    if (!job.recording && autoAdvance() && sameRun) {
      if (index + 1 < program.entries.length) {
        const hash = '#/' + programRoute(program, index + 1);
        pendingBacking = { hash, owner: job.owner };
        location.hash = hash;
      } else location.hash = '/sets/' + program.id;
    } else if (!job.recording)
      message(
        !sameRun
          ? 'The running order changed. Open Set lists to choose the next tune.'
          : index + 1 < program.entries.length
            ? 'Tune complete. Cue the next tune when you are ready.'
            : 'Tune complete. Your running order shows the tunes you played.',
      );
  }
  if (!job.capture) {
    releaseStream(job.stream);
    if (naturalEnd && !job.rehearsal)
      message('Finished ' + job.repeats + (job.repeats === 1 ? ' chorus' : ' choruses') + ' · ' + takeTempoLabel({ bpm: job.bpm, endBpm }) + '.');
    return;
  }
  const captured = job.capture.stop();
  if (!meaningful) {
    captured.catch(() => {});
    message(
      job.notes === 0 && job.input === 'keys' && seconds > 0.15
        ? 'No piano notes were played after the count-in. Choose Record take to try again.'
        : 'Recording stopped during the count-in.',
    );
    return;
  }
  const id = 'take-' + job.id;
  addEvent(
    'take',
    job.chart,
    {
      seconds: Math.round(Math.max(0.2, seconds) * 10) / 10,
      bpm: job.bpm,
      ...(endBpm > job.bpm ? { endBpm } : {}),
      first: job.range.first + 1,
      last: job.range.last + 1,
      source: job.input,
      choruses: job.repeats,
    },
    id,
  );
  message('Saving your take…');
  try {
    const blob = await captured;
    const durable = await saveTake({ id, blob, reflection: '' });
    if (originPanel && panel() === originPanel && job.owner === accountKey()) {
      if (!active)
        message(
          durable
            ? 'Take saved on this device.'
            : 'Device storage is full or unavailable. Download this take before closing the tab.',
        );
      const library = await refreshLibrary();
      if (library && !active) await openTake(id, false);
    }
  } catch {
    if (!active && originPanel && panel() === originPanel && job.owner === accountKey())
      message('The session was logged, but the audio file could not be saved.');
  }
}
export function leaveBand() {
  if (pendingBacking?.hash !== location.hash) pendingBacking = undefined;
  stopPhrase();
  void finish();
  releaseReview();
  libraryVersion++;
}
function releaseReview() {
  const audio = selector('review')?.querySelector('audio');
  if (audio) {
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
  }
  if (draftUrl) URL.revokeObjectURL(draftUrl);
  draftUrl = undefined;
  reviewId = undefined;
}
function recordings() {
  return events()
    .filter((e) => e.type === 'take')
    .reverse();
}
async function refreshLibrary() {
  const list = selector('takes');
  if (!list) return false;
  const version = ++libraryVersion,
    owner = accountKey(),
    ids = await takeIds();
  if (version !== libraryVersion || list !== selector('takes') || owner !== accountKey()) return false;
  const rows = recordings().filter((e) => ids.has(e.id));
  const items = fullList ? rows : rows.slice(0, 5);
  list.innerHTML = rows.length
    ? `<div class="take-list">${items.map((e) => `<button class="take-row" data-action="band-open" data-id="${esc(e.id)}"><span class="take-icon">${icon('headphones', 17)}</span><span><strong>${esc(getChart(e.item)?.title || 'Piano take')}</strong><small>${esc(new Date(e.at).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }))} · ${esc(takeTempoLabel(e))} · ${e.source === 'mic' ? 'Microphone' : 'Studio piano'}</small></span><b>${timeLabel(e.seconds)}</b></button>`).join('')}</div>${rows.length > 5 ? '<button class="text-link" data-action="band-all">' + (fullList ? 'Show recent takes' : 'Show all ' + rows.length + ' takes') + '</button>' : ''}`
    : '<p class="take-empty">Record a chorus to hear it here.</p>';
  return true;
}
async function openTake(id, autoplay) {
  const e = recordings().find((e) => e.id === id);
  if (!e) return;
  const target = selector('review');
  if (!target) return;
  releaseReview();
  reviewId = id;
  target.innerHTML = '';
  try {
    const row = await readTake(id);
    if (reviewId !== id || target !== selector('review') || !row) return;
    const c = getChart(e.item),
      name = c?.title || 'Piano take',
      ext = row.blob.type.includes('mp4') ? 'm4a' : row.blob.type.includes('ogg') ? 'ogg' : 'webm';
    draftUrl = URL.createObjectURL(row.blob);
    const filename =
      e.item + '-' + new Date(e.at).toISOString().replaceAll(':', '-').slice(0, 19) + '.' + ext;
    target.innerHTML = `<article class="panel take-review" data-take-id="${esc(id)}"><div class="split-head"><div><span class="eyebrow accent">Listen back</span><h3>${esc(name)}</h3></div><button class="icon-button" aria-label="Close take" data-action="band-close">${icon('x', 16)}</button></div>
    <p>${esc(takeTempoLabel(e))} · Bars ${e.first}–${e.last} · Includes the count-in</p><audio controls preload="metadata" src="${esc(draftUrl)}" aria-label="Recorded performance of ${esc(name)}"></audio>
    <label>Listening note<textarea id="band-reflection" rows="2" maxlength="600" placeholder="Which bar would you play differently?">${esc(row.reflection || '')}</textarea></label>
    <div class="actions"><button class="button secondary" data-action="band-note">Save note</button><a class="text-link" href="${esc(draftUrl)}" download="${esc(filename)}">Download audio</a><button class="text-link remove-take" data-action="band-delete">Delete audio</button></div>
    <div class="delete-take" hidden><p>Delete this audio file and listening note from this device?</p><button class="button secondary" data-action="band-keep">Keep take</button> <button class="button primary" data-action="band-confirm-delete">Delete recording</button></div></article>`;
    if (autoplay) {
      await target
        .querySelector('audio')
        .play()
        .catch(() => {});
      target.querySelector('audio').focus({ preventScroll: true });
    }
  } catch {
    if (target === selector('review')) message('This recording could not be opened.');
  }
}
export function attachBand() {
  if (!panel()) return;
  drawLine();
  idlePosition();
  refreshMidi();
  void refreshLibrary();
  if (!canRecord())
    message('This browser supports playing the backing. Recording needs a browser with MediaRecorder.');
  const next = pendingBacking;
  pendingBacking = undefined;
  if (rehearsal && next?.hash === location.hash && next.owner === accountKey()) void begin(false);
}
export function changeBand(el) {
  if (!panel() || !el.id.startsWith('band-')) return false;
  if (active && el.id !== 'band-octave') return true;
  if (el.id === 'band-guide') {
    if (Object.hasOwn(guideModes, el.value)) {
      settings.guide = el.value;
      try {
        localStorage.setItem(prefsKey('guide'), JSON.stringify(el.value));
      } catch {}
    }
    return true;
  }
  if (el.id === 'band-chart') {
    if (getChart(el.value)) location.hash = '/bandstand/' + el.value;
    return true;
  }
  if (!['band-bpm', 'band-section', 'band-first', 'band-last', 'band-step', 'band-cap', 'band-repeats', 'band-input', 'band-octave'].includes(el.id))
    return false;
  if (rehearsal && !['band-input', 'band-octave'].includes(el.id)) return true;
  stopPhrase();
  if (el.id === 'band-bpm') {
    settings.bpm = Math.min(220, Math.max(45, Math.round(Number(el.value) || chart.score.bpm)));
    el.value = settings.bpm;
    settings.tempoCap = Math.max(settings.bpm, settings.tempoCap);
  }
  if (el.id === 'band-section')
    settings.section = el.value === 'custom' ? 'custom' : chart.sections[+el.value] ? +el.value : -1;
  if (el.id === 'band-first' || el.id === 'band-last') {
    const from = el.id === 'band-first';
    const n = Math.min(chart.bars.length, Math.max(1, Math.round(Number(el.value) || (from ? settings.firstBar : settings.lastBar))));
    settings.firstBar = from ? n : Math.min(settings.firstBar, n);
    settings.lastBar = from ? Math.max(settings.lastBar, n) : n;
    selector('first').value = settings.firstBar;
    selector('last').value = settings.lastBar;
  }
  if (el.id === 'band-step') settings.tempoStep = tempoSteps.includes(+el.value) ? +el.value : 0;
  if (el.id === 'band-cap') {
    settings.tempoCap = Math.min(220, Math.max(settings.bpm, Math.round(Number(el.value) || settings.tempoCap)));
    el.value = settings.tempoCap;
  }
  if (el.id === 'band-repeats') settings.repeats = validChoruses(+el.value) ? +el.value : 1;
  if (el.id === 'band-input' || el.id === 'band-octave') {
    if (el.id === 'band-input') {
      settings.input = el.value === 'mic' && canUseMic() ? 'mic' : 'keys';
      leaveMidi();
    } else settings.base = +el.value;
    selector('instrument').innerHTML = instrument();
    refreshMidi();
  }
  remember();
  if (!active) {
    lineStart = range().first;
    drawLine();
    idlePosition();
    message('');
  }
  return true;
}
export async function bandAction(action, el) {
  if (!panel()) return;
  if (action === 'band-settings') {
    if (!active) {
      showSetup = !showSetup;
      sync();
    }
    return;
  }
  if (action === 'band-four-choruses' && !rehearsal && !active) {
    const repeats = selector('repeats');
    repeats.value = '4';
    changeBand(repeats);
    selector('step').focus();
    return;
  }
  if (action === 'band-view') {
    mobilePane = el.dataset.pane === 'piano' ? 'piano' : 'score';
    sync();
    return;
  }
  if (action === 'band-backing' || action === 'band-record') {
    await begin(action === 'band-record');
    return;
  }
  if (action === 'band-stop') {
    await finish();
    return;
  }
  if (action === 'band-phrase') {
    await hearPhrase();
    return;
  }
  if (action === 'band-prev' || action === 'band-next') {
    if (!active) {
      stopPhrase();
      lineStart = Math.max(
        range().first,
        Math.min(range().last, lineStart + (action === 'band-next' ? 4 : -4)),
      );
      drawLine();
    }
    return;
  }
  if (action === 'band-open') {
    stopPhrase();
    await openTake(el.dataset.id, true);
    return;
  }
  if (action === 'band-all') {
    fullList = !fullList;
    await refreshLibrary();
    return;
  }
  const review = selector('review');
  if (action === 'band-close') {
    releaseReview();
    review.innerHTML = '';
    return;
  }
  if (!reviewId) return;
  if (action === 'band-note') {
    const note = selector('reflection').value.trim();
    try {
      await writeReflection(reviewId, note);
      toast('Listening note saved.');
    } catch {
      toast('This note could not be saved.');
    }
    return;
  }
  if (action === 'band-delete' || action === 'band-keep') {
    const box = review.querySelector('.delete-take');
    box.hidden = action === 'band-keep';
    (box.hidden ? review.querySelector('.remove-take') : box.querySelector('button')).focus();
    return;
  }
  if (action === 'band-confirm-delete') {
    try {
      await removeTake(reviewId);
      releaseReview();
      review.innerHTML = '';
      await refreshLibrary();
      message('Recording deleted from this device.');
    } catch {
      message('This recording could not be deleted.');
    }
  }
}
