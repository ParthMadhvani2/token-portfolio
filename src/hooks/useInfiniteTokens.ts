import { useState, useCallback, useRef, useEffect } from "react";
import { useGetCoinListQuery, useSearchCoinsQuery } from "../api/coingecko";

interface UseInfiniteTokensOptions {
  query?: string;
  initialPage?: number;
}

export function useInfiniteTokens(options: UseInfiniteTokensOptions = {}) {
  const { query = "", initialPage = 1 } = options;
  const [page, setPage] = useState(initialPage);
  const [allItems, setAllItems] = useState<any[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const cancelRef = useRef(false);
  const per_page = 50;

  const { data: searchData, isLoading: searchLoading } = useSearchCoinsQuery(
    { query },
    { skip: !query }
  );
  const { data: listData, isLoading: listLoading } = useGetCoinListQuery(
    { page, per_page },
    { skip: !!query }
  );

  const loading = query ? searchLoading : listLoading;
  const items = query ? searchData || [] : listData || [];

  useEffect(() => {
    if (cancelRef.current) return;

    if (query) {
      setAllItems(items);
      setHasMore(false);
    } else {
      if (page === 1) {
        setAllItems(items);
      } else {
        setAllItems((prev) => [...prev, ...items]);
      }
      setHasMore(items.length === per_page);
    }
  }, [items, page, query]);

  const loadMore = useCallback(() => {
    if (!hasMore || loading) return;
    setPage((p) => p + 1);
  }, [hasMore, loading]);

  const reset = useCallback(() => {
    setPage(1);
    setAllItems([]);
    setHasMore(true);
  }, []);

  return {
    items: allItems,
    loading,
    hasMore,
    loadMore,
    reset,
  };
}
