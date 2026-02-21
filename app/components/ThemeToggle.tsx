'use client';

import { useEffect, useState } from 'react';

type ThemeMode = 'light' | 'dark';

const STORAGE_KEY = 'finn:theme-mode';

function getSystemTheme(): ThemeMode {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(mode: ThemeMode): void {
  const root = document.documentElement;
  root.classList.toggle('theme-dark', mode === 'dark');
  root.classList.toggle('theme-light', mode === 'light');
}

export default function ThemeToggle() {
  const [mode, setMode] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') {
      return 'light';
    }
    const savedMode = window.localStorage.getItem(STORAGE_KEY);
    if (savedMode === 'light' || savedMode === 'dark') {
      return savedMode;
    }
    return getSystemTheme();
  });

  useEffect(() => {
    applyTheme(mode);
  }, [mode]);

  useEffect(() => {
    const savedMode = window.localStorage.getItem(STORAGE_KEY);
    if (savedMode === 'light' || savedMode === 'dark') {
      return;
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const syncToSystem = () => {
      const currentPreference = window.localStorage.getItem(STORAGE_KEY);
      if (currentPreference === 'light' || currentPreference === 'dark') {
        return;
      }
      const nextMode = mediaQuery.matches ? 'dark' : 'light';
      setMode(nextMode);
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', syncToSystem);
      return () => mediaQuery.removeEventListener('change', syncToSystem);
    }
    mediaQuery.addListener(syncToSystem);
    return () => mediaQuery.removeListener(syncToSystem);
  }, []);

  const toggleMode = () => {
    const nextMode = mode === 'dark' ? 'light' : 'dark';
    setMode(nextMode);
    applyTheme(nextMode);
    window.localStorage.setItem(STORAGE_KEY, nextMode);
  };

  return (
    <button
      type="button"
      onClick={toggleMode}
      className="inline-flex h-10 items-center rounded-full border border-[color:var(--outline)] bg-[color:var(--surface)] px-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[color:var(--foreground)] transition hover:border-[color:var(--primary)]"
      aria-label={`Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`}
    >
      {mode === 'dark' ? 'Light' : 'Dark'}
    </button>
  );
}
