
export interface NasaPowerResponse {
  properties: {
    parameter: {
      T2M: Record<string, number>;
    };
  };
}

export interface MonthlyTemperature {
  date: string;
  temperature: number;
}
