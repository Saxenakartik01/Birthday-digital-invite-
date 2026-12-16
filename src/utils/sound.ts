let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playSparkleChime(kind: 'ribbon' | 'butterfly' | 'flower' = 'ribbon') {
  const ctx = getAudioContext();
  if (!ctx) return;

  const notes =
    kind === 'ribbon'
      ? [1046.5, 1318.5, 1567.98, 1975.53] // C6 E6 G6 B6
      : kind === 'butterfly'
        ? [1567.98, 1975.53, 2349.32] // G6 B6 D7
        : [1318.5, 1567.98]; // E6 G6

  const now = ctx.currentTime;
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = now + i * 0.055;
    const duration = kind === 'butterfly' ? 0.24 : 0.34;

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.06, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    osc.stop(start + duration + 0.02);
  });
}
