import React, { useEffect, useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { SECTIONS } from '../data/site';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [current, setCurrent] = useState('home');
  const closeMenu = () => setIsOpen(false);

  // The path beside the logo names the section in the middle of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((e) => e.isIntersecting);
        if (entry) setCurrent(entry.target.id);
      },
      { rootMargin: '-45% 0px -54% 0px' }
    );
    SECTIONS.forEach(({ id }) => observer.observe(document.getElementById(id)));
    return () => observer.disconnect();
  }, []);

  const linkClass = (id) =>
    current === id ? 'bg-accent text-bg' : 'text-text hover:text-accent';

  return (
    <nav className="fixed top-0 z-10 w-full border-b border-line bg-bg transition-colors duration-300">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#home" onClick={closeMenu} className="flex items-center gap-3">
          <Logo className="h-7 text-accent" />
          <span className="sr-only">Ada, home</span>
          <span aria-hidden="true" className="text-dim">
            {current === 'home' ? '~' : `~/${current}`} <span className="cursor" />
          </span>
        </a>
        <div className="hidden items-center gap-1 md:flex">
          {SECTIONS.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={current === id ? 'location' : undefined}
              className={`px-3 py-1 transition-colors ${linkClass(id)}`}
            >
              {label}
            </a>
          ))}
          <ThemeToggle />
        </div>
        <div className="flex items-center md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            className="p-2.5 text-text"
          >
            {isOpen ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="border-t border-line p-2 md:hidden">
          {SECTIONS.map(({ id, label }) => (
            <a key={id} href={`#${id}`} onClick={closeMenu} className={`block px-3 py-2.5 ${linkClass(id)}`}>
              {label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
