import { useCallback, useEffect, useState } from 'react';
import { HistoryEntry, getHistory, markWordAsViewed, clearHistory } from '../repos/wordRepository';
import { useAuth } from '../../auth/context/AuthContext';

export function useWordHistory() {
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const { user } = useAuth();
  const userId = user?.id;

  useEffect(() => {
    let isActive = true;

    async function loadHistory() {
      const next = await getHistory(userId);
      if (isActive) {
        setHistory(next);
      }
    }

    loadHistory();

    return () => {
      isActive = false;
    };
  }, [userId]);

  const record = useCallback(
    async (term: string) => {
      const next = await markWordAsViewed(term, userId);
      setHistory(next);
    },
    [userId],
  );

  const reset = useCallback(async () => {
    await clearHistory(userId);
    setHistory([]);
  }, [userId]);

  return {
    history,
    record,
    reset,
  };
}
