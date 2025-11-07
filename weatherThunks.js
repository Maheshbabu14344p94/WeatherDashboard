import { createAsyncThunk } from "@reduxjs/toolkit";
import { fetchCurrentWeather, fetchForecast } from "../../api/weatherApi";

export const getWeatherData = createAsyncThunk(
  "weather/fetchWeather",
  async (city) => {
    const current = await fetchCurrentWeather(city);
    const forecast = await fetchForecast(city);
    return { name: city, current, forecast };
  }
);
