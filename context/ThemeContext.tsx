import { createContext, useContext, useState, type ReactNode } from "react";

export type ThemeMode = "light" | "dark";

export type ThemeColors = {
  background: string;
  surface: string;
  text: string;
  subtext: string;
  border: string;
  primary: string;
  primaryText: string;
  inputBg: string;
  bubbleOther: string;
  star: string;
  starText: string;
  tabBar: string;
};

const LIGHT_COLORS: ThemeColors = {
  background: "#ffffff",
  surface: "#f8f9fa",
  text: "#1c2833",
  subtext: "#666666",
  border: "#e5e5e5",
  primary: "#1a5276",
  primaryText: "#ffffff",
  inputBg: "#ffffff",
  bubbleOther: "#eef2f5",
  star: "#f39c12",
  starText: "#b9770e",
  tabBar: "#ffffff",
};

const DARK_COLORS: ThemeColors = {
  background: "#0f172a",
  surface: "#1e293b",
  text: "#f1f5f9",
  subtext: "#94a3b8",
  border: "#334155",
  primary: "#38bdf8",
  primaryText: "#0f172a",
  inputBg: "#1e293b",
  bubbleOther: "#1e293b",
  star: "#fbbf24",
  starText: "#fbbf24",
  tabBar: "#0f172a",
};

type ThemeValue = {
  mode: ThemeMode;
  isDark: boolean;
  colors: ThemeColors;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>("light");

  function toggleTheme() {
    setMode((current) => (current === "light" ? "dark" : "light"));
  }

  const colors = mode === "light" ? LIGHT_COLORS : DARK_COLORS;

  return (
    <ThemeContext.Provider
      value={{ mode, isDark: mode === "dark", colors, toggleTheme }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const value = useContext(ThemeContext);

  if (!value) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }

  return value;
}
