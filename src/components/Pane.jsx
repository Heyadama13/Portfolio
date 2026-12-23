import React from 'react';

// A console pane: a square frame with its title set into the top border.
const Pane = ({ title, className = '', children }) => (
  <div className={`relative border border-line ${className}`}>
    <span aria-hidden="true" className="absolute -top-3.5 left-4 z-1 bg-bg px-2 text-sm leading-7 text-dim">
      {title}
    </span>
    {children}
  </div>
);

export default Pane;
