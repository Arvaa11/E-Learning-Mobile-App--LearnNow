import type { ThemePreference } from './types';

export interface AppTheme {
  mode: 'light' | 'dark';
  bg: string;
  surface: string;
  surfaceAlt: string;
  pillActive: string;
  text: string;
  textMuted: string;
  border: string;
  primary: string;
  primaryText: string;
  badgeBg: string;
  badgeText: string;
  star: string;
  tabBg: string;
}

export const LIGHT_THEME: AppTheme = {
  mode: 'light',
  bg: '#FFFFFF',
  surface: '#FFFFFF',
  surfaceAlt: '#F4FAF6',
  pillActive: '#DCFCE7',
  text: '#0F2419',
  textMuted: '#4F695B',
  border: '#CBE3D4',
  primary: '#15803D',
  primaryText: '#FFFFFF',
  badgeBg: '#DCFCE7',
  badgeText: '#14532D',
  star: '#0F2419',
  tabBg: '#F1FBF4',
};

export const DARK_THEME: AppTheme = {
  mode: 'dark',
  bg: '#09130E',
  surface: '#101F18',
  surfaceAlt: '#162B21',
  pillActive: '#173A29',
  text: '#ECFDF5',
  textMuted: '#9AC2AE',
  border: '#234233',
  primary: '#22C55E',
  primaryText: '#052E16',
  badgeBg: '#173A29',
  badgeText: '#86EFAC',
  star: '#ECFDF5',
  tabBg: '#0D1A13',
};

export function resolveTheme(
  preference: ThemePreference,
  systemScheme: 'light' | 'dark' | null | undefined,
): AppTheme {
  const effective = preference === 'system' ? (systemScheme ?? 'light') : preference;
  return effective === 'dark' ? DARK_THEME : LIGHT_THEME;
}