import { useCallback, useEffect, useState } from 'react';
import { FavoriteEntry, addFavorite, getFavorites, removeFavorite } from '../repos/wordRepository';

export function useFavorites() {
  const [favorites, setFavorites] = useState<FavoriteEntry[]>([]);

  useEffect(() => {
    getFavorites().then(setFavorites);
  }, []);

  const toggle = useCallback(async (term: string, isFavorite: boolean) => {
    const next = isFavorite ? await removeFavorite(term) : await addFavorite(term);
    setFavorites(next);
  }, []);

  const isFavorite = useCallback(
    (term: string) => favorites.some((item) => item.wordId === term),
    [favorites],
  );

  return {
    favorites,
    toggle,
    isFavorite,
  };
}
