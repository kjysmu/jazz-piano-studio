import { accountKey } from './progress.js';
import { questionById } from './quiz-planner.js';
import { dateKey } from './ui.js';

const runs = new Map();
export const isChoice = (value) => Number.isInteger(value) && value >= 0 && value < 4;

function key(mode) {
  return `offbeat-quiz:${accountKey()}:${mode}${mode === 'daily' ? ':' + dateKey() : ''}`;
}
export function remember(run) {
  const name = key(run.mode);
  runs.set(name, run);
  try {
    sessionStorage.setItem(name, JSON.stringify(run));
  } catch {}
}
export function forget(mode) {
  const name = key(mode);
  runs.delete(name);
  try {
    sessionStorage.removeItem(name);
  } catch {}
}
export function savedRun(mode) {
  const name = key(mode);
  if (runs.has(name)) return runs.get(name);
  let r;
  try {
    r = JSON.parse(sessionStorage.getItem(name));
  } catch {}
  if (
    r?.mode !== mode ||
    typeof r.id !== 'string' ||
    !Array.isArray(r.ids) ||
    !r.ids.length ||
    !r.ids.every((id) => questionById.has(id)) ||
    !Array.isArray(r.answers) ||
    !Number.isInteger(r.index) ||
    r.index < 0 ||
    r.index >= r.ids.length ||
    (r.done && !r.ids.every((_, i) => isChoice(r.answers[i])))
  )
    return null;
  if (!isChoice(r.chosen)) r.chosen = null;
  runs.set(name, r);
  return r;
}
