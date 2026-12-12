import { useCallback, useEffect, useState } from 'react';
import { loadFromStorage, saveToStorage } from '@/lib/storage';

export function useLocalStorage<T>(key: string, defaultValue: T): [T, (value: T | ((prev: T) => T)) => void] {
  const [value, setValue] = useState<T>(() => loadFromStorage<T>(key, defaultValue));

  const update = useCallback((next: T | ((prev: T) => T)) => {
    setValue((prev) => {
      const resolved = next instanceof Function ? next(prev) : next;
      saveToStorage(key, resolved);
      return resolved;
    });
  }, [key]);

  useEffect(() => { saveToStorage(key, value); }, [key, value]);

  return [value, update];
}
