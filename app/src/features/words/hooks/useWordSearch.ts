import { useEffect, useState } from 'react';
import { searchWord } from '../services/dictionaryService';
import { Word } from '../../../types';

export function useWordSearch(term: string) {
  const [results, setResults] = useState<Word[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const normalizedTerm = term.trim();

    if (!normalizedTerm) {
      setResults([]);
      setError(null);
      setLoading(false);
      return;
    }

    let isActive = true;

    setLoading(true);
    setError(null);

    searchWord(normalizedTerm)
      .then((response) => {
        if (!isActive) return;
        setResults(response);
      })
      .catch((err) => {
        if (!isActive) return;
        const message =
          err instanceof Error ? err.message : 'Não foi possível buscar palavras no momento.';
        setError(message);
      })
      .finally(() => {
        if (!isActive) return;
        setLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, [term]);

  return {
    results,
    loading,
    error,
  };
}
