// settings-store.ts — Client-side localStorage for dynamic site settings

export interface SiteSettings {
  admin_email: string;
  admin_password?: string; // Optional so we don't accidentally leak it if not needed, but we'll use it for login check
  whatsapp: string;
  desa_name: string;
  address: string;
}

const SETTINGS_KEY = 'desa_settings';

const defaultSettings: SiteSettings = {
  admin_email: 'admin@desadigital.id',
  whatsapp: '628123456789',
  desa_name: 'Desa Sukalaksana',
  address: 'Jl. Raya Sukalaksana No. 1, Kec. Sukakarya, Kab. Bekasi, Jawa Barat 17630',
};

export function getSettings(): SiteSettings {
  if (typeof window === 'undefined') return defaultSettings;
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return defaultSettings;
    const parsed = JSON.parse(raw);
    return { ...defaultSettings, ...parsed }; // Merge with defaults
  } catch {
    return defaultSettings;
  }
}

export function saveSettings(settings: Partial<SiteSettings>): void {
  const current = getSettings();
  const updated = { ...current, ...settings };
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(updated));
}

export function getAdminPassword(): string {
  if (typeof window === 'undefined') return 'sukalaksana123';
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return 'sukalaksana123';
    const parsed = JSON.parse(raw);
    return parsed.admin_password || 'sukalaksana123';
  } catch {
    return 'sukalaksana123';
  }
}
