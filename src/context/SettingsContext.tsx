import i18n from "../i18n";

import { useEffect, useState } from "react";

import type { ReactNode } from "react";
import type { ThemeMode } from "../theme/theme";

import { SettingsContext } from "./settingsContextValue.";
interface SettingsProviderProps {
  children: ReactNode;
}

export function SettingsProvider({ children }: SettingsProviderProps) {
  const [mode, setMode] = useState<ThemeMode>(() => {
    const savedMode = localStorage.getItem("weather-dashboard-mode");
    return savedMode === "dark" ? "dark" : "light";
  });

  const [language, setLanguage] = useState<"en" | "fa">(() => {
    const savedLanguage = localStorage.getItem("weather-dashboard-language");
    return savedLanguage === "fa" ? "fa" : "en";
  });

  useEffect(() => {
    localStorage.setItem("weather-dashboard-mode", mode);
  }, [mode]);

  useEffect(() => {
    localStorage.setItem("weather-dashboard-language", language);

    document.documentElement.lang = language;
    document.documentElement.dir = language === "fa" ? "rtl" : "ltr";

    i18n.changeLanguage(language);
  }, [language]);

  return (
    <SettingsContext.Provider
      value={{
        mode,
        language,
        setMode,
        setLanguage,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}
