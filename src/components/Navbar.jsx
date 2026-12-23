import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);
  const { colors } = useTheme();

  return (
    <nav 
      className="fixed w-full z-10 top-0 shadow-lg transition-colors duration-300"
      style={{ backgroundColor: colors.bg, color: colors.text }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="shrink-0">
            <a href="#home" onClick={closeMenu} className="text-2xl font-bold">
              <span style={{ fontFamily: 'Montserrat, sans-serif', color: colors.accent }}>a</span>
              <span style={{ fontFamily: 'Outfit, sans-serif', color: colors.accentDark }}>DA</span>
            </a>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-baseline space-x-4">
              <a href="#home" className="px-3 py-2 rounded-md text-sm font-medium transition duration-300 hover:opacity-80" style={{ color: colors.text }}>Home</a>
              <a href="#about" className="px-3 py-2 rounded-md text-sm font-medium transition duration-300 hover:opacity-80" style={{ color: colors.text }}>About</a>
              <a href="#services" className="px-3 py-2 rounded-md text-sm font-medium transition duration-300 hover:opacity-80" style={{ color: colors.text }}>Services</a>
              <a href="#portfolio" className="px-3 py-2 rounded-md text-sm font-medium transition duration-300 hover:opacity-80" style={{ color: colors.text }}>Portfolio</a>
              <a href="#contact" className="px-3 py-2 rounded-md text-sm font-medium transition duration-300 hover:opacity-80" style={{ color: colors.text }}>Contact</a>
            </div>
            <ThemeToggle />
          </div>
          <div className="flex items-center md:hidden">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="ml-2 inline-flex items-center justify-center p-2 rounded-md transition duration-300"
              style={{ color: colors.text }}
            >
              <div className="w-6 h-6 relative flex flex-col justify-center items-center">
                <span className={`block w-6 h-0.5 bg-current transform transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-0.5' : '-translate-y-1.5'}`}></span>
                <span className={`block w-6 h-0.5 bg-current transition-all duration-300 ${isOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                <span className={`block w-6 h-0.5 bg-current transform transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-0.5' : 'translate-y-1.5'}`}></span>
              </div>
            </button>
          </div>
        </div>
      </div>
      <div 
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}
        style={{ backgroundColor: colors.bg }}
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          <a href="#home" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium transition duration-300 hover:opacity-80" style={{ color: colors.text }}>Home</a>
          <a href="#about" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium transition duration-300 hover:opacity-80" style={{ color: colors.text }}>About</a>
          <a href="#services" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium transition duration-300 hover:opacity-80" style={{ color: colors.text }}>Services</a>
          <a href="#portfolio" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium transition duration-300 hover:opacity-80" style={{ color: colors.text }}>Portfolio</a>
          <a href="#contact" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium transition duration-300 hover:opacity-80" style={{ color: colors.text }}>Contact</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
