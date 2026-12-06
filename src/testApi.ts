
import { getMonthlyTemperatures } from './api/historicalWeatherApi';

async function testHistoricalWeather() {
  try {
    const temperatures = await getMonthlyTemperatures(
      35.6892,
      51.3890
    );

    console.log('NASA POWER - Monthly Temperatures:');
    console.table(temperatures);

    console.log('Number of months:', temperatures.length);
  } catch (error) {
    console.error('NASA POWER request failed:', error);
  }
}

testHistoricalWeather();
