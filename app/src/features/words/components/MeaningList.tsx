import { Text, View, type TextStyle, type ViewStyle } from 'react-native';
import { Meaning } from '../../../types';

type MeaningListStyles = {
  section: ViewStyle;
  sectionTitle: TextStyle;
  definition: TextStyle;
  example: TextStyle;
  helper: TextStyle;
};

type MeaningListProps = {
  meanings: Meaning[];
  styles: MeaningListStyles;
};

export function MeaningList({ meanings, styles }: MeaningListProps) {
  if (meanings.length === 0) {
    return null;
  }

  return (
    <>
      {meanings.map((meaning) => (
        <View key={`${meaning.partOfSpeech}-${meaning.definitions.length}-${meaning.definitions?.[0]?.definition ?? ''}`} style={styles.section}>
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
