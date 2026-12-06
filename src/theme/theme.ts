import { createTheme } from "@mui/material/styles";
import IRYekan from "../assets/fonts/IRYekan.ttf";

declare module "@mui/material/styles" {
  interface Palette {
    weatherCard: {
      main: string;
    };
    weatherCard2: {
      main: string;
    };
  }

  interface PaletteOptions {
    weatherCard?: {
      main: string;
    };
    weatherCard2?: {
      main: string;
    };
  }
}

export type ThemeMode = "light" | "dark";

export const createAppTheme = (
  mode: ThemeMode,
  direction: "ltr" | "rtl" = "ltr",
) => {
  const isLight = mode === "light";

  return createTheme({
    direction,
    palette: {
      mode,

      // Primary - TSL Blue
      primary: {
        main: "#009CD8",
        light: "#98D8F1",
        dark: "#10598E",
        contrastText: "#FFFFFF",
      },

      // Background
      background: {
        default: isLight ? "#F3FAFE" : "#151D32",
        paper: isLight ? "#FFFFFF" : "#25262E",
      },

      // Weather Cards
      weatherCard: {
        main: isLight ? "#E1E9EE" : "#292F45",
      },

      weatherCard2: {
        main: isLight ? "#CDD9E0" : "#3F4861",
      },

      // Text
      text: {
        primary: isLight ? "#003464" : "#F3F4F7",
        secondary: isLight ? "#1B2767" : "#F3F4F7",
        disabled: isLight ? "#3D4852" : "#3D4852",
      },

      // Border and Divider
      divider: isLight ? "#CDD9E0" : "#CDD9E0",

      login: {
        cloudBackground: mode === "dark" ? "#3E4660" : "#D3E1E7",

        formBackground: mode === "dark" ? "#292F45" : "#FFFFFF",

        title: mode === "dark" ? "#F3F4F7" : "#050F24",

        placeholder: mode === "dark" ? "#B3B3B3" : "#0000009d",
      },

      //footer
      footer: {
        background:
          mode === "dark"
            ? "linear-gradient(90deg, #292F45 0%, #3F4861 50.5%, #151D32 98%)"
            : "linear-gradient(90deg, #F3FAFE 0%, rgba(204, 221, 221, 0.619608) 51%, #F3FAFE 100%)",
      },

      // Interaction states
      action: {
        hover: isLight
          ? "rgba(0, 156, 216, 0.08)"
          : "rgba(152, 216, 241, 0.12)",

        selected: isLight
          ? "rgba(0, 156, 216, 0.16)"
          : "rgba(152, 216, 241, 0.20)",

        focus: isLight
          ? "rgba(0, 156, 216, 0.20)"
          : "rgba(152, 216, 241, 0.24)",
      },
      // Error
      error: {
        main: isLight ? "#F44336" : "#D32F2F",
        light: isLight ? "#E57373" : "#F44336",
        dark: isLight ? "#D32F2F" : "#E57373",
      },

      // Warning
      warning: {
        main: isLight ? "#FF9800" : "#F57C00",
        light: isLight ? "#FFB74D" : "#FF9800",
        dark: isLight ? "#F57C00" : "#FFB74D",
      },

      // Success
      success: {
        main: isLight ? "#4CAF50" : "#388E3C",
        light: isLight ? "#81C784" : "#4CAF50",
        dark: isLight ? "#388E3C" : "#81C784",
      },
      // Info
      info: {
        main: "#2196F3",
        light: "#64B5F6",
        dark: "#1976D2",
      },
    },

    // Typography
    typography: {
      fontFamily: '"IRANYekan", Roboto, sans-serif',
    },

    // Border radius
    shape: {
      borderRadius: 8,
    },

    // Component styles
    components: {
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            transition: "all 0.2s ease",

            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: "primary.light",
            },

            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: "primary.main",
              borderWidth: "1.5px",
            },
          },

          notchedOutline: {
            borderColor: "divider",
            transition: "border-color 0.2s ease",
          },
        },
      },

      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: "none",
            transition: "all 0.2s ease",
          },
        },
      },

      MuiIconButton: {
        styleOverrides: {
          root: {
            transition: "all 0.2s ease",

            "&:hover": {
              backgroundColor: "action.hover",
            },
          },
        },
      },
      MuiCssBaseline: {
        styleOverrides: `
      @font-face {
        font-family: 'IRANYekan';
        src: url(${IRYekan}) format('truetype');
        font-weight: 400;
        font-style: normal;
      }
    `,
      },
    },
  });
};

// // رنگ اصلی
// color: 'primary.main'

// // رنگ روشن اصلی
// backgroundColor: 'primary.light'

// // رنگ تیره اصلی
// color: 'primary.dark'

// // پس‌زمینه
// backgroundColor: 'background.default'

// // پس‌زمینه کارت
// backgroundColor: 'background.paper'

// // حاشیه
// borderColor: 'divider'

// // Hover
// backgroundColor: 'action.hover'

// // رنگ خطا
// color: 'error.main'

