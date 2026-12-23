import React, { createContext, useContext, useState, useLayoutEffect } from 'react';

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

  // The colours for each theme are in index.css.
  useLayoutEffect(() => {
    const name = isDark ? 'dark' : 'light';
    document.documentElement.dataset.theme = name;
    localStorage.setItem('theme', name);
  }, [isDark]);

  const toggleTheme = () => setIsDark((dark) => !dark);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
