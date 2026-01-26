import { asyncStorageAdapter } from '../../../core/storage/asyncStorageAdapter';

const FAVORITES_KEY = '@coodesh:word_favorites';
const HISTORY_KEY = '@coodesh:word_history';
const HISTORY_LIMIT = 50;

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

async function persistFavorites(entries: FavoriteEntry[]) {
  await asyncStorageAdapter.set(FAVORITES_KEY, entries);
}

async function persistHistory(entries: HistoryEntry[]) {
  await asyncStorageAdapter.set(HISTORY_KEY, entries);
}

export async function getFavorites(): Promise<FavoriteEntry[]> {
  return (await asyncStorageAdapter.get<FavoriteEntry[]>(FAVORITES_KEY)) ?? [];
}

export async function addFavorite(term: string): Promise<FavoriteEntry[]> {
  const entries = await getFavorites();
  const next: FavoriteEntry[] = [
    {
      wordId: term,
      term,
      createdAt: new Date().toISOString(),
    },
    ...entries.filter((entry) => entry.wordId !== term),
  ];
  await persistFavorites(next);
  return next;
}

export async function removeFavorite(term: string): Promise<FavoriteEntry[]> {
  const entries = await getFavorites();
  const next = entries.filter((entry) => entry.wordId !== term);
  await persistFavorites(next);
  return next;
}

export async function toggleFavorite(
  term: string,
  isCurrentlyFavorite: boolean,
): Promise<FavoriteEntry[]> {
  if (isCurrentlyFavorite) {
    return removeFavorite(term);
  }
  return addFavorite(term);
}

export async function getHistory(): Promise<HistoryEntry[]> {
  return (await asyncStorageAdapter.get<HistoryEntry[]>(HISTORY_KEY)) ?? [];
}

export async function markWordAsViewed(term: string): Promise<HistoryEntry[]> {
  const entries = await getHistory();
  const nextEntry: HistoryEntry = {
    wordId: term,
    term,
    viewedAt: new Date().toISOString(),
  };
  const next = [nextEntry, ...entries.filter((entry) => entry.wordId !== term)].slice(
    0,
    HISTORY_LIMIT,
  );
  await persistHistory(next);
  return next;
}

export async function clearHistory(): Promise<void> {
  await persistHistory([]);
}
