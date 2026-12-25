// ============================================================================
// lib/audio/audioManager.ts
// SỬA Ở GĐ 3: Singleton quản lý âm thanh hoàn chỉnh (Howler + Web Audio synth),
// volume Master / Ambient / SFX lưu vào localStorage (hsb_audio_settings_v1).
// ============================================================================

import { Howler } from 'howler';
import { AmbientController } from './ambient';
import {
  FootstepSurface,
  playClueCollectSfx,
  playFlashlightClickSfx,
  playFootstepSfx,
  playReverseScreamSfx,
  playWhisperSfx,
} from './sfx';
import { updateListenerPosition } from './spatial';

export type { FootstepSurface };

export interface AudioSettings {
  master: number; // 0-100
  ambient: number; // 0-100
  sfx: number; // 0-100
}

const STORAGE_KEY_AUDIO = 'hsb_audio_settings_v1';

const DEFAULT_SETTINGS: AudioSettings = {
  master: 70,
  ambient: 60,
  sfx: 80,
};

class AudioManager {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private ambientGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private ambient = new AmbientController();
  private settings: AudioSettings = { ...DEFAULT_SETTINGS };
  private lastWhisperTime = 0;

  constructor() {
    this.loadSettings();
  }

  private loadSettings() {
    if (typeof window === 'undefined') return;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY_AUDIO);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<AudioSettings>;
        this.settings = {
          master: typeof parsed.master === 'number' ? parsed.master : DEFAULT_SETTINGS.master,
          ambient: typeof parsed.ambient === 'number' ? parsed.ambient : DEFAULT_SETTINGS.ambient,
          sfx: typeof parsed.sfx === 'number' ? parsed.sfx : DEFAULT_SETTINGS.sfx,
        };
      }
    } catch {
      // ignore
    }
  }

  getSettings(): AudioSettings {
    return { ...this.settings };
  }

  setSettings(next: Partial<AudioSettings>) {
    this.settings = { ...this.settings, ...next };
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(STORAGE_KEY_AUDIO, JSON.stringify(this.settings));
      } catch {
        // ignore
      }
    }
    this.applyVolumes();
  }

  private applyVolumes() {
    const m = this.settings.master / 100;
    const a = this.settings.ambient / 100;
    const s = this.settings.sfx / 100;

    try {
      Howler.volume(m);
    } catch {
      // ignore
    }

    if (this.masterGain) this.masterGain.gain.value = m;
    if (this.ambientGain) this.ambientGain.gain.value = a;
    if (this.sfxGain) this.sfxGain.gain.value = s;
  }

  init() {
    if (typeof window === 'undefined') return;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.ambientGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();

      this.ambientGain.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
      this.applyVolumes();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (this.ambientGain) {
      this.ambient.start(this.ctx, this.ambientGain);
    }
  }

  stopAmbient() {
    this.ambient.stop();
  }

  updateListener(x: number, y: number, z: number) {
    updateListenerPosition(x, y, z);
  }

  playFootstep(surface: FootstepSurface) {
    if (!this.ctx || !this.sfxGain) return;
    playFootstepSfx(this.ctx, this.sfxGain, surface);
  }

  playFlashlightClick() {
    if (!this.ctx || !this.sfxGain) return;
    playFlashlightClickSfx(this.ctx, this.sfxGain);
  }

  playClueCollect() {
    if (!this.ctx || !this.sfxGain) return;
    playClueCollectSfx(this.ctx, this.sfxGain);
  }

  playWhisper(volume: number) {
    if (!this.ctx || !this.sfxGain) return;
    const nowMs = performance.now();
    if (nowMs - this.lastWhisperTime < 2200) return;
    this.lastWhisperTime = nowMs;
    playWhisperSfx(this.ctx, this.sfxGain, volume);
  }

  playReverseScream() {
    if (!this.ctx || !this.sfxGain) return;
    playReverseScreamSfx(this.ctx, this.sfxGain);
  }
}

export const audioManager = new AudioManager();
