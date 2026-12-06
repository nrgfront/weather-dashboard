import {
  Box,
  Typography,
  Autocomplete,
  TextField,
  IconButton,
} from "@mui/material";

import { useState } from "react";
import type { CityLocation } from "../../types/location";
import { useSettings } from "../../context/useSettings";
import { useTranslation } from "react-i18next";

import logo from "../../assets/images/logo.png";
import arrowIcon from "../../assets/icons/ArrowDropDownFilled.png";
import settingsIcon from "../../assets/icons/settingsIcon.png";

import SettingsPopover from "../SettingPopover/SettingPopover";

type HeaderProps = {
  username: string;
  onLogout: () => void;
  selectedCity: CityLocation | null;
  onCityChange: (city: CityLocation | null) => void;
  cities: CityLocation[];
  cityLoading: boolean;
  onCitySearch: (query: string) => void;
};

function Header({
  onLogout,
  selectedCity,
  onCityChange,
  cities,
  cityLoading,
  onCitySearch,
}: HeaderProps) {
  const [settingsAnchor, setSettingsAnchor] = useState<HTMLElement | null>(
    null,
  );

  const { mode, language, setMode, setLanguage } = useSettings();

  const { t } = useTranslation();

  const settingsOpen = Boolean(settingsAnchor);

  const handleSettingsClick = (event: React.MouseEvent<HTMLElement>) => {
    setSettingsAnchor(event.currentTarget);
  };

  const handleSettingsClose = () => {
    setSettingsAnchor(null);
  };

  return (
    <Box
      component="header"
      sx={{
        width: "100%",
        minHeight: { xs: "auto", md: "80px" },
        boxSizing: "border-box",
        px: { xs: "12px", md: "24px" },
        py: "12px",
        bgcolor: "background.default",
        boxShadow: "0px 4px 10px 0px #00000026",
        display: "flex",
        alignItems: "center",
      }}
    >
      {/* Frame 30 */}
      <Box
        id="headerContent"
        sx={{
          width: "100%",
          minWidth: 0,
          height: { xs: "auto", md: "56px" },
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "stretch", md: "center" },
          justifyContent: "space-between",
          gap: { xs: "12px", md: 0 },
        }}
      >
        {/* Logo Section */}
        <Box
          id="logosection"
          sx={{
            width: { xs: "auto", lg: "384.25px" },
            height: "56px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            flexShrink: 0,
          }}
        >
          <Box
            component="img"
            src={logo}
            alt="Weather Dashboard"
            sx={{
              width: "56px",
              height: "56px",
              borderRadius: "50px",
              objectFit: "contain",
              flexShrink: 0,
            }}
          />

          <Typography
            sx={{
              width: "188px",
              py: "6px",
              flexShrink: 0,
            }}
          >
            {t("app.title")}
          </Typography>
        </Box>

        {/* Location Section */}
        <Box
          id="locationsection"
          sx={{
            width: { xs: "100%", md: "auto", lg: "795.5px" },
            minWidth: 0,
            height: "fit-content",
            display: "flex",
            alignItems: "center",
            gap: { xs: "12px", md: "20px" },
            justifyContent: "flex-end",
          }}
        >
          {/* Location Autocomplete */}

          <Autocomplete<CityLocation, false, false, false>
            options={cities}
            value={selectedCity}
            loading={cityLoading}
            disableClearable={false}
            filterOptions={(options) => options}
            getOptionLabel={(option) => option.name}
            isOptionEqualToValue={(option, value) => option.id === value.id}
            onChange={(_, newValue) => {
              onCityChange(newValue);
            }}
            onInputChange={(_, newInputValue, reason) => {
              if (reason === "input" || reason === "clear") {
                onCitySearch(newInputValue);
              }
            }}
            popupIcon={
              <Box
                component="img"
                src={arrowIcon}
                alt=""
                sx={{
                  width: "24px",
                  height: "24px",
                  objectFit: "contain",
                }}
              />
            }
            renderOption={(props, option) => (
              <Box component="li" {...props} key={option.id}>
                <Box>
                  <Typography variant="body2">{option.name}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {[option.admin1, option.country].filter(Boolean).join(", ")}
                  </Typography>
                </Box>
              </Box>
            )}
            sx={{
              width: { xs: "auto", md: "295px" },
              flex: { xs: 1, md: "0 0 295px" },
              minWidth: 0,

              "& .MuiOutlinedInput-root": {
                height: "40px",
                padding: "0 12px",
                borderRadius: "4px",
                boxSizing: "border-box",
                transition: "all 0.2s ease",

                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "primary.light",
                },

                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "primary.main",
                  borderWidth: "1.5px",
                },
              },

              "& .MuiOutlinedInput-notchedOutline": {
                borderWidth: "1px",
                borderColor: "divider",
                transition: "border-color 0.2s ease",
              },

              "& .MuiOutlinedInput-input": {
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "24px",
                letterSpacing: "0.15px",
                padding: "8px 0 !important",
                height: "24px",
                boxSizing: "border-box",
              },

              "& .MuiInputLabel-root": {
                fontWeight: 400,
                fontSize: "12px",
                lineHeight: "12px",
                letterSpacing: "0.15px",
                px: "4px",
                backgroundColor: "background.paper",
              },

              "& .MuiInputLabel-root.Mui-focused": {
                color: "primary.main",
              },
            }}
            loadingText={t("header.searchingCities")}
            noOptionsText={t("header.noCitiesFound")}
            renderInput={(params) => (
              <TextField
                {...params}
                label={t("header.searchLocation")}
                variant="outlined"
              />
            )}
          />

          {/* Settings Button */}
          <IconButton
            id="settingsButton"
            onClick={handleSettingsClick}
            aria-label={t("header.settings")}
            sx={{
              width: "40px",
              height: "40px",
              minWidth: "40px",
              padding: "8px",
              border: 1,
              borderColor: "divider",
              borderRadius: "8px",
              backgroundColor: "transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              cursor: "pointer",
              transition: "all 0.2s ease",

              "&:hover": {
                backgroundColor: "action.hover",
                borderColor: "primary.light",
              },

              "&:active": {
                backgroundColor: "action.selected",
                borderColor: "primary.main",
              },

              "&:focus-visible": {
                outline: "2px solid",
                outlineColor: "primary.main",
                outlineOffset: "2px",
              },
            }}
          >
            <Box
              component="img"
              src={settingsIcon}
              alt=""
              sx={{
                width: "18px",
                height: "19px",
                objectFit: "contain",
              }}
            />
          </IconButton>

          {/* Settings Popover */}
          <SettingsPopover
            anchorEl={settingsAnchor}
            open={settingsOpen}
            onClose={handleSettingsClose}
            mode={mode}
            onModeChange={setMode}
            language={language}
            onLanguageChange={setLanguage}
            onLogout={() => {
              handleSettingsClose();
              onLogout();
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}

export default Header;
