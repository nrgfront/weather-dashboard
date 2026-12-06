import { useEffect, useState } from "react";
import { searchCities } from "../api/geocodingApi";
import type { CityLocation } from "../types/location";

function useCitySearch(initialQuery = "San Francisco", language = "en") {
  const [query, setQuery] = useState(initialQuery);
  const [cities, setCities] = useState<CityLocation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const trimmedQuery = query.trim();

    if (trimmedQuery.length < 2) {
      return;
    }

    const controller = new AbortController();

    const timeoutId = setTimeout(async () => {
      setLoading(true);
      setError(null);

      try {
        const results = await searchCities(
          trimmedQuery,
          language,
          controller.signal,
        );

        setCities(results);
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(
            err instanceof Error ? err.message : "Unable to search cities",
          );
          setCities([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 400);

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [query, language]);

  return {
    cities,
    loading,
    error,
    search: setQuery,
  };
}

export default useCitySearch;
