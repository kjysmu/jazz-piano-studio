import { noteName, pianoAttacks } from './audio.js';
import { scoreLine } from './band-arrangements.js';

// A phrase entered halfway through a tie starts with a fresh attack, just like the guide.
export function targets(chart, range, hand) {
  const { events } = scoreLine(chart, range.first, range.last);
  const attacks = pianoAttacks(events, hand);
  const groups = [];
  let beat = 0;
  for (const [i, e] of events.entries()) {
    const notes = [...new Set(attacks[i].map((n) => n.midi))].sort((a, b) => a - b);
    if (notes.length)
      groups.push({
        notes,
        lowerCount: notes.filter((n) => e.notes.slice(0, e.lowerCount || 0).includes(n)).length,
        pitches: e.pitches ? notes.map((n) => e.pitches[e.notes.indexOf(n)]) : undefined,
        beat,
        bar: range.first + Math.floor((beat + 1e-6) / chart.meter),
        pulse: 1 + ((beat + 1e-6) % chart.meter),
        index: i,
      });
    beat += e.beats;
  }
  return groups;
}
const median = (xs) => {
  if (!xs.length) return null;
  const a = [...xs].sort((a, b) => a - b);
  return Math.round((a[Math.floor(a.length / 2)] + a[Math.floor((a.length - 1) / 2)]) / 2);
};
const pct = (n, d) => (d ? Math.round((100 * n) / d) : 0);

// Match each pitch independently in time order. Prefer the largest number of
// one-to-one matches, then the least total error. A repeated key cannot earn two hits.
function align(expected, played, window) {
  const empty = { hits: 0, cost: 0 };
  let prev = Array(played.length + 1).fill(empty);
  for (const target of expected) {
    const row = [empty];
    for (const [i, note] of played.entries()) {
      const a = prev[i + 1],
        b = row[i],
        delta = note.ms - target.ms;
      let best = a.hits > b.hits || (a.hits === b.hits && a.cost < b.cost) ? a : b;
      const p = prev[i],
        cost = p.cost + Math.abs(delta);
      if (
        Math.abs(delta) <= window &&
        (p.hits + 1 > best.hits || (p.hits + 1 === best.hits && cost < best.cost))
      )
        best = { hits: p.hits + 1, cost, prev: p, target, note, delta: Math.round(delta) };
      row.push(best);
    }
    prev = row;
  }
  for (let m = prev.at(-1); m.prev; m = m.prev) {
    m.note.used = true;
    m.target.row.hit.push({ midi: m.note.midi, delta: m.delta });
  }
}
export function evaluate(groups, played, bpm, tolerance = 90) {
  const beat = 60000 / bpm,
    window = Math.max(tolerance + 40, Math.min(360, beat * 0.55));
  const rows = groups.map((g) => ({ ...g, ms: g.beat * beat, hit: [], extra: [] }));
  const inputs = played.map((n) => ({ ...n })).sort((a, b) => a.ms - b.ms);
  const byPitch = new Map();
  for (const row of rows)
    for (const midi of row.notes) {
      if (!byPitch.has(midi)) byPitch.set(midi, []);
      byPitch.get(midi).push({ row, ms: row.ms });
    }
  for (const [midi, expected] of byPitch)
    align(
      expected,
      inputs.filter((n) => n.midi === midi),
      window,
    );
  for (const n of inputs)
    if (!n.used && rows.length) {
      const nearest = rows.reduce((a, b) => (Math.abs(a.ms - n.ms) <= Math.abs(b.ms - n.ms) ? a : b));
      nearest.extra.push(n.midi);
    }
  return summarize(rows, tolerance);
}
export function summarize(rows, tolerance = null) {
  const timed = tolerance !== null;
  let hits = 0,
    expected = 0,
    extra = 0,
    clean = 0,
    chords = 0,
    together = 0;
  const offsets = [],
    bars = new Map();
  for (const row of rows) {
    row.missing = row.notes.filter((m) => !row.hit.some((h) => h.midi === m));
    const times = row.hit.map((h) => h.delta);
    row.delta = timed ? median(times) : null;
    row.spread = timed && times.length > 1 ? Math.max(...times) - Math.min(...times) : null;
    row.outside = timed ? times.filter((t) => Math.abs(t) > tolerance).length : 0;
    const split = timed && row.spread > 75;
    row.clean = !row.missing.length && !row.extra.length && !row.outside && !split;
    if (row.clean) clean++;
    if (row.notes.length > 1) {
      chords++;
      if (!row.missing.length && !row.extra.length && !split) together++;
    }
    hits += times.length;
    expected += row.notes.length;
    extra += row.extra.length;
    if (timed) offsets.push(...times);
    const b = bars.get(row.bar) || { bar: row.bar, errors: 0, total: 0 };
    b.errors += row.missing.length + row.extra.length + row.outside + Number(split);
    b.total += row.notes.length;
    bars.set(row.bar, b);
  }
  const worst = [...bars.values()].sort((a, b) => b.errors / b.total - a.errors / a.total)[0];
  return {
    rows,
    expected,
    hits,
    extra,
    clean,
    chords,
    together,
    tolerance,
    accuracy: pct(hits, expected + extra),
    timing: offsets.length
      ? pct(offsets.filter((t) => Math.abs(t) <= tolerance).length, offsets.length)
      : null,
    offset: median(offsets),
    absolute: median(offsets.map(Math.abs)),
    weak: worst?.errors ? worst.bar : null,
  };
}
export function advice(r, bpm) {
  if (!r.hits)
    return 'Check the input indicator and octave. Listen to one bar, then find its first notes in Step practice.';
  if (r.weak === null)
    return r.tolerance === null
      ? 'Play these shapes in time with the band. Start slowly and keep the same fingering.'
      : 'Try the next phrase or raise the tempo by five BPM. Keep the melody audible above the inner notes.';
  const row = r.rows.find((x) => x.bar === r.weak && !x.clean);
  const where = 'Bar ' + (row.bar + 1) + ', beat ' + Number(row.pulse.toFixed(2)) + '. ';
  if (row.missing.length && row.extra.some((n) => row.missing.some((m) => Math.abs(n - m) % 12 === 0)))
    return (
      where +
      'Check the octave against middle C (C4). Play the outer notes first, then fill in the chord.'
    );
  if (row.missing.length || row.extra.length) {
    const spell = (n) =>
      row.pitches?.[row.notes.indexOf(n)]?.replaceAll('b', '♭').replaceAll('#', '♯') || noteName(n);
    const fix = [
      row.missing.length ? 'Add ' + row.missing.map(spell).join(' and ') : '',
      row.extra.length ? 'Leave out ' + row.extra.map(noteName).join(' and ') : '',
    ]
      .filter(Boolean)
      .join('. ');
    return (
      where +
      fix +
      '. ' +
      (row.notes.length > 1
        ? 'Place the outer notes first, then fill in the chord. Repeat the shape three times before playing into the next change.'
        : 'Sing this note and play it from the preceding beat. Repeat the connection three times.')
    );
  }
  if (row.spread > 75)
    return (
      where +
      'The chord attacks were ' +
      row.spread +
      ' ms apart. Prepare every finger on its key and drop the shape together. An intentional roll will also register here.'
    );
  const late = row.hit.find((h) => Math.abs(h.delta) > r.tolerance);
  const tip = late
    ? noteName(late.midi) +
      ' landed ' +
      Math.abs(late.delta) +
      ' ms ' +
      (late.delta > 0
        ? 'late. Prepare the hand on the preceding subdivision. '
        : 'early. Count the space before the attack out loud. ')
    : '';
  return (
    where +
    tip +
    'Try ' +
    Math.max(45, Math.round(bpm * 0.85)) +
    ' BPM. Count the subdivisions aloud and tap the rhythm on one key before adding the pitches. If every attack sounds aligned but measures late, check the timing offset.'
  );
}
