import { Text, View } from 'react-native';
import { useTheme } from '../../../theme/useTheme';

export function InfoCard({
  label,
  value,
}: {
  label: string;
  value: number | string;
}) {
  const { palette } = useTheme();
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: palette.cardHighlight,
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: palette.border,
        marginRight: 8,
      }}
    >
      <Text style={{ color: palette.textMuted, fontSize: 12, textTransform: 'uppercase' }}>
        {label}
      </Text>
      <Text style={{ color: palette.textHigh, fontSize: 24, fontWeight: '700', marginTop: 4 }}>{value}</Text>
    </View>
  );
}
