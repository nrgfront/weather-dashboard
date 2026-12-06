
import axios from 'axios';

export const geocodingClient = axios.create({
  baseURL: 'https://geocoding-api.open-meteo.com/v1',
  timeout: 15000,
});

export const weatherClient = axios.create({
  baseURL: 'https://api.open-meteo.com/v1',
  timeout: 15000,
});

export const nasaClient = axios.create({
  baseURL: 'https://power.larc.nasa.gov/api/temporal/monthly',
  timeout: 20000,
});
