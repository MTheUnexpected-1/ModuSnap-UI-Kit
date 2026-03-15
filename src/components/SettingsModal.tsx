import { useEffect, useMemo, useState } from 'react';
import { X, Grid, Layout, Settings, KeyRound, Copy, RefreshCcw, ShieldCheck, SlidersHorizontal, Globe, Search, User, Palette, Keyboard, Puzzle, Info, Box, PenTool } from 'lucide-react';
import { SettingsService } from '../lib/settings/settingsService';

interface SettingsModalProps {
  onClose: () => void;
  settings: {
    snapToGrid: boolean;
    showMiniMap: boolean;
    modelsRoot: string;
    huggingFaceToken: string;
    civitaiApiKey: string;
    modusnapUsername: string;
    modusnapPassword: string;
    comfyuiUsername: string;
    comfyuiPassword: string;
    showTelemetryOverlay: boolean;
    telemetryShowCpu: boolean;
    telemetryShowMemory: boolean;
    telemetryShowDisk: boolean;
    telemetryShowGpu: boolean;
    telemetryShowTemperature: boolean;
    allowExplicitContent: boolean;
  };
  onUpdateSetting: (key: string, value: string | boolean) => void;
}

type SettingsTab = 'user' | 'comfy' | 'keybinding' | 'extension' | 'about' | 'modusnap';

type FlatComfyEntry = {
  key: string;
  group: string;
  label: string;
  value: unknown;
  kind: 'string' | 'number' | 'boolean' | 'null' | 'json';
};

type ComfySettingCatalog = Record<string, {
  id?: string;
  name?: string;
  category?: string[];
  type?: string;
  defaultValue?: unknown;
  tooltip?: string;
  options?: unknown[];
  experimental?: boolean;
}>;

type CatalogOption = {
  label: string;
  value: string | number | boolean;
};

function deriveGroupAndLabel(key: string, catalog?: ComfySettingCatalog) {
  const meta = catalog?.[key];
  if (meta) {
    const category = Array.isArray(meta.category) ? meta.category : [];
    return {
      group: category[0] || 'Comfy',
      label: meta.name || category.slice(1).join(' / ') || key,
    };
  }
  const parts = key.split('.');
  if (parts.length >= 3 && parts[0] === 'Comfy') {
    return {
      group: parts[1] || 'Comfy',
      label: parts.slice(2).join(' / '),
    };
  }
  if (parts.length === 2) {
    return {
      group: parts[0] || 'misc',
      label: parts[1] || key,
    };
  }
  if (parts.length > 2) {
    return {
      group: parts[0] || 'misc',
      label: parts.slice(1).join(' / '),
    };
  }
  return { group: 'misc', label: key };
}

function flattenComfySettings(input: unknown, prefix = '', catalog?: ComfySettingCatalog): FlatComfyEntry[] {
  if (!input || typeof input !== 'object') return [];
  const out: FlatComfyEntry[] = [];

  const walk = (obj: any, path: string) => {
    if (!obj || typeof obj !== 'object') return;
    for (const [k, v] of Object.entries(obj)) {
      const key = path ? `${path}.${k}` : k;
      const meta = deriveGroupAndLabel(key, catalog);
      if (v === null) {
        out.push({ key, group: meta.group, label: meta.label, value: null, kind: 'null' });
      } else if (typeof v === 'string') {
        out.push({ key, group: meta.group, label: meta.label, value: v, kind: 'string' });
      } else if (typeof v === 'number') {
        out.push({ key, group: meta.group, label: meta.label, value: v, kind: 'number' });
      } else if (typeof v === 'boolean') {
        out.push({ key, group: meta.group, label: meta.label, value: v, kind: 'boolean' });
      } else if (Array.isArray(v)) {
        out.push({ key, group: meta.group, label: meta.label, value: v, kind: 'json' });
      } else if (typeof v === 'object') {
        walk(v, key);
      } else {
        out.push({ key, group: meta.group, label: meta.label, value: v, kind: 'json' });
      }
    }
  };

  walk(input, prefix);
  return out;
}

function parseCatalogOptions(options: unknown): CatalogOption[] {
  if (!Array.isArray(options)) return [];
  const mapped = options
    .map((opt) => {
      if (opt && typeof opt === 'object') {
        const record = opt as Record<string, unknown>;
        const value = record.value;
        const text = record.text;
        if (
          typeof value === 'string' ||
          typeof value === 'number' ||
          typeof value === 'boolean'
        ) {
          return {
            label: typeof text === 'string' && text.trim().length > 0 ? text : String(value),
            value,
          };
        }
      }
      if (
        typeof opt === 'string' ||
        typeof opt === 'number' ||
        typeof opt === 'boolean'
      ) {
        return { label: String(opt), value: opt };
      }
      return null;
    })
    .filter((opt): opt is CatalogOption => Boolean(opt));
  return mapped;
}

export default function SettingsModal({ onClose, settings, onUpdateSetting }: SettingsModalProps) {
  const [activeTab, setActiveTab] = useState<SettingsTab>('user');
  const [sysStats, setSysStats] = useState<any>(null);
  const [activeKeys, setActiveKeys] = useState<Array<{ id: string; label: string; createdAt: string; maskedKey: string }>>([]);
  const [generatedKey, setGeneratedKey] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savingSettings, setSavingSettings] = useState(false);
  const [savingComfySettings, setSavingComfySettings] = useState(false);
  const [modelsRootInput, setModelsRootInput] = useState(settings.modelsRoot || '');
  const [huggingFaceTokenInput, setHuggingFaceTokenInput] = useState(settings.huggingFaceToken || '');
  const [civitaiApiKeyInput, setCivitaiApiKeyInput] = useState(settings.civitaiApiKey || '');
  const [modusnapUsernameInput, setModusnapUsernameInput] = useState(settings.modusnapUsername || '');
  const [modusnapPasswordInput, setModusnapPasswordInput] = useState(settings.modusnapPassword || '');
  const [comfyuiUsernameInput, setComfyuiUsernameInput] = useState(settings.comfyuiUsername || '');
  const [comfyuiPasswordInput, setComfyuiPasswordInput] = useState(settings.comfyuiPassword || '');
  const [settingsMeta, setSettingsMeta] = useState<{
    modelsRootExists?: boolean;
    huggingFaceTokenMasked?: string;
    civitaiApiKeyMasked?: string;
    modusnapPasswordMasked?: string;
    comfyuiPasswordMasked?: string;
  }>({});

  const [comfyRawSettings, setComfyRawSettings] = useState<Record<string, any>>({});
  const [comfyCatalog, setComfyCatalog] = useState<ComfySettingCatalog>({});
  const [comfySearch, setComfySearch] = useState('');
  const [activeComfyGroup, setActiveComfyGroup] = useState('all');
  const [loadingComfySettings, setLoadingComfySettings] = useState(false);

  const loadKeys = async () => {
    try {
      const res = await fetch('/api/engine/keys', { cache: 'no-store' });
      const payload = await res.json().catch(() => ({}));
      if (res.ok && payload?.ok) {
        setActiveKeys(Array.isArray(payload.keys) ? payload.keys : []);
        setError(null);
      }
    } catch {
      setError('Unable to load API keys.');
    }
  };

  const loadComfySettings = async () => {
    setLoadingComfySettings(true);
    try {
      const res = await fetch('/api/backend/comfy-settings', { cache: 'no-store' });
      const payload = await res.json().catch(() => ({}));
      if (res.ok && payload?.ok && payload.settings && typeof payload.settings === 'object') {
        setComfyRawSettings(payload.settings);
        if (payload?.catalog && typeof payload.catalog === 'object') {
          setComfyCatalog(payload.catalog as ComfySettingCatalog);
        }
        setError(null);
        await SettingsService.hydrate({ force: true });
      } else {
        setError(payload?.error || `Comfy settings request failed (${res.status})`);
      }
    } catch (err: any) {
      setError(err?.message || 'Unable to load Comfy settings from backend.');
    } finally {
      setLoadingComfySettings(false);
      window.dispatchEvent(new CustomEvent('comfy-settings-updated'));
    }
  };

  useEffect(() => {
    loadKeys();
    loadComfySettings();
    fetch('/api/backend/system-stats', { cache: 'no-store' })
      .then(r => r.json()).then(d => setSysStats(d?.data || d)).catch(() => { });
  }, []);

  useEffect(() => {
    setModelsRootInput(settings.modelsRoot || '');
    setHuggingFaceTokenInput(settings.huggingFaceToken || '');
    setCivitaiApiKeyInput(settings.civitaiApiKey || '');
    setModusnapUsernameInput(settings.modusnapUsername || '');
    setModusnapPasswordInput(settings.modusnapPassword || '');
    setComfyuiUsernameInput(settings.comfyuiUsername || '');
    setComfyuiPasswordInput(settings.comfyuiPassword || '');
  }, [settings.modelsRoot, settings.huggingFaceToken, settings.civitaiApiKey, settings.modusnapUsername, settings.modusnapPassword, settings.comfyuiUsername, settings.comfyuiPassword]);

  const loadBackendSettings = async () => {
    try {
      const res = await fetch('/api/settings', { cache: 'no-store' });
      const payload = await res.json().catch(() => ({}));
      if (res.ok && payload?.ok && payload.settings) {
        const s = payload.settings;
        if (typeof s.modelsRoot === 'string') {
          setModelsRootInput(s.modelsRoot);
          onUpdateSetting('modelsRoot', s.modelsRoot);
        }
        if (typeof s.showTelemetryOverlay === 'boolean') onUpdateSetting('showTelemetryOverlay', s.showTelemetryOverlay);
        if (typeof s.telemetryShowCpu === 'boolean') onUpdateSetting('telemetryShowCpu', s.telemetryShowCpu);
        if (typeof s.telemetryShowMemory === 'boolean') onUpdateSetting('telemetryShowMemory', s.telemetryShowMemory);
        if (typeof s.telemetryShowDisk === 'boolean') onUpdateSetting('telemetryShowDisk', s.telemetryShowDisk);
        if (typeof s.telemetryShowGpu === 'boolean') onUpdateSetting('telemetryShowGpu', s.telemetryShowGpu);
        if (typeof s.telemetryShowTemperature === 'boolean') onUpdateSetting('telemetryShowTemperature', s.telemetryShowTemperature);
        if (typeof s.allowExplicitContent === 'boolean') onUpdateSetting('allowExplicitContent', s.allowExplicitContent);
        setModusnapUsernameInput(String(s.modusnapUsername || ''));
        setComfyuiUsernameInput(String(s.comfyuiUsername || ''));
        setSettingsMeta({
          modelsRootExists: Boolean(s.modelsRootExists),
          huggingFaceTokenMasked: String(s.huggingFaceTokenMasked || ''),
          civitaiApiKeyMasked: String(s.civitaiApiKeyMasked || ''),
          modusnapPasswordMasked: String(s.modusnapPasswordMasked || ''),
          comfyuiPasswordMasked: String(s.comfyuiPasswordMasked || ''),
        });
      }
    } catch {
      setError('Unable to load backend settings.');
    }
  };

  useEffect(() => {
    loadBackendSettings();
  }, []);

  useEffect(() => {
    if (activeTab !== 'comfy') return;
    if (Object.keys(comfyRawSettings).length > 0) return;
    loadComfySettings();
  }, [activeTab, comfyRawSettings]);

  const saveBackendSettings = async () => {
    setSavingSettings(true);
    try {
      const res = await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          settings: {
            modelsRoot: modelsRootInput,
            huggingFaceToken: huggingFaceTokenInput,
            civitaiApiKey: civitaiApiKeyInput,
            modusnapUsername: modusnapUsernameInput,
            modusnapPassword: modusnapPasswordInput,
            comfyuiUsername: comfyuiUsernameInput,
            comfyuiPassword: comfyuiPasswordInput,
            showTelemetryOverlay: settings.showTelemetryOverlay,
            telemetryShowCpu: settings.telemetryShowCpu,
            telemetryShowMemory: settings.telemetryShowMemory,
            telemetryShowDisk: settings.telemetryShowDisk,
            telemetryShowGpu: settings.telemetryShowGpu,
            telemetryShowTemperature: settings.telemetryShowTemperature,
            allowExplicitContent: settings.allowExplicitContent,
          },
        }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok || !payload?.ok) {
        setError(payload?.error || 'Failed to save settings.');
        return;
      }
      onUpdateSetting('modelsRoot', modelsRootInput);
      onUpdateSetting('huggingFaceToken', huggingFaceTokenInput);
      onUpdateSetting('civitaiApiKey', civitaiApiKeyInput);
      onUpdateSetting('modusnapUsername', modusnapUsernameInput);
      onUpdateSetting('modusnapPassword', modusnapPasswordInput);
      onUpdateSetting('comfyuiUsername', comfyuiUsernameInput);
      onUpdateSetting('comfyuiPassword', comfyuiPasswordInput);
      if (typeof payload?.settings?.showTelemetryOverlay === 'boolean') onUpdateSetting('showTelemetryOverlay', payload.settings.showTelemetryOverlay);
      if (typeof payload?.settings?.telemetryShowCpu === 'boolean') onUpdateSetting('telemetryShowCpu', payload.settings.telemetryShowCpu);
      if (typeof payload?.settings?.telemetryShowMemory === 'boolean') onUpdateSetting('telemetryShowMemory', payload.settings.telemetryShowMemory);
      if (typeof payload?.settings?.telemetryShowDisk === 'boolean') onUpdateSetting('telemetryShowDisk', payload.settings.telemetryShowDisk);
      if (typeof payload?.settings?.telemetryShowGpu === 'boolean') onUpdateSetting('telemetryShowGpu', payload.settings.telemetryShowGpu);
      if (typeof payload?.settings?.telemetryShowTemperature === 'boolean') onUpdateSetting('telemetryShowTemperature', payload.settings.telemetryShowTemperature);
      if (typeof payload?.settings?.allowExplicitContent === 'boolean') onUpdateSetting('allowExplicitContent', payload.settings.allowExplicitContent);
      setSettingsMeta({
        modelsRootExists: Boolean(payload?.settings?.modelsRootExists),
        huggingFaceTokenMasked: String(payload?.settings?.huggingFaceTokenMasked || ''),
        civitaiApiKeyMasked: String(payload?.settings?.civitaiApiKeyMasked || ''),
        modusnapPasswordMasked: String(payload?.settings?.modusnapPasswordMasked || ''),
        comfyuiPasswordMasked: String(payload?.settings?.comfyuiPasswordMasked || ''),
      });
      await SettingsService.hydrate({ force: true });
      window.dispatchEvent(new CustomEvent('modusnap-settings-updated'));
      setError('Settings saved.');
    } finally {
      setSavingSettings(false);
    }
  };

  const saveComfySettings = async () => {
    setSavingComfySettings(true);
    try {
      const res = await fetch('/api/backend/comfy-settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(comfyRawSettings),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok || !payload?.ok) {
        setError(payload?.error || 'Failed to save ComfyUI settings');
        return;
      }
      await SettingsService.hydrate({ force: true });
      await loadComfySettings();
      setError('ComfyUI settings saved.');
      window.dispatchEvent(new CustomEvent('comfy-settings-updated'));
    } finally {
      setSavingComfySettings(false);
    }
  };

  const createKey = async () => {
    setBusy(true);
    try {
      const res = await fetch('/api/engine/keys', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'create', label: 'ComfyUI Custom Manager' }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok || !payload?.ok) {
        setError(payload?.error || 'Failed to create API key.');
        return;
      }
      setGeneratedKey(payload.apiKey || null);
      setError(null);
      await loadKeys();
    } finally {
      setBusy(false);
    }
  };

  const copyText = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setError('Copied to clipboard.');
    } catch {
      setError('Copy failed. Please copy manually.');
    }
  };

  const openBrowserSignIn = (target: 'comfy' | 'modusnap') => {
    const coreBase = process.env.NEXT_PUBLIC_CORE_APP_URL || 'http://localhost:3000';
    const url = target === 'comfy'
      ? `${coreBase}/login?provider=comfyui`
      : `${coreBase}/login?provider=modusnap`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const comfyEntries = useMemo(() => flattenComfySettings(comfyRawSettings, '', comfyCatalog), [comfyRawSettings, comfyCatalog]);
  const comfyGroups = useMemo(() => {
    const groups = Array.from(new Set(comfyEntries.map((entry) => entry.group))).sort((a, b) => a.localeCompare(b));
    return ['all', ...groups];
  }, [comfyEntries]);

  const filteredComfyEntries = useMemo(() => {
    const q = comfySearch.trim().toLowerCase();
    return comfyEntries.filter((entry) => {
      if (activeComfyGroup !== 'all' && entry.group !== activeComfyGroup) return false;
      if (!q) return true;
      return entry.key.toLowerCase().includes(q) || String(entry.value ?? '').toLowerCase().includes(q);
    });
  }, [comfyEntries, activeComfyGroup, comfySearch]);

  const updateComfyEntry = (dotKey: string, value: any) => {
    setComfyRawSettings((prev) => {
      const next = structuredClone(prev || {});
      if (Object.prototype.hasOwnProperty.call(next, dotKey)) {
        next[dotKey] = value;
        return next;
      }
      const parts = dotKey.split('.');
      let cursor: any = next;
      for (let i = 0; i < parts.length - 1; i++) {
        const part = parts[i];
        if (!part) continue;
        if (typeof cursor[part] !== 'object' || cursor[part] === null) cursor[part] = {};
        cursor = cursor[part];
      }
      const leaf = parts[parts.length - 1];
      if (leaf) cursor[leaf] = value;
      return next;
    });
  };

  const updateComfyJsonEntry = (dotKey: string, value: string) => {
    try {
      const parsed = JSON.parse(value);
      updateComfyEntry(dotKey, parsed);
      setError(null);
    } catch {
      setError(`Invalid JSON for ${dotKey}`);
    }
  };

  const castCatalogValue = (
    rawValue: string,
    kind: FlatComfyEntry['kind'],
    meta?: ComfySettingCatalog[string]
  ) => {
    if (meta?.type === 'boolean' || kind === 'boolean') return rawValue === 'true';
    if (meta?.type === 'number' || kind === 'number') {
      const asNum = Number(rawValue);
      return Number.isNaN(asNum) ? 0 : asNum;
    }
    return rawValue;
  };

  const renderComfyTab = () => (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-semibold text-gray-200">ComfyUI Login</div>
          <div className="text-xs text-gray-500">Use browser sign-in flow from Modusnap app auth.</div>
        </div>
        <button onClick={() => openBrowserSignIn('comfy')} className="px-3 py-1.5 rounded-lg border border-blue-500/30 bg-blue-500/15 text-blue-200 text-xs inline-flex items-center gap-1">
          <Globe className="w-3.5 h-3.5" /> Open ComfyUI Sign In
        </button>
      </div>

      <div className="grid grid-cols-[220px_1fr] gap-4 h-[62vh] min-h-[460px] max-h-[700px] overflow-hidden">
        <div className="rounded-xl border border-white/10 bg-black/30 p-3 space-y-3 overflow-hidden flex flex-col">
          <div className="relative">
            <Search className="w-4 h-4 absolute text-gray-500 left-3 top-1/2 -translate-y-1/2" />
            <input value={comfySearch} onChange={(e) => setComfySearch(e.target.value)} placeholder="Search settings..." className="w-full bg-black/50 border border-white/10 rounded-lg py-2 pl-9 pr-2 text-sm text-gray-200" />
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar space-y-1 min-h-0">
            {comfyGroups.map((group) => (
              <button key={group} onClick={() => setActiveComfyGroup(group)} className={`w-full text-left px-2 py-1.5 rounded text-sm ${activeComfyGroup === group ? 'bg-white/10 text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}>
                {group === 'all' ? 'All' : group}
              </button>
            ))}
          </div>
          <button
            onClick={async () => {
              await loadComfySettings();
              window.dispatchEvent(new CustomEvent('modusnap-refresh-backend-caches'));
            }}
            className="w-full px-2 py-1.5 rounded-md border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10 text-xs inline-flex items-center justify-center gap-1"
          >
            <RefreshCcw className="w-3 h-3" /> Refresh from Backend
          </button>
        </div>

        <div className="rounded-xl border border-white/10 bg-black/25 p-3 overflow-y-auto custom-scrollbar space-y-2 h-full min-h-0">
          {loadingComfySettings ? (
            <div className="text-sm text-gray-500">Loading ComfyUI settings from backend...</div>
          ) : filteredComfyEntries.length === 0 ? (
            <div className="text-sm text-gray-500">No ComfyUI settings found from backend.</div>
          ) : (
            filteredComfyEntries.map((entry) => {
              const meta = comfyCatalog[entry.key];
              const options = parseCatalogOptions(meta?.options);
              return (
                <div key={entry.key} className="rounded-lg border border-white/10 bg-black/30 p-2">
                  <div className="text-xs text-gray-100 mb-1">{entry.label}</div>
                  <div className="text-[11px] text-gray-500 mb-1">{entry.key}</div>
                  {options.length > 0 ? (
                    <select
                      value={entry.value === null ? '' : String(entry.value)}
                      onChange={(e) => updateComfyEntry(entry.key, castCatalogValue(e.target.value, entry.kind, meta))}
                      className="w-full bg-black/50 border border-white/10 rounded-md px-2 py-1 text-sm text-gray-200"
                    >
                      {options.map((opt) => (
                        <option key={`${entry.key}-${String(opt.value)}`} value={String(opt.value)}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  ) : entry.kind === 'boolean' ? (
                    <label className="flex items-center justify-between text-sm text-gray-200">
                      <span>{entry.value ? 'Enabled' : 'Disabled'}</span>
                      <input type="checkbox" checked={Boolean(entry.value)} onChange={(e) => updateComfyEntry(entry.key, e.target.checked)} />
                    </label>
                  ) : entry.kind === 'number' ? (
                    <input type="number" value={Number(entry.value)} onChange={(e) => updateComfyEntry(entry.key, Number(e.target.value))} className="w-full bg-black/50 border border-white/10 rounded-md px-2 py-1 text-sm text-gray-200" />
                  ) : entry.kind === 'json' ? (
                    <textarea
                      value={JSON.stringify(entry.value, null, 2)}
                      onChange={(e) => updateComfyJsonEntry(entry.key, e.target.value)}
                      className="w-full min-h-[94px] bg-black/50 border border-white/10 rounded-md px-2 py-1 text-xs text-gray-200 font-mono"
                    />
                  ) : (
                    <input type="text" value={entry.value === null ? '' : String(entry.value)} onChange={(e) => updateComfyEntry(entry.key, e.target.value)} className="w-full bg-black/50 border border-white/10 rounded-md px-2 py-1 text-sm text-gray-200" />
                  )}
                </div>
              );
            })
          )}
          <div className="pt-2 flex justify-end">
            <button onClick={saveComfySettings} disabled={savingComfySettings} className="px-3 py-2 rounded-lg text-xs font-semibold bg-blue-500/20 border border-blue-500/30 text-blue-200 hover:bg-blue-500/30 disabled:opacity-50">
              {savingComfySettings ? 'Saving Comfy settings...' : 'Save ComfyUI Settings'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderModusnapTab = () => (
    <div className="h-[62vh] min-h-[460px] max-h-[700px] flex flex-col rounded-xl border border-white/10 bg-black/25">
      <div className="px-4 py-3 border-b border-white/10 bg-black/30 text-xs text-gray-400 uppercase tracking-wider">
        Modusnap Settings
      </div>
      <div className="flex-1 overflow-y-auto overflow-x-visible custom-scrollbar p-4 space-y-6">
        <div className="space-y-3">
          <div className="text-sm font-semibold text-gray-200">Modusnap Login</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input type="text" value={modusnapUsernameInput} onChange={(e) => setModusnapUsernameInput(e.target.value)} placeholder="Modusnap username" className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-purple-500" />
            <input type="password" value={modusnapPasswordInput} onChange={(e) => setModusnapPasswordInput(e.target.value)} placeholder="Modusnap password" className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-purple-500" />
          </div>
          <div className="flex items-center justify-between">
            <label className="flex items-center space-x-2 text-sm text-gray-300">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>Allow 18+ explicit Civitai content</span>
              <input type="checkbox" checked={settings.allowExplicitContent} onChange={(e) => onUpdateSetting('allowExplicitContent', e.target.checked)} />
            </label>
            <button onClick={() => openBrowserSignIn('modusnap')} className="px-3 py-1.5 rounded-lg border border-purple-500/30 bg-purple-500/15 text-purple-200 text-xs inline-flex items-center gap-1">
              <Globe className="w-3.5 h-3.5" /> Open Modusnap Sign In
            </button>
          </div>
        </div>

        <div className="space-y-3 pt-2 border-t border-white/10">
          <div className="text-sm font-semibold text-gray-200">Canvas Preferences</div>
          <div className="space-y-2">
            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/30 p-3 text-sm text-gray-300"><span className="inline-flex items-center gap-2"><Grid className="w-4 h-4 text-gray-500" />Snap to Grid</span><input type="checkbox" checked={settings.snapToGrid} onChange={(e) => onUpdateSetting('snapToGrid', e.target.checked)} /></div>
            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/30 p-3 text-sm text-gray-300"><span className="inline-flex items-center gap-2"><Layout className="w-4 h-4 text-gray-500" />Show Minimap</span><input type="checkbox" checked={settings.showMiniMap} onChange={(e) => onUpdateSetting('showMiniMap', e.target.checked)} /></div>
          </div>
        </div>

        <div className="space-y-3 pt-2 border-t border-white/10">
          <div className="text-sm font-semibold text-gray-200">Hardware Overlay</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <label className="flex items-center justify-between rounded-xl border border-white/10 bg-black/30 p-3 text-sm text-gray-300"><span>Enable Overlay</span><input type="checkbox" checked={settings.showTelemetryOverlay} onChange={(e) => onUpdateSetting('showTelemetryOverlay', e.target.checked)} /></label>
            <label className="flex items-center justify-between rounded-xl border border-white/10 bg-black/30 p-3 text-sm text-gray-300"><span>CPU Usage</span><input type="checkbox" checked={settings.telemetryShowCpu} onChange={(e) => onUpdateSetting('telemetryShowCpu', e.target.checked)} /></label>
            <label className="flex items-center justify-between rounded-xl border border-white/10 bg-black/30 p-3 text-sm text-gray-300"><span>Memory Usage</span><input type="checkbox" checked={settings.telemetryShowMemory} onChange={(e) => onUpdateSetting('telemetryShowMemory', e.target.checked)} /></label>
            <label className="flex items-center justify-between rounded-xl border border-white/10 bg-black/30 p-3 text-sm text-gray-300"><span>Disk Space</span><input type="checkbox" checked={settings.telemetryShowDisk} onChange={(e) => onUpdateSetting('telemetryShowDisk', e.target.checked)} /></label>
            <label className="flex items-center justify-between rounded-xl border border-white/10 bg-black/30 p-3 text-sm text-gray-300"><span>GPU Usage</span><input type="checkbox" checked={settings.telemetryShowGpu} onChange={(e) => onUpdateSetting('telemetryShowGpu', e.target.checked)} /></label>
            <label className="flex items-center justify-between rounded-xl border border-white/10 bg-black/30 p-3 text-sm text-gray-300"><span>Temperature</span><input type="checkbox" checked={settings.telemetryShowTemperature} onChange={(e) => onUpdateSetting('telemetryShowTemperature', e.target.checked)} /></label>
          </div>
        </div>

        <div className="space-y-3 pt-2 border-t border-white/10">
          <div className="text-sm text-gray-300">Model Storage Location (any drive)</div>
          <input type="text" value={modelsRootInput} onChange={(e) => setModelsRootInput(e.target.value)} placeholder="/mnt/data/models or D:\\Models" className="w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-purple-500" />
          <div className="text-[11px] text-gray-500">{settingsMeta.modelsRootExists ? 'Path exists and is active.' : 'Path will be created if it does not exist.'}</div>
        </div>

        <div className="space-y-3 pt-2 border-t border-white/10">
          <div className="text-sm text-gray-300">Hugging Face API Token</div>
          <input type="password" value={huggingFaceTokenInput} onChange={(e) => setHuggingFaceTokenInput(e.target.value)} placeholder="hf_..." className="w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-cyan-500" />
          {settingsMeta.huggingFaceTokenMasked ? <div className="text-[11px] text-gray-500">Saved token: {settingsMeta.huggingFaceTokenMasked}</div> : null}
          <div className="text-sm text-gray-300">Civitai API Key</div>
          <input type="password" value={civitaiApiKeyInput} onChange={(e) => setCivitaiApiKeyInput(e.target.value)} placeholder="civitai key" className="w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-emerald-500" />
          {settingsMeta.civitaiApiKeyMasked ? <div className="text-[11px] text-gray-500">Saved key: {settingsMeta.civitaiApiKeyMasked}</div> : null}
        </div>

        <div className="space-y-3 pt-2 border-t border-white/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 text-sm text-gray-300"><KeyRound className="w-4 h-4 text-blue-400" /><span>Engine API Key</span></div>
            <button onClick={loadKeys} className="px-2 py-1 rounded-md border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10 text-xs inline-flex items-center gap-1"><RefreshCcw className="w-3 h-3" />Refresh</button>
          </div>
          <div className="rounded-xl border border-white/10 bg-black/30 p-3 space-y-2">
            <button onClick={createKey} disabled={busy} className="px-3 py-2 rounded-lg text-xs font-semibold bg-blue-500/20 border border-blue-500/30 text-blue-300 hover:bg-blue-500/30 disabled:opacity-50">{busy ? 'Creating...' : 'Create API Key'}</button>
            {generatedKey && (
              <div className="rounded-lg border border-green-500/20 bg-green-500/10 p-2 text-xs text-green-200">
                <div className="font-semibold mb-1">New key (copy now):</div>
                <div className="font-mono break-all">{generatedKey}</div>
                <button onClick={() => copyText(generatedKey)} className="mt-2 px-2 py-1 rounded-md border border-green-400/30 bg-green-500/20 text-green-100 hover:bg-green-500/30 inline-flex items-center gap-1"><Copy className="w-3 h-3" />Copy Key</button>
              </div>
            )}
            <div className="text-xs text-gray-400">Active keys: {activeKeys.length}</div>
          </div>
        </div>
      </div>
    </div>
  );

  /* ── Tab-mapping for 8188-matching sidebar ───────────────────────── */
  const settingsTabs: Array<{ id: SettingsTab; label: string; icon: any; dividerAfter?: boolean }> = [
    { id: 'user', label: 'User', icon: User },
    { id: 'comfy', label: 'ComfyUI', icon: SlidersHorizontal, dividerAfter: true },
    { id: 'keybinding', label: 'Keybinding', icon: Keyboard },
    { id: 'extension', label: 'Extension', icon: Puzzle },
    { id: 'about', label: 'About', icon: Info, dividerAfter: true },
    { id: 'modusnap', label: 'Modusnap', icon: ShieldCheck },
  ];

  /* Group comfy entries by their tab category for targeted rendering */
  const comfyEntriesForTab = useMemo(() => {
    const tabMap: Record<string, string[]> = {
      comfy: ['Comfy', 'Nodes 2.0', 'API Nodes', 'Dev Mode', 'Edit Token Weight', 'Execution', 'Graph', 'Queue', 'Logging'],
      litegraph: ['LiteGraph', 'Lite Graph'],
      appearance: ['Appearance', 'Color', 'Font', 'Theme', 'UI'],
      maskeditor: ['Mask Editor', 'MaskEditor'],
      '3d': ['3D', '3d'],
    };
    return (tabId: SettingsTab): typeof filteredComfyEntries => {
      const groups = tabMap[tabId];
      if (!groups) return [];
      const q = comfySearch.trim().toLowerCase();
      return comfyEntries.filter(e => {
        if (!groups.some(g => e.group.toLowerCase() === g.toLowerCase() || e.key.toLowerCase().startsWith(g.toLowerCase()))) return false;
        if (!q) return true;
        return e.key.toLowerCase().includes(q) || String(e.value ?? '').toLowerCase().includes(q);
      });
    };
  }, [comfyEntries, comfySearch]);

  /* Render a settings grid for a specific tab category */
  const renderComfyEntriesGrid = (entries: typeof filteredComfyEntries) => (
    <div className="space-y-3">
      {entries.length === 0 ? (
        <div className="text-sm text-gray-500 py-8 text-center">No settings found in this category.</div>
      ) : entries.map(entry => {
        const meta = comfyCatalog[entry.key];
        const options = parseCatalogOptions(meta?.options);
        return (
          <div key={entry.key} className="rounded-lg border border-white/10 bg-black/30 p-3">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-200">{entry.label}</div>
                {meta?.tooltip && <div className="text-xs text-gray-500 mt-0.5">{meta.tooltip}</div>}
              </div>
              <div className="shrink-0 w-48">
                {options.length > 0 ? (
                  <select value={entry.value === null ? '' : String(entry.value)} onChange={(e) => updateComfyEntry(entry.key, castCatalogValue(e.target.value, entry.kind, meta))} className="w-full bg-black/50 border border-white/10 rounded-md px-2 py-1.5 text-sm text-gray-200">
                    {options.map(opt => <option key={`${entry.key}-${String(opt.value)}`} value={String(opt.value)}>{opt.label}</option>)}
                  </select>
                ) : entry.kind === 'boolean' ? (
                  <button onClick={() => updateComfyEntry(entry.key, !entry.value)} className={`relative w-11 h-6 rounded-full transition-all ${entry.value ? 'bg-blue-500' : 'bg-gray-600'}`}>
                    <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${entry.value ? 'left-[22px]' : 'left-0.5'}`} />
                  </button>
                ) : entry.kind === 'number' ? (
                  <input type="number" value={Number(entry.value)} onChange={(e) => updateComfyEntry(entry.key, Number(e.target.value))} className="w-full bg-black/50 border border-white/10 rounded-md px-2 py-1.5 text-sm text-gray-200" />
                ) : (
                  <input type="text" value={entry.value === null ? '' : String(entry.value)} onChange={(e) => updateComfyEntry(entry.key, e.target.value)} className="w-full bg-black/50 border border-white/10 rounded-md px-2 py-1.5 text-sm text-gray-200" />
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  /* ── Tab content renderers ──────────────────────────────────────── */
  const renderUserTab = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-white">My Account Settings</h3>
      <p className="text-sm text-gray-400">Log in to your account</p>
      <button onClick={() => openBrowserSignIn('comfy')} className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold inline-flex items-center gap-2 transition-all">
        <User className="w-4 h-4" /> Sign In / Sign Up
      </button>
    </div>
  );

  const renderKeybindingTab = () => (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-white">Keyboard Shortcuts</h3>
      <div className="space-y-2">
        {[
          { keys: 'Space / Tab', desc: 'Open node search' },
          { keys: '⌘ + C', desc: 'Copy selected nodes' },
          { keys: '⌘ + V', desc: 'Paste nodes' },
          { keys: '⌘ + D', desc: 'Duplicate selected' },
          { keys: '⌘ + Z', desc: 'Undo' },
          { keys: '⌘ + ⇧ + Z', desc: 'Redo' },
          { keys: 'Delete / Backspace', desc: 'Delete selected' },
          { keys: 'B', desc: 'Bypass / Unbypass node' },
          { keys: 'M', desc: 'Mute / Unmute node' },
          { keys: 'F', desc: 'Fit view to selection' },
          { keys: '⌘ + S', desc: 'Save workflow' },
          { keys: '⌘ + Enter', desc: 'Queue prompt' },
        ].map(s => (
          <div key={s.keys} className="flex items-center justify-between rounded-lg border border-white/10 bg-black/30 px-4 py-2.5">
            <span className="text-sm text-gray-300">{s.desc}</span>
            <kbd className="px-2 py-1 rounded bg-white/10 text-xs font-mono text-gray-300 border border-white/10">{s.keys}</kbd>
          </div>
        ))}
      </div>
    </div>
  );

  const renderExtensionTab = () => (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-white">Installed Extensions</h3>
      <p className="text-sm text-gray-400">Extensions loaded by the ComfyUI backend:</p>
      <div className="rounded-lg border border-white/10 bg-black/30 p-4 text-sm text-gray-300">
        Use the ComfyUI Manager (Manage Extensions button in the top bar) to install, update, or remove extensions.
      </div>
    </div>
  );

  const renderAboutTab = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-white">About ComfyUI</h3>
      <div className="space-y-3 text-sm">
        <div className="flex justify-between border-b border-white/10 pb-2">
          <span className="text-gray-400">ComfyUI Version</span>
          <span className="text-white font-medium">{sysStats?.system?.comfyui_version || 'N/A'}</span>
        </div>
        <div className="flex justify-between border-b border-white/10 pb-2">
          <span className="text-gray-400">Frontend Version</span>
          <span className="text-white font-medium">{sysStats?.system?.required_frontend_version || 'N/A'}</span>
        </div>
        <div className="flex justify-between border-b border-white/10 pb-2">
          <span className="text-gray-400">Python Version</span>
          <span className="text-white font-medium text-xs">{sysStats?.system?.python_version?.split(' ')[0] || 'N/A'}</span>
        </div>
        <div className="flex justify-between border-b border-white/10 pb-2">
          <span className="text-gray-400">PyTorch Version</span>
          <span className="text-white font-medium">{sysStats?.system?.pytorch_version || 'N/A'}</span>
        </div>
        <div className="flex justify-between border-b border-white/10 pb-2">
          <span className="text-gray-400">OS</span>
          <span className="text-white font-medium">{sysStats?.system?.os || 'N/A'}</span>
        </div>
        <div className="flex justify-between border-b border-white/10 pb-2">
          <span className="text-gray-400">Device</span>
          <span className="text-white font-medium">{sysStats?.devices?.[0]?.name || 'N/A'} ({sysStats?.devices?.[0]?.type || ''})</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-400">Templates Version</span>
          <span className="text-white font-medium">{sysStats?.system?.installed_templates_version || 'N/A'}</span>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'user': return renderUserTab();
      case 'comfy': return renderComfyTab();
      case 'keybinding': return renderKeybindingTab();
      case 'extension': return renderExtensionTab();
      case 'about': return renderAboutTab();
      case 'modusnap': return renderModusnapTab();
      default: return null;
    }
  };

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-[#050510]/80 backdrop-blur-md">
      <div className="w-[1180px] max-w-[96vw] max-h-[92vh] border border-fuchsia-500/30 bg-gradient-to-b from-[#0a0f1a]/95 to-[#000000]/95 backdrop-blur-3xl shadow-[0_30px_100px_rgba(217,70,239,0.25),inset_0_1px_0_rgba(255,255,255,0.05)] rounded-3xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-fuchsia-500/20 bg-gradient-to-r from-fuchsia-900/30 via-transparent to-transparent">
          <h2 className="text-lg font-extrabold text-white flex items-center gap-3 drop-shadow-md"><Settings className="w-5 h-5 text-fuchsia-400 drop-shadow-[0_0_8px_rgba(217,70,239,0.8)]" /> Settings</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-black/40 hover:bg-fuchsia-900/60 border border-white/10 hover:border-fuchsia-500/60 text-gray-300 hover:text-white transition-all flex items-center justify-center"><X className="w-4 h-4" /></button>
        </div>

        <div className="grid grid-cols-[220px_1fr] min-h-[620px] max-h-[calc(92vh-120px)]">
          {/* ── Sidebar matching 8188 ── */}
          <div className="border-r border-fuchsia-500/10 p-3 space-y-1 bg-black/40 overflow-y-auto custom-scrollbar">
            <div className="relative mb-3">
              <Search className="w-4 h-4 absolute text-gray-500 left-3 top-1/2 -translate-y-1/2" />
              <input placeholder="Search Settings..." className="w-full bg-black/50 border border-white/10 rounded-lg py-2 pl-9 pr-3 text-sm text-gray-200" />
            </div>
            {settingsTabs.map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              const isModusnap = tab.id === 'modusnap';
              return (
                <div key={tab.id}>
                  <button
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-all flex items-center gap-3 ${isActive
                      ? isModusnap
                        ? 'bg-cyan-600/20 text-white border border-cyan-500/40'
                        : 'bg-blue-600/20 text-white border border-blue-500/40'
                      : 'border border-transparent text-gray-400 hover:text-white hover:bg-white/5'
                      }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                  {tab.dividerAfter && <div className="h-px bg-white/10 my-2" />}
                </div>
              );
            })}
          </div>

          <div className="flex flex-col min-h-0 h-full">
            <div className="flex-1 min-h-0 p-6 overflow-y-auto overflow-x-visible custom-scrollbar">
              {renderTabContent()}
              {error && <div className="mt-4 text-xs text-amber-300">{error}</div>}
            </div>
            <div className="sticky bottom-0 border-t border-fuchsia-500/20 bg-[#0A0A0A]/95 backdrop-blur px-6 py-4 flex items-center justify-end gap-3">
              {activeTab === 'modusnap' && (
                <button onClick={saveBackendSettings} disabled={savingSettings} className="px-5 py-2.5 rounded-xl text-xs font-bold bg-fuchsia-600 hover:bg-fuchsia-500 text-white hover:shadow-[0_0_20px_rgba(217,70,239,0.5)] transition-all disabled:opacity-50">
                  {savingSettings ? 'Saving...' : 'Save Modusnap Settings'}
                </button>
              )}
              <button onClick={onClose} className="px-6 py-2.5 bg-black/40 hover:bg-white/10 text-white text-xs font-bold rounded-xl transition-all border border-white/20">Done</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
