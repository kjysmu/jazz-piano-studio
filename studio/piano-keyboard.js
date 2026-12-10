import { noteName } from './audio.js';
import { esc } from './ui.js';

export const pianoShortcuts = [
  'a', 'w', 's', 'e', 'd', 'f', 't', 'g', 'y', 'h', 'u', 'j',
  'k', 'o', 'l', 'p', ';', "'", 'z', 'x', 'c', 'v', 'b', 'n', 'm',
];
const naturals = new Set([0, 2, 4, 5, 7, 9, 11]);

export function shortcutLabel(midi, base) {
  return pianoShortcuts[midi - base]?.toUpperCase() || '';
}

// Each octave starts on a white key, so it can wrap onto a new line on a phone.
function keyRow(first, last, shortcutBase, wrap) {
  const notes = Array.from({ length: last - first + 1 }, (_, i) => first + i);
  const whiteCount = notes.filter((n) => naturals.has(n % 12)).length;
  let whiteKeysBefore = 0;
  const buttons = notes
    .map((midi) => {
      const white = naturals.has(midi % 12);
      const style = white ? '' : ` style="left:${(100 * whiteKeysBefore) / whiteCount}%"`;
      if (white) whiteKeysBefore++;
      const name = esc(noteName(midi));
      const pitchLabel = white || wrap ? `<span class="key-name">${name}</span>` : '';
      return `<button type="button" data-note="${midi}" aria-label="Play ${name}" class="key ${white ? 'white' : 'black'}"${style}><span class="shortcut">${esc(shortcutLabel(midi, shortcutBase))}</span>${pitchLabel}</button>`;
    })
    .join('');
  if (!wrap) return buttons;
  return `<div class="piano-octave" style="--white-keys:${whiteCount}">${buttons}</div>`;
}

export function renderKeyboard(first, { last = first + 24, shortcutBase = first, wrap = false } = {}) {
  const rows = [];
  for (let start = first; start <= last;) {
    // Include the piano's three lowest keys (A0–B0) in the first full octave.
    const nextC = start === 21 ? 36 : 12 * (Math.floor(start / 12) + 1);
    const end = wrap && nextC < last ? nextC - 1 : last;
    rows.push(keyRow(start, end, shortcutBase, wrap));
    start = end + 1;
  }
  const label = wrap ? `Piano from ${noteName(first)} to ${noteName(last)}` : 'Two-octave piano';
  return `<div class="keyboard${wrap ? ' passage-keyboard' : ''}" data-piano-base="${shortcutBase}" role="group" aria-label="${label}">${rows.join('')}</div>`;
}
