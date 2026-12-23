import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft, FiDownload } from 'react-icons/fi';
import Pane from '../components/Pane';

const CVPage = () => {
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
    <main className="mx-auto min-h-screen max-w-6xl px-4 py-8">
      <h1 className="sr-only">CV of Progress Ada Onuoha</h1>
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <Link to="/" className="btn btn-solid">
          <FiArrowLeft aria-hidden="true" className="h-5 w-5" />
          Back to Home
        </Link>
        <a href="/Progress Ada Onuoha Resume.pdf" download="Progress Ada Onuoha Resume.pdf" className="btn">
          <FiDownload aria-hidden="true" className="h-5 w-5" />
          Download CV
        </a>
      </div>
      <Pane title="ada@accra: ~/cv">
        {isLoading && (
          <p className="absolute inset-0 flex items-center justify-center gap-2 text-lg text-dim">
            Loading CV <span className="cursor" />
          </p>
        )}
        <iframe
          src="/Progress Ada Onuoha Resume.pdf"
          className="w-full pt-4"
          style={{
            height: 'calc(100vh - 180px)',
            minHeight: '600px',
            opacity: isLoading ? 0 : 1,
            transition: 'opacity 0.3s ease-in-out'
          }}
          title="CV - Progress Ada Onuoha"
          onLoad={() => setPdfLoaded(true)}
        />
      </Pane>
    </main>
  );
};

export default CVPage;
