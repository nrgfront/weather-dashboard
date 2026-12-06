import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";

import CityWeatherCard from "../CityWeatherCard/CityWeatherCard";
import TemperatureChartCard from "../TemperatureChartCard/TemperatureChartCard";
import WeatherForecastCard from "../WeatherForecastCard/WeatherForecastCard";

import type { CityLocation } from "../../types/location";
import type { WeatherResponse } from "../../types/weather";
import type { MonthlyTemperature } from "../../types/historicalWeather";

interface DashboardContentProps {
  selectedCity: CityLocation | null;
  weather: WeatherResponse | null;
  weatherLoading: boolean;
  weatherError: string | null;
  monthlyData: MonthlyTemperature[];
  historicalLoading: boolean;
  historicalError: string | null;
  cityLoading: boolean;
}

function getWeatherDescriptionKey(code: number): string {
  if (code === 0) return "clearSky";
  if (code === 1) return "mainlyClear";
  if (code === 2) return "partlyCloudy";
  if (code === 3) return "overcast";

  if (code === 45 || code === 48) return "fog";

  if ([51, 53, 55].includes(code)) return "drizzle";
  if ([56, 57].includes(code)) return "freezingDrizzle";

  if ([61, 63, 65].includes(code)) return "rain";
  if ([66, 67].includes(code)) return "freezingRain";

  if ([71, 73, 75].includes(code)) return "snow";
  if (code === 77) return "snowGrains";

  if ([80, 81, 82].includes(code)) return "rainShowers";
  if ([85, 86].includes(code)) return "snowShowers";

  if (code === 95) return "thunderstorm";
  if ([96, 99].includes(code)) return "thunderstormWithHail";

  return "unknown";
}

function getLocalDateParts(dateTime: string, locale: string) {
  const [datePart, timePart] = dateTime.split("T");

  const [year, month, day] = datePart.split("-").map(Number);
  const [hours, minutes] = timePart.split(":").map(Number);

  const date = new Date(Date.UTC(year, month - 1, day));

  const dayName = new Intl.DateTimeFormat(locale, {
    weekday: "long",
    timeZone: "UTC",
  }).format(date);

  const formattedDate = new Intl.DateTimeFormat(locale, {
    calendar: locale === "fa-IR" ? "persian" : "gregory",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);

  let formattedTime: string;

  if (locale === "fa-IR") {
    const period =
      hours >= 0 && hours < 6
        ? "بامداد"
        : hours >= 6 && hours < 12
          ? "صبح"
          : hours >= 12 && hours < 16
            ? "ظهر"
            : hours >= 16 && hours < 19
              ? "عصر"
              : "شب";

    const displayHours = hours % 12 || 12;

    const persianNumbers = new Intl.NumberFormat("fa-IR", {
      minimumIntegerDigits: 2,
      useGrouping: false,
    });

    formattedTime = `${persianNumbers.format(displayHours)}:${persianNumbers.format(minutes)} ${period}`;
  } else {
    formattedTime = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: "UTC",
    }).format(date);
  }
  return {
    dayName,
    formattedDate,
    formattedTime,
  };
}

function DashboardContent({
  selectedCity,
  weather,
  weatherLoading,
  weatherError,
  monthlyData,
  historicalLoading,
  historicalError,
  cityLoading,
}: DashboardContentProps) {
  const direction = "ltr" as const;

  const hasWeatherData = selectedCity !== null && weather !== null;
  const { t, i18n } = useTranslation();

  const locale = i18n.language === "fa" ? "fa-IR" : "en-US";

  const dateParts = hasWeatherData
    ? getLocalDateParts(weather.current.time, locale)
    : null;

  return (
    <Box
      component="main"
      id="dashboardContent"
      dir={direction}
      sx={{
        width: "calc(100% - 48px)",
        maxWidth: "1392px",
        minHeight: "643px",
        mx: "auto",
        mt: "28px",
        mb: "103px",
        display: "flex",
        flexDirection: "column",
        gap: "28px",
        boxSizing: "border-box",
        direction,
      }}
    >
      {/* Top Section */}
      <Box
        dir={direction}
        sx={{
          width: "100%",
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            md: "minmax(0, 607fr) minmax(0, 744fr)",
          },
          columnGap: { xs: 0, md: "41px" },
          rowGap: { xs: "20px", md: 0 },
          alignItems: "stretch",
          direction,
        }}
      >
        {/* City Weather Card */}
        <CityWeatherCard
          direction={direction}
          city={selectedCity?.name ?? ""}
          day={dateParts?.dayName ?? ""}
          date={dateParts?.formattedDate ?? ""}
          time={dateParts?.formattedTime ?? ""}
          temperature={weather?.current.temperature_2m ?? 0}
          description={
            weather
              ? t(
                  `weatherConditions.${getWeatherDescriptionKey(
                    weather.current.weather_code,
                  )}`,
                )
              : ""
          }
          feelsLike={weather?.current.apparent_temperature ?? 0}
          maxTemperature={weather?.daily.temperature_2m_max[0] ?? 0}
          minTemperature={weather?.daily.temperature_2m_min[0] ?? 0}
          humidity={weather?.current.relative_humidity_2m}
          weatherCode={weather?.current.weather_code ?? 0}
          loading={cityLoading || weatherLoading}
          error={weatherError}
          noData={!selectedCity}
        />

        {/* Average Monthly Temperature Chart */}
        <TemperatureChartCard
          monthlyData={monthlyData}
          loading={historicalLoading}
          error={historicalError}
        />
      </Box>

      {/* Bottom Section */}
      <Box sx={{ width: "100%" }}>
        <WeatherForecastCard
          daily={weather?.daily ?? null}
          loading={cityLoading || weatherLoading}
          error={weatherError}
        />
      </Box>
    </Box>
  );
}

export default DashboardContent;
