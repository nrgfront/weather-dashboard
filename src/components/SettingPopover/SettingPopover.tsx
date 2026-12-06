import {
  Box,
  Button,
  Divider,
  Popover,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";

import { useTranslation } from "react-i18next";

import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";

import logout from "../../assets/icons/logout.svg";

interface SettingsPopoverProps {
  anchorEl: HTMLElement | null;
  open: boolean;
  onClose: () => void;

  mode: "light" | "dark";
  onModeChange: (mode: "light" | "dark") => void;

  language: "en" | "fa";
  onLanguageChange: (language: "en" | "fa") => void;

  onLogout: () => void;
}

function SettingsPopover({
  anchorEl,
  open,
  onClose,
  mode,
  onModeChange,
  language,
  onLanguageChange,
  onLogout,
}: SettingsPopoverProps) {
  const { t } = useTranslation();

  const sectionTitleSx = {
    fontSize: "16px",
    fontWeight: 400,
    lineHeight: "150%",
    letterSpacing: "0.15px",
    color: "#000",
    py: "6px",
  };

  const toggleGroupSx = {
    width: "188px",
    height: "33px",
    display: "flex",
    gap: 0,

    "& .MuiToggleButtonGroup-grouped": {
      margin: 0,
      borderRadius: 0,
    },

    "& .MuiToggleButton-root": {
      flex: 1,
      minWidth: 0,
      height: "33px",
      padding: 0,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "6px",

      border: "1px solid #D5DDE3",
      borderRadius: 0,

      fontSize: "14px",
      fontWeight: 400,
      lineHeight: "150%",
      letterSpacing: "0.15px",
      textTransform: "none",

      color: "#66727D",
      backgroundColor: "transparent",

      transition: "all 150ms ease",

      "&:first-of-type": {
        borderTopLeftRadius: "4px",
        borderBottomLeftRadius: "4px",
      },

      "&:last-of-type": {
        borderTopRightRadius: "4px",
        borderBottomRightRadius: "4px",
      },

      "&:not(:first-of-type)": {
        borderLeft: 0,
      },

      "&.Mui-selected": {
        color: "#64B5F6",
        backgroundColor: "transparent",
        borderColor: "#64B5F6",

        "&:hover": {
          backgroundColor: "rgba(100, 181, 246, 0.06)",
        },
      },

      "&:hover": {
        backgroundColor: "rgba(100, 181, 246, 0.08)",
        boxShadow: "0 0 0 1px rgba(100, 181, 246, 0.08)",
      },
    },
  };

  return (
    <Popover
      open={open}
      anchorEl={anchorEl}
      onClose={onClose}
      anchorOrigin={{
        vertical: "bottom",
        horizontal: "right",
      }}
      transformOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      sx={{
        mt: "10px",
        "& .MuiPopover-paper": {
          width: "220px",
          height: "240px",
          boxSizing: "border-box",
          padding: "8px 16px",
          borderRadius: "8px",
          backgroundColor: "background.paper",
          boxShadow:
            "0px 5px 5px -3px #00000033, 0px 8px 10px 1px #00000024, 0px 3px 14px 2px #0000001F",
          overflow: "hidden",
        },
      }}
    >
      <Box
        sx={{
          width: "188px",
          height: "224px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Mode Section */}
        <Box
          sx={{
            width: "100%",
            flex: 1,
            minHeight: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-evenly",
            gap: "4px",
            py: 1,
          }}
        >
          <Typography sx={sectionTitleSx}>{t("settings.mode")}</Typography>

          <ToggleButtonGroup
            exclusive
            value={mode}
            onChange={(_, newMode) => {
              if (newMode) onModeChange(newMode);
            }}
            sx={toggleGroupSx}
          >
            <ToggleButton value="light">
              <LightModeOutlinedIcon sx={{ fontSize: "14px" }} />
              {t("settings.light")}
            </ToggleButton>

            <ToggleButton value="dark">
              <DarkModeOutlinedIcon sx={{ fontSize: "14px" }} />
              {t("settings.dark")}
            </ToggleButton>
          </ToggleButtonGroup>
        </Box>

        <Divider />

        {/* Language Section */}
        <Box
          sx={{
            width: "100%",
            flex: 1,
            minHeight: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-evenly",
            gap: "4px",
            boxSizing: "border-box",
            py: 1,
          }}
        >
          <Typography sx={sectionTitleSx}>{t("settings.language")}</Typography>

          <ToggleButtonGroup
            exclusive
            value={language}
            onChange={(_, newLanguage) => {
              if (newLanguage) onLanguageChange(newLanguage);
            }}
            sx={toggleGroupSx}
          >
            <ToggleButton value="en">{t("settings.english")}</ToggleButton>

            <ToggleButton value="fa">{t("settings.persian")}</ToggleButton>
          </ToggleButtonGroup>
        </Box>

        <Divider />

        {/* Exit Section */}
        <Box
          sx={{
            height: "36px",
            flex: "0 0 36px",
            display: "flex",
            alignItems: "flex-end",
          }}
        >
          <Button
            fullWidth
            onClick={onLogout}
            sx={{
              justifyContent: "flex-start",
              alignItems: "center",
              height: "36px",
              padding: "6px 8px",

              color: "#000",

              fontSize: "16px",
              fontWeight: 400,
              lineHeight: "150%",
              letterSpacing: "0.15px",
              textTransform: "none",
              borderRadius: "4px",

              "&:hover": {
                backgroundColor: "rgba(100, 181, 246, 0.08)",
                boxShadow: "0 0 0 1px rgba(100, 181, 246, 0.08)",
              },
            }}
          >
            <Box
              component="img"
              src={logout}
              alt=""
              sx={{
                width: "18px",
                height: "18px",
                objectFit: "contain",
                display: "block",
                marginRight: "5px",
                py: "1px",
              }}
            />

            {t("settings.exit")}
          </Button>
        </Box>
      </Box>
    </Popover>
  );
}

export default SettingsPopover;
