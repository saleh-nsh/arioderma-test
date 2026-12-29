import { useEffect, useState } from 'react';

/** Demo persistence in the visitor's own browser. Nothing leaves the device. */
export function useStored<T>(key: string, initial: T, revive?: (value: unknown) => T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = window.localStorage.getItem(`arioderma:${key}`);
      if (raw === null) return initial;
      const parsed: unknown = JSON.parse(raw);
      return revive ? revive(parsed) : parsed as T;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      window.localStorage.setItem(`arioderma:${key}`, JSON.stringify(value));
    } catch {
      // Storage may be unavailable (private mode); the demo still works in memory.
    }
  }, [key, value]);
  return [value, setValue] as const;
}
