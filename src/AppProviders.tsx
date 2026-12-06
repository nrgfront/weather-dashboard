import { useMemo } from 'react';

import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import rtlPlugin from 'stylis-plugin-rtl';

import { ThemeProvider, CssBaseline } from '@mui/material';

import App from './App';
import { createAppTheme } from './theme/theme';
import { useSettings } from './context/useSettings';

export default function AppProviders() {
  const { mode, language } = useSettings();

  const direction = language === 'fa' ? 'rtl' : 'ltr';

  const theme = useMemo(
    () => createAppTheme(mode, direction),
    [mode, direction]
  );

  const cache = useMemo(
    () =>
      createCache({
        key: language === 'fa' ? 'muirtl' : 'mui',
        stylisPlugins: language === 'fa' ? [rtlPlugin] : [],
      }),
    [language]
  );

  return (
    <CacheProvider value={cache}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <App />
      </ThemeProvider>
    </CacheProvider>
  );
}