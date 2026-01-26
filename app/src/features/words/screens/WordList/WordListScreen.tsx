import {
  ActivityIndicator,
  FlatList,
  ListRenderItemInfo,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Image,
} from 'react-native';
import { useMemo, useState, type ReactNode } from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { WordCard } from '../../components/WordCard';
import { InfoCard } from '../../components/InfoCard';
import { HistoryChips } from '../../components/HistoryChips';
import { PlaceholderCard } from '../../components/PlaceholderCard';
import { useFavorites } from '../../../favorites/context/FavoritesContext';
import { useWordCatalog } from '../../hooks/useWordCatalog';
import { useWordHistory } from '../../hooks/useWordHistory';
import { useWordSearch } from '../../hooks/useWordSearch';
import { useInfiniteWordSearch } from '../../hooks/useInfiniteWordSearch';
import { useTheme } from '../../../../theme/useTheme';
import { AppStackParamList } from '../../../../app/types';
import { createStyles } from './WordListScreen.styles';
import { useAuth } from '../../../auth/context/AuthContext';
import { Button } from '../../../../shared/components/Button';
import { useTranslation } from 'react-i18next';
const profileImage = require('../../../../../assets/profile.png');

const HISTORY_PREVIEW_LIMIT = 4;

export function WordListScreen() {
  const { palette, mode } = useTheme();
  const styles = useMemo(() => createStyles(palette), [palette]);
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const { entries, hasMore, loadMore, loading, loadingMore } = useWordCatalog();
  const { favorites, isFavorite, toggleFavorite } = useFavorites();
  const { history, record } = useWordHistory();
  const { results: searchResults, loading: searchLoading, error: searchError } = useWordSearch(searchTerm);
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList, 'WordDetail'>>();

  const recentHistory = history.slice(0, HISTORY_PREVIEW_LIMIT);
  const searchOptions = useMemo(
    () => searchResults.map((entry) => entry.word?.trim() || entry.id),
    [searchResults],
  );
  const hasSearchTerm = Boolean(searchTerm.trim());
  const listLoading = hasSearchTerm ? searchLoading : loading;
  const listLoadingMore = hasSearchTerm ? false : loadingMore;
  const listHasMore = hasSearchTerm ? false : hasMore;
  const renderedEntries = hasSearchTerm ? searchOptions : entries;
  const { ref: loadMoreSentinelRef } = useInfiniteWordSearch({
    hasMore: !hasSearchTerm && hasMore,
    isLoading: listLoadingMore,
    onLoadMore: loadMore,
  });

  const handleViewDetails = (term: string) => {
    record(term);
    navigation.navigate('WordDetail', { word: term });
  };

  const renderWord = ({ item }: ListRenderItemInfo<string>) => (
    <WordCard
      term={item}
      isFavorite={isFavorite(item)}
      onToggleFavorite={() => toggleFavorite(item, isFavorite(item))}
      onViewDetails={() => handleViewDetails(item)}
    />
  );

  const { user, signOut } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const userName = useMemo(() => {
    const metadataName = user?.user_metadata?.full_name;
    if (metadataName?.trim()) {
      return metadataName.trim();
    }
    if (user?.email) {
      return user.email.split('@')[0];
    }
    return 'Usuário';
  }, [user]);

  const handleAvatarPress = () => {
    setMenuOpen((current) => !current);
  };

  const handleSignOut = async () => {
    setMenuOpen(false);
    await signOut();
  };

  const renderHistorySection = () => {
    if (loading) {
      return (
        <View style={styles.history}>
          <View style={styles.placeholderHistoryChip} />
          <View style={[styles.placeholderHistoryChip, styles.placeholderHistoryChipShort]} />
        </View>
      );
    }
    if (recentHistory.length === 0) return null;
    return (
      <View style={styles.history}>
        <Text style={styles.historyTitle}>{t('historyTitle')}</Text>
        <HistoryChips items={recentHistory.map((entry) => entry.term)} />
      </View>
    );
  };

  const renderListEmpty = () => {
    if (listLoading) {
      return (
        <View style={styles.emptyState}>
          <ActivityIndicator size="large" color={palette.accent} />
          <Text style={styles.emptyText}>
            {hasSearchTerm ? 'Buscando palavras...' : 'Carregando palavras...'}
          </Text>
        </View>
      );
    }

    if (hasSearchTerm) {
      if (searchError) {
        return (
          <View style={styles.emptyState}>
            <Text style={[styles.emptyText, styles.statusMessageError]}>{searchError}</Text>
          </View>
        );
      }
      return (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>Nenhum resultado encontrado para "{searchTerm.trim()}".</Text>
        </View>
      );
    }

    return (
      <View style={styles.emptyState}>
        <Text style={styles.emptyText}>Nenhum termo disponível no momento.</Text>
      </View>
    );
  };

  const listFooterComponent = useMemo(() => {
    let footerContent: ReactNode = null;

    if (hasSearchTerm) {
      if (searchLoading) {
        footerContent = (
          <>
            <ActivityIndicator color={palette.accent} />
            <Text style={styles.footerText}>Buscando palavras...</Text>
          </>
        );
      }
    } else if (listLoadingMore) {
      footerContent = (
        <>
          <ActivityIndicator color={palette.accent} />
          <Text style={styles.footerText}>Carregando mais termos...</Text>
        </>
      );
    } else if (listHasMore) {
      footerContent = <Text style={styles.footerText}>Carregando mais termos...</Text>;
    }

    if (!footerContent) {
      return null;
    }

    return (
      <View ref={loadMoreSentinelRef as any} style={styles.footer}>
        {footerContent}
      </View>
    );
  }, [
    hasSearchTerm,
    listHasMore,
    listLoadingMore,
    palette.accent,
    searchLoading,
    styles.footer,
    styles.footerText,
    loadMoreSentinelRef,
  ]);

  return (
    <View style={styles.screen}>
      <View style={styles.topBar}>
        <Text style={[styles.screenTitle, { color: mode === 'light' ? '#000000' : '#ffffff' }]}>
          {t('homeTitle')}
        </Text>
        <View style={styles.avatarWrapper}>
          <TouchableOpacity onPress={handleAvatarPress} style={styles.avatar}>
            <Image source={profileImage} style={styles.avatarImage} />
          </TouchableOpacity>
          {menuOpen && user && (
            <View style={styles.avatarMenu}>
              <Text style={styles.menuLabel}>{userName}</Text>
              <Text style={styles.menuEmail}>{user.email ?? 'Sem e-mail'}</Text>
              <Button label={t('logout')} onPress={handleSignOut} labelStyle={{ color: '#ffffff' }} />
            </View>
          )}
        </View>
      </View>
      <View style={styles.backgroundGlow} />
        <View style={styles.searchContainer}>
          <TextInput
            value={searchTerm}
            onChangeText={setSearchTerm}
            placeholder={t('searchPlaceholder')}
            placeholderTextColor={palette.textMuted}
            style={styles.searchInput}
          />
        </View>
        <View style={styles.listHeader}>
        {loading ? (
          <View style={styles.statsRow}>
            <View style={styles.placeholderStat} />
            <View style={styles.placeholderStat} />
          </View>
        ) : (
          <View style={styles.statsRow}>
            <InfoCard label="Favoritos salvos" value={favorites.length} />
            <InfoCard label="Histórico" value={history.length} />
          </View>
        )}
        {renderHistorySection()}
      </View>
      {!hasSearchTerm && loading ? (
        <View style={styles.placeholderContainer}>
          {Array.from({ length: 5 }).map((_, index) => (
            <PlaceholderCard key={`placeholder-${index}`} />
          ))}
        </View>
      ) : (
        <FlatList
          data={renderedEntries}
          keyExtractor={(item, index) => `${item}-${index}`}
          renderItem={renderWord}
          contentContainerStyle={styles.list}
          ListFooterComponent={listFooterComponent}
          ListEmptyComponent={renderListEmpty}
          onEndReached={() => {
            if (!hasSearchTerm && hasMore) {
              loadMore();
            }
          }}
          onEndReachedThreshold={0.4}
        />
      )}
    </View>
  );
}
