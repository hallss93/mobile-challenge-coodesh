import {
  collection,
  DocumentData,
  getDocs,
  limit,
  orderBy,
  QueryDocumentSnapshot,
  query,
  startAfter,
} from 'firebase/firestore';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { firestore } from '../../../core/firebase/firestoreClient';

const PAGE_SIZE = 24;
export function useWordCatalog() {
  const [terms, setTerms] = useState<string[]>([]);
  const [cursor, setCursor] = useState<QueryDocumentSnapshot<DocumentData> | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [isFetching, setIsFetching] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  const fetchPage = useCallback(async (after: QueryDocumentSnapshot<DocumentData> | null) => {
    setIsFetching(true);
    try {
      const baseQuery = query(
        collection(firestore, 'words'),
        orderBy('term'),
        limit(PAGE_SIZE),
      );
      const pageQuery = after ? query(baseQuery, startAfter(after)) : baseQuery;
      const snapshot = await getDocs(pageQuery);

      if (snapshot.empty) {
        setHasMore(false);
        return;
      }

      const fetchedTerms = snapshot.docs.map((doc) => {
        const { term } = doc.data();
        if (typeof term === 'string' && term.trim().length > 0) {
          return term.trim();
        }
        return doc.id;
      });

      setTerms((current) => {
        const merged = [...current, ...fetchedTerms];
        return merged;
      });

      setCursor(snapshot.docs[snapshot.docs.length - 1]);
      if (snapshot.docs.length < PAGE_SIZE) {
        setHasMore(false);
      }
    } catch (error) {
      console.error('Erro ao carregar palavras do Firebase:', error);
      setHasMore(false);
    } finally {
      setIsFetching(false);
      setInitialLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPage(null);
  }, [fetchPage]);

  const loadMore = useCallback(() => {
    if (isFetching || !hasMore) {
      return;
    }
    fetchPage(cursor);
  }, [cursor, fetchPage, hasMore, isFetching]);

  const entries = useMemo(() => {
    return terms;
  }, [terms]);

  return {
    entries,
    loadMore,
    hasMore,
    loading: initialLoading,
    loadingMore: isFetching && !initialLoading,
  };
}
