import React from 'react';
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
export declare const THEME_PRESETS: ThemePreset[];
export interface ThemeTokensConfig {
    mode: ThemeMode;
    primaryColor: string;
    radiusBase: number;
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
export interface ThemeProviderProps {
    children: React.ReactNode;
    defaultTheme?: Partial<ThemeTokensConfig>;
    persist?: boolean;
}
export declare function ThemeProvider({ children, defaultTheme, persist, }: ThemeProviderProps): React.JSX.Element;
export declare function useTheme(): ThemeContextValue;
export {};
//# sourceMappingURL=ThemeProvider.d.ts.map