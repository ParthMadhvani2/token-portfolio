import React, { useState, useEffect, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useGetPricesQuery } from "../api/coingecko";
import {
  selectWatchlistTokens,
  selectLastUpdated,
} from "../features/portfolio/portfolioSelectors";
import { setLastUpdated } from "../features/portfolio/portfolioSlice";
import PortfolioCard from "../features/portfolio/PortfolioCard";
import WatchlistTable from "../features/watchlist/WatchlistTable";
import AddTokenModal from "../features/watchlist/AddTokenModal";
import Error from "../components/Error";
import Loading from "../components/Loading";

export const Home: React.FC = () => {
  const dispatch = useDispatch();
  const tokens = useSelector(selectWatchlistTokens);
  const lastUpdated = useSelector(selectLastUpdated);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pricesMap, setPricesMap] = useState<Record<string, any>>({});

  const tokenIds = tokens.map((t) => t.id);
  const {
    data: pricesData,
    isLoading: pricesLoading,
    error: pricesError,
    refetch,
  } = useGetPricesQuery({ ids: tokenIds }, { skip: tokenIds.length === 0 });

  useEffect(() => {
    if (pricesData) {
      const map: Record<string, any> = {};
      pricesData.forEach((price) => {
        map[price.id] = price;
      });
      setPricesMap(map);
      dispatch(setLastUpdated(Date.now()));
    }
  }, [pricesData, dispatch]);

  const handleRefreshPrices = useCallback(() => {
    refetch();
  }, [refetch]);

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-white">Token Portfolio</h1>
            <p className="text-sm text-slate-400 mt-1">
              Track your crypto holdings
            </p>
          </div>
          <div className="flex items-center gap-4">
            <ConnectButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Error State */}
        {pricesError && (
          <div className="mb-6">
            <Error
              message="Failed to load token prices. Please check your connection and try again."
              onRetry={handleRefreshPrices}
            />
          </div>
        )}

        {/* Portfolio Overview */}
        {tokens.length > 0 && (
          <PortfolioCard
            tokens={tokens}
            prices={pricesMap}
            lastUpdated={lastUpdated}
          />
        )}

        {/* Watchlist Section */}
        <div className="bg-linear-to-br from-slate-900 to-slate-800 rounded-xl shadow-lg border border-slate-800 overflow-hidden">
          {/* Header */}
          <div className="px-4 sm:px-6 py-4 border-b border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-800/30">
            <h2 className="text-lg sm:text-xl font-semibold text-white flex items-center gap-2">
              <span className="text-yellow-400 text-xl">★</span> Watchlist
            </h2>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                onClick={handleRefreshPrices}
                disabled={pricesLoading}
                className="flex-1 sm:flex-none px-3 sm:px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg transition-colors font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                ↻ Refresh
              </button>
              <button
                onClick={() => setIsModalOpen(true)}
                className="flex-1 sm:flex-none px-3 sm:px-4 py-2 bg-lime-500 hover:bg-lime-400 text-slate-950 rounded-lg transition-colors font-semibold text-sm whitespace-nowrap"
              >
                + Add Token
              </button>
            </div>
          </div>

          {/* Content */}
          {pricesLoading && tokens.length > 0 ? (
            <div className="p-4 sm:p-6">
              <Loading variant="skeleton" count={5} />
            </div>
          ) : (
            <WatchlistTable tokens={tokens} prices={pricesMap} />
          )}
        </div>

        {/* Add Token Modal */}
        <AddTokenModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </main>
    </div>
  );
};

export default Home;
