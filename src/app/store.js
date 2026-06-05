import { configureStore } from "@reduxjs/toolkit";
import { cryptoApi } from "../services/api";
import cryptoReducer from "../features/crypto/cryptoSlice";
import uiReducer from "../features/ui/uiSlice";
import watchlistReducer from "../features/crypto/watchlistSlice";

export const store = configureStore({
  reducer: {
    crypto: cryptoReducer,
    ui: uiReducer,
    watchlist: watchlistReducer,
    [cryptoApi.reducerPath]: cryptoApi.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(cryptoApi.middleware),
});