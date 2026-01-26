import React, { ReactNode, createContext, useCallback, useContext, useMemo, useState, useEffect } from 'react';
import {
  addFavorite,
  FavoriteEntry,
  getFavorites,
  removeFavorite,
} from '../../words/repos/wordRepository';

type FavoritesContextValue = {
  favorites: FavoriteEntry[];
  toggleFavorite: (term: string, isFavorite: boolean) => Promise<void>;
  isFavorite: (term: string) => boolean;
};

const FavoritesContext = createContext<FavoritesContextValue | undefined>(undefined);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<FavoriteEntry[]>([]);

  useEffect(() => {
    getFavorites().then(setFavorites);
  }, []);

  const toggleFavorite = useCallback(async (term: string, isFavorite: boolean) => {
    const next = isFavorite ? await removeFavorite(term) : await addFavorite(term);
    setFavorites(next);
  }, []);

  const isFavorite = useCallback(
    (term: string) => favorites.some((entry) => entry.wordId === term),
    [favorites],
  );

  const value = useMemo(
    () => ({
      favorites,
      toggleFavorite,
      isFavorite,
    }),
    [favorites, toggleFavorite, isFavorite],
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
}
