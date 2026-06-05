import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const cryptoApi = createApi({
  reducerPath: "cryptoApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "/api",
  }),

  tagTypes: ["Coins", "CoinDetail", "Chart"],

  endpoints: (builder) => ({

    // 🔥 WE WILL ADD ENDPOINTS ONE BY ONE HERE
    getCoinById: builder.query({
      query: (id = "bitcoin") => `/coins/${id}`,
      providesTags: ["CoinDetail"],
    }),

    getCoinMarketChart: builder.query({
      query: ({ id = "bitcoin", days = "1" }) =>
        `/coins/${id}/market_chart?vs_currency=usd&days=${days}`,

      providesTags: ["Chart"],
    }),

    getCoins: builder.query({
    query: () =>
    `/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1`,
    }),

    getTrendingCoins: builder.query({
        query: () => `/search/trending`,
    }),
    getGlobalData: builder.query({
      query: () => "/global",
    }),
    
  }),
});
export const {
  useGetCoinByIdQuery,
  useGetCoinMarketChartQuery,
  useGetCoinsQuery,
  useGetTrendingCoinsQuery,
  useGetGlobalDataQuery,
} = cryptoApi;