import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { useColorScheme } from 'react-native';
import { storage } from '../services/storage';
import { THEME_KEY } from '../services/profileStorage';
import type { ThemeMode } from '../types';
import { darkColors, lightColors, type ThemeColors } from './tokens';

type ThemeContextValue = {
  mode: ThemeMode;
  ready: boolean;
  colors: ThemeColors;
  toggleTheme: () => void;
  setTheme: (next: ThemeMode) => Promise<void>;
  resetTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme();
  const systemMode: ThemeMode = systemScheme === 'dark' ? 'dark' : 'light';
  const [mode, setMode] = useState<ThemeMode>(systemMode);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const stored = await storage.getString(THEME_KEY);
        if (!cancelled && (stored === 'light' || stored === 'dark')) {
          setMode(stored);
        }
      } catch (error) {
        console.warn('Could not read the saved theme', error);
      } finally {
        if (!cancelled) {
          setReady(true);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  async function setTheme(next: ThemeMode) {
    setMode(next);
    try {
      await storage.setString(THEME_KEY, next);
    } catch (error) {
      console.warn('Could not save the theme', error);
    }
  }

  function resetTheme() {
    setMode(systemMode);
  }

  const value: ThemeContextValue = {
    mode,
    ready,
    colors: mode === 'dark' ? darkColors : lightColors,
    toggleTheme: () => {
      setTheme(mode === 'dark' ? 'light' : 'dark');
    },
    setTheme,
    resetTheme,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const value = useContext(ThemeContext);
  if (!value) {
    throw new Error('useTheme must be used inside ThemeProvider');
  }
  return value;
}
