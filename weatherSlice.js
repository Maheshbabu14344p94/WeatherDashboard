import { createSlice } from "@reduxjs/toolkit";
import { getWeatherData } from "./weatherThunks";

const initialState = {
  cities: [],
  status: "idle",
  error: null,
};

const weatherSlice = createSlice({
  name: "weather",
  initialState,
  reducers: {
    addCity: (state, action) => {
      if (!state.cities.find((c) => c.name === action.payload.name)) {
        state.cities.push(action.payload);
      }
    },
    removeCity: (state, action) => {
      state.cities = state.cities.filter((c) => c.name !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getWeatherData.pending, (state) => {
        state.status = "loading";
      })
      .addCase(getWeatherData.fulfilled, (state, action) => {
        state.status = "succeeded";
        const cityData = action.payload;
        const index = state.cities.findIndex((c) => c.name === cityData.name);
        if (index >= 0) {
          state.cities[index] = cityData;
        } else {
          state.cities.push(cityData);
        }
      })
      .addCase(getWeatherData.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export const { addCity, removeCity } = weatherSlice.actions;
export default weatherSlice.reducer;
