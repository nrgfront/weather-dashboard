import clearDayIcon from '../assets/images/weather/clear-day.svg';
import partlyCloudyDayIcon from '../assets/images/weather/partly-cloudy-day.svg';
import overcastIcon from '../assets/images/weather/overcast.svg';
import fogIcon from '../assets/images/weather/fog.svg';
import rainIcon from '../assets/images/weather/rain.svg';
import snowIcon from '../assets/images/weather/snow.svg';
import thunderstormsDayRainIcon from '../assets/images/weather/thunderstorms-day-rain.svg';

export function getWeatherIcon(code: number): string {
  if (code === 0) return clearDayIcon;

  if ([1, 2].includes(code)) return partlyCloudyDayIcon;

  if (code === 3) return overcastIcon;

  if ([45, 48].includes(code)) return fogIcon;

  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
    return rainIcon;
  }

  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return snowIcon;
  }

  if ([95, 96, 99].includes(code)) {
    return thunderstormsDayRainIcon;
  }

  return partlyCloudyDayIcon;
}