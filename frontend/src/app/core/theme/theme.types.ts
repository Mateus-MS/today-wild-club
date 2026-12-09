export const THEMES = ['light', 'dark'] as const;
export type ThemeMode = (typeof THEMES)[number];