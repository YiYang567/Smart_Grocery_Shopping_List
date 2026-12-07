import { Stack, useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTranslation } from "react-i18next";

import AppLogo from "../components/AppLogo";
import { Icon } from "../components/icon";
import { useTheme } from "../context/themeContext";

export default function Settings() {
  const router = useRouter();
  const { t, i18n } = useTranslation();
  const { colors, scheme, toggleTheme } = useTheme();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const currentLanguage = (
    i18n.resolvedLanguage ?? i18n.language
  ).toLowerCase();
  const languageLabel = currentLanguage.startsWith("fi")
    ? t("settings.finnish")
    : t("settings.english");

  const handleLanguageChange = async (language: "en" | "fi") => {
    try {
      await i18n.changeLanguage(language);
    } catch (error: unknown) {
      Alert.alert(
        t("settings.errorTitle"),
        error instanceof Error
          ? error.message
          : t("settings.languageChangeFailed"),
      );
    }
  };

  const showLanguageOptions = () => {
    Alert.alert(t("settings.language"), undefined, [
      {
        text: t("settings.english"),
        onPress: () => void handleLanguageChange("en"),
      },
      {
        text: t("settings.finnish"),
        onPress: () => void handleLanguageChange("fi"),
      },
      { text: t("common.cancel"), style: "cancel" },
    ]);
  };

  const showAppearanceOptions = () => {
    const changeAppearance = (appearance: "light" | "dark") => {
      if (scheme !== appearance) {
        toggleTheme();
      }
    };

    Alert.alert(t("settings.appearance"), undefined, [
      {
        text: t("settings.lightMode"),
        onPress: () => changeAppearance("light"),
      },
      {
        text: t("settings.darkMode"),
        onPress: () => changeAppearance("dark"),
      },
      { text: t("common.cancel"), style: "cancel" },
    ]);
  };

  const showPlaceholder = (title: string, message: string) => {
    Alert.alert(title, message, [{ text: t("common.ok") }]);
  };

  const rowBorder = {
    borderBottomColor: colors.border,
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <Stack.Screen options={{ headerShown: false }} />

      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t("common.back")}
          onPress={() => router.back()}
          hitSlop={8}
          style={styles.headerSide}
        >
          <Icon name="back" size={24} color={colors.primary} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.text }]}>
          {t("settings.title")}
        </Text>
        <View style={styles.headerSide} />
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[
            styles.card,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${t("settings.language")}, ${languageLabel}`}
            onPress={showLanguageOptions}
            style={[styles.row, styles.rowBorder, rowBorder]}
          >
            <Icon name="globe" size={23} color={colors.primary} />
            <Text style={[styles.rowLabel, { color: colors.text }]}>
              {t("settings.language")}
            </Text>
            <Text style={[styles.rowValue, { color: colors.mutedText }]}>
              {languageLabel}
            </Text>
            <Icon name="chevron" size={20} color={colors.mutedText} />
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${t("settings.appearance")}, ${t(`settings.${scheme}Mode`)}`}
            onPress={showAppearanceOptions}
            style={[styles.row, styles.rowBorder, rowBorder]}
          >
            <Icon
              name={scheme === "dark" ? "moon" : "sun"}
              size={23}
              color={colors.primary}
            />
            <Text style={[styles.rowLabel, { color: colors.text }]}>
              {t("settings.appearance")}
            </Text>
            <Text style={[styles.rowValue, { color: colors.mutedText }]}>
              {t(`settings.${scheme}Mode`)}
            </Text>
            <Icon name="chevron" size={20} color={colors.mutedText} />
          </Pressable>

          <View style={styles.row}>
            <Icon name="bell" size={23} color={colors.primary} />
            <Text style={[styles.rowLabel, { color: colors.text }]}>
              {t("settings.notifications")}
            </Text>
            <Switch
              accessibilityLabel={t("settings.notifications")}
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={colors.card}
              ios_backgroundColor={colors.border}
            />
          </View>
        </View>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          {t("settings.about")}
        </Text>

        <View
          style={[
            styles.card,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <Pressable
            accessibilityRole="button"
            onPress={() =>
              showPlaceholder(
                t("settings.helpSupport"),
                t("settings.helpPlaceholder"),
              )
            }
            style={[styles.row, styles.rowBorder, rowBorder]}
          >
            <Icon name="help" size={23} color={colors.primary} />
            <Text style={[styles.rowLabel, { color: colors.text }]}>
              {t("settings.helpSupport")}
            </Text>
            <Icon name="chevron" size={20} color={colors.mutedText} />
          </Pressable>

          <Pressable
            accessibilityRole="button"
            onPress={() =>
              showPlaceholder(
                t("settings.privacyPolicy"),
                t("settings.privacyPlaceholder"),
              )
            }
            style={[styles.row, styles.rowBorder, rowBorder]}
          >
            <Icon name="privacy" size={23} color={colors.primary} />
            <Text style={[styles.rowLabel, { color: colors.text }]}>
              {t("settings.privacyPolicy")}
            </Text>
            <Icon name="chevron" size={20} color={colors.mutedText} />
          </Pressable>

          <Pressable
            accessibilityRole="button"
            onPress={() =>
              showPlaceholder(
                t("settings.termsOfService"),
                t("settings.termsPlaceholder"),
              )
            }
            style={styles.row}
          >
            <Icon name="terms" size={23} color={colors.primary} />
            <Text style={[styles.rowLabel, { color: colors.text }]}>
              {t("settings.termsOfService")}
            </Text>
            <Icon name="chevron" size={20} color={colors.mutedText} />
          </Pressable>
        </View>

        <View
          style={[
            styles.brandCard,
            { backgroundColor: scheme === "dark" ? "#1B3320" : "#EAF6E8" },
          ]}
        >
          <AppLogo size={42} />
          <Text style={[styles.brandTitle, { color: colors.brand }]}>
            {t("home.title")}
          </Text>
          <Text style={[styles.version, { color: colors.mutedText }]}>
            {t("settings.version", { version: "1.0.0" })}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 10,
  },
  headerSide: {
    width: 42,
    alignItems: "flex-start",
    justifyContent: "center",
  },
  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "700",
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 28,
    width: "100%",
    maxWidth: 520,
    alignSelf: "center",
  },
  card: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 18,
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  row: {
    minHeight: 62,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingHorizontal: 14,
  },
  rowBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  rowLabel: {
    flex: 1,
    fontSize: 16,
    fontWeight: "500",
  },
  rowValue: {
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 24,
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  brandCard: {
    alignItems: "center",
    borderRadius: 18,
    marginTop: 22,
    paddingVertical: 12,
  },
  brandTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 2,
  },
  version: {
    fontSize: 13,
    marginTop: 3,
  },
});
