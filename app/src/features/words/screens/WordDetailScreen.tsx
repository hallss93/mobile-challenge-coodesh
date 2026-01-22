import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { useMemo, useState, useEffect } from 'react';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../../../theme/useTheme';
import { AppStackParamList } from '../../../app/types';
import { getWord } from '../services/dictionaryService';
import { Definition, Word } from '../../../types';
import { Palette } from '../../../theme/palette';

const createStyles = (palette: Palette) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: palette.canvas,
    },
    hero: {
      marginBottom: 18,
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
    title: {
      fontSize: 28,
      fontWeight: '800',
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
    arrowText: {
      fontSize: 36,
      fontWeight: 'bold',
      color: palette.accent,
    },
    partOfSpeech: {
      fontSize: 14,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
      color: palette.textMuted,
      marginBottom: 8,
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

export function WordDetailScreen() {
  const { palette } = useTheme();
  const styles = useMemo(() => createStyles(palette), [palette]);
  const route = useRoute<RouteProp<AppStackParamList, 'WordDetail'>>();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList, 'WordDetail'>>();

  const [wordDetail, setWordDetail] = useState<Word | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    getWord(route.params.word)
      .then(setWordDetail)
      .catch((error) => {
        const message = error instanceof Error ? error.message : 'Não foi possível carregar os detalhes no momento.';
        setError(message);
      })
      .finally(() => setLoading(false));
  }, [route.params.word]);

  const renderDefinitions = (definitions: Definition[]) =>
    definitions.map((definition, index) => (
      <View key={`${definition.definition}-${index}`}>
        <Text style={styles.definition}>
          {index + 1}. {definition.definition}
        </Text>
        {definition.example && (
          <Text style={styles.example}>“{definition.example}”</Text>
        )}
        {definition.synonyms && definition.synonyms.length > 0 && (
          <Text style={styles.helper}>Sinônimos: {definition.synonyms.join(', ')}</Text>
        )}
        {definition.antonyms && definition.antonyms.length > 0 && (
          <Text style={styles.helper}>Antônimos: {definition.antonyms.join(', ')}</Text>
        )}
      </View>
    ));

  const renderMeanings = () =>
    wordDetail?.meanings.map((meaning) => (
      <View key={meaning.partOfSpeech} style={styles.section}>
        <Text style={styles.partOfSpeech}>{meaning.partOfSpeech}</Text>
        {renderDefinitions(meaning.definitions)}
      </View>
    ));

  if (loading) {
    return (
      <View style={styles.screen}>
        <ActivityIndicator size="large" color={palette.accent} />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.arrowText}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{wordDetail?.word ?? route.params.word}</Text>
        <View style={{ width: 32 }} />
      </View>
      <ScrollView style={styles.content} contentContainerStyle={{ paddingTop: 16, paddingBottom: 40 }}>
        <View style={styles.hero}>
          <Text style={styles.title}>{wordDetail?.word ?? route.params.word}</Text>
          {wordDetail?.phonetics?.[0]?.text && (
            <Text style={styles.phonetic}>{wordDetail.phonetics[0].text}</Text>
          )}
        </View>
        {error ? (
          <Text style={styles.error}>{error}</Text>
        ) : (
          <>
            {wordDetail && renderMeanings()}
            <View style={styles.footer}>
              <Text style={styles.footerText}>Detalhes carregados via Free Dictionary API</Text>
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}
