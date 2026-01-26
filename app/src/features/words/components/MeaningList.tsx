import { Text, View } from 'react-native';
import { Meaning } from '../../../types';
import { WordDetailStyles } from '../../screens/WordDetail/WordDetailScreen.styles';

type MeaningListProps = {
  meanings: Meaning[];
  styles: WordDetailStyles;
};

export function MeaningList({ meanings, styles }: MeaningListProps) {
  if (meanings.length === 0) {
    return null;
  }

  return (
    <>
      {meanings.map((meaning) => (
        <View key={meaning.partOfSpeech} style={styles.section}>
          <Text style={styles.sectionTitle}>{meaning.partOfSpeech}</Text>
          {meaning.definitions.map((definition, index) => (
            <View key={`${meaning.partOfSpeech}-${index}`}>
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
          ))}
        </View>
      ))}
    </>
  );
}
