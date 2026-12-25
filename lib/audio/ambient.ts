// ============================================================================
// lib/audio/ambient.ts
// Quản lý ambient loop GĐ 3: drone trầm 60+90Hz, tiếng gió LFO, tiếng dế & ếch,
// và tiếng cửa gỗ kẽo kẹt ngẫu nhiên 30-60s/lần.
// ============================================================================

import {
  createNoiseBuffer,
  playCricketBurst,
  playDoorCreak,
  playFrogCroak,
} from './synth';

export class AmbientController {
  private started = false;
  private osc1: OscillatorNode | null = null;
  private osc2: OscillatorNode | null = null;
  private windSource: AudioBufferSourceNode | null = null;
  private windLfo: OscillatorNode | null = null;
  private timers: number[] = [];

  start(ctx: AudioContext, ambientGain: GainNode) {
    if (this.started) return;
    this.started = true;

    try {
      // 1. Drone trầm: 60Hz + 90Hz qua lowpass 200Hz, gain 0.04
      const droneFilter = ctx.createBiquadFilter();
      droneFilter.type = 'lowpass';
      droneFilter.frequency.value = 200;

      const droneGain = ctx.createGain();
      droneGain.gain.value = 0.04;
      droneFilter.connect(droneGain);
      droneGain.connect(ambientGain);

      const osc1 = ctx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.value = 60;
      osc1.connect(droneFilter);
      osc1.start();

      const osc2 = ctx.createOscillator();
      osc2.type = 'sine';
      osc2.frequency.value = 90;
      osc2.connect(droneFilter);
      osc2.start();

      this.osc1 = osc1;
      this.osc2 = osc2;

      // 2. Tiếng gió: noise trắng qua bandpass 400-800Hz, LFO 0.1Hz, gain 0.02
      const windBuffer = createNoiseBuffer(ctx, 4);
      const windSource = ctx.createBufferSource();
      windSource.buffer = windBuffer;
      windSource.loop = true;

      const windFilter = ctx.createBiquadFilter();
      windFilter.type = 'bandpass';
      windFilter.frequency.value = 600;
      windFilter.Q.value = 1.2;

      const windGain = ctx.createGain();
      windGain.gain.value = 0.02;

      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.1;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.012;
      lfo.connect(lfoGain);
      lfoGain.connect(windGain.gain);
      lfo.start();

      windSource.connect(windFilter);
      windFilter.connect(windGain);
      windGain.connect(ambientGain);
      windSource.start();

      this.windSource = windSource;
      this.windLfo = lfo;

      // 3. Tiếng dế mỗi 0.5-1s
      const scheduleCricket = () => {
        if (!this.started) return;
        if (ctx.state === 'running') playCricketBurst(ctx, ambientGain);
        const t = window.setTimeout(scheduleCricket, 500 + Math.random() * 500);
        this.timers.push(t);
      };
      scheduleCricket();

      // 4. Tiếng ếch mỗi 2-5s
      const scheduleFrog = () => {
        if (!this.started) return;
        if (ctx.state === 'running') playFrogCroak(ctx, ambientGain);
        const t = window.setTimeout(scheduleFrog, 2000 + Math.random() * 3000);
        this.timers.push(t);
      };
      scheduleFrog();

      // 5. Tiếng cửa gỗ kẽo kẹt ngẫu nhiên 30-60s
      const scheduleCreak = () => {
        if (!this.started) return;
        const t = window.setTimeout(() => {
          if (this.started && ctx.state === 'running') {
            playDoorCreak(ctx, ambientGain);
          }
          scheduleCreak();
        }, 30000 + Math.random() * 30000);
        this.timers.push(t);
      };
      scheduleCreak();
    } catch {
      // ignore
    }
  }

  stop() {
    this.started = false;
    this.timers.forEach((id) => window.clearTimeout(id));
    this.timers = [];
    try {
      this.osc1?.stop();
      this.osc2?.stop();
      this.windSource?.stop();
      this.windLfo?.stop();
    } catch {
      // ignore
    }
    this.osc1 = null;
    this.osc2 = null;
    this.windSource = null;
    this.windLfo = null;
  }
}
