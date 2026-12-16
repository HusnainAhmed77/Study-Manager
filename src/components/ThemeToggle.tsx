'use client';

import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

const STORAGE_KEY = 'study-manager-theme';

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Ignore storage errors; the theme still applies for this visit.
  }
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const current = document.documentElement.dataset.theme;
    // Reading the active theme once on mount keeps the toggle in sync with the inline script.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(current === 'dark' ? 'dark' : 'light');
  }, []);

  const choose = (next: Theme) => {
    applyTheme(next);
    setTheme(next);
  };

  return (
    <div className="theme-toggle" role="group" aria-label="Color theme">
      <button
        type="button"
        className={`theme-option ${theme === 'light' ? 'active' : ''}`}
        aria-pressed={theme === 'light'}
        aria-label="Bright mode"
        title="Bright mode"
        onClick={() => choose('light')}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4"></circle>
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
        </svg>
        <span>Bright</span>
      </button>
      <button
        type="button"
        className={`theme-option ${theme === 'dark' ? 'active' : ''}`}
        aria-pressed={theme === 'dark'}
        aria-label="Night mode"
        title="Night mode"
        onClick={() => choose('dark')}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
        </svg>
        <span>Night</span>
      </button>
    </div>
  );
}
