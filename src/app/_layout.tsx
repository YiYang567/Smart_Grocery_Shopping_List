import { Stack } from "expo-router";
import { AuthProvider } from "../context/AuthContext";

import "../../i18next/i18next";
import { FavouritesProvider } from "../context/favouritesContext";
import { ShoppingItemsProvider } from "../context/shoppingItemsContext";
import { ThemeProvider } from "../context/themeContext";

export const unstable_settings = {
  initialRouteName: "login",
};
import { ShoppingListsProvider } from "../context/shoppingListsContext";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AuthProvider>
        <FavouritesProvider>
          <ShoppingListsProvider>
            <ShoppingItemsProvider>
              <Stack>
          <Stack.Screen name="login" options={{ headerShown: false }} />

          <Stack.Screen name="register" options={{ headerShown: false }} />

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
      </AuthProvider>
            </ShoppingItemsProvider>
          </ShoppingListsProvider>
        </FavouritesProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}