import React, { ReactNode, createContext, useCallback, useContext, useMemo, useState, useEffect } from 'react';
import { useAuth } from '../../auth/context/AuthContext';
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
  const { user } = useAuth();
  const userId = user?.id;

  useEffect(() => {
    let isActive = true;

    async function loadFavorites() {
      if (!userId) {
        setFavorites([]);
        return;
      }

      const next = await getFavorites(userId);
      if (isActive) {
        setFavorites(next);
      }
    }

    loadFavorites();

    return () => {
      isActive = false;
    };
  }, [userId]);

  const toggleFavorite = useCallback(async (term: string, isFavorite: boolean) => {
    if (!userId) return;
    const next = isFavorite ? await removeFavorite(term, userId) : await addFavorite(term, userId);
    setFavorites(next);
  }, [userId]);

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
