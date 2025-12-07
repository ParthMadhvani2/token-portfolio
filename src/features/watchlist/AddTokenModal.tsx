import React, { useState, useEffect, useCallback, useRef } from "react";
import { useDispatch } from "react-redux";
import { addTokens } from "./watchlistSlice";
import {
  useGetTrendingQuery,
  useGetCoinListQuery,
  useSearchCoinsQuery,
} from "../../api/coingecko";
import Loading from "../../components/Loading";
import type { Token } from "./watchlistSlice";

interface AddTokenModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddTokenModal: React.FC<AddTokenModalProps> = ({
  isOpen,
  onClose,
}) => {
  const dispatch = useDispatch();
  const [search, setSearch] = useState("");
  const [selectedTokens, setSelectedTokens] = useState<Set<string>>(new Set());
  const [showTrending, setShowTrending] = useState(true);
  const [page, setPage] = useState(1);
  const [allItems, setAllItems] = useState<any[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  // API queries
  const { data: trendingData, isLoading: trendingLoading } =
    useGetTrendingQuery(undefined, {
      skip: !showTrending,
    });
  const { data: searchResults, isLoading: searchLoading } = useSearchCoinsQuery(
    { query: search },
    { skip: !search || showTrending }
  );
  const { data: listData, isLoading: listLoading } = useGetCoinListQuery(
    { page, per_page: 50 },
    { skip: !!search || showTrending }
  );

  // Determine current data and loading state
  const isLoading = showTrending
    ? trendingLoading
    : search
      ? searchLoading
      : listLoading;
  const currentData = showTrending
    ? trendingData?.map((item: any) => ({
        id: item.item.id,
        symbol: item.item.symbol,
        name: item.item.name,
        image: item.item.thumb,
      })) || []
    : search
      ? searchResults || []
      : listData || [];

  // Update all items when data changes
  useEffect(() => {
    if (showTrending || search) {
      setAllItems(currentData);
    } else {
      if (page === 1) {
        setAllItems(currentData);
      } else {
        setAllItems((prev) => [...prev, ...currentData]);
      }
    }
  }, [currentData, page, showTrending, search]);

  // Handle infinite scroll
  const handleScroll = useCallback(() => {
    if (!scrollRef.current) return;

    const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
    if (
      scrollHeight - scrollTop - clientHeight < 100 &&
      !isLoading &&
      !search &&
      !showTrending
    ) {
      setPage((p) => p + 1);
    }
  }, [isLoading, search, showTrending]);

  useEffect(() => {
    const element = scrollRef.current;
    if (element) {
      element.addEventListener("scroll", handleScroll);
      return () => element.removeEventListener("scroll", handleScroll);
    }
  }, [handleScroll]);

  const handleToggleSelect = (id: string) => {
    const newSelected = new Set(selectedTokens);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedTokens(newSelected);
  };

  const handleAddToWatchlist = () => {
    const tokensToAdd: Token[] = allItems
      .filter((item) => selectedTokens.has(item.id))
      .map((item) => ({
        id: item.id,
        symbol: item.symbol.toUpperCase(),
        name: item.name,
        image: item.image || item.thumb,
        holdings: 0,
      }));

    if (tokensToAdd.length > 0) {
      dispatch(addTokens(tokensToAdd));
      setSelectedTokens(new Set());
      onClose();
    }
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
    setShowTrending(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-slate-900 rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col border border-slate-800 overflow-hidden">
        {/* Header */}
        <div className="px-4 sm:px-6 py-4 border-b border-slate-800 flex justify-between items-center bg-slate-800/50">
          <h2 className="text-base sm:text-lg font-semibold text-white">
            Search + Add Token Modal
          </h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white text-2xl leading-none transition-colors"
          >
            ×
          </button>
        </div>

        {/* Search Bar */}
        <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-slate-800 bg-slate-800/30">
          <input
            type="text"
            placeholder="Search tokens (e.g., ETH, SOL)..."
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="w-full px-3 sm:px-4 py-2 sm:py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-lime-500 focus:border-transparent"
          />
        </div>

        {/* Tabs */}
        <div className="px-4 sm:px-6 pt-3 sm:pt-4 border-b border-slate-800 flex gap-4 bg-slate-800/20">
          <button
            onClick={() => {
              setShowTrending(true);
              setSearch("");
              setPage(1);
            }}
            className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
              showTrending
                ? "border-lime-500 text-lime-400"
                : "border-transparent text-slate-400 hover:text-slate-300"
            }`}
          >
            Trending
          </button>
          <button
            onClick={() => {
              setShowTrending(false);
              setPage(1);
            }}
            className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
              !showTrending && !search
                ? "border-lime-500 text-lime-400"
                : "border-transparent text-slate-400 hover:text-slate-300"
            }`}
          >
            Browse All
          </button>
        </div>

        {/* Token List */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto">
          {isLoading && allItems.length === 0 ? (
            <Loading variant="skeleton" count={5} />
          ) : allItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12">
              <p className="text-slate-400 text-sm">No tokens found</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-800">
              {allItems.map((token) => (
                <label
                  key={token.id}
                  className="flex items-center gap-3 sm:gap-4 px-4 sm:px-6 py-3 sm:py-3.5 hover:bg-slate-800/50 cursor-pointer transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={selectedTokens.has(token.id)}
                    onChange={() => handleToggleSelect(token.id)}
                    className="w-4 h-4 accent-lime-500 rounded focus:ring-2 focus:ring-lime-500 bg-slate-800 border-slate-600"
                  />
                  {(token.image || token.thumb) && (
                    <img
                      src={token.image || token.thumb}
                      alt={token.name}
                      className="w-6 h-6 rounded-full flex shrink-0"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-white text-sm">
                      {token.name}
                    </p>
                    <p className="text-xs text-slate-500 uppercase">
                      {token.symbol}
                    </p>
                  </div>
                </label>
              ))}
              {isLoading && allItems.length > 0 && (
                <div className="px-6 py-4 flex justify-center">
                  <div className="w-5 h-5 border-2 border-lime-500 border-t-transparent rounded-full animate-spin" />
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 sm:px-6 py-4 border-t border-slate-800 bg-slate-800/30 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4">
          <p className="text-xs sm:text-sm text-slate-400">
            <span className="font-semibold text-white">
              {selectedTokens.size}
            </span>{" "}
            token
            {selectedTokens.size !== 1 ? "s" : ""} selected
          </p>
          <div className="flex gap-2 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="flex-1 sm:flex-none px-4 py-2 text-slate-300 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors text-sm font-medium"
            >
              Cancel
            </button>
            <button
              onClick={handleAddToWatchlist}
              disabled={selectedTokens.size === 0}
              className="flex-1 sm:flex-none px-4 py-2 bg-lime-500 text-slate-950 rounded-lg hover:bg-lime-400 disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed transition-colors text-sm font-semibold"
            >
              Add to Watchlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddTokenModal;
