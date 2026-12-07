import { Tabs, useRouter } from "expo-router";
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

function SettingsShortcut() {
  const router = useRouter();
  const { t } = useTranslation();
  const { colors } = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t("settings.title")}
      onPress={() => router.push("/settings")}
      hitSlop={10}
      style={{ paddingHorizontal: 8, paddingVertical: 6 }}
    >
      <Icon name="settings" size={23} color={colors.text} />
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
              <SettingsShortcut />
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

        <Tabs.Screen name="index" options={{ href: null }} />
        <Tabs.Screen
          name="home"
          options={{
            title: t("navigation.home"),
            tabBarIcon: ({ color, size }) => (
              <Icon name="home" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="lists"
          options={{
            title: t("navigation.lists"),
            tabBarIcon: ({ color, size }) => (
              <Icon name="list" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="favourites"
          options={{
            title: t("navigation.favourites"),
            tabBarIcon: ({ color, size }) => (
              <Icon name="heart" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: t("navigation.profile"),
            tabBarIcon: ({ color, size }) => (
              <Icon name="profile" size={size} color={color} />
            ),
          }}
        />
      </Tabs>
    </>
  );
}
