import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useMemo } from 'react';
import { Button } from '../../../shared/components/Button';
import { useTheme } from '../../../theme/useTheme';
import { Palette } from '../../../theme/palette';
import { useTranslation } from 'react-i18next';

type Props = Readonly<{
  term: string;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onViewDetails: () => void;
}>;

const createStyles = (palette: Palette) =>
  StyleSheet.create({
    card: {
      backgroundColor: palette.card,
      borderRadius: 20,
      padding: 20,
      marginBottom: 16,
      borderWidth: 1,
      borderColor: palette.border,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.25,
      shadowRadius: 20,
      elevation: 5,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8,
    },
    headerActions: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 6,
    },
    term: {
      fontSize: 22,
      fontWeight: '700',
      color: palette.textHigh,
    },
    description: {
      color: palette.textMedium,
      fontSize: 14,
      marginBottom: 16,
      lineHeight: 20,
    },
    actions: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    actionButton: {
      flex: 1,
      marginRight: 8,
    },
    actionLabel: {
      fontSize: 12,
    },
    outlineButton: {
      flex: 1,
      backgroundColor: 'white',
      borderWidth: 1,
      borderColor: palette.accentDark,
    },
    outlineLabel: {
      color: palette.accentDark,
      backgroundColor: 'transparent',
    },
    heart: {
      padding: 6,
      borderRadius: 999,
    },
    heartIcon: {
      fontSize: 20,
      color: palette.textMedium,
    },
    heartIconActive: {
      color: palette.success,
    },
  });

export function WordCard({ term, isFavorite, onToggleFavorite, onViewDetails }: Props) {
  const { palette } = useTheme();
  const styles = useMemo(() => createStyles(palette), [palette]);
  const { t } = useTranslation();

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.term}>{term}</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={styles.heart}
            onPress={onToggleFavorite}
            accessibilityLabel={isFavorite ? t('favoriteAccessibilityRemove') : t('favoriteAccessibilityAdd')}
          >
            <Text style={[styles.heartIcon, isFavorite && styles.heartIconActive]}>
              {isFavorite ? '❤️' : '🤍'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
          <Text style={styles.description}>{t('wordDescription')}</Text>
      <View style={styles.actions}>
        <Button
          label={t('detailsLabel')}
          onPress={onViewDetails}
          style={styles.outlineButton}
          labelStyle={styles.outlineLabel}
        />
      </View>
    </View>
  );
}
