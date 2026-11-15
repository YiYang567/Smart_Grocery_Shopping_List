import { Stack } from "expo-router";

import "../../i18next/i18next";
import { FavouritesProvider } from "../context/favouritesContext";
import { ThemeProvider } from "../context/themeContext";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <FavouritesProvider>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="list/create" options={{ headerShown: false }} />
          <Stack.Screen
            name="favourites/create"
            options={{ headerShown: false }}
          />
        </Stack>
      </FavouritesProvider>
    </ThemeProvider>
  );
}
