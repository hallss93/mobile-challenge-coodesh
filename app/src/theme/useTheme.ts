import { useColorScheme } from 'react-native';
import { getPalette, Palette } from './palette';

export function useTheme() {
  const mode = useColorScheme() ?? 'light';
  const palette: Palette = getPalette(mode === 'dark' ? 'dark' : 'light');
  return { palette, mode };
}
