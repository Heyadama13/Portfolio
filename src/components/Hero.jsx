import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import CommandLine from './CommandLine';
import Pane from './Pane';
import PixelLogo from './PixelLogo';
import Prompt from './Prompt';

const FULL_NAME = 'Progress Ada Onuoha';

const FACTS = [
  ['role', 'Full Stack Developer'],
  ['base', 'Accra, Ghana'],
  ['uptime', '2+ years'],
  ['front', 'React, Tailwind CSS'],
  ['back', 'Node.js, Python'],
  ['data', 'MongoDB'],
];

const Hero = () => {
  const [typed, setTyped] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? FULL_NAME.length : 0
  );

  useEffect(() => {
    if (typed >= FULL_NAME.length) return;
    const timer = setTimeout(() => setTyped(typed + 1), 70);
    return () => clearTimeout(timer);
  }, [typed]);

  return (
    <section id="home" className="mx-auto flex min-h-screen max-w-7xl items-center px-4 pt-24 pb-12 sm:px-6 lg:px-8">
      <Pane title="ada@accra: ~" className="w-full">
        <div className="grid gap-12 px-5 py-10 md:px-8 lg:grid-cols-[1.7fr_1fr] lg:items-center lg:py-16">
          <div>
            <Prompt>whoami</Prompt>
            <h1 className="mt-3 font-display font-bold">
              <span className="block text-xl md:text-2xl">Hi, I'm</span>{' '}
              <span className="sr-only">{FULL_NAME}</span>
              {/* The untyped letters stay in place, hidden, so the page doesn't jump. */}
              <span aria-hidden="true" className="mt-2 block text-[clamp(2rem,9.5vw,4.25rem)] leading-[1.12] text-accent">
                {FULL_NAME.slice(0, typed)}
                <span className="relative"><span className="cursor absolute top-[0.08em] left-[0.08em]" /></span>
                <span className="invisible">{FULL_NAME.slice(typed)}</span>
              </span>
            </h1>
            <div className="mt-10">
              <Prompt>cat role.txt</Prompt>
              <p className="mt-2 max-w-xl text-lg md:text-xl">
                A passionate Full Stack Developer creating amazing digital experiences
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a href="#portfolio" className="btn btn-solid">View My Work</a>
              <Link to="/cv" className="btn">View CV</Link>
            </div>
          </div>
          <div>
            <PixelLogo className="mb-8 hidden w-full max-w-xs text-accent lg:block" />
            <dl className="space-y-1">
              {FACTS.map(([key, value]) => (
                <div key={key} className="flex gap-4">
                  <dt className="w-16 shrink-0 text-accent">{key}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <CommandLine />
      </Pane>
    </section>
  );
};

export default Hero;
