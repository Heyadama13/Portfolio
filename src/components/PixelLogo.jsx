import React from 'react';

// "aDA" on a pixel grid, one string per row.
const ROWS = [
  '......####...###.',
  '......#...#.#...#',
  '.###..#...#.#...#',
  '....#.#...#.#####',
  '.####.#...#.#...#',
  '#...#.#...#.#...#',
  '.####.####..#...#',
];

const PixelLogo = ({ className = '' }) => (
  <svg viewBox="0 0 17 7" className={className} fill="currentColor" aria-hidden="true">
    {ROWS.flatMap((row, y) =>
      [...row].map((cell, x) =>
        cell === '#' ? <rect key={`${x}-${y}`} x={x + 0.06} y={y + 0.06} width="0.88" height="0.88" /> : null
      )
    )}
  </svg>
);

export default PixelLogo;
