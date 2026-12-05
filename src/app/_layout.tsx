import { Stack } from "expo-router";

import "../../i18next/i18next";
import { AuthProvider } from "../context/authContext";
import { FavouritesProvider } from "../context/favouritesContext";
import { ShoppingItemsProvider } from "../context/shoppingItemsContext";
import { ShoppingListsProvider } from "../context/shoppingListsContext";
import { ThemeProvider } from "../context/themeContext";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <FavouritesProvider>
          <ShoppingListsProvider>
            <ShoppingItemsProvider>
              <Stack>
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                <Stack.Screen
                  name="list/create"
                  options={{ headerShown: false }}
                />
                <Stack.Screen
                  name="favourites/create-fav"
                  options={{ headerShown: false }}
                />
              </Stack>
            </ShoppingItemsProvider>
          </ShoppingListsProvider>
        </FavouritesProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}