import type { ColorSchemeName } from 'react-native';
import type { ThemePreference } from './types';

export interface AppTheme {
  bg: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  textMuted: string;
  border: string;
  primary: string;
  primaryText: string;
  tabBg: string;
  pillActive: string;
  badgeBg: string;
  badgeText: string;
  star: string;
  isDark: boolean;
}

export const LIGHT_THEME: AppTheme = {
  bg: '#F7F6F0',
  surface: '#FFFFFF',
  surfaceAlt: '#EFECE3',
  text: '#12392B',
  textMuted: '#4F635B',
  border: '#DCE2DD',
  primary: '#12392B',
  primaryText: '#FFFFFF',
  tabBg: '#FFFFFF',
  pillActive: '#E6F0EA',
  badgeBg: '#E6F0EA',
  badgeText: '#12392B',
  star: '#C98A00',
  isDark: false,
};

export const DARK_THEME: AppTheme = {
  bg: '#0E1512',
  surface: '#16211C',
  surfaceAlt: '#1E2C26',
  text: '#F2F5F3',
  textMuted: '#9FB0A8',
  border: '#2B3D35',
  primary: '#4BA67E',
  primaryText: '#08130E',
  tabBg: '#121C18',
  pillActive: '#21382E',
  badgeBg: '#21382E',
  badgeText: '#9FE0C2',
  star: '#F2BE38',
  isDark: true,
};

export function resolveTheme(
  preference: ThemePreference,
  systemScheme: ColorSchemeName,
): AppTheme {
  if (preference === 'dark') return DARK_THEME;
  if (preference === 'light') return LIGHT_THEME;
  return systemScheme === 'dark' ? DARK_THEME : LIGHT_THEME;
}