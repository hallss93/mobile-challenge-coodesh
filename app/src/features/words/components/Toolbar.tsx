import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../../theme/useTheme';

export function Toolbar({
  title,
  onBack,
}: {
  title: string;
  onBack: () => void;
}) {
  const { palette } = useTheme();
  return (
    <View
      style={{
        height: 72,
        backgroundColor: palette.card,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        borderBottomWidth: 1,
        borderColor: palette.border,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.12,
        shadowRadius: 10,
        elevation: 6,
      }}
    >
      <TouchableOpacity onPress={onBack} style={{ padding: 6, borderRadius: 999 }}>
        <Text style={{ fontSize: 36, fontWeight: 'bold', color: palette.accent }}>‹</Text>
      </TouchableOpacity>
      <Text style={{ fontSize: 18, fontWeight: '700', color: palette.textHigh }}>{title}</Text>
      <View style={{ width: 32 }} />
    </View>
  );
}
