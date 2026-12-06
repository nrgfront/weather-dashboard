
import { weatherClient } from './axios';
import type { WeatherResponse } from '../types/weather';

export async function getWeather(
  latitude: number,
  longitude: number,
  signal?: AbortSignal
): Promise<WeatherResponse> {
  const response = await weatherClient.get<WeatherResponse>(
    '/forecast',
    {
      params: {
        latitude,
        longitude,
        current: [
          'temperature_2m',
          'relative_humidity_2m',
          'apparent_temperature',
          'is_day',
          'precipitation',
          'weather_code',
          'wind_speed_10m',
          'wind_direction_10m',
        ].join(','),
        daily: [
          'weather_code',
          'temperature_2m_max',
          'temperature_2m_min',
          'temperature_2m_mean',
          'precipitation_probability_max',
        ].join(','),
        temperature_unit: 'celsius',
        wind_speed_unit: 'kmh',
        timezone: 'auto',
        forecast_days: 14,
      },
      signal,
    }
  );

  return response.data;
}
