import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box } from "@mui/material";

import Header from "../../components/Header/Header";
import DashboardContent from "../../components/DashboardContent/DashboardContent";
import Footer from "../../components/Footer/Footer";

import useCitySearch from "../../hooks/useCitySearch";
import useWeather from "../../hooks/useWeather";
import useHistoricalWeather from "../../hooks/useHistoricalWeather";

import type { CityLocation } from "../../types/location";
import { useSettings } from "../../context/useSettings";

function Dashboard() {
  const { language } = useSettings();
  const navigate = useNavigate();

  const username = localStorage.getItem("weather-dashboard-username");

  const [selectedCity, setSelectedCity] = useState<CityLocation | null>(null);

  const {
    cities,
    loading: cityLoading,
    search,
  } = useCitySearch("San Francisco", language === "fa" ? "fa" : "en");

  const activeCity = selectedCity ?? cities[0] ?? null;

  const {
    weather,
    loading: weatherLoading,
    error: weatherError,
  } = useWeather(activeCity?.latitude, activeCity?.longitude);

  const {
    monthlyData,
    loading: historicalLoading,
    error: historicalError,
  } = useHistoricalWeather(activeCity?.latitude, activeCity?.longitude);
  // console.log('Dashboard monthlyData:', monthlyData);

  const handleLogout = () => {
    localStorage.removeItem("weather-dashboard-username");
    navigate("/login");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
      }}
    >
      <Header
        username={username ?? ""}
        onLogout={handleLogout}
        selectedCity={activeCity}
        onCityChange={setSelectedCity}
        cities={cities}
        cityLoading={cityLoading}
        onCitySearch={search}
      />

      <DashboardContent
        selectedCity={activeCity}
        weather={weather}
        weatherLoading={weatherLoading}
        weatherError={weatherError}
        monthlyData={monthlyData}
        historicalLoading={historicalLoading}
        historicalError={historicalError}
        cityLoading={cityLoading}
      />

      <Footer />
    </Box>
  );
}

export default Dashboard;
