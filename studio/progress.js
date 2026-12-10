import { dateKey, parseDay } from './ui.js';

const prefix = 'offbeat-studio:v1:';
const hintKey = prefix + 'account';
const remotePrefix = 'offbeat-studio:event:';
function readJSON(value) {
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}
function read(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function store(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}
function remove(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    /* Storage may be unavailable in private browsing. */
  }
}

const hint = readJSON(read(hintKey));
export let account = hint && typeof hint.id === 'string' ? hint : null;
export let syncState = account ? 'Saved on this device' : 'Guest session';
export const accountKey = () => account?.id || 'guest';
let records = new Map();
let identityVerified = false;
let authRevision = 0;
let sdkPromise;
let inFlight;
let lastPull = 0;
let storageOK = true;
const eventPrefix = (scope) => prefix + 'events:' + encodeURIComponent(scope) + ':';

function validTempoAndLength(event) {
  return (
    Number.isFinite(event.seconds) &&
    event.seconds > 0 &&
    event.seconds <= 3600 &&
    Number.isInteger(event.bpm) &&
    event.bpm >= 45 &&
    event.bpm <= 220 &&
    Number.isInteger(event.choruses) &&
    event.choruses >= 1 &&
    event.choruses <= 8
  );
}
function valid(event) {
  if (
    !event ||
    typeof event.id !== 'string' ||
    event.id.length > 250 ||
    typeof event.item !== 'string' ||
    event.item.length > 250 ||
    !Number.isFinite(event.at) ||
    !/^\d{4}-\d\d-\d\d$/.test(event.day)
  )
    return false;
  if (event.type === 'answer' || event.type === 'keyboard') return typeof event.correct === 'boolean';
  if (event.type === 'bookmark') return typeof event.saved === 'boolean';
  if (event.type === 'set-tune')
    return (
      typeof event.run === 'string' &&
      event.run.length <= 100 &&
      typeof event.program === 'string' &&
      event.program.length <= 100 &&
      Number.isSafeInteger(event.slot) &&
      event.slot >= 0 &&
      Number.isSafeInteger(event.total) &&
      event.slot < event.total &&
      typeof event.recorded === 'boolean' &&
      validTempoAndLength(event)
    );
  if (event.type === 'take')
    return (
      validTempoAndLength(event) &&
      (event.endBpm === undefined ||
        (Number.isInteger(event.endBpm) && event.endBpm >= event.bpm && event.endBpm <= 220)) &&
      Number.isSafeInteger(event.first) &&
      event.first >= 1 &&
      Number.isSafeInteger(event.last) &&
      event.last >= event.first &&
      (event.source === 'keys' || event.source === 'mic')
    );
  if (event.type === 'practice')
    return Number.isInteger(event.minutes) && event.minutes >= 1 && event.minutes <= 240;
  return event.type === 'lesson';
}
function loadRecords(scope) {
  const found = new Map();
  const keyPrefix = eventPrefix(scope);
  try {
    for (let n = 0; n < localStorage.length; n++) {
      const key = localStorage.key(n);
      if (!key?.startsWith(keyPrefix)) continue;
      const row = readJSON(read(key));
      if (valid(row?.event)) found.set(row.event.id, row);
    }
  } catch {
    storageOK = false;
  }
  return found;
}
records = loadRecords(accountKey());
function notify(kind) {
  window.dispatchEvent(new CustomEvent('offbeat-progress', { detail: kind }));
}
function persist(scope, event, sent) {
  const row = { event, sent };
  records.set(event.id, row);
  if (!store(eventPrefix(scope) + event.id, JSON.stringify(row))) {
    storageOK = false;
    syncState = 'Device storage unavailable';
  }
}
export const events = () =>
  [...records.values()].map((row) => row.event).sort((a, b) => a.at - b.at || a.id.localeCompare(b.id));
export function savedLessons(list = events()) {
  const saved = new Set();
  for (const e of list)
    if (e.type === 'bookmark') {
      if (e.saved) saved.add(e.item);
      else saved.delete(e.item);
    }
  return saved;
}
export function addEvent(type, item, extra = {}, id = crypto.randomUUID()) {
  if (records.has(id)) return records.get(id).event;
  const event = { id, type, item, ...extra, at: Date.now(), day: dateKey() };
  if (!valid(event)) throw new Error('Invalid study activity.');
  persist(accountKey(), event, false);
  if (account && identityVerified) void synchronize(false);
  notify('activity');
  return event;
}
export function getStats() {
  const list = events();
  const done = new Set(),
    days = new Set(),
    latest = new Map();
  let answers = 0,
    correct = 0,
    takeSeconds = 0,
    minutes = 0;
  for (const event of list) {
    if (event.type !== 'bookmark') days.add(event.day);
    if (event.type === 'take' || (event.type === 'set-tune' && !event.recorded))
      takeSeconds += event.seconds;
    if (event.type === 'lesson') done.add(event.item);
    if (event.type === 'answer') {
      answers++;
      correct += Number(event.correct);
      latest.set(event.item, event.correct);
    }
    if (event.type === 'practice') minutes += event.minutes;
  }
  const d = parseDay(dateKey());
  if (!days.has(dateKey(d))) d.setDate(d.getDate() - 1);
  let streak = 0;
  while (days.has(dateKey(d))) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return {
    list,
    done,
    days,
    answers,
    correct,
    minutes: minutes + Math.floor(takeSeconds / 60),
    streak,
    accuracy: answers ? Math.round((correct / answers) * 100) : null,
    mistakes: new Set([...latest].filter(([, right]) => !right).map(([id]) => id)),
  };
}
export function thisWeek() {
  const monday = parseDay(dateKey());
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(d.getDate() + i);
    return {
      key: dateKey(d),
      label: d.toLocaleDateString('en-US', { weekday: 'narrow' }),
      full: d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }),
    };
  });
}

export function loadProvider() {
  if (window.puter?.auth) return Promise.resolve(window.puter);
  if (!sdkPromise) {
    sdkPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://js.puter.com/v2/';
      script.async = true;
      const timer = setTimeout(() => fail(), 15000);
      function fail() {
        clearTimeout(timer);
        script.remove();
        sdkPromise = undefined;
        reject(
          new Error('The account service could not be reached. Check your connection and try again.'),
        );
      }
      script.onerror = fail;
      script.onload = () => {
        clearTimeout(timer);
        if (window.puter?.auth) resolve(window.puter);
        else fail();
      };
      document.head.append(script);
    });
  }
  return sdkPromise;
}
async function useIdentity(user, mergeGuest) {
  const id = user?.uuid || user?.id || user?.username;
  if (typeof id !== 'string' || !id)
    throw new Error('The account service returned an incomplete profile.');
  if (accountKey() !== id)
    window.dispatchEvent(
      new CustomEvent('offbeat-before-identity', {
        detail: { guestTarget: !account && mergeGuest ? id : null },
      }),
    );
  const oldGuest = !account && mergeGuest ? [...records.values()] : [];
  account = { id, name: user.username || 'Studio member' };
  identityVerified = true;
  store(hintKey, JSON.stringify(account));
  records = loadRecords(id);
  for (const { event } of oldGuest) {
    if (!records.has(event.id)) persist(id, event, false);
    if (read(eventPrefix(id) + event.id)) remove(eventPrefix('guest') + event.id);
  }
  lastPull = 0;
  notify('identity');
  await synchronize(true);
}
export async function connect() {
  // The SDK must already be loaded so the popup opens inside the click gesture.
  if (!window.puter?.auth) throw new Error('The account service is still loading.');
  const revision = ++authRevision;
  await window.puter.auth.signIn({ attempt_temp_user_creation: false, request_auth: true });
  const user = await window.puter.auth.getUser();
  if (revision === authRevision) await useIdentity(user, true);
}
export function disconnect() {
  window.dispatchEvent(new Event('offbeat-before-identity'));
  authRevision++;
  if (window.puter?.auth?.isSignedIn()) window.puter.auth.signOut();
  remove(hintKey);
  account = null;
  identityVerified = false;
  lastPull = 0;
  records = loadRecords('guest');
  syncState = 'Guest session';
  notify('identity');
}
export async function restore() {
  if (!account) return;
  const revision = authRevision;
  try {
    const sdk = await loadProvider();
    if (revision !== authRevision) return;
    if (!sdk.auth.isSignedIn()) {
      disconnect();
      return;
    }
    const user = await sdk.auth.getUser();
    if (revision === authRevision) await useIdentity(user, false);
  } catch {
    if (revision !== authRevision) return;
    syncState = 'Saved on this device';
    notify('sync');
  }
}
export async function synchronize(pull = true) {
  if (!account || !identityVerified) return;
  const owner = account.id;
  if (inFlight?.owner === owner) return inFlight.work;
  const current = () => account?.id === owner && identityVerified;
  const work = (async () => {
    syncState = 'Syncing…';
    notify('sync');
    try {
      const kv = window.puter.kv;
      if (pull) {
        const remote = await kv.list(remotePrefix + '*', true);
        if (!current()) return;
        for (const { key, value } of remote) {
          const event = typeof value === 'string' ? readJSON(value) : value;
          if (valid(event) && key === remotePrefix + event.id) persist(owner, event, true);
        }
        lastPull = Date.now();
      }
      while (current()) {
        const pending = [...records.values()].filter((row) => !row.sent).slice(0, 8);
        if (!pending.length) break;
        await Promise.all(
          pending.map(async ({ event }) => {
            await kv.set(remotePrefix + event.id, JSON.stringify(event));
            if (current()) persist(owner, event, true);
          }),
        );
      }
      if (current()) syncState = 'Synced with your account';
    } catch {
      if (current())
        syncState = storageOK ? 'Saved here · sync pending' : 'Sync pending · keep this tab open';
    } finally {
      if (inFlight?.owner === owner) inFlight = undefined;
      if (current()) notify(pull ? 'remote' : 'sync');
    }
  })();
  inFlight = { owner, work };
  return work;
}
export function refreshAccount() {
  if (!account) return;
  if (!identityVerified) void restore();
  else if (Date.now() - lastPull > 60000 || syncState.includes('pending')) void synchronize(true);
}
window.addEventListener('online', refreshAccount);
window.addEventListener('focus', refreshAccount);
window.addEventListener('storage', ({ key, newValue }) => {
  if (key === hintKey) {
    location.reload();
    return;
  }
  if (!key?.startsWith(eventPrefix(accountKey()))) return;
  const row = readJSON(newValue);
  if (valid(row?.event)) {
    const changed = !records.has(row.event.id);
    records.set(row.event.id, row);
    if (changed) notify('remote');
  } else {
    records.delete(key.slice(eventPrefix(accountKey()).length));
    notify('remote');
  }
});
