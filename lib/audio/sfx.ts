// ============================================================================
// lib/audio/sfx.ts
// Các hiệu ứng âm thanh sự kiện GĐ 3: bước chân 3 loại, đèn pin, thu clue,
// thì thầm spatial, jumpscare, đèn dầu xèo xèo.
// ============================================================================

import { createNoiseBuffer } from './synth';

export type FootstepSurface = 'brick' | 'wood' | 'dirt';

export function playFootstepSfx(
  ctx: AudioContext,
  sfxGain: GainNode,
  surface: FootstepSurface,
) {
  if (ctx.state !== 'running') return;
  const now = ctx.currentTime;
  const duration = 0.08;
  const buffer = createNoiseBuffer(ctx, duration);

  const src = ctx.createBufferSource();
  src.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  if (surface === 'brick') {
    filter.type = 'bandpass';
    filter.frequency.value = 1000;
    filter.Q.value = 1.6;
  } else if (surface === 'wood') {
    filter.type = 'lowpass';
    filter.frequency.value = 400;
  } else {
    filter.type = 'lowpass';
    filter.frequency.value = 200;
  }

  const g = ctx.createGain();
  g.gain.setValueAtTime(0.14, now);
  g.gain.exponentialRampToValueAtTime(0.001, now + duration);

  src.connect(filter);
  filter.connect(g);
  g.connect(sfxGain);
  src.start(now);
}

export function playFlashlightClickSfx(ctx: AudioContext, sfxGain: GainNode) {
  if (ctx.state !== 'running') return;
  const now = ctx.currentTime;
  const duration = 0.03;
  const buffer = createNoiseBuffer(ctx, duration);

  const src = ctx.createBufferSource();
  src.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'highpass';
  filter.frequency.value = 2000;

  const g = ctx.createGain();
  g.gain.setValueAtTime(0.2, now);
  g.gain.exponentialRampToValueAtTime(0.001, now + duration);

  src.connect(filter);
  filter.connect(g);
  g.connect(sfxGain);
  src.start(now);
}

export function playClueCollectSfx(ctx: AudioContext, sfxGain: GainNode) {
  if (ctx.state !== 'running') return;
  const now = ctx.currentTime;
  const notes = [523.25, 659.25]; // C5 -> E5
  notes.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    const start = now + idx * 0.15;
    g.gain.setValueAtTime(0.001, start);
    g.gain.linearRampToValueAtTime(0.16, start + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, start + 0.15);
    osc.connect(g);
    g.connect(sfxGain);
    osc.start(start);
    osc.stop(start + 0.16);
  });
}

export function playWhisperSfx(ctx: AudioContext, sfxGain: GainNode, volume: number) {
  if (ctx.state !== 'running' || volume <= 0.01) return;
  const now = ctx.currentTime;
  const duration = 0.7;
  const buffer = createNoiseBuffer(ctx, duration);
  const src = ctx.createBufferSource();
  src.buffer = buffer;

  // Formant filter tạo cảm giác thì thầm
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = 900 + Math.random() * 300;
  filter.Q.value = 4.0;

  const g = ctx.createGain();
  g.gain.setValueAtTime(0.001, now);
  g.gain.linearRampToValueAtTime(Math.min(0.15, volume * 0.15), now + 0.15);
  g.gain.exponentialRampToValueAtTime(0.001, now + duration);

  src.connect(filter);
  filter.connect(g);
  g.connect(sfxGain);
  src.start(now);
}

export function playReverseScreamSfx(ctx: AudioContext, sfxGain: GainNode) {
  if (ctx.state !== 'running') return;
  const now = ctx.currentTime;
  const duration = 2.0;

  const osc = ctx.createOscillator();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(110, now);
  osc.frequency.exponentialRampToValueAtTime(240, now + 0.6);
  osc.frequency.exponentialRampToValueAtTime(75, now + duration);

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(600, now);
  filter.frequency.exponentialRampToValueAtTime(180, now + duration);

  const g = ctx.createGain();
  g.gain.setValueAtTime(0.6, now);
  g.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(filter);
  filter.connect(g);
  g.connect(sfxGain);
  osc.start(now);
  osc.stop(now + duration);
}
