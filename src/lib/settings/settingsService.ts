import { settingsBridge, SettingValue } from './settingsBridge';

export const SettingsService = {
  hydrate: (options?: { force?: boolean }) => settingsBridge.hydrate(options),
  getSetting: (key: string) => settingsBridge.getSetting(key),
  setSetting: (key: string, value: SettingValue) => settingsBridge.setSetting(key, value),
  watchSetting: (key: string, cb: (value: SettingValue | undefined) => void) => settingsBridge.watchSetting(key, cb),
};
