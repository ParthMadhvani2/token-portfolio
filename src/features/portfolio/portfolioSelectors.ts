import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../../app/store";

export const selectWatchlistTokens = (state: RootState) =>
  state.watchlist.tokens;
export const selectWatchlistLoading = (state: RootState) =>
  state.watchlist.loading;
export const selectWatchlistError = (state: RootState) => state.watchlist.error;
export const selectLastUpdated = (state: RootState) =>
  state.portfolio.lastUpdated;
export const selectPortfolioLoading = (state: RootState) =>
  state.portfolio.loading;

export const selectPortfolioData = createSelector(
  [selectWatchlistTokens],
  (tokens) => {
    const total = tokens.reduce((sum, token) => sum + (token.holdings || 0), 0);
    const count = tokens.length;
    return { total, count, hasTokens: count > 0 };
  }
);

export const selectPortfolioTotalWithPrices = (
  priceMap: Record<string, number>
) =>
  createSelector([selectWatchlistTokens], (tokens) => {
    let total = 0;
    tokens.forEach((t) => {
      const price = priceMap[t.id] || 0;
      total += (t.holdings || 0) * price;
    });
    return total;
  });
