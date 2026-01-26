import { ActivityIndicator, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { useEffect, useMemo, useState } from 'react';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import * as Speech from 'expo-speech';
import { useTheme } from '../../../../theme/useTheme';
import { AppStackParamList } from '../../../../app/types';
import { getWord } from '../../services/dictionaryService';
import { Word } from '../../../../types';
import { createStyles } from './WordDetailScreen.styles';
import { Toolbar } from '../../components/Toolbar';
import { MeaningList } from '../../components/MeaningList';
import { useFavorites } from '../../../favorites/context/FavoritesContext';
import { Button } from '../../../../shared/components/Button';

export function WordDetailScreen() {
  const { palette } = useTheme();
  const styles = useMemo(() => createStyles(palette), [palette]);
  const route = useRoute<RouteProp<AppStackParamList, 'WordDetail'>>();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList, 'WordDetail'>>();
  const { isFavorite, toggleFavorite } = useFavorites();

  const [wordDetail, setWordDetail] = useState<Word | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const [speechError, setSpeechError] = useState<string | null>(null);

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

  useEffect(() => {
    return () => {
      Speech.stop();
    };
  }, []);

  const speakWord = () => {
    if (!wordDetail) return;
    setSpeechError(null);
    if (speaking) {
      Speech.stop();
      setSpeaking(false);
      return;
    }

    setSpeaking(true);
    Speech.speak(wordDetail.word, {
      onDone: () => setSpeaking(false),
      onError: (e) => {
        setSpeechError('Não foi possível reproduzir o áudio.');
        setSpeaking(false);
      },
    });
  };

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
          <View style={styles.titleRow}>
            <Text style={styles.title}>{wordDetail?.word ?? route.params.word}</Text>
            <TouchableOpacity
              style={styles.favoriteIcon}
              onPress={() => {
                const term = wordDetail?.word ?? route.params.word;
                toggleFavorite(term, isFavorite(term));
              }}
            >
              <Text style={[styles.favoriteLabel, isFavorite(wordDetail?.word ?? route.params.word) && styles.favoriteLabelActive]}>
                {isFavorite(wordDetail?.word ?? route.params.word) ? '❤️' : '🤍'}
              </Text>
            </TouchableOpacity>
          </View>
          {wordDetail?.phonetics?.[0]?.text && (
            <Text style={styles.phonetic}>{wordDetail.phonetics[0].text}</Text>
          )}
          <TouchableOpacity style={styles.playButton} onPress={speakWord}>
            <Text style={[styles.playIcon, speaking && styles.playIconActive]}>{speaking ? '⏹' : '▶'}</Text>
            <Text style={styles.playLabel}>{speaking ? 'Parar audio' : 'Ouvir'}</Text>
          </TouchableOpacity>
          {speechError && <Text style={styles.favoriteLabel}>{speechError}</Text>}
        </View>
        {error ? (
          <Text style={styles.error}>{error}</Text>
        ) : (
          <>
            {wordDetail && <MeaningList meanings={wordDetail.meanings} styles={styles} />}
            <View style={styles.footer}>
              <Text style={styles.footerText}>Detalhes carregados via Free Dictionary API</Text>
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}
