import { useEffect, useState } from 'react';
import { Platform } from 'react-native';

const isWeb = Platform.OS === 'web';

let useInViewHook: any = null;

if (isWeb) {
  // `react-intersection-observer` only works on web, so only require when available.
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { useInView } = require('react-intersection-observer');
  useInViewHook = useInView;
}

export function useInfiniteWordSearch({ hasMore, isLoading, onLoadMore }: { hasMore: boolean; isLoading: boolean; onLoadMore: () => void }) {
  const [page, setPage] = useState(1);
  const [sentinelRef, inView] = useInViewHook
    ? useInViewHook({ threshold: 0.6 })
    : [null, false];

  useEffect(() => {
    if (!isWeb) {
      return;
    }

    if (inView && hasMore && !isLoading) {
      onLoadMore();
      setPage((current) => current + 1);
    }
  }, [hasMore, inView, isLoading, onLoadMore]);

  return {
    ref: sentinelRef,
    page,
    hasMore,
  };
}
