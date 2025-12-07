import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface CoinMarket {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  price_change_percentage_24h: number;
  market_cap: number;
  sparkline_in_7d?: {
    price: number[];
  };
}

export interface CoinInfo {
  id: string;
  symbol: string;
  name: string;
}

export interface TrendingCoin {
  item: {
    id: string;
    name: string;
    symbol: string;
    thumb: string;
  };
}

export const coingeckoApi = createApi({
  reducerPath: "coingeckoApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://api.coingecko.com/api/v3",
    prepareHeaders: (headers) => {
      headers.set("Accept", "application/json");
      return headers;
    },
  }),
  tagTypes: ["Prices", "CoinList", "Trending"],
  endpoints: (builder) => ({
    getPrices: builder.query<CoinMarket[], { ids: string[] }>({
      query: ({ ids }) =>
        `/coins/markets?vs_currency=usd&ids=${ids.join(",")}&sparkline=true&price_change_percentage=24h&order=market_cap_desc&x_cg_pro_api_key=${import.meta.env.VITE_COINGECKO_API_KEY || ""}`,
      providesTags: ["Prices"],
    }),
    // Search for tokens by query (supports name and symbol search)
    searchCoins: builder.query<CoinInfo[], { query: string }>({
      query: ({ query }) =>
        `/search?query=${encodeURIComponent(query)}&x_cg_pro_api_key=${import.meta.env.VITE_COINGECKO_API_KEY || ""}`,
      transformResponse: (response: any) => response.coins || [],
      providesTags: ["CoinList"],
    }),
    // Infinite scroll: token list paginated
    getCoinList: builder.query<CoinInfo[], { page: number; per_page?: number }>(
      {
        query: ({ page, per_page = 50 }) =>
          `/coins/list?per_page=${per_page}&page=${page}&order=market_cap_desc&x_cg_pro_api_key=${import.meta.env.VITE_COINGECKO_API_KEY || ""}`,
        providesTags: ["CoinList"],
      }
    ),
    // Trending coins for Add Token modal trending section
    getTrending: builder.query<TrendingCoin[], void>({
      query: () =>
        `/search/trending?x_cg_pro_api_key=${import.meta.env.VITE_COINGECKO_API_KEY || ""}`,
      transformResponse: (response: any) => response.coins || [],
      providesTags: ["Trending"],
    }),
  }),
});

export const {
  useGetPricesQuery,
  useSearchCoinsQuery,
  useGetCoinListQuery,
  useGetTrendingQuery,
} = coingeckoApi;
