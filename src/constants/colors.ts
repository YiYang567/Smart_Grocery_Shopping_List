export type ThemeColors = {
  background: string;
  card: string;
  text: string;
  mutedText: string;
  brand: string;
  primary: string;
  onPrimary: string;
  danger: string;
  border: string;
};

export const Colors: Record<"light" | "dark", ThemeColors> = {
  light: {
    background: "#F4F5F7",
    card: "#FFFFFF",
    text: "#1A1C1E",
    mutedText: "#6B7280",
    brand: "#2E7D32",
    primary: "#2E7D32",
    onPrimary: "#FFFFFF",
    danger: "#DC2626",
    border: "#E2E4E8",
    
  },
  dark: {
    background: "#111315",
    card: "#1D2024",
    text: "#F3F4F6",
    mutedText: "#9CA3AF",
    brand: "#81C784",
    primary: "#81C784",
    onPrimary: "#0B1220",
    danger: "#F87171",
    border: "#2E3238",
  },
};
