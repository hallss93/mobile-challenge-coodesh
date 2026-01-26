import { asyncStorageAdapter } from '../../../core/storage/asyncStorageAdapter';
import { supabase } from '../../../core/supabase/client';

const FAVORITES_KEY = '@coodesh:word_favorites';
const HISTORY_KEY = '@coodesh:word_history';
const HISTORY_LIMIT = 50;
const isTestEnvironment = process.env.VITEST === 'true';

const favoritesStorageKey = (userId?: string) => `${FAVORITES_KEY}:${userId ?? 'guest'}`;
const historyStorageKey = (userId?: string) => `${HISTORY_KEY}:${userId ?? 'guest'}`;

export type FavoriteEntry = {
  wordId: string;
  term: string;
  createdAt: string;
};

export type HistoryEntry = {
  wordId: string;
  term: string;
  viewedAt: string;
};

type SupabaseFavoriteRow = {
  user_id: string;
  word_id: string;
  term: string;
  created_at: string;
};

type SupabaseHistoryRow = {
  user_id: string;
  word_id: string;
  term: string;
  viewed_at: string;
};

function mapFavoriteRow(row: SupabaseFavoriteRow): FavoriteEntry {
  return {
    wordId: row.word_id,
    term: row.term,
    createdAt: row.created_at,
  };
}

function mapHistoryRow(row: SupabaseHistoryRow): HistoryEntry {
  return {
    wordId: row.word_id,
    term: row.term,
    viewedAt: row.viewed_at,
  };
}

async function persistFavorites(entries: FavoriteEntry[], userId?: string) {
  await asyncStorageAdapter.set(favoritesStorageKey(userId), entries);
}

async function persistHistory(entries: HistoryEntry[], userId?: string) {
  await asyncStorageAdapter.set(historyStorageKey(userId), entries);
}

async function readFavoritesFromStorage(userId?: string) {
  return (await asyncStorageAdapter.get<FavoriteEntry[]>(favoritesStorageKey(userId))) ?? [];
}

async function readHistoryFromStorage(userId?: string) {
  return (await asyncStorageAdapter.get<HistoryEntry[]>(historyStorageKey(userId))) ?? [];
}

async function fetchFavoritesFromSupabase(userId: string): Promise<FavoriteEntry[] | null> {
  try {
    const { data, error } = await supabase
      .from<SupabaseFavoriteRow>('favorites')
      .select('word_id,term,created_at')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('Não foi possível carregar favoritos do Supabase', error.message);
      return null;
    }

    return (data ?? []).map(mapFavoriteRow);
  } catch (error) {
    console.warn('Erro ao buscar favoritos no Supabase', error);
    return null;
  }
}

async function fetchHistoryFromSupabase(userId: string): Promise<HistoryEntry[] | null> {
  try {
    const { data, error } = await supabase
      .from<SupabaseHistoryRow>('history')
      .select('word_id,term,viewed_at')
      .eq('user_id', userId)
      .order('viewed_at', { ascending: false })
      .limit(HISTORY_LIMIT);

    if (error) {
      console.warn('Não foi possível carregar histórico do Supabase', error.message);
      return null;
    }

    return (data ?? []).map(mapHistoryRow);
  } catch (error) {
    console.warn('Erro ao buscar histórico no Supabase', error);
    return null;
  }
}

export async function getFavorites(userId?: string): Promise<FavoriteEntry[]> {
  const shouldUseRemote = Boolean(userId) && !isTestEnvironment;
  if (shouldUseRemote && userId) {
    const remoteFavorites = await fetchFavoritesFromSupabase(userId);
    if (remoteFavorites) {
      await persistFavorites(remoteFavorites, userId);
      return remoteFavorites;
    }
  }

  return readFavoritesFromStorage(userId);
}

export async function addFavorite(term: string, userId?: string): Promise<FavoriteEntry[]> {
  const shouldUseRemote = Boolean(userId) && !isTestEnvironment;
  if (shouldUseRemote && userId) {
    const createdAt = new Date().toISOString();
    const { error } = await supabase
      .from('favorites')
      .upsert(
        {
          user_id: userId,
          word_id: term,
          term,
          created_at: createdAt,
        },
        { onConflict: 'user_id,word_id' },
      );

    if (error) {
      console.warn('Não foi possível salvar favorito no Supabase', error.message);
    } else {
      const remoteFavorites = await fetchFavoritesFromSupabase(userId);
      if (remoteFavorites) {
        await persistFavorites(remoteFavorites, userId);
        return remoteFavorites;
      }
    }
  }

  const entries = await readFavoritesFromStorage(userId);
  const next: FavoriteEntry[] = [
    {
      wordId: term,
      term,
      createdAt: new Date().toISOString(),
    },
    ...entries.filter((entry) => entry.wordId !== term),
  ];
  await persistFavorites(next, userId);
  return next;
}

export async function removeFavorite(term: string, userId?: string): Promise<FavoriteEntry[]> {
  const shouldUseRemote = Boolean(userId) && !isTestEnvironment;
  if (shouldUseRemote && userId) {
    const { error } = await supabase
      .from('favorites')
      .delete()
      .match({ user_id: userId, word_id: term });
    if (error) {
      console.warn('Não foi possível remover favorito no Supabase', error.message);
    } else {
      const remoteFavorites = await fetchFavoritesFromSupabase(userId);
      if (remoteFavorites) {
        await persistFavorites(remoteFavorites, userId);
        return remoteFavorites;
      }
    }
  }

  const entries = await readFavoritesFromStorage(userId);
  const next = entries.filter((entry) => entry.wordId !== term);
  await persistFavorites(next, userId);
  return next;
}

export async function toggleFavorite(
  term: string,
  isCurrentlyFavorite: boolean,
  userId?: string,
): Promise<FavoriteEntry[]> {
  if (isCurrentlyFavorite) {
    return removeFavorite(term, userId);
  }
  return addFavorite(term, userId);
}

export async function getHistory(userId?: string): Promise<HistoryEntry[]> {
  const shouldUseRemote = Boolean(userId) && !isTestEnvironment;
  if (shouldUseRemote && userId) {
    const remoteHistory = await fetchHistoryFromSupabase(userId);
    if (remoteHistory) {
      await persistHistory(remoteHistory, userId);
      return remoteHistory;
    }
  }

  return readHistoryFromStorage(userId);
}

export async function markWordAsViewed(term: string, userId?: string): Promise<HistoryEntry[]> {
  const nextEntry: HistoryEntry = {
    wordId: term,
    term,
    viewedAt: new Date().toISOString(),
  };
  const shouldUseRemote = Boolean(userId) && !isTestEnvironment;
  if (shouldUseRemote && userId) {
    const { error } = await supabase.from('history').insert({
      user_id: userId,
      word_id: term,
      term,
      viewed_at: nextEntry.viewedAt,
    });
    if (error) {
      console.warn('Não foi possível registrar histórico no Supabase', error.message);
    } else {
      const remoteHistory = await fetchHistoryFromSupabase(userId);
      if (remoteHistory) {
        await persistHistory(remoteHistory, userId);
        return remoteHistory;
      }
    }
  }

  const entries = await readHistoryFromStorage(userId);
  const next = [nextEntry, ...entries].slice(0, HISTORY_LIMIT);
  await persistHistory(next, userId);
  return next;
}

export async function clearHistory(userId?: string): Promise<void> {
  const shouldUseRemote = Boolean(userId) && !isTestEnvironment;
  if (shouldUseRemote && userId) {
    const { error } = await supabase.from('history').delete().eq('user_id', userId);
    if (error) {
      console.warn('Não foi possível limpar histórico no Supabase', error.message);
    }
  }
  await persistHistory([], userId);
}
