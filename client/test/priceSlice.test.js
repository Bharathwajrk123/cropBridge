import { configureStore } from "@reduxjs/toolkit";
import axios from "axios";
import { beforeEach, describe, expect, it, vi } from "vitest";
import priceReducer, { predictPrice } from "../src/redux/slices/priceSlice";

vi.mock("axios", () => ({ default: { post: vi.fn() } }));

describe("price prediction state", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("requests and stores a price prediction", async () => {
    const prediction = { predictedPrice: 42 };
    axios.post.mockResolvedValue({ data: { data: prediction } });
    const store = configureStore({ reducer: { price: priceReducer } });

    const result = await store.dispatch(
      predictPrice({ crop: "wheat", district: "North" })
    );

    expect(axios.post).toHaveBeenCalledWith("/api/price/predict-price", {
      crop: "wheat",
      district: "North",
    });
    expect(result.type).toBe("price/predict/fulfilled");
    expect(store.getState().price).toEqual({
      prediction,
      loading: false,
      error: null,
    });
  });
});
