'use client';
import { createContext, useContext, useEffect } from 'react';
import { usePreference } from './usePreference';
import { ThemeName, theme as themeConfig } from '@/content.config';

const ThemeContext = createContext<{
  theme: ThemeName;
  setTheme: (t: ThemeName) => void;
}>({ theme: 'amber', setTheme: () => {} });

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = usePreference<ThemeName>(
    'portfolio-theme', themeConfig.options, themeConfig.default as ThemeName
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
