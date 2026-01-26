import { FlatList, Text, View } from 'react-native';
import { useMemo } from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../../../theme/useTheme';
import { AppStackParamList } from '../../../app/types';
import { Toolbar } from '../../words/components/Toolbar';
import { WordCard } from '../../words/components/WordCard';
import { useFavorites } from '../context/FavoritesContext';

const createStyles = (palette: ReturnType<typeof useTheme>['palette']) => ({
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
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList, 'FavoriteWords'>>();
  const { favorites, isFavorite, toggleFavorite } = useFavorites();

  const handleViewDetails = (term: string) => {
    navigation.navigate('WordDetail', { word: term });
  };

  const renderFavorite = ({ item }: { item: typeof favorites[number] }) => (
    <WordCard
      term={item.term}
      isFavorite={isFavorite(item.term)}
      onToggleFavorite={() => toggleFavorite(item.term, isFavorite(item.term))}
      onViewDetails={() => handleViewDetails(item.term)}
    />
  );

  return (
    <View style={styles.screen}>
      <Toolbar title="Favoritos" onBack={() => navigation.goBack()} />
      {favorites.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>Nenhum favorito salvo ainda.</Text>
          <Text style={styles.emptyText}>Adicione palavras do catálogo.</Text>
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
