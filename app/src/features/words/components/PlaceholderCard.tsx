import { View } from 'react-native';
import { useTheme } from '../../../theme/useTheme';

export function PlaceholderCard() {
  const { palette } = useTheme();
  return (
    <View
      style={{
        backgroundColor: palette.card,
        borderRadius: 18,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: palette.border,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.12,
        shadowRadius: 16,
        elevation: 4,
      }}
    >
      <View style={{ width: '60%', height: 18, backgroundColor: palette.cardHighlight, borderRadius: 8, marginBottom: 10 }} />
      <View style={{ width: '100%', height: 12, backgroundColor: palette.cardHighlight, borderRadius: 6, marginBottom: 6 }} />
      <View style={{ width: '75%', height: 12, backgroundColor: palette.cardHighlight, borderRadius: 6 }} />
    </View>
  );
}
