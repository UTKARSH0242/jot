import React, { createContext, useState, useContext, useMemo } from 'react';
import { lightColors, darkColors, spacing, typography, borderRadius } from '../constants/theme';

const ThemeContext = createContext({});

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => setIsDarkMode(prev => !prev);

  const theme = useMemo(() => ({
    isDarkMode,
    colors: isDarkMode ? darkColors : lightColors,
    spacing,
    typography: {
      title: { ...typography.title, color: isDarkMode ? darkColors.text : lightColors.text },
      subtitle: { ...typography.subtitle, color: isDarkMode ? darkColors.text : lightColors.text },
      body: { ...typography.body, color: isDarkMode ? darkColors.text : lightColors.text },
      caption: { ...typography.caption, color: isDarkMode ? darkColors.textMuted : lightColors.textMuted },
    },
    borderRadius
  }), [isDarkMode]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
