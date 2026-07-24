import { useState, useEffect } from 'react';

const IconSun = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
  </svg>
);

const IconMoon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(() => {
    const stored = localStorage.getItem('theme');
    if (stored) return stored === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  return (
    <button
      type="button"
      onClick={() => setIsDark((prev) => !prev)}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="logout-btn relative overflow-hidden"
      title={isDark ? 'Light mode' : 'Dark mode'}
    >
      <span
        className="flex items-center justify-center transition-all duration-500 ease-in-out"
        style={{
          transform: isDark ? 'rotate(0deg) scale(1)' : 'rotate(180deg) scale(0.8)',
          opacity: isDark ? 1 : 0,
          position: isDark ? 'static' : 'absolute',
        }}
      >
        <IconMoon />
      </span>
      <span
        className="flex items-center justify-center transition-all duration-500 ease-in-out"
        style={{
          transform: isDark ? 'rotate(-180deg) scale(0.8)' : 'rotate(0deg) scale(1)',
          opacity: isDark ? 0 : 1,
          position: isDark ? 'absolute' : 'static',
        }}
      >
        <IconSun />
      </span>
    </button>
  );
};

export default ThemeToggle;
