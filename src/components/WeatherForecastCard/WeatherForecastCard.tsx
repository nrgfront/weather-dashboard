import { Alert, Box, Card, Skeleton, Typography } from "@mui/material";

import { useRef } from "react";
import { useTranslation } from "react-i18next";

import ForecastDayCard from "./ForecastDayCard";
import type { DailyWeather } from "../../types/weather";

import { getWeatherIcon } from "../../utils/weatherIcons";

interface WeatherForecastCardProps {
  daily: DailyWeather | null;
  loading: boolean;
  error: string | null;
}

function WeatherForecastCard({
  daily,
  loading,
  error,
}: WeatherForecastCardProps) {
  const { t, i18n } = useTranslation();

  const locale = i18n.language === "fa" ? "fa-IR" : "en-US";

  const dragRef = useRef<{
    startX: number;
    scrollLeft: number;
  } | null>(null);

  const forecastData = daily
    ? daily.time.map((date, index) => {
        const currentDate = new Date(`${date}T00:00:00Z`);

        const formattedDay = new Intl.DateTimeFormat(locale, {
          weekday: "short",
          timeZone: "UTC",
        }).format(currentDate);

        return {
          id: date,
          day: index === 0 ? t("forecast.today") : formattedDay,
          temperature: daily.temperature_2m_mean[index],
          icon: getWeatherIcon(daily.weather_code[index]),
        };
      })
    : [];

  return (
    <Card
      elevation={0}
      sx={{
        width: "100%",
        maxWidth: "1392px",
        height: "381px",
        boxSizing: "border-box",
        position: "relative",
        overflow: "hidden",
        borderRadius: "24px",
        bgcolor: "weatherCard.main",
        boxShadow: "0px 4px 10px 0px #00000026",
      }}
    >
      <Typography
        sx={{
          position: "absolute",
          top: "24px",
          left: "28.41px",
          width: "409.52px",
          height: "35.16px",
          fontFamily: "Inter, sans-serif",
          fontWeight: 600,
          fontSize: "24px",
          lineHeight: 1,
          color: "text.primary",
        }}
      >
        {t("forecast.title")}
      </Typography>

      <Box
        onPointerDown={(event) => {
          if (event.pointerType !== "mouse") return;

          dragRef.current = {
            startX: event.clientX,
            scrollLeft: event.currentTarget.scrollLeft,
          };

          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!dragRef.current || event.pointerType !== "mouse") return;

          const deltaX = event.clientX - dragRef.current.startX;

          event.currentTarget.scrollLeft = dragRef.current.scrollLeft - deltaX;
        }}
        onPointerUp={() => {
          dragRef.current = null;
        }}
        onPointerCancel={() => {
          dragRef.current = null;
        }}
        sx={{
          position: "absolute",
          top: "89.47px",
          left: "28.41px",
          right: 0,
          height: "265.53px",
          overflowX: "auto",
          overflowY: "hidden",
          borderRadius: "24px",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          "&::-webkit-scrollbar": {
            display: "none",
          },
          cursor: "grab",
          touchAction: "pan-x",
          userSelect: "none",
          "&:active": {
            cursor: "grabbing",
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexWrap: "nowrap",
            gap: "24px",
            width: "max-content",
            height: "266px",
          }}
        >
          {loading ? (
            Array.from({ length: 14 }).map((_, index) => (
              <Box
                key={`skeleton-${index}`}
                sx={{
                  width: "104px",
                  height: "266px",
                  flex: "0 0 104px",
                  boxSizing: "border-box",
                  p: "22px 16px",
                  borderRadius: "24px",
                  bgcolor: "weatherCard2.main",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "space-evenly",
                  gap: "24px",
                }}
              >
                <Box
                  sx={{
                    width: "72px",
                    height: "33px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "12px",
                  }}
                >
                  <Skeleton
                    variant="rounded"
                    width="48px"
                    height="12px"
                    animation="wave"
                  />
                  <Skeleton
                    variant="rounded"
                    width="72px"
                    height="2px"
                    animation="wave"
                  />
                </Box>

                <Skeleton
                  variant="circular"
                  width="72px"
                  height="72px"
                  animation="wave"
                />

                <Skeleton
                  variant="rounded"
                  width="52px"
                  height="20px"
                  animation="wave"
                />
              </Box>
            ))
          ) : error ? (
            <Box
              sx={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                px: 2,
              }}
            >
              <Alert
                severity="error"
                variant="standard"
                sx={{
                  width: "100%",
                  maxWidth: "500px",
                  borderRadius: "12px",
                  "& .MuiAlert-icon": {
                    color: "error.main",
                  },
                  "& .MuiAlert-message": {
                    color: "text.primary",
                    fontSize: "14px",
                  },
                }}
              >
                {t("forecast.error")}
              </Alert>
            </Box>
          ) : forecastData.length === 0 ? (
            <Box
              sx={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                px: 2,
              }}
            >
              <Alert
                severity="warning"
                variant="standard"
                sx={{
                  width: "100%",
                  maxWidth: "500px",
                  borderRadius: "12px",
                  "& .MuiAlert-message": {
                    color: "text.primary",
                    fontSize: "14px",
                  },
                }}
              >
                {t("forecast.noData")}
              </Alert>
            </Box>
          ) : (
            forecastData.map((item) => (
              <ForecastDayCard
                key={item.id}
                day={item.day}
                temperature={item.temperature}
                icon={item.icon}
              />
            ))
          )}
        </Box>
      </Box>
    </Card>
  );
}

export default WeatherForecastCard;
