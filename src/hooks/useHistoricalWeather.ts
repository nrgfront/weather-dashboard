import { useEffect, useState } from "react";

import { getMonthlyTemperatures } from "../api/historicalWeatherApi";
import type { MonthlyTemperature } from "../types/historicalWeather";

function useHistoricalWeather(latitude?: number, longitude?: number) {
  const [monthlyData, setMonthlyData] = useState<MonthlyTemperature[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (latitude === undefined || longitude === undefined) {
      return;
    }

    const controller = new AbortController();

    const timeoutId = setTimeout(async () => {
      setLoading(true);
      setError(null);
      setMonthlyData([]);

      try {
        const result = await getMonthlyTemperatures(
          latitude,
          longitude,
          new Date().getFullYear() - 1,
          controller.signal,
        );

        setMonthlyData(result);
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load historical temperature data",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 0);

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [latitude, longitude]);

  return {
    monthlyData,
    loading,
    error,
  };
}

export default useHistoricalWeather;
