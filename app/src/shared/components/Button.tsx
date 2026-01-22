import { StyleSheet, Text, TouchableOpacity, TouchableOpacityProps } from 'react-native';

type Props = TouchableOpacityProps & {
  label: string;
};

export function Button({ label, ...props }: Props) {
  return (
    <TouchableOpacity {...props} style={[styles.button, props.style]}>
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 12,
    backgroundColor: '#1b4f72',
    borderRadius: 8,
  },
  label: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
