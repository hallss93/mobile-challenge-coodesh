import { Animated, FlatList, StyleSheet, Text, View } from 'react-native';
import { useMemo, useRef } from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../../../theme/useTheme';
import { AppStackParamList } from '../../../app/types';
import { Toolbar } from '../../words/components/Toolbar';
import { WordCard } from '../../words/components/WordCard';
import { useFavorites } from '../context/FavoritesContext';
import { FavoriteEntry } from '../../words/repos/wordRepository';
import { Palette } from '../../../theme/palette';
import { useTranslation } from 'react-i18next';

const createStyles = (palette: Palette) =>
  StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: palette.background,
  },
  list: {
    padding: 20,
    paddingTop: 0,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    color: palette.textMuted,
    fontSize: 16,
    marginTop: 8,
  },
});

export function FavoriteWordsScreen() {
  const { palette } = useTheme();
  const styles = useMemo(() => createStyles(palette), [palette]);
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList, 'WordDetail'>>();
  const { favorites, isFavorite, toggleFavorite } = useFavorites();
  const { t } = useTranslation();

  const handleViewDetails = (term: string) => {
    navigation.navigate('WordDetail', { word: term });
  };

  const opacityRefs = useRef<Record<string, Animated.Value>>({});
  const getOpacity = (term: string) => {
    if (!opacityRefs.current[term]) {
      opacityRefs.current[term] = new Animated.Value(1);
    }
    return opacityRefs.current[term];
  };

  const animateRemoval = (term: string) => {
    Animated.timing(getOpacity(term), {
      toValue: 0,
      duration: 800,
      useNativeDriver: true,
    }).start(() => {
      const currentlyFavorite = isFavorite(term);
      toggleFavorite(term, currentlyFavorite);
      getOpacity(term).setValue(1);
    });
  };

  const renderFavorite = ({ item }: { item: FavoriteEntry }) => (
    <Animated.View style={{ opacity: getOpacity(item.term) }}>
      <WordCard
        term={item.term}
        isFavorite={isFavorite(item.term)}
        onToggleFavorite={() => animateRemoval(item.term)}
        onViewDetails={() => handleViewDetails(item.term)}
      />
    </Animated.View>
  );

  return (
    <View style={styles.screen}>
      <Toolbar title={t('favoritesLabel')} onBack={() => navigation.goBack()} />
      {favorites.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>{t('favoritesEmpty')}</Text>
          <Text style={styles.emptyText}>{t('favoritesHint')}</Text>
        </View>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.wordId}
          renderItem={renderFavorite}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
}
