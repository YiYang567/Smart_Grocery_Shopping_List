import { Stack } from "expo-router";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import "../../i18next/i18next";
import { AuthProvider, useAuth } from "../context/authContext";
import {
  FavouritesProvider,
  useFavourites,
} from "../context/favouritesContext";
import {
  ShoppingItemsProvider,
  useShoppingItems,
} from "../context/shoppingItemsContext";
import {
  ShoppingListsProvider,
  useShoppingLists,
} from "../context/shoppingListsContext";
import { ThemeProvider, useTheme } from "../context/themeContext";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <FavouritesProvider>
          <ShoppingListsProvider>
            <ShoppingItemsProvider>
              <RootNavigator />
            </ShoppingItemsProvider>
          </ShoppingListsProvider>
        </FavouritesProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

function RootNavigator() {
  const { loading: authLoading } = useAuth();
  const favourites = useFavourites();
  const shoppingLists = useShoppingLists();
  const shoppingItems = useShoppingItems();
  const { colors } = useTheme();

  const loading =
    authLoading ||
    favourites.isLoading ||
    shoppingLists.isLoading ||
    shoppingItems.isLoading;
  const loadErrors = [
    favourites.loadError,
    shoppingLists.loadError,
    shoppingItems.loadError,
  ].filter((error): error is string => error !== null);
  const saveErrors = [
    shoppingLists.saveError,
    shoppingItems.saveError,
  ].filter((error): error is string => error !== null);

  if (loadErrors.length > 0) {
    return (
      <View
        style={[styles.statusScreen, { backgroundColor: colors.background }]}
      >
        <Text style={[styles.errorText, { color: colors.danger }]}>
          {loadErrors.join("\n")}
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            favourites.retryLoad();
            shoppingLists.retryLoad();
            shoppingItems.retryLoad();
          }}
          style={[styles.retryButton, { backgroundColor: colors.primary }]}
        >
          <Text style={{ color: colors.onPrimary, fontWeight: "600" }}>
            Retry
          </Text>
        </Pressable>
      </View>
    );
  }

  if (loading) {
    return (
      <View
        style={[styles.statusScreen, { backgroundColor: colors.background }]}
      >
        <ActivityIndicator color={colors.primary} />
        <Text style={{ color: colors.text }}>Loading your saved data...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {saveErrors.length > 0 ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Retry saving changes"
          onPress={() => {
            shoppingLists.retrySave();
            shoppingItems.retrySave();
          }}
          style={[styles.saveErrorBanner, { backgroundColor: colors.danger }]}
        >
          <Text style={styles.saveErrorText}>
            {saveErrors.join(" ")} Tap to retry.
          </Text>
        </Pressable>
      ) : null}
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="list/create" options={{ headerShown: false }} />
        <Stack.Screen
          name="favourites/create-fav"
          options={{ headerShown: false }}
        />
        <Stack.Screen name="settings" options={{ headerShown: false }} />
      </Stack>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  statusScreen: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    padding: 24,
  },
  errorText: {
    textAlign: "center",
  },
  retryButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },
  saveErrorBanner: {
    padding: 10,
  },
  saveErrorText: {
    color: "#FFFFFF",
    textAlign: "center",
  },
});