import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface Token {
  id: string;
  symbol: string;
  name: string;
  image?: string;
  holdings: number;
}

export interface WatchlistState {
  tokens: Token[];
  loading: boolean;
  error: string | null;
}

const initialState: WatchlistState = {
  tokens: [],
  loading: false,
  error: null,
};

const watchlistSlice = createSlice({
  name: "watchlist",
  initialState,
  reducers: {
    addTokens(state, action: PayloadAction<Token[]>) {
      // Avoid duplicates by id
      const ids = new Set(state.tokens.map((t) => t.id));
      action.payload.forEach((t) => {
        if (!ids.has(t.id)) {
          state.tokens.push({ ...t, holdings: t.holdings || 0 });
        }
      });
      state.error = null;
    },
    updateHoldings(
      state,
      action: PayloadAction<{ id: string; holdings: number }>
    ) {
      const token = state.tokens.find((t) => t.id === action.payload.id);
      if (token) {
        token.holdings = Math.max(0, action.payload.holdings); // Prevent negative holdings
      }
    },
    removeToken(state, action: PayloadAction<string>) {
      state.tokens = state.tokens.filter((t) => t.id !== action.payload);
    },
    setTokens(state, action: PayloadAction<Token[]>) {
      state.tokens = action.payload;
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
  },
});

export const {
  addTokens,
  updateHoldings,
  removeToken,
  setTokens,
  setLoading,
  setError,
} = watchlistSlice.actions;
export default watchlistSlice.reducer;
