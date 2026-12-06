import { useState, type SyntheticEvent } from "react";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";

import { useTranslation } from "react-i18next";
import { useSettings } from "../../context/useSettings";

import cloud1 from "../../assets/images/cloud1.png";
import cloud2 from "../../assets/images/cloud2.png";
import cloud3 from "../../assets/images/cloud3.png";

function Login() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { language, setLanguage } = useSettings();

  const [username, setUsername] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedUsername = username.trim();

    if (!trimmedUsername) {
      setError(t("login.requiredName"));
      return;
    }

    localStorage.setItem("weather-dashboard-username", trimmedUsername);
    navigate("/dashboard");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        boxSizing: "border-box",
        px: { xs: 3, sm: 4, md: 4 },
        py: { xs: 3, md: 4 },
      }}
    >
      {/* Main Login Card */}
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 960,
          display: "grid",
          gridTemplateColumns: "minmax(0, 506fr) minmax(0, 454fr)",
          overflow: "hidden",
          borderRadius: "12px",
          backgroundColor: "login.formBackground",
          boxShadow: "0px 4px 8px 0px #00000040",

          "@media (max-width: 899px)": {
            gridTemplateColumns: "minmax(0, 1fr)",
          },
        }}
      >
        {/* Left Side - Login Form */}
        <Box
          sx={{
            minWidth: 0,
            minHeight: 560,
            boxSizing: "border-box",
            display: "flex",

            alignItems: "center",
            justifyContent: "center",
            px: "clamp(24px, 6.25vw, 60px)",
            py: 5,

            "@media (max-width: 899px)": {
              minHeight: "auto",
              px: "clamp(24px, 8vw, 60px)",
              py: { xs: 5, sm: 6 },
            },
          }}
        >
          <Box
            component="form"
            onSubmit={handleLogin}
            sx={{
              width: "100%",
              maxWidth: 386,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Typography
              sx={{
                fontSize: "25.63px",
                fontWeight: 700,
                lineHeight: 1.3,
                mb: 4,
                color: "login.title",
              }}
            >
              {t("login.title")}
            </Typography>

            <TextField
              fullWidth
              placeholder={t("login.namePlaceholder")}
              value={username}
              onChange={(event) => {
                setUsername(event.target.value);
                if (error) setError("");
              }}
              error={Boolean(error)}
              helperText={error}
              sx={{
                fontSize: "16px",
                mb: 3,
                "& .MuiOutlinedInput-root": {
                  height: 56,
                },
                "& .MuiInputBase-input::placeholder": {
                  color: "login.placeholder",
                  opacity: 1,
                },
              }}
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                textTransform: "uppercase",
                fontSize: "15px",
                height: 42,
                // textTransform: "none",
                mt: "200px",
                "@media (max-width: 900px)": {
                  mt: "50px",
                },
              }}
            >
              {t("login.submit")}
            </Button>
          </Box>
        </Box>

        {/* Right Side - Clouds */}
        <Box
          sx={{
            position: "relative",
            minWidth: 0,
            minHeight: 560,
            overflow: "hidden",
            backgroundColor: "login.cloudBackground",

            "@media (max-width: 899px)": {
              minHeight: "clamp(260px, 42vw, 360px)",
              height: "clamp(260px, 42vw, 360px)",
            },

            "@media (max-width: 480px)": {
              minHeight: 260,
              height: 260,
            },
          }}
        >
          <Box
            component="img"
            src={cloud1}
            alt={t("login.cloudAlt")}
            sx={{
              position: "absolute",
              width: {
                xs: "30%",
                sm: "28%",
                md: "43.6%",
              },
              height: "auto",
              top: { xs: "0%", sm: "-2%", md: "10%" },
              left: { xs: "60%", sm: "60%", md: "46.5%" },
              filter: `
  drop-shadow(-8px 20px 20px #12064330)
  drop-shadow(-5px 30px 25px #12064325)
  drop-shadow(-12.8px 51.21px 40px #12064335)
`,
            }}
          />

          <Box
            component="img"
            src={cloud2}
            alt="Cloud"
            sx={{
              position: "absolute",
              width: {
                xs: "30%",
                sm: "28%",
                md: "43.6%",
              },
              height: "auto",
              top: { xs: "15%", sm: "15%", md: "29%" },
              left: "7.7%",
              filter: `
  drop-shadow(-8px 20px 20px #12064330)
  drop-shadow(-5px 30px 25px #12064325)
  drop-shadow(-12.8px 51.21px 40px #12064335)
`,
            }}
          />

          <Box
            component="img"
            src={cloud3}
            alt="Cloud"
            sx={{
              position: "absolute",
              width: {
                xs: "30%",
                sm: "28%",
                md: "43.6%",
              },
              height: "auto",
              top: { xs: "43%", sm: "43%", md: "54%" },
              left: { xs: "40%", sm: "40%", md: "46.5%" },
              filter: `
  drop-shadow(-8px 20px 20px #12064330)
  drop-shadow(-5px 30px 25px #12064325)
  drop-shadow(-12.8px 51.21px 40px #12064335)
`,
            }}
          />
        </Box>
      </Paper>

      {/* Language Selector */}
      <FormControl
        variant="standard"
        sx={{
          mt: 5,
          width: 220,
          maxWidth: "100%",
        }}
      >
        <InputLabel id="language-label"> {t("login.language")}</InputLabel>

        <Select
          labelId="language-label"
          value={language}
          onChange={(event) => {
            setLanguage(event.target.value as "en" | "fa");
          }}
        >
          <MenuItem value="en">{t("settings.english")}</MenuItem>
          <MenuItem value="fa"> {t("settings.persian")}</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}

export default Login;
