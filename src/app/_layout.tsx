import { Stack } from "expo-router";
import { AuthProvider } from "../context/AuthContext";

import "../../i18next/i18next";
import { FavouritesProvider } from "../context/favouritesContext";
import { ShoppingItemsProvider } from "../context/shoppingItemsContext";
import { ThemeProvider } from "../context/themeContext";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <FavouritesProvider>
          <ShoppingItemsProvider>
            <Stack>
              <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
              <Stack.Screen name="list/create" options={{ headerShown: false }} />
              <Stack.Screen
                name="favourites/create-fav"
                options={{ headerShown: false }}
              />
            </Stack>
          </ShoppingItemsProvider>
        </FavouritesProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
