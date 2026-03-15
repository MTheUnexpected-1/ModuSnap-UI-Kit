export type SettingValue = string | number | boolean | null | Record<string, unknown> | unknown[];

type Watcher = (value: SettingValue | undefined) => void;

type ModusnapPatch = {
  modelsRoot?: string;
  showTelemetryOverlay?: boolean;
  telemetryShowCpu?: boolean;
  telemetryShowMemory?: boolean;
  telemetryShowDisk?: boolean;
  telemetryShowGpu?: boolean;
  telemetryShowTemperature?: boolean;
  allowExplicitContent?: boolean;
};

const MODUSNAP_KEY_MAP: Record<string, keyof ModusnapPatch> = {
  'Modusnap.ModelsRoot': 'modelsRoot',
  'Modusnap.ShowTelemetryOverlay': 'showTelemetryOverlay',
  'Modusnap.TelemetryShowCpu': 'telemetryShowCpu',
  'Modusnap.TelemetryShowMemory': 'telemetryShowMemory',
  'Modusnap.TelemetryShowDisk': 'telemetryShowDisk',
  'Modusnap.TelemetryShowGpu': 'telemetryShowGpu',
  'Modusnap.TelemetryShowTemperature': 'telemetryShowTemperature',
  'Modusnap.AllowExplicitContent': 'allowExplicitContent',
};

class SettingsBridge {
  private snapshot: Record<string, SettingValue> = {};
  private comfySettings: Record<string, SettingValue> = {};
  private watchers = new Map<string, Set<Watcher>>();

  private emit(key: string) {
    const set = this.watchers.get(key);
    if (!set) return;
    const value = this.snapshot[key];
    for (const watcher of set) watcher(value);
  }

  private setLocal(key: string, value: SettingValue) {
    this.snapshot[key] = value;
    this.emit(key);
  }

  async hydrate(options?: { force?: boolean }) {
    if (!options?.force && Object.keys(this.snapshot).length > 0) {
      return this.snapshot;
    }

    const [modRes, comfyRes] = await Promise.all([
      fetch('/api/settings', { cache: 'no-store' }).then((res) => res.json().catch(() => ({}))).catch(() => ({})),
      fetch('/api/backend/comfy-settings', { cache: 'no-store' }).then((res) => res.json().catch(() => ({}))).catch(() => ({})),
    ]);

    const next: Record<string, SettingValue> = {};

    if (modRes?.ok && modRes?.settings) {
      const s = modRes.settings as Record<string, unknown>;
      next['Modusnap.ModelsRoot'] = typeof s.modelsRoot === 'string' ? s.modelsRoot : '';
      next['Modusnap.ShowTelemetryOverlay'] = Boolean(s.showTelemetryOverlay);
      next['Modusnap.TelemetryShowCpu'] = Boolean(s.telemetryShowCpu);
      next['Modusnap.TelemetryShowMemory'] = Boolean(s.telemetryShowMemory);
      next['Modusnap.TelemetryShowDisk'] = Boolean(s.telemetryShowDisk);
      next['Modusnap.TelemetryShowGpu'] = Boolean(s.telemetryShowGpu);
      next['Modusnap.TelemetryShowTemperature'] = Boolean(s.telemetryShowTemperature);
      next['Modusnap.AllowExplicitContent'] = Boolean(s.allowExplicitContent);
    }

    if (comfyRes?.ok && comfyRes?.settings && typeof comfyRes.settings === 'object') {
      const c = comfyRes.settings as Record<string, SettingValue>;
      this.comfySettings = { ...c };
      for (const [key, value] of Object.entries(c)) {
        if (key.startsWith('Comfy.')) {
          next[key] = value;
        }
      }
    }

    this.snapshot = next;
    for (const key of Object.keys(this.watchers)) this.emit(key);
    return this.snapshot;
  }

  getSetting(key: string) {
    return this.snapshot[key];
  }

  async setSetting(key: string, value: SettingValue) {
    if (key.startsWith('Comfy.')) {
      this.comfySettings[key] = value;
      const payload = { ...this.comfySettings, [key]: value };
      const res = await fetch('/api/backend/comfy-settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || !body?.ok) {
        throw new Error(body?.error || 'Failed to persist Comfy setting');
      }
      this.setLocal(key, value);
      return value;
    }

    const mapped = MODUSNAP_KEY_MAP[key];
    if (!mapped) {
      this.setLocal(key, value);
      return value;
    }

    const patch: ModusnapPatch = { [mapped]: value } as ModusnapPatch;
    const res = await fetch('/api/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ settings: patch }),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok || !body?.ok) {
      throw new Error(body?.error || 'Failed to persist Modusnap setting');
    }
    this.setLocal(key, value);
    return value;
  }

  watchSetting(key: string, cb: Watcher) {
    const existing = this.watchers.get(key) || new Set<Watcher>();
    existing.add(cb);
    this.watchers.set(key, existing);
    cb(this.snapshot[key]);
    return () => {
      const set = this.watchers.get(key);
      if (!set) return;
      set.delete(cb);
      if (set.size === 0) this.watchers.delete(key);
    };
  }
}

export const settingsBridge = new SettingsBridge();
