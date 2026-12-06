import '@mui/material/styles';

interface LoginColors {
  cloudBackground: string;
  formBackground: string;
  title: string;
  placeholder: string;
}

declare module '@mui/material/styles' {
  interface Palette {
    login: LoginColors;
     footer: {
    background: string;
  };
  }

  interface PaletteOptions {
    login?: LoginColors;
      footer?: {
    background?: string;
  };
  }
}