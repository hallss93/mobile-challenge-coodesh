import { useCallback, useEffect, useState } from 'react';
import { HistoryEntry, getHistory, markWordAsViewed } from '../repos/wordRepository';

export function useWordHistory() {
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    getHistory().then(setHistory);
  }, []);

  const record = useCallback(async (term: string) => {
    const next = await markWordAsViewed(term);
    setHistory(next);
  }, []);

  return {
    history,
    record,
  };
}
