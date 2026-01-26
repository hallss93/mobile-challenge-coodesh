import { StyleSheet } from 'react-native';

export const createStyles = (palette: {
  background: string;
  border: string;
  textHigh: string;
  textMuted: string;
  accent: string;
  card: string;
}) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: palette.background,
      paddingHorizontal: 24,
      justifyContent: 'center',
    },
    header: {
      marginBottom: 32,
    },
    title: {
      fontSize: 28,
      fontWeight: '700',
      color: palette.textHigh,
      marginBottom: 8,
    },
    caption: {
      color: palette.textMuted,
      fontSize: 14,
    },
    input: {
      borderWidth: 1,
      borderColor: palette.border,
      borderRadius: 12,
      paddingHorizontal: 14,
      paddingVertical: 12,
      color: palette.textHigh,
      marginBottom: 16,
      backgroundColor: palette.card,
    },
    helperRow: {
      marginTop: 16,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    helperLabel: {
      color: palette.textMuted,
      marginRight: 6,
    },
    helperAction: {
      color: palette.accent,
      fontWeight: '600',
    },
    error: {
      color: '#f87171',
      marginBottom: 16,
      textAlign: 'center',
    },
    loader: {
      marginVertical: 16,
    },
  });
