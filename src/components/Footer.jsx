import React from 'react';
import { SECTIONS, SOCIALS } from '../data/site';
import Logo from './Logo';

const Footer = () => (
  <footer className="mt-12 border-t border-line py-8 text-dim">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
        <a href="#home" aria-label="Ada, home" className="text-accent">
          <Logo className="h-7" />
        </a>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {SECTIONS.map(({ id, label }) => (
            <a key={id} href={`#${id}`} className="transition-colors hover:text-accent">{label}</a>
          ))}
        </div>
        <div className="flex gap-2">
          {SOCIALS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="p-2 transition-colors hover:text-accent"
            >
              <social.Icon aria-hidden="true" className="h-5 w-5" />
            </a>
          ))}
        </div>
      </div>
      <div className="mt-8 text-center text-sm">
        <p>© {new Date().getFullYear()} Progress Ada Onuoha. All rights reserved.</p>
        <p className="mt-1">Made with <span className="text-accent">♥</span> in Ghana</p>
      </div>
    </div>
  </footer>
);

export default Footer;
