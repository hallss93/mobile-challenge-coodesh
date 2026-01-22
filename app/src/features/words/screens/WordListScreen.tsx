import { FlatList, ListRenderItemInfo, StyleSheet, Text, View } from 'react-native';
import { Button } from '../../../shared/components/Button';

const words = [] as const;

type WordItem = (typeof words)[number];

const renderWord = ({ item }: ListRenderItemInfo<WordItem>) => <WordCard word={item} />;
const Separator = () => <View style={styles.separator} />;

function WordCard({ word }: { word: WordItem }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.word}>{word.term}</Text>
        <Text style={styles.phonetic}>{word.phonetic}</Text>
      </View>
      <Text style={styles.meaning}>{word.meaning}</Text>
      <Text style={styles.example}>{word.example}</Text>
      <View style={styles.actions}>
        <Button label="Favoritar" accessibilityLabel={`Favoritar ${word.term}`} />
        <Button label="Detalhes" accessibilityLabel={`Ver detalhes de ${word.term}`} />
      </View>
    </View>
  );
}

export function WordListScreen() {
  return (
    <View style={styles.root}>
      <Text style={styles.title}>Palavras para explorar</Text>
      <FlatList
        data={words}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={renderWord}
        ItemSeparatorComponent={Separator}
      />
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
  phonetic: {
    fontSize: 14,
    color: '#475569',
  },
  meaning: {
    fontSize: 16,
    color: '#334155',
    marginBottom: 4,
  },
  example: {
    fontSize: 14,
    color: '#475569',
    marginBottom: 12,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
