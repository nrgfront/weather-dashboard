import { createContext } from 'react';
import type { ThemeMode } from '../theme/theme';

type Language = 'en' | 'fa';

interface SettingsContextType {
  mode: ThemeMode;
  language: Language;
  setMode: (mode: ThemeMode) => void;
  setLanguage: (language: Language) => void;
}

export const SettingsContext = createContext<
  SettingsContextType | undefined
>(undefined);