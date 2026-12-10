import { audioGraph, pianoVoice, primePiano } from './audio.js';
import { bandPlan, usesPickup } from './band-arrangements.js';
import { chorusTimeline } from './band-tempo.js';

const noiseBuffers = new WeakMap();
function noise(context) {
  if (!noiseBuffers.has(context)) {
    const buffer = context.createBuffer(1, context.sampleRate, context.sampleRate);
    const samples = buffer.getChannelData(0);
    let seed = 27181;
    for (let n = 0; n < samples.length; n++) {
      seed = (seed * 16807) % 2147483647;
      samples[n] = seed / 1073741824 - 1;
    }
    noiseBuffers.set(context, buffer);
  }
  return noiseBuffers.get(context);
}
const percussion = {
  kick: ['sine', 112, 40, 0.13, 0.39],
  rim: ['triangle', 1280, 620, 0.048, 0.11],
  count: ['triangle', 1190, 850, 0.04, 0.16],
  snare: ['bandpass', 2100, 0, 0.115, 0.24],
  brush: ['bandpass', 1600, 0, 0.42, 0.15],
  hat: ['highpass', 6800, 0, 0.072, 0.16],
  ride: ['highpass', 4100, 0, 0.26, 0.14],
};
function sound(ac, bus, e, at, noteSeconds) {
  if (e.type === 'piano') {
    const level = e.level ?? 0.84 / Math.max(1, Math.sqrt(e.notes.length) * 0.68);
    for (const note of e.notes) pianoVoice(note, at, noteSeconds * 0.95, level, bus);
    return;
  }
  const amp = ac.createGain();
  let node, filter, stopAt;
  if (e.type === 'bass') {
    const hz = 440 * 2 ** ((e.note - 69) / 12),
      duration = Math.min(2, noteSeconds);
    node = ac.createOscillator();
    node.type = 'triangle';
    node.frequency.value = hz;
    filter = ac.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(hz * 9, at);
    filter.frequency.exponentialRampToValueAtTime(hz * 2.2, at + duration);
    amp.gain.setValueAtTime(0.0001, at);
    amp.gain.exponentialRampToValueAtTime(0.49 * e.level, at + 0.012);
    amp.gain.exponentialRampToValueAtTime(0.12 * e.level, at + Math.max(0.02, duration - 0.032));
    amp.gain.exponentialRampToValueAtTime(0.0001, at + duration + 0.015);
    stopAt = at + duration + 0.023;
  } else {
    const [type, freq, end, duration, volume] = percussion[e.type];
    if (end) {
      node = ac.createOscillator();
      node.type = type;
      node.frequency.setValueAtTime(freq, at);
      node.frequency.exponentialRampToValueAtTime(end, at + duration);
    } else {
      node = ac.createBufferSource();
      node.buffer = noise(ac);
      filter = ac.createBiquadFilter();
      filter.type = type;
      filter.frequency.value = freq;
      filter.Q.value = e.type === 'snare' ? 0.8 : 0.5;
    }
    amp.gain.setValueAtTime(0.0001, at);
    amp.gain.exponentialRampToValueAtTime(volume * e.level, at + (e.type === 'brush' ? 0.065 : 0.002));
    amp.gain.exponentialRampToValueAtTime(0.0001, at + duration);
    stopAt = at + duration + 0.008;
  }
  if (filter) {
    node.connect(filter);
    filter.connect(amp);
  } else node.connect(amp);
  amp.connect(bus);
  node.onended = () => {
    node.disconnect();
    filter?.disconnect();
    amp.disconnect();
  };
  node.start(at);
  node.stop(stopAt);
}

export async function readyAudio() {
  const graph = audioGraph();
  if (graph.context.state !== 'running') await graph.context.resume();
  return graph;
}
// The look-ahead scheduler uses the same audio clock as the piano. UI updates may arrive later.
export function playBand(
  graph,
  chart,
  range,
  bpm,
  choruses,
  {
    onPosition,
    onFinish,
    guide = 'off',
    mix,
    loop = false,
    countIn = true,
    countBeforePickup = false,
    tempoStep = 0,
    tempoCap = 220,
  },
) {
  const { context: ac, output } = graph,
    plan = bandPlan(chart, range, choruses, guide, mix),
    timeline = chorusTimeline(bpm, plan.beats / choruses, choruses, tempoStep, tempoCap);
  const extra = countBeforePickup && usesPickup(chart, range) ? chart.meter : 0;
  const leadIn =
    extra + (countIn || plan.items.some((e) => e.type === 'piano' && e.beat < 0) ? chart.meter : 0);
  const first = plan.items.filter((e) => countIn || e.type !== 'count');
  if (extra)
    first.unshift(
      ...first.filter((e) => e.type === 'count').map((e) => ({ ...e, beat: e.beat - extra })),
    );
  // Place the next pickup at the end of each chorus, without another count-in.
  const cycle = first.filter((e) => e.beat >= 0);
  if (loop) {
    const pickup = first
      .filter((e) => e.type === 'piano' && e.beat < 0)
      .map((e) => ({ ...e, beat: e.beat + plan.beats }));
    first.push(...pickup);
    cycle.push(...pickup);
    first.sort((a, b) => a.beat - b.beat);
    cycle.sort((a, b) => a.beat - b.beat);
  }
  let queue = first,
    offset = 0;
  if (guide !== 'off') void primePiano(chart.score.events.flatMap((e) => e.notes));
  const bus = ac.createGain();
  bus.gain.value = 0.82;
  bus.connect(output);
  const downbeat = ac.currentTime + 0.09 + (leadIn * 60) / bpm;
  let index = 0,
    lastTick,
    stoppedAt,
    timer;
  function elapsed() {
    const seconds = (stoppedAt ?? ac.currentTime) - downbeat;
    return loop && seconds >= 0
      ? seconds % timeline.totalSeconds
      : Math.min(seconds, timeline.totalSeconds);
  }
  function positionAt(seconds) {
    return seconds >= timeline.totalSeconds ? plan.beats : timeline.beatAt(seconds);
  }
  function secondsAt(beat) {
    if (!loop || beat < plan.beats) return timeline.secondsAt(beat);
    return (
      Math.floor(beat / plan.beats) * timeline.totalSeconds + timeline.secondsAt(beat % plan.beats)
    );
  }
  function stop() {
    if (stoppedAt !== undefined) return;
    stoppedAt = ac.currentTime;
    clearInterval(timer);
    bus.gain.cancelScheduledValues(ac.currentTime);
    bus.gain.setTargetAtTime(0.0001, ac.currentTime, 0.006);
    setTimeout(() => bus.disconnect(), 55);
  }
  function tick() {
    if (stoppedAt !== undefined) return;
    const seconds = elapsed();
    const now = positionAt(seconds);
    while (true) {
      if (index === queue.length) {
        if (!loop || !cycle.length) break;
        offset += plan.beats;
        queue = cycle;
        index = 0;
      }
      const e = queue[index],
        beat = offset + e.beat,
        start = secondsAt(beat),
        at = downbeat + start;
      if (at >= ac.currentTime + 0.16) break;
      index++;
      if (at >= ac.currentTime - 0.025) {
        const length = e.length ? secondsAt(beat + e.length) - start : 0;
        sound(ac, bus, e, Math.max(ac.currentTime, at), length);
      }
    }
    const quant = Math.max(-chart.meter - extra, Math.floor(now * 4) / 4);
    if (quant !== lastTick) {
      lastTick = quant;
      onPosition(quant, Math.max(0, seconds));
    }
    if (!loop && now >= plan.beats) {
      stop();
      onFinish();
    }
  }
  timer = setInterval(tick, 28);
  tick();
  return {
    stop,
    position: () => positionAt(elapsed()),
    downbeat,
    beats: plan.beats,
    seconds: () => Math.max(0, elapsed()),
  };
}

export const canRecord = () =>
  typeof window.MediaRecorder === 'function' &&
  Boolean(window.AudioContext || window.webkitAudioContext);
export const canUseMic = () => Boolean(navigator.mediaDevices?.getUserMedia);
export function microphone() {
  return navigator.mediaDevices.getUserMedia({
    audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
    video: false,
  });
}
export const releaseStream = (stream) => stream?.getTracks().forEach((track) => track.stop());

async function finalizeAudio(blob, milliseconds) {
  if (blob.type.includes('webm')) {
    // Chromium omits WebM duration, which leaves the player and exported file without a seekable end.
    try {
      await import('./vendor/fix-webm-duration/fix-webm-duration.js');
      return await window.ysFixWebmDuration(blob, milliseconds, { logger: false });
    } catch {
      return blob;
    }
  }
  return blob;
}

export function startCapture({ context, output }, micStream) {
  const destination = context.createMediaStreamDestination();
  let source,
    recorder,
    startedAt,
    stoppedAt,
    settled = false;
  const chunks = [];
  let resolve, reject;
  const finished = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  // A device can fail before the player reaches Stop.
  finished.catch(() => {});
  function cleanup() {
    try {
      output.disconnect(destination);
    } catch {}
    source?.disconnect();
    releaseStream(micStream);
    releaseStream(destination.stream);
  }
  try {
    output.connect(destination);
    if (micStream) {
      source = context.createMediaStreamSource(micStream);
      source.connect(destination);
    }
    const type = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/ogg;codecs=opus'].find((t) =>
      MediaRecorder.isTypeSupported?.(t),
    );
    recorder = new MediaRecorder(destination.stream, type ? { mimeType: type } : undefined);
    recorder.ondataavailable = ({ data }) => {
      if (data?.size) chunks.push(data);
    };
    recorder.onerror = () => {
      if (!settled) {
        settled = true;
        cleanup();
        reject(new Error('The audio recording was interrupted.'));
      }
    };
    recorder.onstop = () => {
      if (settled) return;
      settled = true;
      cleanup();
      const blob = new Blob(chunks, { type: recorder.mimeType || chunks[0]?.type || 'audio/webm' });
      if (blob.size)
        resolve(finalizeAudio(blob, ((stoppedAt ?? context.currentTime) - startedAt) * 1000));
      else reject(new Error('The browser returned an empty recording.'));
    };
    startedAt = context.currentTime;
    recorder.start(400);
  } catch (error) {
    cleanup();
    throw error;
  }
  return {
    stop() {
      if (recorder.state !== 'inactive') {
        stoppedAt = context.currentTime;
        recorder.stop();
      }
      // Release any physical input as soon as the user finishes the take.
      releaseStream(micStream);
      return finished;
    },
  };
}
