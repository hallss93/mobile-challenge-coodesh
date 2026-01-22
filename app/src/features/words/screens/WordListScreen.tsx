import { FlatList, ListRenderItemInfo, StyleSheet, Text, View } from 'react-native';
import { Button } from '../../../shared/components/Button';
import { useFavorites } from '../hooks/useFavorites';
import { useWordCatalog } from '../hooks/useWordCatalog';
import { useWordHistory } from '../hooks/useWordHistory';

type WordItem = string;

const Separator = () => <View style={styles.separator} />;

function WordCard({
  term,
  isFavorite,
  onToggleFavorite,
  onViewDetails,
}: {
  term: WordItem;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onViewDetails: () => void;
}) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.word}>{term}</Text>
        <Text style={styles.badge}>{isFavorite ? 'Favorito' : 'Em aberto'}</Text>
      </View>
      <Text style={styles.description}>
        Toque em “Detalhes” para carregar a definição oficial pelo Free Dictionary API.
      </Text>
      <View style={styles.actions}>
        <Button
          label={isFavorite ? 'Remover favorito' : 'Favoritar'}
          accessibilityLabel={`Favoritar ${term}`}
          onPress={onToggleFavorite}
        />
        <Button
          label="Detalhes"
          accessibilityLabel={`Ver detalhes de ${term}`}
          onPress={onViewDetails}
        />
      </View>
    </View>
  );
}

export function WordListScreen() {
  const { entries, hasMore, loadMore, loading, loadingMore } = useWordCatalog();
  const { isFavorite, toggle } = useFavorites();
  const { history, record } = useWordHistory();

  const renderWord = ({ item }: ListRenderItemInfo<WordItem>) => (
    <WordCard
      term={item}
      isFavorite={isFavorite(item)}
      onToggleFavorite={() => toggle(item, isFavorite(item))}
      onViewDetails={() => record(item)}
    />
  );

  if (loading) {
    return (
      <View style={styles.loader}>
        <Text style={styles.loading}>Carregando palavras…</Text>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <Text style={styles.title}>Palavras para explorar</Text>
      <FlatList
        data={entries}
        keyExtractor={(item) => item}
        contentContainerStyle={styles.list}
        renderItem={renderWord}
        ItemSeparatorComponent={Separator}
        onEndReached={() => {
          if (hasMore) {
            loadMore();
          }
        }}
        onEndReachedThreshold={0.4}
        ListFooterComponent={loadingMore ? <Text style={styles.loading}>Carregando mais...</Text> : null}
      />
      {history.length > 0 && (
        <View style={styles.history}>
          <Text style={styles.historyTitle}>Histórico recente</Text>
          <Text style={styles.historyItems} numberOfLines={2}>
            {history.map((item) => item.term).join(', ')}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 12,
    color: '#0f172a',
  },
  list: {
    paddingBottom: 24,
  },
  separator: {
    height: 12,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 18,
    shadowColor: '#0f172a',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  word: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0f172a',
  },
  badge: {
    fontSize: 12,
    color: '#0f172a',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  description: {
    fontSize: 14,
    color: '#475569',
    marginBottom: 12,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  loading: {
    marginTop: 12,
    textAlign: 'center',
    color: '#475569',
  },
  history: {
    marginTop: 16,
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#e0e7ff',
  },
  historyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1d4ed8',
    marginBottom: 4,
  },
  historyItems: {
    fontSize: 13,
    color: '#1e293b',
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
