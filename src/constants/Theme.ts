// src/constants/Theme.ts

export const lightColors = {
  background: "#FFFFFF",
  surface: "#F5F5F5",
  card: "#FFFFFF",

  text: "#222222",
  secondaryText: "#666666",

  primary: "#4F7CFF",
  border: "#DDDDDD",

  success: "#2E8B57",
  danger: "#D64545",
};

export const darkColors = {
  background: "#121212",
  surface: "#1E1E1E",
  card: "#242424",

  text: "#FFFFFF",
  secondaryText: "#BBBBBB",

  primary: "#7C9CFF",
  border: "#444444",

  success: "#65C98A",
  danger: "#FF7777",
};

export const fontSizes = {
  small: 12,
  medium: 16,
  large: 20,
};

export const fontWeights = {
  normal: "400" as const,
  medium: "500" as const,
  bold: "700" as const,
};

export const spacing = {
  small: 8,
  medium: 16,
  large: 24,
};

export const borderRadius = {
  small: 6,
  medium: 10,
  large: 16,
};

export const lightTheme = {
  colors: lightColors,
  fontSizes,
  fontWeights,
  spacing,
  borderRadius,
};

export const darkTheme = {
  colors: darkColors,
  fontSizes,
  fontWeights,
  spacing,
  borderRadius,
};

export type Theme = typeof lightTheme;