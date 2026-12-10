// Beat zero is the opening downbeat. Negative beats belong to its count-in and pickup.
export function chorusTimeline(bpm, beatsPerChorus, choruses, tempoStep = 0, tempoCap = 220) {
  const step = Number.isFinite(tempoStep) ? Math.max(0, tempoStep) : 0;
  const cap = Math.max(bpm, Number.isFinite(tempoCap) ? tempoCap : 220);
  const tempos = Array.from({ length: choruses }, (_, i) => Math.min(cap, bpm + step * i));
  const starts = [];
  let totalSeconds = 0;
  for (const tempo of tempos) {
    starts.push(totalSeconds);
    totalSeconds += (beatsPerChorus * 60) / tempo;
  }
  function secondsAt(beat) {
    const i = Math.max(0, Math.min(tempos.length - 1, Math.floor(beat / beatsPerChorus)));
    return starts[i] + ((beat - i * beatsPerChorus) * 60) / tempos[i];
  }
  function beatAt(seconds) {
    const i = Math.max(0, starts.findLastIndex((start) => start <= seconds));
    return i * beatsPerChorus + ((seconds - starts[i]) * tempos[i]) / 60;
  }
  return { tempos, totalSeconds, secondsAt, beatAt };
}
