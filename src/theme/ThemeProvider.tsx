import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useState } from "react";
import { useColorScheme } from "react-native";
import { darkColors, lightColors } from "./tokens";

const THEME_KEY = "m04:theme";
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const systemScheme = useColorScheme();
  const systemMode = systemScheme === "dark" ? "dark" : "light";
  const [mode, setMode] = useState(systemMode);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const stored = await AsyncStorage.getItem(THEME_KEY);
        if (!cancelled && (stored === "light" || stored === "dark")) {
          setMode(stored);
        }
      } catch (error) {
        console.warn("Could not read the saved theme", error);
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

  async function setTheme(next) {
    setMode(next);
    try {
      await AsyncStorage.setItem(THEME_KEY, next);
    } catch (error) {
      console.warn("Could not save the theme", error);
    }
  }

  function resetTheme() {
    setMode(systemMode);
  }

  const value = {
    mode,
    ready,
    colors: mode === "dark" ? darkColors : lightColors,
    toggleTheme: () => setTheme(mode === "dark" ? "light" : "dark"),
    setTheme,
    resetTheme,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const value = useContext(ThemeContext);
  if (!value) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }
  return value;
}
