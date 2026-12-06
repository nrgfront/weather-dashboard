
import { nasaClient } from './axios';
import type {
  NasaPowerResponse,
  MonthlyTemperature,
} from '../types/historicalWeather';

export async function getMonthlyTemperatures(
  latitude: number,
  longitude: number,
  year: number = new Date().getFullYear() - 1,
  signal?: AbortSignal
): Promise<MonthlyTemperature[]> {
  const response = await nasaClient.get<NasaPowerResponse>(
    '/point',
    {
      params: {
        parameters: 'T2M',
        community: 'SB',
        longitude,
        latitude,
        format: 'JSON',
        start: year,
        end: year,
      },
      signal,
    }
  );

  const monthlyData = response.data.properties.parameter.T2M;



return Object.entries(monthlyData)
  .filter(([key, value]) => {
    const month = Number(key.slice(4, 6));
    const temperature = Number(value);

    return (
      /^\d{6}$/.test(key) &&
      month >= 1 &&
      month <= 12 &&
      Number.isFinite(temperature) &&
      temperature !== -999
    );
  })
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([key, value]) => ({
    date: `${key.slice(0, 4)}-${key.slice(4, 6)}`,
    temperature: Number(value),
  }));
}
