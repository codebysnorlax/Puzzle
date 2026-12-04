/**
 * SettingsStore — Manages UI preferences and theme persistence in localStorage
 */
const SETTINGS_KEY = 'pixelcraft_pwa_settings';

const DEFAULT_SETTINGS = {
  theme: 'light', // 'light' | 'dark'
  sound: true,
  snapSensitivity: 'very-relaxed', // 'very-strict' (8px) through 'very-relaxed' (56px)
  lastDifficulty: 'normal',
  lastMode: 'normal',
  borderColor: '#ab988c',
  borderTransparent: false,
  hintCooldown: 4
};

export class SettingsStore {
  static getSettings() {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : { ...DEFAULT_SETTINGS };
    } catch (e) {
      console.warn('[SettingsStore] Failed to read settings from localStorage', e);
      return { ...DEFAULT_SETTINGS };
    }
  }

  static saveSettings(settings) {
    try {
      const current = this.getSettings();
      const updated = { ...current, ...settings };
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(updated));
      if (updated.theme) {
        this.applyTheme(updated.theme);
      }
      return updated;
    } catch (e) {
      console.warn('[SettingsStore] Failed to write settings to localStorage', e);
      return DEFAULT_SETTINGS;
    }
  }

  static applyTheme(theme) {
    const activeTheme = theme || this.getSettings().theme || 'light';
    const root = document.documentElement;
    root.setAttribute('data-theme', activeTheme);
    root.classList.toggle('dark', activeTheme === 'dark');
    root.classList.toggle('light', activeTheme !== 'dark');

    // Dynamically sync theme-color meta tag with browser URL bar & mobile status bar
    let metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (!metaThemeColor) {
      metaThemeColor = document.createElement('meta');
      metaThemeColor.name = 'theme-color';
      document.head.appendChild(metaThemeColor);
    }
    const color = activeTheme === 'dark' ? '#222324' : '#f8f4f1';
    metaThemeColor.setAttribute('content', color);

    return activeTheme;
  }

  static getSnapThreshold() {
    const settings = this.getSettings();
    switch (settings.snapSensitivity) {
      case 'very-strict': return 8;
      case 'strict': return 16;
      case 'normal': return 25;
      case 'relaxed': return 40;
      case 'very-relaxed':
      default: return 56;
    }
  }
}
