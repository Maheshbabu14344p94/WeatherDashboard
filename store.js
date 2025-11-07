import { configureStore } from "@reduxjs/toolkit";
import weatherReducer from "../features/weather/weatherSlice";
import uiReducer from "../features/ui/uiSlice";

export const store = configureStore({
  reducer: {
    weather: weatherReducer,
    ui: uiReducer,
  },
});
