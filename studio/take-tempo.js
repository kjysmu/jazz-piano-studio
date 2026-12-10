export function takeTempoLabel({ bpm, endBpm }) {
  return (endBpm > bpm ? `${bpm}–${endBpm}` : String(bpm)) + ' BPM';
}
