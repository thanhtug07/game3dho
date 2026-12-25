// ============================================================================
// components/audio/AudioSettings.tsx
// 3 slider âm lượng (Master, Ambient, SFX) trong PauseMenu, áp dụng ngay & lưu localStorage.
// ============================================================================

'use client';

import { useState } from 'react';
import { audioManager, AudioSettings as SettingsType } from '@/lib/audio/audioManager';

export default function AudioSettings() {
  const [settings, setSettings] = useState<SettingsType>(() => audioManager.getSettings());

  const update = (key: keyof SettingsType, value: number) => {
    const next = { ...settings, [key]: value };
    setSettings(next);
    audioManager.setSettings({ [key]: value });
  };

  return (
    <div className="mt-5 space-y-3 border-t border-bone/15 pt-4 text-left">
      <div className="text-[11px] uppercase tracking-widest text-bone/60">Âm lượng</div>

      <label className="block text-xs text-bone/80">
        <div className="flex justify-between">
          <span>Master</span>
          <span className="tabular-nums">{settings.master}%</span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={settings.master}
          onChange={(e) => update('master', Number(e.target.value))}
          className="mt-1 w-full accent-lantern"
        />
      </label>

      <label className="block text-xs text-bone/80">
        <div className="flex justify-between">
          <span>Ambient</span>
          <span className="tabular-nums">{settings.ambient}%</span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={settings.ambient}
          onChange={(e) => update('ambient', Number(e.target.value))}
          className="mt-1 w-full accent-lantern"
        />
      </label>

      <label className="block text-xs text-bone/80">
        <div className="flex justify-between">
          <span>SFX</span>
          <span className="tabular-nums">{settings.sfx}%</span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={settings.sfx}
          onChange={(e) => update('sfx', Number(e.target.value))}
          className="mt-1 w-full accent-lantern"
        />
      </label>
    </div>
  );
}
