import { ShoppingItemsProvider } from "@/context/shoppingItemsContext";
import { Stack } from "expo-router";

import { ThemeProvider } from "../context/themeContext";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <ShoppingItemsProvider>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        </Stack>
      </ShoppingItemsProvider>
    </ThemeProvider>
  );
}
