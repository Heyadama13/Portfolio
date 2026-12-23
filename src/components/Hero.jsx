import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const fullName = 'Progress Ada Onuoha';
  const { colors } = useTheme();

  useEffect(() => {
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullName.length) {
        setDisplayText(fullName.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
      }
    }, 100);

    // Cursor blink effect
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);

    return () => {
      clearInterval(typingInterval);
      clearInterval(cursorInterval);
    };
  }, []);

  return (
    <section 
      id="home" 
      className="min-h-screen flex items-center justify-center transition-colors duration-300"
      style={{ background: `linear-gradient(to bottom right, ${colors.bg}, ${colors.bgSecondary}, ${colors.bg})`, color: colors.text }}
    >
      <div className="text-center max-w-4xl px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Hi, I'm <span style={{ color: colors.accent }}>{displayText}</span>
          <span className={showCursor ? 'opacity-100' : 'opacity-0'} style={{ color: colors.accent }}>|</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 animate-fade-in" style={{ color: colors.textSecondary }}>
          A passionate Full Stack Developer creating amazing digital experiences
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up">
          <a 
            href="#portfolio" 
            className="px-8 py-3 rounded-full font-semibold transition duration-300 shadow-lg hover:opacity-90"
            style={{ backgroundColor: colors.accent, color: colors.bg }}
          >
            View My Work
          </a>
          <Link 
            to="/cv" 
            className="border-2 px-8 py-3 rounded-full font-semibold transition duration-300 hover:opacity-90"
            style={{ borderColor: colors.accent, color: colors.accent }}
          >
            View CV
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
