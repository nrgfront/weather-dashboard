
export interface CityLocation {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  country_code: string;
  admin1?: string;
  timezone?: string;
  population?: number;
}

export interface GeocodingResponse {
  results?: CityLocation[];
  generationtime_ms: number;
}
