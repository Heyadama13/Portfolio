import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { SECTIONS } from '../data/site';

const HELP = 'about, services, portfolio, contact, cv, theme, clear';

// A working prompt: visitors can type a command to move around the site.
const CommandLine = () => {
  const [value, setValue] = useState('');
  const [output, setOutput] = useState('');
  const { toggleTheme } = useTheme();
  const navigate = useNavigate();

  const run = (command) => {
    if (SECTIONS.some(({ id }) => id === command)) {
      document.getElementById(command).scrollIntoView();
      return `opening ~/${command}`;
    }
    switch (command) {
      case '':
      case 'clear':
        return '';
      case 'help':
        return `commands: ${HELP}`;
      case 'cv':
        navigate('/cv');
        return '';
      case 'theme':
        toggleTheme();
        return 'theme switched';
      default:
        return `${command}: command not found. Try help`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setOutput(run(value.trim().toLowerCase()));
    setValue('');
  };

  return (
    <div className="border-t border-line px-5 py-4 md:px-8">
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <label htmlFor="command" className="shrink-0 text-dim">
          <span className="sr-only">Type a command to move around the site</span>
          <span aria-hidden="true"><span className="text-accent">ada@accra</span>:~$</span>
        </label>
        <input
          id="command"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="type help"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck="false"
          maxLength={40}
          className="min-w-0 flex-1 bg-transparent py-1 text-text caret-accent outline-none placeholder:text-dim"
        />
        <button type="submit" className="px-2 py-1 text-accent hover:text-accent-strong">run</button>
      </form>
      <p role="status" className="min-h-7 break-words text-dim">{output}</p>
    </div>
  );
};

export default CommandLine;
