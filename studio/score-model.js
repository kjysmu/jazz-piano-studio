import { keyAccidentals, pitchForMidi, splitPitch } from './content/score-study.js';

const unit = 48; // ticks per quarter; exact for straight sixteenths and eighth-note triplets
const values = [288, 192, 168, 144, 96, 84, 72, 48, 42, 36, 24, 21, 18, 12, 9, 6, 3];
export const prettyPitch = (p) =>
  p.replaceAll('bb', '𝄫').replaceAll('##', '𝄪').replaceAll('b', '♭').replaceAll('#', '♯');
export const keyLabel = (key = 'C') =>
  prettyPitch(key.replace(/m$/, '')) + (key.endsWith('m') ? ' minor' : ' major');

export function writtenPitches(event, key = 'C') {
  return event.pitches ?? event.notes.map((midi) => pitchForMidi(midi, key));
}
export function beatsPerBar(score) {
  const [top, bottom] = (score.meter || '4/4').split('/').map(Number);
  return (top * 4) / bottom;
}
export function passage(score, bar = null, fromEvent = 0, barCount = 1) {
  const length = beatsPerBar(score),
    from = bar == null ? 0 : bar * length,
    to = bar == null ? Infinity : from + length * barCount;
  const events = [],
    indices = [];
  let tick = 0;
  for (const [i, e] of score.events.entries()) {
    const end = tick + e.beats;
    const overlap = Math.min(end, to) - Math.max(tick, from);
    if (i >= fromEvent && overlap > 0.00001) {
      // Preserve the written subdivision when neither boundary cuts the note.
      const beats = Math.abs(overlap - e.beats) < 1e-8 ? e.beats : overlap;
      events.push({ ...e, beats });
      indices.push(i);
    }
    tick = end;
  }
  return { events, indices };
}
export function scoreStaff(score) {
  if (score.staff) return score.staff;
  const notes = score.events.flatMap((e) => e.notes);
  if (!notes.length) return 'treble';
  const handEvents = score.events.filter((e) => Number.isInteger(e.lowerCount));
  if (handEvents.length) {
    const left = handEvents.some((e) => e.lowerCount > 0);
    const right =
      handEvents.some((e) => e.notes.length > e.lowerCount) ||
      score.events.some((e) => e.lowerCount == null && e.notes.some((n) => n >= 60));
    if (left && right) return 'grand';
    if (left) return 'bass';
  }
  if (
    score.events.some((e) => e.notes.length > 1) &&
    Math.min(...notes) < 55 &&
    Math.max(...notes) >= 60
  )
    return 'grand';
  const sorted = [...notes].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)] < 56 ? 'bass' : 'treble';
}

function timeline(events, ticksPerBar) {
  let exact = 0,
    start = 0;
  const expressive = events.some(
    (e) =>
      Math.abs(e.beats * unit - Math.round((e.beats * unit) / 3) * 3) > 0.001 &&
      Math.abs(e.beats * 3 - Math.round(e.beats * 3)) > 0.001,
  );
  const triplets = new Set();
  const spans = events.map((event, index) => {
    exact += event.beats * unit;
    const end = Math.max(start + 3, expressive ? Math.round(exact / 12) * 12 : Math.round(exact));
    if (!expressive && end % 3) triplets.add(Math.floor(end / unit));
    const span = { index, start, end };
    start = end;
    return span;
  });
  const parts = [];
  for (const span of spans) {
    let tick = span.start;
    while (tick < span.end) {
      const bar = Math.floor(tick / ticksPerBar),
        beat = Math.floor(tick / unit);
      const tuplet = triplets.has(beat);
      let end = Math.min(span.end, (bar + 1) * ticksPerBar);
      if (tuplet) end = Math.min(end, (beat + 1) * unit);
      else {
        for (const t of triplets) if (t * unit > tick && t * unit < end) end = t * unit;
        // Expose the next downbeat when an offbeat note lasts across it.
        const inMeasure = tick - bar * ticksPerBar;
        const nextQuarter = tick + unit - (inMeasure % unit);
        if (ticksPerBar % unit === 0 && inMeasure % unit && end - tick > unit && end > nextQuarter)
          end = nextQuarter;
      }
      const factor = tuplet ? 1.5 : 1;
      const length = (end - tick) * factor;
      const duration = values.find((n) => n <= length) ?? length;
      const stop = tick + duration / factor;
      parts.push({
        bar,
        beat,
        tick,
        event: span.index,
        duration,
        tuplet,
        continued: tick > span.start,
        tie: stop < span.end,
      });
      tick = stop;
    }
  }
  const tripletSizes = new Map();
  for (const p of parts) if (p.tuplet) tripletSizes.set(p.beat, (tripletSizes.get(p.beat) || 0) + 1);
  return { parts, tripletSizes, expressive };
}

function abcLength(ticks) {
  // L:1/8. A single eighth has no suffix.
  if (ticks === 24) return '';
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const common = gcd(ticks, 24),
    n = ticks / common,
    d = 24 / common;
  return d === 1 ? String(n) : (n === 1 ? '' : n) + '/' + d;
}

function abcPitch(raw, signature, measure, continued) {
  const { letter, alteration, octave } = splitPitch(raw);
  const pos = letter + octave;
  const current = measure.get(pos) ?? signature[letter];
  let accidental = '';
  // A tie carries its pitch across a barline. The fresh measure's later attacks
  // still follow its key signature until an accidental is printed on a new attack.
  if (!continued) {
    if (current !== alteration)
      accidental = alteration === 0 ? '=' : (alteration < 0 ? '_' : '^').repeat(Math.abs(alteration));
    measure.set(pos, alteration);
  }
  const symbol =
    octave >= 5 ? letter.toLowerCase() + "'".repeat(octave - 5) : letter + ','.repeat(4 - octave);
  return accidental + symbol;
}

function chordSymbol(event) {
  if (event.chord) return event.chord;
  if (event.notes.length < 2 || !event.label) return '';
  for (const item of event.label.split('·').map((s) => s.trim())) {
    if (
      /^[A-G][♯♭b#]?(?:(?:maj|min|dim|aug|sus|add|alt|m|ø|°|[♭♯#b+\d()])*(?:\/(?:[A-G][♭♯b#]?|\d+))?)$/.test(
        item,
      )
    )
      return item;
  }
  return '';
}

function voicePitches(event, voice, score, grand) {
  const pitches = writtenPitches(event, score.key);
  if (!grand) return pitches;
  if (event.lowerCount != null)
    return voice === 'L' ? pitches.slice(0, event.lowerCount) : pitches.slice(event.lowerCount);
  if (score.bassNotes != null && event.notes.length > 1) {
    const pairs = pitches
      .map((pitch, i) => ({ pitch, midi: event.notes[i] }))
      .sort((a, b) => a.midi - b.midi);
    return (voice === 'L' ? pairs.slice(0, score.bassNotes) : pairs.slice(score.bassNotes)).map(
      (p) => p.pitch,
    );
  }
  return pitches.filter((_, i) => (voice === 'L' ? event.notes[i] < 60 : event.notes[i] >= 60));
}

// Keep each measure intact when reflowing at a narrower viewport. Vertical voices share the same breaks.
function systems(parts, width) {
  const widths = [];
  for (const p of parts) widths[p.bar] = (widths[p.bar] ?? 30) + 25 + (p.tuplet ? 3 : 0);
  const result = [];
  let row = [],
    used = 0;
  for (let bar = 0; bar < widths.length; bar++) {
    if (row.length && (used + widths[bar] > width - 65 || row.length >= 4)) {
      result.push(row);
      row = [];
      used = 0;
    }
    row.push(bar);
    used += widths[bar];
  }
  if (row.length) result.push(row);
  return result;
}

// A change in one hand can fall inside a sustained note in the other.
// Keep each staff's rhythm independent while retaining the shared playback clock.
function handTimeline(events, left, ticksPerBar) {
  const spans = [];
  let tick = 0;
  for (const [index, event] of events.entries()) {
    const held = index > 0 && (left ? event.holdLeft : event.holdRight);
    const previous = spans.at(-1);
    if (held && tick % ticksPerBar && (left || !event.chord)) {
      previous.beats += event.beats;
      previous.through = index;
    } else {
      if (held) previous.tie = true;
      spans.push({ index, through: index, beats: event.beats, held });
    }
    tick += Math.round(event.beats * unit);
  }
  const result = timeline(spans, ticksPerBar);
  for (const part of result.parts) {
    const span = spans[part.event];
    part.event = span.index;
    part.through = span.through;
    part.chordStart = !part.continued;
    part.continued ||= span.held;
    part.tie ||= span.tie;
  }
  return result;
}

export function notate(score, { width = 620, labels = false } = {}) {
  const key = score.key || 'C',
    meter = score.meter || '4/4';
  const [num, den] = meter.split('/').map(Number);
  const ticksPerBar = (unit * num * 4) / den;
  const staff = scoreStaff(score),
    grand = staff === 'grand';
  const clock = timeline(score.events, ticksPerBar);
  const { parts, expressive } = clock;
  const rows = systems(parts, width);
  const voices = grand ? ['R', 'L'] : ['P'];
  const independent = score.events.some((event) => event.holdLeft || event.holdRight);
  const staves = new Map(
    voices.map((voice) => [
      voice,
      independent ? handTimeline(score.events, voice === 'L', ticksPerBar) : clock,
    ]),
  );
  const signature = keyAccidentals(key);
  const ranges = [];
  let abc = 'X:1\nM:' + meter + '\nL:1/8\n';
  if ((score.startBar || 1) > 1 || (parts.at(-1)?.bar ?? 0) > 0) {
    abc += '%%barnumbers 1\n%%setbarnb ' + (score.startBar || 1) + '\n';
  }
  if (grand) abc += '%%score { R | L }\nV:R clef=treble\nV:L clef=bass\n';
  else abc += 'V:P clef=' + staff + '\n';
  abc += 'K:' + key + '\n';
  const group = den === 8 && num % 3 === 0 ? 72 : 48;
  for (const bars of rows) {
    for (const voice of voices) {
      abc += '[V:' + voice + '] ';
      for (const bar of bars) {
        const measure = new Map();
        let prev;
        const { parts: staffParts, tripletSizes } = staves.get(voice);
        const inBar = staffParts.filter((p) => p.bar === bar);
        for (const p of inBar) {
          const event = score.events[p.event];
          const pitches = voicePitches(event, voice, score, grand);
          if (
            !prev ||
            Math.floor((p.tick - bar * ticksPerBar) / group) !==
              Math.floor((prev.tick - bar * ticksPerBar) / group)
          )
            abc += ' ';
          const start = abc.length;
          if (p.tuplet && p.beat !== prev?.beat) abc += '(3:2:' + tripletSizes.get(p.beat);
          if (labels && voice === voices[0] && (p.chordStart ?? !p.continued)) {
            const symbol = chordSymbol(event);
            if (symbol) abc += '"' + symbol + '"';
          }
          const names = pitches.map((pitch) => abcPitch(pitch, signature, measure, p.continued));
          abc += names.length === 0 ? 'z' : names.length === 1 ? names[0] : '[' + names.join('') + ']';
          abc += abcLength(p.duration) + (p.tie && names.length ? '-' : '');
          ranges.push({
            start,
            end: abc.length,
            event: p.event,
            through: p.through ?? p.event,
            voice,
            bar,
          });
          prev = p;
        }
        abc += bar === parts.at(-1).bar ? ' |]' : ' |';
      }
      abc += '\n';
    }
  }
  return { abc, ranges, expressive, staff, measures: (parts.at(-1)?.bar ?? 0) + 1 };
}
