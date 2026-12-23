import React from 'react';
import Prompt from './Prompt';

const SectionHeading = ({ command, title, subtitle }) => (
  <div className="mb-12">
    <Prompt>{command}</Prompt>
    <h2 className="mt-3 font-display text-3xl font-bold tracking-wide text-accent md:text-5xl">{title}</h2>
    <p className="mt-2 text-lg text-dim">{subtitle}</p>
  </div>
);

export default SectionHeading;
