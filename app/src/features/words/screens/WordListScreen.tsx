import {
  ActivityIndicator,
  FlatList,
  ListRenderItemInfo,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useMemo, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { WordCard } from '../components/WordCard';
import { useFavorites } from '../hooks/useFavorites';
import { useWordCatalog } from '../hooks/useWordCatalog';
import { useWordHistory } from '../hooks/useWordHistory';
import { useTheme } from '../../../theme/useTheme';
import { Palette } from '../../../theme/palette';
import { AppStackParamList } from '../../../app/types';
import { useInfiniteWordSearch } from '../hooks/useInfiniteWordSearch';

const HISTORY_PREVIEW_LIMIT = 4;
const PLACEHOLDER_COUNT = 5;

const createStyles = (palette: Palette) =>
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
    heroDescription: {
      color: palette.textMedium,
      fontSize: 16,
      lineHeight: 22,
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
    subtitle: {
      color: palette.textMedium,
      fontSize: 15,
      marginBottom: 16,
    },
    statsRow: {
      flexDirection: 'row',
      gap: 12,
    },
    statCard: {
      flex: 1,
      backgroundColor: palette.cardHighlight,
      borderRadius: 16,
      padding: 16,
      borderWidth: 1,
      borderColor: palette.border,
    },
    statLabel: {
      color: palette.textMuted,
      fontSize: 12,
      textTransform: 'uppercase',
    },
    statValue: {
      color: palette.textHigh,
      fontSize: 24,
      fontWeight: '700',
      marginTop: 4,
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
    historyChip: {
      backgroundColor: palette.card,
      borderColor: palette.border,
      borderWidth: 1,
      borderRadius: 999,
      paddingVertical: 6,
      paddingHorizontal: 12,
      marginRight: 6,
      marginBottom: 6,
    },
    historyChipLabel: {
      color: palette.textMedium,
      fontSize: 12,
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
    placeholderCard: {
      backgroundColor: palette.card,
      borderRadius: 18,
      padding: 16,
      marginBottom: 16,
      borderWidth: 1,
      borderColor: palette.border,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.12,
      shadowRadius: 16,
      elevation: 4,
    },
    placeholderTitle: {
      width: '60%',
      height: 18,
      backgroundColor: palette.cardHighlight,
      borderRadius: 8,
      marginBottom: 10,
    },
    placeholderLine: {
      width: '100%',
      height: 12,
      backgroundColor: palette.cardHighlight,
      borderRadius: 6,
      marginBottom: 6,
    },
    placeholderLineShort: {
      width: '75%',
    },
  });

export function WordListScreen() {
  const { palette } = useTheme();
  const styles = useMemo(() => createStyles(palette), [palette]);
  const [searchTerm, setSearchTerm] = useState('');
  const { entries, hasMore, loadMore, loading, loadingMore } = useWordCatalog();
  const { favorites, isFavorite, toggle } = useFavorites();
  const { history, record } = useWordHistory();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList, 'WordList'>>();

  const recentHistory = history.slice(0, HISTORY_PREVIEW_LIMIT);
  const filteredEntries = useMemo(() => {
    if (!searchTerm.trim()) {
      return entries;
    }
    const normalized = searchTerm.trim().toLowerCase();
    return entries.filter((term) => term.toLowerCase().includes(normalized));
  }, [entries, searchTerm]);

  const handleViewDetails = (term: string) => {
    record(term);
    navigation.navigate('WordDetail', { word: term });
  };

  const renderWord = ({ item }: ListRenderItemInfo<string>) => (
    <WordCard
      term={item}
      isFavorite={isFavorite(item)}
      onToggleFavorite={() => toggle(item, isFavorite(item))}
      onViewDetails={() => handleViewDetails(item)}
    />
  );

  const renderListHeader = () => (
    <View style={styles.listHeader}>
      <Text style={styles.subtitle}>
        Selecione palavras que também podem virar favoritos ou pesquisas rápidas.
      </Text>
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Favoritos salvos</Text>
          <Text style={styles.statValue}>{favorites.length}</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Histórico</Text>
          <Text style={styles.statValue}>{history.length}</Text>
        </View>
      </View>
      {recentHistory.length > 0 && (
        <View style={styles.history}>
          <Text style={styles.historyTitle}>Histórico recente</Text>
          <View style={styles.historyChips}>
            {recentHistory.map((entry) => (
              <View key={`${entry.wordId}-${entry.viewedAt}`} style={styles.historyChip}>
                <Text style={styles.historyChipLabel}>{entry.term}</Text>
              </View>
            ))}
          </View>
        </View>
      )}
    </View>
  );

  const { ref: sentinelRef } = useInfiniteWordSearch({
    hasMore,
    onLoadMore: loadMore,
  });

  const listFooterComponent = loadingMore ? (
    <View style={styles.footer} ref={sentinelRef}>
      <ActivityIndicator color={palette.accent} />
      <Text style={styles.footerText}>Carregando mais termos...</Text>
    </View>
  ) : hasMore ? (
    <View style={styles.footer} ref={sentinelRef}>
      <Text style={styles.footerText}>Carregando mais termos...</Text>
    </View>
  ) : null;

  const listEmptyComponent = loading ? (
    <View style={styles.emptyState}>
      <ActivityIndicator size="large" color={palette.accent} />
      <Text style={styles.emptyText}>Carregando palavras...</Text>
    </View>
  ) : (
    <View style={styles.emptyState}>
      <Text style={styles.emptyText}>Nenhum termo disponível no momento.</Text>
    </View>
  );

  const renderPlaceholders = () =>
    Array.from({ length: PLACEHOLDER_COUNT }).map((_, index) => (
      <View key={`card-placeholder-${index}`} style={styles.placeholderCard}>
        <View style={styles.placeholderTitle} />
        <View style={styles.placeholderLine} />
        <View style={[styles.placeholderLine, styles.placeholderLineShort]} />
      </View>
    ));

  return (
    <View style={styles.screen}>
      <View style={styles.backgroundGlow} />
      <View style={styles.hero}>
        <Text style={styles.title}>Explorar palavras</Text>
        <Text style={styles.heroDescription}>
          O catálogo vem direto da coleção `words` no Firestore. Role a lista infinitamente e toque em “Detalhes”
          para buscar a definição oficial.
        </Text>
      </View>
      <View style={styles.searchContainer}>
        <TextInput
          value={searchTerm}
          onChangeText={setSearchTerm}
          placeholder="Pesquisar palavra"
          placeholderTextColor={palette.textMuted}
          style={styles.searchInput}
        />
      </View>
      {loading ? (
        <View style={styles.placeholderContainer}>{renderPlaceholders()}</View>
      ) : (
        <FlatList
          data={filteredEntries}
          keyExtractor={(item, index) => `${item}-${index}`}
          renderItem={renderWord}
          contentContainerStyle={styles.list}
          ListHeaderComponent={renderListHeader}
          ListFooterComponent={listFooterComponent}
          ListEmptyComponent={listEmptyComponent}
          onEndReached={() => {
            if (hasMore) {
              loadMore();
            }
          }}
          onEndReachedThreshold={0.4}
        />
      )}
    </View>
  );
}
