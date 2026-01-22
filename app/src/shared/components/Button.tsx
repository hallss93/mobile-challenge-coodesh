import { StyleSheet, Text, TouchableOpacity, TouchableOpacityProps } from 'react-native';
import { useMemo } from 'react';
import { useTheme } from '../../theme/useTheme';
import { Palette } from '../../theme/palette';

type Props = TouchableOpacityProps & {
  label: string;
  labelStyle?: TouchableOpacityProps['style'];
};

const createStyles = (palette: Palette) =>
  StyleSheet.create({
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

export function Button({ label, labelStyle, ...props }: Props) {
  const { palette } = useTheme();
  const styles = useMemo(() => createStyles(palette), [palette]);

  return (
    <TouchableOpacity {...props} style={[styles.button, props.style]}>
      <Text style={[styles.label, labelStyle]}>{label}</Text>
    </TouchableOpacity>
  );
}
