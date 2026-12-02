import { Stack } from "expo-router";

import { AuthProvider } from "../context/authContext";
import { ThemeProvider } from "../context/themeContext";

export const unstable_settings = {
  initialRouteName: "login",
};

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Stack>
          <Stack.Screen name="login" options={{ headerShown: false }} />

          <Stack.Screen name="register" options={{ headerShown: false }} />

          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        </Stack>
      </AuthProvider>
    </ThemeProvider>
  );
}
