import { View, Text } from 'react-native';
import { useTheme } from '../../../theme/useTheme';

export function HistoryChips({ items }: { items: string[] }) {
  const { palette } = useTheme();
  if (items.length === 0) {
    return null;
  }
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      {items.map((item, index) => (
        <View
          key={`${item}-${index}`}
          style={{
            backgroundColor: palette.card,
            borderColor: palette.border,
            borderWidth: 1,
            borderRadius: 999,
            paddingVertical: 6,
            paddingHorizontal: 12,
            marginRight: 6,
            marginBottom: 6,
          }}
        >
          <Text style={{ color: palette.textMedium, fontSize: 12 }}>{item}</Text>
        </View>
      ))}
    </View>
  );
}
