export type Palette = {
  background: string;
  canvas: string;
  card: string;
  cardHighlight: string;
  accent: string;
  accentDark: string;
  textHigh: string;
  textMedium: string;
  textMuted: string;
  border: string;
  success: string;
};

const darkPalette: Palette = {
  background: '#0f172a',
  canvas: '#0b1324',
  card: '#0d1b2a',
  cardHighlight: '#1d273b',
  accent: '#38bdf8',
  accentDark: '#0ea5e9',
  textHigh: '#f8fafc',
  textMedium: '#cbd5f5',
  textMuted: '#94a3b8',
  border: '#1e293b',
  success: '#22c55e',
};

const lightPalette: Palette = {
  background: '#f8fafc',
  canvas: '#e2e8f0',
  card: '#ffffff',
  cardHighlight: '#e0e7ff',
  accent: '#0284c7',
  accentDark: '#075985',
  textHigh: '#0f172a',
  textMedium: '#475569',
  textMuted: '#94a3b8',
  border: '#cbd5f5',
  success: '#16a34a',
};

export function getPalette(mode: 'dark' | 'light'): Palette {
  return mode === 'light' ? lightPalette : darkPalette;
}
