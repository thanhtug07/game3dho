// ============================================================================
// lib/audio/synth.ts
// Web Audio API procedural synthesizer (dùng cho âm thanh tổng hợp & fallback khi Howler fail).
// ============================================================================

export function createNoiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
  const length = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

export function playCricketBurst(ctx: AudioContext, gainNode: GainNode) {
  const now = ctx.currentTime;
  const bursts = 3 + Math.floor(Math.random() * 3);
  for (let i = 0; i < bursts; i++) {
    const start = now + i * 0.04;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 4200 + Math.random() * 600;
    g.gain.setValueAtTime(0.001, start);
    g.gain.linearRampToValueAtTime(0.01, start + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0005, start + 0.02);
    osc.connect(g);
    g.connect(gainNode);
    osc.start(start);
    osc.stop(start + 0.025);
  }
}

export function playFrogCroak(ctx: AudioContext, gainNode: GainNode) {
  const now = ctx.currentTime;
  const count = 2 + Math.floor(Math.random() * 2);
  for (let i = 0; i < count; i++) {
    const start = now + i * 0.18;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(220 + Math.random() * 60, start);
    osc.frequency.exponentialRampToValueAtTime(140, start + 0.12);
    g.gain.setValueAtTime(0.001, start);
    g.gain.linearRampToValueAtTime(0.02, start + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0005, start + 0.14);
    osc.connect(g);
    g.connect(gainNode);
    osc.start(start);
    osc.stop(start + 0.15);
  }
}

export function playDoorCreak(ctx: AudioContext, gainNode: GainNode) {
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const g = ctx.createGain();

  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(300, now);
  osc.frequency.exponentialRampToValueAtTime(150, now + 1.5);

  filter.type = 'bandpass';
  filter.frequency.value = 260;
  filter.Q.value = 4;

  g.gain.setValueAtTime(0.001, now);
  g.gain.linearRampToValueAtTime(0.03, now + 0.25);
  g.gain.exponentialRampToValueAtTime(0.0005, now + 1.5);

  osc.connect(filter);
  filter.connect(g);
  g.connect(gainNode);
  osc.start(now);
  osc.stop(now + 1.55);
}
