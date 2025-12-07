import React, { useMemo } from "react";
import DonutChart from "../../components/DonutChart";
import type { Token } from "../watchlist/watchlistSlice";
import type { CoinMarket } from "../../api/coingecko";

interface PortfolioCardProps {
  tokens: Token[];
  prices: Record<string, CoinMarket>;
  lastUpdated: number | null;
}

const COLOR_PALETTE = [
  "#3B82F6", // Blue
  "#EF4444", // Red
  "#10B981", // Green
  "#F59E0B", // Amber
  "#8B5CF6", // Purple
  "#EC4899", // Pink
  "#06B6D4", // Cyan
  "#14B8A6", // Teal
];

export const PortfolioCard: React.FC<PortfolioCardProps> = React.memo(
  ({ tokens, prices, lastUpdated }) => {
    const { totalValue, chartData } = useMemo(() => {
      let total = 0;
      const data: any[] = [];

      tokens.forEach((token, idx) => {
        const price = prices[token.id]?.current_price || 0;
        const value = (token.holdings || 0) * price;
        total += value;

        if (value > 0) {
          data.push({
            id: token.id,
            name: token.symbol.toUpperCase(),
            value,
            color: COLOR_PALETTE[idx % COLOR_PALETTE.length],
          });
        }
      });

      return { totalValue: total, chartData: data };
    }, [tokens, prices]);

    const lastUpdatedText = useMemo(() => {
      if (!lastUpdated) return "Never";

      const now = Date.now();
      const diff = now - lastUpdated;
      const seconds = Math.floor(diff / 1000);
      const minutes = Math.floor(seconds / 60);
      const hours = Math.floor(minutes / 60);

      if (seconds < 60) return "just now";
      if (minutes < 60) return `${minutes}m ago`;
      if (hours < 24) return `${hours}h ago`;

      return new Date(lastUpdated).toLocaleString();
    }, [lastUpdated]);

    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
        {/* Total Card */}
        <div className="bg-linear-to-br from-slate-900 to-slate-800 rounded-xl shadow-lg border border-slate-800 p-6 sm:p-8 flex flex-col justify-between hover:border-slate-700 transition-colors">
          <div>
            <h3 className="text-xs sm:text-sm font-semibold text-slate-400 mb-4 uppercase tracking-widest">
              Portfolio Total
            </h3>
            <p className="text-4xl sm:text-5xl font-bold text-white mb-6">
              $
              {totalValue.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </p>
          </div>
          <div className="text-xs text-slate-500">
            Last updated:{" "}
            <span className="font-medium text-slate-300">
              {lastUpdatedText}
            </span>
          </div>
        </div>

        {/* Donut Chart */}
        <div className="bg-linear-to-br from-slate-900 to-slate-800 rounded-xl shadow-lg border border-slate-800 p-6 sm:p-8 hover:border-slate-700 transition-colors">
          <h3 className="text-xs sm:text-sm font-semibold text-slate-400 mb-4 uppercase tracking-widest">
            Portfolio Total
          </h3>
          <div
            style={{ height: "220px" }}
            className="flex items-center justify-center"
          >
            <DonutChart data={chartData} />
          </div>
        </div>
      </div>
    );
  }
);

PortfolioCard.displayName = "PortfolioCard";

export default PortfolioCard;
