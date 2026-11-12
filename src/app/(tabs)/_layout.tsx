
import { Tabs } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useTranslation } from "react-i18next";
import { Pressable, View } from "react-native";

import LanguageSelector from "../../components/LanguageSelector";
import { Icon } from "../../components/icon";
import { useTheme } from "../../context/themeContext";

function ThemeToggle() {
  const { scheme, colors, toggleTheme } = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Switch to ${scheme === "dark" ? "light" : "dark"} mode`}
      onPress={toggleTheme}
      hitSlop={10}
      style={{ paddingHorizontal: 8, paddingVertical: 6 }}
    >
      <Icon
        name={scheme === "dark" ? "sun" : "moon"}
        size={24}
        color={colors.text}
      />
    </Pressable>
  );
}

export default function TabLayout() {
  const { t } = useTranslation();
  const { scheme, colors } = useTheme();

  return (
    <>
      <StatusBar style={scheme === "dark" ? "light" : "dark"} />
      <Tabs
        screenOptions={{
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.text,
          headerTitleStyle: { color: colors.text },
          headerRight: () => (
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
              <LanguageSelector />
              <ThemeToggle />
            </View>
          ),
          tabBarStyle: {
            backgroundColor: colors.card,
            borderTopColor: colors.border,
          },
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.mutedText,
        }}
      >
    <Tabs.Screen
    name="list/[id]"
    options={{
    href: null,
    headerShown: false,
  }}
/>
    <Tabs.Screen name="index" options={{ href: null }} />
    <Tabs.Screen name="home" options={{ title: t("navigation.home") }} />
    <Tabs.Screen name="lists" options={{ title: t("navigation.lists") }} />
        <Tabs.Screen name="favourites" options={{ title: t("navigation.favourites") }} />
    <Tabs.Screen name="profile" options={{ title: t("navigation.profile") }} />
  </Tabs>
    </>
  );
}
