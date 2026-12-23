import React from 'react';

// "ADA" drawn as circuit traces: the crossbars end in solder points and the D
// holds a prompt sign. favicon.svg is the A on its own.
const Logo = ({ className = '', animated = false }) => (
  <svg viewBox="2 2 99 35.5" className={`${className} ${animated ? 'logo-draw' : ''}`} fill="none" aria-hidden="true">
    <g stroke="currentColor" strokeWidth="5">
      <path pathLength="1" d="M4.5 37.5V14L14 4.5H29.5V37.5" />
      <path pathLength="1" d="M29.5 24.5H16" />
      {/* Starts partway down the stem so that all the corners are joined. */}
      <path pathLength="1" d="M40.5 20V4.5H54L63.5 14V25.5L54 35H40.5V20" />
      <path pathLength="1" d="M73.5 37.5V14L83 4.5H98.5V37.5" />
      <path pathLength="1" d="M98.5 24.5H85" />
    </g>
    <g className="logo-nodes" fill="var(--logo-node)">
      <circle cx="15" cy="24.5" r="4" />
      <path d="M48 13.5L54.5 19.75L48 26" fill="none" stroke="var(--logo-node)" strokeWidth="3.5" />
      <circle cx="84" cy="24.5" r="4" />
    </g>
  </svg>
);

export default Logo;
