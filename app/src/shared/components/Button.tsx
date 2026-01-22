import { StyleSheet, Text, TouchableOpacity, TouchableOpacityProps } from 'react-native';
import { palette } from '../../theme/palette';

type Props = TouchableOpacityProps & {
  label: string;
  labelStyle?: TouchableOpacityProps['style'];
};

export function Button({ label, labelStyle, ...props }: Props) {
  return (
    <TouchableOpacity {...props} style={[styles.button, props.style]}>
      <Text style={[styles.label, labelStyle]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 18,
    backgroundColor: palette.accent,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  label: {
    color: palette.textHigh,
    fontWeight: '700',
    fontSize: 14,
  },
});
