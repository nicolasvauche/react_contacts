import { useEffect, useState } from 'react';

export function useLocalStorageState<T>(key: string, initialValue: T) {
  const [state, setState] = useState<T>(() => {
    try {
      const raw = typeof window !== 'undefined' ? localStorage.getItem(key) : null;
      if (raw === null) return initialValue;
      return JSON.parse(raw) as T;
    } catch (err) {
      console.error(`Erreur lors de la lecture du localStorage "${key}" :`, err);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch (err) {
      console.error(`Erreur lors de l'écriture dans le localStorage "${key}" :`, err);
    }
  }, [key, state]);

  return [state, setState] as const;
}
