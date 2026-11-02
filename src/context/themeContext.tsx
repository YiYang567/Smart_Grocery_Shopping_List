import { createContext, useContext, useState, type ReactNode } from "react";
import { useColorScheme } from "react-native";

import { Colors, type ThemeColors } from "../constants/colors";

type Scheme = "light" | "dark";

type ThemeContextType = {
  scheme: Scheme;
  colors: ThemeColors;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
const systemScheme = useColorScheme();
const [scheme,setScheme] = useState<Scheme>(
  systemScheme === "dark" ? "dark" : "light",
);

const toggleTheme = () => 
  setScheme((current) => (current === "dark" ? "light" : "dark"));

return (
  <ThemeContext.Provider
    value={{ scheme, colors: Colors[scheme], toggleTheme }}
    >
      {children}
    </ThemeContext.Provider>
);
}

export function useTheme(){
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  } 
  return context;
}

