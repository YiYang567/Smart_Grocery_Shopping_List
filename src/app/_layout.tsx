import { Stack } from "expo-router";
import { AuthProvider } from "../context/AuthContext";

<<<<<<< HEAD
import "../../i18next/i18next";
import { FavouritesProvider } from "../context/favouritesContext";
import { ShoppingItemsProvider } from "../context/shoppingItemsContext";
=======
import { AuthProvider } from "../context/authContext";
>>>>>>> 80ff63f4fe2de931ee7e95fb191d73abdeb0dea3
import { ThemeProvider } from "../context/themeContext";

export const unstable_settings = {
  initialRouteName: "login",
};
<<<<<<< HEAD
import { ShoppingListsProvider } from "../context/shoppingListsContext";
=======
>>>>>>> 80ff63f4fe2de931ee7e95fb191d73abdeb0dea3

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AuthProvider>
<<<<<<< HEAD
        <AuthProvider>
        <FavouritesProvider>
          <ShoppingListsProvider>
            <ShoppingItemsProvider>
              <Stack>
=======
        <Stack>
>>>>>>> 80ff63f4fe2de931ee7e95fb191d73abdeb0dea3
          <Stack.Screen name="login" options={{ headerShown: false }} />

          <Stack.Screen name="register" options={{ headerShown: false }} />

<<<<<<< HEAD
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
=======
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        </Stack>
>>>>>>> 80ff63f4fe2de931ee7e95fb191d73abdeb0dea3
      </AuthProvider>
    </ThemeProvider>
  );
}