import { configureStore } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import watchlistReducer from "../features/watchlist/watchlistSlice";
import portfolioReducer from "../features/portfolio/portfolioSlice";
import { coingeckoApi } from "../api/coingecko";

const watchlistPersistConfig = {
  key: "watchlist",
  storage,
  whitelist: ["tokens"],
};

const portfolioPersistConfig = {
  key: "portfolio",
  storage,
  whitelist: ["lastUpdated"],
};

const persistedWatchlist = persistReducer(
  watchlistPersistConfig,
  watchlistReducer
);
const persistedPortfolio = persistReducer(
  portfolioPersistConfig,
  portfolioReducer
);

export const store = configureStore({
  reducer: {
    watchlist: persistedWatchlist,
    portfolio: persistedPortfolio,
    [coingeckoApi.reducerPath]: coingeckoApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
        ignoredActionPaths: ["payload"],
        ignoredPaths: ["watchlist._persist", "portfolio._persist"],
      },
    }).concat(coingeckoApi.middleware),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
