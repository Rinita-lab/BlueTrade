import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedCoin: null,
  timeRange: "1D",
  currency: "usd",
};

const cryptoSlice = createSlice({
  name: "crypto",
  initialState,
  reducers: {
    setSelectedCoin: (state, action) => {
      state.selectedCoin = action.payload;
    },

    setTimeRange: (state, action) => {
      state.timeRange = action.payload;
    },

    setCurrency: (state, action) => {
      state.currency = action.payload;
    },
  },
});

export const {
  setSelectedCoin,
  setTimeRange,
  setCurrency,
} = cryptoSlice.actions;

export default cryptoSlice.reducer;