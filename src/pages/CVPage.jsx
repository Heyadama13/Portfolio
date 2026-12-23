import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const CVPage = () => {
  const { colors } = useTheme();
  const [isLoading, setIsLoading] = useState(true);
  const [pdfLoaded, setPdfLoaded] = useState(false);
  const [minTimeElapsed, setMinTimeElapsed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMinTimeElapsed(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (pdfLoaded && minTimeElapsed) {
      setIsLoading(false);
    }
  }, [pdfLoaded, minTimeElapsed]);

  return (
    <div 
      className="min-h-screen pt-20 pb-8 transition-colors duration-300"
      style={{ backgroundColor: colors.bg, color: colors.text }}
    >
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <Link 
            to="/"
            className="flex items-center gap-2 px-4 py-2 rounded-full font-semibold transition duration-300 hover:opacity-80"
            style={{ backgroundColor: colors.accent, color: colors.bg }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </Link>
          <a 
            href="/Progress Ada Onuoha Resume.pdf"
            download="Progress Ada Onuoha Resume.pdf"
            className="flex items-center gap-2 px-4 py-2 rounded-full font-semibold transition duration-300 hover:opacity-80 border-2"
            style={{ borderColor: colors.accent, color: colors.accent }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download CV
          </a>
        </div>
        <div 
          className="rounded-lg overflow-hidden shadow-2xl relative"
          style={{ backgroundColor: colors.bgSecondary }}
        >
          {isLoading && (
            <div 
              className="absolute inset-0 flex flex-col items-center justify-center gap-4"
              style={{ backgroundColor: colors.bgSecondary }}
            >
              <div className="relative">
                <div 
                  className="w-16 h-16 rounded-full animate-spin"
                  style={{ 
                    border: `4px solid ${colors.border}`,
                    borderTopColor: colors.accent 
                  }}
                />
                <div 
                  className="absolute inset-2 rounded-full animate-spin"
                  style={{ 
                    border: `4px solid ${colors.border}`,
                    borderBottomColor: colors.accentDark,
                    animationDirection: 'reverse',
                    animationDuration: '0.8s'
                  }}
                />
              </div>
              <p 
                className="text-lg font-medium animate-pulse"
                style={{ color: colors.textSecondary }}
              >
                Loading CV...
              </p>
            </div>
          )}
          <iframe
            src="/Progress Ada Onuoha Resume.pdf"
            className="w-full"
            style={{ 
              height: 'calc(100vh - 180px)', 
              minHeight: '600px',
              opacity: isLoading ? 0 : 1,
              transition: 'opacity 0.3s ease-in-out'
            }}
            title="CV - Progress Ada Onuoha"
            onLoad={() => setPdfLoaded(true)}
          />
        </div>
      </div>
    </div>
  );
};

export default CVPage;
