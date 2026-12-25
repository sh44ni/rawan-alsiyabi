'use client';
import { useCallback, useState, useSyncExternalStore } from 'react';

function subscribe(notify: () => void) {
  window.addEventListener('storage', notify);
  return () => window.removeEventListener('storage', notify);
}

export function usePreference<T extends string>(key: string, options: readonly T[], fallback: T) {
  const [sessionValue, setSessionValue] = useState<T>();
  const stored = useSyncExternalStore(subscribe, () => {
    try {
      const value = localStorage.getItem(key);
      return options.find(option => option === value) ?? fallback;
    } catch {
      return fallback;
    }
  }, () => fallback);

  const setValue = useCallback((value: T) => {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Storage may be disabled or full. Keep the selection for this visit.
    }
    setSessionValue(value);
  }, [key]);

  return [sessionValue ?? stored, setValue] as const;
}
