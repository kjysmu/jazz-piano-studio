const sampleNames = [
  [33, 'A1'],
  [36, 'C2'],
  [42, 'Fs2'],
  [48, 'C3'],
  [54, 'Fs3'],
  [60, 'C4'],
  [66, 'Fs4'],
  [72, 'C5'],
  [78, 'Fs5'],
  [84, 'C6'],
];
const buffers = new Map(),
  loads = new Map();
let context, output, pianoWave;
function audio() {
  if (!context) {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) throw new Error('This browser does not support audio playback.');
    context = new Audio();
    output = context.createDynamicsCompressor();
    output.threshold.value = -13;
    output.ratio.value = 5;
    output.connect(context.destination);
    pianoWave = context.createPeriodicWave(
      new Float32Array(7),
      new Float32Array([0, 1, 0.46, 0.22, 0.1, 0.055, 0.025]),
    );
  }
  if (context.state === 'suspended') void context.resume().catch(() => {});
  return context;
}
const closest = (midi) =>
  sampleNames.reduce((a, b) => (Math.abs(a[0] - midi) <= Math.abs(b[0] - midi) ? a : b));
function sample(midi) {
  const [root, name] = closest(midi);
  if (!loads.has(root)) {
    loads.set(
      root,
      (async () => {
        try {
          const res = await fetch(new URL('./assets/piano/' + name + '.mp3', import.meta.url));
          if (!res.ok) return;
          buffers.set(root, await context.decodeAudioData(await res.arrayBuffer()));
        } catch {
          /* The synthesizer also works without sample downloads. */
        }
      })(),
    );
  }
  return loads.get(root);
}

export function primePiano(pitches) {
  return Promise.all([...new Set(pitches.map((n) => closest(n)[0]))].map(sample));
}

export function pianoVoice(midi, at, length, velocity = 1, destination) {
  const ac = audio();
  const root = closest(midi)[0];
  const buffer = buffers.get(root);
  const gain = ac.createGain();
  gain.connect(destination || output);
  let node;
  if (buffer) {
    node = ac.createBufferSource();
    node.buffer = buffer;
    node.playbackRate.value = 2 ** ((midi - root) / 12);
    gain.gain.setValueAtTime(0.68 * velocity, at);
  } else {
    node = ac.createOscillator();
    node.setPeriodicWave(pianoWave);
    node.frequency.value = 440 * 2 ** ((midi - 69) / 12);
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(0.21 * velocity, at + 0.008);
    gain.gain.setTargetAtTime(0.012, at + 0.06, 0.85);
    void sample(midi);
  }
  node.connect(gain);
  node.onended = () => {
    node.disconnect();
    gain.disconnect();
  };
  node.start(at);
  function release(time = ac.currentTime) {
    const stopAt = Math.max(time, ac.currentTime);
    if (gain.gain.cancelAndHoldAtTime) gain.gain.cancelAndHoldAtTime(stopAt);
    else {
      gain.gain.cancelScheduledValues(stopAt);
      gain.gain.setValueAtTime(Math.max(0.001, gain.gain.value), stopAt);
    }
    gain.gain.setTargetAtTime(0.0001, stopAt, 0.045);
    try {
      node.stop(stopAt + 0.22);
    } catch {
      /* Already released. */
    }
  }
  if (length !== null) release(at + Math.max(0.035, length));
  else node.stop(at + 16);
  return release;
}
export function audioGraph() {
  return { context: audio(), output };
}
export function playKey(midi, velocity = 1) {
  const ac = audio();
  void sample(midi);
  return pianoVoice(midi, ac.currentTime + 0.005, null, velocity);
}

let sequenceId = 0,
  interval,
  sounding = [],
  uiTimers = [],
  finishCallback;
export function stopSequence() {
  sequenceId++;
  clearInterval(interval);
  uiTimers.forEach(clearTimeout);
  uiTimers = [];
  sounding.forEach(({ release }) => release());
  sounding = [];
  const done = finishCallback;
  finishCallback = null;
  done?.();
}
// Join held notes inside the selected passage. Its first event always sounds,
// including a note carried over from the previous bar in the full score.
export function pianoAttacks(events, hand = 'both') {
  const attacks = events.map(() => []);
  for (const left of [true, false]) {
    if ((left && hand === 'right') || (!left && hand === 'left')) continue;
    let sounding = [];
    for (const [index, event] of events.entries()) {
      if (index && (left ? event.holdLeft : event.holdRight)) {
        for (const note of sounding) note.beats += event.beats;
        continue;
      }
      const split = event.lowerCount ?? 0;
      const notes = left ? event.notes.slice(0, split) : event.notes.slice(split);
      const gain = 0.91 / Math.max(1, Math.sqrt(event.notes.length) * 0.68);
      sounding = notes.map((midi, i) => ({
        midi,
        beats: event.beats,
        gain: event.chordMelody && (left || i < notes.length - 1) ? gain * 0.66 : gain,
      }));
      attacks[index].push(...sounding);
    }
  }
  return attacks;
}
export async function playSequence(example, { loop = false, onEvent, onEnd, hand = 'both' } = {}) {
  stopSequence();
  const token = sequenceId;
  finishCallback = onEnd;
  const ac = audio();
  if (ac.state === 'suspended') await ac.resume();
  await Promise.race([
    primePiano(example.events.flatMap((e) => e.notes)),
    new Promise((r) => setTimeout(r, 1200)),
  ]);
  if (token !== sequenceId) return;
  const beat = 60 / example.bpm;
  const attacks = pianoAttacks(example.events, hand);
  let next = ac.currentTime + 0.06,
    index = 0;
  function schedule() {
    sounding = sounding.filter((n) => n.until > ac.currentTime);
    while (next < ac.currentTime + 0.17 && (loop || index < example.events.length)) {
      const i = index % example.events.length;
      const event = example.events[i],
        time = next;
      const span = event.beats * beat;
      for (const note of attacks[i]) {
        const duration = note.beats * beat;
        const release = pianoVoice(note.midi, time, Math.max(0.045, duration * 0.93), note.gain);
        sounding.push({ release, until: time + duration + 0.25 });
      }
      if (onEvent) later(() => onEvent(i, event), time);
      next += span;
      index++;
    }
    if (!loop && index >= example.events.length) {
      clearInterval(interval);
      later(stopSequence, next + 0.12);
    }
  }
  function later(fn, when) {
    const id = setTimeout(
      () => {
        uiTimers = uiTimers.filter((timer) => timer !== id);
        if (token === sequenceId) fn();
      },
      Math.max(0, (when - ac.currentTime) * 1000),
    );
    uiTimers.push(id);
  }
  interval = setInterval(schedule, 32);
  schedule();
}

export const metro = { bpm: 84, active: false };
let metroTimer,
  beatNumber = 0;
const metroTimers = new Set();
export function setTempo(value) {
  metro.bpm = Math.max(35, Math.min(240, Math.round(Number(value) || 84)));
  window.dispatchEvent(new Event('offbeat-tempo'));
}
export function toggleMetro() {
  if (metro.active) {
    stopMetro();
    return;
  }
  const ac = audio();
  metro.active = true;
  beatNumber = 0;
  let when = ac.currentTime + 0.05;
  function tick() {
    while (when < ac.currentTime + 0.13) {
      const beat = beatNumber % 4;
      const oscillator = ac.createOscillator(),
        gain = ac.createGain();
      oscillator.frequency.value = beat === 0 ? 1350 : 920;
      gain.gain.setValueAtTime(0.18, when);
      gain.gain.exponentialRampToValueAtTime(0.0001, when + 0.055);
      oscillator.connect(gain);
      gain.connect(output);
      oscillator.start(when);
      oscillator.stop(when + 0.065);
      oscillator.onended = () => {
        oscillator.disconnect();
        gain.disconnect();
      };
      const id = setTimeout(
        () => {
          metroTimers.delete(id);
          if (metro.active) window.dispatchEvent(new CustomEvent('offbeat-beat', { detail: beat }));
        },
        Math.max(0, (when - ac.currentTime) * 1000),
      );
      metroTimers.add(id);
      when += 60 / metro.bpm;
      beatNumber++;
    }
  }
  metroTimer = setInterval(tick, 32);
  tick();
  window.dispatchEvent(new Event('offbeat-tempo'));
}
export function stopMetro() {
  clearInterval(metroTimer);
  metroTimers.forEach(clearTimeout);
  metroTimers.clear();
  metro.active = false;
  window.dispatchEvent(new Event('offbeat-tempo'));
}
export function noteName(midi) {
  return (
    ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'][midi % 12] +
    (Math.floor(midi / 12) - 1)
  );
}
