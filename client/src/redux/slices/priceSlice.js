import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Async thunk for predicting price
export const predictPrice = createAsyncThunk(
  "price/predict",
  async ({ crop, district }, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_URL}/price/predict-price`, {
        crop,
        district,
      });
      return response.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to predict price"
      );
    }
  }
);

const priceSlice = createSlice({
  name: "price",
  initialState: {
    prediction: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearPrediction: (state) => {
      state.prediction = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(predictPrice.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(predictPrice.fulfilled, (state, action) => {
        state.loading = false;
        state.prediction = action.payload;
      })
      .addCase(predictPrice.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearPrediction } = priceSlice.actions;
export default priceSlice.reducer;
