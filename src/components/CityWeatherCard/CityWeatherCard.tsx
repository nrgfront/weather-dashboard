import { Alert, Box, Card, Skeleton, Stack, Typography } from "@mui/material";

import { useTranslation } from "react-i18next";

import location from "../../assets/icons/location.svg";
import { getWeatherIcon } from "../../utils/weatherIcons";

export interface CityWeatherCardProps {
  city: string;
  day: string;
  date: string;
  time: string;
  temperature: number;
  description: string;
  feelsLike: number;
  maxTemperature: number;
  minTemperature: number;
  humidity?: number;
  weatherCode: number;
  loading?: boolean;
  error?: string | null;
  noData?: boolean;
  direction?: "ltr" | "rtl";
}

const roundTemperature = (value: number) => {
  return Math.round(value);
};

function CityWeatherCard({
  city,
  day,
  date,
  time,
  temperature,
  description,
  feelsLike,
  maxTemperature,
  minTemperature,

  weatherCode,
  loading = false,
  error = null,
  noData = false,
  direction = "ltr",
}: CityWeatherCardProps) {
  const { t } = useTranslation();

  const cardSx = {
    width: "100%",
    maxWidth: "607px",
    minWidth: 0,
    height: "234px",
    p: "20px 24px",
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: "24px",
    bgcolor: "weatherCard.main",
    boxShadow: "0px 4px 10px 0px #00000026",
    direction,
  };

  if (loading || error || noData) {
    return (
      <Card elevation={0} dir={direction} sx={cardSx}>
        {loading ? (
          <>
            {/* Left Section Skeleton */}
            <Stack
              sx={{
                flex: "0 1 203px",
                minWidth: 0,
                height: "194px",
                alignItems: "flex-start",
                justifyContent: "space-between",
              }}
            >
              <Skeleton variant="rounded" width="173px" height={40} />

              <Box sx={{ width: "100%" }}>
                <Skeleton variant="text" width="115px" height={38} />
                <Stack direction="row" spacing={2}>
                  <Skeleton variant="text" width="95px" />
                  <Skeleton variant="text" width="65px" />
                </Stack>
              </Box>

              <Box sx={{ width: "100%" }}>
                <Skeleton variant="text" width="107px" height={48} />
                <Skeleton variant="text" width="170px" height={20} />
              </Box>
            </Stack>

            {/* Right Section Skeleton */}
            <Stack
              sx={{
                flex: "0 1 187px",
                minWidth: 0,
                height: "194px",
                alignItems: "center",
                justifyContent: "flex-start",
                gap: "13px",
              }}
            >
              <Skeleton
                variant="rounded"
                width="155px"
                height="115px"
                sx={{ mt: "6px" }}
              />

              <Box sx={{ width: "100%" }}>
                <Skeleton
                  variant="text"
                  width="140px"
                  height={39}
                  sx={{ mx: "auto" }}
                />
                <Skeleton
                  variant="text"
                  width="112px"
                  height={19}
                  sx={{ mx: "auto" }}
                />
              </Box>
            </Stack>
          </>
        ) : error ? (
          <Alert
            severity="error"
            variant="standard"
            sx={{
              width: "100%",
              borderRadius: "12px",
              alignItems: "center",
              "& .MuiAlert-icon": {
                color: "error.main",
              },
              "& .MuiAlert-message": {
                color: "text.primary",
                fontSize: "14px",
              },
            }}
          >
            {t("cityWeather.error")}
          </Alert>
        ) : (
          <Alert
            severity="warning"
            variant="standard"
            sx={{
              width: "100%",
              borderRadius: "12px",
              alignItems: "center",
              "& .MuiAlert-message": {
                color: "text.primary",
                fontSize: "14px",
              },
            }}
          >
            {t("cityWeather.noData")}
          </Alert>
        )}
      </Card>
    );
  }

  return (
    <Card elevation={0} dir={direction} sx={cardSx}>
      {/* Left Section */}
      <Stack
        // spacing="16px"
        sx={{
          flex: "0 1 203px",
          minWidth: 0,
          height: "194px",
          alignItems: "flex-start",
          gap: "16px",
        }}
      >
        {/* City Name */}
        <Box
          sx={{
            width: "100%",
            maxWidth: "173px",
            minWidth: 0,
            height: "40px",
            display: "flex",
            alignItems: "center",
            gap: "13px",
            px: "13px",
            py: "10px",
            boxSizing: "border-box",
            borderRadius: "50px",
            bgcolor: "divider",
            justifyContent: "center",
          }}
        >
          <Box
            component="img"
            src={location}
            alt="Settings"
            sx={{
              width: 15,
              height: 20,
            }}
          />

          <Typography
            sx={{
              fontWeight: 500,
              minWidth: 0,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              fontSize: "16px",
              color: "text.disabled",
            }}
          >
            {city}
          </Typography>
        </Box>
        {/* Day and Date */}
        <Box
          sx={{
            width: "203px",
            height: "auto",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: "4px",
            minWidth: 0,
          }}
        >
          {/* Day */}
          <Box
            sx={{
              width: "163px",
              height: "auto",
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              gap: "4px",
            }}
          >
            <Box
              sx={{
                width: "115px",
                height: "38px",
              }}
            >
              <Typography
                sx={{
                  width: "100%",

                  fontWeight: 500,
                  fontSize: "32px",
                  lineHeight: 1,
                  letterSpacing: 0,
                  color: "text.primary",
                  whiteSpace: "nowrap",
                }}
              >
                {day}
              </Typography>
            </Box>
          </Box>

          {/* Date */}
          <Box
            sx={{
              width: "100%",
              height: "auto",
              display: "flex",
              flexDirection: {
                xs: "row",
                md: "column",
                lg: "row",
              },
              alignItems: {
                xs: "center",
                md: "flex-start",
                lg: "center",
              },

              minWidth: 0,
              gap: {
                xs: "20px",
                md: "4px",
                lg: "20px",
              },
              flexWrap: "nowrap",
              "@media (max-width:499px)": {
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "4px",
              },
            }}
          >
            <Typography
              variant="caption"
              sx={{
                whiteSpace: "nowrap",

                fontWeight: "400",
                fontSize: { xs: "14px", md: "12px", lg: "14px" },
                lineHeight: "100%",
                letterSpacing: "0%",
                color: "text.primary",
                "@media (max-width:499px)": {
                  fontSize: "12px",
                },
              }}
            >
              {time}
            </Typography>
            <Typography
              variant="caption"
              sx={{
                whiteSpace: "nowrap",

                fontWeight: "400",
                fontSize: { xs: "14px", md: "12px", lg: "14px" },
                lineHeight: "100%",
                letterSpacing: "0%",
                color: "text.primary",
                "@media (max-width:499px)": {
                  fontSize: "12px",
                },
              }}
            >
              {date}
            </Typography>
          </Box>
        </Box>
        {/* Current Temperature */}
        <Box
          sx={{
            width: "100%",
            height: "auto",
            minWidth: 0,
            display: "flex",
            flexDirection: "column",
            gap: "4px",
          }}
        >
          <Box
            sx={{
              width: "107px",
              height: "auto",
              color: "text.primary",
            }}
          >
            <Typography
              sx={{
                lineHeight: "100%",
                fontWeight: 500,
                fontSize: "40px",
                letterSpacing: "0%",
              }}
            >
              {roundTemperature(temperature)}°C
            </Typography>
          </Box>

          <Box
            sx={{
              width: "100%",
              height: "auto",
              color: "text.primary",
            }}
          >
            <Typography
              variant="caption"
              color="text.primary"
              sx={{
                lineHeight: "100%",
                fontWeight: 400,
                fontSize: "14px",
                letterSpacing: "0%",
              }}
            >
              {t("cityWeather.high")} :
              <Box
                component="span"
                sx={{ fontSize: "18px", fontWeight: 500, mx: 0.3 }}
              >
                {roundTemperature(maxTemperature)}
              </Box>
              {t("cityWeather.low")} :
              <Box
                component="span"
                sx={{ fontSize: "18px", fontWeight: 500, mx: 0.3 }}
              >
                {roundTemperature(minTemperature)}
              </Box>
            </Typography>
          </Box>
        </Box>
      </Stack>
      {/* Right Section */}
      <Stack
        sx={{
          flex: "0 1 187px",
          minWidth: 0,
          height: "194px",
          alignItems: "center",
          justifyContent: "flex-start",
          textAlign: "center",
          gap: "13px",
        }}
      >
        {/* Weather Icon */}
        <Box
          component="img"
          src={getWeatherIcon(weatherCode)}
          alt="Weather"
          sx={{
            width: "155px",
            height: "115px",
            mt: "6px",
            objectFit: "contain",
            flexShrink: 0,
          }}
        />
        <Box>
          {/* Weather Description */}
          <Typography
            sx={{
              fontWeight: 400,
              alignSelf: "flex-start",
              overflowWrap: "anywhere",

              fontSize: "26px",
              lineHeight: "100%",
              letterSpacing: "0%",
              color: "text.primary",
              height: "39px",
              width: "100%",
            }}
          >
            {description}
          </Typography>

          {/* Feels Like */}
          <Typography
            variant="caption"
            sx={{
              alignSelf: "flex-start",
              fontWeight: 400,
              overflowWrap: "anywhere",
              fontSize: "13px",
              lineHeight: "100%",
              letterSpacing: "0%",
              color: "text.primary",
              height: "19px",
              width: "112px",
            }}
          >
            <Box component="span" sx={{ fontSize: "20px", fontWeight: 500 }}>
              {roundTemperature(feelsLike)}°
            </Box>

            <Box
              component="span"
              sx={{
                fontSize: "14px",
                "@media (max-width: 600px)": {
                  fontSize: "12px",
                },
              }}
            >
              {t("cityWeather.feelsLike")}
            </Box>
          </Typography>
        </Box>
      </Stack>
    </Card>
  );
}

export default CityWeatherCard;
