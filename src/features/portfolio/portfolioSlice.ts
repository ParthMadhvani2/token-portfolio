import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface PortfolioState {
  lastUpdated: number | null;
  loading: boolean;
  error: string | null;
}

const initialState: PortfolioState = {
  lastUpdated: null,
  loading: false,
  error: null,
};

const portfolioSlice = createSlice({
  name: "portfolio",
  initialState,
  reducers: {
    setLastUpdated(state, action: PayloadAction<number>) {
      state.lastUpdated = action.payload;
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
  },
});

export const { setLastUpdated, setLoading, setError } = portfolioSlice.actions;
export default portfolioSlice.reducer;
