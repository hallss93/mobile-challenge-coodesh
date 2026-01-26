import { ActivityIndicator, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { useEffect, useMemo, useState } from 'react';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../../../../theme/useTheme';
import { AppStackParamList } from '../../../../app/types';
import { getWord } from '../../services/dictionaryService';
import { Definition, Word } from '../../../types';
import { createStyles } from './WordDetailScreen.styles';
import { Toolbar } from '../../components/Toolbar';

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
        {definition.example && <Text style={styles.example}>“{definition.example}”</Text>}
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
        <Text style={styles.sectionTitle}>{meaning.partOfSpeech}</Text>
        {renderDefinitions(meaning.definitions)}
      </View>
    ));

  if (loading) {
    return (
      <View style={styles.screen}>
        <Toolbar title="Carregando..." onBack={() => navigation.goBack()} />
        <ActivityIndicator size="large" color={palette.accent} />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <Toolbar title={wordDetail?.word ?? route.params.word} onBack={() => navigation.goBack()} />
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
