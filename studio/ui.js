const drawings = {
  mic: '<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5.5 10v1a6.5 6.5 0 0 0 13 0v-1M12 18v4m-4 0h8"/>',
  record: '<circle cx="12" cy="12" r="6" fill="currentColor" stroke="none"/>',
  bandstand: '<path d="M3 16V8m4 12V4m5 14V6m5 15V3m4 13V8"/>',
  bookmark: '<path d="M6 3h12v18l-6-4-6 4z"/>',
  previous: '<path d="m15 5-7 7 7 7"/>',
  overview:
    '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  paths: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 5 9 5 9-5"/>',
  quiz: '<rect x="6" y="5" width="15" height="15" rx="2"/><path d="M3 16V5a3 3 0 0 1 3-3h11M11 10a2.4 2.4 0 0 1 4.6 1c0 1.5-2.3 1.7-2.3 3m0 3h.01"/>',
  piano:
    '<rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="M7 5v8h2V5m5 0v8h2V5M8 13v6m7-6v6"/>',
  progress: '<path d="M3 3v17h18M7 16v-4m5 4V8m5 8V5"/>',
  library: '<path d="M3 5h4v15H3zM9 4h4v16H9zm5.5 2.2 3.6-1.1 4 13.8-3.5 1.1z"/>',
  book: '<path d="M3 4.5c3.8-1.1 6.5-.4 9 1.5 2.5-1.9 5.2-2.6 9-1.5v14c-3.8-1-6.5-.5-9 1.5-2.5-2-5.2-2.5-9-1.5zM12 6v14"/>',
  time: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M7.5 3v4m9-4v4m-13 3h17"/>',
  play: '<path d="m8 5 11 7-11 7z" fill="currentColor" stroke-width="1.3"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor" stroke="none"/>',
  tempo: '<path d="m6 20 4-17h4l4 17zM11 16l7-9"/><circle cx="18" cy="7" r="1.45" fill="currentColor"/>',
  bars: '<path d="M4 15v-4m4 7V7m4 14V3m4 14V8m4 6v-3"/>',
  flame:
    '<path d="M13 2c.5 4.2-3 5.4-2.2 9.1 1.8-.5 3.1-1.9 3.8-3.9 3.1 2.6 4.8 5 4.3 8.4a7 7 0 0 1-13.9-1c0-3.6 2.2-5.9 4-8.1.1 1.5.3 2.6.6 3.1C9 5.8 11 3.4 13 2Z"/>',
  target:
    '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  headphones:
    '<path d="M3 15v-3a9 9 0 0 1 18 0v3"/><rect x="3" y="12" width="4" height="8" rx="2"/><rect x="17" y="12" width="4" height="8" rx="2"/>',
  vinyl:
    '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M5.5 11a7 7 0 0 1 5.1-5.8m7.9 7.7a7 7 0 0 1-5.1 5.8"/>',
  check: '<path d="m5 12 4.5 4.5L19 7"/>',
  dotcheck: '<circle cx="12" cy="12" r="9"/><path d="m7.5 12 3 3 6-6"/>',
  user: '<circle cx="12" cy="8" r="3.5"/><path d="M4.5 20c.5-4.1 3.2-6 7.5-6s7 1.9 7.5 6"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  x: '<path d="m6 6 12 12M18 6 6 18"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  next: '<path d="m9 5 7 7-7 7"/>',
  volume: '<path d="M3 9h4l5-4v14l-5-4H3zm13-1c2.7 2 2.7 6 0 8m3-11c4.3 3.5 4.3 10.5 0 14"/>',
  note: '<path d="M9 18V6l11-2v12m-11-6 11-2"/><ellipse cx="6" cy="18" rx="3" ry="2.5"/><ellipse cx="17" cy="16" rx="3" ry="2.5"/>',
  spark:
    '<path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8zm7 13 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
  repeat: '<path d="M5 8a7 7 0 0 1 12-2l2 2m0-5v5h-5m5 8a7 7 0 0 1-12 2l-2-2m0 5v-5h5"/>',
  external: '<path d="M13 4h7v7m-1-6-9 9m0-9H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/>',
  cloud: '<path d="M6 18a5 5 0 1 1 .4-10A6.4 6.4 0 0 1 18 7.5a5.3 5.3 0 0 1 0 10.5z"/>',
  minus: '<path d="M5 12h14"/>',
  plus: '<path d="M5 12h14m-7-7v14"/>',
};

export function icon(name, size = 20) {
  return `<svg class="icon" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${drawings[name] || ''}</svg>`;
}

export function esc(value) {
  return String(value ?? '').replace(
    /[&<>"']/g,
    (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char],
  );
}

export const link = (route, label, className = 'button', glyph = '') =>
  `<a class="${className}" href="#/${esc(route)}">${glyph ? icon(glyph, 16) : ''}${esc(label)}</a>`;

export const pageHead = (title, description = '', extra = '') =>
  `<div class="page-head"><div><h1>${esc(title)}</h1>${description ? `<p>${esc(description)}</p>` : ''}</div>${extra}</div>`;

export const meter = (value, max, label = 'Lesson completion') =>
  `<div class="meter" role="progressbar" aria-label="${esc(label)}" aria-valuenow="${value}" aria-valuemin="0" aria-valuemax="${max}"><span style="width:${max ? Math.min(100, (value / max) * 100) : 0}%"></span></div>`;

export const brand = () =>
  `<a class="brand" href="#/overview" aria-label="Offbeat Jazz Piano Studio home"><img src="./assets/mark.svg" width="39" height="39" alt=""><span><strong>Offbeat</strong><small>JAZZ PIANO STUDIO</small></span></a>`;

let toastTimer;
export function toast(message) {
  const box = document.getElementById('toast');
  box.textContent = message;
  box.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => box.classList.remove('visible'), 3500);
}

export function openDialog(html, title) {
  const modal = document.getElementById('modal');
  modal.setAttribute('aria-label', title);
  modal.innerHTML = `<button type="button" class="icon-button dialog-close" aria-label="Close dialog" data-action="close-dialog">${icon('x')}</button>${html}`;
  if (!modal.open) modal.showModal();
  return modal;
}

export const dateKey = (date) => {
  const d = date || new Date();
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, '0'),
    String(d.getDate()).padStart(2, '0'),
  ].join('-');
};

export const parseDay = (key) => new Date(key + 'T12:00:00');
export const plural = (n, unit) => `${n} ${unit}${n === 1 ? '' : 's'}`;
