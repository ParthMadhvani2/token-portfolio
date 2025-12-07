import React, { memo, useCallback } from "react";
import { useDispatch } from "react-redux";
import { updateHoldings, removeToken } from "./watchlistSlice";
import Sparkline from "../../components/Sparkline";
import type { Token } from "./watchlistSlice";
import type { CoinMarket } from "../../api/coingecko";

interface WatchlistTableProps {
  tokens: Token[];
  prices: Record<string, CoinMarket>;
}

const TableRow = memo(
  ({
    token,
    price,
    onUpdateHoldings,
    onRemove,
  }: {
    token: Token;
    price?: CoinMarket;
    onUpdateHoldings: (id: string, holdings: number) => void;
    onRemove: (id: string) => void;
  }) => {
    const handleHoldingsChange = useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = parseFloat(e.target.value) || 0;
        onUpdateHoldings(token.id, value);
      },
      [token.id, onUpdateHoldings]
    );

    const currentPrice = price?.current_price || 0;
    const change24h = price?.price_change_percentage_24h || 0;
    const value = (token.holdings || 0) * currentPrice;
    const sparklineData = price?.sparkline_in_7d?.price || [];

    return (
      <tr className="border-b border-slate-800 hover:bg-slate-800/30 transition-colors">
        {/* Token Info */}
        <td className="px-3 sm:px-4 py-3 sm:py-4">
          <div className="flex items-center gap-2 sm:gap-3">
            {price?.image && (
              <img
                src={price.image}
                alt={token.name}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex shrink-0"
              />
            )}
            <div className="min-w-0">
              <p className="font-medium text-white text-sm sm:text-base truncate">
                {token.name}
              </p>
              <p className="text-xs text-slate-500 uppercase">{token.symbol}</p>
            </div>
          </div>
        </td>

        {/* Price */}
        <td className="px-3 sm:px-4 py-3 sm:py-4 text-right">
          <p className="font-semibold text-white text-sm sm:text-base">
            ${currentPrice.toFixed(2)}
          </p>
        </td>

        {/* 24h Change % */}
        <td className="px-3 sm:px-4 py-3 sm:py-4 text-right">
          <p
            className={`font-semibold text-sm sm:text-base ${
              change24h >= 0 ? "text-emerald-400" : "text-red-400"
            }`}
          >
            {change24h >= 0 ? "+" : ""}
            {change24h.toFixed(2)}%
          </p>
        </td>

        {/* Sparkline */}
        <td className="px-2 sm:px-4 py-3 sm:py-4">
          {sparklineData && sparklineData.length > 0 ? (
            <div className="w-28 h-10 bg-slate-800/50 rounded border border-slate-700/50">
              <Sparkline
                data={sparklineData}
                color={change24h >= 0 ? "#10B981" : "#EF4444"}
              />
            </div>
          ) : (
            <div className="w-28 h-10 bg-slate-800 rounded flex items-center justify-center border border-slate-700">
              <span className="text-xs text-slate-600">—</span>
            </div>
          )}
        </td>

        {/* Holdings (Editable) */}
        <td className="px-3 sm:px-4 py-3 sm:py-4">
          <input
            type="number"
            min="0"
            step="0.0001"
            value={token.holdings || 0}
            onChange={handleHoldingsChange}
            className="w-20 sm:w-24 px-2 py-1 bg-slate-800 border border-slate-700 rounded-md text-sm text-white focus:outline-none focus:ring-2 focus:ring-lime-500 focus:border-transparent"
          />
        </td>

        {/* Value */}
        <td className="px-3 sm:px-4 py-3 sm:py-4 text-right">
          <p className="font-semibold text-white text-sm sm:text-base">
            ${value.toFixed(2)}
          </p>
        </td>

        {/* Actions */}
        <td className="px-3 sm:px-4 py-3 sm:py-4 text-right">
          <button
            onClick={() => onRemove(token.id)}
            className="px-2 py-1 text-red-400 hover:bg-red-500/20 rounded-md text-sm font-medium transition-colors"
            title="Remove token"
          >
            ✕
          </button>
        </td>
      </tr>
    );
  }
);

TableRow.displayName = "TableRow";

export const WatchlistTable: React.FC<WatchlistTableProps> = memo(
  ({ tokens, prices }) => {
    const dispatch = useDispatch();

    const handleUpdateHoldings = useCallback(
      (id: string, holdings: number) => {
        dispatch(updateHoldings({ id, holdings }));
      },
      [dispatch]
    );

    const handleRemove = useCallback(
      (id: string) => {
        dispatch(removeToken(id));
      },
      [dispatch]
    );

    if (tokens.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-12 sm:py-16 px-4">
          <svg
            className="w-12 h-12 sm:w-16 sm:h-16 text-slate-700 mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M12 6v6m0 0v6m0-6h6m0 0h6M6 12a6 6 0 1112 0 6 6 0 01-12 0z"
            />
          </svg>
          <h3 className="text-base sm:text-lg font-semibold text-white mb-2">
            No tokens in your watchlist
          </h3>
          <p className="text-slate-400 text-sm text-center mb-4 max-w-xs">
            Add tokens to track their prices and manage your portfolio
          </p>
        </div>
      );
    }

    return (
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm sm:text-base">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-800/50">
              <th className="px-3 sm:px-4 py-3 sm:py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">
                Token
              </th>
              <th className="px-3 sm:px-4 py-3 sm:py-4 text-right text-xs font-semibold text-slate-300 uppercase tracking-wider">
                Price
              </th>
              <th className="px-3 sm:px-4 py-3 sm:py-4 text-right text-xs font-semibold text-slate-300 uppercase tracking-wider">
                24h %
              </th>
              <th className="px-3 sm:px-4 py-3 sm:py-4 text-center text-xs font-semibold text-slate-300 uppercase tracking-wider">
                7d
              </th>
              <th className="px-3 sm:px-4 py-3 sm:py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">
                Holdings
              </th>
              <th className="px-3 sm:px-4 py-3 sm:py-4 text-right text-xs font-semibold text-slate-300 uppercase tracking-wider">
                Value
              </th>
              <th className="px-3 sm:px-4 py-3 sm:py-4 text-right text-xs font-semibold text-slate-300 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {tokens.map((token) => (
              <TableRow
                key={token.id}
                token={token}
                price={prices[token.id]}
                onUpdateHoldings={handleUpdateHoldings}
                onRemove={handleRemove}
              />
            ))}
          </tbody>
        </table>
        <div className="px-3 sm:px-4 py-3 sm:py-4 border-t border-slate-800 bg-slate-800/20 text-slate-400 text-xs sm:text-sm">
          Showing{" "}
          <span className="font-semibold text-white">{tokens.length}</span>{" "}
          token{tokens.length !== 1 ? "s" : ""}
        </div>
      </div>
    );
  }
);

WatchlistTable.displayName = "WatchlistTable";

export default WatchlistTable;
