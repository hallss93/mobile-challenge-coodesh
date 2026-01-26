import { View, Text } from 'react-native';
import { useMemo } from 'react';
import { useTheme } from '../../../theme/useTheme';

const createStyles = (palette: ReturnType<typeof useTheme>['palette']) =>
  ({
    screen: {
      flex: 1,
      backgroundColor: palette.background,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
    },
    title: {
      color: palette.textHigh,
      fontSize: 18,
      fontWeight: '700',
      marginBottom: 8,
    },
    helper: {
      color: palette.textMuted,
      textAlign: 'center',
    },
  } as const);

export function HistoryScreen() {
  const { palette } = useTheme();
  const styles = useMemo(() => createStyles(palette), [palette]);

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Histórico</Text>
      <Text style={styles.helper}>Lista em branco até o preenchimento da camada de históricos.</Text>
    </View>
  );
}
