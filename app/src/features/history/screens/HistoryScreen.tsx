import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useMemo } from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../../../theme/useTheme';
import { AppStackParamList } from '../../../app/types';
import { Toolbar } from '../../words/components/Toolbar';
import { useWordHistory } from '../../words/hooks/useWordHistory';
import { Button } from '../../../shared/components/Button';
import { useTranslation } from 'react-i18next';

import { Palette } from '../../../theme/palette';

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
    entry: {
      paddingVertical: 16,
      paddingHorizontal: 20,
      backgroundColor: palette.card,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: palette.border,
      marginBottom: 12,
      shadowColor: '#000',
      shadowOpacity: 0.08,
      shadowOffset: { width: 0, height: 4 },
      shadowRadius: 10,
      elevation: 3,
    },
    term: {
      fontSize: 20,
      fontWeight: '600',
      color: palette.textHigh,
    },
    date: {
      marginTop: 6,
      fontSize: 12,
      color: palette.textMuted,
    },
    emptyState: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
    },
    emptyText: {
      color: palette.textMuted,
      fontSize: 16,
      textAlign: 'center',
    },
  } as const);

function formatDate(date: string) {
  return new Date(date).toLocaleString();
}

export function HistoryScreen() {
  const { palette } = useTheme();
  const styles = useMemo(() => createStyles(palette), [palette]);
  const { t } = useTranslation();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList, 'WordDetail'>>();
  const { history, reset } = useWordHistory();

  const renderEntry = ({ item }: { item: { term: string; viewedAt: string; wordId: string } }) => (
    <TouchableOpacity style={styles.entry} onPress={() => navigation.navigate('WordDetail', { word: item.term })}>
      <Text style={styles.term}>{item.term}</Text>
      <Text style={styles.date}>Visto em {formatDate(item.viewedAt)}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.screen}>
      <Toolbar title={t('historyTitle')} onBack={() => navigation.goBack()} />
      {history.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>Seu histórico aparecerá aqui assim que acessar algum termo.</Text>
        </View>
      ) : (
        <FlatList
          data={history}
          keyExtractor={(item, index) => `${item.wordId}-${item.viewedAt}-${index}`}
          renderItem={renderEntry}
          contentContainerStyle={styles.list}
          ListFooterComponent={() => (
            <View style={{ padding: 20 }}>
              <Button label={t('clearHistory')} onPress={reset} />
            </View>
          )}
        />
      )}
    </View>
  );
}
