import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : true; // Default to dark
  });

  useEffect(() => {
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  const theme = {
    isDark,
    toggleTheme,
    colors: isDark ? {
      // Dark theme
      bg: '#2D2D2D',
      bgSecondary: '#3D3D3D',
      bgTertiary: '#1F1F1F',
      text: '#F5E6E0',
      textSecondary: '#B8A9A9',
      textMuted: '#E8D8D8',
      accent: '#D4A5A5',
      accentDark: '#C48B8B',
      border: 'rgba(212, 165, 165, 0.3)',
    } : {
      // Light theme
      bg: '#FFFFFF',
      bgSecondary: '#F8F4F2',
      bgTertiary: '#EDE8E5',
      text: '#2D2D2D',
      textSecondary: '#6B5B5B',
      textMuted: '#4A4A4A',
      accent: '#D4A5A5',
      accentDark: '#C48B8B',
      border: 'rgba(212, 165, 165, 0.5)',
    }
  };

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};
