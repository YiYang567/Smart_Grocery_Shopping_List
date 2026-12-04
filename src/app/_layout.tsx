import { Stack } from "expo-router";
import { AuthProvider } from "../context/AuthContext";

import "../../i18next/i18next";
import { FavouritesProvider } from "../context/favouritesContext";
import { ShoppingItemsProvider } from "../context/shoppingItemsContext";
import { ThemeProvider } from "../context/themeContext";
import { ShoppingListsProvider } from "../context/shoppingListsContext";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <FavouritesProvider>
          <ShoppingListsProvider>
            <ShoppingItemsProvider>
              <Stack>
                <Stack.Screen
                  name="(tabs)"
                  options={{ headerShown: false }}
                />
                <Stack.Screen
                  name="list/create"
                  options={{ headerShown: false }}
                />
                <Stack.Screen
                  name="favourites/create"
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