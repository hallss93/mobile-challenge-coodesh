import { StyleSheet } from 'react-native';
import { Palette } from '../../../../theme/palette';

export const createStyles = (palette: Palette) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: palette.background,
      padding: 20,
    },
    backgroundGlow: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 220,
      backgroundColor: palette.card,
      borderBottomLeftRadius: 40,
      borderBottomRightRadius: 40,
    },
    hero: {
      marginTop: 28,
      marginBottom: 16,
    },
    title: {
      fontSize: 28,
      fontWeight: '800',
      color: palette.textHigh,
      marginBottom: 8,
    },
    list: {
      paddingTop: 16,
      paddingBottom: 40,
    },
    listHeader: {
      marginBottom: 16,
    },
    searchContainer: {
      marginTop: 16,
      marginBottom: 8,
    },
    searchInput: {
      backgroundColor: palette.cardHighlight,
      borderRadius: 12,
      paddingHorizontal: 16,
      paddingVertical: 12,
      color: palette.textHigh,
      borderWidth: 1,
      borderColor: palette.border,
    },
    statsRow: {
      flexDirection: 'row',
      gap: 12,
    },
    history: {
      marginTop: 16,
    },
    historyTitle: {
      color: palette.textHigh,
      fontWeight: '600',
      marginBottom: 8,
    },
    historyChips: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
    },
    emptyState: {
      alignItems: 'center',
      marginTop: 60,
    },
    emptyText: {
      color: palette.textMuted,
      marginTop: 12,
      fontSize: 14,
    },
    statusMessageError: {
      color: '#f87171',
      fontSize: 14,
      textAlign: 'center',
      marginTop: 8,
    },
    footer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      paddingVertical: 16,
    },
    footerText: {
      color: palette.textMedium,
    },
    placeholderContainer: {
      paddingTop: 16,
      paddingBottom: 40,
    },
    placeholderStat: {
      height: 70,
      backgroundColor: palette.cardHighlight,
      borderRadius: 16,
    },
    placeholderHistoryChip: {
      width: 100,
      height: 24,
      backgroundColor: palette.cardHighlight,
      borderRadius: 12,
      marginBottom: 6,
    },
    placeholderHistoryChipShort: {
      width: 70,
      marginLeft: 8,
    },
  });
