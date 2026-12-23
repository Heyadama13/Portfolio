import React from 'react';

const Prompt = ({ path = '~', children }) => (
  <p aria-hidden="true" className="text-dim">
    <span className="text-accent">ada@accra</span>:{path}$ <span className="text-text">{children}</span>
  </p>
);

export default Prompt;
