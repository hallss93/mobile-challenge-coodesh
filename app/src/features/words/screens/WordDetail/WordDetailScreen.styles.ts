import { StyleSheet } from 'react-native';
import { Palette } from '../../../../theme/palette';

export const createStyles = (palette: Palette) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: palette.canvas,
    },
    header: {
      height: 72,
      backgroundColor: palette.card,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
      justifyContent: 'space-between',
      borderBottomWidth: 1,
      borderColor: palette.border,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.12,
      shadowRadius: 10,
      elevation: 6,
    },
    headerTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: palette.textHigh,
    },
    backButton: {
      padding: 6,
      borderRadius: 999,
    },
    arrowText: {
      fontSize: 36,
      fontWeight: 'bold',
      color: palette.accent,
    },
    hero: {
      marginBottom: 18,
    },
    titleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    title: {
      fontSize: 28,
      fontWeight: '800',
      color: palette.textHigh,
    },
    favoriteButton: {
      marginTop: 12,
      alignSelf: 'flex-start',
      paddingVertical: 8,
      paddingHorizontal: 16,
      borderRadius: 999,
      borderWidth: 1,
      borderColor: palette.border,
    },
    favoriteLabel: {
      fontSize: 14,
      fontWeight: '600',
      color: palette.textMuted,
    },
    favoriteLabelActive: {
      color: palette.accent,
    },
    favoriteIcon: {
      borderRadius: 999,
      borderWidth: 1,
      borderColor: palette.border,
      padding: 4,
      alignItems: 'center',
      justifyContent: 'center',
    },
    playButton: {
      marginTop: 12,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      paddingVertical: 8,
      paddingHorizontal: 16,
      borderRadius: 999,
      borderWidth: 1,
      borderColor: palette.border,
      backgroundColor: palette.card,
    },
    playIcon: {
      fontSize: 18,
      color: palette.textMuted,
    },
    playIconActive: {
      color: palette.accent,
    },
    playLabel: {
      fontSize: 14,
      fontWeight: '600',
      color: palette.textHigh,
    },
    phonetic: {
      color: palette.accent,
      marginTop: 4,
      fontSize: 16,
    },
    section: {
      backgroundColor: palette.card,
      borderRadius: 16,
      padding: 18,
      marginBottom: 16,
      borderWidth: 1,
      borderColor: palette.border,
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: palette.textHigh,
      marginBottom: 8,
    },
    definition: {
      color: palette.textMedium,
      fontSize: 14,
      marginBottom: 6,
      lineHeight: 20,
    },
    example: {
      color: palette.accent,
      fontSize: 13,
      marginBottom: 6,
    },
    helper: {
      color: palette.textMuted,
      fontSize: 12,
      marginBottom: 4,
    },
    content: {
      flex: 1,
      paddingHorizontal: 20,
    },
    footer: {
      marginTop: 24,
      alignItems: 'center',
    },
    footerText: {
      color: palette.textMuted,
      fontSize: 12,
    },
    error: {
      color: '#f87171',
      textAlign: 'center',
      marginTop: 24,
    },
  });

export type WordDetailStyles = ReturnType<typeof createStyles>;
