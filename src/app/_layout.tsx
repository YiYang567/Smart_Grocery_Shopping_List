import { ShoppingItemsProvider } from "@/context/shoppingItemsContext";
import { Stack } from "expo-router";


import "../../i18next/i18next";
import { ThemeProvider } from "../context/themeContext";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="list/create" options={{ headerShown: false }} />
      </Stack>
    </ThemeProvider>
  );
}
