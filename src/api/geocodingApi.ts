
import { geocodingClient } from './axios';
import type {
  CityLocation,
  GeocodingResponse,
} from '../types/location';

export async function searchCities(
  cityName: string,
  language: string = 'en',
  signal?: AbortSignal
): Promise<CityLocation[]> {
  const query = cityName.trim();

  if (query.length < 2) {
    return [];
  }

  const response = await geocodingClient.get<GeocodingResponse>(
    '/search',
    {
      params: {
        name: query,
        count: 7,
        language,
        format: 'json',
      },
      signal,
    }
  );

  return response.data.results ?? [];
}
