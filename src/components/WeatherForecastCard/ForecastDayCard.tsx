import { Box, Typography } from "@mui/material";

interface ForecastDayCardProps {
  day: string;
  temperature: number;
  icon: string;
}

function ForecastDayCard({ day, temperature, icon }: ForecastDayCardProps) {
  return (
    <Box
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
      {/* Day name and underline */}
      <Box
        sx={{
          width: "72px",
          height: "33px",
          flexShrink: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <Typography
          sx={{
            width: "72px",
            fontWeight: 500,
            fontSize: "14px",
            lineHeight: 1,
            color: "text.primary",
            textAlign: "center",
            whiteSpace: "nowrap",
          }}
        >
          {day}
        </Typography>

        <Box
          sx={{
            width: "72px",
            height: "2px",
            flexShrink: 0,
            background:
              "linear-gradient(90deg, rgba(54,54,54,0) 0%, #7E7E7E 48.5%, rgba(54,54,54,0) 100%)",
          }}
        />
      </Box>

      {/* Weather icon */}
      <Box
        component="img"
        src={icon}
        alt="Weather condition"
        sx={{
          width: "72px",
          height: "72px",
          objectFit: "contain",
          flexShrink: 0,
        }}
      />

      {/* Temperature */}
      <Typography
        sx={{
          fontWeight: 600,
          fontSize: "20px",
          lineHeight: 1,
          color: "text.primary",
          whiteSpace: "nowrap",
        }}
      >
        {Math.round(temperature)}°C
      </Typography>
    </Box>
  );
}

export default ForecastDayCard;
