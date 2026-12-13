import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type ThemeMode = 'light' | 'dark';

export interface ThemePreset {
  id: string;
  name: string;
  primaryLight: string;
  primaryHoverLight: string;
  primaryDark: string;
  primaryHoverDark: string;
  foreground?: string;
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'cobalt',
    name: 'Cobalto Corporativo',
    primaryLight: '#1d4ed8',
    primaryHoverLight: '#1e40af',
    primaryDark: '#3b82f6',
    primaryHoverDark: '#60a5fa',
    foreground: '#ffffff',
  },
  {
    id: 'emerald',
    name: 'Esmeralda Mineral',
    primaryLight: '#047857',
    primaryHoverLight: '#065f46',
    primaryDark: '#10b981',
    primaryHoverDark: '#34d399',
    foreground: '#ffffff',
  },
  {
    id: 'amber',
    name: 'Âmbar Industrial',
    primaryLight: '#b45309',
    primaryHoverLight: '#92400e',
    primaryDark: '#f59e0b',
    primaryHoverDark: '#fbbf24',
    foreground: '#ffffff',
  },
  {
    id: 'crimson',
    name: 'Carmesim Editorial',
    primaryLight: '#be123c',
    primaryHoverLight: '#9f1239',
    primaryDark: '#f43f5e',
    primaryHoverDark: '#fb7185',
    foreground: '#ffffff',
  },
  {
    id: 'teal',
    name: 'Petróleo Técnico',
    primaryLight: '#0f766e',
    primaryHoverLight: '#115e59',
    primaryDark: '#14b8a6',
    primaryHoverDark: '#2dd4bf',
    foreground: '#ffffff',
  },
  {
    id: 'slate',
    name: 'Grafite Monocromo',
    primaryLight: '#0f172a',
    primaryHoverLight: '#1e293b',
    primaryDark: '#e2e8f0',
    primaryHoverDark: '#ffffff',
    foreground: '#ffffff',
  },
];

export interface ThemeTokensConfig {
  mode: ThemeMode;
  primaryColor: string;
  radiusBase: number; // px: 0 | 4 | 8 | 12
  density: 'compact' | 'comfortable';
  presetId: string;
}

interface ThemeContextValue {
  theme: ThemeTokensConfig;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
  setPreset: (presetId: string) => void;
  setPrimaryColor: (hex: string) => void;
  setRadiusBase: (px: number) => void;
  setDensity: (density: 'compact' | 'comfortable') => void;
  resetTheme: () => void;
  exportCssTokens: () => string;
}

const DEFAULT_THEME: ThemeTokensConfig = {
  mode: 'light',
  primaryColor: '#1d4ed8',
  radiusBase: 8,
  density: 'comfortable',
  presetId: 'cobalt',
};

const STORAGE_KEY = 'vertice-ui-theme-v1';

const ThemeContext = createContext<ThemeContextValue | null>(null);

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6 && clean.length !== 3) return `rgba(29, 78, 216, ${alpha})`;
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) {
    return `rgba(29, 78, 216, ${alpha})`;
  }
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function getContrastForeground(hex: string): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return '#ffffff';
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.62 ? '#0f172a' : '#ffffff';
}

function adjustHexBrightness(hex: string, amount: number): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return hex;
  const clamp = (n: number) => Math.max(0, Math.min(255, n));
  const r = clamp(parseInt(clean.slice(0, 2), 16) + amount);
  const g = clamp(parseInt(clean.slice(2, 4), 16) + amount);
  const b = clamp(parseInt(clean.slice(4, 6), 16) + amount);
  return `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

export interface ThemeProviderProps {
  children: React.ReactNode;
  defaultTheme?: Partial<ThemeTokensConfig>;
  persist?: boolean;
}

export function ThemeProvider({
  children,
  defaultTheme,
  persist = true,
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<ThemeTokensConfig>(() => {
    if (persist && typeof window !== 'undefined') {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved) {
          return { ...DEFAULT_THEME, ...defaultTheme, ...JSON.parse(saved) };
        }
      } catch {
        // Ignore storage errors
      }
    }
    return { ...DEFAULT_THEME, ...defaultTheme };
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme.mode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    const preset = THEME_PRESETS.find((p) => p.id === theme.presetId);
    const activePrimary = preset
      ? theme.mode === 'dark'
        ? preset.primaryDark
        : preset.primaryLight
      : theme.primaryColor;
    const activeHover = preset
      ? theme.mode === 'dark'
        ? preset.primaryHoverDark
        : preset.primaryHoverLight
      : adjustHexBrightness(theme.primaryColor, theme.mode === 'dark' ? 18 : -18);

    const fg = getContrastForeground(activePrimary);

    root.style.setProperty('--ui-primary', activePrimary);
    root.style.setProperty('--ui-primary-hover', activeHover);
    root.style.setProperty('--ui-primary-soft', hexToRgba(activePrimary, theme.mode === 'dark' ? 0.16 : 0.1));
    root.style.setProperty('--ui-primary-foreground', fg);
    root.style.setProperty('--ui-ring', activePrimary);
    root.style.setProperty('--ui-radius-base', `${theme.radiusBase}px`);

    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(theme));
      } catch {
        // Ignore storage errors
      }
    }

    // Sincroniza iframes de pré-visualização responsiva na mesma origem
    try {
      const frames = document.querySelectorAll('iframe[data-vertice-preview="true"]');
      frames.forEach((frame) => {
        const win = (frame as HTMLIFrameElement).contentWindow;
        win?.postMessage({ type: 'VERTICE_THEME_SYNC', theme }, '*');
      });
    } catch {
      // Ignore iframe sync errors
    }
  }, [theme, persist]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.data && event.data.type === 'VERTICE_THEME_SYNC' && event.data.theme) {
        setTheme(event.data.theme);
      }
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY && event.newValue) {
        try {
          setTheme(JSON.parse(event.newValue));
        } catch {
          // Ignore parse errors
        }
      }
    };
    window.addEventListener('message', onMessage);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener('message', onMessage);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const value = useMemo<ThemeContextValue>(() => {
    const setMode = (mode: ThemeMode) => setTheme((prev) => ({ ...prev, mode }));
    const toggleMode = () =>
      setTheme((prev) => ({ ...prev, mode: prev.mode === 'light' ? 'dark' : 'light' }));

    const setPreset = (presetId: string) => {
      const preset = THEME_PRESETS.find((p) => p.id === presetId);
      if (!preset) return;
      setTheme((prev) => ({
        ...prev,
        presetId,
        primaryColor: prev.mode === 'dark' ? preset.primaryDark : preset.primaryLight,
      }));
    };

    const setPrimaryColor = (hex: string) => {
      setTheme((prev) => ({ ...prev, presetId: 'custom', primaryColor: hex }));
    };

    const setRadiusBase = (radiusBase: number) => {
      setTheme((prev) => ({ ...prev, radiusBase }));
    };

    const setDensity = (density: 'compact' | 'comfortable') => {
      setTheme((prev) => ({ ...prev, density }));
    };

    const resetTheme = () => setTheme(DEFAULT_THEME);

    const exportCssTokens = () => {
      const preset = THEME_PRESETS.find((p) => p.id === theme.presetId);
      const lightPrimary = preset ? preset.primaryLight : theme.primaryColor;
      const lightHover = preset ? preset.primaryHoverLight : adjustHexBrightness(theme.primaryColor, -18);
      const darkPrimary = preset ? preset.primaryDark : adjustHexBrightness(theme.primaryColor, 24);
      const darkHover = preset ? preset.primaryHoverDark : adjustHexBrightness(theme.primaryColor, 42);

      return `:root {
  --ui-primary: ${lightPrimary};
  --ui-primary-hover: ${lightHover};
  --ui-primary-soft: ${hexToRgba(lightPrimary, 0.1)};
  --ui-primary-foreground: ${getContrastForeground(lightPrimary)};
  --ui-radius-base: ${theme.radiusBase}px;
  --ui-bg: #f8fafc;
  --ui-surface: #ffffff;
  --ui-text: #0f172a;
  --ui-border: #e2e8f0;
}

.dark {
  --ui-primary: ${darkPrimary};
  --ui-primary-hover: ${darkHover};
  --ui-primary-soft: ${hexToRgba(darkPrimary, 0.16)};
  --ui-primary-foreground: ${getContrastForeground(darkPrimary)};
  --ui-bg: #0b0f17;
  --ui-surface: #111827;
  --ui-text: #f8fafc;
  --ui-border: #1e293b;
}`;
    };

    return {
      theme,
      setMode,
      toggleMode,
      setPreset,
      setPrimaryColor,
      setRadiusBase,
      setDensity,
      resetTheme,
      exportCssTokens,
    };
  }, [theme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme deve ser usado dentro de um ThemeProvider');
  }
  return ctx;
}
