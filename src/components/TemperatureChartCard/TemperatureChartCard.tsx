import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Alert, Box, Card, Typography, useTheme } from "@mui/material";

import { useTranslation } from "react-i18next";

import type { MonthlyTemperature } from "../../types/historicalWeather";

interface TemperatureChartCardProps {
  monthlyData: MonthlyTemperature[];
  loading: boolean;
  error: string | null;
}

function TemperatureChartCard({
  monthlyData,
  loading,
  error,
}: TemperatureChartCardProps) {
  const theme = useTheme();

  const { t, i18n } = useTranslation();

  const isPersian = i18n.language === "fa";

  const safeMonthlyData = monthlyData ?? [];

  const monthNames = t("temperatureChart.months", {
    returnObjects: true,
  }) as string[];

  const temperatureData = safeMonthlyData
    .filter((item) => item.date && Number.isFinite(item.temperature))
    .map((item) => {
      const monthNumber = Number(item.date.slice(5, 7));

      const monthIndex = isPersian ? (monthNumber + 8) % 12 : monthNumber - 1;

      return {
        monthIndex,
        month: monthNames[monthIndex],
        temperature: item.temperature,
      };
    })
    .filter((item) => item.month !== undefined)
    .sort((a, b) => a.monthIndex - b.monthIndex);
 

  return (
    <Card
      elevation={0}
      sx={{
        width: "100%",
        maxWidth: "744px",
        minWidth: 0,
        height: "234px",
        p: "16px",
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
          fontFamily: "Roboto, sans-serif",
          fontWeight: 700,
          fontSize: "18px",
          lineHeight: 1,
          color: "text.secondary",
        }}
      >
        {t("temperatureChart.title")}
      
      </Typography>

      <Box
        sx={{
          position: "absolute",
          top: "65px",
          left: "16px",
          right: "16px",
          height: "150px",
          minWidth: 0,
        }}
      >
        {loading ? (
          <Box
            sx={{
              width: "100%",
              height: "100%",
              color: theme.palette.text.disabled,
              animation: "chartPulse 2.2s ease-in-out infinite",
              "@keyframes chartPulse": {
                "0%, 100%": { opacity: 0.4 },
                "50%": { opacity: 0.75 },
              },
            }}
          >
            <svg
              viewBox="0 0 700 150"
              width="100%"
              height="100%"
              preserveAspectRatio="none"
            >
              {/* Horizontal grid lines */}
              {[20, 55, 90, 125].map((y) => (
                <line
                  key={y}
                  x1="42"
                  y1={y}
                  x2="700"
                  y2={y}
                  stroke={theme.palette.divider}
                  strokeWidth="1"
                  strokeDasharray="4 5"
                />
              ))}

              {/* Vertical axis labels */}
              {[20, 55, 90, 125].map((y) => (
                <rect
                  key={y}
                  x="5"
                  y={y - 3}
                  width="25"
                  height="6"
                  rx="3"
                  fill="currentColor"
                  opacity="0.45"
                />
              ))}

              {/* Chart line */}
              <path
                d="
          M 42 105
          C 75 100, 85 75, 120 80
          S 180 105, 215 72
          S 275 25, 315 48
          S 375 90, 410 65
          S 475 35, 515 55
          S 575 100, 615 68
          S 675 25, 700 35
        "
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Data points */}
              {[
                [42, 105],
                [120, 80],
                [215, 72],
                [315, 48],
                [410, 65],
                [515, 55],
                [615, 68],
                [700, 35],
              ].map(([x, y], index) => (
                <circle
                  key={index}
                  cx={x}
                  cy={y}
                  r="4"
                  fill={theme.palette.background.paper}
                  stroke="currentColor"
                  strokeWidth="2"
                />
              ))}

              {/* Horizontal axis labels */}
              {Array.from({ length: 12 }).map((_, index) => (
                <rect
                  key={index}
                  x={48 + index * 56}
                  y="143"
                  width="22"
                  height="5"
                  rx="2.5"
                  fill="currentColor"
                  opacity="0.45"
                />
              ))}
            </svg>
          </Box>
        ) : error ? (
          <Alert
            severity="error"
            variant="standard"
            sx={{
              width: "100%",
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
            {t("temperatureChart.error")}
          </Alert>
        ) : temperatureData.length === 0 && !loading ? (
          <Box
            sx={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Alert
              severity="warning"
              variant="standard"
              sx={{
                width: "100%",
                borderRadius: "12px",
                "& .MuiAlert-message": {
                  color: "text.primary",
                  fontSize: "14px",
                },
              }}
            >
              {t("temperatureChart.noData")}
            </Alert>
          </Box>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={temperatureData}
              margin={{
                top: 20,
                right: isPersian ? 8 : 12,
                bottom: 0,
                left: 0,
                
              }}
            >
              <defs>
                <linearGradient
                  id="temperatureLine"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="0"
                >
                  <stop offset="2.33%" stopColor="#4CDFE8" />
                  <stop offset="99.97%" stopColor="#7947F7" />
                </linearGradient>

                <linearGradient
                  id="temperatureFill"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="0"
                >
                  <stop offset="2.33%" stopColor="#4CDFE8" stopOpacity={0.05} />
                  <stop
                    offset="99.97%"
                    stopColor="#7947F7"
                    stopOpacity={0.05}
                  />
                </linearGradient>
              </defs>

              <CartesianGrid
                vertical={false}
                stroke="#AAB8C5"
                strokeWidth={1}
                strokeDasharray="3 4"
              />

              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                interval={0}
                padding={isPersian ? { left: 12, right: 10 } : undefined}
                tick={{
                  fill: theme.palette.text.primary,
                  fontSize: 10,
                 
                  fontWeight: 500,
                  lineHeight: "16px",
                }}
                tickMargin={12}
                reversed={isPersian}
              />
              <YAxis
                orientation={isPersian ? "right" : "left"}
                axisLine={false}
                tickLine={false}
                width={isPersian ? 32 : 37}
                tickMargin={isPersian ? 27 : 10}
                tickCount={4}
                tick={{
                  fill: theme.palette.text.primary,
                  fontSize: 10,
                  fontFamily: "Roboto",
                  fontWeight: 500,
                  lineHeight: "16px",
                }}
                tickFormatter={(value: number) =>
                  `${String(value).padStart(2, "0")}°C`
                }
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: theme.palette.background.paper,
                  borderRadius: "8px",
                  border: `1px solid ${theme.palette.divider}`,
                  boxShadow: "0px 2px 8px #00000020",
                  color: theme.palette.text.primary,
                  fontFamily: "IRANYekan, sans-serif",
                  fontSize: "12px",
                }}
                itemStyle={{
                  color: theme.palette.text.primary,
                  fontFamily: "IRANYekan, sans-serif",
                }}
                labelStyle={{
                  color: theme.palette.text.secondary,
                  fontFamily: "IRANYekan, sans-serif",
                }}
                formatter={(value) => [
                  `${Math.round(Number(value))}°C`,
                  t("temperatureChart.temperature"),
                ]}
              />

              <Area
                type="monotone"
                dataKey="temperature"
                stroke="url(#temperatureLine)"
                strokeWidth={2.5}
                fill="url(#temperatureFill)"
                dot={false}
                activeDot={{
                  r: 5,
                  fill: "#4CDFE8",
                  stroke: "#FFFFFF",
                  strokeWidth: 2,
                }}
                
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </Box>
    </Card>
  );
}

export default TemperatureChartCard;
