import { useEffect, useState } from "react";
import { getWeather } from "../api/weatherApi";
import type { WeatherResponse } from "../types/weather";

interface WeatherState {
  key: string;
  data: WeatherResponse | null;
  loading: boolean;
  error: string | null;
}

function useWeather(latitude?: number, longitude?: number) {
  const requestKey =
    latitude !== undefined && longitude !== undefined
      ? `${latitude},${longitude}`
      : "";

  const [state, setState] = useState<WeatherState>({
    key: "",
    data: null,
    loading: false,
    error: null,
  });

  useEffect(() => {
    if (!requestKey || latitude === undefined || longitude === undefined) {
      return;
    }

    const controller = new AbortController();

    const fetchWeather = async () => {
      try {
        const result = await getWeather(latitude, longitude, controller.signal);

        if (!controller.signal.aborted) {
          setState({
            key: requestKey,
            data: result,
            loading: false,
            error: null,
          });
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setState({
            key: requestKey,
            data: null,
            loading: false,
            error:
              err instanceof Error
                ? err.message
                : "Unable to load weather data",
          });
        }
      }
    };

    fetchWeather();

    return () => {
      controller.abort();
    };
  }, [latitude, longitude, requestKey]);

  const isCurrentRequest = state.key === requestKey;

  const weather = isCurrentRequest ? state.data : null;

  const loading = Boolean(requestKey) && (!isCurrentRequest || state.loading);

  const error = isCurrentRequest ? state.error : null;

  return {
    weather,
    loading,
    error,
  };
}

export default useWeather;
