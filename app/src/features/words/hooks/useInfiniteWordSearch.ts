import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';

export type UseInfiniteWordSearchOptions = {
  hasMore: boolean;
  onLoadMore: () => void;
};

export function useInfiniteWordSearch({ hasMore, onLoadMore }: UseInfiniteWordSearchOptions) {
  const [page, setPage] = useState(1);
  const { ref, inView } = useInView({ threshold: 0.5 });

  useEffect(() => {
    if (inView && hasMore) {
      onLoadMore();
      setPage((current) => current + 1);
    }
  }, [hasMore, inView, onLoadMore]);

  return {
    ref,
    page,
    hasMore,
  };
}
